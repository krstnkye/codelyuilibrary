#!/usr/bin/env node
'use strict';
/*
 * Codely Automated Quality Engine (Phase 11.4). Developer-only.
 *
 * Runs repeatable automated checks over the component registry in a real
 * browser, on an isolated server with a throwaway synthetic account. It never
 * touches port 8080, the founder's data or any real account.
 *
 * Automated results are NOT acceptance. They complement Codex 03's independent
 * manual QA ledger and never count toward it (every record carries
 * "certification": "automated-only").
 *
 *   node tools/quality/engine.js [options]
 *
 *   --ids a,b,c          only these component IDs
 *   --category k[,k]     only these categories (recipe `c` field)
 *   --offset N --batch N select a slice of the (filtered) inventory
 *   --sample N           deterministic spread sample of N components (pilot runs)
 *   --checks list        subset of checks (default: all), see CHECKS below
 *   --viewports list     default 320,360,390,768,1024,1440
 *   --workers N          browser workers (default 2)
 *   --timeout MS         per-component timeout (default 30000)
 *   --retries N          retries after an error/timeout (default 1)
 *   --out DIR            run folder (default work/quality/run-<time>)
 *   --resume DIR         continue an interrupted run in DIR
 *   --baseline FILE      fingerprint manifest to diff against (ours or Codex 03's)
 *   --static-only        skip the browser
 *   --headed             show the browser
 *
 * Output (in the run folder): results.jsonl (checkpoint), report.json,
 * results.csv, summary.md, fingerprints.json, evidence/<id>/...
 */

const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..', '..');
const { loadInventory, idChecks, fingerprintManifest, fingerprintDiff } = require('./lib/inventory');
const { htmlLint, cssStatic, assetRefs } = require('./lib/static-checks');
const { readZip } = require('./lib/zip-read');
const { prepareInApp, measureRender } = require('./lib/page-probe');

const SCHEMA = 'codely-quality-engine/1';
const CHECKS = [
  ['id-unique', 1, 'Component ID uniqueness and consistency'],
  ['preview-render', 2, 'Preview renders without load failure'],
  ['nonzero-size', 3, 'Preview is not zero-width or zero-height'],
  ['no-h-overflow', 4, 'No horizontal overflow'],
  ['css-valid', 5, 'CSS present, balanced and fully parsed'],
  ['js-runtime', 6, 'No JavaScript runtime or console errors'],
  ['html-valid', 7, 'HTML structure is valid'],
  ['accessible-names', 8, 'Interactive elements have accessible names'],
  ['contrast', 9, 'No obvious contrast violations'],
  ['reduced-motion', 10, 'Motion stops under prefers-reduced-motion'],
  ['clipboard', 11, 'Copied code equals the code shown'],
  ['standalone-export', 12, 'Standalone HTML export works outside Codely'],
  ['zip-parity', 13, 'Customized CSS in the ZIP matches the customization'],
  ['asset-refs', 14, 'No missing asset references'],
  ['controls', 15, 'Every customization control changes the output'],
  ['fingerprint', 16, 'Component fingerprint unchanged since baseline'],
];
const CHECK_IDS = CHECKS.map((c) => c[0]);
const BROWSER_CHECKS = new Set(['preview-render', 'nonzero-size', 'no-h-overflow', 'js-runtime', 'accessible-names', 'contrast', 'reduced-motion', 'clipboard', 'standalone-export', 'zip-parity', 'controls', 'css-valid']);
const CONTRAST_MIN = 3; /* "obvious" violations only: below the WCAG large-text minimum */
const INTERACTIVE_ROLES = new Set(['button', 'link', 'textbox', 'searchbox', 'checkbox', 'radio', 'switch', 'combobox', 'listbox', 'slider', 'spinbutton', 'tab', 'menuitem', 'menuitemcheckbox', 'menuitemradio', 'option', 'treeitem']);
const INTERNAL_RUNTIME = /\b(CX\.|CodelySandbox|CodelyConvert|CodelyCustomize|CodelyZip|CL_R\b|CL_LAB|CL_CATS|window\.Codely|\/api\/(ai|projects|auth))/;

function parseArgs(argv) {
  const a = { ids: null, category: null, offset: 0, batch: 0, sample: 0, checks: CHECK_IDS.slice(), viewports: [320, 360, 390, 768, 1024, 1440], workers: 2, timeout: 30000, retries: 1, out: null, resume: null, baseline: null, staticOnly: false, headed: false };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i], v = () => argv[++i];
    if (k === '--ids') a.ids = v().split(',').map((s) => s.trim()).filter(Boolean);
    else if (k === '--category') a.category = v().split(',').map((s) => s.trim());
    else if (k === '--offset') a.offset = +v();
    else if (k === '--batch') a.batch = +v();
    else if (k === '--sample') a.sample = +v();
    else if (k === '--checks') a.checks = v().split(',').map((s) => s.trim());
    else if (k === '--viewports') a.viewports = v().split(',').map(Number);
    else if (k === '--workers') a.workers = Math.max(1, +v());
    else if (k === '--timeout') a.timeout = +v();
    else if (k === '--retries') a.retries = Math.max(0, +v());
    else if (k === '--out') a.out = v();
    else if (k === '--resume') a.resume = v();
    else if (k === '--baseline') a.baseline = v();
    else if (k === '--static-only') a.staticOnly = true;
    else if (k === '--headed') a.headed = true;
    else if (k === '--help' || k === '-h') { console.log(fs.readFileSync(__filename, 'utf8').split('*/')[0]); process.exit(0); }
    else throw new Error('Unknown option ' + k);
  }
  const bad = a.checks.filter((c) => !CHECK_IDS.includes(c));
  if (bad.length) throw new Error('Unknown checks: ' + bad.join(', '));
  return a;
}

function selectComponents(inv, a) {
  let list = inv.components.filter((c) => c.loaded && !c.duplicateOf);
  if (a.ids) { const want = new Set(a.ids); list = list.filter((c) => want.has(c.id)); const missing = a.ids.filter((id) => !list.some((c) => c.id === id)); if (missing.length) console.warn('Unknown or unloaded IDs: ' + missing.join(', ')); }
  if (a.category) list = list.filter((c) => a.category.includes(c.category));
  if (a.sample > 0 && list.length > a.sample) {
    /* Deterministic spread: one per category first, then evenly spaced. */
    const picked = new Map();
    for (const c of list) if (!picked.has('cat:' + c.category)) picked.set('cat:' + c.category, c);
    let chosen = [...picked.values()];
    if (chosen.length > a.sample) chosen = chosen.filter((_, i) => i % Math.ceil(chosen.length / a.sample) === 0);
    const rest = list.filter((c) => !chosen.includes(c));
    const need = a.sample - chosen.length;
    for (let i = 0; i < need && rest.length; i++) chosen.push(rest[Math.floor(i * rest.length / need)]);
    const order = new Map(list.map((c, i) => [c, i]));
    list = [...new Set(chosen)].sort((x, y) => order.get(x) - order.get(y));
  }
  if (a.offset) list = list.slice(a.offset);
  if (a.batch) list = list.slice(0, a.batch);
  return list;
}

function blankResults(checks) {
  const r = {};
  for (const id of CHECK_IDS) r[id] = { status: checks.includes(id) ? 'untested' : 'skipped', problems: [], ...(checks.includes(id) ? {} : { reason: 'not selected' }) };
  return r;
}
const set = (res, check, status, problems, extra) => { if (res[check] && res[check].reason === 'not selected') return; res[check] = { status, problems: problems || [], ...(extra || {}) }; };

function staticPhase(comp, idProblems, diff, a) {
  const r = blankResults(a.checks);
  const rec = comp.recipe;
  set(r, 'id-unique', idProblems.length ? 'fail' : 'pass', idProblems);
  const html = htmlLint(rec.h); set(r, 'html-valid', html.status, html.problems);
  const css = cssStatic(rec.css, rec.s, (rec.h || '') + (typeof rec.js === 'string' ? rec.js : ''));
  set(r, 'css-valid', css.status === 'skipped' && !rec.css ? 'skipped' : css.status, css.problems, css.status === 'skipped' ? { reason: 'component has no CSS' } : {});
  const assets = assetRefs({ html: rec.h, css: rec.css, js: rec.js }); set(r, 'asset-refs', assets.status, assets.problems);
  if (!diff) set(r, 'fingerprint', 'skipped', [], { reason: 'no --baseline manifest' });
  else {
    const ch = diff.changed.find((x) => x.id === comp.id);
    if (diff.added.includes(comp.id)) set(r, 'fingerprint', 'fail', ['new since baseline: needs first review'], { change: 'added' });
    else if (ch) set(r, 'fingerprint', 'fail', ['changed since baseline (' + ch.parts.join(', ') + '): retest needed'], { change: 'changed', parts: ch.parts });
    else set(r, 'fingerprint', 'pass', []);
  }
  if (a.staticOnly) for (const c of BROWSER_CHECKS) if (r[c].status === 'untested' && c !== 'css-valid') set(r, c, 'skipped', [], { reason: '--static-only' });
  return r;
}

/* ---------- isolated server and browser ---------- */
async function startServer() {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-quality-'));
  process.env.CODELY_DATA_DIR = dataDir;
  delete process.env.ANTHROPIC_API_KEY; delete process.env.OPENAI_API_KEY;
  const argv = process.argv; process.argv = argv.slice(0, 2); /* serve.js reads argv[2] as its folder */
  const { server } = require(path.join(ROOT, 'serve.js'));
  process.argv = argv;
  const { createStore, createAccount } = require(path.join(ROOT, 'server', 'auth.js'));
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const email = 'quality-engine-' + crypto.randomBytes(4).toString('hex') + '@example.com';
  const password = crypto.randomBytes(18).toString('base64url');
  await createAccount(createStore(path.join(dataDir, 'accounts.json')), email, password, 'user', 'Quality Engine');
  return { server, base: 'http://127.0.0.1:' + server.address().port + '/', email, password, dataDir };
}

function chromePath() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  for (const p of ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/opt/pw-browsers/chromium']) if (fs.existsSync(p)) return p;
  return undefined;
}

async function signIn(browser, srv) {
  const ctx = await browser.newContext();
  const p = await ctx.newPage();
  await p.addInitScript(() => { try { localStorage.setItem('codely-intro-seen', 'true'); } catch (e) {} });
  await p.goto(srv.base + '#home');
  await p.fill('#au-email', srv.email); await p.fill('#au-pass', srv.password); await p.click('button[type=submit]');
  await p.waitForURL(/#home$/, { timeout: 20000 });
  await p.waitForFunction(() => window.CX && CX.reg && CX.reg.byId, null, { timeout: 20000 });
  const state = await ctx.storageState();
  await ctx.close();
  return state;
}

async function newWorker(browser, srv, state) {
  const ctx = await browser.newContext({ storageState: state });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: new URL(srv.base).origin });
  const app = await ctx.newPage();
  await app.addInitScript(() => { try { localStorage.setItem('codely-intro-seen', 'true'); } catch (e) {} });
  await app.goto(srv.base + '#home');
  await app.waitForFunction(() => window.CX && CX.reg && CX.reg.byId && window.CodelyCustomize && window.CodelyZip, null, { timeout: 30000 });
  const render = await ctx.newPage();
  const errs = [];
  render.on('pageerror', (e) => errs.push('pageerror: ' + String(e.message || e).slice(0, 300)));
  render.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 300)); });
  const cdp = await ctx.newCDPSession(render);
  return { ctx, app, render, errs, cdp };
}

/* The system clipboard is shared by every worker: serialise clipboard checks. */
let clipboardLock = Promise.resolve();
function withClipboard(fn) { const run = clipboardLock.then(fn, fn); clipboardLock = run.catch(() => {}); return run; }

/* ---------- per-component browser checks ---------- */
async function browserPhase(w, comp, r, a, evDir) {
  const want = (c) => a.checks.includes(c);
  const [prep] = await w.app.evaluate(prepareInApp, [comp.id]);
  if (!prep || !prep.found) { for (const c of BROWSER_CHECKS) if (want(c)) set(r, c, 'fail', ['component not found in CX.reg (app registry)']); return; }
  if (prep.prepareError) { for (const c of BROWSER_CHECKS) if (want(c) && r[c].status === 'untested') set(r, c, 'fail', ['app pipeline threw: ' + prep.prepareError]); return; }
  const evidence = [];
  const saveEv = async (name, page) => { fs.mkdirSync(evDir, { recursive: true }); const f = path.join(evDir, name); await page.screenshot({ path: f, fullPage: false }).catch(() => {}); evidence.push(path.relative(path.dirname(path.dirname(evDir)), f).replace(/\\/g, '/')); return f; };

  /* 2-4, 6, 9: preview at every viewport */
  const needPreview = ['preview-render', 'nonzero-size', 'no-h-overflow', 'js-runtime', 'contrast', 'reduced-motion', 'accessible-names'].some(want);
  const per = {};
  if (needPreview) {
    await w.render.emulateMedia({ reducedMotion: 'no-preference' });
    for (const vw of a.viewports) {
      await w.render.setViewportSize({ width: vw, height: vw < 768 ? 740 : 900 });
      w.errs.length = 0;
      let loadErr = null;
      try { await w.render.setContent(prep.previewDoc, { waitUntil: 'load', timeout: Math.min(15000, a.timeout) }); } catch (e) { loadErr = String(e.message || e).split('\n')[0]; }
      await w.render.waitForTimeout(250);
      const m = loadErr ? null : await w.render.evaluate(measureRender, { selector: prep.selector, contrast: vw === 1024 && want('contrast'), contrastMin: CONTRAST_MIN, motion: vw === 390 && want('reduced-motion') }).catch((e) => ({ evalError: String(e.message || e) }));
      per[vw] = { loadErr, errs: w.errs.slice(), m };
      if (vw === 1024 && want('accessible-names') && !loadErr) {
        const tree = await w.cdp.send('Accessibility.getFullAXTree').catch(() => null);
        per[vw].unnamed = !tree ? null : tree.nodes.filter((n) => !n.ignored && n.role && INTERACTIVE_ROLES.has(n.role.value) && !(n.name && String(n.name.value || '').trim())).map((n) => n.role.value).slice(0, 10);
      }
      const bad = loadErr || per[vw].errs.length || (m && (m.overflowX && m.offenders.length || m.maxVisibleArea === 0 || (m.contrast && m.contrast.lowCount)));
      if (bad) per[vw].shot = await saveEv('preview-' + vw + '.png', w.render);
    }
    const vws = Object.keys(per).map(Number);
    const loadFails = vws.filter((v) => per[v].loadErr);
    set(r, 'preview-render', loadFails.length ? 'fail' : 'pass', loadFails.map((v) => v + 'px: ' + per[v].loadErr), { viewports: vws });
    const zero = vws.filter((v) => per[v].m && per[v].m.maxVisibleArea === 0);
    set(r, 'nonzero-size', zero.length ? 'fail' : 'pass', zero.map((v) => v + 'px: nothing visible (root ' + JSON.stringify(per[v].m.root || null) + ')'));
    const ov = vws.filter((v) => per[v].m && per[v].m.overflowX && per[v].m.offenders.length);
    set(r, 'no-h-overflow', ov.length ? 'fail' : 'pass', ov.map((v) => v + 'px: scrollWidth ' + per[v].m.scrollWidth + ' > ' + per[v].m.vw + ' (' + per[v].m.offenders.map((o) => o.el + '→' + o.right).join(', ') + ')'), ov.length ? { failingViewports: ov } : {});
    const errV = vws.filter((v) => per[v].errs.length);
    set(r, 'js-runtime', errV.length ? 'fail' : 'pass', [...new Set(errV.flatMap((v) => per[v].errs))].slice(0, 6), errV.length ? { failingViewports: errV } : {});
    if (want('contrast')) { const c = per[1024] && per[1024].m && per[1024].m.contrast; set(r, 'contrast', !c ? 'untested' : c.lowCount ? 'fail' : c.sampled ? 'pass' : 'skipped', c && c.lowCount ? c.low.map((x) => `${x.el} "${x.text}" ${x.ratio}:1`) : [], c && !c.sampled ? { reason: 'no measurable text (gradients, images or no text)' } : { sampled: c && c.sampled }); }
    if (want('accessible-names')) { const u = per[1024] && per[1024].unnamed; set(r, 'accessible-names', u == null ? 'untested' : u.length ? 'fail' : 'pass', u && u.length ? [u.length + ' unnamed: ' + u.join(', ')] : []); }
  }

  /* 10: reduced motion */
  if (want('reduced-motion')) {
    const normal = per[390] && per[390].m && per[390].m.motion;
    await w.render.setViewportSize({ width: 390, height: 740 });
    await w.render.emulateMedia({ reducedMotion: 'reduce' });
    let reduced = null;
    try { await w.render.setContent(prep.previewDoc, { waitUntil: 'load', timeout: 15000 }); await w.render.waitForTimeout(300); reduced = (await w.render.evaluate(measureRender, { selector: prep.selector, motion: true })).motion; } catch (e) { /* recorded below */ }
    await w.render.emulateMedia({ reducedMotion: 'no-preference' });
    if (!normal || !reduced) set(r, 'reduced-motion', 'untested', ['could not measure']);
    else if (!normal.running && !reduced.running) set(r, 'reduced-motion', 'skipped', [], { reason: 'no running CSS/WAAPI animation detected (JS-driven motion is not measured)' });
    else if (reduced.longOrInfinite > 0) { await saveEv('reduced-motion-390.png', w.render); set(r, 'reduced-motion', 'fail', [reduced.longOrInfinite + ' long or infinite animation(s) still running with reduce (normal: ' + normal.longOrInfinite + ')']); }
    else set(r, 'reduced-motion', 'pass', [], { normal, reduced });
  }

  /* 5: CSS parsed by the browser */
  if (want('css-valid') && r['css-valid'].status !== 'fail' && prep.css && prep.css.source > 0) {
    if (prep.css.parsed < 0) set(r, 'css-valid', 'fail', ['browser could not parse the stylesheet']);
    else if (prep.css.parsed < prep.css.source) set(r, 'css-valid', 'fail', [`browser kept ${prep.css.parsed} of ${prep.css.source} top-level rules (invalid selector or at-rule dropped)`]);
    else set(r, 'css-valid', 'pass', []);
  }

  /* 15: controls */
  if (want('controls')) {
    const ctrls = prep.controls || [];
    if (!ctrls.length) set(r, 'controls', 'skipped', [], { reason: 'component offers no customization controls' });
    else {
      const dead = ctrls.filter((c) => !c.changed).map((c) => `${c.key} (${c.from}→${c.to}) has no effect on the code`);
      const broke = ctrls.filter((c) => c.changed && c.parsedRules >= 0 && c.baseRules >= 0 && c.parsedRules < c.baseRules).map((c) => `${c.key} drops CSS rules (${c.baseRules}→${c.parsedRules})`);
      set(r, 'controls', dead.length || broke.length ? 'fail' : 'pass', dead.concat(broke), { controls: ctrls.length });
    }
  }

  /* 13: ZIP parity */
  if (want('zip-parity')) {
    if (!prep.zip) set(r, 'zip-parity', 'fail', ['CX.exportZip produced no archive']);
    else {
      const problems = [];
      let entries = [];
      try { entries = readZip(Buffer.from(prep.zip.base64, 'base64')); } catch (e) { problems.push('unreadable zip: ' + e.message); }
      const bad = entries.filter((e) => !e.crcOk); if (bad.length) problems.push('CRC mismatch: ' + bad.map((e) => e.path).join(', '));
      const top = [...new Set(entries.map((e) => e.path.split('/')[0]))];
      if (entries.length && top.length !== 1) problems.push('zip has ' + top.length + ' top-level folders');
      if (entries.length && !entries.some((e) => /\/README\.md$/.test(e.path))) problems.push('README.md missing');
      for (const f of prep.zip.formats) if (entries.length && !entries.some((e) => e.path.split('/')[1] === f)) problems.push('format folder missing: ' + f);
      for (const f of prep.zip.expectedHtmlFiles) {
        const e = entries.find((x) => x.path.endsWith('/html/' + f.path));
        if (!e) problems.push('html/' + f.path + ' missing');
        else if (e.content.toString('utf8') !== f.content) problems.push('html/' + f.path + ' differs from the customized code');
      }
      const css = entries.find((x) => x.path.endsWith('/html/style.css'));
      if (prep.zip.control && /^(accent|ink|background|color:)/.test(prep.zip.control.key) && css && css.content.toString('utf8').toLowerCase().indexOf(String(prep.zip.control.to).toLowerCase()) === -1) problems.push('customized value ' + prep.zip.control.to + ' (' + prep.zip.control.key + ') not found in html/style.css');
      set(r, 'zip-parity', problems.length ? 'fail' : 'pass', problems, { control: prep.zip.control, entries: entries.length });
    }
  }

  /* 12: standalone export opened from disk, outside the app */
  if (want('standalone-export')) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-export-'));
    const problems = [];
    try {
      for (const f of prep.exportFiles) fs.writeFileSync(path.join(dir, f.path), f.content);
      const idx = prep.exportFiles.find((f) => f.path === 'index.html');
      if (!idx) problems.push('index.html missing');
      else {
        for (const m of idx.content.matchAll(/(?:href|src)="([^"#:]+)"/g)) if (!fs.existsSync(path.join(dir, m[1]))) problems.push('index.html references missing file ' + m[1]);
        if (!/^<!DOCTYPE html>/i.test(idx.content)) problems.push('index.html has no doctype');
        if (!/<meta name="viewport"/.test(idx.content)) problems.push('no viewport meta');
      }
      for (const f of prep.exportFiles) {
        if (INTERNAL_RUNTIME.test(f.content)) problems.push(f.path + ' depends on Codely internals: ' + f.content.match(INTERNAL_RUNTIME)[0]);
        if (/\{\{IMG\}\}/.test(f.content)) problems.push(f.path + ' still contains the {{IMG}} placeholder');
      }
      if (idx) for (const vw of [390, 1440]) {
        await w.render.setViewportSize({ width: vw, height: vw < 768 ? 740 : 900 });
        w.errs.length = 0;
        try { await w.render.goto('file:///' + path.join(dir, 'index.html').replace(/\\/g, '/'), { waitUntil: 'load', timeout: 15000 }); } catch (e) { problems.push(vw + 'px: load failed ' + String(e.message).split('\n')[0]); continue; }
        await w.render.waitForTimeout(200);
        const m = await w.render.evaluate(measureRender, { selector: prep.selector });
        const errs = w.errs.filter((e) => !/ERR_NAME_NOT_RESOLVED|ERR_INTERNET_DISCONNECTED|net::/.test(e));
        if (errs.length) problems.push(vw + 'px: ' + errs.slice(0, 2).join(' | '));
        if (m.maxVisibleArea === 0) problems.push(vw + 'px: nothing visible');
        if (errs.length || m.maxVisibleArea === 0) await saveEv('standalone-' + vw + '.png', w.render);
      }
    } finally { fs.rmSync(dir, { recursive: true, force: true }); }
    set(r, 'standalone-export', problems.length ? 'fail' : 'pass', problems);
  }

  /* 11: clipboard through the real component page */
  if (want('clipboard')) await withClipboard(async () => {
    const app = w.app;
    await app.evaluate(() => navigator.clipboard.writeText('__codely_quality_sentinel__')).catch(() => {});
    await app.evaluate((id) => { location.hash = '#component/' + id; }, comp.id);
    const ready = await app.waitForFunction((name) => { const h = document.querySelector('h1'); return h && h.textContent.trim() === name && document.querySelector('[data-code] [data-cp]'); }, prep.name, { timeout: 10000 }).then(() => true, () => false);
    if (!ready) set(r, 'clipboard', 'fail', ['component page did not render its code viewer']);
    else {
      const shown = await app.evaluate(() => { const c = document.querySelector('[data-code] pre code'); return c ? c.textContent : null; });
      await app.click('[data-code] [data-cp]');
      await app.waitForTimeout(150);
      /* The OS clipboard may convert line endings (Windows: CRLF); compare normalised text. */
      const nl = (t) => (t == null ? t : String(t).replace(/\r\n/g, '\n'));
      const clip = nl(await app.evaluate(() => navigator.clipboard.readText()).catch((e) => '__error__ ' + e.message));
      const expected = prep.exportFiles[0] && nl(prep.exportFiles[0].content);
      const firstDiff = (x, y) => { x = x || ''; y = y || ''; let i = 0; while (i < x.length && x[i] === y[i]) i++; return i >= Math.max(x.length, y.length) ? -1 : i; };
      const problems = [];
      if (clip === '__codely_quality_sentinel__') problems.push('Copy did not write to the clipboard');
      else if (clip !== nl(shown)) { const i = firstDiff(clip, nl(shown)); problems.push('clipboard differs from the code shown at char ' + i + ': ' + JSON.stringify((clip || '').slice(i, i + 40)) + ' vs ' + JSON.stringify((nl(shown) || '').slice(i, i + 40))); }
      if (clip !== '__codely_quality_sentinel__' && expected != null && clip !== expected) problems.push('clipboard differs from the html export file ' + prep.exportFiles[0].path);
      set(r, 'clipboard', problems.length ? 'fail' : 'pass', problems);
    }
  });
  r.__evidence = evidence;
}

/* ---------- reporting ---------- */
function toRecord(comp, r, ctx, attempts, startedAt) {
  const evidence = r.__evidence || []; delete r.__evidence;
  const statuses = Object.values(r).map((x) => x.status);
  return {
    schema: SCHEMA,
    certification: 'automated-only', /* never an acceptance; see docs/quality/QUALITY_ENGINE.md */
    componentId: comp.id,
    name: comp.name,
    category: comp.category,
    source: { file: comp.sourceFile, index: comp.sourceIndex },
    fingerprint: comp.fingerprint,
    sourceRevision: ctx.git.revision,
    recipesDirty: ctx.git.recipesDirty,
    viewports: ctx.viewports,
    media: { colorScheme: 'dark', reducedMotionProfiles: ['no-preference', 'reduce'] },
    attempts,
    startedAt,
    finishedAt: new Date().toISOString(),
    overall: statuses.includes('fail') ? 'fail' : statuses.every((s) => s === 'skipped') ? 'skipped' : statuses.includes('untested') ? 'untested' : 'pass',
    checks: r,
    evidence,
    reproduce: `node tools/quality/engine.js --ids ${comp.id} --viewports ${ctx.viewports.join(',')}`,
  };
}

function writeReports(dir, ctx, records, a) {
  const summary = {};
  for (const [id] of CHECKS) summary[id] = { pass: 0, fail: 0, skipped: 0, untested: 0 };
  for (const rec of records) for (const [id, v] of Object.entries(rec.checks)) summary[id][v.status] = (summary[id][v.status] || 0) + 1;
  const overall = { pass: 0, fail: 0, skipped: 0, untested: 0 };
  for (const rec of records) overall[rec.overall]++;
  const report = { schema: SCHEMA, certification: 'automated-only', generatedAt: new Date().toISOString(), sourceRevision: ctx.git.revision, branch: ctx.git.branch, recipesDirty: ctx.git.recipesDirty, inventory: { total: ctx.inventoryTotal, selected: ctx.selected, completed: records.length }, options: { checks: a.checks, viewports: a.viewports, workers: a.workers, timeout: a.timeout, retries: a.retries, sample: a.sample, ids: a.ids, category: a.category, offset: a.offset, batch: a.batch, baseline: a.baseline, staticOnly: a.staticOnly }, browser: ctx.browserVersion || null, overall, checks: summary, orphanRegistryIds: ctx.orphans, components: records };
  fs.writeFileSync(path.join(dir, 'report.json'), JSON.stringify(report, null, 1));
  const esc = (s) => '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"';
  const rows = [['componentId', 'category', 'check', 'checkNumber', 'status', 'detail', 'fingerprint', 'sourceRevision'].join(',')];
  for (const rec of records) for (const [id, n] of CHECKS.map((c) => [c[0], c[1]])) { const v = rec.checks[id]; rows.push([rec.componentId, rec.category, id, n, v.status, esc((v.problems || []).join(' | ') || v.reason || ''), rec.fingerprint.sha256, rec.sourceRevision].join(',')); }
  fs.writeFileSync(path.join(dir, 'results.csv'), rows.join('\n') + '\n');
  const L = ['# Automated quality run', '', `Source revision \`${ctx.git.revision}\` (${ctx.git.branch})${ctx.git.recipesDirty ? ', recipes have uncommitted changes' : ''}. Generated ${report.generatedAt}.`, '', '**Automated-only evidence.** These results do not accept or certify any component and do not count toward the independent QA ledger.', '', `Components: ${records.length} completed of ${ctx.selected} selected (inventory ${ctx.inventoryTotal}). Overall: ${overall.pass} pass, ${overall.fail} with at least one failing check, ${overall.skipped} skipped, ${overall.untested} untested.`, '', '| # | Check | Pass | Fail | Skipped | Untested |', '|---|---|---|---|---|---|'];
  for (const [id, n, label] of CHECKS) L.push(`| ${n} | ${label} (\`${id}\`) | ${summary[id].pass} | ${summary[id].fail} | ${summary[id].skipped} | ${summary[id].untested} |`);
  L.push('', '## Failures', '');
  const fails = records.filter((r) => r.overall === 'fail');
  if (!fails.length) L.push('None.');
  for (const rec of fails.slice(0, 400)) {
    L.push(`### ${rec.componentId} (${rec.category})`, '');
    for (const [id, v] of Object.entries(rec.checks)) if (v.status === 'fail') L.push(`- **${id}**: ${(v.problems || []).join('; ')}`);
    if (rec.evidence.length) L.push(`- evidence: ${rec.evidence.join(', ')}`);
    L.push(`- reproduce: \`${rec.reproduce}\``, '');
  }
  if (fails.length > 400) L.push(`… ${fails.length - 400} more in report.json`);
  fs.writeFileSync(path.join(dir, 'summary.md'), L.join('\n') + '\n');
  return report;
}

async function main() {
  const a = parseArgs(process.argv.slice(2));
  const runDir = path.resolve(a.resume || a.out || path.join(ROOT, 'work', 'quality', 'run-' + new Date().toISOString().replace(/[:.]/g, '-')));
  fs.mkdirSync(runDir, { recursive: true });
  const ckpt = path.join(runDir, 'results.jsonl');
  const inv = loadInventory(ROOT);
  const ids = idChecks(inv);
  const manifest = fingerprintManifest(inv);
  fs.writeFileSync(path.join(runDir, 'fingerprints.json'), JSON.stringify(manifest, null, 1));
  const diff = a.baseline ? fingerprintDiff(JSON.parse(fs.readFileSync(a.baseline, 'utf8')), manifest) : null;
  if (a.resume && fs.existsSync(path.join(runDir, 'options.json'))) Object.assign(a, JSON.parse(fs.readFileSync(path.join(runDir, 'options.json'), 'utf8')), { resume: a.resume });
  else fs.writeFileSync(path.join(runDir, 'options.json'), JSON.stringify(a, null, 1));
  const selected = selectComponents(inv, a);
  const done = new Map();
  if (fs.existsSync(ckpt)) for (const line of fs.readFileSync(ckpt, 'utf8').split('\n')) { if (!line.trim()) continue; try { const rec = JSON.parse(line); done.set(rec.componentId, rec); } catch (e) { /* torn last line after a crash */ } }
  /* A checkpointed result is reused only if the component and revision are unchanged. */
  const todo = selected.filter((c) => { const d = done.get(c.id); return !(d && d.fingerprint.sha256 === c.fingerprint.sha256 && d.sourceRevision === inv.git.revision); });
  const ctx = { git: inv.git, viewports: a.viewports, inventoryTotal: inv.components.length, selected: selected.length, orphans: ids.orphans };
  console.log(`quality-engine: ${selected.length} selected, ${selected.length - todo.length} already checkpointed, ${todo.length} to run → ${runDir}`);

  const idProblemsFor = (c) => ids.perComponent.get(c.id + '@' + c.sourceFile + '#' + c.sourceIndex) || [];
  const append = (rec) => { fs.appendFileSync(ckpt, JSON.stringify(rec) + '\n'); done.set(rec.componentId, rec); };
  let stopping = false;
  process.on('SIGINT', () => { if (stopping) process.exit(130); stopping = true; console.log('\nStopping after the components in progress. Resume with --resume ' + runDir); });

  if (a.staticOnly) {
    for (const c of todo) append(toRecord(c, staticPhase(c, idProblemsFor(c), diff, a), ctx, 1, new Date().toISOString()));
  } else if (todo.length) {
    let chromium; try { chromium = require('playwright').chromium; } catch (e) { console.error('Playwright is not installed (npm install).'); process.exit(1); }
    const srv = await startServer();
    const browser = await chromium.launch({ headless: !a.headed, executablePath: chromePath() });
    ctx.browserVersion = browser.version();
    try {
      const state = await signIn(browser, srv);
      const queue = todo.slice();
      let completed = 0;
      const t0 = Date.now();
      const worker = async (n) => {
        let w = await newWorker(browser, srv, state);
        while (queue.length && !stopping) {
          const comp = queue.shift();
          const startedAt = new Date().toISOString();
          let r, attempts = 0, lastErr = null;
          while (attempts <= a.retries) {
            attempts++;
            r = staticPhase(comp, idProblemsFor(comp), diff, a);
            try {
              await Promise.race([browserPhase(w, comp, r, a, path.join(runDir, 'evidence', comp.id)), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout after ' + a.timeout + 'ms')), a.timeout))]);
              lastErr = null; break;
            } catch (e) {
              lastErr = String(e.message || e).split('\n')[0];
              await w.ctx.close().catch(() => {});
              w = await newWorker(browser, srv, state);
            }
          }
          if (lastErr) for (const c of BROWSER_CHECKS) if (r[c].status === 'untested') r[c] = { status: 'untested', problems: ['engine error: ' + lastErr], reason: 'engine-error' };
          append(toRecord(comp, r, ctx, attempts, startedAt));
          completed++;
          if (completed % 25 === 0 || !queue.length) console.log(`  ${completed}/${todo.length} (${Math.round((Date.now() - t0) / 1000)}s, worker ${n})`);
        }
        await w.ctx.close().catch(() => {});
      };
      await Promise.all(Array.from({ length: a.workers }, (_, i) => worker(i + 1)));
    } finally {
      await browser.close().catch(() => {});
      srv.server.close();
      fs.rmSync(srv.dataDir, { recursive: true, force: true });
    }
  }
  const records = selected.map((c) => done.get(c.id)).filter(Boolean);
  const report = writeReports(runDir, ctx, records, a);
  console.log(`quality-engine: ${records.length}/${selected.length} complete. ${report.overall.pass} pass, ${report.overall.fail} fail, ${report.overall.skipped} skipped, ${report.overall.untested} untested. Summary: ${path.join(runDir, 'summary.md')}`);
  if (records.length < selected.length) console.log('Interrupted: resume with  node tools/quality/engine.js --resume ' + runDir);
  process.exit(0);
}

if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });
module.exports = { CHECKS, parseArgs, selectComponents, staticPhase, toRecord, writeReports, SCHEMA };
