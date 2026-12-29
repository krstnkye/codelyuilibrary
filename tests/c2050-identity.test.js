/* Brand Kit / Design Genome identity -> Codely 2050 customisation (core/c2050.js applyIdentity). */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const C = require(path.join(root, 'core', 'c2050.js'));
const G = require(path.join(root, 'core', 'design-genome.js'));

const w = {};
['universes.js', 'experiences-flagship.js', 'experiences-concepts-1.js', 'experiences-concepts-2.js'].forEach(function (f) {
  new Function('window', fs.readFileSync(path.join(root, 'codely2050', 'src', f), 'utf8'))(w);
});
const byId = function (id) { return w.C2050_EXPERIENCES.filter(function (e) { return e.id === id; })[0]; };
const echo = byId('echo'), monolith = byId('monolith');
const KIT = {
  name: 'Northwind', mode: 'both',
  colors: { primary: '#B9F36B', secondary: '#A78BFA', accent: '#7DD3FC', background: '#151719', surface: '#22272B', text: '#F5F5F0', muted: '#A3AAB0', lightBackground: '#F5F5F0', lightText: '#151719' },
  fonts: { heading: 'Space Grotesk', body: 'Inter', code: 'JetBrains Mono' },
  motion: { profile: 'energetic', duration: 200 }
};

test('a dark experience takes the kit dark colours, accents, motion, fonts and name', function () {
  const r = C.applyIdentity(echo, C.defaults(echo), KIT);
  assert.strictEqual(r.cfg.c_bg, '#151719'); assert.strictEqual(r.cfg.c_ink, '#F5F5F0');
  assert.strictEqual(r.cfg.c_surface, '#22272B'); assert.strictEqual(r.cfg.c_muted, '#A3AAB0');
  assert.strictEqual(r.cfg.c_accent, '#B9F36B'); assert.strictEqual(r.cfg.c_accent2, '#A78BFA');
  assert.strictEqual(r.cfg.intensity, 75); assert.strictEqual(r.cfg.speed, 1.2);
  assert.strictEqual(r.cfg.fontDisplay, 'Space Grotesk'); assert.strictEqual(r.cfg.fontBody, 'Inter');
  assert.strictEqual(r.cfg.brand, 'Northwind');
  assert.deepStrictEqual(r.kept, []); assert.deepStrictEqual(r.warnings, []);
  const live = C.liveConfig(echo, r.cfg);
  assert.strictEqual(live.colors.bg, '#151719'); assert.strictEqual(live.colors.accent, '#B9F36B');
});

test('a light experience keeps its light concept and reports a low-contrast accent', function () {
  const r = C.applyIdentity(monolith, C.defaults(monolith), KIT);
  assert.strictEqual(r.cfg.c_bg, '#F5F5F0'); assert.strictEqual(r.cfg.c_ink, '#151719');
  assert.ok(r.warnings.some(function (x) { return /Accent measures/.test(x); }));
});

test('a failing text pairing keeps the blueprint background and text', function () {
  const bad = JSON.parse(JSON.stringify(KIT)); bad.colors.text = '#2A2D30';
  const d = C.defaults(echo), r = C.applyIdentity(echo, d, bad);
  assert.strictEqual(r.cfg.c_bg, d.c_bg); assert.strictEqual(r.cfg.c_ink, d.c_ink);
  assert.ok(r.kept.some(function (x) { return /needs 4\.5:1/.test(x); }));
});

test('per-field toggles preserve the other settings and project overrides', function () {
  const d = C.defaults(echo); d.siteName = 'My Label'; d.nav = Object.keys(C.OPTIONS.nav)[0];
  const r = C.applyIdentity(echo, d, KIT, { colors: false, fonts: false });
  assert.strictEqual(r.cfg.c_bg, d.c_bg); assert.strictEqual(r.cfg.fontDisplay, d.fontDisplay);
  assert.strictEqual(r.cfg.intensity, 75);
  assert.strictEqual(r.cfg.siteName, 'My Label'); assert.strictEqual(r.cfg.nav, d.nav);
});

test('a kit cleaned by Design Genome v2 applies the same way, and no kit changes nothing', function () {
  const k2 = G.toBrandKit(G.create(KIT), { layers: true }), r = C.applyIdentity(echo, C.defaults(echo), k2);
  assert.strictEqual(r.cfg.c_accent, '#B9F36B'); assert.strictEqual(r.cfg.c_bg, '#151719');
  assert.strictEqual(r.cfg.intensity, 75); assert.strictEqual(r.cfg.speed, 1.2);
  const d = C.defaults(echo), r0 = C.applyIdentity(echo, d, null);
  assert.deepStrictEqual(r0.cfg, C.sanitize(echo, d)); assert.ok(r0.warnings.length);
});
