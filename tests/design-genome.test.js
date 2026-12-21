'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const Genome = require('../core/design-genome.js');
const Brand = require('../core/brand.js');
const Creator = require('../core/creator.js');
const Project = require('../core/project.js');

const lime = { name: 'Codely', mode: 'dark', colors: { primary: '#b9f36b', secondary: '#A78BFA', background: '#151719', surface: '#1E2124', text: '#F5F5F0', muted: '#A3A8AB' }, fonts: { heading: 'Space Grotesk', body: 'Inter', code: 'JetBrains Mono' }, radius: 14, spacing: 'comfortable', shadow: 'soft' };

test('a Brand Kit becomes a genome without losing or changing its fields', () => {
  const g = Genome.create(lime);
  assert.equal(g.schema, 'codely.design-genome');
  assert.equal(g.identity.colors.primary, '#B9F36B');
  assert.deepEqual(Genome.toBrandKit(g).fonts, lime.fonts);
  assert.equal(Genome.toBrandKit(g).radius, 14);
  assert.deepEqual(g.motion, { duration: 240, easing: 'standard', distance: 16, stagger: 60, reduced: 'none' });
  assert.equal(Brand.toCSS(Genome.toBrandKit(g)), Brand.toCSS(Object.assign({}, lime, { colors: Object.assign({}, lime.colors, { primary: '#B9F36B' }) })));
});

test('every Creator direction converts and round-trips through the canonical project validator', () => {
  Object.keys(Creator.directions).forEach(id => {
    const g = Genome.create(Object.assign({ name: Creator.directions[id].name }, Creator.directions[id]));
    const project = Project.normalize({ name: 'Genome test', type: 'website', designSystem: Genome.toDesignSystem(g) });
    assert.deepEqual(project.designSystem.colors, g.identity.colors, id);
    assert.equal(project.designSystem.radius, g.identity.radius, id);
    assert.equal(project.designSystem.shadow, g.identity.shadow, id);
  });
});

test('serialize and parse are lossless and reject other schemas, versions and oversized input', () => {
  const g = Genome.create(Object.assign({}, lime));
  const again = Genome.create(Genome.serialize(g));
  assert.deepEqual(again.identity, g.identity);
  assert.deepEqual(again.motion, g.motion);
  assert.deepEqual(again.type, g.type);
  assert.equal(Genome.parse({ schema: 'other' }).ok, false);
  assert.match(Genome.parse({ schema: Genome.SCHEMA, version: 2 }).errors[0], /version/);
  assert.equal(Genome.parse('x'.repeat(20001)).ok, false);
  assert.equal(Genome.parse('{nope').ok, false);
});

test('unsafe or invalid values are rejected or dropped, never passed through', () => {
  const r = Genome.parse({ colors: { primary: 'red; background:url(x)', '__proto__': '#000000' }, fonts: { heading: 'Inter</style><script>', weird: 'x' }, radius: 'big', motion: 1 });
  assert.equal(r.ok, false);
  assert.ok(r.errors.some(e => /6-digit hex/.test(e)));
  assert.ok(r.errors.some(e => /font role/.test(e)));
  assert.ok(r.errors.some(e => /radius/.test(e)));
  assert.equal(r.genome.identity.fonts.heading, 'Interstylescript');
  assert.equal(Object.prototype.hasOwnProperty.call(r.genome.identity.colors, '__proto__'), false);
  const clamped = Genome.create({ schema: Genome.SCHEMA, version: 1, identity: { radius: 999 }, motion: { duration: 99999, easing: 'linear' }, type: { base: 4, ratio: 3 } });
  assert.equal(clamped.identity.radius, 40);
  assert.equal(clamped.motion.duration, 1600);
  assert.equal(clamped.type.base, 12);
  assert.equal(clamped.type.ratio, 1.618);
  assert.throws(() => Genome.create({ schema: Genome.SCHEMA, version: 1, motion: { easing: 'spring()' } }), /easing/);
});

test('audit labels measured contrast separately from rules of thumb and never claims quality', () => {
  const good = Genome.audit(Genome.create(lime));
  assert.equal(good.errors, 0);
  assert.match(good.note, /not an independent review/);
  const bad = Genome.audit(Genome.create({ schema: Genome.SCHEMA, version: 1, identity: { colors: { background: '#FFFFFF', text: '#BBBBBB', primary: '#EEEEEE' }, mode: 'dark' }, motion: { duration: 900, distance: 48 }, type: { base: 13, lineHeight: 1.2 } }));
  const body = bad.findings.find(f => f.id === 'contrast-body-text-on-background');
  assert.equal(body.basis, 'measured');
  assert.equal(body.level, 'error');
  assert.ok(body.ratio < 4.5);
  ['motion-duration', 'motion-distance', 'type-base', 'type-line-height'].forEach(id => assert.equal(bad.findings.find(f => f.id === id).basis, 'rule', id));
  assert.ok(bad.findings.every(f => f.basis === 'measured' || f.basis === 'rule'));
});

test('type scale follows the modular ratio from the base size', () => {
  const s = Genome.typeScale({ base: 16, ratio: 1.25 });
  assert.deepEqual(s.map(x => x.name), ['small', 'body', 'h4', 'h3', 'h2', 'h1']);
  assert.equal(s[1].px, 16);
  assert.equal(s[0].px, 12.8);
  assert.equal(s[5].px, 39.06);
});

test('CSS export extends Brand Kit tokens and always ships a reduced-motion override', () => {
  const css = Genome.toCSS(Genome.create(lime));
  assert.ok(css.startsWith(Brand.toCSS(Genome.toBrandKit(Genome.create(lime)))));
  assert.match(css, /--motion-duration: 240ms;/);
  assert.match(css, /--type-h1: 2\.441rem;/);
  assert.match(css, /prefers-reduced-motion: reduce[\s\S]*--motion-duration: 0ms;[\s\S]*--motion-distance: 0px;/);
  const fade = Genome.create({ schema: Genome.SCHEMA, version: 1, identity: {}, motion: { duration: 400, reduced: 'fade' } });
  assert.deepEqual(Genome.reducedMotion(fade.motion), { duration: 200, distance: 0, stagger: 0 });
});

test('harmony suggestions measure their own contrast and use the colour wheel only as a convention', () => {
  const h = Genome.harmony('#B9F36B', '#151719');
  assert.match(h.basis, /convention/);
  const comp = h.schemes.find(s => s.scheme === 'complementary').colors[0];
  assert.match(comp.hex, /^#[0-9A-F]{6}$/);
  assert.equal(comp.contrast, Math.round(Brand.contrast(comp.hex, '#151719') * 100) / 100);
  assert.equal(comp.text, comp.contrast >= 4.5);
  assert.equal(Genome.harmony('#FF0000').schemes.find(s => s.scheme === 'complementary').colors[0].hex, '#00FFFF');
  assert.throws(() => Genome.harmony('red'));
});

test('a variant that breaks a passing contrast check is reported, not silently accepted', () => {
  const g = Genome.create(lime);
  const calm = Genome.variant(g, { motion: { duration: 180 }, identity: { radius: 4 } }, 'Codely calm');
  assert.equal(calm.ok, true);
  assert.equal(calm.genome.identity.radius, 4);
  assert.equal(calm.genome.identity.colors.primary, '#B9F36B');
  assert.equal(g.identity.radius, 14, 'original is not mutated');
  const broken = Genome.variant(g, { identity: { colors: { text: '#2A2D30' } } });
  assert.equal(broken.ok, false);
  assert.ok(broken.regressions.some(f => f.id === 'contrast-body-text-on-background'));
  assert.equal(Genome.variant(g, { identity: { spacing: 'huge' } }).ok, false);
});

// v1.1 bridges to the Studio shapes on the URC-01 candidate
const Motion = require('../core/motion.js');

test('the genome copies of Motion Director profile ids and curves match core/motion.js', () => {
  assert.deepEqual(Genome.PROFILES, Motion.PROFILES.map(p => p.id));
  assert.deepEqual(Genome.DIRECTOR_EASES, Motion.EASINGS);
});

test('every Motion Director profile survives Director -> genome -> Director with no loss', () => {
  Motion.PROFILES.forEach(p => {
    const d = Motion.profileConfig(p.id);
    const r = Genome.fromDirector(d, Genome.create(lime), Motion.PROFILE_BY[p.id]);
    assert.ok(r.ok, p.id + ': ' + r.errors.join(' '));
    assert.deepEqual(r.lossy, [], p.id);
    assert.deepEqual(r.genome.identity, Genome.create(lime).identity, p.id + ' keeps the identity');
    const back = Motion.normalizeDirector(Genome.toDirector(r.genome));
    ['profile', 'dur', 'ease', 'dist', 'stagger', 'reveal', 'hero', 'hover', 'page', 'parallax', 'loops', 'intensity', 'reduced'].forEach(k => assert.deepEqual(back[k], d[k], p.id + '.' + k));
    assert.match(Genome.toCSS(r.genome), new RegExp('--motion-easing: ' + Motion.EASINGS[d.ease].replace(/[().]/g, '\\$&')));
  });
});

test('Director customisations the genome cannot hold are reported, not silently dropped', () => {
  const d = Motion.normalizeDirector({ profile: 'minimal', hover: 'tilt', parallax: 0.5 });
  const r = Genome.fromDirector(d, null, Motion.PROFILE_BY.minimal);
  assert.equal(r.lossy.length, 2);
  assert.match(r.lossy.join(' '), /hover/);
  assert.match(r.lossy.join(' '), /parallax/);
});

test('a genome without Director data still produces a valid Director config', () => {
  const d = Motion.normalizeDirector(Genome.toDirector(Genome.create(lime)));
  assert.equal(d.profile, 'professional');
  assert.equal(d.dur, 240);
  assert.equal(d.reduced, 'static');
  assert.throws(() => Genome.create({ schema: 'codely.design-genome', version: 1, motion: { profile: 'chaos' } }));
});

test('Design Atlas tokens round-trip through the genome and keep Atlas defaults intact', () => {
  const atlas = { primary: '#3B82F6', secondary: '#A78BFA', accent: '#B9F36B', background: '#151719', surface: '#22272B', text: '#F5F5F0', muted: '#9AA4B2', fontHeading: 'Space Grotesk', fontBody: 'Inter', fontMono: 'JetBrains Mono', radius: 8, spacingUnit: 4 };
  const r = Genome.fromAtlas(atlas);
  assert.ok(r.ok);
  assert.deepEqual(r.lossy, []);
  assert.deepEqual(Genome.toAtlas(r.genome), atlas);
  const odd = Genome.fromAtlas(Object.assign({}, atlas, { spacingUnit: 6 }));
  assert.equal(odd.genome.identity.spacing, 'spacious');
  assert.equal(odd.lossy.length, 1);
  assert.equal(Genome.fromAtlas(Object.assign({}, atlas, { primary: 'red' })).ok, false);
});

test('identities() gives every stored shape from one genome, and Atlas output feeds a valid project', () => {
  const g = Genome.create(lime);
  const all = Genome.identities(g);
  assert.deepEqual(Object.keys(all), ['brandKit', 'designSystem', 'atlas', 'director']);
  const viaAtlas = Genome.fromAtlas(all.atlas).genome;
  const project = Project.normalize({ name: 'Atlas to project', type: 'website', designSystem: Genome.toDesignSystem(viaAtlas) });
  assert.equal(project.designSystem.colors.primary, '#B9F36B');
  assert.equal(project.designSystem.fonts.code, 'JetBrains Mono');
});
