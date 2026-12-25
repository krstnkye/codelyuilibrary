/* Codely 2050 demo kit.
   Inlined into every live demo by CodelyC2050.prepareDemo() (previews, downloads and thumbnails), at the
   <script data-c2050-kit></script> placeholder. It gives each demo the same controls:
   - pause and play for decorative motion (any element with data-c2050-pause becomes the toggle)
   - reduced motion: follows the system setting, can be switched by the host; sets html.c2050-reduced
   - replay: restarts entrance animations written under html.c2050-in
   - quality tiers (performance, balanced, cinematic, ultra) with a matching pixel-ratio cap
   - live config from the Codely customizer: colours (CSS custom properties) and the site name
   - one frame loop that sleeps when paused, reduced or hidden
   - WebGL helpers with context-loss handling
   Messages from the host page are accepted only from window.parent. ES5, no dependencies. */
(function () {
  'use strict';
  if (window.C2050) return;
  var doc = document.documentElement, listeners = {}, loops = [], rafId = 0, last = 0, time = 0;
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var coarse = window.matchMedia ? window.matchMedia('(pointer: coarse)').matches : false;
  var small = Math.min(screen.width || 1280, screen.height || 800) < 820;
  var ROLES = ['bg', 'surface', 'ink', 'muted', 'accent', 'accent2'];
  var DPR = { performance: 1, balanced: 1.5, cinematic: 2, ultra: 2.5 };
  var SCALE = { performance: 0.55, balanced: 0.75, cinematic: 1, ultra: 1 };

  var K = window.C2050 = {
    paused: false,
    reduced: !!(mq && mq.matches),
    motion: 1,
    quality: coarse && small ? 'performance' : 'balanced',
    config: {},
    on: function (name, fn) { (listeners[name] = listeners[name] || []).push(fn); return K; },
    emit: function (name, value) {
      (listeners[name] || []).slice().forEach(function (fn) { try { fn(value); } catch (e) { setTimeout(function () { throw e; }); } });
    },
    /* device pixel ratio for canvases, capped by the quality tier */
    dpr: function () { return Math.min(window.devicePixelRatio || 1, DPR[K.quality] || 1.5); },
    /* internal resolution scale for full-screen shaders (they are fill-rate bound) */
    scale: function () { return SCALE[K.quality] || 0.75; },
    time: function () { return time; },
    /* fn(time, dt, running). Runs every frame while motion plays; once per K.frame() otherwise. Returns stop(). */
    loop: function (fn) {
      loops.push(fn); schedule();
      return function () { var i = loops.indexOf(fn); if (i !== -1) loops.splice(i, 1); };
    },
    /* draw one frame now (after a resize or a config change while paused or reduced) */
    frame: function () { schedule(); },
    setPaused: function (v) { K.paused = !!v; last = 0; sync(); K.emit('pause', K.paused); schedule(); report(); },
    setReduced: function (v) { K.reduced = !!v; last = 0; sync(); K.emit('reduced', K.reduced); schedule(); report(); },
    setQuality: function (q) { if (!DPR[q]) return; K.quality = q; doc.setAttribute('data-c2050-quality', q); K.emit('quality', q); schedule(); report(); },
    replay: function () {
      doc.classList.remove('c2050-in');
      void doc.offsetWidth; /* restart CSS animations */
      doc.classList.add('c2050-in');
      K.emit('replay'); schedule();
    },
    /* config: {colors:{bg,surface,ink,muted,accent,accent2}, siteName, motion (0..1.5), quality} */
    apply: function (cfg) {
      if (!cfg || typeof cfg !== 'object') return;
      var colors = cfg.colors || {};
      ROLES.forEach(function (r) {
        var v = colors[r];
        if (typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v)) doc.style.setProperty('--' + r, v);
      });
      if (typeof cfg.siteName === 'string') {
        var name = cfg.siteName.replace(/[\u0000-\u001f]/g, '').slice(0, 60);
        [].forEach.call(document.querySelectorAll('[data-c2050-name]'), function (n) {
          if (!n.hasAttribute('data-c2050-original')) n.setAttribute('data-c2050-original', n.textContent);
          n.textContent = name || n.getAttribute('data-c2050-original');
        });
      }
      if (typeof cfg.motion === 'number' && isFinite(cfg.motion)) K.motion = Math.max(0, Math.min(1.5, cfg.motion));
      if (cfg.quality) K.setQuality(cfg.quality);
      for (var k in cfg) if (Object.prototype.hasOwnProperty.call(cfg, k)) K.config[k] = cfg[k];
      K.emit('config', K.config); schedule();
    },
    /* read a colour role (after config) as [r, g, b] in 0..1 for shader uniforms */
    rgb: function (role, fallback) {
      var v = getComputedStyle(doc).getPropertyValue('--' + role).trim() || fallback || '#000000';
      var m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(v);
      return m ? [parseInt(m[1], 16) / 255, parseInt(m[2], 16) / 255, parseInt(m[3], 16) / 255] : [0, 0, 0];
    },
    /* size a canvas to its CSS box; returns {w, h} in device pixels */
    fit: function (canvas, scale) {
      var r = canvas.getBoundingClientRect(), s = K.dpr() * (scale || 1);
      var w = Math.max(1, Math.round(r.width * s)), h = Math.max(1, Math.round(r.height * s));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      return { w: w, h: h };
    },
    /* WebGL 1 context with context-loss events ('glLost', 'glRestored'); null when unavailable */
    gl: function (canvas, attrs) {
      var gl = null, a = attrs || { antialias: false, alpha: false, depth: false, stencil: false, premultipliedAlpha: false, powerPreference: 'high-performance' };
      try { gl = canvas.getContext('webgl', a) || canvas.getContext('experimental-webgl', a); } catch (e) { gl = null; }
      if (!gl) return null;
      canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); K.emit('glLost', canvas); });
      canvas.addEventListener('webglcontextrestored', function () { K.emit('glRestored', canvas); });
      return gl;
    },
    /* compile and link a program; throws with the info log so the preview shows the error */
    program: function (gl, vs, fs) {
      function sh(type, src) {
        var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error('Shader: ' + gl.getShaderInfoLog(s));
        return s;
      }
      var p = gl.createProgram();
      gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
      gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error('Program: ' + gl.getProgramInfoLog(p));
      return p;
    },
    /* full-screen triangle pair bound to attribute 0 ("p"); returns draw() */
    quad: function (gl) {
      var b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
      return function () { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 6); };
    },
    VS: 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'
  };

  function tick(now) {
    rafId = 0;
    var dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    var running = !K.paused && !K.reduced && !document.hidden;
    if (running) time += dt * K.motion;
    loops.slice().forEach(function (fn) { fn(time, running ? dt * K.motion : 0, running); });
    if (running) schedule(); else last = 0;
  }
  function schedule() { if (!rafId && loops.length) rafId = requestAnimationFrame(tick); }
  function sync() {
    doc.classList.toggle('c2050-reduced', K.reduced);
    doc.classList.toggle('c2050-paused', K.paused || K.reduced);
    [].forEach.call(document.querySelectorAll('[data-c2050-pause]'), function (b) {
      b.setAttribute('aria-pressed', String(K.paused));
      b.setAttribute('aria-label', K.paused ? 'Play motion' : 'Pause motion');
      var t = b.querySelector('[data-c2050-pause-text]');
      if (t) t.textContent = K.paused ? 'Play motion' : 'Pause motion';
    });
  }
  function report() {
    if (typeof window.__codelySend === 'function') window.__codelySend('c2050', { paused: K.paused, reduced: K.reduced, quality: K.quality });
  }

  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('[data-c2050-pause]');
    if (b) { e.preventDefault(); K.setPaused(!K.paused); }
  });
  document.addEventListener('visibilitychange', function () { last = 0; schedule(); });
  if (mq) {
    var onMq = function () { K.setReduced(mq.matches); };
    if (mq.addEventListener) mq.addEventListener('change', onMq); else if (mq.addListener) mq.addListener(onMq);
  }
  window.addEventListener('message', function (e) {
    if (window.parent === window || e.source !== window.parent) return;
    var d = e.data;
    if (!d || d.c2050 !== 1 || typeof d.type !== 'string') return;
    if (d.type === 'config') K.apply(d.value);
    else if (d.type === 'pause') K.setPaused(d.value);
    else if (d.type === 'reduced') K.setReduced(d.value);
    else if (d.type === 'quality') K.setQuality(d.value);
    else if (d.type === 'replay') K.replay();
  });
  window.addEventListener('resize', function () { K.emit('resize'); schedule(); });

  doc.setAttribute('data-c2050-quality', K.quality);
  function start() {
    // Standalone configuration can arrive in the head before the name nodes exist.
    if (typeof K.config.siteName === 'string') K.apply({ siteName: K.config.siteName });
    sync();
    var go = function () { if (!doc.classList.contains('c2050-in')) { doc.classList.add('c2050-in'); K.emit('enter'); } report(); };
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(go, go); setTimeout(go, 1200); } else go();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
