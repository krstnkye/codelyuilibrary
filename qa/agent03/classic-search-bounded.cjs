/* Agent 03 regression test for bounded classic search (#search).
     CHROME_PATH=... node qa/agent03/classic-search-bounded.cjs */
'use strict';
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs'), os = require('os');
process.argv.length = 2;
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-qa-bounded-'));
process.env.CODELY_DATA_DIR = dataDir;
const root = path.join(__dirname, '..', '..');
const { server } = require(path.join(root, 'serve.js'));
const { createStore, createAccount } = require(path.join(root, 'server', 'auth.js'));
let failed = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) failed++; };

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  const b = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  await createAccount(createStore(path.join(dataDir, 'accounts.json')), 'qa-bounded@example.com', 'correct horse battery staple', 'user');
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { try { localStorage.setItem('codely-intro-seen', 'true'); } catch (e) {} });
  await p.goto(base + '#home'); await p.waitForTimeout(800);
  await p.fill('#au-email', 'qa-bounded@example.com'); await p.fill('#au-pass', 'correct horse battery staple'); await p.click('button[type=submit]');
  await p.waitForSelector('#cx-acct', { timeout: 15000 }); await p.waitForTimeout(800);

  const search = async q => { await p.fill('#q', q); await p.press('#q', 'Enter'); await p.waitForSelector('[data-search-count]'); await p.waitForTimeout(300); };
  const rendered = () => p.$$eval('.rgrid .rcard', cs => cs.map(c => c.getAttribute('data-id')));
  const ranked = q => p.evaluate(q => CodelyRegistry.query(CX.reg, { q }).map(r => r.id), q);

  await search('button');
  const all = await ranked('button');
  let ids = await rendered();
  ok(all.length === 100, 'broad query is capped at 100 ranked matches (' + all.length + ')');
  ok(/Top 100 matches/.test(await p.textContent('[data-search-count]')), 'count label says the list is the top 100, not the total');
  ok(ids.length === 24, 'first page renders 24 cards (' + ids.length + ')');
  ok(ids.join() === all.slice(0, 24).join(), 'first page keeps ranked order');
  ok(/Showing 24 of 100/.test(await p.textContent('.search-more [aria-live]')), 'status announces how many are shown');
  await p.click('[data-search-more]'); await p.waitForTimeout(300);
  ids = await rendered();
  ok(ids.length === 48 && ids.join() === all.slice(0, 48).join(), 'Show more appends the next 24 in ranked order');
  ok(await p.evaluate(() => { const c = document.activeElement && document.activeElement.closest('.rcard'); return !!c && [...document.querySelectorAll('.rgrid .rcard')].indexOf(c) === 24; }), 'focus moves to the first new card');
  await p.evaluate(() => document.querySelectorAll('.rgrid .rcard')[30].scrollIntoView()); await p.waitForTimeout(1200);
  ok(await p.evaluate(() => { const f = document.querySelectorAll('.rgrid .rcard')[30].querySelector('iframe'); return !!(f && f.srcdoc); }), 'previews load for appended cards');
  while (await p.isVisible('[data-search-more]')) { await p.click('[data-search-more]'); await p.waitForTimeout(150); }
  ids = await rendered();
  ok(ids.join() === all.join(), 'expanding fully shows exactly the ranked results (no loss, no duplicates)');
  await p.click('.rgrid .rcard >> nth=60 >> [data-open]'); await p.waitForTimeout(500);
  ok(await p.isVisible('#drawer:not([hidden])') || await p.locator('.cx-code, [role=dialog]').count() > 0, 'Use This Code works on an appended card');
  await p.keyboard.press('Escape');

  const exact = await p.evaluate(() => CX.reg.list.find(r => /neon glow button/i.test(r.name)).name);
  await search(exact);
  const few = await ranked(exact.toLowerCase());
  ids = await rendered();
  ok(few.length < 24 ? ids.length === few.length && !(await p.isVisible('[data-search-more]')) : ids.length === 24, 'narrow query renders all of its results without a Show more button');
  ok(ids[0] === 'neon-glow-button', 'exact name still ranks first (' + ids[0] + ')');
  await search('zzqxv-nothing');
  ok(await p.locator('.empty').count() === 1, 'no-result message still shown');
  ok(!errs.length, 'no page errors ' + errs.slice(0, 2).join(' | '));
  await b.close(); server.close();
  console.log(failed ? failed + ' failed' : 'all passed'); process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
