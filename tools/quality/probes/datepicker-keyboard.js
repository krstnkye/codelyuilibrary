// Keyboard check for inline-date-picker: start on today, press ArrowLeft/ArrowUp into past (disabled)
// dates and record where focus is after each key. Pass = focus always stays on a day in the grid,
// and Enter on a past date does not select it.
// usage: node kbcheck.js <recipesFile> <out.json>
const fs = require('fs'), path = require('path');
const FILE = path.resolve(process.argv[2]), OUT = path.resolve(process.argv[3]);
const recs = []; global.R = (o) => recs.push(o); global.window = global; require(FILE);
const r = recs.find((x) => x.n === 'Inline Date Picker');
const doc = `<!doctype html><html><head><meta charset="utf-8"><style>${r.css}</style></head><body>${r.h}<script>${r.js}<\/script></body></html>`;
(async () => {
  const root = path.resolve(__dirname, '../../..');
  const { chromium } = require(path.join(root, 'node_modules', 'playwright'));
  const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe'].find((p) => fs.existsSync(p));
  const b = await chromium.launch(exe ? { executablePath: exe } : {});
  const p = await b.newPage();
  // fixed "today" mid-month so the left/up keys reach past dates in the same month
  await p.addInitScript(() => { const F = new Date(2026, 11, 17, 10).getTime(); const D = Date; window.Date = class extends D { constructor(...a) { super(...(a.length ? a : [F])); } static now() { return F; } }; });
  await p.setContent(doc);
  await p.focus('.days [tabindex="0"]');
  const where = () => p.evaluate(() => { const a = document.activeElement; return a && a.closest && a.closest('.days') ? (a.getAttribute('aria-label') || a.textContent) + (a.disabled || a.getAttribute('aria-disabled') === 'true' ? ' [past]' : '') : 'LOST: ' + (a ? a.tagName : 'none'); });
  const steps = [];
  for (const k of ['ArrowLeft', 'ArrowLeft', 'ArrowUp', 'ArrowUp', 'ArrowRight']) { await p.keyboard.press(k); steps.push(k + ' → ' + await where()); }
  await p.keyboard.press('Enter');
  const selectedAfterEnterOnPast = await p.evaluate(() => document.querySelector('.out').textContent);
  const res = { file: path.basename(FILE), steps, focusLost: steps.some((s) => s.includes('LOST')), selectedAfterEnterOnPast };
  fs.mkdirSync(path.dirname(OUT), { recursive: true }); fs.writeFileSync(OUT, JSON.stringify(res, null, 1));
  console.log(JSON.stringify(res));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
