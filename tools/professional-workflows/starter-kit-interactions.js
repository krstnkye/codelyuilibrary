#!/usr/bin/env node
/* Interaction acceptance for starter-kits/saas-app-shell in Chromium on a plain static server.
   Usage: node tools/professional-workflows/starter-kit-interactions.js [--out report.json] [--shots dir] */
'use strict';
var fs = require('fs'), path = require('path'), http = require('http');
var DIR = path.resolve(__dirname, '../../starter-kits/saas-app-shell');
function opt(n) { var i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; }
(async function () {
  var server = http.createServer(function (q, r) { var p = q.url.split('?')[0]; if (p.endsWith('/')) p += 'index.html'; var f = path.join(DIR, p); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': /\.html$/.test(f) ? 'text/html' : /\.css$/.test(f) ? 'text/css' : /\.js$/.test(f) ? 'text/javascript' : 'application/json' }); r.end(fs.readFileSync(f)); }).listen(0, '127.0.0.1');
  await new Promise(function (r) { server.on('listening', r); });
  var base = 'http://127.0.0.1:' + server.address().port + '/', shots = opt('--shots');
  var browser = await require('playwright').chromium.launch({ executablePath: process.env.CHROME_PATH || undefined }), results = [];
  async function step(name, fn) { try { await fn(); results.push({ name: name, ok: true }); } catch (e) { results.push({ name: name, ok: false, error: String(e.message || e).split('\n')[0] }); } }
  function assert(c, m) { if (!c) throw new Error(m); }
  var page = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage(), errors = [];
  page.on('pageerror', function (e) { errors.push(e.message); }); page.on('console', function (m) { if (m.type() === 'error') errors.push(m.text()); });
  await step('dashboard loads rows from JSON', async function () { await page.goto(base); await page.waitForSelector('[data-state="ready"]:not([hidden])'); assert(await page.locator('tbody tr').count() === 5, 'expected 5 pending rows'); assert(await page.textContent('[data-stat="pending"]') === '5', 'stat'); });
  await step('only one state visible', async function () { assert(await page.locator('[data-state]:visible').count() === 1, 'multiple states visible'); });
  await step('bulk approve is disabled until selection', async function () { assert(await page.isDisabled('[data-bulk-approve]'), 'enabled with no selection'); await page.check('[data-select-all]'); assert(!(await page.isDisabled('[data-bulk-approve]')), 'still disabled'); assert(/5 selected/.test(await page.textContent('[data-selected-count]')), 'count'); });
  await step('bulk approve updates view and says it is local only', async function () { await page.click('[data-bulk-approve]'); await page.waitForSelector('[data-state="empty"]:not([hidden])'); assert(/this browser only/.test(await page.textContent('[data-toast]')), 'toast wording'); });
  await step('approved filter shows approved rows', async function () { await page.selectOption('#view', 'approved'); assert(await page.locator('tbody tr').count() === 7, 'expected 7 approved'); });
  await step('theme toggle persists', async function () { var before = await page.getAttribute('html', 'data-theme'); await page.click('[data-theme-toggle]'); var after = await page.getAttribute('html', 'data-theme'); assert(before !== after, 'no change'); await page.reload(); assert(await page.getAttribute('html', 'data-theme') === after, 'not persisted'); if (shots) await page.screenshot({ path: path.join(shots, 'dashboard-dark-1280.png') }); await page.click('[data-theme-toggle]'); });
  await step('error state with retry', async function () { await page.goto(base + '?state=error'); await page.waitForSelector('[data-state="error"]:not([hidden])'); if (shots) await page.screenshot({ path: path.join(shots, 'dashboard-error-1280.png') }); await page.click('[data-retry]'); await page.waitForSelector('[data-state="ready"]:not([hidden])'); });
  await step('empty state', async function () { await page.goto(base + '?state=empty'); await page.waitForSelector('[data-state="empty"]:not([hidden])'); assert(await page.textContent('[data-stat="pending"]') === '0', 'stat'); });
  await step('loading state is announced busy', async function () { await page.goto(base + '?state=slow'); assert(await page.getAttribute('[data-approvals]', 'aria-busy') === 'true', 'aria-busy'); assert(await page.isVisible('[data-state="loading"]'), 'loading hidden'); });
  await step('sign-in validates and never fakes success', async function () { await page.goto(base + 'sign-in.html'); await page.click('button[type=submit]'); assert(await page.getAttribute('#email', 'aria-invalid') === 'true', 'email not invalid'); assert(await page.evaluate(function () { return document.activeElement.id; }) === 'email', 'focus'); await page.fill('#email', 'person@example.com'); await page.fill('#password', 'longenough'); await page.click('button[type=submit]'); assert(/Nothing was sent/.test(await page.textContent('[data-form-status]')), 'status text'); });
  await step('settings save locally and restore', async function () { await page.goto(base + 'settings.html'); await page.fill('#display-name', 'Sample person'); await page.fill('#work-email', 'sample@example.com'); await page.click('button[type=submit]'); await page.reload(); assert(await page.inputValue('#display-name') === 'Sample person', 'not restored'); });
  var mobile = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await step('mobile menu opens, focuses first link, closes on Escape', async function () { await mobile.goto(base); await mobile.waitForSelector('[data-state="ready"]:not([hidden])'); await mobile.click('[data-menu-toggle]'); assert(await mobile.getAttribute('[data-menu-toggle]', 'aria-expanded') === 'true', 'expanded'); assert(await mobile.evaluate(function () { return document.activeElement.closest('#sidebar') !== null; }), 'focus not in menu'); await mobile.waitForTimeout(400); if (shots) await mobile.screenshot({ path: path.join(shots, 'mobile-menu-390.png') }); await mobile.keyboard.press('Escape'); assert(await mobile.getAttribute('[data-menu-toggle]', 'aria-expanded') === 'false', 'not closed'); });
  await step('no console errors', async function () { assert(!errors.length, errors.join(' | ')); });
  await browser.close(); server.close();
  var report = { kit: 'saas-app-shell', checkedAt: new Date().toISOString(), passed: results.filter(function (r) { return r.ok; }).length, total: results.length, results: results };
  if (opt('--out')) fs.writeFileSync(opt('--out'), JSON.stringify(report, null, 1) + '\n');
  results.forEach(function (r) { console.log((r.ok ? 'PASS ' : 'FAIL ') + r.name + (r.error ? ' — ' + r.error : '')); });
  console.log(report.passed + '/' + report.total + ' interaction checks passed');
  process.exit(report.passed === report.total ? 0 : 1);
})().catch(function (e) { console.error(e); process.exit(2); });
