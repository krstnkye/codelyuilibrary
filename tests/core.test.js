'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const { performance } = require('node:perf_hooks');
const { loadRecipes, core } = require('./helpers.js');
const Registry = core('registry'), Convert = core('convert'), Store = core('store'), Brand = core('brand'),
  Customize = core('customize'), AI = core('ai'), Zip = core('zip'), Sandbox = core('sandbox'), A11y = core('a11y');
const { list } = loadRecipes();
const reg = Registry.build(list, {});

test('registry: punctuation-wrapped names keep their established component IDs', function () {
  const cases = [
    ['"As Featured In" Strip', 'as-featured-in-strip'],
    ['🔊 Sound On VSL Banner', 'sound-on-vsl-banner'],
    ['— Or Text Divider —', 'or-text-divider']
  ];
  cases.forEach(function (pair) {
    assert.equal(Registry.rid({ n: pair[0] }), pair[1]);
    assert.equal(Registry.build([{ c: 'text', n: pair[0], h: '<p>x</p>', css: '', js: '' }], {}).list[0].id, pair[1]);
  });
});

test('registry: every recipe normalizes with a unique id', function () {
  assert.ok(reg.list.length >= 349, 'expected at least 349 components, got ' + reg.list.length);
  const ids = new Set(reg.list.map(function (r) { return r.id; }));
  assert.equal(ids.size, reg.list.length, 'duplicate ids');
  reg.list.forEach(function (r) {
    assert.ok(r.name && r.group && r.slug, r.id + ' missing fields');
    assert.ok(Array.isArray(r.frameworks) && r.frameworks.indexOf('html') !== -1);
  });
});
test('registry: query filters and sorts', function () {
  const auth = Registry.query(reg, { group: 'auth' });
  assert.ok(auth.length >= 4);
  auth.forEach(function (r) { assert.equal(r.group, 'auth'); });
  const q = Registry.query(reg, { q: 'pricing' });
  assert.ok(q.length > 0 && /pricing/i.test(q[0].name + q[0].description + q[0].tags.join(' ')));
});
test('registry: 2,000-record build and search stay within the performance budget', function () {
  const recipes = Array.from({ length: 2000 }, function (_, i) { return { c: i % 2 ? 'buttons' : 'cards', n: 'Synthetic component ' + i, d: 'Searchable interface pattern ' + i, l: 'Easy', h: '<div>Pattern ' + i + '</div>', css: '.synthetic-' + i + '{display:block}', js: '' }; });
  const buildStart = performance.now(), large = Registry.build(recipes, {}), buildMs = performance.now() - buildStart;
  const searchStart = performance.now();
  for (let i = 0; i < 50; i++) assert.equal(Registry.query(large, { q: 'pattern ' + (i * 31) }).length > 0, true);
  const searchMs = performance.now() - searchStart;
  assert.equal(large.list.length, 2000);
  assert.ok(buildMs < 1500, '2,000-record registry build took ' + Math.round(buildMs) + ' ms');
  assert.ok(searchMs < 750, '50 searches took ' + Math.round(searchMs) + ' ms');
});
test('convert: every component exports to React without class= or inline handlers', function () {
  reg.list.forEach(function (r) {
    const out = Convert.build('react', { name: r.name, html: r.code.html, css: r.code.css, js: r.code.js });
    const jsx = out.files.filter(function (f) { return /\.jsx$/.test(f.path); })[0];
    assert.ok(jsx, r.id + ' has no jsx file');
    assert.ok(!/\sclass="/.test(jsx.content), r.id + ' still uses class=');
    assert.ok(!/\son[a-z]+="/.test(jsx.content), r.id + ' has an inline handler string');
  });
});
test('convert: Next.js adds "use client" only when there is JavaScript', function () {
  const withJs = Convert.build('next', { name: 'A', html: '<button class="a">x</button>', css: '.a{}', js: 'console.log(1)' });
  const noJs = Convert.build('next', { name: 'B', html: '<p class="b">x</p>', css: '.b{}', js: '' });
  assert.match(withJs.files[0].content, /^"use client"/);
  assert.doesNotMatch(noJs.files[0].content, /use client/);
});
test('convert: exports avoid unverified licence claims and disclose Tailwind customization limits', function () {
  const tailwind = Convert.build('tailwind', { name: 'A', html: '<button>A</button>', css: '.a{color:red}', js: '', tailwind: '<button class="text-red-500">A</button>' });
  assert.match(tailwind.limitations.join(' '), /colour substitutions are preserved/i);
  assert.match(tailwind.limitations.join(' '), /spacing.*not converted/i);
  const readme = Convert.readme('A', [tailwind], []);
  assert.doesNotMatch(readme, /free to use|commercial projects/i);
  assert.match(readme, /Licence terms are not included/i);
});
test('convert: every format declares honest direct-file and HTTP requirements', function () {
  const code = { name: 'Runtime sample', html: '<button class="runtime-sample">Ready</button>', css: '.runtime-sample{color:#151719}', js: '', tailwind: '<button class="text-zinc-900">Ready</button>' };
  ['html', 'react', 'tsx', 'next', 'systeme', 'tailwind'].forEach(function (format) {
    const result = Convert.build(format, code);
    assert.equal(Convert.validateRuntime(result).ok, true, format + ': ' + Convert.validateRuntime(result).findings.join(', '));
    assert.equal(typeof result.runtime.directFile, 'boolean'); assert.equal(typeof result.runtime.http, 'boolean');
    assert.ok(result.runtime.environment); assert.ok(result.runtime.launch);
  });
  assert.equal(Convert.build('html', code).runtime.directFile, true);
  ['react', 'tsx', 'next', 'systeme', 'tailwind'].forEach(function (format) { assert.equal(Convert.build(format, code).runtime.directFile, false, format); });
  const readme = Convert.readme('Runtime sample', [Convert.build('html', code), Convert.build('next', code)], []);
  assert.match(readme, /Direct file: supported/); assert.match(readme, /Next\.js[\s\S]*Direct file: not supported/); assert.match(readme, /npm run dev/);
});
test('customize: colour substitutions remain consistent in Tailwind source', function () {
  const code = { html: '<button>A</button>', css: '.a{color:#B9F36B}', js: '', tailwind: '<button class="bg-[#B9F36B]">A</button>' };
  const schema = Customize.analyze(code, '.a');
  const customized = Customize.apply(code, schema, { accent: '#ff3366' }, '.a');
  assert.match(customized.css, /#ff3366/i);
  assert.match(customized.tailwind, /#ff3366/i);
});
test('zip: produces a valid archive header and central directory', function () {
  const bytes = Zip.create([{ path: 'a/readme.md', content: 'hello' }, { path: 'a/b.txt', content: 'ü' }]);
  assert.equal(bytes[0], 0x50); assert.equal(bytes[1], 0x4b); assert.equal(bytes[2], 3); assert.equal(bytes[3], 4);
  const tail = Buffer.from(bytes.slice(bytes.length - 22));
  assert.equal(tail.readUInt32LE(0), 0x06054b50);
  assert.equal(tail.readUInt16LE(10), 2);
});
test('store: projects, versions, collections and kits', function () {
  const s = Store.createStore({ adapter: Store.memoryAdapter() });
  assert.throws(function () { s.createProject('   '); }, /empty/);
  const p = s.createProject('Launch');
  const it = s.addItem(p.id, { name: 'Btn', code: { html: '<b>1</b>', css: '', js: '' } });
  for (let i = 0; i < 40; i++) s.saveVersion(p.id, it.id, { html: '<b>' + i + '</b>', css: '', js: '' }, 'v' + i);
  assert.equal(s.item(p.id, it.id).versions.length, s.LIMITS.versions, 'versions are capped');
  const old = s.item(p.id, it.id).versions[5];
  s.restoreVersion(p.id, it.id, old.id);
  assert.equal(s.item(p.id, it.id).code.html, old.code.html);
  assert.match(s.item(p.id, it.id).versions[0].label, /Restored/);
  const c = s.createCollection('Mine');
  assert.equal(s.addToCollection(c.id, 'x'), true);
  assert.equal(s.addToCollection(c.id, 'x'), false, 'no duplicates');
  assert.throws(function () { s.saveBrandKit({ name: 'K', colors: { primary: 'blue' } }); }, /hex/);
  assert.throws(function () { s.saveBrandKit({ name: 'K', colors: { primary: '#123456' }, logo: 'javascript:alert(1)' }); }, /uploaded image/);
  const k = s.saveBrandKit({ name: 'K', colors: { primary: '#3b82f6' } });
  assert.equal(k.colors.primary, '#3B82F6');
  assert.equal(s.toggleFavorite('a'), true); assert.equal(s.toggleFavorite('a'), false);
});
test('store: import adds without overwriting', function () {
  const a = Store.createStore({ adapter: Store.memoryAdapter() });
  a.createProject('One'); const dump = a.exportWorkspace();
  const b = Store.createStore({ adapter: Store.memoryAdapter() });
  b.createProject('Two'); b.importWorkspace(dump); b.importWorkspace(dump);
  assert.deepEqual(b.projects().map(function (p) { return p.name; }).sort(), ['One', 'Two']);
  assert.throws(function () { b.importWorkspace('{"app":"other"}'); }, /not a Codely/);
});
test('brand: contrast maths and token export', function () {
  assert.equal(Math.round(Brand.contrast('#000000', '#FFFFFF')), 21);
  const kit = { name: 'Acme', colors: { primary: '#3B82F6' }, radius: 8, spacing: 'compact', shadow: 'soft', mode: 'dark', fonts: { body: 'Inter' } };
  assert.match(Brand.toCSS(kit), /--color-primary: #3B82F6/);
  assert.equal(JSON.parse(Brand.toJSON(kit)).name, 'Acme');
  const out = Brand.applyToCode({ html: '', css: '.a{color:#B9F36B;border-radius:10px}', js: '' }, kit);
  assert.match(out.css, /#3B82F6/);
});
test('customize: only relevant controls, applied as a scoped block', function () {
  const code = { html: '<button class="x">Hi</button>', css: '.x{background:#B9F36B;padding:12px;border-radius:10px;transition:transform .2s}', js: '' };
  const schema = Customize.analyze(code, '.x');
  const keys = schema.map(function (c) { return c.key; });
  assert.ok(keys.indexOf('accent') !== -1);
  assert.ok(keys.indexOf('anim-speed') === -1, 'no animation control without keyframes');
  const vals = {}; schema.forEach(function (c) { vals[c.key] = c.value; }); vals.accent = '#FF0000';
  assert.match(Customize.apply(code, schema, vals, '.x').css, /#FF0000/i);
});
test('ai engine: all seven modes return schema-valid results', function () {
  const eng = AI.createEngine({ registry: reg, Registry: Registry, Convert: Convert, Brand: Brand });
  const cases = [['generate', { prompt: 'a glowing blue pricing table' }], ['remix', { componentId: reg.list[0].id }],
    ['repair', { source: '<div><img src=x><button>Hi</div>' }], ['explain', { source: reg.list[3].code.html }],
    ['convert', { source: '<div class="a">Hi</div>', target: 'tsx' }], ['brand', { componentId: reg.list[0].id, kit: { name: 'K', colors: { primary: '#3B82F6' }, radius: 8 } }],
    ['page', { prompt: 'saas landing page' }]];
  cases.forEach(function (c) { const v = AI.validate(eng.run(c[0], c[1])); assert.ok(v.ok, c[0] + ': ' + v.errors.join(', ')); });
  assert.ok(eng.run('generate', { prompt: 'qqzzv wombat' }).warnings.indexOf('needs-input') !== -1, 'vague prompt asks for more');
  assert.equal(AI.validate({ title: 1 }).ok, false);
});
test('AI structured results reject unsafe paths and invalid customization types and values', function () {
  function result() { const r = AI.emptyResult('Safe result'); r.code.html = '<p>Safe</p>'; return r; }
  ['../secret.txt', '/etc/passwd', 'C:\\temp\\x.js', 'https://example.com/x.js', 'src//x.js', './x.js'].forEach(function (path) {
    const r = result(); r.files = [{ path: path, content: 'x' }];
    assert.equal(AI.validate(r).ok, false, path);
  });
  const duplicate = result(); duplicate.files = [{ path: 'src/App.js', content: 'a' }, { path: 'src/app.js', content: 'b' }];
  assert.match(AI.validate(duplicate).errors.join(' '), /duplicated/);
  [['color', 'not-a-color'], ['number', '1e999'], ['length', 'calc(100% - 1px)'], ['unknown', 'x']].forEach(function (pair) {
    const r = result(); r.properties = [{ label: 'Value', selector: '.x', property: 'accent', type: pair[0], value: pair[1] }];
    assert.equal(AI.validate(r).ok, false, pair.join(':'));
  });
  const valid = result(); valid.files = [{ path: 'src/components/Card.jsx', content: 'export default function Card(){}' }]; valid.properties = [{ label: 'Accent', selector: '.x', property: 'accent', type: 'color', value: '#B9F36B' }];
  assert.equal(AI.validate(valid).ok, true, AI.validate(valid).errors.join('; '));
});

test('AI registry provenance must identify approved matching resources', function () {
  const id = reg.list[0].id, key = 'component:' + id;
  const approved = { byId: {}, resourceByKey: {} };
  approved.byId[id] = reg.list[0]; approved.resourceByKey[key] = { key: key, status: 'published' };
  const empty = AI.emptyResult('Empty claim'); empty.source = { basis: 'published-registry', components: [], resources: [] };
  assert.equal(AI.validate(empty, approved).ok, false, 'empty published-registry provenance is rejected');
  const unknown = AI.emptyResult('Unknown claim'); unknown.source = { basis: 'published-registry', components: ['missing-component'], resources: ['component:missing-component'] };
  assert.equal(AI.validate(unknown, approved).ok, false, 'unknown published-registry provenance is rejected');
  const mismatch = AI.emptyResult('Mismatched claim'); mismatch.source = { basis: 'published-registry', components: [id], resources: ['component:missing-component'] };
  assert.equal(AI.validate(mismatch, approved).ok, false, 'mismatched registry metadata is rejected');
  const valid = AI.emptyResult('Approved claim'); valid.source = { basis: 'published-registry', components: [id], resources: [key] };
  assert.equal(AI.validate(valid, approved).ok, true, AI.validate(valid, approved).errors.join('; '));
  const local = AI.emptyResult('Local result'); local.source = { basis: 'deterministic-local', components: [], resources: [] };
  assert.equal(AI.validate(local, approved).ok, true, 'non-registry deterministic provenance remains valid');
});
test('sandbox: preview documents are isolated', function () {
  assert.equal(Sandbox.SANDBOX, 'allow-scripts', 'no allow-same-origin');
  const d = Sandbox.buildDoc({ html: '<p>x</p>', css: '</style><script>alert(1)</script>', js: 'var a="</script><b>";' });
  assert.match(d.doc, /Content-Security-Policy/);
  assert.match(Sandbox.CSP, /connect-src 'none'/);
  assert.equal((d.doc.match(/<\/script>/gi) || []).length, (d.doc.match(/<script>/gi) || []).length, 'script tags cannot be closed early');
  assert.ok(d.doc.indexOf('</style><script>alert(1)') === -1, 'style cannot be closed early');
});
test('a11y: injection script is self-contained', function () {
  const src = A11y.injection();
  assert.ok(src.length > 1000);
  new Function(src);
});

test('tailwind: every hand-written Tailwind version maps to a real component and is safe markup', function () {
  const tw = require('../content/tailwind.js');
  const { list } = loadRecipes();
  const ids = {}; list.forEach(function (r) { ids[Registry.rid(r)] = r; });
  const keys = Object.keys(tw.TW);
  assert.ok(keys.length >= 18, 'expected at least 18 Tailwind versions');
  keys.forEach(function (k) {
    assert.ok(ids[k], 'no component with id ' + k);
    const m = tw.TW[k];
    assert.ok(!/<script|\son[a-z]+=/i.test(m), k + ' has script or inline handler');
    assert.ok(!/\sstyle="/.test(m), k + ' uses inline styles instead of utilities');
    ['div', 'section', 'ul', 'li', 'details', 'summary', 'nav', 'figure', 'aside', 'footer', 'button', 'span', 'a'].forEach(function (t) {
      const open = (m.match(new RegExp('<' + t + '[\\s>]', 'g')) || []).length, close = (m.match(new RegExp('</' + t + '>', 'g')) || []).length;
      assert.strictEqual(open, close, k + ': unbalanced <' + t + '>');
    });
  });
  const n = tw.attach(list);
  assert.strictEqual(n, keys.length);
  const reg = core('registry').build(list, {});
  assert.ok(core('convert').formats(reg.byId['neon-glow-button']).indexOf('tailwind') !== -1);
});
