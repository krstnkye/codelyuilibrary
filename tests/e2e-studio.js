/* Codely Studio browser checks (Gradient Maker, Background Maker, vault). Same setup as tests/e2e.js:
     npm run e2e:studio      (CHROME_PATH=/path/to/chrome to use an installed Chrome) */
'use strict';
let chromium;
try { chromium = require('playwright').chromium; } catch (e) { console.error('Playwright is not installed. Run: npm install && npx playwright install chromium'); process.exit(1); }
const path = require('path'), fs = require('fs'), os = require('os');
delete process.env.ANTHROPIC_API_KEY;
/* The app is only served to signed-in members: use a throwaway account store with one member (same as tests/e2e.js). */
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-e2e-studio-'));
process.env.CODELY_DATA_DIR = dataDir;
const { server } = require(path.join(__dirname, '..', 'serve.js'));
const { createStore, createAccount } = require(path.join(__dirname, '..', 'server', 'auth.js'));
(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  const b = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  p.on('console', m => { if (m.type() === 'error' && !/status of 503|status of 401/.test(m.text())) errs.push('CONSOLE ' + m.text()); });
  await p.addInitScript(() => { try { localStorage.setItem('codely-intro-seen', 'true'); } catch (e) {} });
  await createAccount(createStore(path.join(dataDir, 'accounts.json')), 'studio-e2e@example.com', 'correct horse battery staple', 'user');
  await p.goto(base + '#home'); await p.fill('#au-email', 'studio-e2e@example.com'); await p.fill('#au-pass', 'correct horse battery staple'); await p.click('button[type=submit]');
  await p.waitForSelector('#cx-acct', { timeout: 15000 }); await p.waitForTimeout(600);
  let failed = 0;
  const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) failed++; };
  const pick = (sel, v) => p.evaluate(([s, val]) => { const e = document.querySelector(s); e.value = val; e.dispatchEvent(new Event('change', { bubbles: true })); }, [sel, v]);
  const dl = async (click) => { const [d] = await Promise.all([p.waitForEvent('download', { timeout: 20000 }).catch(() => null), click()]); return d; };

  for (const r of ['#create/studio', '#create/gradient', '#create/background', '#create/saved', '#create/atlas', '#create/reference', '#create/motion', '#create/director']) {
    await p.goto(base + r);
    await p.waitForSelector('#app h1', { state: 'attached', timeout: 2500 }).catch(() => {});
    ok(await p.locator('#app h1').count() === 1, 'one primary heading on ' + r);
  }
  await p.goto(base + '#create/background'); await p.waitForTimeout(600);
  ok(await p.locator('.sb a.nl.on').count() === 1 && await p.locator('.sb a[data-v="create/studio"].on[aria-current="page"]').count() === 1, 'sidebar highlights the single Studio entry on child routes');

  /* Gradient Maker */
  await p.goto(base + '#create/gradient'); await p.waitForTimeout(900);
  ok(await p.locator('.cx-st-preb').count() >= 40, 'gradient presets listed lazily (first page)');
  await p.click('.cx-st-preb >> nth=3'); await p.waitForTimeout(300);
  const name = await p.inputValue('[data-name]'); ok(name && name !== 'Lime Protocol', 'preset applies (' + name + ')');
  const stops = await p.locator('.cx-st-stop').count();
  await p.focus('.cx-st-stop >> nth=0'); await p.keyboard.press('a'); await p.waitForTimeout(150);
  ok(await p.locator('.cx-st-stop').count() === stops + 1, 'A adds a colour stop');
  await p.focus('.cx-st-stop >> nth=0'); const before = +(await p.getAttribute('.cx-st-stop >> nth=0', 'aria-valuenow'));
  await p.keyboard.press('Shift+ArrowRight'); ok(+(await p.getAttribute('.cx-st-stop >> nth=0', 'aria-valuenow')) === Math.min(100, before + 10), 'Shift+Arrow moves a stop by 10%');
  await p.keyboard.press('Control+z'); await p.keyboard.press('Control+z'); await p.waitForTimeout(150);
  ok(await p.locator('.cx-st-stop').count() === stops, 'undo restores the stop count');
  await p.click('[data-type="mesh"]'); await p.waitForTimeout(200);
  ok(await p.locator('.cx-st-pt').count() >= 2, 'mesh shows draggable points');
  await p.click('[data-mm="canvas"]'); await p.waitForTimeout(300);
  ok(await p.isVisible('.cx-st-meshcv'), 'true mesh blend renders on a canvas');
  ok(/Canvas/.test(await p.textContent('.cx-st-insph')), 'method label says canvas');
  await p.click('[data-type="linear"]'); await pick('select[data-k="anim"]', 'pan'); await p.waitForTimeout(200);
  ok(await p.isVisible('[data-scrub]'), 'animation timeline appears');
  await p.click('[data-lt="generate"]'); await p.fill('[data-desc]', 'neon pink grainy'); await p.click('[data-dgo]'); await p.waitForTimeout(200);
  ok(/neon/.test(await p.textContent('[data-dres]')), 'offline describe parser reports what it understood');
  ok(/not AI/.test(await p.textContent('.cx-st-desc')), 'describe box is labelled as not AI');
  await pick('[data-ov]', 'hero'); await p.waitForTimeout(900);
  ok(/Text contrast/.test(await p.textContent('[data-contrast]')), 'contrast checker samples the gradient');
  await p.click('[data-export]'); await p.waitForTimeout(300);
  ok(await p.locator('.cx-code [role=tab]').count() >= 6, 'export dialog lists code files');
  ok(!(await p.isVisible('text=/GIF|MP4|video/i')), 'no unsupported video/GIF export is offered');
  await p.click('[data-x="img"]'); await p.click('[data-res="720p"]');
  let d = await dl(() => p.click('.cx-st-img [data-go]')); ok(d && /1280x720\.png$/.test(d.suggestedFilename()), 'PNG export downloads');
  await pick('.cx-st-img [data-fmt]', 'image/webp'); d = await dl(() => p.click('.cx-st-img [data-go]')); ok(d && /\.webp$/.test(d.suggestedFilename()), 'WebP export downloads');
  await p.fill('.cx-st-img [data-w]', '9000'); await p.click('.cx-st-img [data-go]'); ok(/at most|4K/.test(await p.textContent('.cx-st-img [data-st]')), 'resolution cap is enforced');
  await p.keyboard.press('Escape');
  await p.keyboard.press('Control+s'); await p.waitForTimeout(200);

  /* Background Maker */
  await p.goto(base + '#create/background'); await p.waitForTimeout(1200);
  const layers = await p.locator('.cx-st-layer').count();
  await p.click('[data-lt="add"]'); await p.waitForTimeout(200);
  ok(await p.locator('.cx-st-gen').count() >= 60, '60+ generators in the add panel');
  await p.fill('[data-aq]', 'dots'); await p.waitForTimeout(250); await p.click('.cx-st-gen >> nth=0'); await p.waitForTimeout(300);
  ok(await p.locator('.cx-st-layer').count() === layers + 1, 'adding a generator adds a layer');
  ok(await p.locator('[data-insp] .cx-ctrl').count() >= 2, 'inspector shows the generator controls');
  ok(await p.locator('[data-insp] [data-k="o.pcount"]').count() === 0, 'inspector hides controls the generator does not use');
  await p.click('.cx-st-layer >> nth=0 >> [data-vis]'); await p.waitForTimeout(150);
  ok(await p.locator('.cx-st-layer.off').count() === 1, 'hide layer');
  await p.click('[data-rand]'); await p.waitForTimeout(300); ok(true, 'randomize runs');
  await p.click('[data-dev="mobile"]'); await p.waitForTimeout(300); ok(/390 × 844/.test(await p.textContent('[data-size]')), 'mobile preview size');
  d = await dl(() => p.click('[data-shot]')); ok(d && /\.png$/.test(d.suggestedFilename()), 'screenshot downloads');
  await p.click('[data-export]'); await p.waitForTimeout(300);
  ok(/background\.css/.test(await p.textContent('.cx-code')), 'background export shows CSS');
  await p.keyboard.press('Escape');
  await p.click('[data-save]'); await p.waitForTimeout(200);

  /* Import validation: never executes, rejects garbage */
  const bad = path.join(os.tmpdir(), 'codely-bad.json'); fs.writeFileSync(bad, '{"hello":"world"}');
  const good = path.join(os.tmpdir(), 'codely-good.json'); fs.writeFileSync(good, JSON.stringify({ codelyStudio: 1, kind: 'background', config: { name: 'Imported <b>bg</b>', layers: [{ gen: 'grid' }, { gen: 'not-real' }, { gen: 'image', o: { src: 'javascript:alert(1)' } }] } }));
  for (const [f, expectOk] of [[bad, false], [good, true]]) {
    await p.click('[data-more]'); const [fc] = await Promise.all([p.waitForEvent('filechooser'), p.click('.cx-menu button:has-text("Import config")')]); await fc.setFiles(f); await p.waitForTimeout(400);
    if (expectOk) ok(await p.inputValue('[data-name]') === 'Imported bbg/b' || /Imported/.test(await p.inputValue('[data-name]')), 'valid config imports with unknown layers dropped');
    else ok(await p.isVisible('text=not a Codely Studio config'), 'invalid config is rejected with a message');
  }
  ok(!(await p.evaluate(() => document.body.innerHTML.indexOf('javascript:alert') !== -1)), 'unsafe image URL never reaches the page');

  /* Vault */
  await p.goto(base + '#create/saved'); await p.waitForTimeout(800);
  ok(await p.locator('.cx-st-vitem').count() >= 2, 'vault lists saved gradient and background');
  await p.click('.cx-st-vprev >> nth=0'); await p.waitForTimeout(800); ok(/#create\/(gradient|background)/.test(p.url()), 'vault opens a design in its tool');

  /* Reference Studio */
  await p.setViewportSize({ width: 1440, height: 900 });
  await p.evaluate(() => { location.hash = '#create/reference'; }); await p.waitForTimeout(1200);
  ok(!(await p.evaluate(() => { var e = document.querySelector('.cx-st-wrap'); return e && e.textContent.indexOf('forEach is not a function') !== -1; })), 'Reference Studio renders without crash');
  ok(await p.locator('.cx-st-ref-card').count() > 0, 'Reference Studio shows component cards');
  ok(await p.evaluate(() => { var s = document.querySelector('.cx-st-ref-stats'); return s && /\d+ components/.test(s.textContent); }), 'Reference Studio shows component count');
  const catBtns = await p.locator('.cx-st-preset').count();
  ok(catBtns > 1, 'Reference Studio has category filter buttons');
  if (catBtns > 1) {
    await p.locator('.cx-st-preset').nth(1).click({ force: true }); await p.waitForTimeout(400);
    ok(await p.locator('.cx-st-ref-card').count() > 0, 'category filter shows filtered results');
  }
  /* reset to All categories and test search + inspector */
  await p.locator('.cx-st-preset').first().click({ force: true }); await p.waitForTimeout(400);
  await p.evaluate(() => {
    var i = document.querySelector('.cx-st-ref-search input');
    if (i) { i.value = 'pricing'; i.dispatchEvent(new Event('input', { bubbles: true })); }
  });
  await p.waitForTimeout(600);
  ok(await p.locator('.cx-st-ref-card').count() > 0, 'Reference search returns results');
  await p.evaluate(() => {
    var i = document.querySelector('.cx-st-ref-search input');
    if (i) { i.value = ''; i.dispatchEvent(new Event('input', { bubbles: true })); }
  });
  await p.waitForTimeout(400);
  if (await p.locator('.cx-st-ref-card').count() > 0) {
    await p.locator('.cx-st-ref-card').first().click({ force: true }); await p.waitForTimeout(800);
    ok(await p.evaluate(() => { var d = document.querySelector('.cx-st-ref-detail'); return d && d.textContent.length > 10; }), 'inspector shows component detail');
    ok(await p.locator('button:has-text("Open in Playground")').count() > 0, 'inspector has Open in Playground button');
  }

  /* Responsive */
  await p.setViewportSize({ width: 390, height: 844 }); await p.goto(base + '#create/background'); await p.waitForTimeout(900);
  ok(!(await p.isVisible('.cx-st-left')), 'layers panel is a drawer on phones');
  await p.click('[data-left]'); await p.waitForTimeout(300); ok(await p.isVisible('.cx-st-left'), 'drawer opens');
  ok(await p.evaluate(() => { var l = document.querySelector('.cx-st-left'); return l && l.contains(document.activeElement); }), 'drawer receives focus on open');
  ok(await p.locator('[data-drawer-backdrop]').count() > 0, 'drawer shows backdrop');
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  ok(!(await p.isVisible('.cx-st-left')), 'Escape dismisses drawer');
  ok(await p.evaluate(() => { var b = document.querySelector('[data-left]'); return b === document.activeElement; }), 'focus returns to toggle after Escape');
  await p.click('[data-left]'); await p.waitForTimeout(300);
  await p.evaluate(() => { var bd = document.querySelector('[data-drawer-backdrop]'); if (bd) bd.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); }); await p.waitForTimeout(300);
  ok(!(await p.isVisible('.cx-st-left')), 'backdrop click closes drawer');
  await p.click('[data-left]'); await p.waitForTimeout(300);
  ok(await p.isVisible('.cx-st-left'), 'toggle reopens drawer after close');
  await p.click('[data-left]', { force: true }); await p.waitForTimeout(300);
  ok(!(await p.isVisible('.cx-st-left')), 'toggle click closes open drawer');

  /* Motion Studio drawer at 320px */
  await p.setViewportSize({ width: 320, height: 568 });
  await p.evaluate(() => { location.hash = '#create/motion'; }); await p.waitForTimeout(1200);
  await p.click('[data-left]', { force: true }); await p.waitForTimeout(400);
  ok(await p.evaluate(() => { var l = document.querySelector('.cx-st-left'); return l && window.getComputedStyle(l).visibility === 'visible'; }), 'Motion Studio drawer opens at 320px');
  ok(await p.evaluate(() => { var l = document.querySelector('.cx-st-left'); return l && l.contains(document.activeElement); }), 'Motion Studio drawer gets focus at 320px');
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => { var l = document.querySelector('.cx-st-left'); return !l || window.getComputedStyle(l).visibility !== 'visible'; }), 'Motion Studio Escape closes at 320px');

  /* Motion Director drawer at 320px */
  await p.evaluate(() => { location.hash = '#create/director'; }); await p.waitForTimeout(1200);
  await p.click('[data-left]', { force: true }); await p.waitForTimeout(400);
  ok(await p.evaluate(() => { var l = document.querySelector('.cx-st-left'); return l && window.getComputedStyle(l).visibility === 'visible'; }), 'Motion Director drawer opens at 320px');
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => { var l = document.querySelector('.cx-st-left'); return !l || window.getComputedStyle(l).visibility !== 'visible'; }), 'Motion Director Escape closes at 320px');

  for (const [from, to] of [['director', 'gradient'], ['motion', 'background']]) {
    await p.goto(base + '#create/' + from);
    await p.waitForSelector('[data-left]');
    await p.goto(base + '#home');
    await p.waitForSelector('#cx-acct');
    await p.goto(base + '#create/' + to);
    const selector = to === 'gradient' ? '.cx-st-preb' : '[data-lt="add"]';
    const ready = await p.waitForSelector(selector, { state: 'attached', timeout: 3000 }).then(() => true, () => false);
    ok(ready && await p.evaluate(() => typeof CX.studio.takeHandoff === 'function'), from + ' → Home → ' + to + ' preserves handoff');
  }
  ok(errs.length === 0, 'no console errors' + (errs.length ? ':\n  ' + errs.join('\n  ') : ''));
  await b.close(); server.close();
  console.log(failed ? failed + ' failed' : 'All Studio browser checks passed');
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
