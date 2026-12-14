// Run Codely's own a11y audit (core/a11y.js) on every recipe; report critical/serious findings per recipe.
const fs = require('fs');
const { chromium } = require('playwright');
const { loadRegistry } = require('../lib/registry');
const reg = loadRegistry(require('path').resolve(__dirname,'../..'));
const a11ySrc = fs.readFileSync(require('path').join(__dirname,'../../core/a11y.js'), 'utf8');
const which = process.argv[2] || 'new';
const isNew = (r) => new RegExp(process.env.BATCH_FILES || '^recipes-(2[3-9]|3[0-6])\\.js$').test(r.__sourceFile);
const list = reg.recipes.filter((r) => which === 'all' ? true : which === 'old' ? !isNew(r) : isNew(r));
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
  const ctx = await b.newContext({ viewport: { width: 1024, height: 700 } });
  const p = await ctx.newPage();
  await p.route('**/*', (route) => route.request().url().startsWith('http') ? route.abort() : route.continue());
  const res = [];
  for (const r of list) {
    try {
      await p.setContent('<!doctype html><html lang="en"><head><title>t</title><style>body{margin:0;background:#151719;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}</style><style>' + (r.css || '') + '</style></head><body><main id="stage" style="padding:24px">' + (r.h || '') + '</main><script>' + (r.js || '') + '<\/script></body></html>', { timeout: 5000 });
      await p.addScriptTag({ content: a11ySrc });
      const f = await p.evaluate(() => CodelyA11y.audit(document, window).findings.filter((x) => x.impact === 'critical' || x.impact === 'serious').map((x) => x.id));
      res.push({ n: r.n, file: r.__sourceFile, f });
    } catch (e) { res.push({ n: r.n, file: r.__sourceFile, f: ['load-error'] }); }
  }
  await b.close();
  const byRule = {};
  res.forEach((x) => x.f.forEach((id) => { byRule[id] = (byRule[id] || 0) + 1; }));
  const failing = res.filter((x) => x.f.length);
  fs.writeFileSync('/tmp/a11y-' + which + '.json', JSON.stringify({ total: res.length, failing: failing.length, byRule, failingList: failing }, null, 1));
  console.log(which, 'total', res.length, 'with critical/serious', failing.length, JSON.stringify(byRule));
})();
