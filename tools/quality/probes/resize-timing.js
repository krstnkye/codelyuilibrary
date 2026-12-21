// In-app resize-timing probe (read-only, Phase 11.1 final repair). Opens the expanded (larger) preview at the first
// --widths app width, clicks --trigger inside it, then resizes the app window to each later width and samples the
// expanded frame's overflow at fixed times after the resize, so a transient (animating) overflow can be told apart
// from a settled one. usage: node resize-timing.js <root> <out.json> --ids a --trigger css --widths 1280,320
const fs = require('fs'), os = require('os'), path = require('path'), crypto = require('crypto');
const ROOT = path.resolve(process.argv[2]), OUT = process.argv[3];
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const IDS = (arg('--ids') || '').split(',').filter(Boolean), TRIGGER = arg('--trigger'), SHOTS = arg('--shots');
const WIDTHS = (arg('--widths') || '320,390,1280').split(',').map(Number);
const PRESETS = (arg('--presets') != null ? arg('--presets') : ',Mobile').split(',');
const VISIBLE_OVERFLOW = () => {
  const vw = document.documentElement.clientWidth; let worst = 0, who = '';
  document.body.querySelectorAll('*').forEach((e) => { const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
    if (!r.width || cs.visibility === 'hidden' || +cs.opacity === 0) return;
    const o = Math.max(r.right - vw, -r.left); if (o > worst) { worst = o; who = e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : e.tagName; } });
  return { cw: vw, sw: document.documentElement.scrollWidth, overflow: Math.round(worst), who };
};
(async () => {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-exp-')); process.env.CODELY_DATA_DIR = dataDir;
  const argv = process.argv; process.argv = argv.slice(0, 2); const { server } = require(path.join(ROOT, 'serve.js')); process.argv = argv;
  const { createStore, createAccount } = require(path.join(ROOT, 'server', 'auth.js'));
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  const email = 'exp-' + crypto.randomBytes(4).toString('hex') + '@example.com', pw = crypto.randomBytes(18).toString('base64url');
  await createAccount(createStore(path.join(dataDir, 'accounts.json')), email, pw, 'user', 'Probe');
  const { chromium } = require(path.join(ROOT, 'node_modules', 'playwright'));
  const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe'].find((p) => fs.existsSync(p));
  const b = await chromium.launch(exe ? { executablePath: exe } : {});
  const out = [];
  for (const id of IDS) for (const W of [WIDTHS[0]]) for (const preset of ['']) {
    const ctx = await b.newContext({ viewport: { width: W, height: 800 } }); const p = await ctx.newPage();
    await p.addInitScript(() => { try { localStorage.setItem('codely-intro-seen', 'true'); } catch (e) {} });
    await p.goto(base + '#home'); await p.fill('#au-email', email); await p.fill('#au-pass', pw); await p.click('button[type=submit]');
    await p.waitForURL(/#home$/); await p.waitForTimeout(1500);
    await p.goto(base + '#component/' + id); await p.waitForTimeout(3000);
    const row = { id, appWidth: W, preset: preset || '(default)' };
    if (preset && !preset.startsWith('dialog:')) { const bt = p.getByRole('button', { name: preset, exact: true }); if (await bt.count()) await bt.first().click().catch(() => {}); await p.waitForTimeout(600); }
    const frames = async () => { const list = []; for (const x of await p.$$('iframe')) { const bb = await x.boundingBox(); if (bb && bb.width) list.push({ x, bb }); } return list; };
    const before = new Set((await frames()).map((f) => f.x));
    await p.getByRole('button', { name: 'Open larger preview' }).first().click().catch(() => { row.error = 'no larger-preview button'; });
    await p.waitForTimeout(2500);
    /* a preset given as "dialog:<name>" is picked inside the expanded dialog (its own device presets) */
    if (preset && preset.startsWith('dialog:')) {
      const dlg = p.locator('[role=dialog],dialog,[aria-modal=true]').last();
      const bt = dlg.getByRole('button', { name: preset.slice(7), exact: true });
      if (await bt.count()) await bt.first().click().catch(() => {}); else row.error = 'no dialog preset ' + preset;
      await p.waitForTimeout(1500);
    }
    /* the expanded frame is the visible iframe that was not visible before the click (or the widest one) */
    const after = await frames(); let fr = null;
    for (const f of after) if (await f.x.evaluate((e) => !!e.closest('[role=dialog],dialog,[aria-modal=true]'))) { fr = f; break; }
    if (!fr) fr = after.find((f) => ![...before].some((x) => x === f.x));
    if (!fr) { row.error = 'no expanded frame'; out.push(row); await ctx.close(); continue; }
    row.frame = [Math.round(fr.bb.width), Math.round(fr.bb.height)];
    const f = await fr.x.contentFrame();
    row.closed = await f.evaluate(VISIBLE_OVERFLOW);
    if (TRIGGER) { await f.click(TRIGGER, { timeout: 8000 }).catch((e) => { row.triggerError = String(e.message).split('\n')[0]; }); await p.waitForTimeout(500); row.open = await f.evaluate(VISIBLE_OVERFLOW); }
    row.samples = []; for (const W2 of WIDTHS.slice(1)) { await p.setViewportSize({ width: W2, height: 800 }); const t0 = Date.now(); for (const t of [0, 50, 100, 150, 200, 300, 400, 500, 600, 800, 1200]) { const w = t - (Date.now() - t0); if (w > 0) await p.waitForTimeout(w); const m = await f.evaluate(VISIBLE_OVERFLOW).catch(() => null); row.samples.push({ to: W2, t: Date.now() - t0, overflow: m && m.overflow, who: m && m.who }); } }
    if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await p.screenshot({ path: path.join(SHOTS, id + '-expanded-' + W + (preset ? '-' + preset.replace(/\s+/g, '-') : '') + '.png') }); }
    out.push(row); await ctx.close();
  }
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1)); for (const r of out) console.log(r.id, 'open@' + r.appWidth, r.open && r.open.overflow, (r.samples || []).map((x) => x.to + '@' + x.t + 'ms:' + x.overflow).join(' '), r.error || r.triggerError || '');
  await b.close(); server.close(); process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
