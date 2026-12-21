'use strict';
/* Regression: export customization (accent/ink correction, commit e411856).
   CodelyCustomize.apply() at default values must return the component's CSS
   unchanged. Before the fix, default accent/ink values fell through to the
   generic branch and appended invalid "accent:#B9F36B" / "ink:#151719"
   declarations to every default preview, copy and export.

   Self-contained: needs only tests/helpers.js and core/{customize,convert,zip}.js,
   so it can travel to Codex 02's frontend branch without the quality tooling.
   The six export paths mirror the app: preview/clipboard use the customized
   code as-is (CX.codeFor), the viewer's style.css download and both ZIPs use
   CodelyConvert.build('html') packed by CodelyZip.create (CX.exportZip). */
const test = require('node:test'), assert = require('node:assert/strict');
const zlib = require('node:zlib');
const { loadRecipes, core } = require('./helpers');
const Customize = core('customize'), Convert = core('convert'), Zip = core('zip');

const recipes = loadRecipes().list;
const defaults = (schema) => { const v = {}; schema.forEach((s) => { v[s.key] = s.value; }); return v; };
const INVALID = /[{;]\s*(accent|ink)\s*:/;
const ruleCount = (css) => (String(css || '').match(/\{/g) || []).length;
/* Exports replace the in-app {{IMG}} placeholder with a public sample URL (by design). */
const norm = (s) => String(s || '').replace(/\{\{IMG\}\}|https:\/\/example\.com\/your-image\.jpg/g, 'IMG').replace(/\s+/g, '');
function customize(r, change) {
  const code = { name: r.n, html: r.h || '', css: r.css || '', js: typeof r.js === 'string' ? r.js : '' };
  const schema = Customize.analyze(code, r.s);
  const vals = defaults(schema);
  if (change) change(vals, schema);
  const out = Customize.apply(code, schema, vals, r.s);
  return { code, schema, out: Object.assign({ name: r.n }, code, out) };
}
/* Minimal reader for CodelyZip output (stored or deflated entries). */
function unzip(bytes) {
  const b = Buffer.from(bytes), files = {};
  let eocd = b.length - 22; while (eocd >= 0 && b.readUInt32LE(eocd) !== 0x06054b50) eocd--;
  assert.ok(eocd >= 0, 'zip has an end-of-central-directory record');
  let p = b.readUInt32LE(eocd + 16);
  for (let i = 0, n = b.readUInt16LE(eocd + 10); i < n; i++) {
    const method = b.readUInt16LE(p + 10), size = b.readUInt32LE(p + 20), nameLen = b.readUInt16LE(p + 28), extra = b.readUInt16LE(p + 30), comment = b.readUInt16LE(p + 32), off = b.readUInt32LE(p + 42);
    const name = b.toString('utf8', p + 46, p + 46 + nameLen);
    const data = off + 30 + b.readUInt16LE(off + 26) + b.readUInt16LE(off + 28);
    const raw = b.subarray(data, data + size);
    files[name] = (method === 8 ? zlib.inflateRawSync(raw) : raw).toString('utf8');
    p += 46 + nameLen + extra + comment;
  }
  return files;
}
function exportZip(code) {
  const out = Convert.build('html', code);
  const files = out.files.map((f) => ({ path: 'component/html/' + f.path, content: f.content }));
  return unzip(Zip.create(files));
}
const accentIds = recipes.filter((r) => customize(r).schema.some((s) => s.key === 'accent' || s.key === 'ink'));

test('affected set: components exposing accent or ink controls are known', () => {
  assert.ok(accentIds.length > 100, 'accent/ink controls are common (' + accentIds.length + ')');
});

test('default clipboard/preview: default values never emit invalid accent:/ink: CSS and leave CSS unchanged (all components)', () => {
  const bad = [];
  for (const r of recipes) {
    const { code, out } = customize(r);
    if (INVALID.test(out.css)) bad.push(r.n + ' (invalid accent/ink declaration)');
    if (out.css !== code.css) bad.push(r.n + ' (default values changed the CSS)');
    if (out.html !== code.html) bad.push(r.n + ' (default values changed the HTML)');
  }
  assert.deepEqual(bad, []);
});

test('standalone CSS download: style.css equals the default component CSS (affected components)', () => {
  const bad = [];
  for (const r of accentIds) {
    const { code, out } = customize(r);
    const css = Convert.build('html', out).files.find((f) => f.path === 'style.css');
    if (!css || INVALID.test(css.content) || norm(css.content).indexOf(norm(code.css)) < 0) bad.push(r.n);
  }
  assert.deepEqual(bad, []);
});

test('baseline ZIP: default export carries unchanged CSS and no invalid declarations (affected components)', () => {
  const bad = [];
  for (const r of accentIds) {
    const { code, out } = customize(r);
    const files = exportZip(out), css = files['component/html/style.css'];
    if (css === undefined || INVALID.test(css) || norm(css).indexOf(norm(code.css)) < 0) bad.push(r.n);
  }
  assert.deepEqual(bad, []);
});

test('customized clipboard, preview/export consistency and customized ZIP (affected components)', () => {
  const bad = [];
  for (const r of accentIds) {
    const { code, out } = customize(r, (v) => { if ('accent' in v) v.accent = '#3D8BFF'; if ('ink' in v) v.ink = '#000000'; });
    const label = r.n;
    if (INVALID.test(out.css)) bad.push(label + ': invalid declaration in customized CSS');
    if (ruleCount(out.css) < ruleCount(code.css)) bad.push(label + ': customization removed CSS rules');
    const all = out.html + out.css + out.js;
    if (/#B9F36B|#a3ff12/i.test(code.html + code.css + code.js) && !/#3D8BFF/i.test(all)) bad.push(label + ': accent not applied');
    const style = Convert.build('html', out).files.find((f) => f.path === 'style.css').content;
    if (norm(style).indexOf(norm(out.css)) < 0) bad.push(label + ': export CSS differs from preview CSS');
    const zipped = exportZip(out)['component/html/style.css'];
    if (zipped !== style) bad.push(label + ': customized ZIP differs from the standalone download');
  }
  assert.deepEqual(bad, []);
});

test('customized accent swaps hex and rgba forms; ink swaps', () => {
  const code = { html: '<a class="x">A</a>', css: '.x{background:#B9F36B;box-shadow:0 0 4px rgba(185,243,107,.4);color:#151719}', js: '' };
  const schema = Customize.analyze(code, '.x');
  const vals = defaults(schema); vals.accent = '#3D8BFF'; vals.ink = '#000000';
  const css = Customize.apply(code, schema, vals, '.x').css;
  assert.match(css, /#3D8BFF/); assert.match(css, /rgba\(61,139,255,\.4\)/); assert.match(css, /#000000/);
  assert.doesNotMatch(css, /accent:|ink:/);
});

test('existing valid customization still works: other controls change CSS and keep every rule', () => {
  let changed = 0; const bad = [];
  for (const r of recipes.slice(0, 400)) {
    const { code, schema } = customize(r);
    const other = schema.find((s) => s.key !== 'accent' && s.key !== 'ink' && s.type === 'color');
    if (!other) continue;
    const { out } = customize(r, (v) => { v[other.key] = '#123456'; });
    if (out.css !== code.css) changed++;
    if (ruleCount(out.css) < ruleCount(code.css) || INVALID.test(out.css)) bad.push(r.n);
  }
  assert.ok(changed > 0, 'at least one other color control changes the CSS');
  assert.deepEqual(bad, []);
});
