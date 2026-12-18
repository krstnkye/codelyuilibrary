/* Orphan check for collapsible-print-preview titles: moves section 2's title down the page in 20px
 * steps (spacer 0..1100px before it) and checks, in a real PDF, that the title always prints on the
 * same page as the first line of its body (break-after:avoid).
 *   node tools/quality/probes/print-orphan-sweep.js <print-acceptance outDir> [from to step]   (uses its stress/ export)
 * Requires pdftotext. */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const OUT = path.resolve(process.argv[2]); const dir = path.join(OUT, 'stress');
const idx = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
(async () => {
  const { chromium } = require(path.join(__dirname, '../../../node_modules/playwright'));
  const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe'].find((p) => fs.existsSync(p));
  const b = await chromium.launch(exe ? { executablePath: exe } : {}); const p = await b.newPage();
  const rows = [];
  for (let h = +(process.argv[3] || 0); h <= +(process.argv[4] || 1100); h += +(process.argv[5] || 20)) {
    /* section 1 shortened to 1 paragraph so section 2's title moves through page 1 */
    const doc = idx.replace(/(<details class="cl-pprev"><summary>Section 1<\/summary><div class="cl-pprev-body">)([\s\S]*?)(<\/div><\/details>)/, (m, a, body, z) => a + body.split('</p>')[0] + '</p>' + z)
      .replace(/<div style="height:12px"><\/div>/, `<div style="height:${h}px"></div>`);
    const f = path.join(dir, 'sweep.html'); fs.writeFileSync(f, doc);
    await p.goto('file:///' + f.replace(/\\/g, '/')); const pdf = path.join(OUT, 'sweep.pdf'); await p.pdf({ path: pdf, format: 'A4', printBackground: true });
    const pages = execFileSync('pdftotext', ['-layout', pdf, '-'], { encoding: 'utf8' }).split('\f');
    const t = pages.findIndex((x) => x.includes('Section 2')) + 1, f1 = pages.findIndex((x) => x.includes('S2-P01')) + 1;
    rows.push({ spacer: h, titlePage: t, bodyPage: f1, ok: t > 0 && t === f1 });
  }
  const bad = rows.filter((r) => !r.ok);
  fs.writeFileSync(path.join(OUT, 'orphan-sweep.json'), JSON.stringify({ positions: rows.length, orphaned: bad.length, rows }, null, 1));
  console.log('positions', rows.length, 'orphaned', bad.length, bad.slice(0, 5).map((r) => r.spacer + ':' + r.titlePage + '/' + r.bodyPage).join(' '));
  fs.rmSync(path.join(dir, 'sweep.html')); fs.rmSync(path.join(OUT, 'sweep.pdf')); await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
