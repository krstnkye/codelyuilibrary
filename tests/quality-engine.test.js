'use strict';
/* Permanent regression coverage for the Automated Quality Engine (tools/quality)
   and for the defects it found. Browser checks are exercised by
   `npm run quality:pilot`; these tests cover the static layer. */
const test = require('node:test'), assert = require('node:assert/strict');
const path = require('node:path');
const ROOT = path.join(__dirname, '..');
const { loadInventory, idChecks, fingerprintManifest, fingerprintDiff, fingerprint } = require('../tools/quality/lib/inventory');
const { htmlLint, cssStatic, assetRefs } = require('../tools/quality/lib/static-checks');
const { readZip } = require('../tools/quality/lib/zip-read');
const engine = require('../tools/quality/engine');
const Zip = require('../core/zip.js');

const inv = loadInventory(ROOT);

test('inventory: 2,186 loaded components with unique registry IDs', () => {
  const loaded = inv.components.filter((c) => c.loaded);
  assert.equal(loaded.length, 2186);
  assert.equal(new Set(loaded.map((c) => c.id)).size, 2186, 'component IDs must stay unique');
  assert.deepEqual(idChecks(inv).orphans, [], 'every data/component-registry.json id has a recipe');
});

test('fingerprints match the Codex 03 algorithm (sha256 of sorted key=value lines)', () => {
  const crypto = require('node:crypto');
  const rec = { n: 'X', c: 'buttons', h: '<b>x</b>', css: '.x{}', js: function () { return 1; } };
  const keys = Object.keys(rec).sort();
  const ser = (v) => (typeof v === 'function' ? v.toString() : JSON.stringify(v));
  const expect = crypto.createHash('sha256').update(keys.map((k) => k + '=' + ser(rec[k])).join('\n')).digest('hex');
  assert.equal(fingerprint(rec).sha256, expect);
  const m = fingerprintManifest(inv);
  const changed = JSON.parse(JSON.stringify(m)); const id = Object.keys(changed.components)[0];
  changed.components[id].sha256 = 'x'; changed.components[id].css = 'y';
  const d = fingerprintDiff(changed, m);
  assert.deepEqual(d.changed, [{ id, parts: ['css'] }]);
});

test('static checks catch real structural defects and pass clean code', () => {
  assert.equal(htmlLint('<div><a href="#">x</a></div>').status, 'pass');
  assert.equal(htmlLint('<div><span>x</div>').status, 'fail');
  assert.equal(htmlLint('<a href="#"><button>x</button></a>').status, 'fail');
  assert.equal(htmlLint('<i id="a"></i><i id="a"></i>').status, 'fail');
  assert.equal(htmlLint('<ul><li>a<li>b</ul><p>x<p>y').status, 'pass', 'optional end tags are allowed');
  assert.equal(cssStatic('.a{color:red}', '.a').status, 'pass');
  assert.equal(cssStatic('.a{color:red', '.a').status, 'fail');
  assert.equal(cssStatic('.a{color:undefined}', '.a').status, 'fail');
  assert.equal(assetRefs({ html: '<img src="{{IMG}}" alt="">', css: 'a{background:url(data:image/png;base64,AA)}' }).status, 'pass');
  assert.equal(assetRefs({ html: '<img src="img/hero.png" alt="">', css: '' }).status, 'fail');
});

test('every loaded component passes the static HTML, CSS and asset checks', () => {
  const failures = [];
  for (const c of inv.components.filter((x) => x.loaded)) {
    const r = c.recipe;
    for (const [name, res] of [['html', htmlLint(r.h)], ['css', cssStatic(r.css, r.s, (r.h || '') + (typeof r.js === 'string' ? r.js : ''))], ['assets', assetRefs({ html: r.h, css: r.css, js: r.js })]]) if (res.status === 'fail') failures.push(`${c.id} ${name}: ${res.problems.join('; ')}`);
  }
  assert.deepEqual(failures, []);
});

test('zip reader round-trips the app ZIP writer with valid CRCs', () => {
  const files = [{ path: 'c/README.md', content: '# Hi' }, { path: 'c/html/style.css', content: '.a{color:red}\n' }];
  const entries = readZip(Buffer.from(Zip.create(files)));
  assert.deepEqual(entries.map((e) => [e.path, e.content.toString(), e.crcOk]), files.map((f) => [f.path, f.content, true]));
});

test('engine options: selection, sampling and check validation', () => {
  const a = engine.parseArgs(['--sample', '20', '--checks', 'html-valid,css-valid', '--viewports', '320,1440']);
  assert.deepEqual(a.viewports, [320, 1440]);
  const sel = engine.selectComponents(inv, a);
  assert.equal(sel.length, 20);
  assert.equal(new Set(sel.map((c) => c.id)).size, 20);
  assert.deepEqual(engine.selectComponents(inv, a).map((c) => c.id), sel.map((c) => c.id), 'samples are deterministic');
  assert.throws(() => engine.parseArgs(['--checks', 'nope']), /Unknown checks/);
  const one = engine.selectComponents(inv, engine.parseArgs(['--ids', 'soft-bounce-button']));
  const r = engine.staticPhase(one[0], [], null, engine.parseArgs(['--static-only']));
  assert.equal(r['html-valid'].status, 'pass');
  assert.equal(r['clipboard'].status, 'skipped');
  assert.equal(r['fingerprint'].status, 'skipped');
  const rec = engine.toRecord(one[0], r, { git: inv.git, viewports: [390] }, 1, new Date().toISOString());
  assert.equal(rec.certification, 'automated-only');
  assert.equal(rec.componentId, 'soft-bounce-button');
  assert.match(rec.fingerprint.sha256, /^[0-9a-f]{64}$/);
});
