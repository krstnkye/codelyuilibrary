/* Codely Studio — gradient engine (Browser + Node, no DOM).
   One gradient = a plain JSON config (see DEFAULT). normalize() validates anything imported.
   paints() -> CodelyPaint list (shared with Background Maker + raster export).
   build() -> the exact CSS the preview uses; exports() -> every code format we support. */
(function (root, factory) {
  var m;
  if (typeof module === 'object' && module.exports) { m = factory(require('./color.js'), require('./paint.js')); module.exports = m; }
  else root.CodelyGradient = factory(root.CodelyColor, root.CodelyPaint);
})(typeof self !== 'undefined' ? self : this, function (C, P) {
  'use strict';
  var clamp = C.clamp, round = C.round;
  var TYPES = ['linear', 'radial', 'conic', 'mesh'];
  var INTERP = ['srgb', 'hsl', 'oklab', 'oklch'];
  var SIZES = ['farthest-corner', 'closest-side', 'farthest-side', 'closest-corner'];
  var EASE = ['linear', 'ease', 'ease-in-out', 'ease-in', 'ease-out', 'cubic-bezier(.65,0,.35,1)'];
  var DIRS = ['normal', 'reverse', 'alternate', 'alternate-reverse'];
  var ANIMS = { none: 'None', pan: 'Flow (move)', rotate: 'Rotate', hue: 'Colour cycle', pulse: 'Pulse', drift: 'Drift (mesh)', cursor: 'Follow cursor', scroll: 'React to scroll' };
  var ANIM_FOR = { linear: ['none', 'pan', 'rotate', 'hue', 'cursor', 'scroll'], radial: ['none', 'pan', 'pulse', 'hue', 'cursor', 'scroll'], conic: ['none', 'rotate', 'hue', 'pulse', 'cursor', 'scroll'], mesh: ['none', 'drift', 'hue', 'cursor'] };
  var DEFAULT = {
    v: 1, name: 'Lime Protocol', type: 'linear', repeat: false, repeatSize: 25, angle: 135, cx: 50, cy: 50, shape: 'ellipse', size: 'farthest-corner', interp: 'oklab',
    stops: [{ c: '#B9F36B', a: 1, p: 0 }, { c: '#A78BFA', a: 1, p: 100 }],
    mesh: { base: '#151719', mode: 'css', blur: 0, points: [] },
    noise: 0, grain: 0.8,
    anim: { kind: 'none', dur: 8, ease: 'ease-in-out', dir: 'alternate', amount: 50 }
  };
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function col(c, fb) { return C.valid(c) ? C.hex(c) : fb || '#000000'; }
  function pick(v, list, d) { return list.indexOf(v) !== -1 ? v : d; }
  function str(s, max) { return String(s == null ? '' : s).replace(/[<>]/g, '').slice(0, max || 60); }

  function normalize(input) {
    var o = input && typeof input === 'object' ? input : {}, d = DEFAULT, g = {};
    g.v = 1; g.name = str(o.name || d.name) || 'Untitled gradient';
    g.type = pick(o.type, TYPES, 'linear');
    g.repeat = !!o.repeat && g.type !== 'mesh';
    g.repeatSize = clamp(o.repeatSize == null ? d.repeatSize : o.repeatSize, 2, 100);
    g.angle = round(clamp(o.angle == null ? d.angle : o.angle, -720, 720), 1);
    g.cx = round(clamp(o.cx == null ? 50 : o.cx, -50, 150), 1); g.cy = round(clamp(o.cy == null ? 50 : o.cy, -50, 150), 1);
    g.shape = o.shape === 'circle' ? 'circle' : 'ellipse';
    g.size = pick(o.size, SIZES, 'farthest-corner');
    g.interp = pick(o.interp, INTERP, 'oklab');
    var stops = Array.isArray(o.stops) ? o.stops.slice(0, 16) : [];
    g.stops = stops.map(function (s) { s = s || {}; var parsed = C.parse(s.c); return { c: parsed ? C.hex(parsed) : '#000000', a: round(clamp(s.a == null ? (parsed ? parsed.a : 1) : s.a, 0, 1), 3), p: round(clamp(s.p == null ? 0 : s.p, 0, 100), 1), lock: !!s.lock }; });
    if (g.stops.length < 2) g.stops = clone(d.stops);
    var m = o.mesh && typeof o.mesh === 'object' ? o.mesh : {};
    g.mesh = { base: col(m.base, '#151719'), mode: m.mode === 'canvas' ? 'canvas' : 'css', blur: round(clamp(m.blur || 0, 0, 80), 1), points: (Array.isArray(m.points) ? m.points.slice(0, 12) : []).map(function (p) { p = p || {}; return { x: round(clamp(p.x, 0, 100), 1), y: round(clamp(p.y, 0, 100), 1), c: col(p.c, '#A78BFA'), a: round(clamp(p.a == null ? 1 : p.a, 0, 1), 3), r: round(clamp(p.r == null ? 50 : p.r, 5, 120), 1), lock: !!p.lock }; }) };
    if (g.type === 'mesh' && g.mesh.points.length < 2) g.mesh.points = meshFromStops(g.stops, 'auto');
    g.noise = round(clamp(o.noise || 0, 0, 100), 1);
    g.grain = round(clamp(o.grain == null ? 0.8 : o.grain, 0.2, 2), 2);
    var a = o.anim && typeof o.anim === 'object' ? o.anim : {};
    var kind = pick(a.kind, Object.keys(ANIMS), 'none');
    if (ANIM_FOR[g.type].indexOf(kind) === -1) kind = 'none';
    g.anim = { kind: kind, dur: round(clamp(a.dur == null ? 8 : a.dur, 0.5, 60), 2), ease: pick(a.ease, EASE, 'ease-in-out'), dir: pick(a.dir, DIRS, 'alternate'), amount: round(clamp(a.amount == null ? 50 : a.amount, 1, 100), 1) };
    return g;
  }
  function sortedStops(g) { return g.stops.slice().sort(function (a, b) { return a.p - b.p; }); }
  /* Stops ready for CSS. Non-sRGB interpolation is baked into extra stops, so the result looks
     the same in every browser (no reliance on "in oklch" syntax support). */
  function cssStops(g, unitScale) {
    var s = sortedStops(g), out = [], scale = unitScale || 1, steps = g.interp === 'srgb' ? 0 : 6;
    s.forEach(function (st, i) {
      out.push({ c: C.css(st.c, st.a), p: round(st.p * scale, 2), u: '%' });
      var nx = s[i + 1];
      if (nx && steps && nx.p - st.p > 0.5) {
        var a = C.withAlpha(st.c, st.a), b = C.withAlpha(nx.c, nx.a);
        if (C.deltaE(a, b) > 0.02) for (var k = 1; k < steps; k++) { var t = k / steps; out.push({ c: C.css(C.mix(a, b, t, g.interp)), p: round((st.p + (nx.p - st.p) * t) * scale, 2), u: '%' }); }
      }
    });
    return out;
  }
  function noisePaint(amount, freq, seed) {
    var op = round(clamp(amount, 0, 100) / 100, 3);
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='" + round(freq || 0.8, 2) + "' numOctaves='3' seed='" + (seed || 3) + "' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(#n)' opacity='" + op + "'/></svg>";
    return { kind: 'svg', svg: svg, tile: [220, 220], blend: 'overlay' };
  }
  function meshFromStops(stops, seed) {
    var r = C.rng(seed || 'mesh'), pts = [];
    var spots = [[18, 22], [82, 18], [75, 82], [20, 78], [50, 50], [50, 12], [12, 50], [88, 50]];
    stops.slice(0, 8).forEach(function (s, i) { var sp = spots[i]; pts.push({ x: round(sp[0] + r.range(-8, 8), 1), y: round(sp[1] + r.range(-8, 8), 1), c: s.c, a: s.a == null ? 1 : s.a, r: round(r.range(45, 70), 1), lock: false }); });
    return pts;
  }
  function mainPaint(g) {
    if (g.type === 'linear') {
      var st = cssStops(g, g.repeat ? g.repeatSize / 100 : 1);
      return [{ kind: 'linear', angle: g.angle, stops: st, repeating: g.repeat }];
    }
    if (g.type === 'radial') return [{ kind: 'radial', shape: g.shape, size: g.size, at: [g.cx, g.cy], stops: cssStops(g, g.repeat ? g.repeatSize / 100 : 1), repeating: g.repeat }];
    if (g.type === 'conic') return [{ kind: 'conic', from: g.angle, at: [g.cx, g.cy], stops: cssStops(g, g.repeat ? g.repeatSize / 100 : 1), repeating: g.repeat }];
    /* mesh (CSS method): one soft radial layer per point over the base colour */
    return g.mesh.points.map(function (p) { return { kind: 'radial', shape: 'circle', size: 'farthest-corner', at: [p.x, p.y], stops: [{ c: C.css(p.c, p.a), p: 0, u: '%' }, { c: C.css(p.c, p.a * 0.55), p: round(p.r * 0.35, 1), u: '%' }, { c: C.css(p.c, 0), p: round(p.r, 1), u: '%' }] }; });
  }
  /* Paint list for preview, raster export and Background Maker. Top first. */
  function paints(g) {
    g = normalize(g);
    var list = [];
    if (g.noise > 0) list.push(noisePaint(g.noise, g.grain));
    if (g.type === 'mesh' && g.mesh.mode === 'canvas') return list; /* drawn by the canvas engine */
    return list.concat(mainPaint(g));
  }
  function baseColor(g) { return g.type === 'mesh' ? g.mesh.base : null; }

  /* ---------- CSS build (what the preview uses, and what every export starts from) ---------- */
  function animatedImage(g, image) {
    var k = g.anim.kind;
    if (k === 'rotate' || k === 'scroll' || (k === 'cursor' && g.type === 'linear')) {
      var v = k === 'rotate' ? 'var(--cg-a)' : k === 'scroll' ? 'calc(var(--cg-scroll, 0) * ' + round(g.anim.amount * 3.6, 1) + 'deg)' : 'var(--cg-pointer, 0deg)';
      if (g.type === 'linear') return image.replace(/linear-gradient\((-?[\d.]+)deg/, function (m0, a) { return 'linear-gradient(calc(' + a + 'deg + ' + v + ')'; });
      if (g.type === 'conic') return image.replace(/conic-gradient\(from (-?[\d.]+)deg/, function (m0, a) { return 'conic-gradient(from calc(' + a + 'deg + ' + v + ')'; });
      if (g.type === 'radial' && k === 'scroll') return image.replace(/ at (-?[\d.]+)% (-?[\d.]+)%/, function (m0, x, y) { return ' at ' + x + '% calc(' + y + '% + var(--cg-scroll, 0) * ' + round(g.anim.amount, 1) + '%)'; });
    }
    if (k === 'cursor' && (g.type === 'radial' || g.type === 'conic')) return image.replace(/ at (-?[\d.]+)% (-?[\d.]+)%/, ' at var(--cg-x, $1%) var(--cg-y, $2%)');
    if (k === 'cursor' && g.type === 'mesh') { var i = 0; return image.replace(/ at (-?[\d.]+)% (-?[\d.]+)%/g, function (m0, x, y) { i++; return i === 1 ? ' at var(--cg-x, ' + x + '%) var(--cg-y, ' + y + '%)' : m0; }); }
    return image;
  }
  function build(input, sel) {
    var g = normalize(input), S = sel || '.codely-gradient', ps = paints(g), c = P.toCSS(ps), a = g.anim, k = a.kind;
    var images = ps.map(P.imageCSS), mainStart = g.noise > 0 ? 1 : 0;
    for (var i = mainStart; i < images.length; i++) images[i] = animatedImage(g, images[i]);
    var sizes = c.size.split(', '), pos = c.position.split(', ');
    var keyframes = '', props = '', anim = '', js = '', reduce = '';
    var name = 'cg-' + k;
    if (k === 'pan') { var big = round(100 + a.amount * 3, 0) + '% ' + round(100 + a.amount * 3, 0) + '%'; for (i = mainStart; i < sizes.length; i++) { sizes[i] = big; pos[i] = '0% 50%'; } keyframes = '@keyframes cg-pan {\n  0% { background-position: ' + pos.map(function (p, j) { return j < mainStart ? p : '0% 50%'; }).join(', ') + '; }\n  100% { background-position: ' + pos.map(function (p, j) { return j < mainStart ? p : '100% 50%'; }).join(', ') + '; }\n}'; }
    if (k === 'pulse') { keyframes = '@keyframes cg-pulse {\n  0% { background-size: ' + sizes.join(', ') + '; }\n  100% { background-size: ' + sizes.map(function (s, j) { return j < mainStart ? s : round(100 + a.amount, 0) + '% ' + round(100 + a.amount, 0) + '%'; }).join(', ') + '; }\n}'; for (i = mainStart; i < pos.length; i++) pos[i] = '50% 50%'; }
    if (k === 'rotate') { props = '@property --cg-a {\n  syntax: "<angle>";\n  inherits: false;\n  initial-value: 0deg;\n}'; keyframes = '@keyframes cg-rotate {\n  to { --cg-a: 360deg; }\n}'; }
    if (k === 'hue') keyframes = '@keyframes cg-hue {\n  to { filter: hue-rotate(' + round(a.amount * 3.6, 0) + 'deg); }\n}';
    if (k === 'drift') {
      var r = C.rng('drift' + g.mesh.points.length), from = [], to = [];
      for (i = 0; i < sizes.length; i++) { if (i < mainStart) { from.push(pos[i]); to.push(pos[i]); continue; } sizes[i] = round(100 + a.amount * 2, 0) + '% ' + round(100 + a.amount * 2, 0) + '%'; from.push(round(r.range(0, 100), 0) + '% ' + round(r.range(0, 100), 0) + '%'); to.push(round(r.range(0, 100), 0) + '% ' + round(r.range(0, 100), 0) + '%'); }
      pos = from; keyframes = '@keyframes cg-drift {\n  0% { background-position: ' + from.join(', ') + '; }\n  100% { background-position: ' + to.join(', ') + '; }\n}';
    }
    var timed = k === 'pan' || k === 'pulse' || k === 'rotate' || k === 'hue' || k === 'drift';
    if (timed) { anim = name + ' ' + a.dur + 's ' + (k === 'rotate' || k === 'hue' && a.dir === 'normal' ? 'linear' : a.ease) + ' infinite ' + a.dir; reduce = '@media (prefers-reduced-motion: reduce) {\n  ' + S + ' { animation: none; }\n}'; }
    if (k === 'cursor') js = cursorJS(S, g.type === 'linear');
    if (k === 'scroll') js = scrollJS(S);
    var meshCanvas = g.type === 'mesh' && g.mesh.mode === 'canvas';
    var decl = '';
    var base = baseColor(g);
    if (base) decl += '  background-color: ' + base + ';\n';
    if (images.length) {
      decl += '  background-image: ' + images.join(',\n    ') + ';\n';
      var simple = images.length === 1 && sizes[0] === '100% 100%' && !timed;
      if (!simple) decl += '  background-size: ' + sizes.join(', ') + ';\n  background-position: ' + pos.join(', ') + ';\n  background-repeat: ' + c.repeat + ';\n';
      if (c.blend) decl += '  background-blend-mode: ' + c.blend + ';\n';
    }
    if (anim) decl += '  animation: ' + anim + ';\n';
    if (g.type === 'mesh' && g.mesh.blur > 0 && !meshCanvas) decl += '  filter: blur(' + g.mesh.blur + 'px);\n  transform: scale(' + round(1 + g.mesh.blur / 200, 3) + ');\n';
    return { cfg: g, selector: S, paints: ps, images: images, decl: decl, keyframes: keyframes, props: props, reduce: reduce, js: js, base: base, meshCanvas: meshCanvas,
      css: (props ? props + '\n\n' : '') + S + ' {\n' + decl + '}' + (keyframes ? '\n\n' + keyframes : '') + (reduce ? '\n\n' + reduce : '') };
  }
  function cursorJS(S, angle) {
    return '/* Moves the gradient with the pointer. Respects reduced motion. */\n(function () {\n  var els = document.querySelectorAll(' + JSON.stringify(S) + ');\n  if (!els.length || matchMedia("(prefers-reduced-motion: reduce)").matches) return;\n  addEventListener("pointermove", function (e) {\n    els.forEach(function (el) {\n      var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 100, y = (e.clientY - r.top) / r.height * 100;\n' +
      (angle ? '      el.style.setProperty("--cg-pointer", Math.round(Math.atan2(y - 50, x - 50) * 180 / Math.PI + 90) + "deg");\n' : '      el.style.setProperty("--cg-x", x.toFixed(1) + "%");\n      el.style.setProperty("--cg-y", y.toFixed(1) + "%");\n') + '    });\n  }, { passive: true });\n})();';
  }
  function scrollJS(S) {
    return '/* Links the gradient to scroll progress (0 at the top, 1 at the bottom). */\n(function () {\n  var els = document.querySelectorAll(' + JSON.stringify(S) + ');\n  if (!els.length) return;\n  function update() {\n    var max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? scrollY / max : 0;\n    els.forEach(function (el) { el.style.setProperty("--cg-scroll", p.toFixed(4)); });\n  }\n  addEventListener("scroll", update, { passive: true });\n  update();\n})();';
  }

  /* ---------- SVG export (linear, radial, CSS mesh; conic has no SVG equivalent) ---------- */
  function svg(input, w, h) {
    var g = normalize(input); w = w || 1200; h = h || 800;
    if (g.type === 'conic' || g.repeat || (g.type === 'mesh' && g.mesh.mode === 'canvas')) return null;
    function stopsSVG(st) { return st.map(function (s) { var c = C.parse(s.c); return '<stop offset="' + round(s.p, 2) + '%" stop-color="' + C.hex(c) + '"' + (c.a < 1 ? ' stop-opacity="' + round(c.a, 3) + '"' : '') + '/>'; }).join(''); }
    var defs = '', body = '';
    if (g.type === 'linear') {
      var a = g.angle * Math.PI / 180, sx = Math.sin(a), sy = -Math.cos(a), len = Math.abs(w * Math.sin(a)) + Math.abs(h * Math.cos(a));
      defs = '<linearGradient id="g" gradientUnits="userSpaceOnUse" x1="' + round(w / 2 - sx * len / 2, 2) + '" y1="' + round(h / 2 - sy * len / 2, 2) + '" x2="' + round(w / 2 + sx * len / 2, 2) + '" y2="' + round(h / 2 + sy * len / 2, 2) + '">' + stopsSVG(cssStops(g)) + '</linearGradient>';
      body = '<rect width="100%" height="100%" fill="url(#g)"/>';
    } else if (g.type === 'radial') {
      var cx = g.cx / 100 * w, cy = g.cy / 100 * h, dx = Math.max(cx, w - cx), dy = Math.max(cy, h - cy), nx = Math.min(cx, w - cx), ny = Math.min(cy, h - cy), rx, ry;
      if (g.shape === 'circle') { rx = ry = g.size === 'closest-side' ? Math.min(nx, ny) : g.size === 'farthest-side' ? Math.max(dx, dy) : g.size === 'closest-corner' ? Math.hypot(nx, ny) : Math.hypot(dx, dy); }
      else { var f = /corner/.test(g.size) ? Math.SQRT2 : 1, far = /farthest/.test(g.size); rx = (far ? dx : nx) * f; ry = (far ? dy : ny) * f; }
      defs = '<radialGradient id="g" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(' + round(cx, 2) + ' ' + round(cy, 2) + ') scale(' + round(rx, 2) + ' ' + round(ry, 2) + ')">' + stopsSVG(cssStops(g)) + '</radialGradient>';
      body = '<rect width="100%" height="100%" fill="url(#g)"/>';
    } else {
      body = '<rect width="100%" height="100%" fill="' + g.mesh.base + '"/>';
      g.mesh.points.forEach(function (p, i) {
        var cx2 = p.x / 100 * w, cy2 = p.y / 100 * h, R = Math.hypot(Math.max(cx2, w - cx2), Math.max(cy2, h - cy2)) * p.r / 100;
        defs += '<radialGradient id="m' + i + '" gradientUnits="userSpaceOnUse" cx="' + round(cx2, 1) + '" cy="' + round(cy2, 1) + '" r="' + round(R, 1) + '"><stop offset="0" stop-color="' + p.c + '" stop-opacity="' + p.a + '"/><stop offset=".35" stop-color="' + p.c + '" stop-opacity="' + round(p.a * 0.55, 3) + '"/><stop offset="1" stop-color="' + p.c + '" stop-opacity="0"/></radialGradient>';
        body += '<rect width="100%" height="100%" fill="url(#m' + i + ')"/>';
      });
      if (g.mesh.blur) { defs += '<filter id="b" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="' + g.mesh.blur + '"/></filter>'; body = '<g filter="url(#b)">' + body + '</g>'; }
    }
    if (g.noise > 0) { defs += '<filter id="n"><feTurbulence type="fractalNoise" baseFrequency="' + g.grain + '" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>'; body += '<rect width="100%" height="100%" filter="url(#n)" opacity="' + round(g.noise / 100, 3) + '" style="mix-blend-mode:overlay"/>'; }
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' + (defs ? '<defs>' + defs + '</defs>' : '') + body + '</svg>';
  }

  /* ---------- all code exports ---------- */
  function slug(s) { return String(s || 'gradient').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'gradient'; }
  function tailwind(b) {
    if (b.meshCanvas || b.js || b.keyframes || b.base) return null;
    if (b.images.length !== 1 || /url\(/.test(b.images[0])) return null;
    return 'bg-[' + b.images[0].replace(/\s*,\s*/g, ',').replace(/ /g, '_') + ']';
  }
  function exports(input) {
    var g = normalize(input), name = slug(g.name), cls = 'cg-' + name, b = build(g, '.' + cls), st = sortedStops(g);
    var main = b.images.slice(b.cfg.noise > 0 ? 1 : 0).join(', ');
    var vars = ':root {\n' + (g.type === 'mesh' ? '  --' + name + '-base: ' + g.mesh.base + ';\n' + g.mesh.points.map(function (p, i) { return '  --' + name + '-' + (i + 1) + ': ' + C.css(p.c, p.a) + ';'; }).join('\n') : st.map(function (s, i) { return '  --' + name + '-' + (i + 1) + ': ' + C.css(s.c, s.a) + ';'; }).join('\n')) + '\n  --' + name + ': ' + (b.base ? b.base + ' ' : '') + main.replace(/\n\s*/g, ' ') + ';\n}';
    var textCSS = (b.props ? b.props + '\n\n' : '') + '.' + cls + '-text {\n' + b.decl.replace('  background-color: ' + b.base + ';\n', '').replace(/  filter: blur\([^)]*\);\n  transform: scale\([^)]*\);\n/, '') + '  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n  -webkit-text-fill-color: transparent;\n}' + (b.keyframes ? '\n\n' + b.keyframes : '') + (b.reduce ? '\n\n' + b.reduce.replace(b.selector, '.' + cls + '-text') : '');
    var borderImg = main.replace(/\n\s*/g, ' ');
    var borderCSS = (b.props ? b.props + '\n\n' : '') + '.' + cls + '-border {\n  border: 3px solid transparent;\n  border-radius: 16px;\n  background:\n    linear-gradient(#151719, #151719) padding-box,\n    ' + (b.base ? 'linear-gradient(' + b.base + ', ' + b.base + ') border-box, ' : '') + borderImg.split('), ').join(') border-box, ') + ' border-box;\n' + (/animation:/.test(b.decl) && g.anim.kind === 'rotate' ? '  animation: cg-rotate ' + g.anim.dur + 's linear infinite;\n' : '') + '}' + (g.anim.kind === 'rotate' ? '\n\n' + b.keyframes + '\n\n@media (prefers-reduced-motion: reduce) {\n  .' + cls + '-border { animation: none; }\n}' : '');
    var html = '<div class="' + cls + '" role="img" aria-label="' + g.name.replace(/"/g, '') + ' gradient"></div>';
    var htmlCSS = b.css.replace(b.selector + ' {', b.selector + ' {\n  min-height: 100vh;') ;
    var jsonText = JSON.stringify(g, null, 2);
    var react = 'export function ' + name.replace(/(^|-)([a-z0-9])/g, function (m0, a, c) { return c.toUpperCase(); }).replace(/^\d/, 'G$&') + 'Gradient({ children, style }) {\n  return (\n    <div\n      style={{\n' + (b.base ? '        backgroundColor: ' + JSON.stringify(b.base) + ',\n' : '') + '        backgroundImage: ' + JSON.stringify(b.images.join(', ').replace(/\n\s*/g, ' ')) + ',\n' + (/background-size/.test(b.decl) ? '        backgroundSize: ' + JSON.stringify((b.decl.match(/background-size: ([^;]+);/) || [])[1]) + ',\n        backgroundRepeat: ' + JSON.stringify((b.decl.match(/background-repeat: ([^;]+);/) || [])[1]) + ',\n' : '') + (/background-blend-mode/.test(b.decl) ? '        backgroundBlendMode: ' + JSON.stringify((b.decl.match(/background-blend-mode: ([^;]+);/) || [])[1]) + ',\n' : '') + '        minHeight: 320,\n        ...style,\n      }}\n    >\n      {children}\n    </div>\n  );\n}' + (b.keyframes || b.js ? '\n\n/* This gradient is animated or interactive: add the keyframes from the CSS tab to your stylesheet' + (b.js ? ' and run the JavaScript tab once on the client (for example in a useEffect)' : '') + '. */' : '');
    return {
      name: name, cls: cls, build: b,
      css: b.css, background: 'background: ' + (b.base ? b.base + ' ' : '') + main.replace(/\n\s*/g, ' ') + ';', image: 'background-image: ' + main.replace(/\n\s*/g, ' ') + ';',
      vars: vars, text: textCSS, border: borderCSS, keyframes: (b.props ? b.props + '\n\n' : '') + (b.keyframes || '/* No animation: choose one in the Motion panel. */'), js: b.js,
      html: html, htmlCSS: htmlCSS, svg: svg(g), json: jsonText, tailwind: tailwind(b), react: react,
      palette: (g.type === 'mesh' ? g.mesh.points.map(function (p) { return p.c; }) : st.map(function (s) { return s.c; })),
      method: b.meshCanvas ? 'canvas' : b.js ? 'css+js' : 'css'
    };
  }
  /* A whole HTML page (preview in Playground, download). */
  function page(input, content) {
    var e = exports(input), b = e.build;
    return { name: e.name, html: '<main class="' + e.cls + ' cg-page">\n' + (content || '  <h1>' + input.name + '</h1>') + '\n</main>', css: b.css.replace(b.selector + ' {', b.selector + ' {\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n  color: #fff;\n  font-family: system-ui, sans-serif;') + (b.meshCanvas ? '\n.cg-page { position: relative; }\n.cg-page canvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: -1; }' : ''), js: b.js };
  }

  /* ---------- generation ---------- */
  function spread(colors) { return colors.map(function (c, i) { return { c: C.hex(c), a: 1, p: colors.length === 1 ? 0 : round(i / (colors.length - 1) * 100, 1) }; }); }
  function keepLocked(prev, fresh) {
    if (!prev) return fresh;
    var locked = prev.stops.filter(function (s) { return s.lock; });
    if (!locked.length) return fresh;
    var out = fresh.stops.map(function (s, i) { var L = prev.stops[i]; return L && L.lock ? clone(L) : s; });
    locked.forEach(function (L) { if (!out.some(function (s) { return s.lock && s.c === L.c && s.p === L.p; })) out.push(clone(L)); });
    fresh.stops = out.slice(0, 12);
    if (fresh.type === 'mesh') fresh.mesh.points = fresh.mesh.points.map(function (p, i) { var q = prev.mesh && prev.mesh.points[i]; return q && q.lock ? clone(q) : p; });
    return fresh;
  }
  var GEN_KINDS = { random: 'Random beautiful', complementary: 'Complementary', analogous: 'Analogous', triadic: 'Triadic', monochromatic: 'Monochromatic', pastel: 'Pastel', 'high-contrast': 'High contrast', soft: 'Soft', dark: 'Dark', vibrant: 'Vibrant', brand: 'From my brand colours' };
  function generate(kind, opt) {
    opt = opt || {}; var seed = opt.seed || C.newSeed(), r = C.rng(seed + ':' + kind), base = opt.base && C.valid(opt.base) ? C.hex(opt.base) : C.randomPalette(seed, 1, 'balanced')[0];
    var n = opt.count || r.pick([2, 3, 3, 4]), colors;
    switch (kind) {
      case 'complementary': colors = C.harmony(base, 'complementary', Math.max(2, n), { seed: seed }); break;
      case 'analogous': colors = C.harmony(base, 'analogous', Math.max(3, n), { seed: seed }); break;
      case 'triadic': colors = C.harmony(base, 'triadic', 3, { seed: seed }); break;
      case 'monochromatic': colors = C.harmony(base, 'monochromatic', Math.max(3, n), { seed: seed }); break;
      case 'high-contrast': colors = C.harmony(base, 'high-contrast', 2, { seed: seed }); break;
      case 'pastel': case 'soft': case 'dark': case 'vibrant': colors = C.harmony(base, r.pick(['analogous', 'complementary', 'split']), Math.max(2, n), { seed: seed, mood: kind === 'soft' ? 'soft' : kind, keepBase: false }); break;
      case 'brand': colors = (opt.brand && opt.brand.length ? opt.brand : ['#B9F36B', '#A78BFA', '#151719']).slice(0, 4).map(C.hex); if (colors.length < 2) colors.push(C.hex(C.adjust(colors[0], { h: 40, l: -0.1 }))); break;
      default: colors = C.randomPalette(seed, n, r.pick(['balanced', 'vibrant', 'soft', 'balanced', 'neon', 'dark']));
    }
    var type = opt.type || r.pick(['linear', 'linear', 'linear', 'radial', 'conic', 'mesh']);
    var g = normalize({ name: opt.name || GEN_KINDS[kind] || 'Generated', type: type, angle: r.pick([45, 90, 120, 135, 160, 180, 210, 225, 315]), cx: r.pick([50, 50, 30, 70]), cy: r.pick([50, 0, 30, 100]), shape: r.pick(['ellipse', 'circle']), interp: kind === 'high-contrast' ? 'srgb' : 'oklab', stops: spread(colors), noise: 0 });
    if (type === 'mesh') { g.mesh.base = C.hex(C.adjust(colors[colors.length - 1], { l: -0.35, c: 0.6 })); g.mesh.points = meshFromStops(g.stops, seed); }
    if (type === 'conic') { g.stops.push({ c: g.stops[0].c, a: 1, p: 100 }); g.stops = spread(g.stops.map(function (s) { return s.c; })); }
    g.seed = seed;
    return keepLocked(opt.prev, g);
  }
  /* Named gradient styles: real configurations, not labels. */
  var STYLES = {
    'multi-stop': 'Multi-stop', aurora: 'Aurora', blurred: 'Blurred', grainy: 'Grainy', glass: 'Glass', metallic: 'Metallic', iridescent: 'Iridescent', holographic: 'Holographic', neon: 'Neon',
    spotlight: 'Spotlight', duotone: 'Duotone', pastel: 'Pastel', monochromatic: 'Monochromatic', cinematic: 'Cinematic', organic: 'Organic', mesh: 'Mesh (layered radial)', 'mesh-canvas': 'Mesh (true point blend)'
  };
  function style(kind, opt) {
    opt = opt || {}; var seed = opt.seed || C.newSeed(), r = C.rng(seed + kind), base = opt.base && C.valid(opt.base) ? C.hex(opt.base) : C.randomPalette(seed, 1, 'vibrant')[0], p = C.toOklch(base), H = p.H, F = C.fromOklch, g;
    switch (kind) {
      case 'multi-stop': g = { type: 'linear', angle: r.pick([100, 135, 160]), stops: spread(C.randomPalette(seed, 6, 'balanced')) }; break;
      case 'aurora': g = { type: 'mesh', mesh: { base: F(0.16, 0.05, H + 200), blur: 30, points: [{ x: 15, y: 30, c: F(0.78, 0.2, H), r: 70 }, { x: 55, y: 15, c: F(0.7, 0.18, H + 50), r: 60 }, { x: 85, y: 40, c: F(0.65, 0.2, H + 110), r: 65 }, { x: 40, y: 75, c: F(0.6, 0.15, H + 160), a: 0.8, r: 55 }] }, anim: { kind: 'drift', dur: 18, ease: 'ease-in-out', dir: 'alternate', amount: 40 }, stops: spread([F(0.78, 0.2, H), F(0.7, 0.18, H + 50)]) }; break;
      case 'blurred': g = { type: 'mesh', mesh: { base: F(0.94, 0.02, H), blur: 50, points: [{ x: 25, y: 30, c: F(0.75, 0.16, H), r: 60 }, { x: 75, y: 35, c: F(0.78, 0.14, H + 70), r: 55 }, { x: 50, y: 80, c: F(0.72, 0.15, H - 60), r: 60 }] }, stops: spread([base, F(0.78, 0.14, H + 70)]) }; break;
      case 'grainy': g = { type: 'linear', angle: r.pick([20, 135, 200]), noise: 38, grain: 0.9, stops: spread(C.harmony(base, 'analogous', 3, { seed: seed, mood: 'vibrant' })) }; break;
      case 'glass': g = { type: 'linear', angle: 135, interp: 'srgb', stops: [{ c: '#FFFFFF', a: 0.42, p: 0 }, { c: '#FFFFFF', a: 0.1, p: 45 }, { c: F(0.85, 0.08, H), a: 0.18, p: 100 }] }; break;
      case 'metallic': { var m1 = F(0.92, 0.02, H), m2 = F(0.55, 0.03, H), m3 = F(0.78, 0.03, H), m4 = F(0.38, 0.03, H); g = { type: 'linear', angle: 115, interp: 'srgb', stops: [{ c: m2, p: 0 }, { c: m1, p: 18 }, { c: m4, p: 36 }, { c: m3, p: 52 }, { c: m1, p: 64 }, { c: m2, p: 82 }, { c: m3, p: 100 }] }; break; }
      case 'iridescent': g = { type: 'conic', angle: r.range(0, 360), cx: 35, cy: 40, interp: 'oklch', noise: 10, stops: spread([F(0.88, 0.09, H), F(0.86, 0.1, H + 70), F(0.9, 0.08, H + 150), F(0.85, 0.11, H + 230), F(0.88, 0.09, H)]) }; break;
      case 'holographic': g = { type: 'linear', angle: 120, repeat: true, repeatSize: 60, interp: 'oklch', stops: spread([F(0.86, 0.12, 330), F(0.88, 0.12, 60), F(0.9, 0.1, 160), F(0.84, 0.12, 250), F(0.86, 0.12, 330)]), anim: { kind: 'hue', dur: 10, ease: 'linear', dir: 'alternate', amount: 25 } }; break;
      case 'neon': g = { type: 'radial', shape: 'ellipse', cx: 50, cy: 110, size: 'farthest-side', interp: 'oklch', stops: [{ c: F(0.85, 0.26, H), p: 0 }, { c: F(0.55, 0.25, H + 40), p: 35 }, { c: F(0.2, 0.08, H + 60), p: 75 }, { c: '#0B0B12', p: 100 }] }; break;
      case 'spotlight': g = { type: 'radial', shape: 'ellipse', cx: 50, cy: 0, size: 'farthest-corner', stops: [{ c: F(0.95, 0.03, H), a: 0.9, p: 0 }, { c: F(0.45, 0.08, H), p: 35 }, { c: F(0.14, 0.02, H), p: 75 }] }; break;
      case 'duotone': g = { type: 'linear', angle: 160, interp: 'oklab', stops: spread([F(0.35, 0.16, H), F(0.85, 0.15, H + 150)]) }; break;
      case 'pastel': g = { type: 'linear', angle: 135, interp: 'oklch', stops: spread(C.harmony(base, 'analogous', 3, { seed: seed, mood: 'pastel', keepBase: false })) }; break;
      case 'monochromatic': g = { type: 'linear', angle: 180, stops: spread(C.harmony(base, 'monochromatic', 4, { seed: seed })) }; break;
      case 'cinematic': g = { type: 'radial', shape: 'ellipse', cx: 30, cy: 35, size: 'farthest-corner', noise: 14, stops: [{ c: F(0.75, 0.13, 60), p: 0 }, { c: F(0.42, 0.09, 40), p: 30 }, { c: F(0.26, 0.06, 220), p: 65 }, { c: F(0.12, 0.03, 230), p: 100 }] }; break;
      case 'organic': g = { type: 'mesh', mesh: { base: F(0.9, 0.03, 85), blur: 10, points: [{ x: 20, y: 25, c: F(0.7, 0.1, 140), r: 60 }, { x: 80, y: 30, c: F(0.78, 0.09, 85), r: 55 }, { x: 60, y: 80, c: F(0.6, 0.08, 40), r: 60 }, { x: 15, y: 80, c: F(0.75, 0.07, 110), r: 45 }] }, noise: 12, stops: spread([F(0.7, 0.1, 140), F(0.78, 0.09, 85)]) }; break;
      case 'mesh-canvas': g = generate('random', { seed: seed, type: 'mesh' }); g.mesh.mode = 'canvas'; break;
      default: g = generate('random', { seed: seed, type: 'mesh' });
    }
    g.name = opt.name || STYLES[kind] || 'Style'; g.seed = seed;
    return keepLocked(opt.prev, normalize(g));
  }
  function variations(g, count, seed) {
    g = normalize(g); var r = C.rng(seed || 'var'), out = [];
    for (var i = 0; i < (count || 6); i++) {
      var v = clone(g), mode = i % 3;
      if (mode === 0) { var shift = r.range(20, 340); v.stops.forEach(function (s) { if (!s.lock) s.c = C.hex(C.adjust(s.c, { h: shift })); }); v.mesh.points.forEach(function (p) { if (!p.lock) p.c = C.hex(C.adjust(p.c, { h: shift })); }); }
      if (mode === 1) { v.angle = (v.angle + r.pick([45, 90, 135, 180])) % 360; v.cx = r.pick([20, 50, 80]); v.cy = r.pick([0, 50, 100]); v.mesh.points.forEach(function (p) { if (!p.lock) { p.x = round(r.range(5, 95), 1); p.y = round(r.range(5, 95), 1); } }); }
      if (mode === 2) { var l = r.range(-0.18, 0.18), cm = r.range(0.6, 1.4); v.stops.forEach(function (s) { if (!s.lock) s.c = C.hex(C.adjust(s.c, { l: l, c: cm })); }); v.mesh.points.forEach(function (p) { if (!p.lock) p.c = C.hex(C.adjust(p.c, { l: l, c: cm })); }); if (r.chance(0.4)) v.type = r.pick(['linear', 'radial', 'conic']); }
      v.name = g.name + ' · variation ' + (i + 1);
      out.push(normalize(v));
    }
    return out;
  }
  /* Image palette -> gradient suggestions */
  function fromPalette(colors, opt) {
    opt = opt || {}; colors = colors.map(function (c) { return c.color || c; });
    var byL = colors.slice().sort(function (a, b) { return C.toOklch(b).L - C.toOklch(a).L; });
    var list = [
      normalize({ name: 'Image · two colour', type: 'linear', angle: 135, stops: spread([byL[0], byL[byL.length - 1]]) }),
      normalize({ name: 'Image · three colour', type: 'linear', angle: 180, stops: spread(colors.slice(0, 3)) }),
      normalize({ name: 'Image · full palette', type: 'linear', angle: 100, stops: spread(byL) }),
      normalize({ name: 'Image · radial glow', type: 'radial', cx: 50, cy: 30, stops: spread([byL[0], colors[1] || byL[0], byL[byL.length - 1]]) })
    ];
    var mesh = normalize({ name: 'Image · mesh', type: 'mesh', stops: spread(colors.slice(0, 2)), mesh: { base: byL[byL.length - 1], blur: 16, points: [] } });
    mesh.mesh.points = meshFromStops(spread(colors.slice(0, 5)), 'img');
    list.push(mesh);
    return list;
  }

  /* ---------- presets (data lives in content/gradient-presets.js) ---------- */
  function presetToConfig(p) {
    /* compact preset: {id, n, cat, t, a, s:[colours], pos?, cx, cy, shape, noise, anim, mesh:[[x,y,colour,r]], base, interp, rep} */
    var stops = p.s.map(function (c, i) { var parsed = C.parse(c); return { c: C.hex(parsed), a: parsed ? parsed.a : 1, p: p.pos ? p.pos[i] : round(i / (p.s.length - 1) * 100, 1) }; });
    var g = { name: p.n, type: p.t || 'linear', angle: p.a == null ? 135 : p.a, cx: p.cx, cy: p.cy, shape: p.shape, size: p.size, stops: stops, interp: p.interp || 'oklab', noise: p.noise || 0, repeat: !!p.rep, repeatSize: p.rep || 25 };
    if (p.mesh) g.mesh = { base: p.base || '#111111', blur: p.blur || 0, points: p.mesh.map(function (m) { return { x: m[0], y: m[1], c: m[2], r: m[3] || 55, a: m[4] == null ? 1 : m[4] }; }) };
    if (p.anim) g.anim = { kind: p.anim[0], dur: p.anim[1] || 10, ease: p.anim[2] || 'ease-in-out', dir: p.anim[3] || 'alternate', amount: p.anim[4] || 50 };
    var out = normalize(g); out.preset = p.id; return out;
  }
  function presetId(p) { return p.id || slug(p.n); }

  return {
    DEFAULT: DEFAULT, TYPES: TYPES, INTERP: INTERP, SIZES: SIZES, EASE: EASE, DIRS: DIRS, ANIMS: ANIMS, ANIM_FOR: ANIM_FOR, GEN_KINDS: GEN_KINDS, STYLES: STYLES,
    normalize: normalize, sortedStops: sortedStops, cssStops: cssStops, paints: paints, build: build, exports: exports, page: page, svg: svg,
    generate: generate, style: style, variations: variations, fromPalette: fromPalette, meshFromStops: meshFromStops, noisePaint: noisePaint,
    presetToConfig: presetToConfig, presetId: presetId, slug: slug, clone: clone
  };
});
