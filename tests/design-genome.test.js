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
  assert.match(Genome.parse({ schema: Genome.SCHEMA, version: 3 }).errors[0], /version/);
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

// --- v2: Layers, surfaces, responsive, version upgrade, inheritance ---

test('v1 genome is upgraded to v2 and cleanLayers validates each layer independently', () => {
  const v1 = Genome.create({ schema: Genome.SCHEMA, version: 1, identity: lime });
  assert.equal(v1.version, Genome.VERSION);
  assert.ok(v1.source && v1.source.upgradedFrom === 1 || Genome.VERSION <= 1, 'v1 upgrade recorded');
  const good = Genome.cleanLayers({
    motion: { duration: 300, easing: 'standard' },
    type: { base: 16, ratio: 1.25 },
    surfaces: { hero: { type: 'gradient', from: '#FF0000', to: '#00FF00', angle: 90 } },
    responsive: { fluidType: true, minViewport: 400, maxViewport: 1200 }
  });
  assert.deepEqual(good.dropped, []);
  assert.equal(good.layers.motion.duration, 300);
  assert.equal(good.layers.type.base, 16);
  assert.equal(good.layers.surfaces.hero.from, '#FF0000');
  assert.equal(good.layers.responsive.minViewport, 400);
  // bad layer is dropped; good layers survive
  const mixed = Genome.cleanLayers({ motion: { duration: 'bad' }, type: { base: 18, ratio: 1.333 } });
  assert.equal(mixed.dropped.length, 1);
  assert.match(mixed.dropped[0], /motion/);
  assert.equal(mixed.layers.type.base, 18);
  assert.equal(mixed.layers.motion, undefined);
  // empty input
  assert.deepEqual(Genome.cleanLayers({}).layers, {});
  assert.deepEqual(Genome.cleanLayers(null).layers, {});
});

test('surfaces only allows hero gradient and clamps angle', () => {
  const g = Genome.create(Object.assign({}, lime, {
    surfaces: { hero: { type: 'gradient', from: '#aabbcc', to: '#112233', angle: 400 } }
  }));
  assert.deepEqual(g.surfaces.hero, { type: 'gradient', from: '#AABBCC', to: '#112233', angle: 360 });
  const bad = Genome.parse(Object.assign({}, lime, { surfaces: { custom: '#fff' } }));
  assert.ok(bad.errors.some(e => /surface/.test(e)));
});

test('responsive defaults and clamps are applied correctly', () => {
  const g = Genome.create(Object.assign({}, lime, { responsive: { minViewport: 200, maxViewport: 300 } }));
  assert.equal(g.responsive.minViewport, 280);
  assert.ok(g.responsive.maxViewport >= g.responsive.minViewport + 200);
  assert.equal(g.responsive.fluidType, true);
  const g2 = Genome.create(Object.assign({}, lime, { responsive: {} }));
  assert.equal(g2.responsive.minViewport, 360);
  assert.equal(g2.responsive.maxViewport, 1440);
});

test('serialize includes layers and round-trips through parse', () => {
  const full = Genome.create(Object.assign({}, lime, {
    surfaces: { hero: { type: 'gradient', from: '#FF0000', to: '#00FF00', angle: 135 } },
    responsive: { fluidType: false, minViewport: 400, maxViewport: 1600 }
  }));
  const json = Genome.serialize(full);
  const parsed = Genome.parse(json);
  assert.ok(parsed.ok, parsed.errors && parsed.errors.join('; '));
  assert.deepEqual(parsed.genome.surfaces, full.surfaces);
  assert.deepEqual(parsed.genome.responsive, full.responsive);
});

test('toBrandKit and toDesignSystem pass layers through when requested', () => {
  const g = Genome.create(Object.assign({}, lime, {
    motion: { duration: 500, easing: 'ease-out', distance: 20 },
    type: { base: 18, ratio: 1.333, lineHeight: 1.6 },
    surfaces: { hero: { type: 'gradient', from: '#FF0000', to: '#00FF00', angle: 90 } },
    responsive: { fluidType: true, minViewport: 320, maxViewport: 1280 }
  }));
  const kit = Genome.toBrandKit(g, { layers: true });
  assert.equal(kit.motion.duration, 500);
  assert.equal(kit.type.base, 18);
  assert.deepEqual(kit.surfaces.hero.from, '#FF0000');
  assert.equal(kit.responsive.minViewport, 320);
  const ds = Genome.toDesignSystem(g, { layers: true });
  assert.equal(ds.motion.duration, 500);
  assert.equal(ds.motionDuration, 500);
  assert.ok(ds.motionEasing);
  assert.equal(ds.responsive.maxViewport, 1280);
});

test('validPath accepts correct paths and rejects bad ones', () => {
  assert.ok(Genome.validPath('radius'));
  assert.ok(Genome.validPath('spacing'));
  assert.ok(Genome.validPath('colors.primary'));
  assert.ok(Genome.validPath('fonts.heading'));
  assert.ok(Genome.validPath('motion.duration'));
  assert.ok(Genome.validPath('type.base'));
  assert.ok(Genome.validPath('responsive.fluidType'));
  assert.ok(Genome.validPath('surfaces.hero'));
  assert.ok(!Genome.validPath('colors'));
  assert.ok(!Genome.validPath('fonts'));
  assert.ok(!Genome.validPath('motion'));
  assert.ok(!Genome.validPath('a.b.c'));
  assert.ok(!Genome.validPath(''));
  assert.ok(!Genome.validPath(42));
  assert.ok(!Genome.validPath('__proto__'));
});

test('link creates a design system with inherits record and kit never mutated', () => {
  const kit = Object.assign({}, lime, { id: 'kit-1' });
  const kitBefore = JSON.stringify(kit);
  const ds = Genome.link(kit, 'kit-1');
  assert.equal(ds.inherits.kitId, 'kit-1');
  assert.equal(ds.inherits.kitName, lime.name);
  assert.deepEqual(ds.inherits.overrides, []);
  assert.deepEqual(ds.inherits.baseline, {});
  assert.equal(ds.colors.primary, '#B9F36B');
  assert.equal(ds.fonts.heading, 'Space Grotesk');
  assert.equal(JSON.stringify(kit), kitBefore, 'kit must not be mutated');
});

test('override records the path and baseline; reset reverts to kit value', () => {
  const kit = Object.assign({}, lime, { id: 'kit-1' });
  const ds = Genome.link(kit, 'kit-1');
  const ov = Genome.override(ds, 'colors.primary', '#FF0000', kit);
  assert.equal(ov.colors.primary, '#FF0000');
  assert.ok(ov.inherits.overrides.indexOf('colors.primary') !== -1);
  assert.equal(ov.inherits.baseline['colors.primary'], '#B9F36B');
  // ds must not be mutated
  assert.equal(ds.colors.primary, '#B9F36B');
  // second override at same path updates the value, doesn't double the entry
  const ov2 = Genome.override(ov, 'colors.primary', '#00FF00', kit);
  assert.equal(ov2.colors.primary, '#00FF00');
  assert.equal(ov2.inherits.overrides.filter(p => p === 'colors.primary').length, 1);
  // reset
  const rst = Genome.reset(ov2, 'colors.primary', kit);
  assert.equal(rst.colors.primary, '#B9F36B');
  assert.ok(rst.inherits.overrides.indexOf('colors.primary') === -1);
  // invalid path
  assert.throws(() => Genome.override(ds, 'nope', 42, kit), /cannot be overridden/);
  // override without inherits
  assert.throws(() => Genome.override({ colors: {} }, 'radius', 8, kit), /does not follow/);
});

test('override for motion.duration validates through parse', () => {
  const kit = Object.assign({}, lime);
  const ds = Genome.link(kit, 'kit-1');
  const ov = Genome.override(ds, 'motion.duration', 400, kit);
  assert.equal(ov.motion.duration, 400);
  assert.equal(ov.motionDuration, 400);
});

test('sync detects updates, conflicts, kept, and redundant overrides', () => {
  const kit1 = Object.assign({}, lime, { id: 'kit-1', name: 'Lime v1' });
  const ds = Genome.link(kit1, 'kit-1');
  // override primary and radius
  let ov = Genome.override(ds, 'colors.primary', '#FF0000', kit1);
  ov = Genome.override(ov, 'radius', 20, kit1);
  // kit evolves: primary changes, radius stays
  const kit2 = Object.assign({}, lime, { id: 'kit-1', name: 'Lime v2', colors: Object.assign({}, lime.colors, { primary: '#00FF00', accent: '#AABBCC' }) });
  const result = Genome.sync(ov, kit2);
  // primary: project=#FF0000, kit changed from #B9F36B to #00FF00 -> conflict
  assert.ok(result.conflicts.some(c => c.path === 'colors.primary'));
  const conflict = result.conflicts.find(c => c.path === 'colors.primary');
  assert.equal(conflict.project, '#FF0000');
  assert.equal(conflict.brandBefore, '#B9F36B');
  assert.equal(conflict.brandNow, '#00FF00');
  // radius: project=20, kit stayed 14 -> kept
  assert.ok(result.kept.indexOf('radius') !== -1);
  // accent: not overridden, kit changed -> updated
  assert.ok(result.updated.indexOf('colors.accent') !== -1);
  assert.equal(result.designSystem.colors.accent, '#AABBCC');
  // kitName updated
  assert.equal(result.designSystem.inherits.kitName, 'Lime v2');
});

test('sync marks an override as redundant when the project value matches the kit', () => {
  const kit = Object.assign({}, lime, { id: 'kit-1' });
  const ds = Genome.link(kit, 'kit-1');
  // override radius to the same value it already is
  const ov = Genome.override(ds, 'radius', lime.radius, kit);
  const result = Genome.sync(ov, kit);
  assert.ok(result.redundant.indexOf('radius') !== -1);
  assert.ok(result.designSystem.inherits.overrides.indexOf('radius') === -1);
});

test('resolve settles a conflict as project-wins or brand-wins', () => {
  const kit1 = Object.assign({}, lime, { id: 'kit-1' });
  const ds = Genome.link(kit1, 'kit-1');
  const ov = Genome.override(ds, 'colors.primary', '#FF0000', kit1);
  const kit2 = Object.assign({}, lime, { id: 'kit-1', colors: Object.assign({}, lime.colors, { primary: '#00FF00' }) });
  // resolve as project: keep #FF0000 but update baseline
  const rp = Genome.resolve(ov, 'colors.primary', 'project', kit2);
  assert.equal(rp.colors.primary, '#FF0000');
  assert.equal(rp.inherits.baseline['colors.primary'], '#00FF00');
  // resolve as brand: revert to kit value
  const rb = Genome.resolve(ov, 'colors.primary', 'brand', kit2);
  assert.equal(rb.colors.primary, '#00FF00');
  assert.ok(rb.inherits.overrides.indexOf('colors.primary') === -1);
  assert.throws(() => Genome.resolve(ov, 'colors.primary', 'neither', kit2), /Choose/);
});

test('detach removes the inheritance record', () => {
  const kit = Object.assign({}, lime, { id: 'kit-1' });
  const ds = Genome.link(kit, 'kit-1');
  const ov = Genome.override(ds, 'radius', 20, kit);
  const detached = Genome.detach(ov);
  assert.equal(detached.inherits, undefined);
  assert.equal(detached.radius, 20);
  assert.equal(ov.inherits.kitId, 'kit-1', 'original not mutated');
});

// --- Store and Project persistence ---

test('Project.normalize preserves genome layers and inherits, stays backward-compatible', () => {
  const withLayers = {
    name: 'Test', type: 'website',
    designSystem: {
      name: 'Test DS', colors: lime.colors, fonts: lime.fonts, radius: 14,
      spacing: 'comfortable', shadow: 'soft', mode: 'dark',
      motion: { duration: 300, easing: 'standard', distance: 16, stagger: 60, reduced: 'none' },
      type: { base: 16, ratio: 1.25, lineHeight: 1.5 },
      surfaces: { hero: { type: 'gradient', from: '#FF0000', to: '#00FF00', angle: 135 } },
      responsive: { fluidType: true, minViewport: 360, maxViewport: 1440 },
      inherits: { kitId: 'kit-1', kitName: 'Lime', overrides: ['radius'], baseline: { radius: 12 } }
    }
  };
  const p = Project.normalize(withLayers);
  assert.equal(p.designSystem.motion.duration, 300);
  assert.equal(p.designSystem.type.base, 16);
  assert.deepEqual(p.designSystem.surfaces.hero.from, '#FF0000');
  assert.equal(p.designSystem.responsive.fluidType, true);
  assert.equal(p.designSystem.inherits.kitId, 'kit-1');
  assert.deepEqual(p.designSystem.inherits.overrides, ['radius']);
  // Old project without layers still works
  const old = Project.normalize({ name: 'Old', type: 'website', designSystem: { colors: lime.colors, fonts: lime.fonts, radius: 14, spacing: 'comfortable', shadow: 'soft', mode: 'dark' } });
  assert.equal(old.designSystem.motion, undefined);
  assert.equal(old.designSystem.inherits, undefined);
  assert.equal(old.designSystem.radius, 14);
});

test('Project.normalize drops bad layers without throwing', () => {
  const p = Project.normalize({
    name: 'Bad layers', type: 'website',
    designSystem: {
      colors: lime.colors, fonts: lime.fonts, radius: 14,
      spacing: 'comfortable', shadow: 'soft', mode: 'dark',
      motion: { duration: 'invalid' }, type: { base: 18, ratio: 1.333 }
    }
  });
  assert.equal(p.designSystem.motion, undefined);
  assert.equal(p.designSystem.type.base, 18);
});

const Store = require('../core/store.js');

test('Store.validateKit preserves valid layers and rejects bad ones', () => {
  const store = Store.createStore(Store.memoryAdapter());
  const withMotion = Object.assign({}, lime, {
    motion: { duration: 350, easing: 'standard' },
    type: { base: 16, ratio: 1.25 }
  });
  const validated = store.validateKit(withMotion);
  assert.equal(validated.motion.duration, 350);
  assert.equal(validated.type.base, 16);
  assert.equal(validated.colors.primary, '#B9F36B');
  // bad layer throws
  assert.throws(() => store.validateKit(Object.assign({}, lime, { motion: { duration: 'nope' } })), /motion/);
});

test('Creator renders the project hero gradient and respects fluid body type', () => {
  const project = {
    name: 'Portable identity', type: 'website',
    pages: [{ id: 'p1', name: 'Home', slug: '/', blocks: [{ id: 'b1', kind: 'hero', content: { title: 'Hello' } }] }],
    designSystem: Object.assign({}, lime, {
      type: { base: 18, ratio: 1.25, lineHeight: 1.6 },
      surfaces: { hero: { type: 'gradient', from: '#FF0000', to: '#00FF00', angle: 0 } },
      responsive: { fluidType: true, minViewport: 360, maxViewport: 1440 }
    })
  };
  const fluid = Creator.render(project).css;
  assert.match(fluid, /--hero-bg:linear-gradient\(0deg,#FF0000,#00FF00\)/);
  assert.match(fluid, /font:clamp\(/);
  project.designSystem.responsive.fluidType = false;
  assert.match(Creator.render(project).css, /font:18px\/1\.6/);
  project.pages[0].blocks[0].customization = { background: { type: 'gradient', from: '#123456', to: '#ABCDEF', angle: 90 } };
  assert.match(Creator.render(project).css, /--hero-bg:linear-gradient\(90deg,#123456,#ABCDEF\)/);
});

test('Creator.render uses motion/type from designSystem in the exported CSS', () => {
  const withMotion = {
    name: 'Motion project', type: 'website',
    pages: [{ id: 'p1', name: 'Home', slug: '/', blocks: [
      { id: 'b1', kind: 'hero', content: { title: 'Hello', body: 'World' } }
    ] }],
    designSystem: Object.assign({}, lime, {
      motion: { duration: 400, easing: 'standard', distance: 30, stagger: 60, reduced: 'none' },
      motionEasing: 'cubic-bezier(.3,0,.5,1)',
      type: { base: 18, ratio: 1.333, lineHeight: 1.7 }
    })
  };
  const result = Creator.render(withMotion);
  assert.match(result.css, /font:18px\/1\.7/);
  assert.match(result.css, /translateY\(30px\)/);
  assert.match(result.css, /0\.4s cubic-bezier\(\.3,0,\.5,1\)/);
  // Old project without motion/type uses defaults
  const old = {
    name: 'Old project', type: 'website',
    pages: [{ id: 'p1', name: 'Home', slug: '/', blocks: [
      { id: 'b1', kind: 'hero', content: { title: 'Hello', body: 'World' } }
    ] }],
    designSystem: Object.assign({}, lime)
  };
  const oldResult = Creator.render(old);
  assert.match(oldResult.css, /font:16px\/1\.6/);
  assert.match(oldResult.css, /translateY\(22px\)/);
  assert.match(oldResult.css, /0\.54s cubic-bezier\(\.2,\.8,\.2,1\)/);
});

test('Creator.applyDirection preserves motion, type, surfaces, responsive, inherits', () => {
  const proj = Project.normalize({
    name: 'Layered', type: 'website',
    pages: [{ id: 'p1', name: 'Home', slug: '/', blocks: [] }],
    designSystem: Object.assign({}, lime, {
      motion: { duration: 300, easing: 'standard', distance: 16, stagger: 60, reduced: 'none' },
      type: { base: 18, ratio: 1.333, lineHeight: 1.6 },
      surfaces: { hero: { type: 'gradient', from: '#FF0000', to: '#00FF00', angle: 90 } },
      responsive: { fluidType: true, minViewport: 360, maxViewport: 1440 },
      inherits: { kitId: 'kit-1', kitName: 'Lime', overrides: [], baseline: {} }
    })
  });
  const dirId = Object.keys(Creator.directions)[0];
  const { project: next } = Creator.applyDirection(proj, dirId);
  assert.equal(next.designSystem.motion.duration, 300);
  assert.equal(next.designSystem.type.base, 18);
  assert.deepEqual(next.designSystem.surfaces.hero.from, '#FF0000');
  assert.equal(next.designSystem.responsive.fluidType, true);
  assert.equal(next.designSystem.inherits.kitId, 'kit-1');
});
