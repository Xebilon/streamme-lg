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
