/*
 * StreamMe for LG: a small service on the TV that keeps LG's Developer Mode session going.
 *
 * StreamMe is installed with LG's Developer Mode, and LG ends that session after 1,000 hours;
 * the TV then removes apps installed that way. LG's own Developer Mode app has a button that
 * starts the 1,000 hours again. This service does the same thing, using the same LG addresses:
 *
 *   https://developer.lge.com/secure/ResetDevModeSession.dev?sessionToken=KEY   (renew)
 *   https://developer.lge.com/secure/CheckDevModeSession.dev?sessionToken=KEY   (time left)
 *
 * KEY is the TV's own Developer Mode session key, which the Developer Mode app keeps in
 * /var/luna/preferences/devmode_enabled. If the service can't read that file, StreamMe asks you
 * to paste the key once (it's sent here with the call). The key is only ever sent to LG.
 *
 * StreamMe calls  luna://app.streamme.lg.service/session  { renew: true|false, token: "" }
 * and gets back   { returnValue, ok, renewed, left, why }  (why: noToken | network | rejected)
 */
'use strict';
var Service = require('webos-service');
var fs = require('fs');
var https = require('https');

var service = new Service('app.streamme.lg.service');
var TOKEN_FILE = '/var/luna/preferences/devmode_enabled';
var VALID = /^[0-9a-zA-Z]{4,256}$/;

function lge(path, token, done) {
  var finished = false;
  function end(err, json) { if (!finished) { finished = true; done(err, json); } }
  var req = https.get({
    host: 'developer.lge.com',
    path: path + '?sessionToken=' + encodeURIComponent(token),
    headers: { 'User-Agent': 'StreamMe-LG' },
    timeout: 15000
  }, function (res) {
    var body = '';
    res.setEncoding('utf8');
    res.on('data', function (c) { if (body.length < 65536) body += c; });
    res.on('end', function () {
      var json = null;
      try { json = JSON.parse(body); } catch (e) { /* not JSON */ }
      end(null, json);
    });
  });
  req.on('timeout', function () { req.abort(); end(new Error('timeout')); });
  req.on('error', function (e) { end(e); });
}

function readToken(done) {
  fs.readFile(TOKEN_FILE, 'utf8', function (err, text) {
    var t = String(text || '').trim();
    done(!err && VALID.test(t) ? t : '');
  });
}

service.register('session', function (message) {
  var p = message.payload || {};
  readToken(function (fromTv) {
    var given = String(p.token || '').trim();
    var token = fromTv || (VALID.test(given) ? given : '');
    var from = fromTv ? 'tv' : 'app';
    if (!token) { message.respond({ returnValue: true, ok: false, why: 'noToken' }); return; }

    function check(renewed) {
      lge('/secure/CheckDevModeSession.dev', token, function (err, j) {
        if (err || !j) { message.respond({ returnValue: true, ok: renewed, renewed: renewed, left: '', why: renewed ? '' : 'network', from: from }); return; }
        var ok = j.result === 'success';
        message.respond({ returnValue: true, ok: ok, renewed: renewed && ok, left: ok ? String(j.errorMsg || '') : '', why: ok ? '' : 'rejected', from: from });
      });
    }

    if (!p.renew) { check(false); return; }
    lge('/secure/ResetDevModeSession.dev', token, function (err, j) {
      if (err) { message.respond({ returnValue: true, ok: false, why: 'network', from: from }); return; }
      if (!j || j.result !== 'success') { message.respond({ returnValue: true, ok: false, why: 'rejected', from: from }); return; }
      check(true);
    });
  });
});

/* ------------------------------------------------------------------------------------------------
 * Asking other servers for StreamMe, because a TV app may only ask servers that allow it (CORS),
 * and WebDAV storage, guide (XMLTV) and subtitle servers usually don't.
 *   luna://app.streamme.lg.service/http       { method, url, headers, body, b64 }  ->  { status, body }   (b64: the body as base64)
 *   luna://app.streamme.lg.service/xmltv      { url, want }  ->  { ok, chans, map, stats }   (reads your own guide)
 *   luna://app.streamme.lg.service/xmltvProg  { xids: [...] }  ->  { prog }   (its programmes, a few channels at a time)
 * Only addresses you typed into StreamMe (and SubDL and OpenSubtitles, with the keys you typed in, when you search
 * subtitles) are asked; nothing is sent anywhere else.
 * ------------------------------------------------------------------------------------------------ */
var http = require('http');
var zlib = require('zlib');
var urlMod = require('url');
var xmltvCore = require('./xmltv-core.js');

function request(method, address, headers, body, redirects, onRes) {
  var u; try { u = urlMod.parse(address); } catch (e) { onRes(e); return; }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') { onRes(new Error('address')); return; }
  var lib = u.protocol === 'https:' ? https : http;
  var opts = { method: method, hostname: u.hostname, port: u.port, path: u.path, headers: headers || {}, timeout: 30000 };
  var req = lib.request(opts, function (res) {
    if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && redirects > 0 && (method === 'GET' || method === 'PROPFIND')) {
      res.resume();
      request(method, urlMod.resolve(address, res.headers.location), headers, body, redirects - 1, onRes);
      return;
    }
    onRes(null, res);
  });
  req.on('timeout', function () { req.abort(); });
  req.on('error', function (e) { onRes(e); });
  if (body) req.write(body);
  req.end();
}

service.register('http', function (message) {
  var p = message.payload || {};
  var h = p.headers || {};
  if (p.body) h['Content-Length'] = Buffer.byteLength(p.body);
  request(String(p.method || 'GET').toUpperCase(), String(p.url || ''), h, p.body || '', 5, function (err, res) {
    if (err) { message.respond({ returnValue: true, ok: false, why: 'network', errorText: String(err.message || err) }); return; }
    var chunks = [], size = 0;
    res.on('data', function (c) { size += c.length; if (size <= 8 * 1048576) chunks.push(c); });
    // b64: a file that isn't text (a subtitle zip), as base64
    res.on('end', function () { message.respond({ returnValue: true, ok: true, status: res.statusCode, body: Buffer.concat(chunks).toString(p.b64 ? 'base64' : 'utf8') }); });
    res.on('error', function () { message.respond({ returnValue: true, ok: false, why: 'network' }); });
  });
});

var lastGuide = null;   // the guide just read, until StreamMe has taken its programmes
var GUIDE_FILE = require('os').tmpdir() + '/streamme-xmltv.json';

service.register('xmltv', function (message) {
  var p = message.payload || {};
  request('GET', String(p.url || ''), { 'User-Agent': 'StreamMe-LG', 'Accept-Encoding': 'gzip' }, '', 5, function (err, res) {
    if (err) { message.respond({ returnValue: true, ok: false, why: 'network', errorText: String(err.message || err) }); return; }
    if (res.statusCode !== 200) { res.resume(); message.respond({ returnValue: true, ok: false, why: 'HTTP ' + res.statusCode }); return; }
    var reader = xmltvCore.XmltvReader(p.want || {});
    var first = true, src = res, failed = false;
    var fail = function (why) { if (failed) return; failed = true; message.respond({ returnValue: true, ok: false, why: why }); };
    res.once('data', function (c) {
      // gzip by its first bytes (a .gz file), or by the server saying so
      var gz = (c[0] === 0x1f && c[1] === 0x8b) || /gzip/i.test(res.headers['content-encoding'] || '');
      res.pause();
      if (gz) { var z = zlib.createGunzip(); z.on('error', function () { fail('gzip'); }); res.pipe(z); src = z; z.write(c); }
      src.setEncoding && src.setEncoding('utf8');
      if (!gz) reader.feed(c.toString('utf8'));
      src.on('data', function (t) { reader.feed(typeof t === 'string' ? t : t.toString('utf8')); });
      src.on('end', function () {
        if (failed) return;
        var r = reader.done();
        lastGuide = r.prog;
        try { fs.writeFileSync(GUIDE_FILE, JSON.stringify(r.prog)); } catch (e) { /* only memory, then */ }
        message.respond({ returnValue: true, ok: true, chans: r.chans, map: r.map, stats: r.stats });
      });
      res.resume();
      first = false;
    });
    res.on('error', function () { fail('network'); });
  });
});

service.register('xmltvProg', function (message) {
  var xids = (message.payload && message.payload.xids) || [];
  if (!lastGuide) { try { lastGuide = JSON.parse(fs.readFileSync(GUIDE_FILE, 'utf8')); } catch (e) { lastGuide = {}; } }
  var out = {};
  xids.forEach(function (x) { if (lastGuide[x]) out[x] = lastGuide[x]; });
  message.respond({ returnValue: true, prog: out });
});
