#!/usr/bin/env node
/* StreamMe for LG: makes the app's page run on older LG TVs too, from webOS 4 (2018) on.
 *
 *   node tools/legacy.mjs build/app/index.html
 *
 * The shared StreamMe page is written for current web engines. LG TVs run web apps in the engine they came with:
 * webOS 4 has Chromium 53, webOS 5 has 68, webOS 6 has 79, webOS 22 has 87. On those, newer JavaScript doesn't even
 * load (a black screen), and newer CSS is skipped. So for the LG app:
 *   - every script becomes JavaScript Chromium 53 understands (esbuild), and is checked (acorn, ES2016);
 *   - stand-ins for missing browser features come first (legacy-polyfills.js, plain old JavaScript);
 *   - the CSS gets fallbacks: grid → flex (Chromium 57), flex gap → margins (84), aspect-ratio (88), inset (87),
 *     min()/max()/clamp() (79, worked out for the TV's 1920 × 1080 page), :focus-visible / :focus-within / :is() (60–88).
 *     The fallbacks only apply where a class says the engine lacks the feature (set by legacy-polyfills.js), so on newer
 *     TVs the page looks and works exactly as before.
 */
import { readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { transformSync } from 'esbuild';
import * as acorn from 'acorn';

const here = dirname(fileURLToPath(import.meta.url));
const file = process.argv[2];
if (!file) { console.error('usage: node tools/legacy.mjs build/app/index.html'); process.exit(2); }
let html = readFileSync(file, 'utf8');
const stop = m => { console.error('legacy.mjs: ' + m); process.exit(1); };

/* ====================================================================================== CSS */
// a small CSS reader: rules, @media/@supports blocks (with rules inside), and anything else kept as it is
function parseCss(src) {
  src = src.replace(/\/\*[\s\S]*?\*\//g, '');
  let i = 0;
  const n = src.length;
  const str = () => { const q = src[i]; let s = q; i++; while (i < n && src[i] !== q) { if (src[i] === '\\') { s += src[i++]; } s += src[i++]; } s += src[i++] || ''; return s; };
  function block() {
    const out = [];
    while (i < n) {
      while (i < n && /\s/.test(src[i])) i++;
      if (i >= n) break;
      if (src[i] === '}') { i++; return out; }
      let pre = '';
      while (i < n && src[i] !== '{' && src[i] !== ';' && src[i] !== '}') pre += (src[i] === '"' || src[i] === "'") ? str() : src[i++];
      if (src[i] === ';') { i++; out.push({ raw: pre.trim() + ';' }); continue; }
      if (src[i] === '}') { if (pre.trim()) out.push({ raw: pre.trim() }); continue; }
      i++;   // {
      pre = pre.trim();
      if (/^@(media|supports)\b/.test(pre)) { out.push({ at: pre, kids: block() }); continue; }
      if (pre[0] === '@') {   // @keyframes, @font-face …: as they are
        let depth = 1, body = '';
        while (i < n && depth) { const c = src[i]; if (c === '"' || c === "'") { body += str(); continue; } if (c === '{') depth++; if (c === '}') depth--; if (depth) body += c; i++; }
        out.push({ raw: pre + '{' + body + '}' }); continue;
      }
      let body = '';
      while (i < n && src[i] !== '}') body += (src[i] === '"' || src[i] === "'") ? str() : src[i++];
      i++;
      out.push({ sel: pre, decls: parseDecls(body) });
    }
    return out;
  }
  // a stray } at the top: a browser skips it and reads on, so this does too (and says so: it's a slip in the page)
  const all = block();
  while (i < n) { console.warn('legacy.mjs: a stray } in the CSS, near: ' + JSON.stringify(src.slice(Math.max(0, i - 80), i))); all.push(...block()); }
  return all;
}
// split at a character outside brackets and quotes
function splitTop(s, ch) {
  const out = []; let depth = 0, cur = '', q = '';
  for (let k = 0; k < s.length; k++) {
    const c = s[k];
    if (q) { cur += c; if (c === q && s[k - 1] !== '\\') q = ''; continue; }
    if (c === '"' || c === "'") { q = c; cur += c; continue; }
    if (c === '(' || c === '[') depth++;
    if (c === ')' || c === ']') depth--;
    if (depth === 0 && (ch === ' ' ? /\s/.test(c) : c === ch)) { out.push(cur); cur = ''; continue; }
    cur += c;
  }
  out.push(cur);
  return out.map(x => x.trim()).filter(x => x !== '');
}
function parseDecls(body) {
  return splitTop(body, ';').map(d => {
    const k = d.indexOf(':'); if (k < 0) return null;
    let prop = d.slice(0, k).trim().toLowerCase(), val = d.slice(k + 1).trim(), imp = false;
    if (/!important\s*$/i.test(val)) { imp = true; val = val.replace(/\s*!important\s*$/i, ''); }
    return { prop, val, imp };
  }).filter(Boolean);
}
const declsText = ds => ds.map(d => `${d.prop}:${d.val}${d.imp ? ' !important' : ''}`).join(';');
function printCss(nodes) {
  return nodes.map(x => x.raw != null ? x.raw : x.at ? `${x.at}{${printCss(x.kids)}}` : x.decls.length ? `${x.sel}{${declsText(x.decls)}}` : '').join('\n');
}
const get = (ds, p) => { for (let k = ds.length - 1; k >= 0; k--) if (ds[k].prop === p) return ds[k].val; return null; };

// a selector with a class on <html> in front: "html.cls .x", "html.cls.kbd .x"
function withHtml(sel, cls) {
  const m = sel.match(/^(html|:root)(?=$|[.\[:#\s>~+])/);
  if (m) return 'html.' + cls + sel.slice(m[0].length);
  return 'html.' + cls + ' ' + sel;
}
const each = (sel, cls, tail = '') => splitTop(sel, ',').map(s => withHtml(s, cls) + tail).join(',');

const gapsOf = ds => {
  let r = null, c = null;
  for (const d of ds) {
    if (d.prop === 'gap' || d.prop === 'grid-gap') { const p = splitTop(d.val, ' '); r = p[0]; c = p[1] || p[0]; }
    if (d.prop === 'row-gap' || d.prop === 'grid-row-gap') r = d.val;
    if (d.prop === 'column-gap' || d.prop === 'grid-column-gap') c = d.val;
  }
  const z = v => v == null || /^(0|0px|normal)$/.test(v) ? null : v;
  return { r: z(r), c: z(c) };
};
// the grid columns, written out
function tracks(tpl) {
  if (!tpl || /none|subgrid|\[/.test(tpl)) return null;
  const auto = tpl.match(/^repeat\(\s*(auto-fill|auto-fit)\s*,\s*(.+)\)$/);
  if (auto) return { auto: auto[2].trim() };
  const out = [];
  for (const t of splitTop(tpl, ' ')) {
    const rep = t.match(/^repeat\(\s*(\d+)\s*,\s*(.+)\)$/);
    if (rep) { for (let k = 0; k < +rep[1]; k++) out.push(...splitTop(rep[2], ' ')); } else out.push(t);
  }
  return { list: out };
}
const isFr = t => /^(\d*\.?\d+fr|minmax\([^,]+,\s*\d*\.?\d+fr\))$/.test(t);
function flexOf(t) {
  if (/^\d*\.?\d+px$/.test(t)) return `flex:0 0 ${t}`;
  if (t === 'auto' || t === 'max-content' || t === 'min-content') return 'flex:0 0 auto';
  const mm = t.match(/^minmax\(\s*([^,]+),\s*(.+)\)$/);
  if (mm && /fr$/.test(mm[2].trim())) return `flex:1 1 ${/^0(px)?$/.test(mm[1].trim()) ? '0' : mm[1].trim()};min-width:0`;
  if (mm) return `flex:1 1 ${mm[1].trim()};max-width:${mm[2].trim()};min-width:0`;
  if (/fr$/.test(t)) return 'flex:1 1 0;min-width:0';
  return 'flex:1 1 auto;min-width:0';
}

function legacyCss(css) {
  const tree = parseCss(css);
  // what each selector is (display, direction, wrap), from all rules
  const kind = new Map(), pseudo = new Set(), gridSels = new Set(), gapSels = new Set(), lastDisp = new Map(), gridMarg = new Map();
  (function walk(nodes) {
    for (const x of nodes) {
      if (x.kids) { walk(x.kids); continue; }
      if (!x.decls) continue;
      for (const s of splitTop(x.sel, ',')) {
        if (/::?(before|after)$/.test(s)) pseudo.add(s);
        const k = kind.get(s) || {};
        const disp = get(x.decls, 'display'), dir = get(x.decls, 'flex-direction'), wrap = get(x.decls, 'flex-wrap'), flow = get(x.decls, 'flex-flow');
        if (disp && !k.display) k.display = disp;
        if (dir && !k.dir) k.dir = dir;
        if (wrap && !k.wrap) k.wrap = wrap;
        if (flow && !k.dir) { if (/column/.test(flow)) k.dir = 'column'; if (/wrap/.test(flow)) k.wrap = 'wrap'; }
        if (get(x.decls, 'grid-template-columns') && !k.tpl) k.tpl = get(x.decls, 'grid-template-columns');
        kind.set(s, k);
      }
    }
  })(tree);
  const stats = { math: 0, inset: 0, sel: 0, gap: 0, grid: 0, ar: 0, sticky: 0 };
  const math = [];

  let media = '';
  function fix(nodes) {
    const out = [];
    for (const x of nodes) {
      if (x.kids) { const was = media; media = x.at; out.push({ at: x.at, kids: fix(x.kids) }); media = was; continue; }
      if (!x.decls) { out.push(x); continue; }
      // in the rule itself: inset → top/right/bottom/left; min()/max()/clamp() → a value first, for engines without them
      const ds = [];
      for (const d of x.decls) {
        // min()/max()/clamp(): worked out on the TV, with its own window size and text size (legacy-polyfills.js), as
        // rules of their own: a value with var() in it would win over a plain one before it, and then count as nothing
        if (/\b(min|max|clamp)\(/.test(d.val)) { math.push([media, withHtml(x.sel, 'nomath'), d.prop, d.val, d.imp ? 1 : 0]); stats.math++; }
        ds.push(d);
        if (d.prop === 'inset') {
          const v = splitTop(d.val, ' '), [t, r = t, b = t, l = r] = v;
          ds.push({ prop: 'top', val: t, imp: d.imp }, { prop: 'right', val: r, imp: d.imp }, { prop: 'bottom', val: b, imp: d.imp }, { prop: 'left', val: l, imp: d.imp });
          stats.inset++;
        }
      }
      const rule = { sel: x.sel, decls: ds };
      out.push(rule);
      const extra = [];
      // newer selectors: a copy for engines without them (:focus-visible → :focus, :focus-within → .fw, :is()/:where() written out)
      if (/:focus-visible|:focus-within|:is\(|:where\(/.test(x.sel)) {
        const sels = [];
        for (let s of splitTop(x.sel, ',')) {
          if (/:has\(/.test(s)) continue;
          s = s.replace(/:focus-visible/g, ':focus').replace(/:focus-within/g, '.fw');
          let list = [s];
          for (let g = 0; g < 4 && list.some(y => /:(is|where)\(/.test(y)); g++) {
            list = list.flatMap(y => { const m = y.match(/:(is|where)\(((?:[^()]|\([^()]*\))*)\)/); if (!m) return [y]; return splitTop(m[2], ',').map(alt => y.slice(0, m.index) + alt + y.slice(m.index + m[0].length)); });
          }
          sels.push(...list);
        }
        if (sels.length) { extra.push({ sel: sels.map(s => withHtml(s, 'oldsel')).join(','), decls: ds }); stats.sel++; }
      }
      const singles = splitTop(x.sel, ',');
      const k0 = kind.get(singles[0]) || {};
      // what the box is at this point of the style sheet (the last display set for it before)
      const display = get(ds, 'display') || lastDisp.get(singles[0]) || k0.display || '';
      const grid = /grid/.test(display);
      if (get(ds, 'display')) for (const s1 of singles) lastDisp.set(s1, get(ds, 'display'));
      const { r: rg, c: cg } = gapsOf(ds);
      // flex gap → margins (Chromium 84); a grid's gap too where grid itself is missing (below)
      const zeroGap = ds.some(d => /^(gap|row-gap|column-gap)$/.test(d.prop) && /^(0|0px|normal)(\s+(0|0px|normal))?$/.test(d.val));
      if (zeroGap && singles.some(s1 => gapSels.has(s1))) {
        const was = singles.filter(s1 => gapSels.has(s1)).join(',');
        extra.push({ sel: each(was, 'nogap', ' > *'), decls: [{ prop: 'margin-right', val: '0' }, { prop: 'margin-bottom', val: '0' }] });
        extra.push({ sel: each(was, 'nogap', ' > * + *'), decls: [{ prop: 'margin-left', val: '0' }, { prop: 'margin-top', val: '0' }] });
      }
      if ((rg || cg) && /flex/.test(display) && !grid) {
        for (const s1 of singles) gapSels.add(s1);
        const dir = get(ds, 'flex-direction') || (/column/.test(get(ds, 'flex-flow') || '') ? 'column' : '') || k0.dir || 'row';
        const wrap = get(ds, 'flex-wrap') || (/wrap/.test(get(ds, 'flex-flow') || '') ? 'wrap' : '') || k0.wrap || 'nowrap';
        if (/column/.test(dir)) { if (rg) extra.push({ sel: each(x.sel, 'nogap', ' > * + *'), decls: [{ prop: 'margin-top', val: rg }] }); }
        else if (/^wrap/.test(wrap)) extra.push({ sel: each(x.sel, 'nogap', ' > *'), decls: [cg && { prop: 'margin-right', val: cg }, rg && { prop: 'margin-bottom', val: rg }].filter(Boolean) });
        else if (cg) {
          extra.push({ sel: each(x.sel, 'nogap', ' > * + *'), decls: [{ prop: 'margin-left', val: cg }] });
          // an icon and words (no element of their own) in a button: the space after the icon (also an empty
          // placeholder in the icon's place, so words line up with and without the icon)
          extra.push({ sel: ['svg', 'i', 'img', 'span:empty'].map(t => each(x.sel, 'nogap', ` > ${t}:only-child`)).join(','), decls: [{ prop: 'margin-right', val: cg }] });
        }
        stats.gap++;
      }
      // grid → flex (Chromium 57: webOS 4). The children's rules all use :nth-child(…), so a later rule for the same grid
      // (a smaller screen, other columns) replaces an earlier one's completely
      // (only a rule that says something about the grid: not one that sets, say, only its padding)
      if (grid && (get(ds, 'display') || get(ds, 'grid-template-columns') || get(ds, 'place-items') || rg || cg)) {
        const tpl = tracks(get(ds, 'grid-template-columns') || (get(ds, 'display') ? k0.tpl : null));
        const pi = get(ds, 'place-items') || '', center = /center/.test(pi) || /center/.test(get(ds, 'align-items') || '') && /center/.test(get(ds, 'justify-items') || '');
        const box = [{ prop: 'display', val: /inline/.test(display) ? 'inline-flex' : 'flex' }];
        const kid = (tail, list) => extra.push({ sel: each(x.sel, 'nogrid', ' > ' + tail), decls: list.filter(Boolean) });
        const D = (prop, val) => ({ prop, val });
        // the margins (for the gaps) an earlier rule for this grid gave its children, and that this one doesn't: back to 0
        const had = new Set(singles.flatMap(s1 => [...(gridMarg.get(s1) || [])])), now = new Set();
        const m = (side, val) => { now.add(side); return D('margin-' + side, val); };
        if (!tpl || (tpl.list && tpl.list.length === 1 && isFr(tpl.list[0]))) {
          // one column (or one thing in the middle)
          box.push(D('flex-direction', 'column'), D('flex-wrap', 'nowrap'));
          if (center) box.push(D('align-items', 'center'), D('justify-content', 'center'));
          kid(':nth-child(n)', [D('flex', '0 0 auto')]);
          if (rg) kid(':nth-child(n+2)', [m('top', rg)]);
        } else if (tpl.auto) {
          // as many columns as fit
          box.push(D('flex-direction', 'row'), D('flex-wrap', 'wrap'), D('align-items', 'flex-start'));
          const mm = tpl.auto.match(/^minmax\(\s*([^,]+),/), w = mm ? mm[1].trim() : tpl.auto;
          kid(':nth-child(n)', [D('flex', `0 0 ${w}`), D('max-width', '100%'), cg && m('right', cg), rg && m('bottom', rg)]);
        } else if (tpl.list.every(isFr)) {
          // N equal columns
          const N = tpl.list.length;
          box.push(D('flex-direction', 'row'), D('flex-wrap', 'wrap'), D('align-items', 'flex-start'));
          kid(':nth-child(n)', [D('flex', `0 0 ${cg ? `calc((100% - ${N - 1} * ${cg}) / ${N})` : `${(100 / N).toFixed(4)}%`}`), cg && m('right', cg), rg && m('bottom', rg)]);
          if (cg) kid(`:nth-child(${N}n)`, [D('margin-right', '0')]);
        } else {
          // columns of their own sizes: one row of them
          box.push(D('flex-direction', 'row'), D('flex-wrap', 'nowrap'), D('align-items', get(ds, 'align-items') || 'stretch'));
          const K = tpl.list.length;
          tpl.list.forEach((t, k) => kid(`:nth-child(${K}n+${k + 1})`, parseDecls(flexOf(t))));
          if (cg) kid(':nth-child(n+2)', [m('left', cg)]);
        }
        const undo = [...had].filter(side => !now.has(side));
        if (undo.length) extra.splice(extra.length - 0, 0, { sel: each(x.sel, 'nogrid', ' > :nth-child(n)'), decls: undo.map(side => D('margin-' + side, '0')) });
        for (const s1 of singles) gridMarg.set(s1, now);
        extra.unshift({ sel: each(x.sel, 'nogrid'), decls: box });
        for (const s1 of singles) gridSels.add(s1);
        stats.grid++;
      } else if (get(ds, 'display') && singles.some(s1 => gridSels.has(s1))) {
        // no longer a grid (a later rule, a smaller screen): this display, and the children as they were
        const was = singles.filter(s1 => gridSels.has(s1)).join(',');
        extra.push({ sel: each(was, 'nogrid'), decls: [{ prop: 'display', val: get(ds, 'display') }, { prop: 'flex-wrap', val: 'nowrap' }, { prop: 'flex-direction', val: 'row' }] });
        const sides = [...new Set(singles.flatMap(s1 => [...(gridMarg.get(s1) || [])]))];
        extra.push({ sel: each(was, 'nogrid', ' > :nth-child(n)'), decls: [{ prop: 'flex', val: '0 1 auto' }].concat(sides.map(side => ({ prop: 'margin-' + side, val: '0' }))) });
        for (const s1 of singles) gridMarg.set(s1, new Set());
      }
      // position: sticky (Chromium 56): in the page's flow, but still above what follows
      if (/sticky/.test(get(ds, 'position') || '')) { extra.push({ sel: each(x.sel, 'nosticky'), decls: [{ prop: 'position', val: 'relative' }, { prop: 'top', val: 'auto' }, { prop: 'bottom', val: 'auto' }, { prop: 'left', val: 'auto' }] }); stats.sticky++; }
      // a grid item over all the columns
      const gc = get(ds, 'grid-column');
      if (gc && /(-1|span\s+\d{2,}|1\s*\/\s*-1)/.test(gc)) extra.push({ sel: each(x.sel, 'nogrid'), decls: [{ prop: 'flex', val: '0 0 100%' }, { prop: 'width', val: '100%' }] });
      // aspect-ratio (Chromium 88): the height from the width, with a float before the content
      const ar = get(ds, 'aspect-ratio');
      if (ar && /^\d*\.?\d+\s*\/\s*\d*\.?\d+$/.test(ar)) {
        const [w, h] = ar.split('/').map(Number), sels = singles.filter(s => !/(^|\s|>)(img|video|canvas|iframe)([.:#\[]|$)/.test(s));
        if (sels.length) {
          const pe = sels.some(s => pseudo.has(s + '::before') || pseudo.has(s + ':before')) ? '::after' : '::before';
          extra.push({ sel: sels.map(s => withHtml(s, 'noar')).join(','), decls: [{ prop: 'overflow', val: 'hidden' }] });
          extra.push({ sel: sels.map(s => withHtml(s, 'noar') + pe).join(','), decls: [{ prop: 'content', val: "''" }, { prop: 'float', val: 'left' }, { prop: 'width', val: '1px' }, { prop: 'margin-left', val: '-1px' }, { prop: 'padding-top', val: (h / w * 100).toFixed(4) + '%' }] });
          stats.ar++;
        }
      }
      out.push(...extra);
    }
    return out;
  }
  const outTree = fix(tree);
  // each selector on its own for the math rules (a list with html.nomath in front of only the first would be wrong)
  for (const m of math) m[1] = each(m[1].replace(/^html\.nomath /, '').replace(/^html\.nomath/, 'html'), 'nomath');
  return { css: printCss(outTree), stats, math };
}

/* ====================================================================================== JavaScript */
function legacyJs(code, where) {
  let r;
  try { r = transformSync(code, { loader: 'js', target: 'chrome53', charset: 'utf8', legalComments: 'none' }); }
  catch (e) { stop(`${where}: could not convert the script: ${e.message}`); }
  for (const w of r.warnings) console.warn(`legacy.mjs: ${where}: ${w.text}`);
  // the check: plain ES2016 (Chromium 53 runs that), no regex features it lacks
  try { acorn.parse(r.code, { ecmaVersion: 2016, sourceType: 'script' }); }
  catch (e) { const line = r.code.split('\n')[e.loc.line - 1] || ''; stop(`${where}: still too new for Chromium 53: ${e.message}: ${line.trim().slice(0, 120)}`); }
  if (/\\p\{|\(\?<[=!a-zA-Z]/.test(r.code)) stop(`${where}: a regex needs a newer engine (\\p{…}, lookbehind or a named group)`);
  if (/<\/script/i.test(r.code)) stop(`${where}: "</script" inside the script`);
  return r.code;
}

/* ====================================================================================== the page */
// country and language names, English, for engines without Intl.DisplayNames (from this machine's ICU)
function names() {
  const region = {}, language = {};
  const dr = new Intl.DisplayNames(['en'], { type: 'region' }), dl = new Intl.DisplayNames(['en'], { type: 'language' });
  for (let a = 65; a <= 90; a++) for (let b = 65; b <= 90; b++) {
    const c = String.fromCharCode(a, b);
    try { const n = dr.of(c); if (n && n !== c) region[c] = n; } catch {}
  }
  for (let a = 97; a <= 122; a++) for (let b = 97; b <= 122; b++) {
    const c = String.fromCharCode(a, b);
    try { const n = dl.of(c); if (n && n !== c) language[c] = n; } catch {}
  }
  return { region, language };
}

let mathRules = [];
let polyfills = readFileSync(join(here, 'legacy-polyfills.js'), 'utf8').replace('/*NAMES*/{}', JSON.stringify(names()));
try { acorn.parse(polyfills, { ecmaVersion: 5, sourceType: 'script' }); }
catch (e) { stop('legacy-polyfills.js must be plain ES5: ' + e.message); }

let nScripts = 0, cssStats = null;
html = html.replace(/<style>([\s\S]*?)<\/style>/g, (m, css) => { const r = legacyCss(css); cssStats = r.stats; mathRules = mathRules.concat(r.math); return '<style>' + r.css + '</style>'; });
polyfills = polyfills.replace('/*MATH*/[]', JSON.stringify(mathRules));
const biggest = Math.max(...[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1].length));
html = html.replace(/<script>([\s\S]*?)<\/script>/g, (m, code) => {
  nScripts++;
  // the main script says when it has run to the end (legacy-polyfills.js shows a message if it hasn't)
  return '<script>' + legacyJs(code, 'script ' + nScripts) + (code.length === biggest ? '\nwindow.__smRan = true;' : '') + '</script>';
});
if (/<script(?![^>]*\bsrc=)(?![^>]*type="application\/(ld\+)?json")[^>]*\S[^>]*>/.test(html.replace(/<script>/g, ''))) stop('a <script> with attributes the converter doesn\'t handle');
// the stand-ins before anything else
// (after <meta charset>: that has to stay within the page's first 1,024 bytes)
const at = html.match(/<meta charset[^>]*>/i) || html.match(/<head[^>]*>/i);
if (!at) stop('no <head>');
html = html.slice(0, at.index + at[0].length) + '\n<script>' + polyfills + '</script>' + html.slice(at.index + at[0].length);
writeFileSync(file, html);
console.log(`legacy.mjs: ${nScripts} script(s) for Chromium 53; CSS fallbacks: ${Object.entries(cssStats || {}).map(([k, v]) => `${k} ${v}`).join(', ')}; ${(html.length / 1024).toFixed(0)} KB`);
