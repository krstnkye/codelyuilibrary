var { describe, it } = require('node:test');
var assert = require('node:assert/strict');
var M = require('../core/motion');

describe('CodelyMotion engine', function () {

  describe('normalize', function () {
    it('returns a valid config from empty input', function () {
      var c = M.normalize({});
      assert.equal(c.v, 1);
      assert.equal(c.kind, 'motion');
      assert.equal(typeof c.name, 'string');
      assert.ok(M.SCENES[c.scene]);
      assert.ok(M.TRIGGERS.indexOf(c.trigger) !== -1);
      assert.ok(c.tracks.length >= 1);
    });
    it('clamps values into allowed ranges', function () {
      var c = M.normalize({ scene: 'card', trigger: 'load', persp: 50, tracks: [{ dur: 999999, start: -10, stagger: 5000 }] });
      assert.ok(c.persp >= M.LIMITS.persp[0]);
      assert.ok(c.tracks[0].dur <= M.LIMITS.dur[1]);
      assert.equal(c.tracks[0].start, 0);
      assert.ok(c.tracks[0].stagger <= M.LIMITS.stagger[1]);
    });
    it('limits track count to LIMITS.tracks', function () {
      var tracks = [];
      for (var i = 0; i < 20; i++) tracks.push({ target: 'card', gen: 'fade' });
      var c = M.normalize({ scene: 'card', trigger: 'load', tracks: tracks });
      assert.ok(c.tracks.length <= M.LIMITS.tracks);
    });
    it('assigns unique ids to tracks', function () {
      var c = M.normalize({ scene: 'hero', trigger: 'load', tracks: [{ id: 'x' }, { id: 'x' }] });
      var ids = c.tracks.map(function (t) { return t.id; });
      assert.equal(new Set(ids).size, ids.length);
    });
    it('strips HTML from names', function () {
      var c = M.normalize({ name: '<script>alert(1)</script>' });
      assert.ok(c.name.indexOf('<') === -1);
    });
    it('enforces loop trigger needs infinite iterations', function () {
      var c = M.normalize({ scene: 'loader', trigger: 'loop', tracks: [{ target: 'dots', gen: 'float', iter: 1 }] });
      assert.equal(c.tracks[0].iter, 'infinite');
    });
    it('limits pointer trigger to one track', function () {
      var c = M.normalize({ scene: 'card', trigger: 'pointer', tracks: [{ gen: 'pointer-tilt' }, { gen: 'magnetic' }] });
      assert.equal(c.tracks.length, 1);
    });
  });

  describe('presets', function () {
    it('has at least 40 presets', function () {
      assert.ok(M.PRESETS.length >= 40);
    });
    it('every preset normalizes without error', function () {
      M.PRESETS.forEach(function (p) {
        var c = M.presetToConfig(p.id);
        assert.equal(c.v, 1, p.id + ' should normalize');
        assert.ok(c.tracks.length >= 1, p.id + ' needs tracks');
      });
    });
    it('every preset compiles without error', function () {
      M.PRESETS.forEach(function (p) {
        var spec = M.compile(M.presetToConfig(p.id));
        assert.ok(spec.tracks.length >= 1, p.id + ' compiled');
      });
    });
    it('every preset has a reduced-motion strategy', function () {
      M.PRESETS.forEach(function (p) {
        assert.ok(p.reduced === 'fade' || p.reduced === 'static', p.id);
      });
    });
    it('covers all categories', function () {
      var cats = {};
      M.PRESETS.forEach(function (p) { cats[p.cat] = 1; });
      M.CATS.forEach(function (pair) {
        assert.ok(cats[pair[0]], 'missing category: ' + pair[0]);
      });
    });
  });

  describe('compile', function () {
    it('produces a spec with tracks and total', function () {
      var spec = M.compile(M.DEFAULT);
      assert.ok(spec.total > 0);
      assert.ok(spec.tracks.length >= 1);
    });
    it('respects exit flag (reversed frames)', function () {
      var c = M.normalize({ scene: 'card', trigger: 'load', tracks: [{ target: 'card', gen: 'fade', exit: true }] });
      assert.ok(c.tracks[0].exit);
      var kf = c.tracks[0].kf;
      assert.equal(kf[0].o, 0);
      assert.equal(kf[kf.length - 1].o, 1);
    });
    it('clamps fast looping opacity to >= 400ms', function () {
      var c = M.normalize({ scene: 'loader', trigger: 'loop', tracks: [{ target: 'dots', gen: 'breathe', params: { opacity: 0.3 }, dur: 100, iter: 'infinite' }] });
      assert.ok(c.tracks[0].dur >= 400, 'duration was ' + c.tracks[0].dur);
    });
  });

  describe('exports', function () {
    it('CSS export produces keyframes for load trigger', function () {
      var e = M.exportCSS(M.presetToConfig('stagger-cascade'));
      assert.ok(e.supported);
      assert.ok(e.css.indexOf('@keyframes') !== -1);
      assert.ok(e.css.indexOf('prefers-reduced-motion') !== -1);
    });
    it('CSS export marks unsupported triggers', function () {
      var e = M.exportCSS(M.presetToConfig('cursor-tilt'));
      assert.equal(e.supported, false);
      assert.ok(e.note.length > 0);
    });
    it('transitions export works for hover presets', function () {
      var e = M.exportTransitions(M.presetToConfig('hover-lift'));
      assert.ok(e.supported);
      assert.ok(e.css.indexOf('transition:') !== -1);
      assert.ok(e.css.indexOf('prefers-reduced-motion') !== -1);
    });
    it('JS export includes runtime and spec', function () {
      var e = M.exportJS(M.presetToConfig('stagger-hero'));
      assert.ok(e.indexOf('CodelyMotionRuntime') !== -1);
      assert.ok(e.indexOf('"tracks"') !== -1);
    });
    it('page export produces valid HTML', function () {
      var p = M.page(M.presetToConfig('enter-rise'), 'js');
      assert.ok(p.indexOf('<!DOCTYPE html>') === 0);
      assert.ok(p.indexOf('data-m=') !== -1);
    });
    it('full exports bundle includes all formats', function () {
      var e = M.exports(M.presetToConfig('scroll-cards'));
      assert.ok(e.css.css.length > 0);
      assert.ok(e.js.length > 0);
      assert.ok(e.html.length > 0);
      assert.ok(e.config.length > 0);
    });
  });

  describe('audit', function () {
    it('returns at least the reduced-motion and no-flashing items', function () {
      var a = M.audit(M.normalize({}));
      var texts = a.map(function (x) { return x.text; }).join(' ');
      assert.ok(texts.indexOf('Reduced motion') !== -1);
      assert.ok(texts.indexOf('flashing') !== -1 || texts.indexOf('opacity') !== -1);
    });
    it('warns on large movement', function () {
      var c = M.normalize({ scene: 'card', trigger: 'load', tracks: [{ target: 'card', gen: 'slide', params: { dist: 300 } }] });
      var a = M.audit(c);
      assert.ok(a.some(function (x) { return x.level === 'warn'; }));
    });
  });

  describe('director', function () {
    it('normalizeDirector returns valid config from empty input', function () {
      var d = M.normalizeDirector({});
      assert.equal(d.v, 1);
      assert.equal(d.kind, 'director');
      assert.ok(M.PROFILE_BY[d.profile]);
    });
    it('all profiles produce valid director configs', function () {
      M.PROFILES.forEach(function (p) {
        var d = M.profileConfig(p.id);
        assert.equal(d.profile, p.id);
        assert.ok(d.dur > 0);
      });
    });
    it('directorCSS produces CSS with tokens and reduced-motion', function () {
      var css = M.directorCSS({ profile: 'cinematic' });
      assert.ok(css.indexOf('--motion-dur:') !== -1);
      assert.ok(css.indexOf('prefers-reduced-motion') !== -1);
    });
    it('directorJS produces runtime with tokens', function () {
      var js = M.directorJS({ profile: 'minimal' });
      assert.ok(js.indexOf('CodelyMotionSystem') !== -1);
      assert.ok(js.indexOf('"profile"') !== -1);
    });
    it('directorGuide produces markdown with rules', function () {
      var md = M.directorGuide({ profile: 'energetic' });
      assert.ok(md.indexOf('# ') === 0);
      assert.ok(md.indexOf('Tokens') !== -1);
      assert.ok(md.indexOf('Reduced motion') !== -1);
    });
    it('directorTokens returns all expected fields', function () {
      var t = M.directorTokens({ profile: 'professional' });
      assert.ok(t.duration.primary > 0);
      assert.ok(t.duration.hover > 0);
      assert.ok(typeof t.easing === 'string');
      assert.ok(typeof t.reveal === 'string');
    });
    it('heroConfig returns a valid Motion Studio config', function () {
      var c = M.heroConfig({ profile: 'editorial' });
      assert.equal(c.scene, 'hero');
      assert.ok(c.tracks.length >= 4);
    });
    it('creatorSettings returns expected shape', function () {
      var s = M.creatorSettings({ profile: 'futuristic' });
      assert.ok(s.profile === 'futuristic');
      assert.ok(s.duration > 0);
      assert.ok(typeof s.easing === 'string');
    });
  });

  describe('helpers', function () {
    it('easeCSS validates known easings', function () {
      assert.ok(M.easeCSS('snappy'));
      assert.ok(M.easeCSS('cubic-bezier(.2,.8,.2,1)'));
      assert.equal(M.easeCSS('not-an-easing'), null);
    });
    it('slug produces safe strings', function () {
      assert.ok(/^[a-z0-9-]+$/.test(M.slug('Hello World! 123')));
      assert.ok(M.slug('').length > 0);
    });
    it('clone deep-copies', function () {
      var a = { x: [1, 2] }, b = M.clone(a);
      b.x.push(3);
      assert.equal(a.x.length, 2);
    });
    it('sceneHTML produces markup with data-m attributes', function () {
      var html = M.sceneHTML('hero', 'test');
      assert.ok(html.indexOf('data-m=') !== -1);
      assert.ok(html.indexOf('test') !== -1);
    });
    it('SCENE_CSS includes responsive breakpoint', function () {
      assert.ok(M.SCENE_CSS.indexOf('@media') !== -1);
    });
  });
});
