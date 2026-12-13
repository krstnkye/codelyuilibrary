const test = require('node:test');
const assert = require('node:assert/strict');
const Fonts = require('../core/fonts.js');

test('shared catalog contains 250–300 distinct open-source font families', () => {
  assert.ok(Fonts.CATALOG.length >= 250 && Fonts.CATALOG.length <= 300);
  assert.equal(new Set(Fonts.CATALOG.map((font) => font.family)).size, Fonts.CATALOG.length);
  Fonts.CATALOG.forEach((font) => {
    assert.equal(font.openSource, true);
    assert.match(font.sourceUrl, /^https:\/\/fonts\.google\.com\/specimen\//);
    assert.ok(font.category && font.variants.length);
  });
});

test('font search supports family and category without loading font files', () => {
  assert.ok(Fonts.search('inter', '', 10).some((font) => font.family === 'Inter'));
  assert.ok(Fonts.search('', 'Monospace', 10).every((font) => font.category === 'Monospace'));
  assert.match(Fonts.stylesheet('Space Grotesk', ['400', '700']), /Space\+Grotesk/);
});

test('font stacks retain a safe system fallback', () => {
  assert.match(Fonts.stack('Inter'), /system-ui/);
  assert.match(Fonts.stack('Source Code Pro'), /monospace/);
});

test('font customization updates the same CSS used by preview and export', () => {
  const code = { html: '<button class="demo">Hello</button>', css: '.demo{color:red}', js: '' };
  const out = Fonts.apply(code, { family: 'Space Grotesk', weight: '700', style: 'normal' }, '.demo');
  assert.match(out.css, /^\/\* codely-font:start \*\/\n@import/);
  assert.match(out.css, /fonts\.googleapis\.com/);
  assert.match(out.css, /font-family:\s*"Space Grotesk"/);
  assert.match(out.css, /font-weight:\s*700/);
  assert.match(out.css, /font-family:[^;]+!important/);
  assert.equal(code.css, '.demo{color:red}', 'source object remains unchanged');
  assert.equal((Fonts.apply(out, { family: 'Inter', weight: '400', style: 'italic' }, '.demo').css.match(/codely-font:start/g) || []).length, 1);
});
