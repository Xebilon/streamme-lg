/* StreamMe for LG: stand-ins for browser features that older LG TVs don't have.
 * webOS 4 (2018) runs web apps in Chromium 53, webOS 5 in 68, webOS 6 in 79. This script runs first, in plain old
 * JavaScript, and only fills in what's missing, so on newer TVs it changes nothing.
 * It also marks the page with classes for the CSS fallbacks (nogap, nogrid, noar, nomath, oldsel), and shows a message
 * instead of a black screen if StreamMe still can't start. */
(function () {
  var W = window, D = document, H = D.documentElement, AP = Array.prototype, SP = String.prototype;
  function def(o, k, v) { if (o && !(k in o)) Object.defineProperty(o, k, { value: v, writable: true, configurable: true }); }

  /* ---------- what went wrong, if StreamMe doesn't start ---------- */
  var errs = [];
  W.addEventListener('error', function (e) { if (errs.length < 6) errs.push(String(e.message || 'error') + (e.lineno ? ' (line ' + e.lineno + ')' : '')); });

  /* ---------- JavaScript ---------- */
  def(Object, 'values', function (o) { return Object.keys(o).map(function (k) { return o[k]; }); });
  def(Object, 'entries', function (o) { return Object.keys(o).map(function (k) { return [k, o[k]]; }); });
  def(Object, 'fromEntries', function (it) { var o = {}; Array.from(it, function (e) { o[e[0]] = e[1]; }); return o; });
  def(Object, 'getOwnPropertyDescriptors', function (o) {
    var d = {};
    Object.getOwnPropertyNames(o).concat(Object.getOwnPropertySymbols ? Object.getOwnPropertySymbols(o) : []).forEach(function (k) { d[k] = Object.getOwnPropertyDescriptor(o, k); });
    return d;
  });
  def(AP, 'flat', function (depth) {
    var out = [];
    (function f(a, d) { for (var i = 0; i < a.length; i++) { if (!(i in a)) continue; if (Array.isArray(a[i]) && d > 0) f(a[i], d - 1); else out.push(a[i]); } })(this, depth === undefined ? 1 : Math.floor(depth));
    return out;
  });
  def(AP, 'flatMap', function (fn, self) { return AP.map.call(this, fn, self).flat(1); });
  function pad(str, n, s, start) {
    str = String(str); s = s === undefined ? ' ' : String(s); n = n >> 0;
    if (str.length >= n || !s) return str;
    var p = ''; while (p.length < n - str.length) p += s; p = p.slice(0, n - str.length);
    return start ? p + str : str + p;
  }
  def(SP, 'padStart', function (n, s) { return pad(this, n, s, true); });
  def(SP, 'padEnd', function (n, s) { return pad(this, n, s, false); });
  def(SP, 'trimStart', function () { return String(this).replace(/^\s+/, ''); });
  def(SP, 'trimEnd', function () { return String(this).replace(/\s+$/, ''); });
  if (W.Promise) def(Promise.prototype, 'finally', function (f) {
    var C = this.constructor || Promise;
    return this.then(function (v) { return C.resolve(f()).then(function () { return v; }); }, function (e) { return C.resolve(f()).then(function () { throw e; }); });
  });

  // sorting that keeps equal items in their order (V8 before Chromium 70 didn't for more than 10 items)
  (function () {
    var a = []; for (var i = 0; i < 40; i++) a.push({ k: i % 3, i: i });
    a.sort(function (x, y) { return x.k - y.k; });
    for (var j = 1; j < a.length; j++) if (a[j].k === a[j - 1].k && a[j].i < a[j - 1].i) break;
    if (j === a.length) return;
    var sort = AP.sort;
    var cmp0 = function (x, y) {
      if (x === undefined) return y === undefined ? 0 : 1; if (y === undefined) return -1;
      x = String(x); y = String(y); return x < y ? -1 : x > y ? 1 : 0;
    };
    AP.sort = function (cmp) {
      var c = typeof cmp === 'function' ? cmp : cmp0, n = this.length, tmp = new Array(n);
      for (var i = 0; i < n; i++) tmp[i] = [this[i], i];
      sort.call(tmp, function (x, y) { return c(x[0], y[0]) || x[1] - y[1]; });
      for (i = 0; i < n; i++) this[i] = tmp[i][0];
      return this;
    };
  })();

  /* ---------- the page ---------- */
  // pointer events (Chromium 55): from the mouse events the Magic Remote's pointer makes
  if (!W.PointerEvent) {
    var capture = null;
    var relay = function (from, to) {
      D.addEventListener(from, function (e) {
        var t = capture && to !== 'pointerdown' ? capture : e.target; if (!t || !t.dispatchEvent) return;
        var ev = new MouseEvent(to, { bubbles: to !== 'pointerleave', cancelable: true, clientX: e.clientX, clientY: e.clientY, screenX: e.screenX, screenY: e.screenY,
          button: e.button, buttons: e.buttons, ctrlKey: e.ctrlKey, shiftKey: e.shiftKey, altKey: e.altKey, metaKey: e.metaKey, relatedTarget: e.relatedTarget });
        try { Object.defineProperty(ev, 'pointerId', { value: 1 }); Object.defineProperty(ev, 'pointerType', { value: 'mouse' }); Object.defineProperty(ev, 'isPrimary', { value: true }); } catch (er) {}
        if (!t.dispatchEvent(ev)) e.preventDefault();
        if (to === 'pointerup') capture = null;
      }, true);
    };
    relay('mousedown', 'pointerdown'); relay('mousemove', 'pointermove'); relay('mouseup', 'pointerup'); relay('mouseleave', 'pointerleave');
    def(Element.prototype, 'setPointerCapture', function () { capture = this; });
    def(Element.prototype, 'releasePointerCapture', function () { if (capture === this) capture = null; });
    def(Element.prototype, 'hasPointerCapture', function () { return capture === this; });
  }

  // IntersectionObserver's isIntersecting (Chromium 58): what's on screen gets its guide listings and pictures
  if (W.IntersectionObserverEntry && !('isIntersecting' in IntersectionObserverEntry.prototype)) {
    Object.defineProperty(IntersectionObserverEntry.prototype, 'isIntersecting', { get: function () { return this.intersectionRatio > 0; }, configurable: true });
  }
  function nodes(list) {
    var f = D.createDocumentFragment();
    for (var i = 0; i < list.length; i++) f.appendChild(list[i] instanceof Node ? list[i] : D.createTextNode(String(list[i])));
    return f;
  }
  [Element.prototype, Document.prototype, DocumentFragment.prototype].forEach(function (p) {
    def(p, 'append', function () { this.appendChild(nodes(arguments)); });
    def(p, 'prepend', function () { this.insertBefore(nodes(arguments), this.firstChild); });
  });
  [Element.prototype, CharacterData.prototype, DocumentType.prototype].forEach(function (p) {
    def(p, 'before', function () { if (this.parentNode) this.parentNode.insertBefore(nodes(arguments), this); });
    def(p, 'after', function () { if (this.parentNode) this.parentNode.insertBefore(nodes(arguments), this.nextSibling); });
    def(p, 'replaceWith', function () { if (this.parentNode) this.parentNode.replaceChild(nodes(arguments), this); });
  });
  def(Element.prototype, 'toggleAttribute', function (n, force) {
    var has = this.hasAttribute(n);
    if (force === undefined ? has : !force) { this.removeAttribute(n); return false; }
    this.setAttribute(n, ''); return true;
  });
  def(Element.prototype, 'getAttributeNames', function () { return AP.map.call(this.attributes, function (a) { return a.name; }); });

  // focus({ preventScroll }) (Chromium 64): put back where everything was scrolled to
  var pvOk = false;
  try { D.createElement('div').focus({ get preventScroll() { pvOk = true; return false; } }); } catch (e) {}
  if (!pvOk) {
    var focus0 = HTMLElement.prototype.focus;
    HTMLElement.prototype.focus = function (o) {
      if (!o || !o.preventScroll) return focus0.call(this);
      var saved = [], x = W.pageXOffset, y = W.pageYOffset;
      for (var p = this.parentElement; p; p = p.parentElement) if (p.scrollTop || p.scrollLeft) saved.push([p, p.scrollTop, p.scrollLeft]);
      focus0.call(this);
      for (var i = 0; i < saved.length; i++) { saved[i][0].scrollTop = saved[i][1]; saved[i][0].scrollLeft = saved[i][2]; }
      if (W.pageXOffset !== x || W.pageYOffset !== y) W.scrollTo(x, y);
    };
  }

  // scrolling with options (Chromium 61), and scrollIntoView({ block: 'nearest' }) that keeps clear of the top bar
  // where scroll-margin isn't there (Chromium 69)
  var st = H.style, wTo = W.scrollTo, wBy = W.scrollBy, EP = Element.prototype;
  if (!('scrollBehavior' in st)) {
    W.scrollTo = W.scroll = function (a, b) {
      if (a && typeof a === 'object') return wTo.call(W, a.left !== undefined ? +a.left : W.pageXOffset, a.top !== undefined ? +a.top : W.pageYOffset);
      return wTo.apply(W, arguments);
    };
    W.scrollBy = function (a, b) { if (a && typeof a === 'object') return wBy.call(W, +a.left || 0, +a.top || 0); return wBy.apply(W, arguments); };
    EP.scrollTo = EP.scroll = function (a, b) {
      if (a && typeof a === 'object') { if (a.left !== undefined) this.scrollLeft = +a.left; if (a.top !== undefined) this.scrollTop = +a.top; }
      else { this.scrollLeft = +a || 0; this.scrollTop = +b || 0; }
    };
    EP.scrollBy = function (a, b) {
      if (a && typeof a === 'object') { this.scrollLeft += +a.left || 0; this.scrollTop += +a.top || 0; }
      else { this.scrollLeft += +a || 0; this.scrollTop += +b || 0; }
    };
  }
  if (!('scrollMarginTop' in st)) {
    var siv = EP.scrollIntoView;
    var delta = function (a, b, lo, hi, mode) {
      if (mode === 'start') return a - lo;
      if (mode === 'end') return b - hi;
      if (mode === 'center') return (a + b) / 2 - (lo + hi) / 2;
      if (a >= lo && b <= hi) return 0;
      if (a < lo) return b - a > hi - lo ? 0 : a - lo;
      return b - a > hi - lo ? a - lo : b - hi;
    };
    EP.scrollIntoView = function (o) {
      if (o === undefined || o === true || o === false) o = { block: o === false ? 'end' : 'start' };
      if (typeof o !== 'object' || !o) return siv.call(this, true);
      var block = o.block || 'start', inline = o.inline || 'nearest', r = this.getBoundingClientRect();
      for (var p = this.parentElement; p && p !== D.body && p !== H; p = p.parentElement) {
        var cs = getComputedStyle(p);
        var sy = /auto|scroll|overlay/.test(cs.overflowY) && p.scrollHeight > p.clientHeight;
        var sx = /auto|scroll|overlay/.test(cs.overflowX) && p.scrollWidth > p.clientWidth;
        if (!sy && !sx) continue;
        var pr = p.getBoundingClientRect();
        if (sy) p.scrollTop += delta(r.top, r.bottom, pr.top + p.clientTop, pr.top + p.clientTop + p.clientHeight, block);
        if (sx) p.scrollLeft += delta(r.left, r.right, pr.left + p.clientLeft, pr.left + p.clientLeft + p.clientWidth, inline);
        r = this.getBoundingClientRect();
      }
      // the window: below a top bar that stays on screen
      var lo = 0, tb = D.querySelector('.topbar');
      if (tb && !this.closest('.topbar') && this.closest('#main')) {
        var pos = getComputedStyle(tb).position;
        if (pos === 'sticky' || pos === 'fixed') lo = Math.max(0, tb.getBoundingClientRect().bottom + 18);
      }
      // (positions are in the page's own pixels; the window scrolls in the screen's, which differ by the page's zoom)
      var z = parseFloat(H.style.zoom) || 1, vh = W.innerHeight / z, vw = W.innerWidth / z;
      var dy = delta(r.top, r.bottom, lo, vh - 24 / z, block), dx = delta(r.left, r.right, 0, vw, inline);
      if (dx || dy) wBy.call(W, Math.round(dx * z), Math.round(dy * z));
    };
  }

  // AbortController (Chromium 66), and fetch that can be called off with it
  if (!W.AbortController) {
    var abortErr = function () {
      try { return new DOMException('The operation was aborted.', 'AbortError'); }
      catch (e) { var er = new Error('The operation was aborted.'); er.name = 'AbortError'; return er; }
    };
    var Signal = function () { this.aborted = false; this.onabort = null; this._l = []; };
    Signal.prototype.addEventListener = function (t, f) { if (t === 'abort' && f) this._l.push(f); };
    Signal.prototype.removeEventListener = function (t, f) { this._l = this._l.filter(function (x) { return x !== f; }); };
    Signal.prototype.dispatchEvent = function () { return true; };
    Signal.prototype.throwIfAborted = function () { if (this.aborted) throw abortErr(); };
    W.AbortSignal = Signal;
    W.AbortController = function () { this.signal = new Signal(); };
    W.AbortController.prototype.abort = function () {
      var s = this.signal; if (s.aborted) return; s.aborted = true;
      var ev = { type: 'abort', target: s };
      if (typeof s.onabort === 'function') s.onabort(ev);
      s._l.slice().forEach(function (f) { try { f.call(s, ev); } catch (e) {} });
    };
    var fetch0 = W.fetch;
    if (fetch0) W.fetch = function (input, init) {
      var s = init && init.signal;
      if (!(s instanceof Signal)) return fetch0.apply(W, arguments);
      var rest = {}; for (var k in init) if (k !== 'signal') rest[k] = init[k];
      if (s.aborted) return Promise.reject(abortErr());
      return new Promise(function (ok, no) { s.addEventListener('abort', function () { no(abortErr()); }); fetch0.call(W, input, rest).then(ok, no); });
    };
  }

  // names of countries and languages (Intl.DisplayNames, Chromium 81), in English
  if (W.Intl && !Intl.DisplayNames) {
    var NAMES = /*NAMES*/{};
    Intl.DisplayNames = function (loc, o) { this.t = (o && o.type) === 'language' ? 'language' : 'region'; };
    Intl.DisplayNames.prototype.of = function (c) {
      var k = String(c || ''), t = NAMES[this.t] || {};
      return t[this.t === 'region' ? k.toUpperCase() : k.toLowerCase().split('-')[0]] || k;
    };
  }

  /* ---------- classes for the CSS fallbacks ---------- */
  function flexGap() {
    var d = D.createElement('div');
    d.style.cssText = 'display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden';
    d.appendChild(D.createElement('div')); d.appendChild(D.createElement('div'));
    D.body.appendChild(d); var ok = d.scrollHeight === 1; D.body.removeChild(d); return ok;
  }
  function selOk(s) { try { D.querySelector(s); return true; } catch (e) { return false; } }
  var sup = W.CSS && CSS.supports ? function (p, v) { return CSS.supports(p, v); } : function () { return false; };
  if (!sup('display', 'grid')) H.classList.add('nogrid');
  if (!sup('aspect-ratio', '1/1')) H.classList.add('noar');
  if (!sup('width', 'min(1px, 2px)')) H.classList.add('nomath');
  if (!sup('position', 'sticky')) H.classList.add('nosticky');
  if (!selOk(':focus-visible') || !selOk(':focus-within')) H.classList.add('oldsel');
  function marks() { try { if (!flexGap()) H.classList.add('nogap'); } catch (e) {} dropUnused(); }
  // the fallbacks this TV doesn't need come out of the style sheet: there are hundreds of them, and a web engine checks
  // rules like these against every element each time something on the screen changes, which makes a TV a lot slower
  function dropUnused() {
    var off = ['nogap', 'nogrid', 'noar', 'nomath', 'nosticky', 'oldsel'].filter(function (c) { return !H.classList.contains(c); });
    if (!off.length) return;
    var re = new RegExp('^\\s*html\\.(' + off.join('|') + ')(?![\\w-])'), n = 0;
    function walk(list, owner) {
      for (var i = list.length - 1; i >= 0; i--) {
        var r = list[i];
        if (r.type === 1) { if (r.selectorText && r.selectorText.split(',').every(function (x) { return re.test(x); })) { owner.deleteRule(i); n++; } }
        else if (r.cssRules) walk(r.cssRules, r);
      }
    }
    for (var k = 0; k < D.styleSheets.length; k++) { try { walk(D.styleSheets[k].cssRules, D.styleSheets[k]); } catch (e) {} }
    W.__smDropped = n;
  }
  if (D.body) marks(); else D.addEventListener('DOMContentLoaded', marks);

  // min() / max() / clamp() (Chromium 79): worked out here, for this TV's window and text size (the page is zoomed
  // by --z), as rules in a style sheet of their own, again when either changes
  var MATH = /*MATH*/[];
  if (H.classList.contains('nomath') && MATH.length) {
    var mathEval = function (expr, z, vw, vh) {
      var e = String(expr).replace(/var\(--z\s*,\s*1\)|var\(--z\)/g, String(z));
      if (/%|var\(|\d(em|rem|ch|ex|vmin|vmax)\b/.test(e)) return null;
      e = e.replace(/calc\(/g, '(').replace(/(-?\d*\.?\d+)(px|vw|vh)?/g, function (m, n, u) { return u === 'vw' ? '(' + n + '*' + vw + ')' : u === 'vh' ? '(' + n + '*' + vh + ')' : n; });
      if (!/^[\d.\s+\-*\/()]+$/.test(e)) return null;
      try { var v = Function('return (' + e + ')')(); return isFinite(v) ? v : null; } catch (er) { return null; }
    };
    var splitArgs = function (s) { var out = [], d = 0, cur = ''; for (var i = 0; i < s.length; i++) { var c = s[i]; if (c === '(') d++; if (c === ')') d--; if (c === ',' && !d) { out.push(cur.trim()); cur = ''; } else cur += c; } out.push(cur.trim()); return out; };
    var mathValue = function (v, z, vw, vh) {
      var out = '', k = 0, re = /\b(min|max|clamp)\(/g, hit;
      while (k < v.length) {
        re.lastIndex = k; hit = re.exec(v);
        if (!hit) { out += v.slice(k); break; }
        out += v.slice(k, hit.index);
        var depth = 1, j = hit.index + hit[0].length;
        for (; j < v.length && depth; j++) { if (v[j] === '(') depth++; else if (v[j] === ')') depth--; }
        var parts = splitArgs(mathValue(v.slice(hit.index + hit[0].length, j - 1), z, vw, vh)), nums = parts.map(function (p) { return mathEval(p, z, vw, vh); });
        var r = null, all = nums.every(function (n) { return n !== null; });
        if (all) r = hit[1] === 'min' ? Math.min.apply(null, nums) : hit[1] === 'max' ? Math.max.apply(null, nums) : Math.max(nums[0], Math.min(nums[1], nums[2]));
        else for (var q = 0; q < nums.length; q++) if (nums[q] !== null) { r = nums[q]; break; }
        out += r === null ? parts[0] : Math.round(r * 100) / 100 + 'px';
        k = j;
      }
      return out;
    };
    var mathSheet = null, mathKey = '';
    var mathApply = function () {
      var z = parseFloat(H.style.getPropertyValue('--z')) || parseFloat(getComputedStyle(H).getPropertyValue('--z')) || 1;
      var vw = W.innerWidth / 100, vh = W.innerHeight / 100, key = z + ' ' + vw + ' ' + vh;
      if (key === mathKey) return; mathKey = key;
      var css = MATH.map(function (m) {
        var rule = m[1] + '{' + m[2] + ':' + mathValue(m[3], z, vw, vh) + (m[4] ? ' !important' : '') + '}';
        return m[0] ? m[0] + '{' + rule + '}' : rule;
      }).join('\n');
      if (!mathSheet) { mathSheet = D.createElement('style'); mathSheet.id = 'legacyMath'; }
      mathSheet.textContent = css;
      if (!mathSheet.parentNode) (D.head || H).appendChild(mathSheet);
    };
    D.addEventListener('DOMContentLoaded', mathApply);
    W.addEventListener('resize', mathApply);
    try { new MutationObserver(mathApply).observe(H, { attributes: true, attributeFilter: ['style'] }); } catch (e) {}
  }

  // :focus-within (Chromium 60): the element in focus and the ones around it get the class "fw"
  if (!selOk(':focus-within')) {
    var marked = [];
    D.addEventListener('focusin', function (e) {
      var keep = [];
      for (var n = e.target; n && n.classList; n = n.parentElement) { keep.push(n); n.classList.add('fw'); }
      marked.forEach(function (m) { if (keep.indexOf(m) < 0) m.classList.remove('fw'); });
      marked = keep;
    }, true);
    D.addEventListener('focusout', function (e) {
      if (e.relatedTarget) return;
      setTimeout(function () { if (D.activeElement && D.activeElement !== D.body) return; marked.forEach(function (m) { m.classList.remove('fw'); }); marked = []; }, 0);
    }, true);
  }

  /* ---------- instead of a black screen ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  // the page's own script marks the end of its first run (legacy.mjs adds that): without it, StreamMe didn't start
  function check() {
    var b = D.body; if (!b || W.__smRan || D.getElementById('bootFail')) return;
    var info = '';
    try { var di = JSON.parse((W.PalmSystem && PalmSystem.deviceInfo) || '{}'); info = [di.modelName, di.platformVersion && 'webOS ' + di.platformVersion].filter(Boolean).join(', '); } catch (e) {}
    var chrome = (navigator.userAgent.match(/Chrome\/(\d+)/) || [])[1];
    var d = D.createElement('div'); d.id = 'bootFail';
    d.setAttribute('style', 'position:fixed;left:0;top:0;right:0;bottom:0;z-index:99999;background:#0b0b10;color:#fff;font:26px/1.5 sans-serif;padding:110px 150px');
    d.innerHTML = '<div style="font-size:42px;font-weight:700;margin-bottom:18px">StreamMe couldn\u2019t start on this TV</div>'
      + '<div style="color:#bbb;margin-bottom:26px">Please send this to the StreamMe project on GitHub (Issues), with your TV\u2019s model.</div>'
      + '<div style="font-family:monospace;font-size:22px;white-space:pre-wrap;color:#ff9db0">' + esc(errs.join('\n') || 'StreamMe\u2019s script stopped before it had started (no error was reported).') + '</div>'
      + '<div style="color:#888;margin-top:26px;font-size:22px">' + esc((info ? info + ' \u00b7 ' : '') + 'web engine Chromium ' + (chrome || '?') + ' \u00b7 StreamMe ' + (W.STREAMME_VERSION || '')) + '</div>';
    b.appendChild(d);
  }
  W.addEventListener('load', function () { setTimeout(check, 3000); setTimeout(check, 15000); });
})();
