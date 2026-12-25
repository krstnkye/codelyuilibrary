/* Codely — Design Genome (experimental, v1)
   One portable design identity built on the shape Codely already uses in three places:
   Brand Kits (core/brand.js), Creator design directions (core/creator.js) and the canonical
   project designSystem (core/project.js). The genome keeps that shape untouched under
   `identity` and adds two optional layers the existing shape cannot express: motion and type scale.
   It is not a second token system: toBrandKit()/toDesignSystem() return the existing shapes and
   toCSS() extends CodelyBrand.toCSS().
   Every audit finding says whether it was measured (WCAG contrast maths) or is a rule of thumb.
   Nothing here is an independent judgement of design quality. Pure functions, no DOM.
   v1.1 (additive, same schema version): bridges to the two Studio shapes that landed with the
   URC-01 candidate, Design Atlas tokens (platform/studio-atlas.js) and Motion Director profiles
   (core/motion.js), so one identity can move between Brand Kits, Creator, Atlas and Director.
   Bridges report what they cannot carry (`lossy`) instead of dropping it silently. */
(function (root, factory) {
  var m;
  if (typeof module === 'object' && module.exports) { m = factory(require('./brand.js')); module.exports = m; }
  else root.CodelyGenome = factory(root.CodelyBrand);
})(typeof self !== 'undefined' ? self : this, function (Brand) {
  'use strict';

  var SCHEMA = 'codely.design-genome', VERSION = 1, MAX_BYTES = 20000;
  var SPACING = ['compact', 'comfortable', 'spacious'], SHADOWS = ['none', 'soft', 'strong', 'glow'], MODES = ['dark', 'light', 'both'];
  var EASINGS = { standard: 'cubic-bezier(.2,0,0,1)', emphasized: 'cubic-bezier(.2,.8,.2,1)', 'ease-out': 'ease-out', linear: 'linear' };
  var REDUCED = ['none', 'fade'];
  /* Copies of Motion Director's ids and curves (core/motion.js). tests/design-genome.test.js fails if they drift. */
  var PROFILES = ['minimal', 'professional', 'editorial', 'energetic', 'cinematic', 'futuristic', 'experimental'];
  var DIRECTOR_EASES = {
    linear: 'linear', ease: 'ease', 'ease-in': 'ease-in', 'ease-out': 'ease-out', 'ease-in-out': 'ease-in-out',
    snappy: 'cubic-bezier(.2,.8,.2,1)', 'out-quart': 'cubic-bezier(.25,1,.5,1)', 'out-expo': 'cubic-bezier(.16,1,.3,1)',
    'out-circ': 'cubic-bezier(0,.55,.45,1)', 'out-back': 'cubic-bezier(.34,1.56,.64,1)', 'in-out-cubic': 'cubic-bezier(.65,0,.35,1)',
    'in-out-sine': 'cubic-bezier(.37,0,.63,1)', 'in-quart': 'cubic-bezier(.5,0,.75,0)'
  };
  var RATIOS = { '1.125': 'Major second', '1.2': 'Minor third', '1.25': 'Major third', '1.333': 'Perfect fourth', '1.5': 'Perfect fifth', '1.618': 'Golden ratio' };
  var MOTION = { duration: 240, easing: 'standard', distance: 16, stagger: 60, reduced: 'none' };
  var TYPE = { base: 16, ratio: 1.25, lineHeight: 1.6 };
  var STEPS = [['small', -1], ['body', 0], ['h4', 1], ['h3', 2], ['h2', 3], ['h1', 4]];
  var NOTE = 'Automated checks only: contrast is measured with WCAG 2 maths, the rest are stated rules of thumb. This is not an independent review of design quality.';

  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function plain(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function num(v, d, min, max, err, path) {
    if (v == null || v === '') return d;
    var n = Number(v);
    if (!isFinite(n)) { err.push(path + ' must be a number.'); return d; }
    return Math.max(min, Math.min(max, n));
  }
  function pick(v, list, d, err, path) {
    if (v == null || v === '') return d;
    if (list.indexOf(v) === -1) { err.push(path + ' must be one of: ' + list.join(', ') + '.'); return d; }
    return v;
  }
  function clean(s, n) { return String(s == null ? '' : s).replace(/[^A-Za-z0-9 ._()&'-]/g, '').trim().slice(0, n); }

  /* Accepts a genome, a Brand Kit, a Creator direction or a project designSystem.
     Unknown keys are dropped; nothing in the input is ever executed. */
  function parse(input) {
    var err = [], src = input, kind;
    if (typeof src === 'string') {
      if (src.length > MAX_BYTES) return { ok: false, errors: ['Genome is larger than ' + MAX_BYTES + ' bytes.'] };
      try { src = JSON.parse(src); } catch (e) { return { ok: false, errors: ['Genome is not valid JSON.'] }; }
    }
    if (!plain(src)) return { ok: false, errors: ['Genome must be an object.'] };
    if (own(src, 'schema')) {
      if (src.schema !== SCHEMA) return { ok: false, errors: ['Unknown schema ' + clean(src.schema, 60) + '.'] };
      if (src.version !== VERSION) return { ok: false, errors: ['Unsupported genome version ' + clean(src.version, 10) + '; this build reads version ' + VERSION + '.'] };
      kind = 'genome';
    } else kind = own(src, 'direction') ? 'design-system' : own(src, 'activeKit') || own(src, 'id') ? 'brand-kit' : 'identity';
    var id = kind === 'genome' ? (plain(src.identity) ? src.identity : {}) : src;
    var colors = {}, fonts = {};
    if (id.colors != null && !plain(id.colors)) err.push('identity.colors must be an object.');
    if (id.fonts != null && !plain(id.fonts)) err.push('identity.fonts must be an object.');
    Object.keys(plain(id.colors) ? id.colors : {}).forEach(function (k) {
      var v = id.colors[k];
      if (!/^[A-Za-z][A-Za-z0-9_-]{0,39}$/.test(k)) err.push('Colour name ' + clean(k, 40) + ' is not allowed.');
      else if (typeof v !== 'string' || !/^#[0-9a-fA-F]{6}$/.test(v)) err.push('identity.colors.' + k + ' must be a 6-digit hex value.');
      else colors[k] = v.toUpperCase();
    });
    Object.keys(plain(id.fonts) ? id.fonts : {}).forEach(function (k) {
      if (!/^(heading|body|code)$/.test(k)) { err.push('Unsupported font role ' + clean(k, 20) + '.'); return; }
      var f = String(id.fonts[k] || '').replace(/[^A-Za-z0-9 -]/g, '').slice(0, 60);
      if (f) fonts[k] = f;
    });
    var m = kind === 'genome' && plain(src.motion) ? src.motion : {}, t = kind === 'genome' && plain(src.type) ? src.type : {};
    var g = {
      schema: SCHEMA, version: VERSION,
      name: clean(src.name || (src.identity && src.identity.name), 80) || 'Untitled genome',
      identity: {
        colors: colors, fonts: fonts,
        radius: Math.round(num(id.radius, 12, 0, 40, err, 'identity.radius')),
        spacing: pick(id.spacing, SPACING, 'comfortable', err, 'identity.spacing'),
        shadow: pick(id.shadow, SHADOWS, 'soft', err, 'identity.shadow'),
        mode: pick(id.mode, MODES, 'dark', err, 'identity.mode')
      },
      motion: {
        duration: Math.round(num(m.duration, MOTION.duration, 0, 1600, err, 'motion.duration')),
        easing: pick(m.easing, Object.keys(EASINGS), MOTION.easing, err, 'motion.easing'),
        distance: Math.round(num(m.distance, MOTION.distance, 0, 80, err, 'motion.distance')),
        stagger: Math.round(num(m.stagger, MOTION.stagger, 0, 300, err, 'motion.stagger')),
        reduced: pick(m.reduced, REDUCED, MOTION.reduced, err, 'motion.reduced')
      },
      type: {
        base: num(t.base, TYPE.base, 12, 24, err, 'type.base'),
        ratio: Math.round(num(t.ratio, TYPE.ratio, 1.067, 1.618, err, 'type.ratio') * 1000) / 1000,
        lineHeight: Math.round(num(t.lineHeight, TYPE.lineHeight, 1.1, 2, err, 'type.lineHeight') * 100) / 100
      },
      source: { kind: kind }
    };
    if (m.profile != null && m.profile !== '') g.motion.profile = pick(m.profile, PROFILES, undefined, err, 'motion.profile');
    if (m.ease != null && m.ease !== '') g.motion.ease = pick(m.ease, Object.keys(DIRECTOR_EASES), undefined, err, 'motion.ease');
    if (g.motion.profile === undefined) delete g.motion.profile;
    if (g.motion.ease === undefined) delete g.motion.ease;
    return err.length ? { ok: false, errors: err, genome: g } : { ok: true, errors: [], genome: g };
  }
  function create(input) {
    var r = parse(input || {});
    if (!r.ok) { var e = new Error(r.errors[0]); e.errors = r.errors; throw e; }
    return r.genome;
  }

  /* Back to the shapes the rest of Codely already stores. */
  function toBrandKit(g) {
    var i = g.identity;
    return { name: g.name, mode: i.mode, colors: JSON.parse(JSON.stringify(i.colors)), fonts: JSON.parse(JSON.stringify(i.fonts)), radius: i.radius, spacing: i.spacing, shadow: i.shadow };
  }
  function toDesignSystem(g) { var k = toBrandKit(g); return { name: k.name, colors: k.colors, fonts: k.fonts, radius: k.radius, spacing: k.spacing, shadow: k.shadow, mode: k.mode }; }

  function typeScale(type) {
    var t = type || TYPE;
    return STEPS.map(function (s) {
      var px = Math.round(t.base * Math.pow(t.ratio, s[1]) * 100) / 100;
      return { name: s[0], px: px, rem: Math.round(px / 16 * 1000) / 1000 };
    });
  }

  function reducedMotion(m) {
    return m.reduced === 'fade' ? { duration: Math.min(m.duration, 200), distance: 0, stagger: 0 } : { duration: 0, distance: 0, stagger: 0 };
  }

  function audit(g) {
    var f = [], i = g.identity;
    ['background', 'text'].forEach(function (k) {
      if (!i.colors[k]) f.push({ id: 'color-default-' + k, level: 'info', basis: 'rule', path: 'identity.colors.' + k, message: 'No ' + k + ' colour set, so Codely\'s default (' + Brand.DEFAULTS[k] + ') is used in checks and exports.' });
    });
    Brand.checks(toBrandKit(g)).forEach(function (c) {
      if (c.pass) return;
      var body = /text/i.test(c.pair) && c.need >= 4.5;
      f.push({ id: 'contrast-' + c.pair.toLowerCase().replace(/[^a-z0-9]+/g, '-'), level: body ? 'error' : 'warning', basis: 'measured', path: 'identity.colors', ratio: c.ratio, need: c.need, message: c.pair + ' measures ' + c.ratio + ':1; WCAG 2 AA needs ' + c.need + ':1.' });
    });
    var m = g.motion;
    if (m.duration > 500) f.push({ id: 'motion-duration', level: 'warning', basis: 'rule', path: 'motion.duration', message: m.duration + 'ms is long for interface transitions; 150–400ms keeps UI feeling responsive.' });
    if (m.distance > 32) f.push({ id: 'motion-distance', level: 'warning', basis: 'rule', path: 'motion.distance', message: 'Moving elements ' + m.distance + 'px can feel heavy; 8–24px is a common range.' });
    if (m.stagger * 6 > 600) f.push({ id: 'motion-stagger', level: 'info', basis: 'rule', path: 'motion.stagger', message: 'A list of 6 items takes ' + (m.stagger * 5 + m.duration) + 'ms to finish entering.' });
    var t = g.type;
    if (t.base < 16) f.push({ id: 'type-base', level: 'warning', basis: 'rule', path: 'type.base', message: 'Body text of ' + t.base + 'px is below the common 16px minimum for long reading.' });
    if (t.lineHeight < 1.4) f.push({ id: 'type-line-height', level: 'warning', basis: 'rule', path: 'type.lineHeight', message: 'Line height ' + t.lineHeight + ' is tight for body copy; 1.4–1.7 reads more easily (WCAG 1.4.12 tests 1.5).' });
    var h1 = typeScale(t)[STEPS.length - 1].px;
    if (h1 > 72) f.push({ id: 'type-h1', level: 'info', basis: 'rule', path: 'type.ratio', message: 'The scale puts h1 at ' + h1 + 'px; clamp it on small screens.' });
    var errors = f.filter(function (x) { return x.level === 'error'; }).length, warnings = f.filter(function (x) { return x.level === 'warning'; }).length;
    return { findings: f, errors: errors, warnings: warnings, note: NOTE };
  }

  /* Colour-wheel suggestions, each with its measured contrast on the genome background.
     The wheel is a convention, not evidence a palette is good. */
  function rgbToHsl(c) {
    var r = c.r / 255, g = c.g / 255, b = c.b / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), h = 0, s = 0, l = (mx + mn) / 2, d = mx - mn;
    if (d) { s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
    return { h: h, s: s, l: l };
  }
  function hslToHex(h, s, l) {
    function f(n) { var k = (n + h / 30) % 12, a = s * Math.min(l, 1 - l), v = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return ('0' + Math.round(v * 255).toString(16)).slice(-2); }
    h = ((h % 360) + 360) % 360;
    return ('#' + f(0) + f(8) + f(4)).toUpperCase();
  }
  var SCHEMES = [['complementary', [180]], ['analogous', [-30, 30]], ['split-complementary', [150, 210]], ['triadic', [120, 240]]];
  function harmony(hex, background) {
    var c = Brand.hexToRgb(hex);
    if (!c || !/^#?[0-9a-fA-F]{6}$/.test(String(hex))) throw new Error('harmony() needs a 6-digit hex colour.');
    var bg = background || Brand.DEFAULTS.background, hsl = rgbToHsl(c);
    return {
      basis: 'colour-wheel convention; contrast measured against ' + bg.toUpperCase(),
      schemes: SCHEMES.map(function (s) {
        return { scheme: s[0], colors: s[1].map(function (deg) {
          var out = hslToHex(hsl.h + deg, hsl.s, hsl.l), r = Math.round(Brand.contrast(out, bg) * 100) / 100;
          return { hex: out, rotate: deg, contrast: r, rating: Brand.rating(r), text: r >= 4.5, accent: r >= 3 };
        }) };
      })
    };
  }

  function merge(a, b) { Object.keys(b || {}).forEach(function (k) { if (plain(b[k]) && plain(a[k])) merge(a[k], b[k]); else a[k] = b[k]; }); return a; }
  /* A variation is a new genome. It reports any contrast check that passed before and fails now,
     so a variant can be offered without silently breaking accessibility. */
  function variant(g, changes, name) {
    var base = JSON.parse(JSON.stringify(g)), next = merge(base, JSON.parse(JSON.stringify(changes || {})));
    next.name = name || g.name + ' variant';
    var r = parse(next);
    if (!r.ok) return { ok: false, errors: r.errors, regressions: [] };
    r.genome.source = { kind: 'variant', of: g.name };
    var before = {}; audit(g).findings.forEach(function (f) { before[f.id] = 1; });
    var regressions = audit(r.genome).findings.filter(function (f) { return f.basis === 'measured' && !before[f.id]; });
    return { ok: !regressions.length, genome: r.genome, regressions: regressions, errors: [] };
  }

  function toCSS(g) {
    var m = g.motion, rm = reducedMotion(m), lines = [':root {'];
    lines.push('  --motion-duration: ' + m.duration + 'ms;', '  --motion-easing: ' + (m.ease ? DIRECTOR_EASES[m.ease] : EASINGS[m.easing]) + ';', '  --motion-distance: ' + m.distance + 'px;', '  --motion-stagger: ' + m.stagger + 'ms;');
    lines.push('  --type-base: ' + g.type.base + 'px;', '  --type-line-height: ' + g.type.lineHeight + ';');
    typeScale(g.type).forEach(function (s) { lines.push('  --type-' + s.name + ': ' + s.rem + 'rem;'); });
    lines.push('}', '@media (prefers-reduced-motion: reduce) {', '  :root {', '    --motion-duration: ' + rm.duration + 'ms;', '    --motion-distance: 0px;', '    --motion-stagger: 0ms;', '  }', '}');
    return Brand.toCSS(toBrandKit(g)) + '\n/* ' + g.name + ' motion and type (Codely Design Genome v' + VERSION + ') */\n' + lines.join('\n') + '\n';
  }
  function serialize(g) { return JSON.stringify({ schema: SCHEMA, version: VERSION, name: g.name, identity: g.identity, motion: g.motion, type: g.type }, null, 2) + '\n'; }

  /* ---------- Bridges to the Studio shapes (v1.1) ---------- */

  /* Design Atlas keeps a flat token object and a numeric spacing unit. */
  var ATLAS_COLORS = ['primary', 'secondary', 'accent', 'background', 'surface', 'text', 'muted'];
  var UNIT_FOR = { compact: 2, comfortable: 4, spacious: 8 };
  function spacingFromUnit(u) { u = Number(u); return !isFinite(u) ? 'comfortable' : u <= 2 ? 'compact' : u <= 4 ? 'comfortable' : 'spacious'; }

  function fromAtlas(tokens, name) {
    if (!plain(tokens)) return { ok: false, errors: ['Atlas tokens must be an object.'], lossy: [] };
    var colors = {}, lossy = [];
    ATLAS_COLORS.forEach(function (k) { if (tokens[k] != null) colors[k] = tokens[k]; });
    var fonts = {};
    if (tokens.fontHeading) fonts.heading = tokens.fontHeading;
    if (tokens.fontBody) fonts.body = tokens.fontBody;
    if (tokens.fontMono) fonts.code = tokens.fontMono;
    var spacing = spacingFromUnit(tokens.spacingUnit);
    if (tokens.spacingUnit != null && UNIT_FOR[spacing] !== Number(tokens.spacingUnit)) lossy.push('spacingUnit ' + clean(tokens.spacingUnit, 6) + 'px is stored as the "' + spacing + '" density (' + UNIT_FOR[spacing] + 'px unit).');
    var r = parse({ name: name || 'Design Atlas tokens', colors: colors, fonts: fonts, radius: tokens.radius, spacing: spacing, mode: 'dark' });
    if (r.genome) r.genome.source = { kind: 'atlas' };
    r.lossy = lossy;
    return r;
  }
  function toAtlas(g) {
    var c = g.identity.colors, f = g.identity.fonts, out = {};
    ATLAS_COLORS.forEach(function (k) { out[k] = c[k] || Brand.DEFAULTS[k]; });
    out.fontHeading = f.heading || 'Space Grotesk';
    out.fontBody = f.body || 'Inter';
    out.fontMono = f.code || 'JetBrains Mono';
    out.radius = g.identity.radius;
    out.spacingUnit = UNIT_FOR[g.identity.spacing];
    return out;
  }

  /* Motion Director keeps a project motion profile. The genome carries the profile id, the exact
     curve and the four timing values; the profile's own reveal/hero/hover/page choices come back
     from the profile. Anything customised beyond that is listed in `lossy`. */
  var EASE_TO_DIRECTOR = { standard: 'out-quart', emphasized: 'snappy', 'ease-out': 'ease-out', linear: 'linear' };
  var EASE_FROM_DIRECTOR = { snappy: 'emphasized', 'ease-out': 'ease-out', linear: 'linear' };
  var DIRECTOR_EXTRAS = ['reveal', 'hero', 'hover', 'page', 'parallax', 'loops', 'intensity', 'repeat'];
  function fromDirector(cfg, base, profileDefaults) {
    if (!plain(cfg)) return { ok: false, errors: ['Director config must be an object.'], lossy: [] };
    var g = base ? JSON.parse(JSON.stringify(base)) : create({ name: cfg.name || 'Motion Director profile' });
    var lossy = [], d = profileDefaults;
    g.motion = {
      duration: cfg.dur, easing: EASE_FROM_DIRECTOR[cfg.ease] || 'standard', distance: cfg.dist, stagger: cfg.stagger,
      reduced: cfg.reduced === 'fade' ? 'fade' : 'none', profile: cfg.profile, ease: cfg.ease
    };
    if (plain(d)) DIRECTOR_EXTRAS.forEach(function (k) { if (cfg[k] != null && d[k] != null && cfg[k] !== d[k]) lossy.push(k + ' "' + clean(cfg[k], 20) + '" differs from the ' + clean(cfg.profile, 20) + ' profile and is not stored in the genome.'); });
    if (plain(cfg.hierarchy) && (cfg.hierarchy.secondary !== 0.8 || cfg.hierarchy.tertiary !== 0.6)) lossy.push('Custom hierarchy timing is not stored in the genome.');
    var r = parse(g);
    if (r.genome) r.genome.source = { kind: 'director' };
    r.lossy = lossy;
    return r;
  }
  function toDirector(g) {
    var m = g.motion;
    return {
      v: 1, kind: 'director', name: g.name, profile: m.profile || 'professional',
      dur: Math.max(150, m.duration), ease: m.ease || EASE_TO_DIRECTOR[m.easing], dist: m.distance, stagger: m.stagger,
      reduced: m.reduced === 'fade' ? 'fade' : 'static'
    };
  }

  /* One identity, every shape Codely stores. */
  function identities(g) { return { brandKit: toBrandKit(g), designSystem: toDesignSystem(g), atlas: toAtlas(g), director: toDirector(g) }; }

  return {
    PROFILES: PROFILES, DIRECTOR_EASES: DIRECTOR_EASES,
    fromAtlas: fromAtlas, toAtlas: toAtlas, fromDirector: fromDirector, toDirector: toDirector, identities: identities,
    SCHEMA: SCHEMA, VERSION: VERSION, EASINGS: EASINGS, RATIOS: RATIOS, NOTE: NOTE,
    parse: parse, create: create, toBrandKit: toBrandKit, toDesignSystem: toDesignSystem,
    typeScale: typeScale, reducedMotion: reducedMotion, audit: audit, harmony: harmony,
    variant: variant, toCSS: toCSS, serialize: serialize
  };
});
