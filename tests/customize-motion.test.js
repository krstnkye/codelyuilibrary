'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const Customize = require('../core/customize.js');

function animation(duration, delay) {
  const timing = { duration: duration, delay: delay };
  return {
    effect: {
      getTiming: function () { return Object.assign({}, timing); },
      updateTiming: function (next) { Object.assign(timing, next); }
    },
    playState: 'running',
    pause: function () { this.playState = 'paused'; },
    timing: timing
  };
}

function run(js, animations, reduced) {
  const context = {
    document: {
      readyState: 'complete',
      documentElement: {},
      getAnimations: function () { return animations; },
      addEventListener: function () {}
    },
    matchMedia: function () { return { matches: !!reduced }; },
    requestAnimationFrame: function (fn) { fn(); },
    setTimeout: function (fn) { fn(); },
    MutationObserver: function () { this.observe = function () {}; }
  };
  context.window = context;
  vm.runInNewContext(js, context);
}

const code = {
  html: '<div class="motion"><span>One</span><span>Two</span></div>',
  css: '.motion,.motion span{animation:float var(--duration,1s) ease .2s infinite}@keyframes float{to{transform:translateY(-4px)}}',
  js: '',
  tailwind: ''
};

test('motion controls affect every running animation without a recipe root selector', function () {
  const schema = Customize.analyze(code, '');
  const values = {}; schema.forEach(function (control) { values[control.key] = control.value; });
  values['anim-speed'] = 2;
  values['anim-delay'] = 1.5;
  values['anim-play'] = 'paused';
  const out = Customize.apply(code, schema, values, '');
  const animations = [animation(1000, 200), animation(650, 0)];
  run(out.js, animations, false);
  assert.deepEqual(animations.map(function (item) { return item.timing.duration; }), [2000, 1300]);
  assert.deepEqual(animations.map(function (item) { return item.timing.delay; }), [1700, 1500]);
  assert.deepEqual(animations.map(function (item) { return item.playState; }), ['paused', 'paused']);
});

test('motion customization does not override a component reduced-motion fallback', function () {
  const schema = Customize.analyze(code, '');
  const values = {}; schema.forEach(function (control) { values[control.key] = control.value; });
  values['anim-speed'] = 2;
  values['anim-delay'] = 1.5;
  const out = Customize.apply(code, schema, values, '');
  const item = animation(1, 0);
  run(out.js, [item], true);
  assert.equal(item.timing.duration, 1);
  assert.equal(item.timing.delay, 0);
});

test('reset motion values preserve the original CSS and JavaScript', function () {
  const schema = Customize.analyze(code, '');
  const values = {}; schema.forEach(function (control) { values[control.key] = control.value; });
  assert.deepEqual(Customize.apply(code, schema, values, ''), code);
});

test('a reduced-motion fallback alone does not advertise CSS animation controls', function () {
  const fallbackOnly = {
    html: '<strong id="count">0</strong>',
    css: '#count{font-variant-numeric:tabular-nums}@media (prefers-reduced-motion:reduce){#count{animation-duration:.01ms!important;animation-delay:0ms!important}}',
    js: 'requestAnimationFrame(function(){document.getElementById("count").textContent="1"})'
  };
  const keys = Customize.analyze(fallbackOnly, '#count').map(function (control) { return control.key; });
  assert.equal(keys.includes('anim-speed'), false);
  assert.equal(keys.includes('anim-delay'), false);
  assert.equal(keys.includes('anim-play'), false);
});
