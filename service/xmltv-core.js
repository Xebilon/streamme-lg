/* StreamMe: reading an XMLTV guide in pieces as it downloads (shared by the app's page and the LG TV's service).
   Plain older JavaScript on purpose, so it also runs in the TV's Node.js. */
function xmNorm(s) {
  s = String(s || '').toLowerCase();
  // the country in front: "SE: ", "SE | ", "|SE| ", "SE ▎", "┃SE┃ ", "SE • " (brackets go below)
  s = s.replace(/^\s*[|\u2502\u2503\u2551\u258e\uff5c]?\s*[a-z]{2,4}\s*[|:\u2022\-\u2013\u2502\u2503\u2551\u258e\uff5c]+\s*/, '');
  s = s.replace(/\[[^\]]*\]|\([^)]*\)/g, ' ');
  s = s.replace(/\b(hd|fhd|uhd|sd|hq|lq|4k|8k|hevc|h\.?26[45]|50fps|60fps|backup|raw)\b/g, ' ');
  try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { /* old engines */ }
  return s.replace(/&/g, 'and').replace(/[^a-z0-9+]+/g, '');
}
function xmIdKeys(id) {
  var l = String(id || '').toLowerCase().trim(), base = l.replace(/\.[a-z]{2,3}$/, '');
  return [l, base, xmNorm(base)];
}
/* want: { cand: { key: [sid, ...] }, manual: [xid, ...], from: ms, to: ms }
   result: { chans: [[xid, name]], map: { sid: xid }, prog: { xid: [[start, end, title, desc]] }, stats } */
function XmltvReader(want) {
  var buf = '', chans = [], map = {}, keep = {}, prog = {}, nProg = 0, nChan = 0;
  var cand = want.cand || {}, from = want.from || 0, to = want.to || 8e15;
  (want.manual || []).forEach(function (x) { keep[x] = 1; });
  var ent = function (s) {
    return s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/&(amp|lt|gt|quot|apos|#(\d+)|#x([0-9a-fA-F]+));/g, function (m, n, d, h) {
      return n === 'amp' ? '&' : n === 'lt' ? '<' : n === 'gt' ? '>' : n === 'quot' ? '"' : n === 'apos' ? "'" : String.fromCharCode(d ? +d : parseInt(h, 16));
    });
  };
  var attr = function (tag, a) { var m = new RegExp('\\s' + a + '\\s*=\\s*"([^"]*)"').exec(tag) || new RegExp('\\s' + a + "\\s*=\\s*'([^']*)'").exec(tag); return m ? ent(m[1]) : ''; };
  var inner = function (el, t) { var m = new RegExp('<' + t + '(\\s[^>]*)?>([\\s\\S]*?)</' + t + '>').exec(el); return m ? ent(m[2]).replace(/<[^>]+>/g, '').trim() : ''; };
  var time = function (s) {
    var m = /^(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)?\s*([+-]\d{4})?/.exec(String(s).trim()); if (!m) return 0;
    var t = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0));
    if (m[7]) { var sg = m[7].charAt(0) === '-' ? -1 : 1; t -= sg * (+m[7].slice(1, 3) * 60 + +m[7].slice(3, 5)) * 60000; }
    return t;
  };
  function channel(el) {
    var id = attr(el.slice(0, el.indexOf('>') + 1), 'id'); if (!id) return;
    nChan++;
    var names = [], re = /<display-name[^>]*>([\s\S]*?)<\/display-name>/g, m;
    while ((m = re.exec(el))) names.push(ent(m[1]).trim());
    if (chans.length < 12000) chans.push([id, names[0] || id]);
    var keys = xmIdKeys(id); names.forEach(function (n) { keys.push(xmNorm(n)); });
    keys.forEach(function (k) {
      var sids = k && cand[k]; if (!sids) return;
      sids.forEach(function (sid) { if (!map[sid]) { map[sid] = id; keep[id] = 1; } });
    });
  }
  function programme(el) {
    var head = el.slice(0, el.indexOf('>') + 1), id = attr(head, 'channel');
    if (!keep[id]) return;
    var s = time(attr(head, 'start')), e = time(attr(head, 'stop'));
    if (!s || !e || e <= from || s >= to) return;
    var t = inner(el, 'title'), sub = inner(el, 'sub-title'), d = inner(el, 'desc');
    (prog[id] || (prog[id] = [])).push([s, e, t + (sub && sub !== t ? ': ' + sub : ''), d.slice(0, 220)]);
    nProg++;
  }
  function take() {
    for (;;) {
      var c = buf.indexOf('<channel'), p = buf.indexOf('<programme');
      var at = c < 0 ? p : p < 0 ? c : Math.min(c, p);
      if (at < 0) { buf = buf.slice(Math.max(0, buf.length - 12)); return; }
      var isC = at === c, close = isC ? '</channel>' : '</programme>';
      var end = buf.indexOf(close, at);
      if (end < 0) { buf = buf.slice(at); return; }
      var el = buf.slice(at, end + close.length);
      buf = buf.slice(end + close.length);
      if (isC) channel(el); else programme(el);
    }
  }
  return {
    feed: function (text) { buf += text; take(); },
    done: function () {
      take();
      for (var k in prog) prog[k].sort(function (a, b) { return a[0] - b[0]; });
      var matched = 0; for (var s in map) matched++;
      return { chans: chans, map: map, prog: prog, stats: { channels: nChan, matched: matched, programmes: nProg } };
    }
  };
}
if (typeof module !== 'undefined') module.exports = { XmltvReader: XmltvReader, xmNorm: xmNorm };
