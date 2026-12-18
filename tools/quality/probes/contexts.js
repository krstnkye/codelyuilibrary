// Context probe (read-only, Phase 11.1). For each component it builds, inside the real app, the four
// documents a user can reach and measures each one separately:
//   gallery     CX.API.buildPreview in the gallery-card frame (278x189 at a 320px app)
//   playground  the detail/playground document (CX.codeFor + CodelySandbox, default customisation)
//   customised  the playground document after changing the first control that changes the code
//   export      the standalone HTML export (CodelyConvert 'html' index.html), opened from disk
// It records horizontal overflow per frame width and a geometry fingerprint (element boxes with
// animations and transitions frozen) per width, plus the customisation schema, so two revisions can be
// compared with compare-contexts.js. usage: node contexts.js <root> <out.json> --ids a,b|--ids-file f [--widths 278,320,390,1440] [--dump dir]
const fs = require('fs'), os = require('os'), path = require('path'), crypto = require('crypto');
const ROOT = path.resolve(process.argv[2]), OUT = process.argv[3];
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
let IDS = arg('--ids') ? arg('--ids').split(',') : [];
if (arg('--ids-file')) IDS = fs.readFileSync(arg('--ids-file'), 'utf8').split(/[\s,]+/).filter(Boolean);
const DUMP = arg('--dump'); if (DUMP) fs.mkdirSync(DUMP, { recursive: true });
const WIDTHS = (arg('--widths') || '278,320,390,768,1440').split(',').map(Number);
const FREEZE = '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}';
const MEASURE = () => {
  var vw = document.documentElement.clientWidth, sw = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth), left = 0, boxes = [];
  document.body.querySelectorAll('*').forEach(function (el) { var r = el.getBoundingClientRect(); if (r.width && getComputedStyle(el).position !== 'fixed' && r.left < left) left = r.left; boxes.push([Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)].join(',')); });
  return { overflow: Math.max(sw - vw, Math.round(-left)), boxes: boxes.join(';') };
};
const hash = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 12);

(async () => {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-ctx-'));
  process.env.CODELY_DATA_DIR = dataDir; delete process.env.ANTHROPIC_API_KEY; delete process.env.OPENAI_API_KEY;
  const argv = process.argv; process.argv = argv.slice(0, 2);
  const { server } = require(path.join(ROOT, 'serve.js')); process.argv = argv;
  const { createStore, createAccount } = require(path.join(ROOT, 'server', 'auth.js'));
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  const email = 'ctx-' + crypto.randomBytes(4).toString('hex') + '@example.com', pw = crypto.randomBytes(18).toString('base64url');
  await createAccount(createStore(path.join(dataDir, 'accounts.json')), email, pw, 'user', 'Probe');
  const { chromium } = require(path.join(ROOT, 'node_modules', 'playwright'));
  const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe'].find((p) => fs.existsSync(p));
  const browser = await chromium.launch(exe ? { executablePath: exe } : {});
  const p = await (await browser.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  await p.addInitScript(() => { try { localStorage.setItem('codely-intro-seen', 'true'); } catch (e) {} });
  await p.goto(base + '#home');
  await p.fill('#au-email', email); await p.fill('#au-pass', pw); await p.click('button[type=submit]');
  await p.waitForURL(/#home$/, { timeout: 20000 });
  await p.waitForFunction(() => window.CX && CX.reg && CX.reg.byId && CX.API && window.CodelyCustomize && window.CodelyConvert, null, { timeout: 30000 });
  const rp = await (await browser.newContext({ reducedMotion: 'no-preference' })).newPage();
  const measure = async (doc, w, h, file) => {
    await rp.setViewportSize({ width: w, height: h });
    if (file) await rp.goto('file:///' + file.replace(/\\/g, '/'), { waitUntil: 'load', timeout: 15000 }).catch(() => {});
    else await rp.setContent(doc.replace('</head>', '<style>' + FREEZE + '</style></head>'), { waitUntil: 'load', timeout: 15000 }).catch(() => {});
    if (file) await rp.addStyleTag({ content: FREEZE }).catch(() => {});
    await rp.waitForTimeout(350);
    const m = await rp.evaluate(MEASURE); return { overflow: m.overflow, geom: hash(m.boxes) };
  };
  const res = { root: ROOT, head: null, widths: WIDTHS, results: [] };
  try { res.head = require('child_process').execSync('git rev-parse --short HEAD', { cwd: ROOT }).toString().trim(); } catch (e) {}
  for (const id of IDS) {
    const d = await p.evaluate(async (id) => {
      var r = window.CL_R.find(function (x) { return x.n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '') === id; });
      if (r && r._loaded === false) r = await CX.API.ensureRecipe(id);
      var b = CX.API.getBrand(), rec = CX.reg.byId[id]; if (!r || !rec) return null;
      var base0 = { html: rec.code.html, css: rec.code.css, js: rec.code.js };
      var schema = CodelyCustomize.analyze(rec.code, rec.selector), vals = {}; schema.forEach(function (c) { vals[c.key] = c.value; });
      var dflt = CodelyCustomize.apply(base0, schema, vals, rec.selector); dflt.tailwind = rec.code.tailwind;
      var prev = CX.codeFor(rec, dflt);
      var alt = function (c) { if (c.type === 'color') return c.value === '#ff3366' ? '#3366ff' : '#ff3366'; if (c.type === 'range' || c.type === 'number') { var v = +c.value, mx = c.max != null ? +c.max : v * 2 + 1; return v + 1 <= mx ? v + 1 : v - 1; } if (c.options) return (c.options.find(function (o) { return (o.value || o) !== c.value; }) || {}).value || c.value; return c.value; };
      var pick = schema.find(function (c) { return c.key === 'accent'; }) || schema[0], cvals = Object.assign({}, vals); if (pick) cvals[pick.key] = alt(pick);
      var cust = CodelyCustomize.apply(base0, schema, cvals, rec.selector); cust.tailwind = rec.code.tailwind; var cprev = CX.codeFor(rec, cust);
      var exp = CodelyConvert.build('html', CX.fmt(CX.exportCode(rec, dflt)));
      return { layout: rec.layout,
        schema: schema.map(function (c) { return c.key + ':' + c.type + '=' + c.value; }),
        gallery: CX.API.buildPreview(r, b.acc, b.ink),
        playground: CodelySandbox.buildDoc({ html: prev.html, css: prev.css, js: prev.js, layout: rec.layout, theme: 'dark' }).doc,
        customised: CodelySandbox.buildDoc({ html: cprev.html, css: cprev.css, js: cprev.js, layout: rec.layout, theme: 'dark' }).doc,
        customisedControl: pick ? pick.key : null, customisedChanged: cust.css !== dflt.css || cust.html !== dflt.html,
        exportFiles: exp.files };
    }, id);
    if (!d) { res.results.push({ id, error: 'not found' }); continue; }
    if (DUMP) for (const k of ['gallery', 'playground', 'customised']) fs.writeFileSync(path.join(DUMP, id + '.' + k + '.html'), d[k]);
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-ctxexp-'));
    for (const f of d.exportFiles) { fs.mkdirSync(path.dirname(path.join(dir, f.path)), { recursive: true }); fs.writeFileSync(path.join(dir, f.path), f.content); }
    const idx = path.join(dir, 'index.html');
    const row = { id, layout: d.layout, schema: d.schema, customisedControl: d.customisedControl, customisedChanged: d.customisedChanged,
      exportHasNarrowTier: /@media \(max-width: ?(319|479)px\)/.test(d.exportFiles.map((f) => f.content).join('\n')),
      gallery: await measure(d.gallery, 278, 189) };
    for (const ctxName of ['playground', 'customised', 'export']) {
      row[ctxName] = {};
      for (const w of WIDTHS) row[ctxName][w] = ctxName === 'export' ? await measure(null, w, 740, idx) : await measure(d[ctxName], w, 740);
    }
    res.results.push(row);
  }
  fs.writeFileSync(OUT, JSON.stringify(res, null, 1));
  console.log('done', res.results.length, 'at', res.head);
  await browser.close(); server.close(); process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
