/* Codely Studio — paint model shared by Gradient Maker and Background Maker.
   A "paint" is one CSS background image described as data:
     {kind:'linear', angle, stops, repeating}  {kind:'radial', shape, size, at, stops, repeating}
     {kind:'conic', from, at, stops, repeating}  {kind:'svg', svg}
   plus optional tiling: tile:[w,h] (px), pos:[x,y] (px), blend (background-blend-mode).
   Stops: [{c: css colour, p: number, u: '%' | 'px' | 'deg'}].
   toCSS() turns paints into background-* declarations. render() draws the SAME paints into a
   2D canvas (browser only) so PNG/JPEG/WebP exports match the CSS preview. */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelyPaint = m;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  function n(v, d) { v = Math.round(+v * Math.pow(10, d == null ? 2 : d)) / Math.pow(10, d == null ? 2 : d); return v === 0 ? 0 : v; }
  function stopsCSS(stops, unit) {
    return stops.map(function (s) { return s.c + (s.p == null ? '' : ' ' + n(s.p) + (s.u || unit || '%')); }).join(', ');
  }
  function at(a) { a = a || [50, 50]; return n(a[0]) + (a[2] || '%') + ' ' + n(a[1]) + (a[2] || '%'); }
  function svgURL(svg) { return 'url("data:image/svg+xml,' + encodeURIComponent(svg).replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29') + '")'; }
  function imageCSS(p) {
    var rep = p.repeating ? 'repeating-' : '';
    if (p.kind === 'linear') return rep + 'linear-gradient(' + n(p.angle == null ? 180 : p.angle) + 'deg, ' + stopsCSS(p.stops) + ')';
    if (p.kind === 'radial') {
      var size = Array.isArray(p.size) ? (p.shape === 'circle' ? n(p.size[0]) + 'px' : n(p.size[0]) + 'px ' + n(p.size[1]) + 'px') : (p.size || 'farthest-corner');
      return rep + 'radial-gradient(' + (p.shape || 'ellipse') + ' ' + size + ' at ' + at(p.at) + ', ' + stopsCSS(p.stops) + ')';
    }
    if (p.kind === 'conic') return rep + 'conic-gradient(from ' + n(p.from || 0) + 'deg at ' + at(p.at) + ', ' + stopsCSS(p.stops) + ')';
    if (p.kind === 'svg') return svgURL(p.svg);
    if (p.kind === 'image') return 'url("' + p.src + '")';
    return 'none';
  }
  /* -> {image, size, position, repeat, blend} (each a comma list, first = top) */
  function toCSS(paints) {
    paints = paints || [];
    var any = function (f) { return paints.some(f); };
    var out = {
      image: paints.map(imageCSS).join(', '),
      size: paints.map(function (p) { return p.tile ? n(p.tile[0]) + 'px ' + n(p.tile[1]) + 'px' : p.cover ? 'cover' : '100% 100%'; }).join(', '),
      position: paints.map(function (p) { return p.pos ? n(p.pos[0]) + 'px ' + n(p.pos[1]) + 'px' : p.cover ? 'center' : '0 0'; }).join(', '),
      repeat: paints.map(function (p) { return p.tile ? 'repeat' : 'no-repeat'; }).join(', ')
    };
    if (any(function (p) { return p.blend && p.blend !== 'normal'; })) out.blend = paints.map(function (p) { return p.blend || 'normal'; }).join(', ');
    return out;
  }
  function declarations(paints, indent) {
    var c = toCSS(paints), i = indent || '  ';
    if (!paints || !paints.length) return '';
    var s = i + 'background-image: ' + c.image + ';\n';
    var simple = paints.length === 1 && !paints[0].tile && !paints[0].cover && paints[0].kind !== 'svg' && paints[0].kind !== 'image';
    if (!simple) s += i + 'background-size: ' + c.size + ';\n' + i + 'background-position: ' + c.position + ';\n' + i + 'background-repeat: ' + c.repeat + ';\n';
    if (c.blend) s += i + 'background-blend-mode: ' + c.blend + ';\n';
    return s;
  }

  /* ===================== canvas rendering (browser) ===================== */
  function parseColor(c) {
    if (typeof CodelyColorRef !== 'undefined' && CodelyColorRef) return CodelyColorRef.parse(c);
    var C = (typeof self !== 'undefined' && self.CodelyColor) || (typeof require === 'function' ? safeRequire('./color.js') : null);
    return C ? C.parse(c) : null;
  }
  var CodelyColorRef = null;
  function safeRequire(p) { try { return require(p); } catch (e) { return null; } }
  function rgba(c) { var o = parseColor(c) || { r: 0, g: 0, b: 0, a: 0 }; return 'rgba(' + Math.round(o.r) + ',' + Math.round(o.g) + ',' + Math.round(o.b) + ',' + o.a + ')'; }
  function colorAt(stops, x) { /* stops: [{x, col:{r,g,b,a}}] sorted */
    if (x <= stops[0].x) return stops[0].col;
    for (var i = 1; i < stops.length; i++) if (x <= stops[i].x) { var a = stops[i - 1], b = stops[i], t = b.x === a.x ? 1 : (x - a.x) / (b.x - a.x); return { r: a.col.r + (b.col.r - a.col.r) * t, g: a.col.g + (b.col.g - a.col.g) * t, b: a.col.b + (b.col.b - a.col.b) * t, a: a.col.a + (b.col.a - a.col.a) * t }; }
    return stops[stops.length - 1].col;
  }
  /* Resolve CSS stop positions to absolute lengths (fill missing like CSS), returns [{x, col}] */
  function resolve(stops, len) {
    var out = stops.map(function (s) { var x = s.p == null ? null : (s.u === 'px' ? s.p : s.u === 'deg' ? s.p / 360 * len : s.p / 100 * len); return { x: x, col: parseColor(s.c) || { r: 0, g: 0, b: 0, a: 0 } }; });
    if (out.length && out[0].x == null) out[0].x = 0;
    if (out.length && out[out.length - 1].x == null) out[out.length - 1].x = len;
    for (var i = 1; i < out.length; i++) if (out[i].x != null && out[i].x < out[i - 1].x) out[i].x = out[i - 1].x; /* CSS: never go backwards */
    for (i = 1; i < out.length - 1; i++) if (out[i].x == null) { var j = i; while (out[j].x == null) j++; var a = out[i - 1].x, b = out[j].x; for (var k = i; k < j; k++) out[k].x = a + (b - a) * (k - i + 1) / (j - i + 1); }
    return out;
  }
  /* Turn resolved stops into canvas colour stops over [0,len], repeating if needed */
  function addStops(g, res, len, repeating) {
    var list = res;
    if (repeating && res.length > 1) {
      var first = res[0].x, period = res[res.length - 1].x - first;
      if (period > 0.5) {
        list = [];
        var k0 = Math.floor((0 - first) / period) - 1, k1 = Math.ceil((len - first) / period) + 1;
        if (k1 - k0 > 4000) k1 = k0 + 4000;
        for (var k = k0; k <= k1; k++) res.forEach(function (s) { list.push({ x: s.x + k * period, col: s.col }); });
      }
    }
    var pts = [{ x: 0, col: colorAt(list, 0) }];
    list.forEach(function (s) { if (s.x > 0 && s.x < len) pts.push(s); });
    pts.push({ x: len, col: colorAt(list, len) });
    pts.forEach(function (s) { var c = s.col; g.addColorStop(Math.min(1, Math.max(0, s.x / len)), 'rgba(' + Math.round(c.r) + ',' + Math.round(c.g) + ',' + Math.round(c.b) + ',' + Math.max(0, Math.min(1, c.a)) + ')'); });
  }
  function pt(a, w, h) { a = a || [50, 50]; return a[2] === 'px' ? [a[0], a[1]] : [a[0] / 100 * w, a[1] / 100 * h]; }
  function drawGradient(ctx, p, w, h) {
    var g, i;
    if (p.kind === 'linear') {
      var ang = (p.angle == null ? 180 : p.angle) * Math.PI / 180, sx = Math.sin(ang), sy = -Math.cos(ang);
      var len = Math.abs(w * Math.sin(ang)) + Math.abs(h * Math.cos(ang)) || 1;
      g = ctx.createLinearGradient(w / 2 - sx * len / 2, h / 2 - sy * len / 2, w / 2 + sx * len / 2, h / 2 + sy * len / 2);
      addStops(g, resolve(p.stops, len), len, p.repeating);
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); return;
    }
    if (p.kind === 'radial') {
      var c = pt(p.at, w, h), rx, ry, dx = Math.max(c[0], w - c[0]), dy = Math.max(c[1], h - c[1]), nx = Math.min(c[0], w - c[0]), ny = Math.min(c[1], h - c[1]);
      var circle = p.shape === 'circle', sz = p.size || 'farthest-corner';
      if (Array.isArray(sz)) { rx = sz[0]; ry = circle ? sz[0] : (sz[1] == null ? sz[0] : sz[1]); }
      else if (circle) { rx = ry = sz === 'closest-side' ? Math.min(nx, ny) : sz === 'farthest-side' ? Math.max(dx, dy) : sz === 'closest-corner' ? Math.sqrt(nx * nx + ny * ny) : Math.sqrt(dx * dx + dy * dy); }
      else { if (sz === 'closest-side') { rx = nx; ry = ny; } else if (sz === 'farthest-side') { rx = dx; ry = dy; } else if (sz === 'closest-corner') { rx = nx * Math.SQRT2; ry = ny * Math.SQRT2; } else { rx = dx * Math.SQRT2; ry = dy * Math.SQRT2; } }
      rx = Math.max(rx, 0.01); ry = Math.max(ry, 0.01);
      ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(1, ry / rx);
      var span = Math.max(w, h) * 3;
      g = ctx.createRadialGradient(0, 0, 0, 0, 0, span);
      var res = resolve(p.stops, rx).map(function (s) { return { x: s.x, col: s.col }; });
      addStops(g, res, span, p.repeating);
      ctx.fillStyle = g; ctx.fillRect(-span, -span * rx / ry, span * 2, span * 2 * rx / ry); ctx.restore(); return;
    }
    if (p.kind === 'conic') {
      var cc = pt(p.at, w, h), start = ((p.from || 0) - 90) * Math.PI / 180;
      var cres = resolve(p.stops.map(function (s) { return { c: s.c, p: s.p, u: s.u === 'deg' ? 'deg' : '%' }; }), 360);
      if (ctx.createConicGradient) { g = ctx.createConicGradient(start, cc[0], cc[1]); addStops(g, cres, 360, p.repeating); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); return; }
      var R = Math.sqrt(w * w + h * h); /* fallback: 720 thin wedges */
      var gg = { addColorStop: function () {} }, list = [];
      gg.addColorStop = function (o, col) { list.push({ x: o * 360, css: col }); };
      addStops(gg, cres, 360, p.repeating);
      for (i = 0; i < 720; i++) {
        var a0 = start + i / 720 * Math.PI * 2, a1 = start + (i + 1.5) / 720 * Math.PI * 2, deg = i / 2, col = list[0].css;
        for (var j = 0; j < list.length; j++) if (list[j].x <= deg) col = list[j].css;
        ctx.beginPath(); ctx.moveTo(cc[0], cc[1]); ctx.arc(cc[0], cc[1], R, a0, a1); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
      }
    }
  }
  function loadSVG(svg) {
    return new Promise(function (res) {
      if (typeof Image === 'undefined') return res(null);
      var img = new Image();
      img.onload = function () { res(img); };
      img.onerror = function () { res(null); };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
  }
  function loadSrc(src) { return new Promise(function (res) { var img = new Image(); img.onload = function () { res(img); }; img.onerror = function () { res(null); }; img.src = src; }); }
  function mk(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
  /* Draw one paint (tiled or not) onto ctx covering w x h. scale = export px per CSS px. */
  function drawPaint(ctx, p, w, h, scale) {
    scale = scale || 1;
    var needsImg = p.kind === 'svg' || p.kind === 'image';
    var ready = needsImg ? (p.kind === 'svg' ? loadSVG(p.svg) : loadSrc(p.src)) : Promise.resolve(null);
    return ready.then(function (img) {
      ctx.save();
      if (p.blend && p.blend !== 'normal') ctx.globalCompositeOperation = p.blend;
      if (p.tile) {
        var tw = p.tile[0] * scale, th = p.tile[1] * scale, tc = mk(tw, th), tx = tc.getContext('2d');
        if (img) tx.drawImage(img, 0, 0, tc.width, tc.height); else drawGradient(tx, p, tc.width, tc.height);
        var pat = ctx.createPattern(tc, 'repeat');
        var ox = (p.pos ? p.pos[0] : 0) * scale, oy = (p.pos ? p.pos[1] : 0) * scale;
        if (pat.setTransform && typeof DOMMatrix !== 'undefined') pat.setTransform(new DOMMatrix().translate(ox, oy).scale(tw / tc.width, th / tc.height));
        ctx.fillStyle = pat; ctx.fillRect(0, 0, w, h);
      } else if (img) {
        if (p.cover) { var s = Math.max(w / img.width, h / img.height); ctx.drawImage(img, (w - img.width * s) / 2, (h - img.height * s) / 2, img.width * s, img.height * s); }
        else ctx.drawImage(img, 0, 0, w, h);
      } else {
        /* stops in px scale with export size */
        var sp = scale === 1 ? p : JSON.parse(JSON.stringify(p));
        if (scale !== 1) { sp.stops.forEach(function (s) { if (s.u === 'px') s.p *= scale; }); if (Array.isArray(sp.size)) sp.size = sp.size.map(function (v) { return v * scale; }); if (sp.at && sp.at[2] === 'px') sp.at = [sp.at[0] * scale, sp.at[1] * scale, 'px']; }
        drawGradient(ctx, sp, w, h);
      }
      ctx.restore();
    });
  }
  /* Draw a list of paints (CSS order: first on top) */
  function render(ctx, paints, w, h, scale) {
    var list = (paints || []).slice().reverse(), chain = Promise.resolve();
    list.forEach(function (p) { chain = chain.then(function () { return drawPaint(ctx, p, w, h, scale); }); });
    return chain;
  }

  return { toCSS: toCSS, imageCSS: imageCSS, declarations: declarations, svgURL: svgURL, render: render, drawPaint: drawPaint, makeCanvas: mk, rgba: rgba, n: n, _resolve: resolve, _colorAt: colorAt };
});
