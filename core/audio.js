/* Codely: central sound system (F30).
   Original, synthesised sounds (Web Audio oscillators): no audio files, no external service, no licence to track.
   - Off until the person turns it on (localStorage `codely-sound`, existing key). Volume: `codely-sound-volume` (0-100).
     Category switches: `codely-sound-prefs` ({interface, notifications, mascot, creative, buttons}).
   - The AudioContext is only created or resumed after a click, tap or key press, so browser autoplay rules are respected.
   - Every failure is silent and harmless: the app works the same with no audio support at all.
   - Sound is never the only signal: every cue fires next to a visible toast, label or state change.
   UMD: in Node only the pure helpers are useful (no AudioContext), which is what tests/audio.test.js checks. */
(function (root, factory) {
  var m = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelyAudio = m.createAudio({});
})(typeof self !== 'undefined' ? self : this, function (root) {
  'use strict';

  var KEY_ON = 'codely-sound', KEY_VOL = 'codely-sound-volume', KEY_PREFS = 'codely-sound-prefs', KEY_SIGNIN = 'codely-signin-cue';
  var DEFAULT_VOLUME = 50;
  var CATEGORIES = [
    { k: 'interface', n: 'Interface sounds', d: 'Sign-in, copying, saving and downloads', def: true },
    { k: 'notifications', n: 'Notification sounds', d: 'Success and error messages, AI answers, achievements', def: true },
    { k: 'mascot', n: 'Mascot sounds', d: 'When you play with the Codely mascot', def: true },
    { k: 'creative', n: 'Creative-tool cues', d: 'Play and stop in Motion Studio', def: false },
    { k: 'buttons', n: 'Button clicks', d: 'A soft tick on main buttons. Off by default', def: false }
  ];

  /* Note: f = start frequency (Hz), to = glide target, t = start offset (s), d = length (s), w = waveform, g = level 0..1.
     One identity: soft sine/triangle tones, quick attack, short tails, mostly rising intervals (fifths and thirds). */
  var SOUNDS = {
    signin: { cat: 'interface', pri: 2, gap: 2000, notes: [{ f: 659.25, t: 0, d: 0.18, g: 0.75 }, { f: 987.77, t: 0.07, d: 0.2, g: 0.65 }, { f: 1318.5, t: 0.14, d: 0.34, g: 0.55 }] },
    copy: { cat: 'interface', pri: 2, gap: 160, notes: [{ f: 880, to: 1320, t: 0, d: 0.09, w: 'triangle', g: 0.7 }, { f: 1760, t: 0.05, d: 0.14, g: 0.3 }] },
    save: { cat: 'interface', pri: 2, gap: 300, notes: [{ f: 587.33, t: 0, d: 0.12, g: 0.75 }, { f: 880, t: 0.07, d: 0.24, g: 0.65 }] },
    download: { cat: 'interface', pri: 2, gap: 300, notes: [{ f: 1318.5, to: 880, t: 0, d: 0.13, w: 'triangle', g: 0.55 }, { f: 659.25, t: 0.1, d: 0.22, g: 0.7 }] },
    success: { cat: 'notifications', pri: 1, gap: 400, notes: [{ f: 783.99, t: 0, d: 0.12, g: 0.65 }, { f: 1174.66, t: 0.07, d: 0.24, g: 0.55 }] },
    error: { cat: 'notifications', pri: 2, gap: 700, lp: 2200, notes: [{ f: 392, t: 0, d: 0.15, w: 'triangle', g: 0.8 }, { f: 311.13, t: 0.11, d: 0.26, w: 'triangle', g: 0.8 }] },
    ai: { cat: 'notifications', pri: 2, gap: 1200, notes: [{ f: 523.25, t: 0, d: 0.16, g: 0.5 }, { f: 783.99, t: 0.06, d: 0.18, g: 0.5 }, { f: 1046.5, t: 0.12, d: 0.22, g: 0.45 }, { f: 1567.98, t: 0.18, d: 0.32, g: 0.28 }] },
    achievement: { cat: 'notifications', pri: 3, gap: 1500, notes: [{ f: 523.25, t: 0, d: 0.14, g: 0.55 }, { f: 659.25, t: 0.08, d: 0.14, g: 0.55 }, { f: 783.99, t: 0.16, d: 0.14, g: 0.55 }, { f: 1046.5, t: 0.24, d: 0.42, g: 0.55 }] },
    mascot: { cat: 'mascot', pri: 2, gap: 350, notes: [{ f: 600, to: 1100, t: 0, d: 0.1, g: 0.65 }, { f: 1100, to: 880, t: 0.09, d: 0.12, g: 0.5 }] },
    button: { cat: 'buttons', pri: 0, gap: 90, notes: [{ f: 1600, t: 0, d: 0.035, g: 0.32 }] },
    'motion-play': { cat: 'creative', pri: 1, gap: 200, notes: [{ f: 880, to: 1174.66, t: 0, d: 0.08, g: 0.5 }] },
    'motion-stop': { cat: 'creative', pri: 1, gap: 200, notes: [{ f: 1174.66, to: 880, t: 0, d: 0.08, g: 0.45 }] },
    preview: { cat: null, pri: 3, gap: 250, notes: [{ f: 659.25, t: 0, d: 0.14, g: 0.7 }, { f: 987.77, t: 0.08, d: 0.3, g: 0.6 }] }
  };
  /* Older names used by lab.js before F30 keep working. */
  var ALIASES = { tick: 'button', flip: 'button', on: 'preview', off: null, export: 'download', notify: 'success', warning: null };
  var MAX_VOICES = 3;        /* at most this many cues sound at once */
  var OVERLAP_MS = 260;      /* a cue right after another of the same or higher priority is skipped (no double sounds) */

  function clamp(v, lo, hi) { v = Number(v); return isFinite(v) ? Math.max(lo, Math.min(hi, v)) : lo; }
  function normalizePrefs(p) {
    var out = {};
    p = p && typeof p === 'object' ? p : {};
    CATEGORIES.forEach(function (c) { out[c.k] = typeof p[c.k] === 'boolean' ? p[c.k] : c.def; });
    return out;
  }
  function resolve(name) {
    if (Object.prototype.hasOwnProperty.call(ALIASES, name)) return ALIASES[name];
    return SOUNDS[name] ? name : null;
  }
  /* Perceptual volume curve: 0..100 -> 0..0.5 master gain. */
  function masterGain(vol) { var v = clamp(vol, 0, 100) / 100; return 0.5 * Math.pow(v, 1.5); }
  /* Which sound (if any) a toast should play. Info and warning toasts stay silent on purpose. */
  function notifySound(msg, type) {
    if (type === 'error') return 'error';
    if (type === 'info' || type === 'warn' || type === 'warning') return null;
    if (/\bsaved\b/i.test(String(msg || ''))) return 'save';
    if (/^(downloaded|exported)\b/i.test(String(msg || ''))) return 'download';
    return 'success';
  }

  /* Build one cue into any (Offline)AudioContext. Shared by live playback and the playback tests. Returns end time. */
  function schedule(ctx, dest, name, gain, when) {
    var s = SOUNDS[name]; if (!s) return when;
    var t0 = when, end = when;
    var bus = ctx.createGain(); bus.gain.value = gain;
    var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = s.lp || 5200; lp.Q.value = 0.4;
    bus.connect(lp); lp.connect(dest);
    s.notes.forEach(function (n) {
      var start = t0 + n.t, stop = start + n.d;
      [0, 7].forEach(function (cents, i) {           /* a quiet detuned twin gives the soft "futuristic" shimmer */
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = n.w || 'sine';
        o.frequency.setValueAtTime(n.f, start);
        if (n.to) o.frequency.exponentialRampToValueAtTime(n.to, start + n.d * 0.8);
        o.detune.value = cents;
        var peak = n.g * (i ? 0.22 : 1);
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(peak, start + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, stop);
        o.connect(g); g.connect(bus);
        o.start(start); o.stop(stop + 0.02);
      });
      if (stop > end) end = stop;
    });
    return end + 0.03;
  }

  function memoryStorage() { var m = {}; return { getItem: function (k) { return Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null; }, setItem: function (k, v) { m[k] = String(v); }, removeItem: function (k) { delete m[k]; } }; }

  function createAudio(opts) {
    opts = opts || {};
    var win = opts.window || (typeof window !== 'undefined' ? window : null);
    var store = opts.storage || (function () { try { return win && win.localStorage ? win.localStorage : memoryStorage(); } catch (e) { return memoryStorage(); } })();
    var session = opts.session || (function () { try { return win && win.sessionStorage ? win.sessionStorage : null; } catch (e) { return null; } })();
    var now = opts.now || function () { return Date.now(); };
    var Ctor = opts.AudioContext !== undefined ? opts.AudioContext : (win && (win.AudioContext || win.webkitAudioContext)) || null;
    var ctx = null, out = null, unlocked = false, listeners = [];
    var lastByName = {}, last = { at: 0, pri: -1 }, voices = [];
    var stats = { played: 0, skipped: 0, byName: {}, last: null, errors: 0 };

    function get(k, fb) { try { var v = store.getItem(k); return v === null ? fb : JSON.parse(v); } catch (e) { return fb; } }
    function set(k, v) { try { store.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
    function changed() { listeners.forEach(function (fn) { try { fn(state()); } catch (e) {} }); }

    function isEnabled() { return get(KEY_ON, false) === true; }
    function getVolume() { var v = get(KEY_VOL, DEFAULT_VOLUME); return Math.round(clamp(v, 0, 100)); }
    function getPrefs() { return normalizePrefs(get(KEY_PREFS, null)); }
    function supported() { return !!Ctor; }
    function state() { return { enabled: isEnabled(), volume: getVolume(), prefs: getPrefs(), supported: supported(), context: ctx ? ctx.state : 'none', unlocked: unlocked }; }

    function ensure() {
      if (ctx || !Ctor) return ctx;
      try {
        ctx = new Ctor();
        out = ctx.createDynamicsCompressor();   /* soft limiter: overlapping cues never jump in loudness */
        out.threshold.value = -14; out.knee.value = 10; out.ratio.value = 8; out.attack.value = 0.002; out.release.value = 0.15;
        out.connect(ctx.destination);
      } catch (e) { ctx = null; out = null; stats.errors++; }
      return ctx;
    }
    /* Call from inside a click/tap/key handler. Creates or resumes the AudioContext; never throws. */
    function unlock() {
      if (!isEnabled()) return Promise.resolve(false);
      var c = ensure(); if (!c) return Promise.resolve(false);
      if (c.state === 'running') { unlocked = true; return Promise.resolve(true); }
      try {
        return Promise.resolve(c.resume()).then(function () { unlocked = c.state === 'running'; return unlocked; }, function () { stats.errors++; return false; });
      } catch (e) { stats.errors++; return Promise.resolve(false); }
    }
    function skip(name, why) { stats.skipped++; stats.last = { name: name, played: false, reason: why, at: now() }; return { played: false, reason: why }; }

    /* play(name, {force}) -> {played, reason}. force skips the category switch (used by Preview), never the master switch. */
    function play(name, o) {
      o = o || {};
      var key = resolve(name); if (!key) return skip(name, 'unknown');
      var s = SOUNDS[key];
      if (!isEnabled()) return skip(key, 'muted');
      var prefs = getPrefs();
      if (s.cat && !o.force) {
        if (!prefs[s.cat]) return skip(key, 'category-off');
        if (s.cat === 'buttons' && !prefs['interface']) return skip(key, 'category-off');
      }
      var vol = getVolume(); if (vol <= 0) return skip(key, 'volume-zero');
      if (win && win.document && win.document.hidden) return skip(key, 'hidden');
      var t = now();
      if (lastByName[key] && t - lastByName[key] < s.gap) return skip(key, 'throttled');
      if (!o.force && t - last.at < OVERLAP_MS && s.pri <= last.pri) return skip(key, 'overlap');
      var c = ensure(); if (!c) return skip(key, 'unsupported');
      if (c.state !== 'running') {
        /* Not yet allowed by the browser. Try once; if it starts within a moment, play then, otherwise stay quiet. */
        try {
          var asked = now();
          Promise.resolve(c.resume()).then(function () { if (c.state === 'running' && now() - asked < 800) { unlocked = true; play(key, o); } }, function () {});
        } catch (e) {}
        return skip(key, 'suspended');
      }
      voices = voices.filter(function (end) { return end > c.currentTime; });
      if (voices.length >= MAX_VOICES) return skip(key, 'busy');
      try {
        var end = schedule(c, out, key, masterGain(vol), c.currentTime + 0.01);
        voices.push(end);
      } catch (e) { stats.errors++; return skip(key, 'error'); }
      lastByName[key] = t; last = { at: t, pri: s.pri };
      stats.played++; stats.byName[key] = (stats.byName[key] || 0) + 1;
      stats.last = { name: key, played: true, reason: 'played', at: t, volume: vol };
      return { played: true, reason: 'played' };
    }

    function setEnabled(on) {
      set(KEY_ON, !!on);
      changed();
      if (on) return unlock().then(function (ok) { if (ok) play('preview', { force: true }); return ok; });
      return Promise.resolve(false);
    }
    function setVolume(v) { set(KEY_VOL, Math.round(clamp(v, 0, 100))); changed(); }
    function setPref(k, v) { var p = getPrefs(); if (!Object.prototype.hasOwnProperty.call(p, k)) return; p[k] = !!v; set(KEY_PREFS, p); changed(); }
    function preview() { return unlock().then(function (ok) { return ok ? play('preview', { force: true }) : skip('preview', isEnabled() ? 'unsupported' : 'muted'); }); }
    function onChange(fn) { listeners.push(fn); return function () { listeners = listeners.filter(function (f) { return f !== fn; }); }; }

    /* Sign-in page leaves a one-time marker before it reloads into the app. */
    function markSignIn() { try { if (session) session.setItem(KEY_SIGNIN, String(now())); } catch (e) {} }
    function takeSignIn() {
      try {
        if (!session) return false;
        var v = Number(session.getItem(KEY_SIGNIN)); session.removeItem(KEY_SIGNIN);
        return !!v && now() - v < 15000;
      } catch (e) { return false; }
    }

    /* Browser wiring: unlock on the first real gesture, keep it quiet in background tabs, play the sign-in cue. */
    if (win && win.document && win.addEventListener && !opts.noAutoWire) {
      var pendingSignIn = takeSignIn(), pendingUntil = now() + 10000;
      var onGesture = function () {
        if (!isEnabled()) return;
        unlock().then(function (ok) {
          if (ok && pendingSignIn) { pendingSignIn = false; if (now() < pendingUntil) play('signin'); }
        });
      };
      ['pointerdown', 'keydown', 'touchend'].forEach(function (ev) { win.addEventListener(ev, onGesture, true); });
      if (pendingSignIn && isEnabled()) {
        /* Some browsers allow audio straight after the sign-in reload; most wait for the first tap or key. */
        var c0 = ensure();
        if (c0 && c0.state === 'running') { unlocked = true; pendingSignIn = false; play('signin'); }
      }
    }

    return {
      play: play, preview: preview, unlock: unlock, setEnabled: setEnabled, isEnabled: isEnabled,
      setVolume: setVolume, getVolume: getVolume, setPref: setPref, getPrefs: getPrefs, state: state, onChange: onChange,
      supported: supported, markSignIn: markSignIn, notifySound: notifySound, stats: stats,
      CATEGORIES: CATEGORIES, SOUNDS: SOUNDS,
      /* For playback tests: render a cue into an OfflineAudioContext exactly as it would play live. */
      render: function (offlineCtx, name, vol) { return schedule(offlineCtx, offlineCtx.destination, resolve(name), masterGain(vol == null ? getVolume() : vol), 0); }
    };
  }

  return { createAudio: createAudio, normalizePrefs: normalizePrefs, notifySound: notifySound, masterGain: masterGain, resolve: resolve, schedule: schedule, SOUNDS: SOUNDS, CATEGORIES: CATEGORIES, KEYS: { on: KEY_ON, volume: KEY_VOL, prefs: KEY_PREFS, signin: KEY_SIGNIN }, MAX_VOICES: MAX_VOICES };
});
