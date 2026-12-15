'use strict';
/* F30: unit checks for the central sound system (core/audio.js). No browser: a fake AudioContext records what would play. */
const test = require('node:test');
const assert = require('node:assert');
const Audio = require('../core/audio.js');

function fakeCtor(log, initial) {
  return function FakeCtx() {
    const ctx = this;
    ctx.state = initial || 'running'; ctx.currentTime = 0; ctx.destination = {};
    const param = () => ({ value: 0, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} });
    const node = () => ({ connect() {}, gain: param(), frequency: param(), Q: param(), detune: param(), threshold: param(), knee: param(), ratio: param(), attack: param(), release: param() });
    ctx.createGain = node; ctx.createBiquadFilter = node; ctx.createDynamicsCompressor = node;
    ctx.createOscillator = () => Object.assign(node(), { start() { log.push(ctx.currentTime); }, stop() {} });
    ctx.resume = () => { ctx.state = 'running'; return Promise.resolve(); };
  };
}
function make(opts) {
  const log = [];
  let t = 1000;
  const a = Audio.createAudio(Object.assign({ AudioContext: fakeCtor(log), noAutoWire: true, now: () => t }, opts || {}));
  return { a, log, tick: ms => { t += ms; } };
}

test('muted by default: nothing plays until the person turns sound on', () => {
  const { a, log } = make();
  assert.strictEqual(a.isEnabled(), false);
  assert.strictEqual(a.play('copy').reason, 'muted');
  assert.strictEqual(log.length, 0);
});

test('turning sound on plays a confirmation and then events play', async () => {
  const { a, log, tick } = make();
  await a.setEnabled(true);
  assert.ok(log.length > 0, 'enable plays a preview cue');
  tick(1000);
  assert.strictEqual(a.play('copy').played, true);
  tick(1000);
  assert.strictEqual(a.play('error').played, true);
});

test('mute stops every sound', async () => {
  const { a, tick } = make();
  await a.setEnabled(true); tick(1000);
  await a.setEnabled(false); tick(1000);
  assert.strictEqual(a.play('success').reason, 'muted');
  assert.strictEqual((await a.preview()).reason, 'muted');
});

test('volume is clamped, persisted and 0 means silent', async () => {
  const { a, tick } = make();
  await a.setEnabled(true); tick(1000);
  a.setVolume(250); assert.strictEqual(a.getVolume(), 100);
  a.setVolume(-4); assert.strictEqual(a.getVolume(), 0);
  assert.strictEqual(a.play('save').reason, 'volume-zero');
  assert.ok(Audio.masterGain(100) <= 0.5 && Audio.masterGain(50) < Audio.masterGain(100) && Audio.masterGain(0) === 0);
});

test('preferences persist in the existing localStorage keys', async () => {
  const store = new Map();
  const storage = { getItem: k => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k) };
  const first = make({ storage });
  await first.a.setEnabled(true); first.a.setVolume(70); first.a.setPref('mascot', false);
  assert.strictEqual(store.get('codely-sound'), 'true');
  assert.strictEqual(store.get('codely-sound-volume'), '70');
  const second = make({ storage });
  assert.deepStrictEqual([second.a.isEnabled(), second.a.getVolume(), second.a.getPrefs().mascot], [true, 70, false]);
});

test('category switches gate their sounds; buttons and creative cues are off by default', async () => {
  const { a, tick } = make();
  await a.setEnabled(true); tick(1000);
  assert.strictEqual(a.play('button').reason, 'category-off');
  assert.strictEqual(a.play('motion-play').reason, 'category-off');
  a.setPref('notifications', false); tick(1000);
  assert.strictEqual(a.play('success').reason, 'category-off');
  a.setPref('creative', true); tick(1000);
  assert.strictEqual(a.play('motion-play').played, true);
});

test('event-to-sound mapping for toasts', () => {
  assert.strictEqual(Audio.notifySound('Code copied', ''), 'success');
  assert.strictEqual(Audio.notifySound('Saved to My designs', ''), 'save');
  assert.strictEqual(Audio.notifySound('Version saved', 'success'), 'save');
  assert.strictEqual(Audio.notifySound('Downloaded x.zip', ''), 'download');
  assert.strictEqual(Audio.notifySound('Could not save', 'error'), 'error');
  assert.strictEqual(Audio.notifySound('Motion: Reduce', 'info'), null);
  assert.strictEqual(Audio.notifySound('Careful', 'warn'), null);
  ['signin', 'copy', 'save', 'download', 'success', 'error', 'ai', 'mascot', 'achievement', 'button', 'motion-play', 'motion-stop', 'preview']
    .forEach(n => assert.ok(Audio.SOUNDS[n], n));
  assert.strictEqual(Audio.resolve('flip'), 'button');
  assert.strictEqual(Audio.resolve('nope'), null);
});

test('no repeated or stacked sounds: throttling, overlap and voice limit', async () => {
  const { a, tick } = make();
  await a.setEnabled(true); tick(1000);
  assert.strictEqual(a.play('copy').played, true);
  assert.strictEqual(a.play('success').reason, 'overlap', 'copy toast does not add a second sound');
  tick(50); assert.strictEqual(a.play('copy').reason, 'throttled');
  tick(2000);
  a.setPref('buttons', true);
  const results = [];
  ['ai', 'mascot', 'achievement', 'error', 'save'].forEach(n => { tick(300); results.push(a.play(n).reason); });
  assert.ok(results.includes('busy'), 'at most ' + Audio.MAX_VOICES + ' cues at once: ' + results.join(','));
});

test('works without any audio support and never throws', async () => {
  const a = Audio.createAudio({ AudioContext: null, noAutoWire: true });
  await a.setEnabled(true);
  assert.strictEqual(a.play('copy').reason, 'unsupported');
  assert.strictEqual(a.supported(), false);
  const broken = Audio.createAudio({ AudioContext: function () { throw new Error('blocked'); }, noAutoWire: true });
  await broken.setEnabled(true);
  assert.strictEqual(broken.play('copy').reason, 'unsupported');
});

test('a suspended context is asked to resume, never forced', async () => {
  const log = [];
  const storage = { m: { 'codely-sound': 'true' }, getItem(k) { return k in this.m ? this.m[k] : null; }, setItem(k, v) { this.m[k] = String(v); }, removeItem(k) { delete this.m[k]; } };
  let t = 0;
  const a = Audio.createAudio({ AudioContext: fakeCtor(log, 'suspended'), storage, noAutoWire: true, now: () => t });
  assert.strictEqual(a.play('copy').reason, 'suspended', 'first cue before any gesture is skipped');
  assert.strictEqual(log.length, 0);
  await new Promise(r => setImmediate(r));
  assert.ok(log.length > 0, 'plays once the browser allows the context to run');
});
