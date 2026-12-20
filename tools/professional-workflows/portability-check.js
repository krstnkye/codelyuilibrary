#!/usr/bin/env node
/* Standalone portability check for an exported site or starter kit.
   Serves <dir> with a minimal static server (not the Codely server), opens every HTML page in
   Chromium at 320, 390 and 1440px, and records console errors, failed or external requests,
   horizontal overflow, h1 count and lang. Optional screenshots.
   Usage: node tools/professional-workflows/portability-check.js <dir> [--out report.json] [--shots dir] [--reduced-motion]
   This proves "opens and renders in a plain static host with no Codely runtime"; it is not an accessibility audit. */
'use strict';
var fs = require('fs'), path = require('path'), http = require('http');
var TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.md': 'text/markdown' };
function opt(n) { var i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; }

function pages(dir, rel) {
  var out = [];
  fs.readdirSync(path.join(dir, rel || '')).forEach(function (name) {
    var r = path.join(rel || '', name), full = path.join(dir, r);
    if (fs.statSync(full).isDirectory()) { if (name !== 'node_modules') out = out.concat(pages(dir, r)); }
    else if (/\.html$/.test(name)) out.push(r.split(path.sep).join('/'));
  });
  return out.sort();
}

function serve(dir) {
  return new Promise(function (resolve) {
    var server = http.createServer(function (req, res) {
      var p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
      var file = path.join(dir, p); if (file.indexOf(path.resolve(dir)) !== 0 || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end('not found'); }
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' }); fs.createReadStream(file).pipe(res);
    });
    server.listen(0, '127.0.0.1', function () { resolve(server); });
  });
}

async function check(dir, options) {
  options = options || {};
  dir = path.resolve(dir);
  var chromium = require('playwright').chromium;
  var server = await serve(dir), base = 'http://127.0.0.1:' + server.address().port + '/';
  var browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
  var results = [];
  try {
    for (var p of pages(dir)) {
      for (var width of [320, 390, 1440]) {
        var ctx = await browser.newContext({ viewport: { width: width, height: 900 }, reducedMotion: options.reducedMotion ? 'reduce' : 'no-preference' });
        var page = await ctx.newPage(), errors = [], failed = [], external = [];
        page.on('console', function (m) { if (m.type() === 'error') errors.push(m.text()); });
        page.on('pageerror', function (e) { errors.push(String(e.message || e)); });
        page.on('requestfailed', function (r) { failed.push(r.url()); });
        await page.route('**/*', function (route) { var u = route.request().url(); if (u.indexOf(base) !== 0 && !/^data:/.test(u)) { external.push(u); return route.abort(); } return route.continue(); });
        var resp = await page.goto(base + p, { waitUntil: 'load' });
        await page.waitForTimeout(300);
        var m = await page.evaluate(function () { var d = document.documentElement; return { lang: d.getAttribute('lang'), title: document.title, h1: document.querySelectorAll('h1').length, overflow: Math.max(0, d.scrollWidth - d.clientWidth), main: !!document.querySelector('main') }; });
        if (options.shots && (width === 390 || width === 1440)) { fs.mkdirSync(options.shots, { recursive: true }); await page.screenshot({ path: path.join(options.shots, p.replace(/\//g, '_').replace(/\.html$/, '') + '-' + width + '.png'), fullPage: false }); }
        results.push({ page: p, width: width, status: resp && resp.status(), consoleErrors: errors, failedRequests: failed.filter(function (u) { return external.indexOf(u) < 0; }), externalRequests: external, metrics: m,
          ok: resp && resp.status() === 200 && !errors.length && !failed.filter(function (u) { return external.indexOf(u) < 0; }).length && m.overflow === 0 && m.h1 === 1 && !!m.lang && m.main });
        await ctx.close();
      }
    }
  } finally { await browser.close(); server.close(); }
  return { dir: dir, checkedAt: new Date().toISOString(), host: 'plain Node static server, external requests blocked', pages: results.length, passed: results.filter(function (r) { return r.ok; }).length, results: results };
}

if (require.main === module) {
  check(process.argv[2], { shots: opt('--shots'), reducedMotion: process.argv.indexOf('--reduced-motion') > 0 }).then(function (r) {
    if (opt('--out')) fs.writeFileSync(opt('--out'), JSON.stringify(r, null, 1) + '\n');
    r.results.filter(function (x) { return !x.ok; }).forEach(function (x) { console.log('FAIL ' + x.page + ' @' + x.width + ' ' + JSON.stringify({ status: x.status, errors: x.consoleErrors, failed: x.failedRequests, m: x.metrics })); });
    console.log(r.passed + '/' + r.pages + ' page-width checks passed in ' + r.dir);
    process.exit(r.passed === r.pages ? 0 : 1);
  }).catch(function (e) { console.error(e); process.exit(2); });
}
module.exports = { check: check };
