/* Codely 2050 Studio browser checks: live demos in the sandbox, live customisation, export and deep links.
     CHROME_PATH=/path/to/chrome node tests/e2e-c2050.js
   Same throwaway-member setup as tests/e2e-studio.js. */
'use strict';
let chromium;
try { chromium = require('playwright').chromium; } catch (e) { console.error('Playwright is not installed. Run: npm install && npx playwright install chromium'); process.exit(1); }
const path = require('path'), fs = require('fs'), os = require('os');
delete process.env.ANTHROPIC_API_KEY;
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-e2e-c2050-'));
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
  p.on('console', m => { if (m.type() === 'error' && !/status of 503|status of 401|fonts\.g/.test(m.text())) errs.push('CONSOLE ' + m.text()); });
  await p.addInitScript(() => { try { localStorage.setItem('codely-intro-seen', 'true'); } catch (e) {} });
  await createAccount(createStore(path.join(dataDir, 'accounts.json')), 'c2050-e2e@example.com', 'correct horse battery staple', 'user');
  await p.goto(base + '#home'); await p.fill('#au-email', 'c2050-e2e@example.com'); await p.fill('#au-pass', 'correct horse battery staple'); await p.click('button[type=submit]');
  await p.waitForSelector('#cx-acct', { timeout: 15000 }); await p.waitForTimeout(600);
  let failed = 0;
  const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) failed++; };
  const demoFrame = async () => { for (let i = 0; i < 40; i++) { for (const f of p.frames()) { if (f === p.mainFrame() || f.url() !== 'about:srcdoc') continue; try { if (await f.evaluate(() => !!window.C2050 && document.readyState === 'complete')) return f; } catch (e) {} } await p.waitForTimeout(150); } return null; };

  await p.goto(base + '#create/2050'); await p.waitForTimeout(900);
  ok(await p.locator('h1').count() === 1, 'Codely 2050 renders with one h1');
  ok(/3 of them have a working live demo/.test(await p.textContent('.cx-st-2050-intro')), 'intro states the live-demo count honestly');
  await p.click('.cx-st-2050-livetoggle input'); await p.waitForTimeout(200);
  ok(await p.locator('.cx-st-left .cx-st-preset .cx-badge').count() === 3, 'Live demos only filter lists the 3 demos');

  /* deep link straight into a live demo */
  await p.goto(base + '#create/2050?x=echo'); await p.waitForTimeout(400);
  let f = await demoFrame();
  ok(!!f, 'echo live demo mounts in a sandboxed iframe');
  ok(/Experimental/.test(await p.textContent('.cx-st-2050-tags')), 'live experiences disclose experimental status');
  ok(await p.getAttribute('.cx-st-2050-iframe', 'sandbox') === 'allow-scripts', 'iframe sandbox is allow-scripts only');
  await p.waitForTimeout(700);
  ok(await p.isHidden('.cx-st-2050-status'), 'loading status clears when the demo is ready');
  ok(f && await f.evaluate(() => !(window.__echo && window.__echo.isPlaying())), 'no sound before the visitor presses Play');

  await p.click('[data-a="pause"]'); await p.waitForTimeout(200);
  ok(f && await f.evaluate(() => window.C2050.paused === true), 'Pause motion reaches the demo');
  ok(await p.getAttribute('[data-a="pause"]', 'aria-pressed') === 'true', 'pause button reports its state');
  await p.click('[data-a="reduced"]'); await p.waitForTimeout(200);
  ok(f && await f.evaluate(() => document.documentElement.classList.contains('c2050-reduced')), 'Reduced motion reaches the demo');

  await p.fill('#c2050-t-Sitename', 'Pulse Lab'); await p.waitForTimeout(250);
  ok(f && await f.evaluate(() => document.querySelector('[data-c2050-name]').textContent === 'Pulse Lab'), 'site name updates the live demo');
  await p.evaluate(() => { const i = document.getElementById('c2050-accent'); i.value = '#22aa88'; i.dispatchEvent(new Event('input', { bubbles: true })); });
  await p.waitForTimeout(250);
  ok(f && await f.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--accent').trim().toLowerCase() === '#22aa88'), 'accent colour updates the live demo');
  ok(/Accent/.test(await p.textContent('.cx-st-2050-changes')), 'changes list follows the customiser');

  await p.click('.cx-st-2050-actions button:has-text("Export")'); await p.waitForTimeout(300);
  ok(await p.locator('.cx-dialog .cx-code [role=tab]').count() === 3, 'export dialog shows prompt, blueprint and config');
  await p.click('.cx-dialog [data-x="more"]');
  const [d] = await Promise.all([p.waitForEvent('download', { timeout: 15000 }).catch(() => null), p.click('.cx-dialog .cx-st-act >> nth=0')]);
  let html = '';
  if (d) { const fp = await d.path(); html = fs.readFileSync(fp, 'utf8'); }
  ok(d && d.suggestedFilename() === 'echo.html', 'live demo downloads as echo.html');
  ok(/window\.C2050/.test(html) && /#22AA88/i.test(html) && /Pulse Lab/.test(html), 'downloaded demo inlines the kit and the customisation');
  ok(!/__codelySend=send/.test(html), 'downloaded demo has no sandbox bridge');
  const exported = await ctx.newPage();
  await exported.route('http://127.0.0.1:*/standalone-demo.html', route => route.fulfill({ contentType: 'text/html', body: html }));
  await exported.goto(base + 'standalone-demo.html');
  ok(await exported.locator('[data-c2050-name]').first().textContent({ timeout: 5000 }) === 'Pulse Lab', 'downloaded HTML renders the selected site name');
  await exported.close();
  await p.keyboard.press('Escape'); await p.waitForTimeout(200);

  await p.click('.cx-st-2050-actions button:has-text("Similar experiences")'); await p.waitForTimeout(250);
  ok(await p.locator('.cx-dialog button.cx-st-2050-rec').count() >= 1, 'similar experiences are listed');
  await p.click('.cx-dialog button.cx-st-2050-rec >> nth=0'); await p.waitForTimeout(500);
  ok(/create\/2050\?x=/.test(p.url()), 'choosing a similar experience updates the deep link');

  /* customisation persists per experience */
  await p.goto(base + '#create/2050?x=echo'); await p.waitForTimeout(800);
  ok(await p.inputValue('#c2050-t-Sitename') === 'Pulse Lab', 'customisation is remembered after reload');
  await p.click('text=Reset to blueprint'); await p.waitForTimeout(200);
  ok(await p.inputValue('#c2050-t-Sitename') === 'Echo', 'Reset returns to the blueprint');
  ok(/No Brand Kits yet/.test(await p.textContent('.cx-st-2050-kit')), 'Brand Kit section links to Brand Kits when none exist');
  await p.evaluate(() => { CX.store.saveBrandKit({ name: 'E2E Kit', mode: 'dark', colors: { primary: '#33CC99', secondary: '#AA88FF', accent: '#33CC99', background: '#101820', surface: '#1A2530', text: '#F2F2F2', muted: '#9AA5B1', lightBackground: '#F7F7F2', lightText: '#101820' }, fonts: { heading: 'Space Grotesk', body: 'Inter', code: 'JetBrains Mono' }, radius: 12, spacing: 'comfortable', shadow: 'soft', motion: { duration: 300, easing: 'standard', distance: 16, stagger: 60, reduced: 'none', profile: 'cinematic' } }); });
  await p.goto(base + '#home'); await p.waitForTimeout(300); await p.goto(base + '#create/2050?x=echo'); await p.waitForTimeout(800);
  await p.click('text=Apply Brand Kit'); await p.waitForTimeout(500);
  f = await demoFrame();
  ok(f && await f.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--bg').trim().toLowerCase() === '#101820' && getComputedStyle(document.documentElement).getPropertyValue('--accent').trim().toLowerCase() === '#33cc99'), 'Brand Kit colours reach the live demo');
  ok(/Motion intensity 85/.test(await p.textContent('.cx-st-2050-kitnotes')) && await p.inputValue('#c2050-r-intensity') === '85', 'Brand Kit motion profile sets intensity and the notes say what changed');
  ok(/Brand/.test(await p.textContent('.cx-st-2050-changes')), 'changes list records the Brand Kit');
  await p.click('.cx-st-2050-kitbtns >> text=Undo'); await p.waitForTimeout(400);
  ok(await f.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--accent').trim().toLowerCase() !== '#33cc99'), 'Undo restores the previous colours');

  /* the other two demos and a prompt-only experience */
  for (const id of ['monolith', 'chronos']) {
    await p.goto(base + '#create/2050?x=' + id); await p.waitForTimeout(400);
    f = await demoFrame(); ok(!!f, id + ' live demo mounts');
    const name = 'Portable ' + id;
    await p.fill('#c2050-t-Sitename', name);
    await f.waitForFunction(value => document.querySelector('[data-c2050-name]').textContent === value, name, { timeout: 5000 });
    await p.click('.cx-st-2050-actions button:has-text("Export")');
    await p.click('.cx-dialog [data-x="more"]');
    const [download] = await Promise.all([p.waitForEvent('download', { timeout: 15000 }), p.click('.cx-dialog .cx-st-act >> nth=0')]);
    const output = await ctx.newPage();
    const content = fs.readFileSync(await download.path(), 'utf8');
    await output.route('**/standalone-demo.html', route => route.fulfill({ contentType: 'text/html', body: content }));
    await output.goto(base + 'standalone-demo.html');
    ok(await output.locator('[data-c2050-name]').first().textContent({ timeout: 5000 }) === name, id + ' standalone download renders the selected site name');
    await output.close();
    await p.keyboard.press('Escape');
  }
  await p.goto(base + '#create/2050?x=aether'); await p.waitForTimeout(600);
  ok(await p.locator('.cx-st-2050-iframe').count() === 0 && /Concept preview, not a working site/.test(await p.textContent('.cx-st-2050-svg')), 'prompt-only experience shows a labelled concept preview, no demo');
  await p.click('.cx-st-2050-actions button:has-text("Implementation prompt")'); await p.waitForTimeout(300);
  ok(/# Aether/.test(await p.textContent('.cx-dialog pre')), 'implementation prompt opens in a dialog');
  await p.keyboard.press('Escape');

  await p.goto(base + '#create/2050?x=monolith'); await p.waitForTimeout(300);
  await p.click('[data-a="open"]'); await p.waitForTimeout(800);
  ok(await p.locator('.cx-dialog .cx-st-2050-iframe').count() === 1, 'Open full size shows the demo in a dialog');
  await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  await p.goto(base + '#create/gradient'); await p.waitForTimeout(500);
  ok(await p.locator('.cx-st-2050-iframe').count() === 0, 'leaving the view removes the demo iframe');

  await p.goto(base + '#create/2050?x=echo');
  await p.click('.cx-st-2050-actions button:has-text("Export")');
  await p.click('.cx-dialog [data-x="more"]');
  await p.click('.cx-dialog .cx-st-act:has-text("Open in Playground")');
  await p.waitForURL(/#playground/, { timeout: 5000 });
  ok(await p.locator('.cx-dialog').count() === 0, 'Playground opens without the export dialog');
  ok(errs.length === 0, 'no page errors' + (errs.length ? ': ' + errs.slice(0, 3).join(' | ') : ''));
  await b.close(); server.close();
  console.log(failed ? failed + ' check(s) failed' : 'All Codely 2050 checks passed');
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
