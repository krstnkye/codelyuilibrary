'use strict';
/* Regression: CodelyCustomize.apply() at default values must return the
   component's CSS unchanged. Before the fix, default accent/ink values fell
   through to the generic branch and appended invalid "accent:#B9F36B" /
   "ink:#151719" declarations to every default preview, copy and export. */
const test = require('node:test'), assert = require('node:assert/strict');
const path = require('node:path');
const { loadInventory } = require('../tools/quality/lib/inventory');
const Customize = require('../core/customize.js');
const inv = loadInventory(path.join(__dirname, '..'));

test('regression: default accent/ink values never emit invalid "accent:"/"ink:" CSS (all 2,186 components)', () => {
  const bad = [];
  for (const c of inv.components.filter((x) => x.loaded)) {
    const r = c.recipe, code = { html: r.h, css: r.css, js: r.js };
    const schema = Customize.analyze(code, r.s);
    const vals = {}; schema.forEach((s) => { vals[s.key] = s.value; });
    const out = Customize.apply(code, schema, vals, r.s);
    if (/\{\s*(accent|ink)\s*:/.test(out.css)) bad.push(c.id);
    if (out.css !== (r.css || '')) bad.push(c.id + ' (default values changed the CSS)');
  }
  assert.deepEqual(bad, []);
});

test('customized accent still swaps every accent form', () => {
  const code = { html: '<a class="x">A</a>', css: '.x{background:#B9F36B;box-shadow:0 0 4px rgba(185,243,107,.4);color:#151719}', js: '' };
  const schema = Customize.analyze(code, '.x');
  const vals = {}; schema.forEach((s) => { vals[s.key] = s.value; }); vals.accent = '#3D8BFF'; vals.ink = '#000000';
  const css = Customize.apply(code, schema, vals, '.x').css;
  assert.match(css, /#3D8BFF/); assert.match(css, /rgba\(61,139,255,\.4\)/); assert.match(css, /#000000/);
  assert.doesNotMatch(css, /accent:|ink:/);
});

