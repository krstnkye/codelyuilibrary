/* Agent 03: classic search (#search) scalability measurement with the full inventory.
   Measures, per query: result count, synchronous render time of renderSearch, cards and DOM nodes created,
   preview iframes created and activated, main-thread long tasks, and memory, at desktop and 390px.
     CHROME_PATH=... node qa/agent03/classic-search-scale.cjs [--json=path] [--queries=a,b] */
'use strict';
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs'), os = require('os');
const ARGS = process.argv.slice(2); process.argv.length = 2;
const arg = n => { const a = ARGS.find(x => x.startsWith('--' + n + '=')); return a ? a.split('=').slice(1).join('=') : null; };
const QUERIES = (arg('queries') || 'button,card,hover,animated,text,gradient,form,e').split(',');
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-qa-search-'));
process.env.CODELY_DATA_DIR = dataDir;
const root = path.join(__dirname, '..', '..');
const { server } = require(path.join(root, 'serve.js'));
const { createStore, createAccount } = require(path.join(root, 'server', 'auth.js'));

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  const b = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  await createAccount(createStore(path.join(dataDir, 'accounts.json')), 'qa-search@example.com', 'correct horse battery staple', 'user');
  const rows = [];
  for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    const ctx = await b.newContext({ viewport: vp });
    const p = await ctx.newPage();
    await p.addInitScript(() => {
      try { localStorage.setItem('codely-intro-seen', 'true'); } catch (e) {}
      window.__lt = [];
      try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__lt.push(e.duration))).observe({ type: 'longtask', buffered: true }); } catch (e) {}
    });
    await p.goto(base + '#home'); await p.waitForTimeout(800);
    await p.fill('#au-email', 'qa-search@example.com'); await p.fill('#au-pass', 'correct horse battery staple'); await p.click('button[type=submit]');
    await p.waitForSelector('#cx-acct', { timeout: 15000 }); await p.waitForTimeout(800);
    if (vp.width === 1440) for (const q of QUERIES) {
      const bd = await p.evaluate(q => {
        const t0 = performance.now(); const all = CodelyRegistry.query(CX.reg, { q }); const t1 = performance.now();
        const ranked = (window.CodelySearch && CodelySearch.rank) ? CodelySearch.rank(CX.reg.list, q, { limit: CX.reg.list.length }).length : null;
        const t2 = 0, t3 = 0;
        return { q, queryMs: Math.round(t1 - t0), returned: all.length, rankedUncapped: ranked, note: 'card build time = renderMs - queryMs' };
      }, q).catch(e => ({ q, error: e.message }));
      console.log('BREAKDOWN ' + JSON.stringify(bd)); rows.push({ breakdown: bd });
    }
    for (const q of QUERIES) {
      await p.goto(base + '#home'); await p.waitForTimeout(400);
      const r = await p.evaluate(async q => {
        window.__lt = [];
        const before = document.getElementsByTagName('*').length;
        const input = document.querySelector('#q'); input.value = q;
        const t0 = performance.now();
        location.hash = 'search';
        await new Promise(res => { const chk = () => document.querySelector('.page-h h1') && /Search/.test(document.querySelector('.page-h h1').textContent) ? res() : setTimeout(chk, 5); chk(); });
        const sync = performance.now() - t0;
        await new Promise(res => requestAnimationFrame(() => requestAnimationFrame(res)));
        const paint = performance.now() - t0;
        await new Promise(res => setTimeout(res, 1500));
        const cards = document.querySelectorAll('#app .rcard, .rgrid .rcard').length;
        const iframes = document.querySelectorAll('.rgrid iframe');
        const active = [...iframes].filter(f => f.getAttribute('src') || f.srcdoc).length;
        const countText = (document.querySelector('.page-h p') || {}).textContent || '';
        return { q, results: parseInt(countText) || 0, cards, iframes: iframes.length, activePreviews: active, domNodesAdded: document.getElementsByTagName('*').length - before, renderMs: Math.round(sync), firstPaintMs: Math.round(paint), longTasks: window.__lt.length, longestTaskMs: Math.round(Math.max(0, ...window.__lt)), heapMB: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null, pageHeightPx: document.documentElement.scrollHeight };
      }, q);
      /* scroll to the bottom to see how many previews activate */
      await p.evaluate(async () => { for (let i = 0; i < 40; i++) { window.scrollBy(0, innerHeight * 2); await new Promise(r => setTimeout(r, 60)); } });
      await p.waitForTimeout(1200);
      r.activeAfterScroll = await p.evaluate(() => [...document.querySelectorAll('.rgrid iframe')].filter(f => f.getAttribute('src') || f.srcdoc).length);
      r.heapAfterScrollMB = await p.evaluate(() => performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null);
      r.viewport = vp.width;
      rows.push(r);
      console.log(JSON.stringify(r));
    }
    await ctx.close();
  }
  const out = arg('json');
  if (out) fs.writeFileSync(out, JSON.stringify({ commit: require('child_process').execSync('git rev-parse HEAD', { cwd: root }).toString().trim(), measuredAt: new Date().toISOString(), rows }, null, 2));
  await b.close(); server.close();
})().catch(e => { console.error(e); process.exit(2); });
