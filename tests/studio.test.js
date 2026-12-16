/* Codely Studio: colour engine, gradient engine, background generators, presets, validation and safety. */
'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const C = require(path.join(ROOT, 'core', 'color.js'));
const G = require(path.join(ROOT, 'core', 'gradient.js'));
const B = require(path.join(ROOT, 'core', 'background.js'));
const GP = require(path.join(ROOT, 'content', 'gradient-presets.js'));
const BP = require(path.join(ROOT, 'content', 'background-presets.js'));
const BAD = /NaN|undefined|Infinity|\[object Object\]/;

test('color: every format round-trips to the same hex', function () {
  ['#B9F36B', '#A78BFA', '#151719', '#F5F5F0', '#0EA5E9', '#FF7777'].forEach(function (hex) {
    ['hex', 'rgb', 'hsl', 'hsv', 'oklch', 'oklab'].forEach(function (f) {
      const s = C.format(C.parse(hex), f);
      assert.equal(C.hex(C.parse(s)), hex, f + ' ' + s);
    });
  });
  assert.equal(C.parse('not a colour'), null);
  assert.equal(Math.round(C.contrast('#FFFFFF', '#000000')), 21);
  assert.equal(C.grade(4.6), 'AA');
});
test('color: seeded randomness and harmonies are deterministic', function () {
  assert.deepEqual(C.randomPalette('abc', 4, 'vibrant'), C.randomPalette('abc', 4, 'vibrant'));
  assert.equal(C.harmony('#B9F36B', 'triadic', 3, { seed: 1 }).length, 3);
  const px = new Uint8ClampedArray(4 * 100); for (let i = 0; i < 100; i++) { const red = i < 50; px.set(red ? [230, 30, 30, 255] : [20, 40, 220, 255], i * 4); }
  const pal = C.extractPalette(px, 2, { seed: 'x' }).map(function (p) { return p.color || p; });
  assert.equal(pal.length, 2);
});

test('gradient: normalize clamps hostile input', function () {
  const g = G.normalize({ name: '<script>x</script>', type: 'nope', angle: 99999, stops: [{ c: 'javascript:alert(1)', p: 500 }], anim: { kind: 'rotate', dur: -4 } });
  assert.ok(!/[<>]/.test(g.name));
  assert.equal(g.type, 'linear');
  assert.ok(g.angle <= 720);
  assert.equal(g.stops.length, 2, 'falls back to two valid stops');
  assert.ok(g.anim.dur >= 0.5);
  assert.equal(G.normalize({ type: 'mesh', anim: { kind: 'rotate' } }).anim.kind, 'none', 'animation must suit the type');
});
test('gradient: every type, interpolation and animation builds clean CSS', function () {
  G.TYPES.forEach(function (type) {
    G.INTERP.forEach(function (interp) {
      G.ANIM_FOR[type].forEach(function (kind) {
        const b = G.build({ type: type, interp: interp, noise: 20, anim: { kind: kind }, stops: [{ c: '#B9F36B', p: 0 }, { c: '#A78BFA', a: 0.5, p: 100 }] }, '.t');
        assert.ok(!BAD.test(b.css), type + '/' + interp + '/' + kind + ': ' + b.css);
        if (b.keyframes) assert.match(b.css, /prefers-reduced-motion/, 'reduced motion for ' + kind);
      });
    });
  });
  const ok = G.build({ type: 'linear', interp: 'oklch', stops: [{ c: '#ff0000', p: 0 }, { c: '#0000ff', p: 100 }] });
  assert.ok((ok.css.match(/#/g) || []).length > 4, 'non-sRGB interpolation is baked into extra stops');
});
test('gradient: exports are honest about what is possible', function () {
  const conic = G.exports({ type: 'conic', stops: [{ c: '#000', p: 0 }, { c: '#fff', p: 100 }] });
  assert.equal(conic.svg, null, 'no SVG for conic');
  const anim = G.exports({ type: 'linear', anim: { kind: 'pan' } });
  assert.equal(anim.tailwind, null, 'no Tailwind for animated gradients');
  const lin = G.exports({ type: 'linear' });
  assert.ok(lin.tailwind && /bg-/.test(lin.tailwind));
  assert.match(lin.svg, /^<svg/);
  const blurred = G.exports({ type: 'mesh', mesh: { blur: 30, base: '#111', points: [{ x: 10, y: 10, c: '#f00' }, { x: 90, y: 90, c: '#00f' }] } });
  assert.doesNotMatch(blurred.text, /filter: blur/, 'gradient text never inherits the mesh blur');
  assert.equal(G.exports({ type: 'mesh', mesh: { mode: 'canvas', points: [{ x: 1, y: 1, c: '#f00' }, { x: 2, y: 2, c: '#0f0' }] } }).method, 'canvas');
  assert.equal(G.exports({ type: 'radial', anim: { kind: 'cursor' } }).method, 'css+js');
});
test('gradient: generators are deterministic and keep locked stops', function () {
  Object.keys(G.GEN_KINDS).forEach(function (k) { assert.deepEqual(G.generate(k, { seed: 7 }), G.generate(k, { seed: 7 }), k); });
  Object.keys(G.STYLES).forEach(function (k) { const g = G.style(k, { seed: 3 }); assert.ok(!BAD.test(G.build(g).css), k); });
  const prev = G.normalize({ stops: [{ c: '#123456', p: 0, lock: true }, { c: '#ffffff', p: 100 }] });
  const next = G.generate('random', { seed: 99, prev: prev });
  assert.ok(next.stops.some(function (s) { return s.c === '#123456' && s.lock; }), 'locked stop survives');
});
test('gradient presets: 200+ unique, valid presets', function () {
  assert.ok(GP.presets.length >= 200, 'got ' + GP.presets.length);
  const ids = new Set(GP.presets.map(function (p) { return p.id; }));
  assert.equal(ids.size, GP.presets.length, 'duplicate preset ids');
  GP.presets.forEach(function (p) {
    assert.ok(GP.collections.indexOf(p.cat) !== -1, p.id);
    p.s.forEach(function (c) { assert.ok(C.valid(c), p.id + ' bad colour ' + c); });
    assert.ok(!BAD.test(G.build(G.presetToConfig(p)).css), p.id);
  });
});

test('background: 60+ generators across six categories, each declaring real controls', function () {
  assert.ok(B.GENS.length >= 60, 'got ' + B.GENS.length);
  assert.deepEqual(B.CATS.map(function (c) { return c[0]; }), ['minimal', 'modern', 'tech', 'atmos', 'retro', 'interactive']);
  B.CATS.forEach(function (c) { assert.ok(B.GENS.filter(function (g) { return g.cat === c[0]; }).length >= 5, c[0]); });
  B.GENS.forEach(function (g) {
    g.ctrls.forEach(function (k) { assert.ok(B.CTRL[k], g.id + ' declares unknown control ' + k); assert.ok(k in g.def, g.id + ' has no default for ' + k); });
  });
});
test('background: every generator builds clean CSS and runnable JS', function () {
  B.GENS.forEach(function (g) {
    const b = B.build(B.single(g.id));
    assert.ok(!BAD.test(b.css + b.html), g.id + ': ' + (b.css.match(/.{30}(NaN|undefined).{10}/) || [''])[0]);
    if (b.js) assert.doesNotThrow(function () { new Function(b.js.replace(/\ncodelyBackground\(document[^\n]*\n$/, '\n')); }, g.id + ' runtime JS');
    if (/@keyframes/.test(b.css)) assert.match(b.css, /prefers-reduced-motion/, g.id + ' reduced motion');
  });
});
test('background: no strobing (no animation faster than half a second)', function () {
  B.GENS.forEach(function (g) {
    const o = Object.assign({}, g.def); if ('anim' in o) o.anim = true;
    const css = B.build({ layers: [B.layer(g.id, o)] }).css;
    (css.match(/animation: [^;]+;/g) || []).forEach(function (a) { (a.match(/(\d*\.?\d+)s\b/g) || []).slice(0, 1).forEach(function (d) { assert.ok(parseFloat(d) >= 0.5, g.id + ' animates too fast: ' + a); }); });
  });
});
test('background: validation caps layers, canvases and untrusted images', function () {
  const many = B.normalize({ layers: Array.from({ length: 20 }, function () { return { gen: 'grain' }; }) });
  assert.equal(many.layers.length, B.LIMITS.layers);
  const canv = B.normalize({ layers: ['particles', 'stars-canvas', 'rain', 'network', 'waves-canvas'].filter(function (id) { return B.BY[id]; }).concat(['particles', 'particles', 'particles', 'particles']).map(function (id) { return { gen: id }; }) });
  assert.ok(canv.layers.filter(function (l) { return B.BY[l.gen].method === 'canvas'; }).length <= B.LIMITS.canvas);
  assert.equal(B.normalize({ layers: [{ gen: 'does-not-exist' }] }).layers.length, 0, 'unknown generators are dropped');
  const img = function (src) { return B.normalize({ layers: [{ gen: 'image', o: { src: src } }] }).layers[0].o.src; };
  assert.equal(img('javascript:alert(1)'), '');
  assert.equal(img('https://evil.example/x.png'), '');
  assert.equal(img('data:image/svg+xml;base64,PHN2Zz48L3N2Zz4='), '', 'SVG data URLs are rejected (scripts)');
  assert.ok(img('data:image/png;base64,iVBORw0KGgo='));
  const named = B.normalize({ name: '<img src=x onerror=alert(1)>', layers: [{ gen: 'grain', name: '"><script>' }] });
  assert.ok(!/[<>]/.test(named.name + named.layers[0].name));
  assert.ok(!/<script/i.test(B.build(named).html));
});
test('background: exports page, react and section variants', function () {
  const cfg = B.presetToConfig(BP.presets[0]);
  const e = B.exports(cfg);
  assert.match(e.page, /^<!DOCTYPE html>/);
  assert.match(e.react, /export function \w+Background/);
  assert.match(B.exports(cfg, { mount: 'section' }).css, /position: absolute/);
  assert.ok(JSON.parse(e.json).layers.length === cfg.layers.length);
});
test('background presets: 15 collections, all valid', function () {
  assert.equal(BP.collections.length, 15);
  assert.ok(BP.presets.length >= 45);
  const ids = new Set();
  BP.presets.forEach(function (p) {
    assert.ok(!ids.has(p.id), 'duplicate ' + p.id); ids.add(p.id);
    assert.ok(BP.collections.indexOf(p.col) !== -1, p.id);
    p.l.forEach(function (l) { assert.ok(B.BY[l[0]], p.id + ' unknown generator ' + l[0]); });
    const cfg = B.presetToConfig(p);
    assert.equal(cfg.layers.length, p.l.length, p.id + ' lost layers in validation');
    assert.ok(!BAD.test(B.build(cfg).css), p.id);
  });
  BP.collections.forEach(function (c) { assert.ok(BP.presets.some(function (p) { return p.col === c; }), c + ' is empty'); });
});
test('background: randomizer honours locks and seeds', function () {
  const l = B.layer('dots', B.BY.dots.def);
  const a = B.randomizeLayer(l, 'seed1', { colors: true });
  assert.equal(a.c1, l.o.c1, 'colour lock keeps the colour');
  assert.deepEqual(B.randomizeLayer(l, 'same', {}), B.randomizeLayer(l, 'same', {}));
  const s = B.randomStack('s1');
  assert.ok(s.layers.length >= 1 && !BAD.test(B.build(s).css));
});
test('studio: knowledge core exposes Studio docs, presets and capabilities', function () {
  const { buildKnowledge } = require(path.join(ROOT, 'server', 'knowledge', 'core.js'));
  const k = buildKnowledge(ROOT);
  const studio = k.docs.filter(function (d) { return d.kind === 'studio'; });
  assert.ok(studio.length >= 20, 'got ' + studio.length);
  assert.ok(studio.some(function (d) { return d.id === 'studio:gradient-maker'; }));
  assert.ok(studio.some(function (d) { return /background-presets/.test(d.id); }));
  assert.ok(k.components.every(function (c) { return !/^studio-/.test(c.id); }), 'studio designs are never components');
});
