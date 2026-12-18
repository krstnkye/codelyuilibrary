/* Print acceptance for collapsible-print-preview: the owner's six criteria, measured.
 *
 *   node tools/quality/probes/print-acceptance.js <repoRoot> <outDir>
 *
 * The component comes from the real app pipeline (prepareInApp: CX.reg, CodelyCustomize,
 * CodelySandbox, CodelyConvert, CX.exportZip), so the same code is tested in four places:
 *   preview  - the in-app sandbox preview document
 *   export   - the standalone HTML export (index.html + its files, opened from disk)
 *   zip      - the html/ folder of the real ZIP download, opened from disk
 *   stress   - the standalone export with 4 sections (2 open, 2 closed) of 40 numbered
 *              paragraphs each, to force a multi-page PDF
 * Each context: real page.pdf() (A4) -> pdftotext (poppler) -> every expected marker present
 * exactly once; page count; no blank page; on-screen <details> state identical before and after
 * printing; each section title printed once, before its body and on the same page; no clipping in print media; keyboard toggle (Enter, Space) and the accessible
 * expanded state work before and after printing.
 * Requires pdftotext on PATH. Read-only: writes only into <outDir>.
 */
const fs = require('fs'), os = require('os'), path = require('path'), crypto = require('crypto');
const { execFileSync } = require('child_process');
const ROOT = path.resolve(process.argv[2] || '.'), OUT = path.resolve(process.argv[3] || 'work/quality/print-acceptance');
const ID = 'collapsible-print-preview';
fs.mkdirSync(OUT, { recursive: true });
const { prepareInApp } = require(path.join(ROOT, 'tools/quality/lib/page-probe.js'));
const { readZip } = require(path.join(ROOT, 'tools/quality/lib/zip-read.js'));

(async () => {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-print-'));
  process.env.CODELY_DATA_DIR = dataDir; delete process.env.ANTHROPIC_API_KEY; delete process.env.OPENAI_API_KEY;
  const argv = process.argv; process.argv = argv.slice(0, 2);
  const { server } = require(path.join(ROOT, 'serve.js')); process.argv = argv;
  const { createStore, createAccount } = require(path.join(ROOT, 'server', 'auth.js'));
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  const email = 'print-' + crypto.randomBytes(4).toString('hex') + '@example.com', pw = crypto.randomBytes(18).toString('base64url');
  await createAccount(createStore(path.join(dataDir, 'accounts.json')), email, pw, 'user', 'Probe');
  const { chromium } = require(path.join(ROOT, 'node_modules', 'playwright'));
  const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe'].find((p) => fs.existsSync(p));
  const browser = await chromium.launch(exe ? { executablePath: exe } : {});
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const app = await ctx.newPage();
  await app.addInitScript(() => { try { localStorage.setItem('codely-intro-seen', 'true'); } catch (e) {} });
  await app.goto(base + '#home');
  await app.fill('#au-email', email); await app.fill('#au-pass', pw); await app.click('button[type=submit]');
  await app.waitForURL(/#home$/, { timeout: 20000 });
  await app.waitForFunction(() => window.CX && CX.reg && CX.reg.byId && window.CodelyCustomize && window.CodelyZip, null, { timeout: 30000 });
  const [prep] = await app.evaluate(prepareInApp, [ID]);
  if (!prep || !prep.found || prep.prepareError) throw new Error('prepare failed: ' + JSON.stringify(prep).slice(0, 400));

  /* contexts on disk */
  const write = (dir, files) => { fs.mkdirSync(dir, { recursive: true }); for (const f of files) { const p = path.join(dir, f.path); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, f.content); } };
  const exportDir = path.join(OUT, 'export'); write(exportDir, prep.exportFiles);
  const zipEntries = readZip(Buffer.from(prep.baselineZip.base64, 'base64'));
  const zipDir = path.join(OUT, 'zip');
  write(zipDir, zipEntries.filter((e) => /\/html\//.test(e.path)).map((e) => ({ path: e.path.split('/html/')[1], content: e.content })));
  fs.writeFileSync(path.join(OUT, 'preview.html'), prep.previewDoc);
  const idx = prep.exportFiles.find((f) => f.path === 'index.html').content;
  const para = (s, m) => `<p>S${s}-P${String(m).padStart(2, '0')} ${'Printable body text for the stress test. '.repeat(3)}</p>`;
  const section = (s, open) => `<details class="cl-pprev"${open ? ' open' : ''}><summary>Section ${s}</summary><div class="cl-pprev-body">${Array.from({ length: 40 }, (_, m) => para(s, m + 1)).join('')}</div></details>`;
  const stressBody = [section(1, false), section(2, true), section(3, false), section(4, true)].join('\n<div style="height:12px"></div>\n');
  const stress = idx.replace(/<details class="cl-pprev">[\s\S]*?<\/details>/, stressBody);
  if (stress === idx) throw new Error('could not build the stress document from the export');
  const stressDir = path.join(OUT, 'stress'); write(stressDir, prep.exportFiles.filter((f) => f.path !== 'index.html').concat([{ path: 'index.html', content: stress }]));

  const contexts = [
    { name: 'preview', url: 'file:///' + path.join(OUT, 'preview.html').replace(/\\/g, '/'), markers: ['This content expands for print output.'], titles: ['Print preview section'], minPages: 1 },
    { name: 'export', url: 'file:///' + path.join(exportDir, 'index.html').replace(/\\/g, '/'), markers: ['This content expands for print output.'], titles: ['Print preview section'], minPages: 1 },
    { name: 'zip', url: 'file:///' + path.join(zipDir, 'index.html').replace(/\\/g, '/'), markers: ['This content expands for print output.'], titles: ['Print preview section'], minPages: 1 },
    { name: 'stress', url: 'file:///' + path.join(stressDir, 'index.html').replace(/\\/g, '/'), markers: [1, 2, 3, 4].flatMap((s) => Array.from({ length: 40 }, (_, m) => `S${s}-P${String(m + 1).padStart(2, '0')}`)), titles: ['Section 1', 'Section 2', 'Section 3', 'Section 4'], minPages: 2 },
  ];
  const results = {};
  for (const c of contexts) {
    const p = await ctx.newPage();
    await p.goto(c.url); await p.waitForTimeout(300);
    const state = () => p.evaluate(() => [].map.call(document.querySelectorAll('details'), (d) => d.open));
    const cdp = await ctx.newCDPSession(p);
    const aria = async () => { const t = await cdp.send('Accessibility.getFullAXTree'); const n = t.nodes.find((x) => x.role && /DisclosureTriangle|button/i.test(x.role.value) && x.name && /Section 1|Print preview section/.test(x.name.value));
      if (!n) return null; const ex = (n.properties || []).find((q) => q.name === 'expanded'); return { role: n.role.value, name: n.name.value, expanded: ex ? ex.value.value : null }; };
    const r = { url: path.relative(OUT, decodeURI(c.url.replace('file:///', ''))) };
    r.stateBefore = await state();
    r.ariaBefore = await aria();
    const pdfPath = path.join(OUT, c.name + '.pdf');
    await p.pdf({ path: pdfPath, format: 'A4', printBackground: true });
    r.stateAfterPdf = await state();
    /* clipping in print media: every section body fully laid out, nothing cut by overflow */
    await p.emulateMedia({ media: 'print' });
    await p.evaluate(() => dispatchEvent(new Event('beforeprint')));
    r.print = await p.evaluate(() => [].map.call(document.querySelectorAll('details'), (d) => { const b = d.querySelector('.cl-pprev-body'); const br = b.getBoundingClientRect(), dr = d.getBoundingClientRect();
      return { open: d.open, bodyH: Math.round(br.height), bodyScrollH: b.scrollHeight, clippedByBody: b.scrollHeight > b.clientHeight + 1, clippedBySection: br.bottom > dr.bottom + 1 }; }));
    await p.evaluate(() => dispatchEvent(new Event('afterprint')));
    await p.emulateMedia({ media: 'screen' });
    r.stateAfterPrintEvents = await state();
    /* PDF text */
    const txt = execFileSync('pdftotext', ['-layout', pdfPath, '-'], { encoding: 'utf8' });
    fs.writeFileSync(path.join(OUT, c.name + '.txt'), txt);
    const pages = txt.split('\f'); if (pages[pages.length - 1].trim() === '') pages.pop();
    r.pages = pages.length; r.blankPages = pages.filter((x) => !x.trim()).length;
    const count = (m) => txt.split(m).length - 1;
    r.markers = c.markers.length; r.missing = c.markers.filter((m) => count(m) === 0); r.duplicated = c.markers.filter((m) => count(m) > 1);
    /* section titles: each printed exactly once, in order, on the same page as the first line of its body (not orphaned) */
    r.titles = c.titles.map((t, i) => { const firstBody = c.name === 'stress' ? `S${i + 1}-P01` : c.markers[0]; const tp = pages.findIndex((pg) => pg.includes(t)), bp = pages.findIndex((pg) => pg.includes(firstBody));
      return { title: t, count: count(t), page: tp + 1, firstBodyPage: bp + 1, beforeBody: txt.indexOf(t) >= 0 && txt.indexOf(t) < txt.indexOf(firstBody) }; });
    r.titlesOk = r.titles.every((t) => t.count === 1 && t.page === t.firstBodyPage && t.beforeBody);
    if (c.name === 'stress') { /* order preserved across pages */ let last = -1, ordered = true; for (const m of c.markers) { const i = txt.indexOf(m); if (i < last) ordered = false; last = i; } r.inOrder = ordered;
      r.pageOfFirst = {}; [1, 2, 3, 4].forEach((s) => { r.pageOfFirst['S' + s] = pages.findIndex((pg) => pg.includes(`S${s}-P01`)) + 1; }); }
    /* keyboard + a11y, before and after printing */
    const kb = async () => { await p.evaluate(() => { document.activeElement && document.activeElement.blur(); }); await p.keyboard.press('Tab');
      const f = await p.evaluate(() => document.activeElement && document.activeElement.tagName);
      const s0 = (await state())[0]; await p.keyboard.press('Enter'); const s1 = (await state())[0]; const a1 = await aria(); await p.keyboard.press('Space'); const s2 = (await state())[0];
      return { focused: f, enterToggles: s1 !== s0, spaceToggles: s2 !== s1, ariaAfterEnter: a1, restored: s2 === s0 }; };
    r.keyboardAfterPrint = await kb();
    r.ariaAfter = await aria();
    r.pass = {
      c1_allExpandedInPrint: r.missing.length === 0 && r.print.every((x) => x.bodyH > 0),
      c2_screenStateUnchanged: JSON.stringify(r.stateBefore) === JSON.stringify(r.stateAfterPdf) && JSON.stringify(r.stateBefore) === JSON.stringify(r.stateAfterPrintEvents),
      c3_noClipDupMissing: r.missing.length === 0 && r.duplicated.length === 0 && r.titlesOk && r.print.every((x) => !x.clippedByBody && !x.clippedBySection),
      c4_pagination: r.pages >= c.minPages && r.blankPages === 0 && r.titles.every((t) => t.page === t.firstBodyPage) && (c.name !== 'stress' || r.inOrder === true),
      c5_keyboardA11y: r.keyboardAfterPrint.focused === 'SUMMARY' && r.keyboardAfterPrint.enterToggles && r.keyboardAfterPrint.spaceToggles && r.keyboardAfterPrint.restored
        && !!r.ariaBefore && r.ariaBefore.expanded === r.stateBefore[0] && !!r.ariaAfter && r.ariaAfter.expanded === r.stateBefore[0] && !!r.keyboardAfterPrint.ariaAfterEnter && r.keyboardAfterPrint.ariaAfterEnter.expanded === !r.stateBefore[0],
    };
    results[c.name] = r;
    await p.close();
  }
  const exportSame = ['export', 'zip'].every((k) => Object.values(results[k].pass).every(Boolean)) && results.export.missing.length === results.preview.missing.length;
  const summary = { component: ID, root: ROOT, revision: execFileSync('git', ['-C', ROOT, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(), c6_exportsSameBehaviour: exportSame, contexts: results };
  fs.writeFileSync(path.join(OUT, 'print-acceptance.json'), JSON.stringify(summary, null, 1));
  for (const [k, r] of Object.entries(results)) console.log(k.padEnd(8), JSON.stringify(r.pass), 'pages', r.pages, 'missing', r.missing.length, 'dup', r.duplicated.length);
  console.log('c6 exports behave the same:', exportSame);
  await browser.close(); server.close(); process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
