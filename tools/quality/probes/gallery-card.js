// Gallery-card responsiveness probe (read-only, Phase 11.1).
// Renders each component exactly as the app does (CX.API.buildPreview) and measures it in:
//   card    the real gallery-card frame at a 320px app (measured from the live app, about 278x189)
//   nopad   the same frame with the sandbox body padding removed (isolates the 24px container padding)
//   wide    a 320x700 frame (the narrowest width the quality engine checks)
// For each it records horizontal overflow, the outermost offenders with the CSS that sizes them,
// and (with --shots) a PNG of the card frame. Nothing is clipped or hidden to measure.
// usage: node tools/quality/probes/gallery-card.js <repoRoot> <out.json> [--ids a,b | --ids-file f] [--shots dir] [--appw 320] [--shared-css css]
const fs = require('fs'), os = require('os'), path = require('path'), crypto = require('crypto');
const ROOT = path.resolve(process.argv[2]), OUT = process.argv[3];
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
let IDS = arg('--ids') ? arg('--ids').split(',') : null;
if (arg('--ids-file')) IDS = fs.readFileSync(arg('--ids-file'), 'utf8').split(/[\s,]+/).filter(Boolean);
const SHARED = arg('--shared-css'); /* candidate shared preview-frame CSS (a proposal), measured as a separate variant */
const SHOTS = arg('--shots'), APPW = +(arg('--appw') || 320);
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

const MEASURE = () => {
  var vw = document.documentElement.clientWidth;
  var sw = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
  var leftCut = 0, offenders = [];
  document.body.querySelectorAll('*').forEach(function (el) {
    var r = el.getBoundingClientRect(); if (!r.width) return;
    var cs = getComputedStyle(el); if (cs.position === 'fixed') return;
    if (r.left < -0.5) leftCut = Math.max(leftCut, -r.left);
    if (r.right > vw + 0.5 || r.left < -0.5) {
      /* report only the outermost offender of each subtree */
      for (var q = el.parentElement; q && q !== document.body; q = q.parentElement) { var qr = q.getBoundingClientRect(); if (qr.right > vw + 0.5 || qr.left < -0.5) return; }
      offenders.push({ sel: (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/)[0] : el.tagName.toLowerCase()), left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width),
        css: { width: cs.width, minWidth: cs.minWidth, flex: cs.flex, display: cs.display, whiteSpace: cs.whiteSpace, flexWrap: cs.flexWrap, gridCols: cs.gridTemplateColumns !== 'none' ? cs.gridTemplateColumns : '', position: cs.position, fontSize: cs.fontSize } });
    }
  });
  return { vw: vw, overflow: sw - vw, leftCut: Math.round(leftCut), offenders: offenders.slice(0, 5) };
};

(async () => {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-card-'));
  process.env.CODELY_DATA_DIR = dataDir; delete process.env.ANTHROPIC_API_KEY; delete process.env.OPENAI_API_KEY;
  const argv = process.argv; process.argv = argv.slice(0, 2);
  const { server } = require(path.join(ROOT, 'serve.js')); process.argv = argv;
  const { createStore, createAccount } = require(path.join(ROOT, 'server', 'auth.js'));
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  const email = 'card-' + crypto.randomBytes(4).toString('hex') + '@example.com', pw = crypto.randomBytes(18).toString('base64url');
  await createAccount(createStore(path.join(dataDir, 'accounts.json')), email, pw, 'user', 'Probe');
  const { chromium } = require(path.join(ROOT, 'node_modules', 'playwright'));
  const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe'].find((p) => fs.existsSync(p));
  const browser = await chromium.launch(exe ? { executablePath: exe } : {});
  const ctx = await browser.newContext({ viewport: { width: APPW, height: 800 } });
  const p = await ctx.newPage();
  await p.addInitScript(() => { try { localStorage.setItem('codely-intro-seen', 'true'); } catch (e) {} });
  await p.goto(base + '#home');
  await p.fill('#au-email', email); await p.fill('#au-pass', pw); await p.click('button[type=submit]');
  await p.waitForURL(/#home$/, { timeout: 20000 });
  await p.waitForFunction(() => window.CX && CX.API && typeof CX.API.buildPreview === 'function', null, { timeout: 30000 });
  const card = await p.evaluate(async () => { location.hash = '#explore'; await new Promise((r) => setTimeout(r, 1800)); var f = document.querySelector('.rprev iframe'); var r = f && f.getBoundingClientRect(); return r ? [Math.round(r.width), Math.round(r.height)] : null; });
  if (!card) throw new Error('no gallery card iframe found at ' + APPW + 'px');
  const rid = 'function(r){return r.n.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/-$/,"")}';
  const list = await p.evaluate(new Function('ids', 'var rid=' + rid + ';return window.CL_R.map(rid).filter(function(x){return !ids||ids.indexOf(x)>=0})'), IDS);
  const rp = await (await browser.newContext({ deviceScaleFactor: 2 })).newPage();
  const run = async (doc, w, h, extraCss) => {
    await rp.setViewportSize({ width: w, height: h });
    const d = extraCss ? doc.replace('</head>', '<style>' + extraCss + '</style></head>') : doc;
    await rp.setContent(d, { waitUntil: 'load', timeout: 15000 }).catch(() => {});
    await rp.waitForTimeout(700);
    return rp.evaluate(MEASURE);
  };
  const res = { appWidth: APPW, cardFrame: card, root: ROOT, results: [] };
  for (const id of list) {
    const doc = await p.evaluate(async (k) => { var r = window.CL_R.find(function (x) { return x.n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '') === k; }); if (r && r._loaded === false) r = await CX.API.ensureRecipe(k); var b = CX.API.getBrand(); return r ? { doc: CX.API.buildPreview(r, b.acc, b.ink), layout: r.p === 'full' ? 'full' : 'center' } : null; }, id);
    if (!doc) { res.results.push({ id, error: 'no doc' }); continue; }
    const row = { id, layout: doc.layout };
    row.card = await run(doc.doc, card[0], card[1]);
    if (SHOTS) await rp.screenshot({ path: path.join(SHOTS, id + '.png') });
    row.nopad = await run(doc.doc, card[0], card[1], 'body{padding:0!important}');
    row.wide = await run(doc.doc, 320, 700);
    if (SHARED) { row.shared = await run(doc.doc, card[0], card[1], SHARED); if (SHOTS) await rp.screenshot({ path: path.join(SHOTS, id + '.shared.png') }); }
    res.results.push(row);
  }
  fs.writeFileSync(OUT, JSON.stringify(res, null, 1));
  console.log('done', res.results.length, 'card', card.join('x'), 'overflowing', res.results.filter((r) => r.card && (r.card.overflow > 1 || r.card.leftCut > 1)).length);
  await browser.close(); server.close(); process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
