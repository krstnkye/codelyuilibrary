// In-app preview probe (read-only). Renders each component exactly as the app does (buildPreview) inside
// (a) a gallery card frame (real card width, 190px tall) and (b) the detail drawer frame at phone widths,
// then measures overflow inside the frame and whether anything visible is painted (pixel check).
// usage: node inapp.js <repoRoot> <out.json> [--ids a,b] [--cards] [--drawer 320,360,390]
const fs = require('fs'), os = require('os'), path = require('path'), crypto = require('crypto');
const ROOT = path.resolve(process.argv[2]), OUT = process.argv[3];
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const IDS = arg('--ids') ? arg('--ids').split(',') : null, CARDS = process.argv.includes('--cards');
const DRAWER = arg('--drawer') ? arg('--drawer').split(',').map(Number) : [];
(async () => {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-inapp-'));
  process.env.CODELY_DATA_DIR = dataDir; delete process.env.ANTHROPIC_API_KEY; delete process.env.OPENAI_API_KEY;
  const argv = process.argv; process.argv = argv.slice(0, 2);
  const { server } = require(path.join(ROOT, 'serve.js')); process.argv = argv;
  const { createStore, createAccount } = require(path.join(ROOT, 'server', 'auth.js'));
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  const email = 'inapp-' + crypto.randomBytes(4).toString('hex') + '@example.com', pw = crypto.randomBytes(18).toString('base64url');
  await createAccount(createStore(path.join(dataDir, 'accounts.json')), email, pw, 'user', 'Probe');
  const { chromium } = require(path.join(ROOT, 'node_modules', 'playwright'));
  const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe'].find((p) => fs.existsSync(p));
  const browser = await chromium.launch(exe ? { executablePath: exe } : {});
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const p = await ctx.newPage();
  await p.addInitScript(() => { try { localStorage.setItem('codely-intro-seen', 'true'); } catch (e) {} });
  await p.goto(base + '#home');
  await p.fill('#au-email', email); await p.fill('#au-pass', pw); await p.click('button[type=submit]');
  await p.waitForURL(/#home$/, { timeout: 20000 });
  await p.waitForFunction(() => window.CX && CX.reg && CX.reg.byId && CX.API && typeof CX.API.buildPreview === 'function', null, { timeout: 30000 });
  const list = await p.evaluate((ids) => {
    var all = window.CL_R;
    var rid=function(r){return r.n.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')}; return all.map(function (r) { return { rid: rid(r), name: r.n }; }).filter(function (x) { return !ids || ids.indexOf(x.rid) >= 0 || ids.indexOf(x.name) >= 0; });
  }, IDS);
  const docFor = (key) => p.evaluate(async (k) => { var r = window.CL_R.find(function(x){return x.n.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')===k}); if (r && r._loaded === false) r = await CX.API.ensureRecipe(k); var b=CX.API.getBrand(); return r ? CX.API.buildPreview(r, b.acc, b.ink) : null; }, key);
  const rp = await ctx.newPage();
  const measure = async (doc, w, h) => {
    await rp.setViewportSize({ width: w, height: h });
    await rp.setContent(doc, { waitUntil: 'load', timeout: 15000 }).catch(() => {});
    await rp.waitForTimeout(700);
    const m = await rp.evaluate(() => {
      var vw = document.documentElement.clientWidth, vh = document.documentElement.clientHeight;
      var sw = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
      var off = []; document.body.querySelectorAll('*').forEach(function (el) { var r = el.getBoundingClientRect(); if (r.right > vw + 0.5 && r.width) off.push((el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : el.tagName) + '→' + Math.round(r.right)); });
      return { vw: vw, vh: vh, overflow: sw - vw, offenders: off.slice(0, 4) };
    });
    m.paintedPx = await rp.evaluate(() => { var vw = innerWidth, vh = innerHeight, n = 0;
      document.body.querySelectorAll('*').forEach(function (el) { if (/^(SCRIPT|STYLE)$/.test(el.tagName)) return; var cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') return;
        var op = 1; for (var q = el; q && q !== document.documentElement; q = q.parentElement) op *= +getComputedStyle(q).opacity; if (op < 0.05) return;
        var r = el.getBoundingClientRect(); var w = Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0)), h = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0)); if (!w || !h) return;
        var a = function (c) { var m = /rgba?\(([^)]+)\)/.exec(c); if (!m) return c && c !== 'transparent' ? 1 : 0; var p = m[1].split(','); return p.length > 3 ? +p[3] : 1; };
        var paints = a(cs.backgroundColor) > 0.05 || cs.backgroundImage !== 'none' || (parseFloat(cs.borderTopWidth) + parseFloat(cs.borderLeftWidth) > 0 && a(cs.borderTopColor) > 0.05) || /^(IMG|SVG|CANVAS|VIDEO|INPUT|BUTTON|svg)$/.test(el.tagName) || cs.boxShadow !== 'none' ||
          ([].some.call(el.childNodes, function (t) { return t.nodeType === 3 && t.textContent.trim(); }) && a(cs.color) > 0.05);
        if (paints) n += w * h; });
      return Math.round(n); });
    return m;
  };
  const cardW = await p.evaluate(async () => { location.hash = '#explore'; await new Promise((r) => setTimeout(r, 1500)); var f = document.querySelector('.rprev iframe'); return f ? Math.round(f.getBoundingClientRect().width) : 0; });
  const res = { cardWidthAt1280: cardW, frames: {}, results: [] };
  /* the real frame sizes at phone widths: gallery card iframe and detail-drawer iframe */
  const APPW = arg('--appw') ? arg('--appw').split(',').map(Number) : [];
  for (const W of APPW) {
    await p.setViewportSize({ width: W, height: 800 });
    const f = await p.evaluate(async (id) => {
      location.hash = '#explore'; await new Promise((r) => setTimeout(r, 1500));
      var c = document.querySelector('.rprev iframe'), cr = c ? c.getBoundingClientRect() : null;
      location.hash = '#component/' + id; await new Promise((r) => setTimeout(r, 2000));
      var d = document.querySelector('.prevstage iframe') || document.querySelector('#d-iframe'), dr = d ? d.getBoundingClientRect() : null;
      var vis = d ? getComputedStyle(d).display !== 'none' && dr.width > 0 : false;
      return { card: cr && [Math.round(cr.width), Math.round(cr.height)], drawer: dr && vis ? [Math.round(dr.width), Math.round(dr.height)] : null, docW: document.documentElement.clientWidth };
    }, list[0] ? list[0].rid : 'glassmorphism-card');
    res.frames[W] = f;
  }
  for (const c of list) {
    const doc = await docFor(c.rid); if (!doc) { res.results.push({ id: c.rid, error: 'no doc' }); continue; }
    const row = { id: c.rid, name: c.name };
    if (CARDS) row.card = await measure(doc, cardW || 300, 190);
    for (const W of APPW) { const f = res.frames[W]; if (f.card) row['card' + W] = await measure(doc, f.card[0], f.card[1]); if (f.drawer) row['drawer' + W] = await measure(doc, f.drawer[0], f.drawer[1]); }
    for (const w of DRAWER) row['w' + w] = await measure(doc, w, 700);
    res.results.push(row);
  }
  fs.writeFileSync(OUT, JSON.stringify(res, null, 1));
  console.log('done', res.results.length, 'card width', cardW);
  await browser.close(); server.close(); process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
