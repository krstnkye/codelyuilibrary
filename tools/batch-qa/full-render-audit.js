// Full-inventory render audit: a fresh page per recipe (so async errors cannot leak into the next recipe),
// at desktop (1024px) and mobile (390px). Reports JS errors, empty renders (no element >= 1px) and horizontal overflow.
// Usage: CHROME_PATH=/usr/bin/google-chrome node tools/batch-qa/full-render-audit.js [out.json]
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { loadRegistry } = require('../lib/registry');
const reg = loadRegistry(path.resolve(__dirname, '../..'));
const out = process.argv[2] || '/tmp/full-render-audit.json';
const doc = (r) => '<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>t</title><style>body{margin:0;background:#151719;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}</style><style>' + (r.css || '') + '</style></head><body><main id="stage" style="padding:16px">' + (r.h || '') + '</main><script>' + (r.js || '') + '<\/script></body></html>';
async function run(b, list, width) {
  const ctx = await b.newContext({ viewport: { width, height: 800 } });
  await ctx.route('**/*', (route) => route.request().url().startsWith('http') ? route.abort() : route.continue());
  const res = [];
  for (const r of list) {
    const p = await ctx.newPage();
    const errs = [];
    p.on('pageerror', (e) => errs.push(String(e.message || e).slice(0, 160)));
    try {
      await p.setContent(doc(r), { timeout: 5000 });
      await p.waitForTimeout(250);
      const info = await p.evaluate(() => {
        let visible = 0;
        document.querySelectorAll('#stage *').forEach((k) => { const rc = k.getBoundingClientRect(); const cs = getComputedStyle(k); if (rc.width >= 1 && rc.height >= 1 && cs.visibility !== 'hidden' && cs.display !== 'none') visible++; });
        return { visible, overflow: document.documentElement.scrollWidth > window.innerWidth + 1 };
      });
      res.push({ n: r.n, file: r.__sourceFile, errs, ...info });
    } catch (e) { res.push({ n: r.n, file: r.__sourceFile, errs: ['load: ' + e.message.slice(0, 120)], visible: 0 }); }
    await p.close();
  }
  await ctx.close();
  return res;
}
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
  const all = reg.recipes;
  const shards = 6;
  const slices = Array.from({ length: shards }, (_, i) => all.filter((_, j) => j % shards === i));
  const desk = (await Promise.all(slices.map((s) => run(b, s, 1024)))).flat();
  const mob = (await Promise.all(slices.map((s) => run(b, s, 390)))).flat();
  await b.close();
  const report = {
    total: all.length,
    jsErrors: desk.filter((x) => x.errs.length).map((x) => ({ n: x.n, file: x.file, err: x.errs[0] })),
    empty: desk.filter((x) => !x.errs.length && x.visible === 0).map((x) => ({ n: x.n, file: x.file })),
    overflow1024: desk.filter((x) => x.overflow).map((x) => x.n + ' (' + x.file + ')'),
    overflow390: mob.filter((x) => x.overflow).map((x) => x.n + ' (' + x.file + ')'),
  };
  fs.writeFileSync(out, JSON.stringify(report, null, 1));
  console.log('total', report.total, 'jsErrors', report.jsErrors.length, 'empty', report.empty.length, 'overflow1024', report.overflow1024.length, 'overflow390', report.overflow390.length);
})();
