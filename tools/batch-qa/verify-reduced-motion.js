// For each fixed recipe: normal vs reduced context. Reduced must have no transition/animation longer than 1ms,
// and the number of visible elements must not drop (content stays visible).
const fs = require('fs');
const { chromium } = require('playwright');
const reg = JSON.parse(fs.readFileSync(require('path').join(__dirname,'../../data/component-registry.json'), 'utf8')).components;
const ids = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')).fixed;
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
  const fails = [];
  const ctx = await b.newContext({ viewport: { width: 1024, height: 700 } });
  const p = await ctx.newPage();
  await p.route('**/*', (r) => r.request().url().startsWith('http') ? r.abort() : r.continue());
  for (const id of ids) {
    const c = reg.find((x) => x.id === id);
    const html = '<!doctype html><style>' + c.source.css + '</style><main>' + c.source.html + '</main><script>' + (c.source.javascript || '') + '<\/script>';
    const probe = () => p.evaluate(() => {
      const long = [];
      let visible = 0;
      document.querySelectorAll('main *').forEach((e) => {
        const cs = getComputedStyle(e);
        const r = e.getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && parseFloat(cs.opacity) > 0.05) visible++;
        const ds = cs.transitionDuration.split(',').concat(cs.animationName !== 'none' ? cs.animationDuration.split(',') : []);
        ds.forEach((d) => { d = d.trim(); const ms = d.endsWith('ms') ? parseFloat(d) : parseFloat(d) * 1000; if (ms > 1) long.push(e.tagName + ':' + d); });
      });
      return { visible, long };
    });
    await p.emulateMedia({ reducedMotion: 'no-preference' });
    await p.setContent(html); await p.waitForTimeout(60);
    const n = await probe();
    await p.emulateMedia({ reducedMotion: 'reduce' });
    await p.setContent(html); await p.waitForTimeout(60);
    const r = await probe();
    if (r.long.length || r.visible < n.visible) fails.push({ id, normalVisible: n.visible, reducedVisible: r.visible, long: r.long.slice(0, 3) });
  }
  await b.close();
  console.log('checked', ids.length, 'fail', fails.length);
  fs.writeFileSync('/tmp/verify-motion.json', JSON.stringify(fails, null, 1));
})();
