/* Codely 2050 live demos: blueprint records, demo files and the kit contract (no browser needed).
   Browser gates: node tools/c2050-demo-check.js; Studio flow: node tests/e2e-c2050.js */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const C = require(path.join(root, 'core', 'c2050.js'));

function load() {
  const w = {};
  ['universes.js', 'experiences-flagship.js', 'experiences-concepts-1.js', 'experiences-concepts-2.js'].forEach(function (f) {
    new Function('window', fs.readFileSync(path.join(root, 'codely2050', 'src', f), 'utf8'))(w);
  });
  return { universes: w.C2050_UNIVERSES, experiences: w.C2050_EXPERIENCES };
}
const data = load();
const live = data.experiences.filter(function (e) { return e.status !== 'prompt'; });
const demoPath = function (e) { return path.join(root, 'codely2050', e.demo.file); };

test('every experience validates, and every live demo file exists', function () {
  const errors = C.validate(data.universes, data.experiences, { fileExists: function (f) { return fs.existsSync(path.join(root, 'codely2050', f)); } });
  assert.deepStrictEqual(errors, []);
  assert.deepStrictEqual(live.map(function (e) { return e.id; }).sort(), ['chronos', 'echo', 'monolith']);
});

test('live demos are honest: status demo (not validated), gate-based review, notes on any deviation', function () {
  live.forEach(function (e) {
    assert.strictEqual(e.status, 'demo', e.id + ' stays "demo" until independent acceptance');
    assert.strictEqual(e.review.method, 'tools/c2050-demo-check.js');
    const gates = Object.keys(e.review.gates);
    assert.ok(gates.length >= 8, e.id + ' records every gate');
    const passed = gates.filter(function (k) { return e.review.gates[k] === 'pass'; }).length;
    assert.strictEqual(e.review.score, Math.round(passed / gates.length * 100), e.id + ' score is derived from the gates');
    assert.match(e.review.reviewer, /independent acceptance pending/);
    assert.ok(e.demo.notes && e.demo.notes.length > 20, e.id + ' explains how the demo is built');
    if (e.render.indexOf('webaudio') !== -1) assert.ok(e.review.gates.audioControls, e.id + ' has an audio-controls gate');
  });
  assert.strictEqual(C.summary(live[0]).hasDemo, true);
});

test('demo documents follow the kit contract', function () {
  live.forEach(function (e) {
    const html = fs.readFileSync(demoPath(e), 'utf8');
    assert.match(html, /<script data-c2050-kit><\/script>/, e.id + ' has the kit placeholder');
    assert.match(html, /data-c2050-pause/, e.id + ' has a pause control');
    assert.match(html, /data-c2050-name/, e.id + ' exposes the site name to the customiser');
    assert.ok(/<html lang="en">/.test(html) && /<main\b/.test(html) && (html.match(/<h1\b/g) || []).length === 1, e.id + ' has lang, main and one h1');
    assert.doesNotMatch(html, /<script[^>]+src=/i, e.id + ' loads no external scripts');
    assert.doesNotMatch(html, /<(audio|video)\b[^>]*autoplay/i, e.id + ' never autoplays media');
    assert.doesNotMatch(html, /\[(price|client|attribution)[^\]]*placeholder\]/i, e.id + ' has no bracketed placeholder copy');
    assert.doesNotMatch(html, /\$\d|per month|\/mo\b|pricing/i, e.id + ' has no pricing');
    const scripts = html.match(/<script>([\s\S]*?)<\/script>/g) || [];
    scripts.forEach(function (s) { assert.doesNotMatch(s, /=>|\blet\s|\bconst\s|`/, e.id + ' inline script is ES5'); });
    const pageCss = (html.match(/<style>([\s\S]*?)<\/style>/) || [])[1] || '';
    assert.match(pageCss, /c2050-reduced/, e.id + ' styles the reduced-motion state');
  });
});

test('prepareDemo inlines the kit and live config into each demo', function () {
  const kit = fs.readFileSync(path.join(root, 'codely2050', 'kit.js'), 'utf8');
  live.forEach(function (e) {
    const out = C.prepareDemo(fs.readFileSync(demoPath(e), 'utf8'), { kit: kit, config: C.liveConfig(e, { siteName: 'Acme' }) });
    assert.ok(out.indexOf('window.C2050') !== -1 && out.indexOf('"siteName":"Acme"') !== -1, e.id);
    assert.doesNotMatch(out, /<script data-c2050-kit><\/script>/);
    const parts = C.splitDemo(out, '');
    assert.ok(parts.html.length > 500 && parts.css.length > 500 && parts.js.length > 500, e.id + ' splits for the Playground');
  });
});

test('the Echo demo synthesises its sound and starts it only from Play', function () {
  const html = fs.readFileSync(path.join(root, 'codely2050', 'demos', 'echo.html'), 'utf8');
  assert.doesNotMatch(html, /\.(mp3|wav|ogg|m4a|flac)\b/i, 'no audio files');
  assert.match(html, /createOscillator/);
  assert.match(html, /function ensureAudio[\s\S]*new AC\(\)/);
  assert.strictEqual((html.match(/!ensureAudio\(\)/g) || []).length, 1, 'the AudioContext is created from one place: setPlaying(true)');
  assert.match(html, /id="mute"[^>]*aria-pressed/);
  assert.match(html, /id="vol"/);
  assert.match(html, /pagehide/);
});
