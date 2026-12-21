/* Codely Studio — canvas engines for animated / interactive backgrounds.
   IMPORTANT: every function here is exported to users as source code (fn.toString()), so each
   one must be self-contained: no closures over this file, ES5 only, browser globals only.
   Signature: engine(canvas, options, kit) -> stop(). kit = codelyCanvasKit (also exported).
   The kit handles DPR, resizing, pausing when hidden/off-screen, reduced motion (one still
   frame), pointer tracking and cleanup, so engines only draw. */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelyBgEngines = m;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function codelyCanvasKit(cv, o) {
    var ctx = cv.getContext('2d'), alive = true, raf = 0, visible = true, onscreen = true, last = 0, offs = [], frameFn = null, ro = null, io = null;
    var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var K = { ctx: ctx, w: 1, h: 1, t: o.t || 0, still: !!o.still || (reduce && !o.motionOK), ptr: { x: -9999, y: -9999, on: false }, paused: false };
    K.dpr = o.fixed ? (o.fixedScale || 1) : Math.min(2, window.devicePixelRatio || 1) * (o.quality || 1);
    function size() {
      var w, h;
      if (o.fixed) { w = o.fixed[0]; h = o.fixed[1]; } else { var r = cv.getBoundingClientRect(); w = Math.max(1, r.width); h = Math.max(1, r.height); }
      K.w = w; K.h = h; cv.width = Math.max(1, Math.round(w * K.dpr)); cv.height = Math.max(1, Math.round(h * K.dpr));
      ctx.setTransform(K.dpr, 0, 0, K.dpr, 0, 0);
      if (K.onResize) K.onResize(w, h);
      if ((K.still || K.paused) && frameFn) frameFn(K.t, 0);
    }
    K.on = function (target, ev, fn, opt) { target.addEventListener(ev, fn, opt); offs.push(function () { target.removeEventListener(ev, fn, opt); }); };
    K.rng = function (seed) { var a = 0; seed = String(seed == null ? 'codely' : seed); for (var i = 0; i < seed.length; i++) a = Math.imul(a ^ seed.charCodeAt(i), 2654435761); a = a >>> 0 || 1; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
    K.rgba = function (hex, a) { var h = String(hex || '#ffffff').replace('#', ''); if (h.length === 3) h = h.replace(/(.)/g, '$1$1'); var n = parseInt(h.slice(0, 6), 16) || 0; return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + (a == null ? 1 : a) + ')'; };
    function tick(now) {
      raf = 0; if (!alive) return;
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016; last = now;
      K.t += dt; frameFn(K.t, dt); schedule();
    }
    function schedule() { if (alive && visible && onscreen && !K.still && !K.paused && !raf) { raf = requestAnimationFrame(tick); } }
    K.start = function (fn) { frameFn = fn; size(); if (K.still) { if (o.warm) for (var i = 0; i < o.warm; i++) { K.t += 1 / 60; fn(K.t, 1 / 60); } else fn(K.t, 0); } else schedule(); };
    K.pause = function (p) { K.paused = !!p; if (p) { cancelAnimationFrame(raf); raf = 0; } else { last = 0; schedule(); } };
    if (!o.fixed) {
      if (window.ResizeObserver) { ro = new ResizeObserver(function () { size(); }); ro.observe(cv); } else K.on(window, 'resize', size);
      K.on(document, 'visibilitychange', function () { visible = !document.hidden; last = 0; schedule(); });
      if (window.IntersectionObserver) { io = new IntersectionObserver(function (es) { onscreen = es[0].isIntersecting; last = 0; schedule(); }); io.observe(cv); }
      K.on(window, 'pointermove', function (e) { var r = cv.getBoundingClientRect(); K.ptr.x = e.clientX - r.left; K.ptr.y = e.clientY - r.top; K.ptr.on = K.ptr.x >= 0 && K.ptr.y >= 0 && K.ptr.x <= r.width && K.ptr.y <= r.height; if ((K.still || K.paused) && K.interactiveStill && frameFn) frameFn(K.t, 0); }, { passive: true });
      K.on(document, 'pointerleave', function () { K.ptr.on = false; });
    }
    K.destroy = function () { alive = false; cancelAnimationFrame(raf); offs.forEach(function (f) { f(); }); if (ro) ro.disconnect(); if (io) io.disconnect(); };
    return K;
  }

  /* Pointer + scroll -> CSS variables (--cbg-x, --cbg-y in %, --cbg-px/py in -1..1, --cbg-scroll 0..1) */
  function codelyPointer(root, o) {
    var tx = 0.5, ty = 0.5, x = 0.5, y = 0.5, raf = 0, offs = [], follow = o.follow || 0.15;
    var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    function on(t, e, f, opt) { t.addEventListener(e, f, opt); offs.push(function () { t.removeEventListener(e, f, opt); }); }
    function set() { var s = root.style; s.setProperty('--cbg-x', (x * 100).toFixed(2) + '%'); s.setProperty('--cbg-y', (y * 100).toFixed(2) + '%'); s.setProperty('--cbg-px', ((x - 0.5) * 2).toFixed(4)); s.setProperty('--cbg-py', ((y - 0.5) * 2).toFixed(4)); }
    function loop() { raf = 0; x += (tx - x) * follow; y += (ty - y) * follow; set(); if (Math.abs(tx - x) > 0.0005 || Math.abs(ty - y) > 0.0005) raf = requestAnimationFrame(loop); }
    if (o.pointer && !reduce) on(window, 'pointermove', function (e) { var r = root.getBoundingClientRect(); tx = Math.max(0, Math.min(1, (e.clientX - r.left) / (r.width || 1))); ty = Math.max(0, Math.min(1, (e.clientY - r.top) / (r.height || 1))); if (!raf) raf = requestAnimationFrame(loop); }, { passive: true });
    if (o.scroll) {
      var sc = o.scroller || null;
      var upd = function () { var max, p; if (sc) { max = sc.scrollHeight - sc.clientHeight; p = max > 0 ? sc.scrollTop / max : 0; } else { max = document.documentElement.scrollHeight - innerHeight; p = max > 0 ? scrollY / max : 0; } root.style.setProperty('--cbg-scroll', p.toFixed(4)); };
      on(sc || window, 'scroll', upd, { passive: true }); upd();
    }
    set();
    return function () { cancelAnimationFrame(raf); offs.forEach(function (f) { f(); }); };
  }

  /* ---------------- engines ---------------- */
  function particles(cv, o, kit) {
    var K = kit(cv, o), c = K.ctx, R = K.rng(o.seed), ps = [], cols = o.colors && o.colors.length ? o.colors : ['#B9F36B'];
    var N = Math.max(1, Math.min(400, o.count || 80)), size = o.size || 2, sp = (o.speed == null ? 1 : o.speed) * 30, link = o.links || 0, irad = o.irad || 140, style = o.style || 'dots';
    var dir = o.dir == null || o.dir < 0 ? null : o.dir * Math.PI / 180;
    function spawn(p, anyY) { p.x = R() * K.w; p.y = anyY === false ? (dir != null && Math.sin(dir) < 0 ? K.h + 10 : -10) : R() * K.h; var a = dir == null ? R() * Math.PI * 2 : dir + (R() - 0.5) * 0.5; var v = sp * (0.3 + R() * 0.7); p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v; p.s = size * (0.4 + R() * 0.9); p.c = cols[Math.floor(R() * cols.length)]; p.ph = R() * 6.28; p.z = 0.3 + R() * 0.7; return p; }
    K.onResize = function () { if (!ps.length) for (var i = 0; i < N; i++) ps.push(spawn({})); };
    K.interactiveStill = o.mouse && o.mouse !== 'none';
    K.start(function (t, dt) {
      c.clearRect(0, 0, K.w, K.h);
      if (o.glow) { c.shadowBlur = o.glow; }
      var i, j, p, q;
      for (i = 0; i < ps.length; i++) {
        p = ps[i];
        if (o.mouse && o.mouse !== 'none' && K.ptr.on && o.mouse !== 'connect') {
          var dx = p.x - K.ptr.x, dy = p.y - K.ptr.y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < irad && d > 0.1) { var f = (1 - d / irad) * (o.strength || 1) * 160 * dt * (o.mouse === 'attract' ? -1 : 1); p.x += dx / d * f; p.y += dy / d * f; }
        }
        p.x += p.vx * dt * p.z; p.y += p.vy * dt * p.z;
        if (style === 'snow') p.x += Math.sin(t + p.ph) * 12 * dt;
        if (p.x < -20) p.x = K.w + 20; if (p.x > K.w + 20) p.x = -20;
        if (p.y < -20) { if (dir != null) spawn(p, false); else p.y = K.h + 20; } if (p.y > K.h + 20) { if (dir != null) spawn(p, false); else p.y = -20; }
        var a = style === 'stars' || style === 'twinkle' ? 0.35 + 0.65 * Math.abs(Math.sin(t * 1.5 * (o.twinkle || 1) + p.ph)) : (style === 'bubbles' ? 0.5 : 0.9);
        c.fillStyle = K.rgba(p.c, a * (o.alpha == null ? 1 : o.alpha)); if (o.glow) c.shadowColor = K.rgba(p.c, 0.9);
        if (style === 'squares') c.fillRect(Math.round(p.x), Math.round(p.y), p.s * 1.6, p.s * 1.6);
        else if (style === 'bubbles') { c.beginPath(); c.arc(p.x, p.y, p.s * 4, 0, 6.283); c.strokeStyle = K.rgba(p.c, 0.5); c.lineWidth = 1; c.stroke(); }
        else { c.beginPath(); c.arc(p.x, p.y, p.s, 0, 6.283); c.fill(); }
      }
      c.shadowBlur = 0;
      if (link > 0) {
        c.lineWidth = o.lineWidth || 1;
        var lim = Math.min(ps.length, 220);
        for (i = 0; i < lim; i++) for (j = i + 1; j < lim; j++) { p = ps[i]; q = ps[j]; var ddx = p.x - q.x, ddy = p.y - q.y, dd = ddx * ddx + ddy * ddy; if (dd < link * link) { c.strokeStyle = K.rgba(p.c, (1 - Math.sqrt(dd) / link) * 0.5); c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); c.stroke(); } }
      }
      if (o.mouse === 'connect' && K.ptr.on) {
        for (i = 0; i < ps.length; i++) { p = ps[i]; var mx = p.x - K.ptr.x, my = p.y - K.ptr.y, md = Math.sqrt(mx * mx + my * my); if (md < irad) { c.strokeStyle = K.rgba(p.c, (1 - md / irad) * 0.8); c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(K.ptr.x, K.ptr.y); c.stroke(); } }
      }
    });
    return K.destroy;
  }

  function rain(cv, o, kit) {
    var K = kit(cv, o), c = K.ctx, R = K.rng(o.seed), fs = o.size || 16, chars = String(o.chars || '01').split(''), cols = [], head = o.colors && o.colors[0] || '#B9F36B', tail = o.colors && o.colors[1] || head, sp = o.speed == null ? 1 : o.speed;
    var dens = o.density == null ? 0.8 : o.density, acc = 0;
    K.onResize = function (w, h) { var n = Math.ceil(w / fs); cols = []; for (var i = 0; i < n; i++) cols.push({ y: R() * h / fs * (K.still ? 1 : 1.2) - (K.still ? 0 : h / fs * R()), on: R() < dens, len: 8 + Math.floor(R() * 18), sp: 0.6 + R() * 0.8 }); };
    c.textBaseline = 'top';
    K.start(function (t, dt) {
      c.clearRect(0, 0, K.w, K.h); c.font = fs + 'px "JetBrains Mono", ui-monospace, monospace';
      acc += dt * 14 * sp;
      var steps = Math.floor(acc); acc -= steps;
      for (var i = 0; i < cols.length; i++) {
        var col = cols[i]; if (!col.on) continue;
        col.y += steps * col.sp;
        if ((col.y - col.len) * fs > K.h) { col.y = -R() * 20; col.on = R() < dens; col.len = 8 + Math.floor(R() * 18); }
        var y0 = Math.floor(col.y);
        for (var k = 0; k < col.len; k++) {
          var yy = (y0 - k) * fs; if (yy < -fs || yy > K.h) continue;
          var ch = chars[(i * 7 + (y0 - k) * 13 + Math.floor(t * 3 * (k % 3 === 0 ? 1 : 0))) % chars.length];
          c.fillStyle = k === 0 ? K.rgba(head, 1) : K.rgba(tail, Math.max(0, 0.85 - k / col.len));
          c.fillText(ch, i * fs, yy);
        }
      }
    });
    return K.destroy;
  }

  function waves(cv, o, kit) {
    var K = kit(cv, o), c = K.ctx, n = Math.max(1, Math.min(40, o.lines || 5)), amp = o.amp == null ? 40 : o.amp, fr = o.freq == null ? 1 : o.freq, sp = o.speed == null ? 1 : o.speed, cols = o.colors && o.colors.length ? o.colors : ['#B9F36B', '#A78BFA'];
    K.interactiveStill = !!o.mouse;
    K.start(function (t) {
      c.clearRect(0, 0, K.w, K.h); c.lineWidth = o.thick || 2; c.lineCap = 'round';
      for (var i = 0; i < n; i++) {
        var col = cols[i % cols.length], yb = K.h * (o.mode === 'dots' ? (i + 0.5) / n : 0.5 + (i - (n - 1) / 2) * (o.spread == null ? 18 : o.spread) / Math.max(1, n) * n / 6);
        c.strokeStyle = K.rgba(col, 0.25 + 0.75 * (1 - i / n)); c.fillStyle = c.strokeStyle;
        if (o.glow) { c.shadowBlur = o.glow; c.shadowColor = K.rgba(col, 0.9); }
        if (o.mode !== 'dots') c.beginPath();
        for (var x = 0; x <= K.w + 8; x += o.mode === 'dots' ? (o.gap || 22) : 6) {
          var bend = 0;
          if (o.mouse && K.ptr.on) { var d = Math.abs(x - K.ptr.x); bend = d < 200 ? (1 - d / 200) * (K.ptr.y - yb) * 0.4 : 0; }
          var y = yb + bend + Math.sin(x / K.w * Math.PI * 2 * fr + t * sp + i * 0.6) * amp * (0.6 + 0.4 * Math.sin(t * 0.3 * sp + i)) + Math.sin(x / K.w * Math.PI * 5 * fr - t * sp * 0.7 + i) * amp * 0.25;
          if (o.mode === 'dots') { c.beginPath(); c.arc(x, y, o.size || 1.6, 0, 6.283); c.fill(); }
          else if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
        }
        if (o.mode !== 'dots') c.stroke();
      }
      c.shadowBlur = 0;
    });
    return K.destroy;
  }

  function stars(cv, o, kit) {
    var K = kit(cv, o), c = K.ctx, R = K.rng(o.seed), N = Math.max(10, Math.min(600, o.count || 220)), st = [], cols = o.colors && o.colors.length ? o.colors : ['#FFFFFF'], sp = o.speed == null ? 1 : o.speed;
    K.onResize = function () { if (!st.length) for (var i = 0; i < N; i++) st.push({ x: (R() - 0.5) * 2, y: (R() - 0.5) * 2, z: R(), c: cols[Math.floor(R() * cols.length)], ph: R() * 6.28 }); };
    K.start(function (t, dt) {
      c.clearRect(0, 0, K.w, K.h);
      var cx = K.w / 2, cy = K.h / 2, m = Math.max(K.w, K.h);
      for (var i = 0; i < st.length; i++) {
        var s = st[i];
        if (o.mode === 'warp') { s.z -= dt * 0.25 * sp; if (s.z <= 0.02) { s.z = 1; s.x = (R() - 0.5) * 2; s.y = (R() - 0.5) * 2; } var px = cx + s.x / s.z * m * 0.25, py = cy + s.y / s.z * m * 0.25, r = (1 - s.z) * (o.size || 2); if (px < 0 || px > K.w || py < 0 || py > K.h) { s.z = 1; continue; } c.fillStyle = K.rgba(s.c, Math.min(1, 1.2 - s.z)); c.beginPath(); c.arc(px, py, Math.max(0.3, r), 0, 6.283); c.fill(); }
        else { var x = (s.x * 0.5 + 0.5) * K.w + (o.mode === 'drift' ? t * 6 * sp * s.z : 0), y = (s.y * 0.5 + 0.5) * K.h; x = ((x % K.w) + K.w) % K.w; var a = 0.25 + 0.75 * Math.abs(Math.sin(t * sp * (0.6 + s.z) + s.ph)); c.fillStyle = K.rgba(s.c, a); c.beginPath(); c.arc(x, y, (o.size || 1.4) * (0.35 + s.z * 0.8), 0, 6.283); c.fill(); }
      }
    });
    return K.destroy;
  }

  function trails(cv, o, kit) {
    var K = kit(cv, o), c = K.ctx, R = K.rng(o.seed), N = Math.max(1, Math.min(60, o.count || 14)), tr = [], cols = o.colors && o.colors.length ? o.colors : ['#B9F36B', '#A78BFA'], sp = o.speed == null ? 1 : o.speed, len = o.len || 260;
    function spawn(p, init) { p.y = R() * K.h; p.x = init ? R() * (K.w + len) - len : -len - R() * K.w * 0.5; p.v = (180 + R() * 320) * sp; p.c = cols[Math.floor(R() * cols.length)]; p.w = (o.thick || 2) * (0.5 + R()); p.a = (o.angle || 0) * Math.PI / 180; return p; }
    K.onResize = function () { if (!tr.length) for (var i = 0; i < N; i++) tr.push(spawn({}, true)); };
    K.start(function (t, dt) {
      c.clearRect(0, 0, K.w, K.h);
      for (var i = 0; i < tr.length; i++) {
        var p = tr[i]; p.x += p.v * dt; if (p.x - len > K.w) spawn(p);
        var ex = p.x, ey = p.y + Math.tan(p.a) * p.x, sx = ex - len, sy = ey - Math.tan(p.a) * len;
        var g = c.createLinearGradient(sx, sy, ex, ey); g.addColorStop(0, K.rgba(p.c, 0)); g.addColorStop(1, K.rgba(p.c, 0.95));
        c.strokeStyle = g; c.lineWidth = p.w; c.lineCap = 'round'; if (o.glow) { c.shadowBlur = o.glow; c.shadowColor = K.rgba(p.c, 1); }
        c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.stroke();
      }
      c.shadowBlur = 0;
    });
    return K.destroy;
  }

  function ripples(cv, o, kit) {
    var K = kit(cv, o), c = K.ctx, R = K.rng(o.seed), rs = [], cols = o.colors && o.colors.length ? o.colors : ['#B9F36B'], sp = o.speed == null ? 1 : o.speed, next = 0.2;
    function add(x, y) { if (rs.length > 24) rs.shift(); rs.push({ x: x, y: y, r: 0, c: cols[Math.floor(R() * cols.length)] }); }
    if (!o.fixed && o.click !== false) K.on(window, 'pointerdown', function (e) { var r = cv.getBoundingClientRect(); var x = e.clientX - r.left, y = e.clientY - r.top; if (x >= 0 && y >= 0 && x <= r.width && y <= r.height) { add(x, y); if (K.still) draw(); } });
    var maxR = function () { return Math.max(K.w, K.h) * 0.6; };
    function draw() {
      c.clearRect(0, 0, K.w, K.h);
      for (var i = 0; i < rs.length; i++) { var p = rs[i], a = Math.max(0, 1 - p.r / maxR()); for (var k = 0; k < (o.rings || 3); k++) { var rr = p.r - k * (o.gap || 18); if (rr <= 0) continue; c.strokeStyle = K.rgba(p.c, a * (1 - k / (o.rings || 3))); c.lineWidth = o.thick || 2; c.beginPath(); c.arc(p.x, p.y, rr, 0, 6.283); c.stroke(); } }
    }
    if (K.still) { add(0.3, 0.4); }
    K.start(function (t, dt) {
      if (K.still && rs.length === 1 && rs[0].r === 0) { rs = []; add(K.w * 0.35, K.h * 0.45); rs[0].r = K.h * 0.25; add(K.w * 0.7, K.h * 0.6); rs[1].r = K.h * 0.12; }
      if (o.auto && dt) { next -= dt; if (next <= 0) { add(R() * K.w, R() * K.h); next = o.auto; } }
      for (var i = 0; i < rs.length; i++) rs[i].r += dt * 140 * sp;
      rs = rs.filter(function (p) { return p.r < maxR() + 60; });
      draw();
    });
    return K.destroy;
  }

  function grid(cv, o, kit) {
    var K = kit(cv, o), c = K.ctx, gap = Math.max(8, o.gap || 28), cols = o.colors && o.colors.length ? o.colors : ['#B9F36B', '#A78BFA'], irad = o.irad || 160, str = o.strength == null ? 1 : o.strength, sp = o.speed == null ? 1 : o.speed;
    K.interactiveStill = true;
    K.start(function (t) {
      c.clearRect(0, 0, K.w, K.h);
      for (var y = gap / 2; y < K.h + gap; y += gap) for (var x = gap / 2; x < K.w + gap; x += gap) {
        var px = x, py = y, near = 0;
        if (o.mode === 'wave') { py += Math.sin(x * 0.012 + t * sp * 1.6) * gap * 0.35 * str; px += Math.cos(y * 0.012 + t * sp) * gap * 0.2 * str; }
        if (K.ptr.on) { var dx = x - K.ptr.x, dy = y - K.ptr.y, d = Math.sqrt(dx * dx + dy * dy); if (d < irad) { near = 1 - d / irad; var f = near * gap * 0.9 * str; px += dx / (d || 1) * f; py += dy / (d || 1) * f; } }
        c.fillStyle = near > 0 ? K.rgba(cols[1] || cols[0], 0.4 + near * 0.6) : K.rgba(cols[0], o.alpha == null ? 0.45 : o.alpha);
        var s = (o.size || 1.6) * (1 + near * 1.4);
        if (o.shape === 'plus') { c.fillRect(px - s * 2, py - s / 3, s * 4, s * 0.66); c.fillRect(px - s / 3, py - s * 2, s * 0.66, s * 4); }
        else { c.beginPath(); c.arc(px, py, s, 0, 6.283); c.fill(); }
      }
    });
    return K.destroy;
  }

  function noise(cv, o, kit) {
    var K = kit(cv, o), c = K.ctx, R = K.rng(o.seed), px = Math.max(1, o.scale || 3), a = o.colors && o.colors[0] || '#000000', b = o.colors && o.colors[1] || '#FFFFFF', fps = o.fps || 12, acc = 1, off = document.createElement('canvas'), oc = off.getContext('2d'), img = null;
    function hex(h) { h = String(h).replace('#', ''); var n = parseInt(h.slice(0, 6), 16) || 0; return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
    var A = hex(a), B = hex(b), amt = o.amount == null ? 1 : o.amount;
    K.onResize = function (w, h) { off.width = Math.max(1, Math.ceil(w / px)); off.height = Math.max(1, Math.ceil(h / px)); img = oc.createImageData(off.width, off.height); acc = 1; };
    K.start(function (t, dt) {
      acc += dt; if (acc < 1 / fps && !K.still) return; acc = 0;
      var d = img.data;
      for (var i = 0; i < d.length; i += 4) { var v = R(); if (o.mode === 'blocks' && R() > 0.04) { d[i + 3] = 0; continue; } d[i] = A[0] + (B[0] - A[0]) * v; d[i + 1] = A[1] + (B[1] - A[1]) * v; d[i + 2] = A[2] + (B[2] - A[2]) * v; d[i + 3] = 255 * amt; }
      oc.putImageData(img, 0, 0); c.clearRect(0, 0, K.w, K.h); c.imageSmoothingEnabled = false; c.drawImage(off, 0, 0, off.width * px, off.height * px);
    });
    return K.destroy;
  }

  function flow(cv, o, kit) {
    var K = kit(cv, o), c = K.ctx, R = K.rng(o.seed), N = Math.max(10, Math.min(500, o.count || 160)), ps = [], cols = o.colors && o.colors.length ? o.colors : ['#B9F36B', '#A78BFA'], sp = o.speed == null ? 1 : o.speed, sc = (o.scale || 1) * 0.0035;
    function field(x, y, t) { return Math.sin(x * sc + t * 0.15) * 2.2 + Math.cos(y * sc * 1.3 - t * 0.1) * 2.2 + Math.sin((x + y) * sc * 0.5) ; }
    K.onResize = function () { ps = []; for (var i = 0; i < N; i++) ps.push({ x: R() * K.w, y: R() * K.h, c: cols[i % cols.length], life: R() * 200 }); c.clearRect(0, 0, K.w, K.h); };
    K.start(function (t, dt) {
      if (K.still) { c.clearRect(0, 0, K.w, K.h); for (var s = 0; s < 90; s++) step(t + s * 0.05, 1 / 30, true); return; }
      c.globalCompositeOperation = 'destination-out'; c.fillStyle = 'rgba(0,0,0,' + (o.fade == null ? 0.05 : o.fade) + ')'; c.fillRect(0, 0, K.w, K.h); c.globalCompositeOperation = 'source-over';
      step(t, dt);
    });
    function step(t, dt, still) {
      c.lineWidth = o.thick || 1.2;
      for (var i = 0; i < ps.length; i++) {
        var p = ps[i], a = field(p.x, p.y, t), nx = p.x + Math.cos(a) * 60 * sp * dt * 2, ny = p.y + Math.sin(a) * 60 * sp * dt * 2;
        c.strokeStyle = K.rgba(p.c, still ? 0.35 : 0.7); c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(nx, ny); c.stroke();
        p.x = nx; p.y = ny; p.life -= 1;
        if (p.x < 0 || p.x > K.w || p.y < 0 || p.y > K.h || p.life < 0) { p.x = R() * K.w; p.y = R() * K.h; p.life = 100 + R() * 200; }
      }
    }
    return K.destroy;
  }

  function blobs(cv, o, kit) {
    var K = kit(cv, o), c = K.ctx, R = K.rng(o.seed), N = Math.max(1, Math.min(8, o.count || 4)), bs = [], cols = o.colors && o.colors.length ? o.colors : ['#B9F36B', '#A78BFA'], follow = o.follow || 0.06, size = o.size || 220, sp = o.speed == null ? 1 : o.speed;
    K.onResize = function (w, h) { if (!bs.length) for (var i = 0; i < N; i++) bs.push({ x: R() * w, y: R() * h, ph: R() * 6.28, c: cols[i % cols.length], s: size * (0.6 + R() * 0.6), lag: follow * (1 - i / (N + 1)) }); };
    K.interactiveStill = true;
    K.start(function (t) {
      c.clearRect(0, 0, K.w, K.h); c.globalCompositeOperation = o.blend || 'screen';
      for (var i = 0; i < bs.length; i++) {
        var b = bs[i], tx, ty;
        if (K.ptr.on && o.mouse !== false) { tx = K.ptr.x + Math.cos(t * sp + b.ph) * b.s * 0.4; ty = K.ptr.y + Math.sin(t * sp * 1.2 + b.ph) * b.s * 0.4; }
        else { tx = K.w * (0.5 + 0.35 * Math.cos(t * 0.25 * sp + b.ph)); ty = K.h * (0.5 + 0.35 * Math.sin(t * 0.33 * sp + b.ph * 1.3)); }
        if (K.still && !K.ptr.on) { b.x = tx; b.y = ty; } else { b.x += (tx - b.x) * b.lag; b.y += (ty - b.y) * b.lag; }
        var g = c.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.s); g.addColorStop(0, K.rgba(b.c, 0.85)); g.addColorStop(0.6, K.rgba(b.c, 0.25)); g.addColorStop(1, K.rgba(b.c, 0));
        c.fillStyle = g; c.beginPath(); c.arc(b.x, b.y, b.s, 0, 6.283); c.fill();
      }
      c.globalCompositeOperation = 'source-over';
    });
    return K.destroy;
  }

  /* True point-based mesh: inverse-distance blend of colour points in OKLab at low resolution,
     upscaled with smoothing. Optional slow drift. */
  function mesh(cv, o, kit) {
    var K = kit(cv, o), c = K.ctx, pts = o.points || [], res = o.res || 96, off = document.createElement('canvas'), oc = off.getContext('2d'), base = o.base || '#151719', sp = o.speed || 0;
    function lin(v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
    function unlin(v) { v = v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055; return Math.max(0, Math.min(255, v * 255)); }
    function lab(h) { h = String(h).replace('#', ''); var n = parseInt(h.slice(0, 6), 16) || 0, r = lin(n >> 16 & 255), g = lin(n >> 8 & 255), b = lin(n & 255); var l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b); return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s]; }
    function rgb(L, A, B) { var l = L + 0.3963377774 * A + 0.2158037573 * B, m = L - 0.1055613458 * A - 0.0638541728 * B, s = L - 0.0894841775 * A - 1.291485548 * B; l = l * l * l; m = m * m * m; s = s * s * s; return [unlin(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s), unlin(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s), unlin(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)]; }
    var P = pts.map(function (p) { return { x: p.x / 100, y: p.y / 100, c: lab(p.c), a: p.a == null ? 1 : p.a, r: (p.r || 50) / 100 }; }), BASE = lab(base), pw = o.power || 2.4;
    K.onResize = function (w, h) { var asp = w / h; off.width = asp >= 1 ? res : Math.max(8, Math.round(res * asp)); off.height = asp >= 1 ? Math.max(8, Math.round(res / asp)) : res; };
    K.start(function (t) {
      var W = off.width, H = off.height, img = oc.createImageData(W, H), d = img.data, asp = K.w / K.h;
      var Q = P.map(function (p, i) { return { x: p.x + (sp ? Math.sin(t * 0.3 * sp + i * 1.7) * 0.06 : 0), y: p.y + (sp ? Math.cos(t * 0.25 * sp + i * 2.3) * 0.06 : 0), c: p.c, a: p.a, r: p.r }; });
      for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
        var u = (x + 0.5) / W, v = (y + 0.5) / H, sw = 0.0001, L = BASE[0] * 0.0001, A = BASE[1] * 0.0001, B = BASE[2] * 0.0001;
        for (var i = 0; i < Q.length; i++) { var q = Q[i], dx = (u - q.x) * asp, dy = v - q.y, dist = Math.sqrt(dx * dx + dy * dy) / Math.max(0.05, q.r), wgt = q.a / Math.pow(dist + 0.02, pw); sw += wgt; L += q.c[0] * wgt; A += q.c[1] * wgt; B += q.c[2] * wgt; }
        var bw = o.baseWeight == null ? 0.6 : o.baseWeight; sw += bw; L += BASE[0] * bw; A += BASE[1] * bw; B += BASE[2] * bw;
        var col = rgb(L / sw, A / sw, B / sw), k = (y * W + x) * 4; d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = 255;
      }
      oc.putImageData(img, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.clearRect(0, 0, K.w, K.h); c.drawImage(off, 0, 0, K.w, K.h);
    });
    return K.destroy;
  }

  var ENGINES = { particles: particles, rain: rain, waves: waves, stars: stars, trails: trails, ripples: ripples, grid: grid, noise: noise, flow: flow, blobs: blobs, mesh: mesh };
  return { kit: codelyCanvasKit, pointer: codelyPointer, engines: ENGINES };
});
