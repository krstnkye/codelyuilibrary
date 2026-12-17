// Print evidence for collapsible-print-preview: real page.pdf() of the recipe in its closed state.
// Reports whether beforeprint fired during PDF generation, the body's rendered height in print media,
// the PDF size, and that the on-screen state is unchanged afterwards.
// usage: node printcheck.js <repoRoot> <outDir>
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(process.argv[2]), OUT = path.resolve(process.argv[3]);
fs.mkdirSync(OUT, { recursive: true });
const recs = []; global.R = (o) => recs.push(o); global.window = global;
require(process.argv[4] ? path.resolve(process.argv[4]) : path.join(ROOT, 'recipes-38.js'));
const r = recs.find((x) => x.n === 'Collapsible Print Preview');
const doc = `<!doctype html><html><head><meta charset="utf-8"><style>${r.css}</style></head><body>${r.h}${r.js ? '<script>' + r.js + '<\/script>' : ''}<script>window.__bp=0;window.__ap=0;addEventListener('beforeprint',function(){__bp++;__openDuring=[].map.call(document.querySelectorAll('details'),function(d){return d.open})});addEventListener('afterprint',function(){__ap++});<\/script></body></html>`;
(async () => {
  const { chromium } = require(path.join(ROOT, 'node_modules', 'playwright'));
  const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe'].find((p) => fs.existsSync(p));
  const b = await chromium.launch(exe ? { executablePath: exe } : {});
  const p = await b.newPage();
  await p.setContent(doc);
  const before = await p.evaluate(() => ({ open: document.querySelector('details').open }));
  const pdf = await p.pdf({ path: path.join(OUT, 'collapsible-print-preview.pdf') });
  const ev = await p.evaluate(() => ({ beforeprint: __bp, afterprint: __ap, openDuringPrint: window.__openDuring || null, openAfter: document.querySelector('details').open }));
  await p.emulateMedia({ media: 'print' });
  await p.evaluate(() => dispatchEvent(new Event('beforeprint')));
  const printBodyH = await p.evaluate(() => Math.round(document.querySelector('.cl-pprev-body').getBoundingClientRect().height));
  await p.screenshot({ path: path.join(OUT, 'print-media.png') });
  await p.evaluate(() => dispatchEvent(new Event('afterprint')));
  await p.emulateMedia({ media: 'screen' });
  const screenOpen = await p.evaluate(() => document.querySelector('details').open);
  const res = { hasRecipeJs: !!r.js, closedBefore: !before.open, pdfBytes: pdf.length, ...ev, printMediaBodyHeight: printBodyH, onScreenOpenAfterPrint: screenOpen };
  fs.writeFileSync(path.join(OUT, 'print-check.json'), JSON.stringify(res, null, 1));
  console.log(JSON.stringify(res));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
