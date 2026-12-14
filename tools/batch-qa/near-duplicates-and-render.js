// Validate the recovered Claude batch (recipes-23..36): near-duplicates, render errors, empty renders, motion.
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const { loadRegistry } = require('../lib/registry');
const reg = loadRegistry(require('path').resolve(__dirname,'../..'));
const isNew = (r) => new RegExp(process.env.BATCH_FILES || '^recipes-(2[3-9]|3[0-6])\\.js$').test(r.__sourceFile);
const all = reg.recipes;
const fresh = all.filter(isNew);

function toks(r) {
  const src = ((r.css || '') + ' ' + (r.h || '') + ' ' + (r.js || ''))
    .toLowerCase()
    .replace(/#[0-9a-f]{3,8}\b/g, ' ')
    .replace(/rgba?\([^)]*\)/g, ' ')
    .replace(/\.cl-[a-z0-9-]+/g, ' ')
    .replace(/cl-[a-z0-9-]+/g, ' ')
    .replace(/[0-9.]+(px|rem|em|%|s|ms|deg|vh|vw)?/g, ' ');
  const words = src.match(/[a-z-]{3,}/g) || [];
  const set = new Set();
  for (let i = 0; i < words.length - 1; i++) set.add(words[i] + ' ' + words[i + 1]);
  return set;
}
function jac(a, b) { let n = 0; for (const x of a) if (b.has(x)) n++; return n / (a.size + b.size - n || 1); }
const T = new Map(all.map((r) => [r, toks(r)]));
const dups = [];
for (const r of fresh) {
  let best = null, bs = 0;
  for (const o of all) {
    if (o === r) continue;
    // compare new against old, and new against earlier new (so the first of a pair survives)
    if (isNew(o) && all.indexOf(o) > all.indexOf(r)) continue;
    const s = jac(T.get(r), T.get(o));
    if (s > bs) { bs = s; best = o; }
  }
  if (bs >= +(process.env.TH||0.72)) dups.push({ n: r.n, file: r.__sourceFile, idx: r.__sourceIndex, like: best.n, likeFile: best.__sourceFile, score: +bs.toFixed(2) });
}

(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
  const results = [];
  for (const mode of ['no-preference']) {
    const ctx = await b.newContext({ viewport: { width: 1024, height: 700 }, reducedMotion: mode });
    const p = await ctx.newPage();
    await p.route('**/*', (route) => { const u = route.request().url(); if (u.startsWith('http')) return route.abort(); return route.continue(); });
    for (const r of fresh) {
      const errs = [];
      const onErr = (e) => errs.push(String(e.message || e).slice(0, 160));
      p.on('pageerror', onErr);
      try {
        await p.setContent('<!doctype html><html><head><style>body{margin:0;background:#151719;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}</style><style>' + (r.css || '') + '</style></head><body><div id="stage" style="padding:24px">' + (r.h || '') + '</div><script>' + (r.js || '') + '<\/script></body></html>', { timeout: 5000 });
        await p.waitForTimeout(120);
        const info = await p.evaluate(() => {
          const st = document.getElementById('stage');
          const kids = st.querySelectorAll('*');
          let visible = 0;
          kids.forEach((k) => { const rc = k.getBoundingClientRect(); const cs = getComputedStyle(k); if (rc.width > 2 && rc.height > 2 && cs.visibility !== 'hidden' && cs.display !== 'none') visible++; });
          const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
          return { visible, text: st.innerText.trim().length, overflow };
        });
        results.push({ n: r.n, file: r.__sourceFile, errs, ...info });
      } catch (e) { results.push({ n: r.n, file: r.__sourceFile, errs: ['load: ' + e.message.slice(0, 120)], visible: 0 }); }
      p.off('pageerror', onErr);
    }
    await ctx.close();
  }
  await b.close();
  const broken = results.filter((x) => x.errs.length || x.visible === 0);
  const out = { total: fresh.length, duplicates: dups, broken, overflow1024: results.filter((x) => x.overflow).map((x) => x.n) };
  fs.writeFileSync(process.env.OUT || '/tmp/batch-validation.json', JSON.stringify(out, null, 1));
  console.log('fresh', fresh.length, 'dups', dups.length, 'broken', broken.length, 'overflow', out.overflow1024.length);
})();
