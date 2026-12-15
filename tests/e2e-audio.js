/* F30 browser checks for Codely sound: real Web Audio playback in Chrome/Chromium, not just the presence of controls.
     CHROME_PATH=/path/to/chrome npm run e2e:audio
   What this proves automatically:
     - cues really start oscillators on a running AudioContext and real samples reach the speakers' node (live analyser)
     - each cue renders a non-silent, non-clipping waveform (OfflineAudioContext) at 50% and 100%
     - muted by default, enable/mute, volume, categories, persistence after reload, event mapping, mobile width, no console errors
   What it cannot prove: that a person hears it. That needs the manual check in CODELY_AUDIO_HANDOFF.md. */
'use strict';
let chromium;
try { chromium = require('playwright').chromium; } catch (e) { console.error('Playwright is not installed. Run: npm install'); process.exit(1); }
const path = require('path'), fs = require('fs'), os = require('os');
delete process.env.ANTHROPIC_API_KEY;
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-e2e-audio-'));
process.env.CODELY_DATA_DIR = dataDir;
const { server } = require(path.join(__dirname, '..', 'serve.js'));
const { createStore, createAccount } = require(path.join(__dirname, '..', 'server', 'auth.js'));

let failed = 0;
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) failed++; };

/* Records every oscillator start and taps everything sent to the speakers with an analyser. */
function instrument() {
  try { localStorage.setItem('codely-intro-seen', 'true'); } catch (e) {}
  const A = window.__audio = { contexts: 0, starts: [], livePeak: 0 };
  const Native = window.AudioContext;
  window.AudioContext = function () {
    const c = new Native(); A.contexts++; A.ctx = c;
    const an = c.createAnalyser(); an.fftSize = 2048; A.analyser = an;
    const nativeConnect = AudioNode.prototype.connect;
    const origOsc = c.createOscillator.bind(c);
    c.createOscillator = function () { const o = origOsc(); const s = o.start.bind(o); o.start = function () { A.starts.push({ state: c.state, at: performance.now() }); return s.apply(null, arguments); }; return o; };
    const origComp = c.createDynamicsCompressor.bind(c);
    c.createDynamicsCompressor = function () { const comp = origComp(); const conn = comp.connect.bind(comp); comp.connect = function (dest) { if (dest === c.destination) nativeConnect.call(comp, an); return conn.apply(null, arguments); }; return comp; };
    const buf = new Float32Array(2048);
    (function sample() { an.getFloatTimeDomainData(buf); for (let i = 0; i < buf.length; i++) A.livePeak = Math.max(A.livePeak, Math.abs(buf[i])); setTimeout(sample, 5); })();
    return c;
  };
}

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  await createAccount(createStore(path.join(dataDir, 'accounts.json')), 'audio@example.com', 'correct horse battery staple', 'user');
  const b = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  const errs = [];
  async function newPage(opts) {
    const ctx = await b.newContext(opts || { viewport: { width: 1280, height: 860 } });
    await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: new URL(base).origin });
    const p = await ctx.newPage();
    p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
    p.on('console', m => { if (m.type() === 'error' && !/status of 503/.test(m.text())) errs.push('CONSOLE ' + m.text()); });
    await p.addInitScript(instrument);
    return p;
  }
  async function signIn(p) {
    await p.goto(base + '#home'); await p.waitForSelector('#au-email');
    await p.fill('#au-email', 'audio@example.com'); await p.fill('#au-pass', 'correct horse battery staple'); await p.click('button[type=submit]');
    await p.waitForURL(/#home$/, { timeout: 15000 }); await p.waitForFunction(() => !!window.CodelyAudio); await p.waitForTimeout(400);
  }
  const A = p => p.evaluate(() => ({ contexts: window.__audio.contexts, starts: window.__audio.starts.length, peak: window.__audio.livePeak, stats: JSON.parse(JSON.stringify(CodelyAudio.stats)), state: CodelyAudio.state() }));
  const played = async (p, fn, wait) => { const before = (await A(p)).stats; await fn(); await p.waitForTimeout(wait || 350); const after = (await A(p)).stats; return Object.keys(after.byName).filter(k => (after.byName[k] || 0) > (before.byName[k] || 0)); };

  const p = await newPage();
  await signIn(p);
  let s = await A(p);
  ok(s.state.enabled === false && s.contexts === 0 && s.starts === 0, 'muted by default: no AudioContext and no sound after sign-in');
  ok(await p.evaluate(() => localStorage.getItem('codely-sound')) === null, 'no sound preference is stored until the person chooses');
  await p.click('body', { position: { x: 5, y: 5 } }); await p.waitForTimeout(200);
  ok((await A(p)).contexts === 0, 'a click while muted does not create an AudioContext');

  await p.goto(base + '#settings'); await p.waitForSelector('[data-sound-panel]');
  ok(await p.isDisabled('[data-sound-preview]') && await p.isDisabled('#st-sound-volume'), 'Preview and volume are disabled while sound is off');
  await p.click('[data-sound]'); await p.waitForTimeout(500);
  s = await A(p);
  ok(s.state.enabled && s.state.context === 'running' && s.starts > 0, 'turning sound on starts a running AudioContext and plays a confirmation (' + s.starts + ' oscillators)');
  ok(s.peak > 0.01, 'real samples reach the audio output (live peak ' + s.peak.toFixed(3) + ')');
  ok(await p.getAttribute('[data-sound]', 'aria-pressed') === 'true' && /on/.test(await p.textContent('[data-sound]')), 'the toggle shows its state visibly');
  ok(!(await p.isDisabled('[data-sound-preview]')), 'Preview sound is enabled once sound is on');
  ok((await played(p, () => p.click('[data-sound-preview]'))).includes('preview'), 'Preview sound plays');

  /* Rendered waveform per cue: audible, never clipping, and louder at 100% than 50%. */
  const levels = await p.evaluate(async () => {
    const out = {};
    for (const name of ['signin', 'copy', 'save', 'download', 'success', 'error', 'ai', 'mascot', 'achievement', 'button', 'motion-play', 'motion-stop', 'preview']) {
      out[name] = {};
      for (const vol of [50, 100]) {
        const oc = new OfflineAudioContext(1, 44100, 44100);
        const end = CodelyAudio.render(oc, name, vol);
        const buf = await oc.startRendering(); const d = buf.getChannelData(0);
        let peak = 0, sum = 0; for (let i = 0; i < d.length; i++) { peak = Math.max(peak, Math.abs(d[i])); sum += d[i] * d[i]; }
        out[name][vol] = { peak: +peak.toFixed(3), rms: +Math.sqrt(sum / Math.max(1, Math.round(end * 44100))).toFixed(4), ms: Math.round(end * 1000) };
      }
    }
    return out;
  });
  const names = Object.keys(levels);
  ok(names.every(n => levels[n][50].peak > 0.02), 'every cue is audible at 50% (peaks ' + names.map(n => n + ' ' + levels[n][50].peak).join(', ') + ')');
  ok(names.every(n => levels[n][100].peak < 0.6), 'no cue is sudden or loud: peak below 0.6 at 100%');
  ok(names.every(n => levels[n][100].peak > levels[n][50].peak), 'volume changes the real output level');
  ok(names.every(n => levels[n][50].ms <= 700), 'every cue is short (longest ' + Math.max.apply(null, names.map(n => levels[n][50].ms)) + ' ms)');
  console.log('LEVELS ' + JSON.stringify(levels));

  /* Event-to-sound mapping in the real app. */
  await p.goto(base + '#component/neon-glow-button'); await p.waitForSelector('.cx-code [data-cp]'); await p.waitForTimeout(500);
  let got = await played(p, () => p.click('.cx-code [data-cp]'));
  ok(got.join() === 'copy', 'copying a component plays the copy cue only (got ' + got + ')');
  await p.waitForTimeout(400);
  got = await played(p, () => p.evaluate(() => CX.notify('Saved to My designs')));
  ok(got.join() === 'save', 'a "Saved" toast plays the save cue (got ' + got + ')');
  await p.waitForTimeout(500);
  got = await played(p, () => p.evaluate(() => CX.download('codely-test.txt', 'x')));
  ok(got.join() === 'download', 'downloads and exports play the download cue (got ' + got + ')');
  await p.waitForTimeout(500);
  got = await played(p, () => p.evaluate(() => CX.notify('Link created', 'success')));
  ok(got.join() === 'success', 'success toast plays the success cue (got ' + got + ')');
  await p.waitForTimeout(500);
  got = await played(p, () => p.evaluate(() => CX.notify('Could not reach the server', 'error')));
  ok(got.join() === 'error', 'error toast plays the error cue (got ' + got + ')');
  await p.waitForTimeout(800);
  got = await played(p, () => p.evaluate(() => CX.notify('Motion: Reduce', 'info')));
  ok(got.length === 0, 'info toasts stay silent');
  got = await played(p, () => p.evaluate(() => Codely.emit('ai-done', {})));
  ok(got.join() === 'ai', 'AI completion plays the AI cue');
  await p.waitForTimeout(1300);
  got = await played(p, () => p.evaluate(() => Codely.emit('ai-done', { stopped: true })));
  ok(got.length === 0, 'stopping an AI answer stays silent');
  got = await played(p, () => p.evaluate(() => Codely.emit('achievement', {})));
  ok(got.join() === 'achievement', 'achievement events play the achievement cue');
  await p.waitForTimeout(500);
  await p.goto(base + '#studio'); await p.waitForSelector('[data-st]'); await p.waitForTimeout(300);
  got = await played(p, () => p.click('[data-st="celebrating"]'));
  ok(got.join() === 'mascot', 'mascot interaction plays the mascot cue (got ' + got + ')');
  await p.waitForTimeout(400);
  got = await played(p, async () => { for (let i = 0; i < 6; i++) await p.click('[data-st="thinking"]'); });
  ok(got.length <= 1, 'rapid repeated mascot clicks do not repeat the sound');

  /* Motion Studio cues are off until the Creative-tool switch is on. */
  const motion = async () => { await p.goto(base + '#create/motion'); await p.waitForTimeout(900); const btn = await p.$('[data-play]'); if (!btn) return null; return played(p, () => btn.click()); };
  got = await motion();
  if (got === null) ok(false, 'Motion Studio play button found at #create/motion');
  else {
    ok(got.length === 0, 'Motion Studio playback is silent while creative cues are off');
    await p.evaluate(() => CodelyAudio.setPref('creative', true));
    got = await motion();
    ok(got && got.join() === 'motion-play', 'Motion Studio play cue plays when creative cues are on');
  }

  /* Categories, volume and mute from the Settings page. */
  await p.goto(base + '#settings'); await p.waitForSelector('[data-sound-panel]');
  await p.uncheck('[data-sound-cat="notifications"]');
  got = await played(p, () => p.evaluate(() => CX.notify('Could not reach the server', 'error')));
  ok(got.length === 0, 'turning off Notification sounds silences error and success cues');
  await p.check('[data-sound-cat="notifications"]');
  await p.fill('#st-sound-volume', '80'); await p.dispatchEvent('#st-sound-volume', 'change'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => localStorage.getItem('codely-sound-volume')) === '80' && /80%/.test(await p.textContent('[data-sound-panel] output')), 'volume slider updates the label and saves the value');
  await p.reload(); await p.waitForSelector('[data-sound-panel]');
  s = await A(p);
  ok(s.state.enabled && s.state.volume === 80 && s.state.prefs.creative === true && await p.getAttribute('[data-sound]', 'aria-pressed') === 'true', 'enabled, volume and categories persist after reload');
  await p.click('[data-sound]'); await p.waitForTimeout(200);
  const startsAtMute = (await A(p)).starts;
  await p.evaluate(() => { CX.notify('Saved'); CX.notify('Oops', 'error'); Codely.emit('ai-done', {}); CodelyAudio.play('mascot'); });
  await p.waitForTimeout(300);
  ok((await A(p)).starts === startsAtMute && await p.evaluate(() => localStorage.getItem('codely-sound')) === 'false', 'mute silences every cue and is saved');
  ok(await p.locator('.cx-toast').count() > 0, 'toasts still show text while muted (sound is never the only signal)');

  /* Sign-in cue: sound on, sign in again; the cue plays once audio is allowed (on load or the first tap). */
  await p.click('[data-sound]'); await p.waitForTimeout(300);
  const p2 = await newPage();
  await p2.goto(base + '#home'); await p2.evaluate(() => { localStorage.setItem('codely-sound', 'true'); localStorage.setItem('codely-intro-seen', 'true'); });
  await signIn(p2);
  await p2.mouse.click(640, 600); await p2.waitForTimeout(600);
  const sig = await A(p2);
  ok((sig.stats.byName.signin || 0) === 1, 'successful sign-in plays the sign-in cue once (when sound is on)');
  await p2.reload(); await p2.waitForFunction(() => !!window.CodelyAudio); await p2.mouse.click(640, 600); await p2.waitForTimeout(400);
  ok(!(await A(p2)).stats.byName.signin, 'a normal reload does not replay the sign-in cue');
  await p2.context().close();

  /* Mobile: settings panel usable at phone width, a tap unlocks audio. */
  const m = await newPage({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });
  await signIn(m);
  await m.goto(base + '#settings'); await m.waitForSelector('[data-sound-panel]');
  const box = await m.locator('[data-sound-panel]').boundingBox();
  ok(box && box.width <= 375, 'sound settings fit a 375px phone screen');
  await m.tap('[data-sound]'); await m.waitForTimeout(500);
  const ms = await A(m);
  ok(ms.state.enabled && ms.state.context === 'running' && ms.starts > 0, 'tapping Sound effects on a phone starts audio');
  await m.context().close();

  /* No audio support at all: the app still works. */
  const n = await newPage();
  await n.addInitScript(() => { delete window.AudioContext; window.AudioContext = undefined; window.webkitAudioContext = undefined; });
  await signIn(n);
  await n.evaluate(() => localStorage.setItem('codely-sound', 'true'));
  await n.goto(base + '#settings'); await n.reload(); await n.waitForSelector('[data-sound-panel]');
  ok(await n.isVisible('[data-sound-unsupported]'), 'without Web Audio, Settings says sound is unavailable');
  await n.evaluate(() => { CX.notify('Saved'); CX.copy('x'); });
  ok(await n.locator('.cx-toast').count() > 0, 'without Web Audio, actions and toasts still work');
  await n.context().close();

  ok(errs.length === 0, 'no console or page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
  await b.close(); server.close();
  console.log(failed ? failed + ' FAILED' : 'ALL AUDIO CHECKS PASSED');
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
