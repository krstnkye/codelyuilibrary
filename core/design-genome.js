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
  if (typeof module === 'object' && module.exports) module.exports = factory(function () { return require('./brand.js'); });
  else root.CodelyGenome = factory(function () { return root.CodelyBrand; });
})(typeof self !== 'undefined' ? self : this, function (brand) {
  'use strict';
  /* CodelyBrand is looked up when needed, so this file can load before core/brand.js
     (core/project.js and core/store.js use the layer cleaners below during validation). */
  var Brand = {
    get DEFAULTS() { return brand().DEFAULTS; },
    checks: function (k) { return brand().checks(k); }, toCSS: function (k) { return brand().toCSS(k); },
    hexToRgb: function (h) { return brand().hexToRgb(h); }, contrast: function (a, b) { return brand().contrast(a, b); }, rating: function (r) { return brand().rating(r); }
  };

  /* v2 (2026-12-21): adds optional surfaces and responsive layers and the inheritance helpers.
     v1 documents are still read and upgraded without changing any value. */
  var SCHEMA = 'codely.design-genome', VERSION = 2, READS = [1, 2], MAX_BYTES = 20000;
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

  /* ---------- Optional layers (v2) ---------- */
  var HEX6 = /^#[0-9a-fA-F]{6}$/;
  /* Hero/section background in the shape Creator already stores in block.customization.background. */
  function cleanSurfaces(v, err) {
    if (!plain(v)) { err.push('surfaces must be an object.'); return null; }
    var out = {};
    Object.keys(v).forEach(function (k) {
      if (k !== 'hero') { err.push('Unsupported surface ' + clean(k, 20) + '; this version stores the hero background only.'); return; }
      var h = v.hero;
      if (!plain(h) || h.type !== 'gradient' || !HEX6.test(h.from) || !HEX6.test(h.to)) { err.push('surfaces.hero must be { type: "gradient", from: "#RRGGBB", to: "#RRGGBB", angle }.'); return; }
      out.hero = { type: 'gradient', from: h.from.toUpperCase(), to: h.to.toUpperCase(), angle: Math.round(num(h.angle, 135, 0, 360, err, 'surfaces.hero.angle')) };
    });
    return Object.keys(out).length ? out : null;
  }
  function cleanResponsive(v, err) {
    if (!plain(v)) { err.push('responsive must be an object.'); return null; }
    var min = Math.round(num(v.minViewport, 360, 280, 768, err, 'responsive.minViewport')), max = Math.round(num(v.maxViewport, 1440, 800, 2560, err, 'responsive.maxViewport'));
    return { fluidType: v.fluidType == null ? true : !!v.fluidType, minViewport: min, maxViewport: Math.max(max, min + 200) };
  }
  /* Non-throwing cleaners for stores that keep layers next to an existing shape (Brand Kits, project
     designSystem). Invalid values are dropped and listed in `dropped`, never guessed. */
  function cleanLayers(v) {
    var out = {}, dropped = [];
    if (!plain(v)) return { layers: out, dropped: dropped };
    var probe = { schema: SCHEMA, version: VERSION };
    ['motion', 'type', 'surfaces', 'responsive'].forEach(function (k) { if (v[k] != null) probe[k] = v[k]; });
    if (Object.keys(probe).length === 2) return { layers: out, dropped: dropped };
    ['motion', 'type', 'surfaces', 'responsive'].forEach(function (k) {
      if (probe[k] == null) return;
      var one = { schema: SCHEMA, version: VERSION }; one[k] = probe[k];
      var r = parse(one);
      if (!r.ok) { dropped.push(k + ': ' + r.errors.join(' ')); return; }
      if (r.genome[k]) out[k] = r.genome[k];
    });
    return { layers: out, dropped: dropped };
  }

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
      if (READS.indexOf(src.version) === -1) return { ok: false, errors: ['Unsupported genome version ' + clean(src.version, 10) + '; this build reads versions ' + READS.join(' and ') + '.'] };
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
    var m = plain(src.motion) ? src.motion : {}, t = plain(src.type) ? src.type : {};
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
    var extra = src;
    if (extra.surfaces != null) { var sf = cleanSurfaces(extra.surfaces, err); if (sf) g.surfaces = sf; }
    if (extra.responsive != null) { var rs = cleanResponsive(extra.responsive, err); if (rs) g.responsive = rs; }
    if (kind === 'genome' && src.version === 1) g.source.upgradedFrom = 1;
    return err.length ? { ok: false, errors: err, genome: g } : { ok: true, errors: [], genome: g };
  }
  function create(input) {
    var r = parse(input || {});
    if (!r.ok) { var e = new Error(r.errors[0]); e.errors = r.errors; throw e; }
    return r.genome;
  }

  /* Back to the shapes the rest of Codely already stores. */
  function copy(v) { return JSON.parse(JSON.stringify(v)); }
  function layersOf(g, out) { ['motion', 'type', 'surfaces', 'responsive'].forEach(function (k) { if (g[k]) out[k] = copy(g[k]); }); return out; }
  function toBrandKit(g, opts) {
    var i = g.identity, k = { name: g.name, mode: i.mode, colors: copy(i.colors), fonts: copy(i.fonts), radius: i.radius, spacing: i.spacing, shadow: i.shadow };
    return opts && opts.layers ? layersOf(g, k) : k;
  }
  /* With { layers: true } the result also carries motion/type/surfaces/responsive plus the legacy
     motionDuration/motionEasing fields that Creator and Studio already read. */
  function toDesignSystem(g, opts) {
    var k = toBrandKit(g), d = { name: k.name, colors: k.colors, fonts: k.fonts, radius: k.radius, spacing: k.spacing, shadow: k.shadow, mode: k.mode };
    if (!opts || !opts.layers) return d;
    layersOf(g, d);
    d.motionDuration = g.motion.duration; d.motionEasing = curve(g.motion);
    return d;
  }
  function curve(m) { return m.ease ? DIRECTOR_EASES[m.ease] : EASINGS[m.easing]; }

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
    lines.push('  --motion-duration: ' + m.duration + 'ms;', '  --motion-easing: ' + curve(m) + ';', '  --motion-distance: ' + m.distance + 'px;', '  --motion-stagger: ' + m.stagger + 'ms;');
    lines.push('  --type-base: ' + g.type.base + 'px;', '  --type-line-height: ' + g.type.lineHeight + ';');
    typeScale(g.type).forEach(function (s) { lines.push('  --type-' + s.name + ': ' + s.rem + 'rem;'); });
    lines.push('}', '@media (prefers-reduced-motion: reduce) {', '  :root {', '    --motion-duration: ' + rm.duration + 'ms;', '    --motion-distance: 0px;', '    --motion-stagger: 0ms;', '  }', '}');
    return Brand.toCSS(toBrandKit(g)) + '\n/* ' + g.name + ' motion and type (Codely Design Genome v' + VERSION + ') */\n' + lines.join('\n') + '\n';
  }
  function serialize(g) { return JSON.stringify(layersOf(g, { schema: SCHEMA, version: VERSION, name: g.name, identity: g.identity }), null, 2) + '\n'; }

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

  /* The design Atlas saves, drafts and reopens: every value Atlas can edit, unchanged. Throws when the tokens are
     missing or a colour is unusable, so a caller can never store or show a different design in their place. */
  var ATLAS_BASE = { primary: '#3B82F6', secondary: '#A78BFA', accent: '#B9F36B', background: '#151719', surface: '#22272B', text: '#F5F5F0', muted: '#9AA4B2', fontHeading: 'Space Grotesk', fontBody: 'Inter', fontMono: 'JetBrains Mono' };
  function cleanAtlas(cfg) {
    var src = plain(cfg) ? cfg : {}, t = src.tokens, m = plain(src.motion) ? src.motion : {}, y = plain(src.type) ? src.type : {};
    if (!plain(t) || !Object.keys(ATLAS_BASE).some(function (k) { return own(t, k); })) throw new Error('This Design Atlas entry has no design tokens in it, so it cannot be opened or saved.');
    function n(v, d, min, max) { v = v == null || v === '' || !isFinite(Number(v)) ? d : Number(v); return Math.max(min, Math.min(max, v)); }
    function one(v, list, d) { return list.indexOf(v) === -1 ? d : v; }
    var tokens = {};
    ATLAS_COLORS.forEach(function (k) {
      var v = t[k] == null ? ATLAS_BASE[k] : t[k];
      if (typeof v !== 'string' || !HEX6.test(v)) throw new Error('The Design Atlas colour "' + k + '" must be a 6-digit hex value like #3B82F6.');
      tokens[k] = v;
    });
    ['fontHeading', 'fontBody', 'fontMono'].forEach(function (k) { tokens[k] = (typeof t[k] === 'string' ? t[k] : '').replace(/[^A-Za-z0-9 -]/g, '').trim().slice(0, 60) || ATLAS_BASE[k]; });
    tokens.radius = n(t.radius, 8, 0, 64); tokens.spacingUnit = n(t.spacingUnit, 4, 1, 16);
    var out = {
      v: 1, kind: 'atlas', name: String(src.name || 'Untitled design system').replace(/[<>]/g, '').slice(0, 60).trim() || 'Untitled design system', tokens: tokens,
      motion: { duration: n(m.duration, 240, 0, 1600), easing: one(m.easing, Object.keys(EASINGS).concat(Object.keys(DIRECTOR_EASES)), 'standard'), distance: n(m.distance, 16, 0, 80), stagger: n(m.stagger, 60, 0, 300), reduced: one(m.reduced, ['none', 'fade', 'static'], 'none') },
      type: { base: n(y.base, 16, 12, 24), ratio: n(y.ratio, 1.25, 1.067, 1.618), lineHeight: n(y.lineHeight, 1.5, 1.1, 2) }
    };
    if (src.packId) { out.packId = clean(src.packId, 60); out.packName = clean(src.packName, 60); }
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

  /* ---------- Inheritance: Brand Kit defaults, project overrides (v2) ----------
     A project designSystem keeps its effective values in the existing shape, so every current reader
     (Creator, compiler, exports) keeps working. `inherits` records which kit it follows, which paths
     the project overrode, and the kit value at the moment of each override (`baseline`), which is what
     makes a later kit change detectable as a conflict. The kit itself is never modified. */
  var LEAF = {
    fonts: ['heading', 'body', 'code'], motion: ['duration', 'easing', 'ease', 'profile', 'distance', 'stagger', 'reduced'],
    type: ['base', 'ratio', 'lineHeight'], responsive: ['fluidType', 'minViewport', 'maxViewport']
  };
  var TOP = ['radius', 'spacing', 'shadow', 'mode'];
  var MAX_OVERRIDES = 120;
  function validPath(p) {
    if (typeof p !== 'string') return false;
    var a = p.split('.');
    if (a.length === 1) return TOP.indexOf(p) !== -1;
    if (a.length !== 2) return false;
    if (a[0] === 'colors') return /^[A-Za-z][A-Za-z0-9_-]{0,39}$/.test(a[1]);
    if (a[0] === 'surfaces') return a[1] === 'hero';
    return !!LEAF[a[0]] && LEAF[a[0]].indexOf(a[1]) !== -1;
  }
  function getPath(o, p) { var a = p.split('.'); return a.length === 1 ? o[p] : (plain(o[a[0]]) ? o[a[0]][a[1]] : undefined); }
  function setPath(o, p, v) {
    var a = p.split('.');
    if (a.length === 1) { if (v === undefined) delete o[p]; else o[p] = v; return; }
    if (v === undefined) { if (plain(o[a[0]])) { delete o[a[0]][a[1]]; if (!Object.keys(o[a[0]]).length && a[0] !== 'colors' && a[0] !== 'fonts') delete o[a[0]]; } return; }
    if (!plain(o[a[0]])) o[a[0]] = {};
    o[a[0]][a[1]] = v;
  }
  function same(a, b) { return JSON.stringify(a === undefined ? null : a) === JSON.stringify(b === undefined ? null : b); }
  function pathsOf(o) {
    var out = [];
    TOP.forEach(function (k) { if (o[k] !== undefined) out.push(k); });
    Object.keys(plain(o.colors) ? o.colors : {}).forEach(function (k) { out.push('colors.' + k); });
    Object.keys(LEAF).forEach(function (sec) { LEAF[sec].forEach(function (k) { if (plain(o[sec]) && o[sec][k] !== undefined) out.push(sec + '.' + k); }); });
    if (plain(o.surfaces) && o.surfaces.hero) out.push('surfaces.hero');
    return out.filter(validPath);
  }
  function union(a, b) { var seen = {}, out = []; a.concat(b).forEach(function (p) { if (!seen[p]) { seen[p] = 1; out.push(p); } }); return out; }
  function legacy(ds) {
    if (plain(ds.motion)) { ds.motionDuration = ds.motion.duration; ds.motionEasing = curve(ds.motion); }
    return ds;
  }
  /* The inheritable view of a Brand Kit: its designSystem fields plus any valid layers it stores. */
  function kitValues(kit) {
    if (!plain(kit)) throw new Error('A Brand Kit object is required.');
    var g = create(kit), d = toDesignSystem(g), l = cleanLayers(kit).layers;
    Object.keys(l).forEach(function (k) { d[k] = l[k]; });
    delete d.name;
    return d;
  }
  function inheritsOf(ds) { return plain(ds && ds.inherits) ? ds.inherits : null; }

  function link(kit, kitId, current) {
    var base = kitValues(kit), cur = plain(current) ? current : {}, ds = copy(base);
    ds.name = cur.name || kit.name || 'Project design system';
    if (cur.direction != null) ds.direction = cur.direction;
    ds.inherits = { kitId: clean(kitId || kit.id || '', 80), kitName: clean(kit.name, 80), overrides: [], baseline: {} };
    return legacy(ds);
  }
  function override(ds, path, value, kit) {
    if (!validPath(path)) throw new Error('Path ' + clean(path, 40) + ' cannot be overridden.');
    var next = copy(ds), inh = inheritsOf(next);
    if (!inh) throw new Error('This design system does not follow a Brand Kit; edit it directly.');
    setPath(next, path, value);
    var probe = parse({ schema: SCHEMA, version: VERSION, identity: { colors: next.colors, fonts: next.fonts, radius: next.radius, spacing: next.spacing, shadow: next.shadow, mode: next.mode }, motion: next.motion, type: next.type, surfaces: next.surfaces, responsive: next.responsive });
    if (!probe.ok) throw new Error(probe.errors[0]);
    if (inh.overrides.indexOf(path) === -1) {
      if (inh.overrides.length >= MAX_OVERRIDES) throw new Error('A project can override at most ' + MAX_OVERRIDES + ' settings.');
      inh.overrides.push(path);
      inh.baseline[path] = kit ? (getPath(kitValues(kit), path) === undefined ? null : copy(getPath(kitValues(kit), path))) : null;
    }
    return legacy(next);
  }
  function reset(ds, path, kit) {
    var next = copy(ds), inh = inheritsOf(next);
    if (!inh) throw new Error('This design system does not follow a Brand Kit.');
    var v = getPath(kitValues(kit), path);
    setPath(next, path, v === undefined ? undefined : copy(v));
    inh.overrides = inh.overrides.filter(function (p) { return p !== path; });
    delete inh.baseline[path];
    return legacy(next);
  }
  /* Bring a project up to date with its kit. Paths the project did not override follow the kit.
     Overridden paths are kept; if the kit changed that path since the override, it is a conflict
     for the user to settle with resolve(). If the kit now equals the project value, the override
     is no longer needed and is removed. */
  function sync(ds, kit) {
    var next = copy(ds), inh = inheritsOf(next), base = kitValues(kit), out = { updated: [], kept: [], conflicts: [], redundant: [] };
    if (!inh) throw new Error('This design system does not follow a Brand Kit.');
    union(pathsOf(base), pathsOf(next)).forEach(function (p) {
      var kv = getPath(base, p), pv = getPath(next, p);
      if (inh.overrides.indexOf(p) !== -1) {
        if (same(kv, pv)) { inh.overrides = inh.overrides.filter(function (x) { return x !== p; }); delete inh.baseline[p]; out.redundant.push(p); }
        else if (!same(kv, inh.baseline[p])) out.conflicts.push({ path: p, project: pv === undefined ? null : pv, brandBefore: inh.baseline[p] === undefined ? null : inh.baseline[p], brandNow: kv === undefined ? null : kv });
        else out.kept.push(p);
      } else if (!same(kv, pv)) { setPath(next, p, kv === undefined ? undefined : copy(kv)); out.updated.push(p); }
    });
    inh.kitName = clean(kit.name, 80);
    out.designSystem = legacy(next);
    return out;
  }
  function resolve(ds, path, choice, kit) {
    if (choice === 'brand') return reset(ds, path, kit);
    if (choice !== 'project') throw new Error('Choose "project" or "brand".');
    var next = copy(ds), inh = inheritsOf(next);
    if (!inh || inh.overrides.indexOf(path) === -1) throw new Error('No override at ' + clean(path, 40) + '.');
    var v = getPath(kitValues(kit), path); inh.baseline[path] = v === undefined ? null : copy(v);
    return next;
  }
  function detach(ds) { var next = copy(ds); delete next.inherits; return next; }
  /* Validation used by core/project.js for the stored `inherits` record. */
  function cleanInherits(v) {
    if (!plain(v)) return null;
    var out = { kitId: clean(v.kitId, 80), kitName: clean(v.kitName, 80), overrides: [], baseline: {} };
    (Array.isArray(v.overrides) ? v.overrides : []).forEach(function (p) { if (validPath(p) && out.overrides.indexOf(p) === -1 && out.overrides.length < MAX_OVERRIDES) out.overrides.push(p); });
    var bl = plain(v.baseline) ? v.baseline : {};
    out.overrides.forEach(function (p) {
      var b = bl[p];
      if (b == null) out.baseline[p] = null;
      else if (typeof b === 'string') out.baseline[p] = b.slice(0, 120);
      else if (typeof b === 'number' && isFinite(b)) out.baseline[p] = b;
      else if (typeof b === 'boolean') out.baseline[p] = b;
      else if (plain(b) && JSON.stringify(b).length < 400) { var r = cleanSurfaces({ hero: b }, []); out.baseline[p] = r ? r.hero : null; }
      else out.baseline[p] = null;
    });
    return out.kitId ? out : null;
  }

  /* One identity, every shape Codely stores. */
  function identities(g) { return { brandKit: toBrandKit(g), designSystem: toDesignSystem(g), atlas: toAtlas(g), director: toDirector(g) }; }

  return {
    PROFILES: PROFILES, DIRECTOR_EASES: DIRECTOR_EASES,
    cleanLayers: cleanLayers, cleanInherits: cleanInherits, validPath: validPath, kitValues: kitValues,
    link: link, override: override, reset: reset, sync: sync, resolve: resolve, detach: detach,
    fromAtlas: fromAtlas, toAtlas: toAtlas, cleanAtlas: cleanAtlas, fromDirector: fromDirector, toDirector: toDirector, identities: identities,
    SCHEMA: SCHEMA, VERSION: VERSION, EASINGS: EASINGS, RATIOS: RATIOS, NOTE: NOTE,
    parse: parse, create: create, toBrandKit: toBrandKit, toDesignSystem: toDesignSystem,
    typeScale: typeScale, reducedMotion: reducedMotion, audit: audit, harmony: harmony,
    variant: variant, toCSS: toCSS, serialize: serialize
  };
});
