/* Codely Studio — background generators + layer compositor (Browser + Node, no DOM in build()).
   A background = { v, name, bg, layers: [{ id, gen, name, visible, locked, opacity, blend, o }], fx }.
   Each generator declares: id, name, cat, desc, method (css | svg | canvas | css+js), anim,
   interactive, perf, a11y, ctrls (the ONLY controls the UI shows) and def (defaults).
   build(cfg, {root}) returns the exact {html, css, js} used by the live preview and every export.
   raster() (browser) draws the same layers into a canvas for PNG/JPEG/WebP. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./color.js'), require('./paint.js'), require('./gradient.js'), require('./bg-engines.js'));
  else root.CodelyBackground = factory(root.CodelyColor, root.CodelyPaint, root.CodelyGradient, root.CodelyBgEngines);
})(typeof self !== 'undefined' ? self : this, function (C, P, G, E) {
  'use strict';
  var r2 = function (v) { return C.round(v, 2); };
  function col(c, a) { return C.css(c, a == null ? 1 : a); }
  function clr(c) { return C.css(c, 0); }
  function s(c, p, u) { return { c: c, p: p, u: u || 'px' }; }
  function svgDoc(w, h, body, extra) { return "<svg xmlns='http://www.w3.org/2000/svg' width='" + r2(w) + "' height='" + r2(h) + "' viewBox='0 0 " + r2(w) + ' ' + r2(h) + "'" + (extra || '') + '>' + body + '</svg>'; }
  function hx(c) { return C.hex(c); }
  function rgbN(c) { var p = C.parse(c) || { r: 0, g: 0, b: 0 }; return [r2(p.r / 255), r2(p.g / 255), r2(p.b / 255)]; }
  /* coloured turbulence: alpha follows noise (contrast k, coverage offset), RGB fixed to colour */
  function noiseSVG(o) {
    var w = o.tile || 400, c = rgbN(o.color || '#ffffff'), k = r2(o.k == null ? 1 : o.k), off = r2(o.off == null ? 0 : o.off);
    var mat = o.gray ? "<feColorMatrix type='saturate' values='0'/>" : "<feColorMatrix values='0 0 0 0 " + c[0] + ' 0 0 0 0 ' + c[1] + ' 0 0 0 0 ' + c[2] + ' ' + k + ' 0 0 0 ' + off + "'/>";
    return svgDoc(w, w, "<filter id='n' x='0' y='0' width='100%' height='100%'><feTurbulence type='" + (o.type || 'fractalNoise') + "' baseFrequency='" + C.round(o.freq || 0.8, 4) + "' numOctaves='" + Math.round(o.oct || 3) + "' seed='" + Math.round(o.seed || 1) + "' stitchTiles='stitch'/>" + mat + "</filter><rect width='100%' height='100%' filter='url(#n)' opacity='" + r2(o.opacity == null ? 1 : o.opacity) + "'/>");
  }
  function seedNum(seed) { return (C.hashSeed(seed || 'x') % 997) + 1; }
  function smoothBlob(r, cx, cy, rad, pts, wob) {
    var p = [], i;
    for (i = 0; i < pts; i++) { var a = i / pts * Math.PI * 2, rr = rad * (1 - wob + r() * wob * 2); p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
    var d = '';
    for (i = 0; i < pts; i++) { var p0 = p[(i - 1 + pts) % pts], p1 = p[i], p2 = p[(i + 1) % pts], p3 = p[(i + 2) % pts]; if (!i) d += 'M' + r2(p1[0]) + ' ' + r2(p1[1]); d += 'C' + r2(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + r2(p1[1] + (p2[1] - p0[1]) / 6) + ' ' + r2(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + r2(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + r2(p2[0]) + ' ' + r2(p2[1]); }
    return d + 'Z';
  }

  /* ---------------- control schema ---------------- */
  var EASE = [['ease-in-out', 'Smooth'], ['linear', 'Linear'], ['ease', 'Ease'], ['ease-in', 'Ease in'], ['ease-out', 'Ease out'], ['cubic-bezier(.65,0,.35,1)', 'Dramatic']];
  var CTRL = {
    fill: { l: 'Base colour', t: 'color', g: 'Colours' }, c1: { l: 'Primary colour', t: 'color', g: 'Colours' }, c2: { l: 'Secondary colour', t: 'color', g: 'Colours' }, c3: { l: 'Accent colour', t: 'color', g: 'Colours' },
    angle: { l: 'Direction', t: 'range', min: 0, max: 360, step: 1, u: '°', g: 'Pattern' }, size: { l: 'Pattern size', t: 'range', min: 4, max: 240, step: 1, u: 'px', g: 'Pattern' },
    gap: { l: 'Spacing', t: 'range', min: 2, max: 160, step: 1, u: 'px', g: 'Pattern' }, dot: { l: 'Dot size', t: 'range', min: 0.5, max: 24, step: 0.5, u: 'px', g: 'Pattern' },
    thick: { l: 'Line thickness', t: 'range', min: 0.5, max: 16, step: 0.5, u: 'px', g: 'Pattern' }, density: { l: 'Density', t: 'range', min: 1, max: 100, step: 1, u: '%', g: 'Pattern' },
    count: { l: 'Count', t: 'range', min: 1, max: 40, step: 1, u: '', g: 'Pattern' }, rot: { l: 'Rotation', t: 'range', min: 0, max: 180, step: 1, u: '°', g: 'Pattern' },
    offx: { l: 'Horizontal offset', t: 'range', min: 0, max: 200, step: 1, u: 'px', g: 'Pattern' }, offy: { l: 'Vertical offset', t: 'range', min: 0, max: 200, step: 1, u: 'px', g: 'Pattern' },
    major: { l: 'Major line every', t: 'range', min: 2, max: 12, step: 1, u: ' cells', g: 'Pattern' }, shape: { l: 'Shape size', t: 'range', min: 10, max: 400, step: 1, u: 'px', g: 'Pattern' },
    sym: { l: 'Symmetry', t: 'range', min: 2, max: 16, step: 1, u: '-fold', g: 'Pattern' }, ratio: { l: 'Stripe balance', t: 'range', min: 5, max: 95, step: 1, u: '%', g: 'Pattern' },
    seed: { l: 'Random seed', t: 'seed', g: 'Pattern' }, amp: { l: 'Wave height', t: 'range', min: 0, max: 200, step: 1, u: 'px', g: 'Pattern' }, freq: { l: 'Wave frequency', t: 'range', min: 0.2, max: 6, step: 0.1, u: '×', g: 'Pattern' },
    noise: { l: 'Noise intensity', t: 'range', min: 0, max: 100, step: 1, u: '%', g: 'Texture' }, grain: { l: 'Grain fineness', t: 'range', min: 0.1, max: 2, step: 0.05, u: '', g: 'Texture' },
    scale: { l: 'Texture scale', t: 'range', min: 0.2, max: 4, step: 0.1, u: '×', g: 'Texture' }, contrast: { l: 'Texture contrast', t: 'range', min: 0.5, max: 6, step: 0.1, u: '×', g: 'Texture' },
    rough: { l: 'Roughness', t: 'range', min: 1, max: 6, step: 1, u: '', g: 'Texture' }, blur: { l: 'Blur', t: 'range', min: 0, max: 120, step: 1, u: 'px', g: 'Texture' },
    glow: { l: 'Glow intensity', t: 'range', min: 0, max: 100, step: 1, u: '%', g: 'Lighting' }, radius: { l: 'Glow radius', t: 'range', min: 5, max: 150, step: 1, u: '%', g: 'Lighting' },
    x: { l: 'Light position X', t: 'range', min: 0, max: 100, step: 1, u: '%', g: 'Lighting' }, y: { l: 'Light position Y', t: 'range', min: 0, max: 100, step: 1, u: '%', g: 'Lighting' },
    anim: { l: 'Animate', t: 'toggle', g: 'Motion' }, dur: { l: 'Duration', t: 'range', min: 1, max: 60, step: 0.5, u: 's', g: 'Motion', when: 'anim' }, delay: { l: 'Delay', t: 'range', min: 0, max: 10, step: 0.1, u: 's', g: 'Motion', when: 'anim' },
    ease: { l: 'Easing', t: 'select', opts: EASE, g: 'Motion', when: 'anim' }, dir: { l: 'Loop', t: 'select', opts: [['alternate', 'Back and forth'], ['normal', 'Forward'], ['reverse', 'Reverse']], g: 'Motion', when: 'anim' },
    amount: { l: 'Movement intensity', t: 'range', min: 0, max: 100, step: 1, u: '%', g: 'Motion', when: 'anim' }, speed: { l: 'Speed', t: 'range', min: 0.1, max: 3, step: 0.05, u: '×', g: 'Motion' },
    drift: { l: 'Pattern drift', t: 'select', opts: [['none', 'Still'], ['right', 'Right'], ['left', 'Left'], ['up', 'Up'], ['down', 'Down'], ['diagonal', 'Diagonal']], g: 'Motion' },
    pcount: { l: 'Particle count', t: 'range', min: 10, max: 400, step: 1, u: '', g: 'Motion' }, psize: { l: 'Particle size', t: 'range', min: 0.5, max: 8, step: 0.1, u: 'px', g: 'Motion' },
    links: { l: 'Link distance', t: 'range', min: 0, max: 220, step: 1, u: 'px', g: 'Motion' }, turb: { l: 'Turbulence', t: 'range', min: 0.2, max: 4, step: 0.1, u: '×', g: 'Motion' },
    mouse: { l: 'Cursor interaction', t: 'select', opts: [['none', 'None'], ['repel', 'Repel'], ['attract', 'Attract'], ['connect', 'Connect lines']], g: 'Interaction' },
    irad: { l: 'Interaction radius', t: 'range', min: 40, max: 400, step: 5, u: 'px', g: 'Interaction' }, follow: { l: 'Pointer-following speed', t: 'range', min: 0.02, max: 0.5, step: 0.01, u: '', g: 'Interaction' },
    click: { l: 'Ripple on click / tap', t: 'toggle', g: 'Interaction' }, scrollamt: { l: 'Scroll response', t: 'range', min: 0, max: 100, step: 1, u: '%', g: 'Interaction' },
    depth: { l: 'Parallax depth', t: 'range', min: 0, max: 120, step: 1, u: 'px', g: 'Interaction' }, chars: { l: 'Characters', t: 'select', opts: [['01', 'Binary'], ['0123456789ABCDEF', 'Hex'], ['\uFF8A\uFF90\uFF8B\uFF70\uFF73\uFF7C\uFF85\uFF93\uFF86\uFF7B\uFF9C\uFF82\uFF75\uFF98\uFF71\uFF8E\uFF83\uFF8F\uFF79\uFF92\uFF74\uFF76\uFF77\uFF91\uFF95\uFF97\uFF7E\uFF88\uFF7D\uFF80\uFF87\uFF8D012345789Z', 'Matrix'], ['<>/{}[]();=+*#$@&%', 'Code symbols']], g: 'Pattern' },
    smode: { l: 'Star motion', t: 'select', opts: [['twinkle', 'Twinkle'], ['drift', 'Drift'], ['warp', 'Warp speed']], g: 'Motion' }
  };
  var GROUPS = ['Colours', 'Pattern', 'Texture', 'Lighting', 'Motion', 'Interaction'];

  /* ---------------- generators ---------------- */
  var GENS = [], BY = {};
  function gen(d) { d.ctrls = d.ctrls || []; d.anim = !!d.anim; d.inter = !!d.inter; d.perf = d.perf || 'low'; d.method = d.method || 'css'; GENS.push(d); BY[d.id] = d; }
  function tileDrift(o, tiles) { /* seamless pattern drift: move by one tile */
    if (!o.drift || o.drift === 'none' || !tiles.length) return null;
    var dx = { right: 1, left: -1, up: 0, down: 0, diagonal: 1 }[o.drift], dy = { right: 0, left: 0, up: -1, down: 1, diagonal: 1 }[o.drift];
    return { kf: 'from { background-position: ' + tiles.map(function (p) { return r2(p.pos ? p.pos[0] : 0) + 'px ' + r2(p.pos ? p.pos[1] : 0) + 'px'; }).join(', ') + '; }\n  to { background-position: ' + tiles.map(function (p) { return r2((p.pos ? p.pos[0] : 0) + dx * p.tile[0]) + 'px ' + r2((p.pos ? p.pos[1] : 0) + dy * p.tile[1]) + 'px'; }).join(', ') + '; }', timing: r2(Math.max(2, 60 / (o.speed || 1) / 6)) + 's linear infinite' };
  }
  var PAT_MOTION = ['drift', 'speed'];
  /* --- A. Minimal & professional --- */
  gen({ id: 'solid', name: 'Solid colour', cat: 'minimal', desc: 'One flat colour. The calm base for every stack.', ctrls: ['fill'], def: { fill: '#151719' }, render: function (o) { return { fill: o.fill, paints: [] }; } });
  gen({ id: 'soft-gradient', name: 'Subtle gradient', cat: 'minimal', desc: 'A quiet two-tone linear gradient.', ctrls: ['c1', 'c2', 'angle'], def: { c1: '#1B1E22', c2: '#0E0F11', angle: 160 }, render: function (o) { return { paints: [{ kind: 'linear', angle: o.angle, stops: [s(col(o.c1), 0, '%'), s(col(o.c2), 100, '%')] }] }; } });
  gen({ id: 'gradient', name: 'Gradient layer', cat: 'minimal', desc: 'Any gradient from Gradient Maker, as a layer.', method: 'css', ctrls: [], def: { gradient: null }, gradient: true,
    render: function (o) { var g = G.normalize(o.gradient || G.DEFAULT); if (g.type === 'mesh' && g.mesh.mode === 'canvas') return { engine: 'mesh', eo: { points: g.mesh.points, base: g.mesh.base, speed: g.anim.kind === 'drift' ? C.round(g.anim.amount / 40, 2) : 0 } }; var b = G.build(g, '.x'); return { fill: b.base, paints: G.paints(g), gimages: b.images, gdecl: b, el: g.type === 'mesh' && g.mesh.blur ? { filter: 'blur(' + g.mesh.blur + 'px)', scale: 1 + g.mesh.blur / 200 } : null }; } });
  gen({ id: 'dots', name: 'Minimal dots', cat: 'minimal', desc: 'Even dot grid for clean product pages.', ctrls: ['c1', 'size', 'dot', 'offx', 'offy'].concat(PAT_MOTION), def: { c1: 'rgba(245,245,240,.22)', size: 24, dot: 1.5, offx: 0, offy: 0, drift: 'none', speed: 1 },
    render: function (o) { var p = { kind: 'radial', shape: 'circle', size: 'closest-side', at: [50, 50], stops: [s(col(o.c1), 0), s(col(o.c1), o.dot), s(clr(o.c1), o.dot + 0.8)], tile: [o.size, o.size], pos: [o.offx, o.offy] }; return { paints: [p], drift: tileDrift(o, [p]) }; } });
  gen({ id: 'grid', name: 'Fine grid', cat: 'minimal', desc: 'Hairline grid. Great behind dashboards and docs.', ctrls: ['c1', 'size', 'thick', 'offx', 'offy', 'rot'].concat(PAT_MOTION), def: { c1: 'rgba(245,245,240,.08)', size: 32, thick: 1, offx: 0, offy: 0, rot: 0, drift: 'none', speed: 1 },
    render: function (o) { var t = [o.size, o.size], pos = [o.offx, o.offy]; var ps = [{ kind: 'linear', angle: 90, stops: [s(col(o.c1), 0), s(col(o.c1), o.thick), s(clr(o.c1), o.thick)], tile: t, pos: pos }, { kind: 'linear', angle: 180, stops: [s(col(o.c1), 0), s(col(o.c1), o.thick), s(clr(o.c1), o.thick)], tile: t, pos: pos }]; return { paints: ps, drift: tileDrift(o, ps) }; } });
  gen({ id: 'blueprint', name: 'Blueprint grid', cat: 'minimal', desc: 'Engineer paper: minor and major grid lines on blueprint blue.', ctrls: ['fill', 'c1', 'size', 'major', 'thick'].concat(PAT_MOTION), def: { fill: '#0D2A4A', c1: 'rgba(186,220,255,.5)', size: 20, major: 5, thick: 1, drift: 'none', speed: 1 },
    render: function (o) { var M = o.size * o.major, mi = [o.size, o.size], ma = [M, M], minor = C.css(o.c1, 0.35); var ps = [{ kind: 'linear', angle: 90, stops: [s(col(o.c1), 0), s(col(o.c1), o.thick * 1.6), s(clr(o.c1), o.thick * 1.6)], tile: ma }, { kind: 'linear', angle: 180, stops: [s(col(o.c1), 0), s(col(o.c1), o.thick * 1.6), s(clr(o.c1), o.thick * 1.6)], tile: ma }, { kind: 'linear', angle: 90, stops: [s(minor, 0), s(minor, o.thick), s(clr(o.c1), o.thick)], tile: mi }, { kind: 'linear', angle: 180, stops: [s(minor, 0), s(minor, o.thick), s(clr(o.c1), o.thick)], tile: mi }]; return { fill: o.fill, paints: ps, drift: tileDrift(o, ps) }; } });
  gen({ id: 'diagonal', name: 'Diagonal lines', cat: 'minimal', desc: 'Repeating hairlines at any angle.', ctrls: ['c1', 'gap', 'thick', 'angle'], def: { c1: 'rgba(245,245,240,.08)', gap: 14, thick: 1, angle: 45 },
    render: function (o) { return { paints: [{ kind: 'linear', repeating: true, angle: o.angle, stops: [s(col(o.c1), 0), s(col(o.c1), o.thick), s(clr(o.c1), o.thick), s(clr(o.c1), o.gap)] }] }; } });
  function stripes(dirAngle) { return function (o) { var a = o.size * o.ratio / 100; return { paints: [{ kind: 'linear', repeating: true, angle: dirAngle, stops: [s(col(o.c1), 0), s(col(o.c1), a), s(col(o.c2), a), s(col(o.c2), o.size)] }] }; }; }
  gen({ id: 'h-stripes', name: 'Horizontal stripes', cat: 'minimal', desc: 'Two-tone bands, from pinstripe to awning.', ctrls: ['c1', 'c2', 'size', 'ratio'], def: { c1: '#17191C', c2: '#1C1F23', size: 24, ratio: 50 }, render: stripes(180) });
  gen({ id: 'v-stripes', name: 'Vertical stripes', cat: 'minimal', desc: 'Vertical bands with adjustable balance.', ctrls: ['c1', 'c2', 'size', 'ratio'], def: { c1: '#F5F5F0', c2: '#ECEBE4', size: 40, ratio: 50 }, render: stripes(90) });
  gen({ id: 'paper', name: 'Paper texture', cat: 'minimal', desc: 'Warm paper with soft fibres (SVG turbulence).', method: 'svg', ctrls: ['fill', 'c1', 'noise', 'scale', 'rough', 'seed'], def: { fill: '#F3EFE6', c1: '#8A7A5C', noise: 35, scale: 1, rough: 5, seed: 'paper' },
    render: function (o) { return { fill: o.fill, paints: [{ kind: 'svg', svg: noiseSVG({ tile: 360, freq: 0.035 / o.scale + 0.02, oct: o.rough, color: o.c1, k: 1.4, off: -0.45, opacity: o.noise / 100, seed: seedNum(o.seed) }), tile: [360, 360] }, { kind: 'svg', svg: noiseSVG({ tile: 240, freq: 0.9, oct: 2, color: o.c1, k: 0.6, off: -0.15, opacity: o.noise / 100, seed: seedNum(o.seed) + 3 }), tile: [240, 240] }] }; } });
  gen({ id: 'grain', name: 'Soft grain', cat: 'minimal', desc: 'Film-like grain that kills banding. Put it on top.', method: 'svg', ctrls: ['noise', 'grain', 'contrast'], def: { noise: 22, grain: 0.85, contrast: 1 },
    render: function (o) { return { paints: [{ kind: 'svg', svg: noiseSVG({ tile: 220, freq: o.grain, oct: 3, gray: true, opacity: o.noise / 100 * Math.min(1, o.contrast) }), tile: [220, 220], blend: 'overlay' }], el: { blend: 'overlay' } }; } });
  gen({ id: 'crosshatch', name: 'Crosshatch', cat: 'minimal', desc: 'Two families of diagonal lines.', ctrls: ['c1', 'gap', 'thick', 'angle'], def: { c1: 'rgba(245,245,240,.07)', gap: 12, thick: 1, angle: 45 },
    render: function (o) { var l = function (a) { return { kind: 'linear', repeating: true, angle: a, stops: [s(col(o.c1), 0), s(col(o.c1), o.thick), s(clr(o.c1), o.thick), s(clr(o.c1), o.gap)] }; }; return { paints: [l(o.angle), l(-o.angle)] }; } });
  gen({ id: 'triangles', name: 'Minimal triangles', cat: 'minimal', desc: 'Diagonal halves forming a quiet geometric field.', ctrls: ['c1', 'c2', 'size', 'rot'].concat(PAT_MOTION), def: { c1: '#191B1E', c2: '#16181B', size: 60, rot: 0, drift: 'none', speed: 1 },
    render: function (o) { var p = { kind: 'linear', angle: 45, stops: [s(col(o.c1), 0, '%'), s(col(o.c1), 50, '%'), s(col(o.c2), 50, '%'), s(col(o.c2), 100, '%')], tile: [o.size, o.size] }; return { paints: [p], drift: tileDrift(o, [p]) }; } });
  gen({ id: 'plus', name: 'Plus marks', cat: 'minimal', desc: 'Tiny plus signs on a grid, like a design canvas.', method: 'svg', ctrls: ['c1', 'size', 'thick', 'shape'].concat(PAT_MOTION), def: { c1: 'rgba(245,245,240,.18)', size: 36, thick: 1.2, shape: 10, drift: 'none', speed: 1 },
    render: function (o) { var h = o.size / 2, a = Math.min(o.shape, o.size * 0.8) / 2; var p = { kind: 'svg', svg: svgDoc(o.size, o.size, "<path d='M" + r2(h - a) + ' ' + r2(h) + 'H' + r2(h + a) + 'M' + r2(h) + ' ' + r2(h - a) + 'V' + r2(h + a) + "' stroke='" + hx(o.c1) + "' stroke-opacity='" + r2(C.parse(o.c1).a) + "' stroke-width='" + o.thick + "'/>"), tile: [o.size, o.size] }; return { paints: [p], drift: tileDrift(o, [p]) }; } });
  gen({ id: 'zigzag', name: 'Zigzag chevron', cat: 'minimal', desc: 'Classic chevron rows in two tones.', ctrls: ['c1', 'c2', 'size'], def: { c1: '#1C1F23', c2: '#151719', size: 40 },
    render: function (o) { var z = o.size, h = z / 2, A = col(o.c1), T = clr(o.c1); var mk = function (a, px, py) { return { kind: 'linear', angle: a, stops: [s(A, 0, '%'), s(A, 25, '%'), s(T, 25, '%')], tile: [z, z], pos: [px, py] }; }; return { fill: o.c2, paints: [mk(135, -h, 0), mk(225, -h, 0), mk(315, 0, 0), mk(45, 0, 0)] }; } });
  /* --- B. Modern & creative --- */
  function seeded(o, k) { return C.rng((o.seed || 'codely') + ':' + k); }
  gen({ id: 'mesh', name: 'Mesh gradient', cat: 'modern', desc: 'Soft colour points blended as layered radial gradients (CSS).', ctrls: ['fill', 'c1', 'c2', 'c3', 'count', 'radius', 'blur', 'seed', 'anim', 'dur', 'ease', 'amount'], def: { fill: '#0E0F12', c1: '#B9F36B', c2: '#A78BFA', c3: '#5EEAD4', count: 4, radius: 60, blur: 0, seed: 'mesh', anim: false, dur: 16, ease: 'ease-in-out', amount: 40 },
    render: function (o) { var r = seeded(o, 'mesh'), cols = [o.c1, o.c2, o.c3], ps = []; for (var i = 0; i < Math.min(8, o.count); i++) { var c = cols[i % 3]; ps.push({ kind: 'radial', shape: 'circle', size: 'farthest-corner', at: [r2(r.range(5, 95)), r2(r.range(5, 95))], stops: [s(col(c, 0.9), 0, '%'), s(col(c, 0.45), r2(o.radius * 0.35), '%'), s(clr(c), o.radius, '%')] }); }
      var out = { fill: o.fill, paints: ps, el: o.blur ? { filter: 'blur(' + o.blur + 'px)', scale: 1 + o.blur / 200 } : null };
      if (o.anim) { var a = o.amount; out.sizeAll = r2(100 + a * 2) + '% ' + r2(100 + a * 2) + '%'; out.anim = { kf: 'from { background-position: ' + ps.map(function () { return r2(r.range(0, 100)) + '% ' + r2(r.range(0, 100)) + '%'; }).join(', ') + '; }\n  to { background-position: ' + ps.map(function () { return r2(r.range(0, 100)) + '% ' + r2(r.range(0, 100)) + '%'; }).join(', ') + '; }', timing: o.dur + 's ' + o.ease + ' infinite alternate' }; }
      return out; } });
  gen({ id: 'aurora', name: 'Aurora', cat: 'modern', desc: 'Long glowing ribbons that sway like northern lights.', anim: true, ctrls: ['c1', 'c2', 'c3', 'blur', 'anim', 'dur', 'amount', 'ease'], def: { c1: '#5EEAD4', c2: '#A78BFA', c3: '#B9F36B', blur: 50, anim: true, dur: 14, amount: 45, ease: 'ease-in-out' },
    render: function (o) { var band = function (c, x, y, w, h) { return { kind: 'radial', shape: 'ellipse', size: [w, h], at: [x, y], stops: [s(col(c, 0.75), 0, '%'), s(col(c, 0.3), 45, '%'), s(clr(c), 100, '%')] }; };
      var out = { paints: [band(o.c1, 25, 35, 520, 130), band(o.c2, 60, 25, 620, 150), band(o.c3, 80, 45, 460, 110)], el: { filter: 'blur(' + o.blur + 'px)', scale: 1.25 } };
      if (o.anim) out.anim = { kf: '0% { transform: scale(1.25) translate(0, 0) rotate(0deg); }\n  50% { transform: scale(1.35) translate(' + r2(o.amount * 0.12) + '%, ' + r2(o.amount * 0.08) + '%) rotate(' + r2(o.amount * 0.12) + 'deg); }\n  100% { transform: scale(1.25) translate(-' + r2(o.amount * 0.1) + '%, ' + r2(o.amount * 0.05) + '%) rotate(-' + r2(o.amount * 0.08) + 'deg); }', timing: o.dur + 's ' + o.ease + ' infinite alternate' };
      return out; } });
  gen({ id: 'waves', name: 'Abstract waves', cat: 'modern', desc: 'Layered SVG waves rising from the bottom.', method: 'svg', ctrls: ['c1', 'c2', 'c3', 'count', 'amp', 'freq', 'seed', 'anim', 'dur', 'amount'], def: { c1: '#A78BFA', c2: '#7C5CE0', c3: '#B9F36B', count: 3, amp: 40, freq: 1.5, seed: 'waves', anim: false, dur: 8, amount: 30 },
    render: function (o) { var W = 1440, H = 900, r = seeded(o, 'w'), body = '', cols = [o.c1, o.c2, o.c3], n = Math.max(1, Math.min(6, o.count));
      for (var i = 0; i < n; i++) { var base = H * (0.55 + i * 0.12), ph = r.range(0, 6.28), d = 'M0 ' + r2(base); for (var x = 0; x <= W; x += 24) d += 'L' + x + ' ' + r2(base + Math.sin(x / W * Math.PI * 2 * o.freq + ph) * o.amp * (1 - i * 0.15) + Math.sin(x / W * Math.PI * 5 + ph * 2) * o.amp * 0.2); d += 'L' + W + ' ' + H + 'L0 ' + H + 'Z'; var c = cols[i % 3]; body += "<path d='" + d + "' fill='" + hx(c) + "' fill-opacity='" + r2(0.35 + i * 0.2) + "'/>"; }
      var out = { paints: [{ kind: 'svg', svg: svgDoc(W, H, body, " preserveAspectRatio='none'") }] };
      if (o.anim) out.anim = { kf: 'from { transform: translateY(0); } to { transform: translateY(' + r2(o.amount * 0.08) + '%); }', timing: o.dur + 's ease-in-out infinite alternate' };
      return out; } });
  gen({ id: 'blobs', name: 'Floating blobs', cat: 'modern', desc: 'Big soft gradient blobs drifting slowly.', anim: true, ctrls: ['c1', 'c2', 'c3', 'shape', 'blur', 'seed', 'anim', 'dur', 'amount'], def: { c1: '#B9F36B', c2: '#A78BFA', c3: '#F472B6', shape: 420, blur: 40, seed: 'blobs', anim: true, dur: 20, amount: 60 },
    render: function (o) { var r = seeded(o, 'b'), cols = [o.c1, o.c2, o.c3, o.c2], ps = cols.map(function (c) { return { kind: 'radial', shape: 'circle', size: [o.shape / 2], at: [r2(r.range(10, 90)), r2(r.range(10, 90))], stops: [s(col(c, 0.85), 0, '%'), s(clr(c), 100, '%')] }; });
      var out = { paints: ps, el: { filter: 'blur(' + o.blur + 'px)', scale: 1.1 } };
      if (o.anim) { out.sizeAll = r2(100 + o.amount) + '% ' + r2(100 + o.amount) + '%'; out.anim = { kf: 'from { background-position: ' + ps.map(function () { return r2(r.range(0, 100)) + '% ' + r2(r.range(0, 100)) + '%'; }).join(', ') + '; }\n  to { background-position: ' + ps.map(function () { return r2(r.range(0, 100)) + '% ' + r2(r.range(0, 100)) + '%'; }).join(', ') + '; }', timing: o.dur + 's ease-in-out infinite alternate' }; }
      return out; } });
  gen({ id: 'orbs', name: 'Blurred colour orbs', cat: 'modern', desc: 'Glowing orbs, gently breathing.', anim: true, ctrls: ['c1', 'c2', 'count', 'shape', 'blur', 'seed', 'anim', 'dur'], def: { c1: '#A78BFA', c2: '#B9F36B', count: 5, shape: 220, blur: 24, seed: 'orbs', anim: true, dur: 6 },
    render: function (o) { var r = seeded(o, 'o'), ps = []; for (var i = 0; i < Math.min(10, o.count); i++) { var c = i % 2 ? o.c2 : o.c1, rad = o.shape * r.range(0.4, 0.8); ps.push({ kind: 'radial', shape: 'circle', size: [rad], at: [r2(r.range(5, 95)), r2(r.range(5, 95))], stops: [s(col(c, 0.9), 0, '%'), s(col(c, 0.4), 50, '%'), s(clr(c), 100, '%')] }); }
      var out = { paints: ps, el: { filter: 'blur(' + o.blur + 'px)' } }; if (o.anim) out.anim = { kf: 'from { opacity: var(--cbg-op, 1); transform: scale(1); } to { opacity: calc(var(--cbg-op, 1) * .6); transform: scale(1.06); }', timing: o.dur + 's ease-in-out infinite alternate' }; return out; } });
  gen({ id: 'liquid', name: 'Liquid gradient', cat: 'modern', desc: 'A heavily blurred conic swirl that slowly turns.', anim: true, ctrls: ['c1', 'c2', 'c3', 'blur', 'anim', 'dur'], def: { c1: '#B9F36B', c2: '#A78BFA', c3: '#22D3EE', blur: 70, anim: true, dur: 24 },
    render: function (o) { var out = { paints: [{ kind: 'conic', from: 0, at: [50, 50], stops: [s(col(o.c1), 0, '%'), s(col(o.c2), 33, '%'), s(col(o.c3), 66, '%'), s(col(o.c1), 100, '%')] }], el: { filter: 'blur(' + o.blur + 'px)', inset: '-25%' } };
      if (o.anim) out.anim = { kf: 'to { transform: rotate(360deg); }', timing: o.dur + 's linear infinite' }; return out; } });
  gen({ id: 'organic', name: 'Organic shapes', cat: 'modern', desc: 'Seeded soft blob silhouettes in layered tones.', method: 'svg', ctrls: ['c1', 'c2', 'c3', 'count', 'seed'], def: { c1: '#B9F36B', c2: '#A78BFA', c3: '#2B3136', count: 5, seed: 'organic' },
    render: function (o) { var r = seeded(o, 'org'), W = 1440, H = 900, body = '', cols = [o.c1, o.c2, o.c3]; for (var i = 0; i < Math.min(12, o.count); i++) body += "<path d='" + smoothBlob(r, r.range(0, W), r.range(0, H), r.range(120, 360), 7, 0.28) + "' fill='" + hx(cols[i % 3]) + "' fill-opacity='" + r2(r.range(0.35, 0.8)) + "'/>"; return { paints: [{ kind: 'svg', svg: svgDoc(W, H, body, " preserveAspectRatio='xMidYMid slice'"), cover: true }] }; } });
  gen({ id: 'hills', name: 'Layered gradient shapes', cat: 'modern', desc: 'Stacked rolling hills fading from one colour to another.', method: 'svg', ctrls: ['c1', 'c2', 'count', 'amp', 'seed'], def: { c1: '#A78BFA', c2: '#151719', count: 5, amp: 70, seed: 'hills' },
    render: function (o) { var r = seeded(o, 'h'), W = 1440, H = 900, body = '', n = Math.max(2, Math.min(8, o.count)); for (var i = 0; i < n; i++) { var y0 = H * (0.35 + i * 0.6 / n), ph = r.range(0, 6.28), f = r.range(0.8, 2), d = 'M0 ' + r2(y0); for (var x = 0; x <= W; x += 30) d += 'L' + x + ' ' + r2(y0 + Math.sin(x / W * 6.28 * f + ph) * o.amp * 0.6 + Math.sin(x / W * 15 + ph) * o.amp * 0.15); d += 'L' + W + ' ' + H + 'L0 ' + H + 'Z'; body += "<path d='" + d + "' fill='" + C.hex(C.mix(o.c1, o.c2, i / (n - 1), 'oklab')) + "'/>"; } return { fill: o.c1, paints: [{ kind: 'svg', svg: svgDoc(W, H, body, " preserveAspectRatio='none'") }] }; } });
  gen({ id: 'bauhaus', name: 'Geometric composition', cat: 'modern', desc: 'Bauhaus-style circles, half moons and bars. New seed, new poster.', method: 'svg', ctrls: ['fill', 'c1', 'c2', 'c3', 'count', 'seed'], def: { fill: '#F5F5F0', c1: '#151719', c2: '#B9F36B', c3: '#A78BFA', count: 14, seed: 'bauhaus' },
    render: function (o) { var r = seeded(o, 'g'), W = 1440, H = 900, body = '', cols = [o.c1, o.c2, o.c3]; for (var i = 0; i < Math.min(40, o.count); i++) { var c = hx(r.pick(cols)), x = r2(r.range(0, W)), y = r2(r.range(0, H)), z = r2(r.range(40, 220)), k = r.int(0, 3); if (k === 0) body += "<circle cx='" + x + "' cy='" + y + "' r='" + z / 2 + "' fill='" + c + "'/>"; else if (k === 1) body += "<rect x='" + x + "' y='" + y + "' width='" + z + "' height='" + r2(z / 3) + "' fill='" + c + "' transform='rotate(" + r.pick([0, 45, 90, -45]) + ' ' + x + ' ' + y + ")'/>"; else if (k === 2) body += "<path d='M" + x + ' ' + y + 'a' + z / 2 + ' ' + z / 2 + ' 0 0 1 ' + z + " 0z' fill='" + c + "' transform='rotate(" + r.pick([0, 90, 180, 270]) + ' ' + x + ' ' + y + ")'/>"; else body += "<circle cx='" + x + "' cy='" + y + "' r='" + z / 2 + "' fill='none' stroke='" + c + "' stroke-width='" + r2(z / 10) + "'/>"; }
      return { fill: o.fill, paints: [{ kind: 'svg', svg: svgDoc(W, H, body, " preserveAspectRatio='xMidYMid slice'"), cover: true }] }; } });
  gen({ id: 'topo', name: 'Topographic lines', cat: 'modern', desc: 'Contour lines around seeded peaks, like a trail map.', method: 'svg', ctrls: ['c1', 'count', 'thick', 'gap', 'seed'], def: { c1: 'rgba(185,243,107,.35)', count: 4, thick: 1, gap: 22, seed: 'topo' },
    render: function (o) { var r = seeded(o, 't'), W = 1440, H = 900, body = ''; for (var p = 0; p < Math.min(8, o.count); p++) { var cx = r.range(0, W), cy = r.range(0, H), ph = r.range(0, 6.28), w1 = r.range(0.08, 0.2), w2 = r.range(0.04, 0.12); for (var k = 1; k < 26; k++) { var R0 = k * o.gap, d = ''; for (var i = 0; i <= 64; i++) { var a = i / 64 * 6.283, rr = R0 * (1 + w1 * Math.sin(a * 3 + ph + k * 0.15) + w2 * Math.sin(a * 5 - ph)); d += (i ? 'L' : 'M') + r2(cx + Math.cos(a) * rr) + ' ' + r2(cy + Math.sin(a) * rr * 0.8); } body += "<path d='" + d + "Z'/>"; } }
      return { paints: [{ kind: 'svg', svg: svgDoc(W, H, "<g fill='none' stroke='" + hx(o.c1) + "' stroke-opacity='" + r2(C.parse(o.c1).a) + "' stroke-width='" + o.thick + "'>" + body + '</g>', " preserveAspectRatio='xMidYMid slice'"), cover: true }] }; } });
  gen({ id: 'isometric', name: 'Isometric cubes', cat: 'modern', desc: 'Three-tone isometric cubes that tile forever.', method: 'svg', ctrls: ['c1', 'size'].concat(PAT_MOTION), def: { c1: '#A78BFA', size: 56, drift: 'none', speed: 1 },
    render: function (o) { var w = o.size, h = r2(w * 1.732), a = hx(C.adjust(o.c1, { l: 0.12 })), b = hx(o.c1), c = hx(C.adjust(o.c1, { l: -0.18 })); var cube = function (x, y) { var q = w / 2, t = h / 6; return "<path fill='" + a + "' d='M" + x + ' ' + y + 'l' + q + ' ' + t + 'l-' + q + ' ' + t + 'l-' + q + ' -' + t + "z'/><path fill='" + b + "' d='M" + (x - q) + ' ' + (y + t) + 'l' + q + ' ' + t + 'v' + (2 * t) + 'l-' + q + ' -' + t + "z'/><path fill='" + c + "' d='M" + x + ' ' + (y + 2 * t) + 'l' + q + ' -' + t + 'v' + (2 * t) + 'l-' + q + ' ' + t + "z'/>"; };
      var body = cube(w / 2, 0) + cube(0, h / 2) + cube(w, h / 2) + cube(w / 2, h) + cube(0, -h / 2) + cube(w, -h / 2);
      var p = { kind: 'svg', svg: svgDoc(w, h, body), tile: [w, h] }; return { paints: [p], drift: tileDrift(o, [p]) }; } });
  gen({ id: 'flowlines', name: 'Flowing lines', cat: 'modern', desc: 'Dozens of parallel curves flowing across the page.', method: 'svg', ctrls: ['c1', 'c2', 'count', 'amp', 'freq', 'thick', 'seed'], def: { c1: '#B9F36B', c2: '#A78BFA', count: 28, amp: 90, freq: 1.2, thick: 1.2, seed: 'flow' },
    render: function (o) { var r = seeded(o, 'f'), W = 1440, H = 900, body = "<defs><linearGradient id='g' x1='0' x2='1'><stop offset='0' stop-color='" + hx(o.c1) + "'/><stop offset='1' stop-color='" + hx(o.c2) + "'/></linearGradient></defs>", n = Math.min(80, o.count), ph = r.range(0, 6.28);
      for (var i = 0; i < n; i++) { var y0 = H * (0.1 + 0.8 * i / n), d = ''; for (var x = -20; x <= W + 20; x += 20) d += (x < 0 ? 'M' : 'L') + x + ' ' + r2(y0 + Math.sin(x / W * 6.28 * o.freq + ph + i * 0.08) * o.amp + Math.sin(x / W * 13 + i * 0.2) * o.amp * 0.15); body += "<path d='" + d + "' fill='none' stroke='url(#g)' stroke-opacity='" + r2(0.15 + 0.6 * Math.sin(i / n * 3.14)) + "' stroke-width='" + o.thick + "'/>"; }
      return { paints: [{ kind: 'svg', svg: svgDoc(W, H, body, " preserveAspectRatio='xMidYMid slice'"), cover: true }] }; } });
  /* --- C. Futuristic & techy --- */
  function eng(engine, map) { return function (o) { return { engine: engine, eo: map(o) }; }; }
  gen({ id: 'digital-rain', name: 'Digital rain', cat: 'tech', desc: 'Falling hex characters with glowing heads.', method: 'canvas', anim: true, perf: 'medium', ctrls: ['c1', 'c2', 'size', 'density', 'speed', 'chars', 'seed'], def: { c1: '#E9FFD2', c2: '#B9F36B', size: 16, density: 70, speed: 1, chars: '0123456789ABCDEF', seed: 'rain' },
    render: eng('rain', function (o) { return { colors: [o.c1, o.c2], size: Math.max(8, Math.min(40, o.size)), density: o.density / 100, speed: o.speed, chars: o.chars, seed: o.seed }; }) });
  gen({ id: 'matrix', name: 'Matrix-inspired rain', cat: 'tech', desc: 'Dense half-width glyph rain in phosphor green.', method: 'canvas', anim: true, perf: 'medium', ctrls: ['c1', 'c2', 'size', 'density', 'speed', 'seed'], def: { c1: '#D6FFE0', c2: '#22C55E', size: 14, density: 90, speed: 1.3, seed: 'matrix' },
    render: eng('rain', function (o) { return { colors: [o.c1, o.c2], size: Math.max(8, Math.min(40, o.size)), density: o.density / 100, speed: o.speed, chars: CTRL.chars.opts[2][0], seed: o.seed }; }) });
  gen({ id: 'cyber-grid', name: 'Cyberpunk grid', cat: 'tech', desc: 'Neon floor grid in perspective, rolling toward you.', anim: true, ctrls: ['c1', 'c2', 'size', 'thick', 'glow', 'anim', 'dur'], def: { c1: '#F0ABFC', c2: '#22D3EE', size: 60, thick: 2, glow: 60, anim: true, dur: 2 },
    render: function (o) { var A = col(o.c1), B = col(o.c2); var ps = [{ kind: 'linear', angle: 90, stops: [s(A, 0), s(A, o.thick), s(clr(o.c1), o.thick)], tile: [o.size, o.size] }, { kind: 'linear', angle: 180, stops: [s(B, 0), s(B, o.thick), s(clr(o.c2), o.thick)], tile: [o.size, o.size] }];
      var out = { paints: ps, el: { inset: '45% -60% -30% -60%', transform: 'perspective(320px) rotateX(62deg)', origin: '50% 0', mask: 'linear-gradient(to bottom, transparent, #000 35%)', filter: o.glow ? 'drop-shadow(0 0 ' + r2(o.glow / 12) + 'px ' + hx(o.c1) + ')' : '' }, raster: 'perspective' };
      if (o.anim) out.anim = { kf: 'from { background-position: 0 0, 0 0; } to { background-position: 0 ' + o.size + 'px, 0 ' + o.size + 'px; }', timing: o.dur + 's linear infinite' };
      return out; } });
  gen({ id: 'circuit', name: 'Circuit board', cat: 'tech', desc: 'Seeded PCB traces with pads and vias.', method: 'svg', ctrls: ['c1', 'size', 'thick', 'density', 'seed'].concat(PAT_MOTION), def: { c1: 'rgba(185,243,107,.4)', size: 240, thick: 1.5, density: 60, seed: 'pcb', drift: 'none', speed: 1 },
    render: function (o) { var r = seeded(o, 'c'), T = o.size, g = T / 8, body = '', n = Math.round(4 + o.density / 6); for (var i = 0; i < n; i++) { var x = Math.round(r.range(0, 8)) * g, y = Math.round(r.range(0, 8)) * g, d = 'M' + x + ' ' + y; for (var k = 0; k < 3; k++) { var dir = r.int(0, 3), len = r.int(1, 3) * g; if (dir === 0) x += len; else if (dir === 1) y += len; else if (dir === 2) { x += len; y += len; } else { x += len; y -= len; } d += 'L' + x + ' ' + y; } body += "<path d='" + d + "'/><circle cx='" + x + "' cy='" + y + "' r='" + r2(g / 6 + o.thick) + "' fill='" + hx(o.c1) + "'/>"; }
      var p = { kind: 'svg', svg: svgDoc(T, T, "<g fill='none' stroke='" + hx(o.c1) + "' stroke-width='" + o.thick + "' stroke-linejoin='round' stroke-linecap='round' opacity='" + r2(C.parse(o.c1).a) + "'>" + body + '</g>'), tile: [T, T] }; return { paints: [p], drift: tileDrift(o, [p]) }; } });
  gen({ id: 'holographic', name: 'Holographic surface', cat: 'tech', desc: 'Iridescent foil that shifts hue over time.', anim: true, ctrls: ['c1', 'c2', 'c3', 'size', 'angle', 'anim', 'dur', 'amount'], def: { c1: '#F9A8D4', c2: '#A5F3FC', c3: '#D9F99D', size: 420, angle: 120, anim: true, dur: 8, amount: 40 },
    render: function (o) { var out = { paints: [{ kind: 'linear', repeating: true, angle: o.angle, stops: [s(col(o.c1), 0), s(col(o.c2), o.size / 3), s(col(o.c3), o.size * 2 / 3), s(col(o.c1), o.size)] }, { kind: 'radial', shape: 'ellipse', size: 'farthest-corner', at: [30, 20], stops: [s('rgba(255,255,255,0.55)', 0, '%'), s('rgba(255,255,255,0)', 55, '%')] }].reverse() };
      if (o.anim) out.anim = { kf: 'to { filter: hue-rotate(' + r2(o.amount * 3.6) + 'deg) saturate(1.2); }', timing: o.dur + 's ease-in-out infinite alternate' }; return out; } });
  gen({ id: 'neon-waves', name: 'Neon waves', cat: 'tech', desc: 'Glowing sine lines that breathe.', method: 'canvas', anim: true, perf: 'medium', ctrls: ['c1', 'c2', 'count', 'amp', 'freq', 'thick', 'glow', 'speed'], def: { c1: '#B9F36B', c2: '#A78BFA', count: 5, amp: 60, freq: 1, thick: 2, glow: 50, speed: 1 },
    render: eng('waves', function (o) { return { colors: [o.c1, o.c2], lines: o.count, amp: o.amp, freq: o.freq, thick: o.thick, glow: o.glow / 4, speed: o.speed }; }) });
  gen({ id: 'digital-particles', name: 'Digital particles', cat: 'tech', desc: 'Square data bits drifting upward.', method: 'canvas', anim: true, ctrls: ['c1', 'c2', 'pcount', 'psize', 'speed', 'seed'], def: { c1: '#B9F36B', c2: '#A78BFA', pcount: 120, psize: 2, speed: 0.8, seed: 'bits' },
    render: eng('particles', function (o) { return { colors: [o.c1, o.c2], count: o.pcount, size: o.psize, speed: o.speed, style: 'squares', dir: 270, seed: o.seed }; }) });
  gen({ id: 'network', name: 'Particle network', cat: 'tech', desc: 'Connected nodes that react to the cursor.', method: 'canvas', anim: true, inter: true, perf: 'medium', ctrls: ['c1', 'c2', 'pcount', 'psize', 'links', 'speed', 'mouse', 'irad', 'seed'], def: { c1: '#B9F36B', c2: '#A78BFA', pcount: 90, psize: 2, links: 130, speed: 0.6, mouse: 'connect', irad: 160, seed: 'net' },
    render: eng('particles', function (o) { return { colors: [o.c1, o.c2], count: Math.min(o.pcount, 220), size: o.psize, links: o.links, speed: o.speed, mouse: o.mouse, irad: o.irad, seed: o.seed }; }) });
  gen({ id: 'hud', name: 'Futuristic HUD', cat: 'tech', desc: 'Concentric rings, ticks and crosshair, like a heads-up display.', method: 'svg', anim: true, ctrls: ['c1', 'c2', 'x', 'y', 'shape', 'anim', 'dur'], def: { c1: '#22D3EE', c2: '#B9F36B', x: 50, y: 50, shape: 360, anim: true, dur: 30 },
    render: function (o) { var R = o.shape, Z = R * 2 + 40, c = Z / 2, a = hx(o.c1), b = hx(o.c2), body = "<g fill='none' stroke='" + a + "'>";
      body += "<circle cx='" + c + "' cy='" + c + "' r='" + R + "' stroke-opacity='.5'/><circle cx='" + c + "' cy='" + c + "' r='" + r2(R * 0.72) + "' stroke-dasharray='4 10' stroke-opacity='.7'/><circle cx='" + c + "' cy='" + c + "' r='" + r2(R * 0.45) + "' stroke='" + b + "' stroke-width='2' stroke-dasharray='" + r2(R * 0.6) + ' ' + r2(R * 0.3) + "'/><circle cx='" + c + "' cy='" + c + "' r='" + r2(R * 0.2) + "' stroke-opacity='.6'/>";
      for (var i = 0; i < 72; i++) { var an = i / 72 * 6.283, l = i % 6 ? 8 : 18; body += "<line x1='" + r2(c + Math.cos(an) * R) + "' y1='" + r2(c + Math.sin(an) * R) + "' x2='" + r2(c + Math.cos(an) * (R - l)) + "' y2='" + r2(c + Math.sin(an) * (R - l)) + "' stroke-opacity='.6'/>"; }
      body += "<path d='M" + (c - R - 20) + ' ' + c + 'H' + (c - R * 0.25) + 'M' + (c + R * 0.25) + ' ' + c + 'H' + (c + R + 20) + 'M' + c + ' ' + (c - R - 20) + 'V' + (c - R * 0.25) + 'M' + c + ' ' + (c + R * 0.25) + 'V' + (c + R + 20) + "' stroke-opacity='.4'/></g>";
      var out = { paints: [{ kind: 'svg', svg: svgDoc(Z, Z, body), tile: null, sizePx: [Z, Z], at: [o.x, o.y] }] };
      if (o.anim) out.anim = { kf: 'to { transform: rotate(360deg); }', timing: o.dur + 's linear infinite', origin: o.x + '% ' + o.y + '%' };
      return out; } });
  gen({ id: 'terminal', name: 'Terminal', cat: 'tech', desc: 'Dark console with faint code lines and a scanline sheen.', method: 'svg', ctrls: ['fill', 'c1', 'size', 'density', 'seed'], def: { fill: '#0A0F0B', c1: '#B9F36B', size: 14, density: 60, seed: 'tty' },
    render: function (o) { var r = seeded(o, 'tty'), W = 720, lh = o.size * 1.6, rows = Math.ceil(480 / lh), body = '', words = ['npm run build', 'git push origin main', 'compiling...', 'ok', 'const ui = codely()', 'export default', 'ready in 212ms', '200 GET /', 'tests passed', 'deploy --prod', '$ ls -la', 'import { glow }', 'render()', 'npm i', 'watching files'];
      for (var i = 0; i < rows; i++) if (r() < o.density / 100) body += "<text x='" + r2(r.int(0, 3) * o.size * 2) + "' y='" + r2((i + 1) * lh) + "'>" + (r() < 0.5 ? '&gt; ' : '  ') + r.pick(words) + '</text>';
      return { fill: o.fill, paints: [{ kind: 'linear', angle: 180, repeating: true, stops: [s('rgba(255,255,255,0.03)', 0), s('rgba(255,255,255,0.03)', 1), s('rgba(255,255,255,0)', 1), s('rgba(255,255,255,0)', 3)] }, { kind: 'svg', svg: svgDoc(W, rows * lh + lh, "<g font-family='ui-monospace, Menlo, Consolas, monospace' font-size='" + o.size + "' fill='" + hx(o.c1) + "' fill-opacity='.22'>" + body + '</g>'), tile: [W, r2(rows * lh + lh)] }] }; } });
  gen({ id: 'binary', name: 'Animated binary', cat: 'tech', desc: 'Columns of ones and zeros streaming down.', method: 'canvas', anim: true, ctrls: ['c1', 'c2', 'size', 'density', 'speed', 'seed'], def: { c1: '#F5F5F0', c2: '#A78BFA', size: 18, density: 55, speed: 0.7, seed: 'bin' },
    render: eng('rain', function (o) { return { colors: [o.c1, o.c2], size: Math.max(8, Math.min(40, o.size)), density: o.density / 100, speed: o.speed, chars: '01', seed: o.seed }; }) });
  gen({ id: 'digital-noise', name: 'Digital noise', cat: 'tech', desc: 'Low-res TV static between two colours.', method: 'canvas', anim: true, ctrls: ['c1', 'c2', 'size', 'speed', 'seed'], def: { c1: '#0B0C0E', c2: '#3A3F46', size: 3, speed: 1, seed: 'static' },
    render: eng('noise', function (o) { return { colors: [o.c1, o.c2], scale: Math.max(1, Math.min(12, o.size)), fps: Math.round(6 + o.speed * 8), seed: o.seed }; }) });
  gen({ id: 'laser-grid', name: 'Laser grid', cat: 'tech', desc: 'Thin glowing laser lines with a scanning beam.', anim: true, ctrls: ['c1', 'c2', 'size', 'thick', 'glow', 'anim', 'dur'], def: { c1: '#FF3D7F', c2: '#22D3EE', size: 80, thick: 1, glow: 50, anim: true, dur: 5 },
    render: function (o) { var gl = o.thick + o.glow / 10, A = col(o.c1), F = col(o.c1, 0.25); var ln = function (a) { return { kind: 'linear', angle: a, stops: [s(A, 0), s(A, o.thick), s(F, o.thick), s(clr(o.c1), gl)], tile: [o.size, o.size] }; };
      var beam = { kind: 'linear', angle: 180, stops: [s(clr(o.c2), 0, '%'), s(col(o.c2, 0.35), 48, '%'), s(col(o.c2, 0.7), 50, '%'), s(col(o.c2, 0.35), 52, '%'), s(clr(o.c2), 100, '%')], sizeCSS: '100% 40%', posCSS: '0 -40%', norep: true };
      var out = { paints: [beam, ln(90), ln(180)] };
      if (o.anim) out.anim = { kf: 'from { background-position: 0 -60%, 0 0, 0 0; } to { background-position: 0 160%, 0 0, 0 0; }', timing: o.dur + 's linear infinite' };
      return out; } });
  gen({ id: 'glitch', name: 'Glitch bands', cat: 'tech', desc: 'Offset colour bands that jitter (slowly, never strobing).', anim: true, ctrls: ['c1', 'c2', 'count', 'seed', 'anim', 'dur'], def: { c1: '#FF3D7F', c2: '#22D3EE', count: 10, seed: 'glitch', anim: true, dur: 4 },
    render: function (o) { var r = seeded(o, 'gl'), st = [], y = 0, n = Math.min(30, o.count); for (var i = 0; i < n; i++) { var y1 = y + r.range(1, 100 / n * 1.6), c = r.pick([o.c1, o.c2]), y2 = Math.min(100, y1 + r.range(0.3, 2.4)); st.push(s(col(c, 0), r2(y1), '%'), s(col(c, 0.55), r2(y1), '%'), s(col(c, 0.55), r2(y2), '%'), s(col(c, 0), r2(y2), '%')); y = y2; if (y > 96) break; }
      var out = { paints: [{ kind: 'linear', angle: 180, stops: st }] }; if (o.anim) out.anim = { kf: '0%, 86%, 100% { transform: translateX(0); }\n  88% { transform: translateX(-1.2%); }\n  92% { transform: translateX(1.6%); }\n  95% { transform: translateX(-.5%); }', timing: o.dur + 's steps(1, end) infinite' }; return out; } });
  /* --- D. Atmospheric & cinematic --- */
  gen({ id: 'starfield', name: 'Starfield', cat: 'atmos', desc: 'Twinkling, drifting or warp-speed stars.', method: 'canvas', anim: true, ctrls: ['c1', 'c2', 'pcount', 'psize', 'smode', 'speed', 'seed'], def: { c1: '#FFFFFF', c2: '#C4B5FD', pcount: 260, psize: 1.4, smode: 'twinkle', speed: 1, seed: 'stars' },
    render: eng('stars', function (o) { return { colors: [o.c1, o.c1, o.c2], count: o.pcount, size: o.psize, mode: o.smode, speed: o.speed, seed: o.seed }; }) });
  gen({ id: 'galaxy', name: 'Galaxy', cat: 'atmos', desc: 'Glowing core with faint spiral arms, slowly turning.', anim: true, ctrls: ['c1', 'c2', 'x', 'y', 'radius', 'anim', 'dur'], def: { c1: '#F0ABFC', c2: '#6366F1', x: 50, y: 50, radius: 55, anim: true, dur: 90 },
    render: function (o) { var out = { paints: [{ kind: 'radial', shape: 'circle', size: 'closest-side', at: [o.x, o.y], stops: [s('rgba(255,255,255,0.9)', 0, '%'), s(col(o.c1, 0.55), 8, '%'), s(col(o.c2, 0.25), r2(o.radius * 0.6), '%'), s(clr(o.c2), o.radius, '%')] }, { kind: 'conic', from: 0, at: [o.x, o.y], repeating: true, stops: [s(col(o.c1, 0.12), 0, '%'), s(clr(o.c1), 6, '%'), s(col(o.c2, 0.1), 12.5, '%')] }], el: { inset: '-40%', filter: 'blur(6px)' } };
      if (o.anim) out.anim = { kf: 'to { transform: rotate(360deg); }', timing: o.dur + 's linear infinite', origin: o.x + '% ' + o.y + '%' }; return out; } });
  gen({ id: 'nebula', name: 'Nebula clouds', cat: 'atmos', desc: 'Two coloured turbulence clouds glowing in space.', method: 'svg', ctrls: ['c1', 'c2', 'scale', 'contrast', 'rough', 'seed'], def: { c1: '#A78BFA', c2: '#F472B6', scale: 1, contrast: 2.6, rough: 5, seed: 'nebula' },
    render: function (o) { var n = seedNum(o.seed), f = 0.0018 / o.scale + 0.0006; return { paints: [{ kind: 'svg', svg: noiseSVG({ tile: 1200, freq: f, oct: o.rough, color: o.c2, k: o.contrast, off: -o.contrast * 0.55, seed: n + 9 }), tile: [1200, 1200], blend: 'screen' }, { kind: 'svg', svg: noiseSVG({ tile: 1200, freq: f * 1.3, oct: o.rough, color: o.c1, k: o.contrast, off: -o.contrast * 0.45, seed: n }), tile: [1200, 1200] }] }; } });
  gen({ id: 'clouds', name: 'Moving clouds', cat: 'atmos', desc: 'Soft clouds drifting sideways.', method: 'svg', anim: true, ctrls: ['c1', 'scale', 'contrast', 'seed', 'anim', 'dur'], def: { c1: '#FFFFFF', scale: 1, contrast: 2.2, seed: 'cloud', anim: true, dur: 60 },
    render: function (o) { var T = 1000; var out = { paints: [{ kind: 'svg', svg: noiseSVG({ tile: T, freq: 0.003 / o.scale + 0.001, oct: 5, color: o.c1, k: o.contrast, off: -o.contrast * 0.4, seed: seedNum(o.seed) }), tile: [T, T] }] }; if (o.anim) out.anim = { kf: 'from { background-position: 0 0; } to { background-position: ' + T + 'px 0; }', timing: o.dur + 's linear infinite' }; return out; } });
  gen({ id: 'float-particles', name: 'Floating particles', cat: 'atmos', desc: 'Glowing specks rising slowly, like dust in light.', method: 'canvas', anim: true, ctrls: ['c1', 'c2', 'pcount', 'psize', 'speed', 'glow', 'seed'], def: { c1: '#FDE68A', c2: '#F5F5F0', pcount: 70, psize: 2.2, speed: 0.4, glow: 40, seed: 'dust' },
    render: eng('particles', function (o) { return { colors: [o.c1, o.c2], count: o.pcount, size: o.psize, speed: o.speed, glow: o.glow / 4, style: 'twinkle', dir: 270, seed: o.seed }; }) });
  gen({ id: 'light-rays', name: 'Light rays', cat: 'atmos', desc: 'God rays fanning down from above, softly swaying.', anim: true, ctrls: ['c1', 'x', 'count', 'blur', 'anim', 'dur', 'amount'], def: { c1: '#FFF7D6', x: 50, count: 18, blur: 8, anim: true, dur: 9, amount: 30 },
    render: function (o) { var step = r2(100 / Math.max(4, o.count)); var out = { paints: [{ kind: 'conic', from: 150, at: [o.x, -10], repeating: true, stops: [s(col(o.c1, 0.22), 0, '%'), s(clr(o.c1), r2(step * 0.35), '%'), s(clr(o.c1), r2(step * 0.65), '%'), s(col(o.c1, 0.22), step, '%')] }], el: { filter: 'blur(' + o.blur + 'px)', mask: 'linear-gradient(to bottom, #000, transparent 85%)', inset: '0 -20%' } };
      if (o.anim) out.anim = { kf: 'from { transform: rotate(-' + r2(o.amount * 0.08) + 'deg); } to { transform: rotate(' + r2(o.amount * 0.08) + 'deg); }', timing: o.dur + 's ease-in-out infinite alternate', origin: o.x + '% 0' }; return out; } });
  gen({ id: 'spotlight', name: 'Spotlight', cat: 'atmos', desc: 'A focused pool of light. Move it anywhere.', ctrls: ['c1', 'x', 'y', 'radius', 'glow'], def: { c1: '#F5F5F0', x: 50, y: 0, radius: 70, glow: 22 },
    render: function (o) { return { paints: [{ kind: 'radial', shape: 'ellipse', size: 'farthest-side', at: [o.x, o.y], stops: [s(col(o.c1, o.glow / 100), 0, '%'), s(col(o.c1, o.glow / 300), r2(o.radius * 0.5), '%'), s(clr(o.c1), o.radius, '%')] }] }; } });
  gen({ id: 'fog', name: 'Atmospheric fog', cat: 'atmos', desc: 'Low rolling fog drifting across the bottom.', method: 'svg', anim: true, ctrls: ['c1', 'scale', 'contrast', 'seed', 'anim', 'dur'], def: { c1: '#CBD5E1', scale: 1.4, contrast: 1.6, seed: 'fog', anim: true, dur: 80 },
    render: function (o) { var T = 1400; var out = { paints: [{ kind: 'svg', svg: noiseSVG({ tile: T, freq: 0.002 / o.scale + 0.0005, oct: 4, color: o.c1, k: o.contrast, off: -o.contrast * 0.36, seed: seedNum(o.seed) }), tile: [T, T] }], el: { mask: 'linear-gradient(to top, #000 10%, transparent 75%)' } }; if (o.anim) out.anim = { kf: 'from { background-position: 0 0; } to { background-position: -' + T + 'px 0; }', timing: o.dur + 's linear infinite' }; return out; } });
  gen({ id: 'glow-orbs', name: 'Soft glowing orbs', cat: 'atmos', desc: 'Two warm lights pulsing out of sync.', anim: true, ctrls: ['c1', 'c2', 'radius', 'anim', 'dur'], def: { c1: '#B9F36B', c2: '#A78BFA', radius: 45, anim: true, dur: 5 },
    render: function (o) { var orb = function (c, x, y) { return { kind: 'radial', shape: 'circle', size: 'closest-side', at: [x, y], stops: [s(col(c, 0.5), 0, '%'), s(col(c, 0.15), 50, '%'), s(clr(c), 100, '%')], sizeCSS: o.radius * 2 + '% ' + o.radius * 2 * 1.6 + '%', posCSS: (x - 0) + '% ' + y + '%', norep: true }; };
      var out = { paints: [orb(o.c1, 15, 20), orb(o.c2, 85, 80)] }; if (o.anim) out.anim = { kf: 'from { opacity: var(--cbg-op, 1); } to { opacity: calc(var(--cbg-op, 1) * .55); }', timing: o.dur + 's ease-in-out infinite alternate' }; return out; } });
  gen({ id: 'cine-grain', name: 'Cinematic grain', cat: 'atmos', desc: 'Moving film grain with a vignette. Subtle, never flashing.', method: 'svg', anim: true, ctrls: ['noise', 'grain', 'glow', 'anim'], def: { noise: 30, grain: 0.75, glow: 55, anim: true },
    render: function (o) { var out = { paints: [{ kind: 'svg', svg: noiseSVG({ tile: 240, freq: o.grain, oct: 3, gray: true, opacity: o.noise / 100 }), tile: [240, 240], blend: 'overlay' }, { kind: 'radial', shape: 'ellipse', size: 'farthest-corner', at: [50, 50], stops: [s('rgba(0,0,0,0)', 40, '%'), s('rgba(0,0,0,' + r2(o.glow / 100) + ')', 100, '%')] }], el: { inset: '-10%' } };
      if (o.anim) out.anim = { kf: '0% { transform: translate(0, 0); } 20% { transform: translate(-3%, 2%); } 40% { transform: translate(2%, -3%); } 60% { transform: translate(-2%, 3%); } 80% { transform: translate(3%, -1%); } 100% { transform: translate(0, 0); }', timing: '1.6s steps(5) infinite' }; return out; } });
  gen({ id: 'light-trails', name: 'Light trails', cat: 'atmos', desc: 'Streaks of light racing across, like a long exposure.', method: 'canvas', anim: true, ctrls: ['c1', 'c2', 'count', 'thick', 'glow', 'speed', 'angle', 'seed'], def: { c1: '#B9F36B', c2: '#A78BFA', count: 14, thick: 2, glow: 40, speed: 1, angle: 0, seed: 'trails' },
    render: eng('trails', function (o) { return { colors: [o.c1, o.c2], count: o.count, thick: o.thick, glow: o.glow / 4, speed: o.speed, angle: Math.max(-40, Math.min(40, o.angle > 180 ? o.angle - 360 : o.angle)), seed: o.seed }; }) });
  gen({ id: 'ripples', name: 'Ripple rings', cat: 'atmos', desc: 'Concentric rings expanding from a point (CSS @property).', anim: true, ctrls: ['c1', 'x', 'y', 'gap', 'thick', 'anim', 'dur'], def: { c1: 'rgba(167,139,250,.35)', x: 50, y: 50, gap: 40, thick: 1.5, anim: true, dur: 3 },
    render: function (o) { var p = { kind: 'radial', shape: 'circle', size: 'farthest-corner', at: [o.x, o.y], repeating: true, stops: [s(clr(o.c1), 0), s(clr(o.c1), o.gap - o.thick), s(col(o.c1), o.gap - o.thick / 2), s(clr(o.c1), o.gap)] };
      var out = { paints: [p] }; if (o.anim) { out.ripple = { gap: o.gap, thick: o.thick, c: o.c1 }; out.anim = { kf: 'to { --cbg-r: ' + o.gap + 'px; }', timing: o.dur + 's linear infinite' }; } return out; } });
  /* --- E. Retro & experimental --- */
  gen({ id: 'retro-grid', name: 'Retro perspective grid', cat: 'retro', desc: '80s horizon floor with a glowing horizon line.', anim: true, ctrls: ['fill', 'c1', 'c2', 'size', 'thick', 'anim', 'dur'], def: { fill: '#120024', c1: '#FF5FD2', c2: '#7C3AED', size: 50, thick: 2, anim: true, dur: 1.6 },
    render: function (o) { var A = col(o.c1); var out = { fill: o.fill, paints: [{ kind: 'linear', angle: 90, stops: [s(A, 0), s(A, o.thick), s(clr(o.c1), o.thick)], tile: [o.size, o.size] }, { kind: 'linear', angle: 180, stops: [s(A, 0), s(A, o.thick), s(clr(o.c1), o.thick)], tile: [o.size, o.size] }], el: { inset: '50% -80% -40% -80%', transform: 'perspective(260px) rotateX(70deg)', origin: '50% 0', mask: 'linear-gradient(to bottom, transparent, #000 25%)', glowTop: o.c2 }, raster: 'perspective' };
      if (o.anim) out.anim = { kf: 'from { background-position: 0 0, 0 0; } to { background-position: 0 ' + o.size + 'px, 0 ' + o.size + 'px; }', timing: o.dur + 's linear infinite' }; return out; } });
  gen({ id: 'vapor-sun', name: 'Vaporwave sunset', cat: 'retro', desc: 'Striped retro sun over a pastel sky.', method: 'svg', ctrls: ['c1', 'c2', 'c3', 'count', 'y'], def: { c1: '#FFD36E', c2: '#FF5FA2', c3: '#2A0B4A', count: 7, y: 58 },
    render: function (o) { var W = 1440, H = 900, R = 230, cy = H * o.y / 100, body = "<defs><linearGradient id='sky' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='" + hx(o.c3) + "'/><stop offset='1' stop-color='" + hx(C.mix(o.c2, o.c3, 0.4, 'oklab')) + "'/></linearGradient><linearGradient id='sun' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='" + hx(o.c1) + "'/><stop offset='1' stop-color='" + hx(o.c2) + "'/></linearGradient><mask id='m'><rect width='" + W + "' height='" + H + "' fill='#fff'/>";
      for (var i = 0; i < Math.min(14, o.count); i++) { var yy = cy + i * (R / o.count) * 1.05; body += "<rect x='0' y='" + r2(yy) + "' width='" + W + "' height='" + r2(2 + i * 1.6) + "' fill='#000'/>"; }
      body += "</mask></defs><rect width='" + W + "' height='" + H + "' fill='url(#sky)'/><circle cx='" + W / 2 + "' cy='" + r2(cy) + "' r='" + R + "' fill='url(#sun)' mask='url(#m)'/>";
      return { paints: [{ kind: 'svg', svg: svgDoc(W, H, body, " preserveAspectRatio='xMidYMid slice'"), cover: true }] }; } });
  gen({ id: 'synthwave', name: 'Synthwave mountains', cat: 'retro', desc: 'Wireframe mountains and a neon horizon.', method: 'svg', ctrls: ['fill', 'c1', 'c2', 'amp', 'seed'], def: { fill: '#0D0221', c1: '#FF2E97', c2: '#00E5FF', amp: 160, seed: 'synth' },
    render: function (o) { var r = seeded(o, 's'), W = 1440, H = 900, hz = H * 0.62, pts = [[0, hz]], x; for (x = 0; x <= W; x += 60) pts.push([x, hz - Math.abs(Math.sin(x / W * 9 + r.range(0, 2))) * o.amp * r.range(0.3, 1)]); pts.push([W, hz]);
      var d = 'M' + pts.map(function (p) { return r2(p[0]) + ' ' + r2(p[1]); }).join('L') + 'Z', body = "<defs><linearGradient id='s' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='" + hx(o.fill) + "'/><stop offset='1' stop-color='" + hx(C.mix(o.c1, o.fill, 0.6, 'oklab')) + "'/></linearGradient></defs><rect width='" + W + "' height='" + hz + "' fill='url(#s)'/><path d='" + d + "' fill='" + hx(o.fill) + "' stroke='" + hx(o.c2) + "' stroke-width='2'/>";
      for (var i = 1; i < pts.length - 1; i += 2) body += "<path d='M" + r2(pts[i][0]) + ' ' + r2(pts[i][1]) + 'L' + r2(pts[i][0] + r.range(-40, 40)) + ' ' + hz + "' stroke='" + hx(o.c2) + "' stroke-opacity='.45'/>";
      body += "<rect y='" + r2(hz - 2) + "' width='" + W + "' height='4' fill='" + hx(o.c1) + "'/>";
      return { fill: o.fill, paints: [{ kind: 'svg', svg: svgDoc(W, H, body, " preserveAspectRatio='xMidYMid slice'"), cover: true }] }; } });
  gen({ id: 'pixels', name: 'Pixel pattern', cat: 'retro', desc: 'Seeded pixel-art noise in up to three colours.', method: 'svg', ctrls: ['c1', 'c2', 'c3', 'size', 'density', 'seed'], def: { c1: '#B9F36B', c2: '#A78BFA', c3: '#2B3136', size: 10, density: 35, seed: 'px' },
    render: function (o) { var r = seeded(o, 'p'), n = 16, body = '', cols = [o.c1, o.c2, o.c3]; for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (r() < o.density / 100) body += "<rect x='" + x * o.size + "' y='" + y * o.size + "' width='" + o.size + "' height='" + o.size + "' fill='" + hx(cols[r.int(0, 2)]) + "'/>"; return { paints: [{ kind: 'svg', svg: svgDoc(n * o.size, n * o.size, body, " shape-rendering='crispEdges'"), tile: [n * o.size, n * o.size] }] }; } });
  gen({ id: 'scanlines', name: 'CRT scanlines', cat: 'retro', desc: 'Horizontal phosphor lines with an optional rolling bar.', anim: true, ctrls: ['c1', 'gap', 'thick', 'anim', 'dur'], def: { c1: 'rgba(0,0,0,.35)', gap: 4, thick: 2, anim: false, dur: 8 },
    render: function (o) { var out = { paints: [{ kind: 'linear', angle: 180, stops: [s(col(o.c1), 0), s(col(o.c1), o.thick), s(clr(o.c1), o.thick)], tile: [8, o.gap] }, { kind: 'linear', angle: 180, stops: [s('rgba(255,255,255,0)', 0, '%'), s('rgba(255,255,255,0.06)', 50, '%'), s('rgba(255,255,255,0)', 100, '%')], sizeCSS: '100% 30%', posCSS: '0 -40%', norep: true }].reverse() };
      if (o.anim) out.anim = { kf: 'from { background-position: 0 -40%, 0 0; } to { background-position: 0 140%, 0 0; }', timing: o.dur + 's linear infinite' }; return out; } });
  gen({ id: 'halftone', name: 'Halftone', cat: 'retro', desc: 'Print-style dots that grow along a direction.', method: 'svg', ctrls: ['c1', 'size', 'angle'], def: { c1: '#A78BFA', size: 18, angle: 135 },
    render: function (o) { var W = 1440, H = 900, z = Math.max(8, o.size), body = '', a = o.angle * Math.PI / 180, dx = Math.sin(a), dy = -Math.cos(a), L = Math.abs(W * dx) + Math.abs(H * dy); for (var y = 0; y < H + z; y += z) for (var x = ((y / z) % 2) * z / 2; x < W + z; x += z) { var t = ((x - W / 2) * dx + (y - H / 2) * dy) / L + 0.5; if (t > 0.02) body += "<circle cx='" + r2(x) + "' cy='" + r2(y) + "' r='" + r2(Math.min(1, t) * z * 0.55) + "'/>"; }
      return { paints: [{ kind: 'svg', svg: svgDoc(W, H, "<g fill='" + hx(o.c1) + "'>" + body + '</g>', " preserveAspectRatio='xMidYMid slice'"), cover: true }] }; } });
  gen({ id: 'checker', name: 'Checkerboard', cat: 'retro', desc: 'Classic two-colour checks, any size.', ctrls: ['c1', 'c2', 'size', 'rot'].concat(PAT_MOTION), def: { c1: '#1E2125', c2: '#16181B', size: 32, rot: 0, drift: 'none', speed: 1 },
    render: function (o) { var p = { kind: 'conic', from: 0, at: [50, 50], stops: [s(col(o.c1), 0, '%'), s(col(o.c1), 25, '%'), s(col(o.c2), 25, '%'), s(col(o.c2), 50, '%'), s(col(o.c1), 50, '%'), s(col(o.c1), 75, '%'), s(col(o.c2), 75, '%'), s(col(o.c2), 100, '%')], tile: [o.size * 2, o.size * 2] }; return { paints: [p], drift: tileDrift(o, [p]) }; } });
  gen({ id: 'memphis', name: 'Memphis pattern', cat: 'retro', desc: 'Playful squiggles, triangles and confetti.', method: 'svg', ctrls: ['c1', 'c2', 'c3', 'size', 'density', 'seed'].concat(PAT_MOTION), def: { c1: '#FF5FA2', c2: '#22D3EE', c3: '#FFD36E', size: 220, density: 50, seed: 'memphis', drift: 'none', speed: 1 },
    render: function (o) { var r = seeded(o, 'm'), T = o.size, body = '', cols = [o.c1, o.c2, o.c3], n = Math.round(3 + o.density / 8); for (var i = 0; i < n; i++) { var c = hx(r.pick(cols)), x = r2(r.range(10, T - 10)), y = r2(r.range(10, T - 10)), k = r.int(0, 3), rot = r.int(0, 360); if (k === 0) body += "<path d='M" + x + ' ' + y + 'q6 -10 12 0t12 0t12 0' + "' fill='none' stroke='" + c + "' stroke-width='3' stroke-linecap='round' transform='rotate(" + rot + ' ' + x + ' ' + y + ")'/>"; else if (k === 1) body += "<path d='M" + x + ' ' + y + 'l10 -16l10 16z' + "' fill='" + c + "' transform='rotate(" + rot + ' ' + x + ' ' + y + ")'/>"; else if (k === 2) body += "<circle cx='" + x + "' cy='" + y + "' r='4' fill='" + c + "'/>"; else body += "<rect x='" + x + "' y='" + y + "' width='14' height='4' rx='2' fill='" + c + "' transform='rotate(" + rot + ' ' + x + ' ' + y + ")'/>"; }
      var p = { kind: 'svg', svg: svgDoc(T, T, body), tile: [T, T] }; return { paints: [p], drift: tileDrift(o, [p]) }; } });
  gen({ id: 'dither', name: 'Dithered fade', cat: 'retro', desc: 'Ordered (Bayer) dither from one colour to another.', method: 'svg', ctrls: ['c1', 'c2', 'size', 'count'], def: { c1: '#A78BFA', c2: '#151719', size: 4, count: 10 },
    render: function (o) { var B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], W = 1440, H = 900, z = Math.max(2, o.size), bands = Math.max(4, Math.min(16, o.count)), defs = '', body = "<rect width='" + W + "' height='" + H + "' fill='" + hx(o.c2) + "'/>";
      for (var b = 0; b < bands; b++) { var lvl = Math.round((1 - b / (bands - 1)) * 16), cells = ''; for (var i = 0; i < 16; i++) if (B[i] < lvl) cells += "<rect x='" + (i % 4) * z + "' y='" + Math.floor(i / 4) * z + "' width='" + z + "' height='" + z + "'/>"; defs += "<pattern id='p" + b + "' width='" + z * 4 + "' height='" + z * 4 + "' patternUnits='userSpaceOnUse'><g fill='" + hx(o.c1) + "'>" + cells + '</g></pattern>'; body += "<rect y='" + r2(b * H / bands) + "' width='" + W + "' height='" + r2(H / bands + 1) + "' fill='url(#p" + b + ")'/>"; }
      return { paints: [{ kind: 'svg', svg: svgDoc(W, H, '<defs>' + defs + '</defs>' + body, " preserveAspectRatio='xMidYMid slice' shape-rendering='crispEdges'"), cover: true }] }; } });
  gen({ id: 'retro-ui', name: 'Retro computer windows', cat: 'retro', desc: 'Tiled little windows with title bars, like an old desktop.', method: 'svg', ctrls: ['fill', 'c1', 'c2', 'size'].concat(PAT_MOTION), def: { fill: '#008B8B', c1: '#E5E5E5', c2: '#1E3A8A', size: 200, drift: 'none', speed: 1 },
    render: function (o) { var T = o.size, w = T * 0.6, h = T * 0.42, x = T * 0.15, y = T * 0.2, a = hx(o.c1), b = hx(o.c2); var body = "<rect x='" + r2(x + 4) + "' y='" + r2(y + 4) + "' width='" + r2(w) + "' height='" + r2(h) + "' fill='#000' fill-opacity='.35'/><rect x='" + r2(x) + "' y='" + r2(y) + "' width='" + r2(w) + "' height='" + r2(h) + "' fill='" + a + "' stroke='#000' stroke-opacity='.5'/><rect x='" + r2(x + 3) + "' y='" + r2(y + 3) + "' width='" + r2(w - 6) + "' height='14' fill='" + b + "'/><rect x='" + r2(x + w - 15) + "' y='" + r2(y + 5) + "' width='10' height='10' fill='" + a + "'/><rect x='" + r2(x + 10) + "' y='" + r2(y + 28) + "' width='" + r2(w * 0.5) + "' height='5' fill='#000' fill-opacity='.25'/><rect x='" + r2(x + 10) + "' y='" + r2(y + 40) + "' width='" + r2(w * 0.7) + "' height='5' fill='#000' fill-opacity='.25'/>";
      var p = { kind: 'svg', svg: svgDoc(T, T, body), tile: [T, T] }; return { fill: o.fill, paints: [p], drift: tileDrift(o, [p]) }; } });
  gen({ id: 'pixel-stars', name: 'Animated pixel stars', cat: 'retro', desc: 'Blinking square stars, 8-bit style.', method: 'canvas', anim: true, ctrls: ['c1', 'c2', 'pcount', 'psize', 'speed', 'seed'], def: { c1: '#FFFFFF', c2: '#FFD36E', pcount: 120, psize: 2, speed: 0.15, seed: 'pxstars' },
    render: eng('particles', function (o) { return { colors: [o.c1, o.c2], count: o.pcount, size: o.psize, speed: o.speed, style: 'squares', twinkle: 1, seed: o.seed, alpha: 1 }; }) });
  gen({ id: 'comic', name: 'Comic burst', cat: 'retro', desc: 'Speed lines bursting from a point over halftone dots.', ctrls: ['c1', 'c2', 'x', 'y', 'count', 'size'], def: { c1: '#FFD36E', c2: '#FF5FA2', x: 50, y: 50, count: 36, size: 14 },
    render: function (o) { var st = r2(100 / Math.max(8, o.count)); return { fill: o.c1, paints: [{ kind: 'radial', shape: 'circle', size: 'closest-side', at: [50, 50], stops: [s(col(o.c2, 0.5), 0), s(col(o.c2, 0.5), o.size * 0.22), s(clr(o.c2), o.size * 0.22 + 0.8)], tile: [o.size, o.size] }, { kind: 'conic', from: 0, at: [o.x, o.y], repeating: true, stops: [s(col(o.c2, 0.85), 0, '%'), s(col(o.c2, 0.85), r2(st / 2), '%'), s(clr(o.c2), r2(st / 2), '%'), s(clr(o.c2), st, '%')] }] }; } });
  /* --- F. Interactive & animated --- */
  gen({ id: 'cursor-spotlight', name: 'Cursor spotlight', cat: 'interactive', desc: 'A soft light that follows the pointer (touch too).', method: 'css+js', inter: true, ctrls: ['c1', 'shape', 'glow', 'follow', 'x', 'y'], def: { c1: '#B9F36B', shape: 320, glow: 25, follow: 0.15, x: 50, y: 40 },
    render: function (o) { return { follow: true, pointer: { follow: o.follow }, paints: [{ kind: 'radial', shape: 'circle', size: [o.shape], at: [o.x, o.y], stops: [s(col(o.c1, o.glow / 100), 0, '%'), s(col(o.c1, o.glow / 350), 45, '%'), s(clr(o.c1), 100, '%')] }] }; } });
  gen({ id: 'particle-field', name: 'Interactive particle field', cat: 'interactive', desc: 'Hundreds of dots that scatter away from (or swarm toward) the cursor.', method: 'canvas', anim: true, inter: true, perf: 'medium', ctrls: ['c1', 'c2', 'pcount', 'psize', 'speed', 'mouse', 'irad', 'seed'], def: { c1: '#B9F36B', c2: '#A78BFA', pcount: 260, psize: 1.6, speed: 0.3, mouse: 'repel', irad: 140, seed: 'field' },
    render: eng('particles', function (o) { return { colors: [o.c1, o.c2], count: o.pcount, size: o.psize, speed: o.speed, mouse: o.mouse === 'connect' ? 'repel' : o.mouse, irad: o.irad, strength: 1.4, seed: o.seed }; }) });
  gen({ id: 'cursor-gradient', name: 'Cursor-reactive gradient', cat: 'interactive', desc: 'Two colour fields: one follows the pointer, one stays.', method: 'css+js', inter: true, ctrls: ['fill', 'c1', 'c2', 'radius', 'follow'], def: { fill: '#101114', c1: '#A78BFA', c2: '#B9F36B', radius: 60, follow: 0.08 },
    render: function (o) { return { fill: o.fill, follow: true, pointer: { follow: o.follow }, paints: [{ kind: 'radial', shape: 'circle', size: 'farthest-corner', at: [70, 30], stops: [s(col(o.c1, 0.6), 0, '%'), s(clr(o.c1), o.radius, '%')] }, { kind: 'radial', shape: 'circle', size: 'farthest-corner', at: [20, 80], stops: [s(col(o.c2, 0.35), 0, '%'), s(clr(o.c2), o.radius, '%')], fixed: true }] }; } });
  gen({ id: 'mouse-blobs', name: 'Mouse-following blobs', cat: 'interactive', desc: 'Glowing blobs chase the pointer with springy lag.', method: 'canvas', anim: true, inter: true, ctrls: ['c1', 'c2', 'c3', 'count', 'shape', 'follow', 'speed', 'seed'], def: { c1: '#B9F36B', c2: '#A78BFA', c3: '#22D3EE', count: 4, shape: 220, follow: 0.06, speed: 1, seed: 'mblobs' },
    render: eng('blobs', function (o) { return { colors: [o.c1, o.c2, o.c3], count: Math.min(8, o.count), size: o.shape, follow: o.follow, speed: o.speed, seed: o.seed }; }) });
  gen({ id: 'animated-mesh', name: 'Animated mesh gradient', cat: 'interactive', desc: 'True point-blended mesh (canvas, OKLab) with slow drift.', method: 'canvas', anim: true, ctrls: ['fill', 'c1', 'c2', 'c3', 'speed', 'seed'], def: { fill: '#120F1F', c1: '#B9F36B', c2: '#A78BFA', c3: '#22D3EE', speed: 1, seed: 'amesh' },
    render: function (o) { var r = seeded(o, 'am'), pts = [o.c1, o.c2, o.c3, o.c2].map(function (c) { return { x: r.range(10, 90), y: r.range(10, 90), c: hx(c), r: r.range(40, 70) }; }); return { engine: 'mesh', eo: { points: pts, base: hx(o.fill), speed: o.speed, res: 80 } }; } });
  gen({ id: 'interactive-grid', name: 'Interactive grid', cat: 'interactive', desc: 'A dot grid that bulges away from the cursor.', method: 'canvas', inter: true, ctrls: ['c1', 'c2', 'gap', 'psize', 'irad'], def: { c1: '#F5F5F0', c2: '#B9F36B', gap: 28, psize: 1.5, irad: 160 },
    render: eng('grid', function (o) { return { colors: [o.c1, o.c2], gap: o.gap, size: o.psize, irad: o.irad, alpha: 0.35 }; }) });
  gen({ id: 'click-ripple', name: 'Ripple on click', cat: 'interactive', desc: 'Tap or click anywhere to send out rings. Optional auto ripples.', method: 'canvas', anim: true, inter: true, ctrls: ['c1', 'c2', 'thick', 'speed', 'click'], def: { c1: '#B9F36B', c2: '#A78BFA', thick: 2, speed: 1, click: true },
    render: eng('ripples', function (o) { return { colors: [o.c1, o.c2], thick: o.thick, speed: o.speed, click: o.click !== false, auto: o.click === false ? 2 : 3.5 }; }) });
  gen({ id: 'scroll-gradient', name: 'Scroll-reactive gradient', cat: 'interactive', desc: 'The gradient turns as visitors scroll down the page.', method: 'css+js', inter: true, ctrls: ['c1', 'c2', 'c3', 'angle', 'scrollamt'], def: { c1: '#151719', c2: '#3B2A6B', c3: '#B9F36B', angle: 180, scrollamt: 50 },
    render: function (o) { return { scroll: true, scrollAmt: o.scrollamt, paints: [{ kind: 'linear', angle: o.angle, stops: [s(col(o.c1), 0, '%'), s(col(o.c2), 60, '%'), s(col(o.c3), 120, '%')] }] }; } });
  gen({ id: 'parallax', name: 'Parallax shapes', cat: 'interactive', desc: 'Floating shapes that shift with the pointer. Stack layers at different depths.', method: 'css+js', inter: true, ctrls: ['c1', 'c2', 'count', 'depth', 'follow', 'seed'], def: { c1: '#B9F36B', c2: '#A78BFA', count: 10, depth: 30, follow: 0.1, seed: 'para' },
    render: function (o) { var r = seeded(o, 'px'), W = 1440, H = 900, body = ''; for (var i = 0; i < Math.min(30, o.count); i++) { var c = hx(i % 2 ? o.c2 : o.c1), x = r2(r.range(0, W)), y = r2(r.range(0, H)), z = r2(r.range(8, 34)); body += r() < 0.5 ? "<circle cx='" + x + "' cy='" + y + "' r='" + z / 2 + "' fill='none' stroke='" + c + "' stroke-width='2'/>" : "<rect x='" + x + "' y='" + y + "' width='" + z + "' height='" + z + "' rx='4' fill='" + c + "' fill-opacity='.7' transform='rotate(" + r.int(0, 90) + ' ' + x + ' ' + y + ")'/>"; }
      return { pointer: { follow: o.follow }, paints: [{ kind: 'svg', svg: svgDoc(W, H, body, " preserveAspectRatio='xMidYMid slice'"), cover: true }], el: { parallax: o.depth, inset: '-' + o.depth + 'px' } }; } });
  gen({ id: 'floating-shapes', name: 'Floating geometric shapes', cat: 'interactive', desc: 'Outlined shapes bobbing gently up and down.', method: 'svg', anim: true, ctrls: ['c1', 'c2', 'count', 'seed', 'anim', 'dur', 'amount'], def: { c1: '#B9F36B', c2: '#A78BFA', count: 12, seed: 'float', anim: true, dur: 7, amount: 40 },
    render: function (o) { var r = seeded(o, 'fs'), W = 1440, H = 900, body = ''; for (var i = 0; i < Math.min(30, o.count); i++) { var c = hx(i % 2 ? o.c2 : o.c1), x = r2(r.range(40, W - 40)), y = r2(r.range(40, H - 40)), z = r2(r.range(18, 56)), k = r.int(0, 2); body += k === 0 ? "<circle cx='" + x + "' cy='" + y + "' r='" + z / 2 + "' fill='none' stroke='" + c + "' stroke-width='2.5'/>" : k === 1 ? "<path d='M" + x + ' ' + r2(y - z / 2) + 'l' + r2(z / 2) + ' ' + z + 'h-' + z + "z' fill='none' stroke='" + c + "' stroke-width='2.5' stroke-linejoin='round'/>" : "<rect x='" + r2(x - z / 2) + "' y='" + r2(y - z / 2) + "' width='" + z + "' height='" + z + "' rx='5' fill='none' stroke='" + c + "' stroke-width='2.5' transform='rotate(" + r.int(0, 60) + ' ' + x + ' ' + y + ")'/>"; }
      var out = { paints: [{ kind: 'svg', svg: svgDoc(W, H, body, " preserveAspectRatio='xMidYMid slice'"), cover: true }] }; if (o.anim) out.anim = { kf: 'from { transform: translateY(-' + r2(o.amount * 0.15) + '%); } to { transform: translateY(' + r2(o.amount * 0.15) + '%); }', timing: o.dur + 's ease-in-out infinite alternate' }; return out; } });
  gen({ id: 'animated-noise', name: 'Animated noise', cat: 'interactive', desc: 'Sparse flickering pixels, like a living texture.', method: 'canvas', anim: true, ctrls: ['c1', 'c2', 'size', 'speed', 'seed'], def: { c1: '#B9F36B', c2: '#A78BFA', size: 4, speed: 0.6, seed: 'anoise' },
    render: eng('noise', function (o) { return { colors: [o.c1, o.c2], scale: Math.max(1, Math.min(12, o.size)), fps: Math.round(4 + o.speed * 8), mode: 'blocks', seed: o.seed }; }) });
  gen({ id: 'wave-field', name: 'Dynamic wave field', cat: 'interactive', desc: 'A grid of dots riding an ocean of waves; the cursor pushes them.', method: 'canvas', anim: true, inter: true, ctrls: ['c1', 'c2', 'gap', 'psize', 'speed', 'turb', 'irad'], def: { c1: '#A78BFA', c2: '#B9F36B', gap: 26, psize: 1.6, speed: 1, turb: 1, irad: 140 },
    render: eng('grid', function (o) { return { colors: [o.c1, o.c2], gap: o.gap, size: o.psize, speed: o.speed, strength: o.turb, irad: o.irad, mode: 'wave', alpha: 0.6 }; }) });
  gen({ id: 'constellation', name: 'Interactive constellation', cat: 'interactive', desc: 'Sparse stars that draw constellation lines to your cursor.', method: 'canvas', anim: true, inter: true, ctrls: ['c1', 'c2', 'pcount', 'links', 'irad', 'speed', 'seed'], def: { c1: '#F5F5F0', c2: '#A78BFA', pcount: 60, links: 110, irad: 200, speed: 0.15, seed: 'constel' },
    render: eng('particles', function (o) { return { colors: [o.c1, o.c2], count: o.pcount, size: 1.6, links: o.links, irad: o.irad, mouse: 'connect', speed: o.speed, style: 'twinkle', seed: o.seed }; }) });
  gen({ id: 'tilt-grid', name: 'Motion-reactive grid', cat: 'interactive', desc: 'A grid plane that tilts toward the pointer in 3D.', method: 'css+js', inter: true, ctrls: ['c1', 'size', 'thick', 'depth', 'follow'], def: { c1: 'rgba(185,243,107,.25)', size: 48, thick: 1, depth: 14, follow: 0.08 },
    render: function (o) { var A = col(o.c1); return { pointer: { follow: o.follow }, paints: [{ kind: 'linear', angle: 90, stops: [s(A, 0), s(A, o.thick), s(clr(o.c1), o.thick)], tile: [o.size, o.size] }, { kind: 'linear', angle: 180, stops: [s(A, 0), s(A, o.thick), s(clr(o.c1), o.thick)], tile: [o.size, o.size] }], el: { inset: '-15%', tilt: o.depth } }; } });
  gen({ id: 'flow-field', name: 'Flow field', cat: 'interactive', desc: 'Particles tracing an invisible current, leaving silky trails.', method: 'canvas', anim: true, perf: 'medium', ctrls: ['c1', 'c2', 'pcount', 'thick', 'speed', 'turb', 'seed'], def: { c1: '#B9F36B', c2: '#A78BFA', pcount: 160, thick: 1.1, speed: 1, turb: 1, seed: 'flowf' },
    render: eng('flow', function (o) { return { colors: [o.c1, o.c2], count: o.pcount, thick: o.thick, speed: o.speed, scale: o.turb, seed: o.seed }; }) });
  /* original Codely concepts */
  gen({ id: 'code-confetti', name: 'Code confetti', cat: 'tech', desc: 'Scattered brackets, tags and semicolons. Very Codely.', method: 'svg', ctrls: ['c1', 'c2', 'size', 'density', 'seed'].concat(PAT_MOTION), def: { c1: 'rgba(185,243,107,.35)', c2: 'rgba(167,139,250,.35)', size: 260, density: 50, seed: 'confetti', drift: 'none', speed: 1 },
    render: function (o) { var r = seeded(o, 'cc'), T = o.size, body = '', toks = ['{ }', '</>', ';', '()', '[ ]', '=>', '#', '&&', '//', '::'], n = Math.round(4 + o.density / 7); for (var i = 0; i < n; i++) { var c = i % 2 ? o.c2 : o.c1; body += "<text x='" + r2(r.range(4, T - 30)) + "' y='" + r2(r.range(16, T - 6)) + "' fill='" + hx(c) + "' fill-opacity='" + r2(C.parse(c).a) + "' transform='rotate(" + r.int(-25, 25) + ")' transform-origin='center'>" + r.pick(toks).replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;') + '</text>'; }
      var p = { kind: 'svg', svg: svgDoc(T, T, "<g font-family='ui-monospace, Menlo, Consolas, monospace' font-size='16' font-weight='700'>" + body + '</g>'), tile: [T, T] }; return { paints: [p], drift: tileDrift(o, [p]) }; } });
  gen({ id: 'bento-glow', name: 'Bento glow grid', cat: 'modern', desc: 'Faint bento-box cells with a glow bleeding through. Original Codely look.', ctrls: ['c1', 'c2', 'size', 'gap', 'glow', 'x', 'y'], def: { c1: '#B9F36B', c2: 'rgba(245,245,240,.06)', size: 120, gap: 10, glow: 30, x: 70, y: 30 },
    render: function (o) { var cell = o.size, g = o.gap, B = col(o.c2); return { paints: [{ kind: 'linear', angle: 90, stops: [s(clr(o.c2), 0), s(clr(o.c2), cell - g), s(B, cell - g), s(B, cell)], tile: [cell, cell] }, { kind: 'linear', angle: 180, stops: [s(clr(o.c2), 0), s(clr(o.c2), cell - g), s(B, cell - g), s(B, cell)], tile: [cell, cell] }, { kind: 'radial', shape: 'ellipse', size: 'farthest-side', at: [o.x, o.y], stops: [s(col(o.c1, o.glow / 100), 0, '%'), s(clr(o.c1), 100, '%')] }] }; } });
  gen({ id: 'image', name: 'Image overlay', cat: 'minimal', desc: 'Your own photo or texture as a layer (PNG, JPEG or WebP up to 1.5 MB, stays in your browser).', method: 'css', ctrls: [], def: { src: '' }, image: true,
    render: function (o) { return { paints: o.src ? [{ kind: 'image', src: o.src, cover: true }] : [] }; } });

  var CATS = [['minimal', 'Minimal & professional'], ['modern', 'Modern & creative'], ['tech', 'Futuristic & techy'], ['atmos', 'Atmospheric & cinematic'], ['retro', 'Retro & experimental'], ['interactive', 'Interactive & animated']];

  /* ---------------- config validation ---------------- */
  var BLENDS = ['normal', 'multiply', 'screen', 'overlay', 'soft-light', 'hard-light', 'color-dodge', 'color-burn', 'lighten', 'darken', 'difference', 'exclusion', 'hue', 'saturation', 'color', 'luminosity'];
  var IMG_RE = /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/;
  var LIMITS = { layers: 10, canvas: 3, imageBytes: 1.5 * 1024 * 1024 };
  function uid() { return 'l' + Math.random().toString(36).slice(2, 8); }
  function normOpts(g, o) {
    o = o && typeof o === 'object' ? o : {}; var out = {};
    Object.keys(g.def).forEach(function (k) {
      var d = g.def[k], v = o[k], c = CTRL[k];
      if (k === 'gradient') { out.gradient = G.normalize(v || G.DEFAULT); return; }
      if (k === 'src') { out.src = typeof v === 'string' && IMG_RE.test(v) && v.length < LIMITS.imageBytes * 1.4 ? v : ''; return; }
      if (!c) { out[k] = d; return; }
      if (c.t === 'color') { var p = v == null ? null : C.parse(v); out[k] = p ? C.css(p) : d; }
      else if (c.t === 'range') { var n = v == null || v === '' || isNaN(+v) ? d : +v; var lo = Math.min(c.min, d), hi = Math.max(c.max, d); if (k === 'pcount') hi = Math.max(400, d); out[k] = Math.min(hi, Math.max(lo, n)); }
      else if (c.t === 'select') { out[k] = c.opts.some(function (x) { return x[0] === v; }) ? v : d; }
      else if (c.t === 'toggle') out[k] = v == null ? d : !!v;
      else if (c.t === 'seed') out[k] = v == null ? d : String(v).replace(/[^\w-]/g, '').slice(0, 24) || d;
      else out[k] = d;
    });
    return out;
  }
  function layer(genId, o, extra) {
    var g = BY[genId] || BY.solid; extra = extra || {};
    return { id: extra.id || uid(), gen: g.id, name: String(extra.name || g.name).replace(/[<>]/g, '').slice(0, 40), visible: extra.visible !== false, locked: !!extra.locked, opacity: Math.min(1, Math.max(0, extra.opacity == null ? 1 : +extra.opacity)), blend: BLENDS.indexOf(extra.blend) !== -1 ? extra.blend : 'normal', o: normOpts(g, o) };
  }
  function normalize(cfg) {
    cfg = cfg && typeof cfg === 'object' ? cfg : {};
    var out = { v: 1, name: String(cfg.name || 'Untitled background').replace(/[<>]/g, '').slice(0, 60), bg: C.valid(cfg.bg) ? C.hex(cfg.bg) : '#0E0F11', w: Math.round(Math.min(7680, Math.max(160, +cfg.w || 1440))), h: Math.round(Math.min(4320, Math.max(160, +cfg.h || 900))), layers: [], fx: {} };
    var f = cfg.fx || {}; out.fx = { vignette: Math.min(100, Math.max(0, +f.vignette || 0)), brightness: Math.min(160, Math.max(40, +f.brightness || 100)), contrast: Math.min(160, Math.max(40, +f.contrast || 100)), saturate: Math.min(200, Math.max(0, f.saturate == null ? 100 : +f.saturate)), intensity: Math.min(100, Math.max(0, f.intensity == null ? 100 : +f.intensity)) };
    var canvases = 0;
    (Array.isArray(cfg.layers) ? cfg.layers : []).slice(0, LIMITS.layers).forEach(function (l) { if (!l || !BY[l.gen]) return; var L = layer(l.gen, l.o, l); if (BY[L.gen].method === 'canvas' || (L.gen === 'gradient' && L.o.gradient.type === 'mesh' && L.o.gradient.mesh.mode === 'canvas')) { canvases++; if (canvases > LIMITS.canvas) return; } out.layers.push(L); });
    return out;
  }
  function check(cfg) { /* warnings for the UI (never silently drops visible work) */
    var w = [], c = 0, heavy = 0;
    cfg.layers.forEach(function (l) { var g = BY[l.gen]; if (!l.visible) return; if (g.method === 'canvas') c++; if (g.perf === 'medium') heavy++; if ((l.o.blur || 0) > 60) heavy++; if (l.o.pcount > 250) heavy++; });
    if (c >= LIMITS.canvas) w.push('Maximum of ' + LIMITS.canvas + ' animated canvas layers reached (keeps pages fast).');
    if (heavy >= 3) w.push('This stack is heavy: several blurred or particle layers. Fine for a hero, slow for a whole page.');
    if (cfg.layers.length >= LIMITS.layers) w.push('Maximum of ' + LIMITS.layers + ' layers.');
    return w;
  }

  /* ---------------- compositor: config -> exact HTML / CSS / JS ---------------- */
  function imgsWithVars(out, images) {
    if (out.follow) images = images.map(function (im, i) { return out.paints[i].fixed ? im : im.replace(/ at (-?[\d.]+)% (-?[\d.]+)%/, ' at var(--cbg-x, $1%) var(--cbg-y, $2%)'); });
    if (out.scroll) images = images.map(function (im) { return im.replace(/linear-gradient\((-?[\d.]+)deg/, function (m, a) { return 'linear-gradient(calc(' + a + 'deg + var(--cbg-scroll, 0) * ' + r2(out.scrollAmt * 3.6) + 'deg)'; }).replace(/(\d+(?:\.\d+)?)%\)$/, function (m, p) { return 'calc(' + p + '% - var(--cbg-scroll, 0) * 60%))'; }); });
    if (out.ripple) images = images.map(function (im) { var g = out.ripple.gap, t = out.ripple.thick; return im.replace(/repeating-radial-gradient\((.*?), [^,]+ 0px, [^,]+ [\d.]+px, ([^,]+) [\d.]+px, ([^,]+) [\d.]+px\)$/, function (m, head, mid, end) { return 'repeating-radial-gradient(' + head + ', ' + end + ' var(--cbg-r), ' + end + ' calc(var(--cbg-r) + ' + r2(g - t) + 'px), ' + mid + ' calc(var(--cbg-r) + ' + r2(g - t / 2) + 'px), ' + end + ' calc(var(--cbg-r) + ' + g + 'px))'; }); });
    return images;
  }
  function renderLayer(l) { var g = BY[l.gen]; try { return g.render(l.o) || { paints: [] }; } catch (e) { return { paints: [], error: e.message }; } }
  function build(input, opt) {
    opt = opt || {}; var cfg = normalize(input), R = opt.root || 'cbg', S = '.' + R, page = opt.mount !== 'section';
    var css = '', kfs = '', props = '', html = '', engines = [], needPointer = false, needScroll = false, follow = 0.15, layers = [];
    var mot = opt.motion !== false;
    css += S + ' {\n  position: ' + (page ? 'fixed' : 'absolute') + ';\n  inset: 0;\n  z-index: ' + (page ? '-1' : '0') + ';\n  overflow: hidden;\n  pointer-events: none;\n  background-color: ' + cfg.bg + ';\n' + (cfg.fx.brightness !== 100 || cfg.fx.contrast !== 100 || cfg.fx.saturate !== 100 ? '  filter:' + (cfg.fx.brightness !== 100 ? ' brightness(' + r2(cfg.fx.brightness / 100) + ')' : '') + (cfg.fx.contrast !== 100 ? ' contrast(' + r2(cfg.fx.contrast / 100) + ')' : '') + (cfg.fx.saturate !== 100 ? ' saturate(' + r2(cfg.fx.saturate / 100) + ')' : '') + ';\n' : '') + '}\n' + S + ' > * {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n}\n';
    var intensity = cfg.fx.intensity / 100;
    cfg.layers.forEach(function (l, i) {
      if (!l.visible) return;
      var g = BY[l.gen], out = renderLayer(l), cls = R + '-' + (i + 1), sel = S + ' > .' + cls, op = r2(l.opacity * intensity);
      layers.push({ id: l.id, cls: cls, gen: g.id, out: out, opacity: op, blend: l.blend, o: l.o });
      if (out.engine) {
        html += '  <canvas class="' + cls + '"></canvas>\n';
        css += sel + ' {\n' + (op < 1 ? '  opacity: ' + op + ';\n' : '') + (l.blend !== 'normal' ? '  mix-blend-mode: ' + l.blend + ';\n' : '') + '}\n';
        engines.push({ cls: cls, engine: out.engine, opts: out.eo, layer: l.id });
        return;
      }
      html += '  <div class="' + cls + '"></div>\n';
      var d = '', el = out.el || {};
      if (el.inset) d += '  inset: ' + el.inset + ';\n  width: auto;\n  height: auto;\n';
      if (op < 1) d += '  opacity: ' + op + ';\n';
      if (out.anim && /--cbg-op/.test(out.anim.kf)) d += '  --cbg-op: ' + op + ';\n';
      var blend = l.blend !== 'normal' ? l.blend : el.blend;
      if (blend) d += '  mix-blend-mode: ' + blend + ';\n';
      if (out.fill) d += '  background-color: ' + C.css(out.fill) + ';\n';
      if (out.paints && out.paints.length) {
        var images = imgsWithVars(out, out.gimages && !out.follow && !out.scroll ? out.gimages : out.paints.map(P.imageCSS));
        var c = P.toCSS(out.paints);
        var sizes = out.paints.map(function (p, j) { return p.sizeCSS || out.sizeAll || c.size.split(', ')[j]; });
        var posl = out.paints.map(function (p, j) { return p.posCSS || c.position.split(', ')[j]; });
        out.paints.forEach(function (p, j) { if (p.sizePx) { sizes[j] = p.sizePx[0] + 'px ' + p.sizePx[1] + 'px'; posl[j] = p.at[0] + '% ' + p.at[1] + '%'; } });
        var reps = out.paints.map(function (p) { return p.tile ? 'repeat' : 'no-repeat'; });
        d += '  background-image: ' + images.join(',\n    ') + ';\n';
        if (!(images.length === 1 && sizes[0] === '100% 100%' && posl[0] === '0 0' && /gradient/.test(out.paints[0].kind === 'svg' || out.paints[0].kind === 'image' ? '' : 'gradient'))) d += '  background-size: ' + sizes.join(', ') + ';\n  background-position: ' + posl.join(', ') + ';\n  background-repeat: ' + reps.join(', ') + ';\n';
        if (c.blend) d += '  background-blend-mode: ' + c.blend + ';\n';
      }
      var filt = (el.filter || '') + (l.o.blur && g.ctrls.indexOf('blur') !== -1 && !/blur\(/.test(el.filter || '') ? ' blur(' + l.o.blur + 'px)' : '');
      if (filt.trim()) d += '  filter: ' + filt.trim() + ';\n';
      if (el.mask) d += '  -webkit-mask-image: ' + el.mask + ';\n  mask-image: ' + el.mask + ';\n';
      var tf = el.transform || (el.scale ? 'scale(' + r2(el.scale) + ')' : '');
      if (tf) d += '  transform: ' + tf + ';\n';
      if (el.origin || (out.anim && out.anim.origin)) d += '  transform-origin: ' + (el.origin || out.anim.origin) + ';\n';
      if (l.o.rot && g.ctrls.indexOf('rot') !== -1) d += '  inset: -50%;\n  width: auto;\n  height: auto;\n  rotate: ' + l.o.rot + 'deg;\n';
      if (el.parallax) { d += '  translate: calc(var(--cbg-px, 0) * ' + el.parallax + 'px) calc(var(--cbg-py, 0) * ' + el.parallax + 'px);\n'; needPointer = true; follow = (out.pointer && out.pointer.follow) || follow; }
      if (el.tilt) { d += '  transform: perspective(900px) rotateX(calc(var(--cbg-py, 0) * ' + -el.tilt + 'deg)) rotateY(calc(var(--cbg-px, 0) * ' + el.tilt + 'deg));\n'; needPointer = true; follow = (out.pointer && out.pointer.follow) || follow; }
      if (out.follow) { needPointer = true; follow = (out.pointer && out.pointer.follow) || follow; }
      if (out.scroll) needScroll = true;
      var anims = [];
      if (out.ripple) props += '@property --cbg-r {\n  syntax: "<length>";\n  inherits: false;\n  initial-value: 0px;\n}\n';
      if (out.anim) { kfs += '@keyframes ' + cls + '-a {\n  ' + out.anim.kf + '\n}\n'; anims.push(cls + '-a ' + out.anim.timing + (l.o.delay ? ' ' + l.o.delay + 's' : '')); }
      if (out.drift) { kfs += '@keyframes ' + cls + '-d {\n  ' + out.drift.kf + '\n}\n'; anims.push(cls + '-d ' + out.drift.timing); }
      if (anims.length) d += '  animation: ' + anims.join(', ') + ';\n';
      if (out.anim && l.o.dir && /alternate/.test(out.anim.timing) && l.o.dir !== 'alternate') d = d.replace(/ infinite alternate/, ' infinite ' + l.o.dir);
      if (out.anim && l.o.ease && out.anim.timing.indexOf('ease-in-out') !== -1 && l.o.ease !== 'ease-in-out') d = d.replace(out.anim.timing, out.anim.timing.replace('ease-in-out', l.o.ease));
      css += sel + ' {\n' + d + '}\n';
      if (el.glowTop) css += sel + '::before {\n  content: "";\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: 0;\n  height: 3px;\n  background: ' + C.css(el.glowTop) + ';\n  box-shadow: 0 0 24px 6px ' + C.css(el.glowTop, 0.8) + ';\n}\n';
    });
    if (cfg.fx.vignette) { html += '  <div class="' + R + '-vignette"></div>\n'; css += S + ' > .' + R + '-vignette {\n  background: radial-gradient(ellipse at center, rgba(0,0,0,0) 45%, rgba(0,0,0,' + r2(cfg.fx.vignette / 100) + ') 100%);\n}\n'; }
    if (kfs) css += kfs + '@media (prefers-reduced-motion: reduce) {\n  ' + S + ' > * { animation: none !important; }\n}\n';
    css = props + css;
    var js = '';
    if (engines.length || needPointer || needScroll) js = runtimeJS(R, engines, needPointer, needScroll, follow);
    var fullHTML = '<div class="' + R + '" aria-hidden="true">\n' + html + '</div>';
    return { cfg: cfg, html: fullHTML, css: css, js: js, engines: engines, pointer: needPointer, scroll: needScroll, follow: follow, layers: layers, method: engines.length ? 'canvas' : (needPointer || needScroll ? 'css+js' : 'css') };
  }
  function runtimeJS(R, engines, pointer, scroll, follow) {
    var used = {}; engines.forEach(function (e) { used[e.engine] = 1; });
    var s = '/* Codely Studio background runtime. Pauses when hidden or off-screen and respects\n   prefers-reduced-motion (draws one still frame). Returns a cleanup function. */\nfunction codelyBackground(root) {\n  var stops = [];\n';
    if (engines.length) {
      s += '  var kit = ' + E.kit.toString().replace(/\n/g, '\n  ') + ';\n';
      Object.keys(used).forEach(function (k) { s += '  var ' + k + 'Engine = ' + E.engines[k].toString().replace(/\n/g, '\n  ') + ';\n'; });
      engines.forEach(function (e) { s += '  stops.push(' + e.engine + 'Engine(root.querySelector(".' + e.cls + '"), ' + JSON.stringify(e.opts) + ', kit));\n'; });
    }
    if (pointer || scroll) s += '  var pointer = ' + E.pointer.toString().replace(/\n/g, '\n  ') + ';\n  stops.push(pointer(root, { pointer: ' + !!pointer + ', scroll: ' + !!scroll + ', follow: ' + follow + ' }));\n';
    s += '  return function () { stops.forEach(function (stop) { stop(); }); };\n}\ncodelyBackground(document.querySelector(".' + R + '"));\n';
    return s;
  }
  /* Live preview: mount into an element (browser). Engines + pointer run on the page itself. */
  function mount(host, input, opt) {
    opt = opt || {}; var b = build(input, { root: opt.root || 'cbgp', mount: 'section' }), stops = [];
    host.innerHTML = b.html;
    var rootEl = host.firstElementChild, style = host.ownerDocument.createElement('style');
    style.textContent = b.css; host.appendChild(style);
    b.engines.forEach(function (e) { var cv = rootEl.querySelector('.' + e.cls); if (cv) { var o = JSON.parse(JSON.stringify(e.opts)); if (opt.still) o.still = true; if (opt.motionOK) o.motionOK = true; stops.push(E.engines[e.engine](cv, o, E.kit)); } });
    if (b.pointer || b.scroll) stops.push(E.pointer(rootEl, { pointer: b.pointer, scroll: b.scroll, follow: b.follow, scroller: opt.scroller }));
    return { build: b, root: rootEl, destroy: function () { stops.forEach(function (f) { try { f(); } catch (e) {} }); host.innerHTML = ''; } };
  }
  function exports(input, opt) {
    opt = opt || {}; var cfg = normalize(input), slug = G.slug(cfg.name), b = build(cfg, { root: 'cbg', mount: opt.mount || 'page' });
    var page = '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>' + cfg.name + '</title>\n<style>\nbody { margin: 0; min-height: 100vh; font-family: system-ui, sans-serif; color: #F5F5F0; }\n' + b.css + '</style>\n</head>\n<body>\n' + b.html + '\n<main style="position:relative;min-height:100vh;display:grid;place-items:center">\n  <h1>Your content here</h1>\n</main>\n' + (b.js ? '<script>\n' + b.js + '</script>\n' : '') + '</body>\n</html>\n';
    var reactName = slug.replace(/(^|-)([a-z0-9])/g, function (m, a, c) { return c.toUpperCase(); }).replace(/^\d/, 'B$&') + 'Background';
    var react = 'import { useEffect, useRef } from "react";\n\nconst css = ' + JSON.stringify(b.css) + ';\n\n' + (b.js ? b.js.replace(/\ncodelyBackground\(document[^\n]*\n$/, '\n') + '\n' : '') + 'export function ' + reactName + '() {\n  const ref = useRef(null);\n' + (b.js ? '  useEffect(() => codelyBackground(ref.current), []);\n' : '') + '  return (\n    <>\n      <style>{css}</style>\n      <div ref={ref} className="cbg" aria-hidden="true">\n' + b.layers.map(function (l) { return '        ' + (l.out.engine ? '<canvas className="' + l.cls + '" />' : '<div className="' + l.cls + '" />'); }).join('\n') + (cfg.fx.vignette ? '\n        <div className="cbg-vignette" />' : '') + '\n      </div>\n    </>\n  );\n}\n';
    var tw = null;
    if (!b.js && b.layers.length === 1 && !/@keyframes|@property|mask|::before/.test(b.css) && b.layers[0].out.paints && !b.layers[0].out.paints.some(function (p) { return p.kind === 'svg' || p.kind === 'image'; })) {
      var m = b.css.match(/background-image: ([\s\S]*?);\n/); if (m) tw = 'bg-[' + cfg.bg + '] [background-image:' + m[1].replace(/\n\s*/g, '').replace(/\s*,\s*/g, ',').replace(/ /g, '_') + ']' + (/background-size: ([^;]+);/.test(b.css) ? ' [background-size:' + b.css.match(/background-size: ([^;]+);/)[1].replace(/\s*,\s*/g, ',').replace(/ /g, '_') + ']' : '');
    }
    var vars = ':root {\n  --bg-base: ' + cfg.bg + ';\n' + cfg.layers.map(function (l, i) { return Object.keys(l.o).filter(function (k) { return CTRL[k] && CTRL[k].t === 'color'; }).map(function (k) { return '  --bg-' + (i + 1) + '-' + k + ': ' + l.o[k] + ';'; }).join('\n'); }).filter(Boolean).join('\n') + '\n}';
    return { name: slug, build: b, css: b.css, html: b.html, js: b.js, page: page, react: react, tailwind: tw, vars: vars, json: JSON.stringify(cfg, null, 2), method: b.method };
  }

  /* ---------------- raster export (browser) ---------------- */
  function rasterPerspective(ctx, out, W, H, scale) { /* draws the perspective floor grid used by cyber/retro grids */
    var o = out.rasterOpts, top = H * (o.top || 0.5), size = o.size * scale, col1 = o.c1, col2 = o.c2 || o.c1, lw = Math.max(1, o.thick * scale);
    ctx.save(); ctx.lineWidth = lw;
    for (var i = -40; i <= 40; i++) { var xb = W / 2 + i * size * 2.2, xt = W / 2 + i * size * 0.25; var g = ctx.createLinearGradient(0, top, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.3, col1); g.addColorStop(1, col1); ctx.strokeStyle = g; ctx.beginPath(); ctx.moveTo(xt, top); ctx.lineTo(xb, H); ctx.stroke(); }
    for (var k = 1; k < 40; k++) { var t = Math.pow(k / 40, 2.2), y = top + (H - top) * t; ctx.strokeStyle = col2; ctx.globalAlpha = Math.min(1, t * 3); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.restore();
  }
  function raster(input, W, H, opt) {
    opt = opt || {}; var cfg = normalize(input), b = build(cfg, { root: 'cbgr' }), scale = W / cfg.w;
    var cv = P.makeCanvas(W, H), ctx = cv.getContext('2d'), chain = Promise.resolve();
    if (!opt.transparent) { ctx.fillStyle = cfg.bg; ctx.fillRect(0, 0, W, H); }
    b.layers.forEach(function (L) {
      chain = chain.then(function () {
        var out = L.out, lc = P.makeCanvas(W, H), lx = lc.getContext('2d'), el = out.el || {}, p = Promise.resolve();
        if (out.engine) {
          var o = JSON.parse(JSON.stringify(out.eo)); o.fixed = [W / scale, H / scale]; o.fixedScale = scale; o.still = true; o.warm = out.engine === 'flow' ? 0 : 1;
          var stop = E.engines[out.engine](lc, o, E.kit); stop();
        } else if (out.raster === 'perspective') {
          if (out.fill) { lx.fillStyle = C.css(out.fill); lx.fillRect(0, 0, W, H); }
          out.rasterOpts = { top: L.gen === 'retro-grid' ? 0.5 : 0.45, size: L.o.size, thick: L.o.thick, c1: C.css(L.o.c1), c2: C.css(L.gen === 'retro-grid' ? L.o.c1 : L.o.c2) };
          rasterPerspective(lx, out, W, H, scale);
          if (el.glowTop) { lx.fillStyle = C.css(el.glowTop); lx.shadowColor = C.css(el.glowTop); lx.shadowBlur = 24 * scale; lx.fillRect(0, H * 0.5 - 2 * scale, W, 3 * scale); lx.shadowBlur = 0; }
        } else {
          var rot = L.o.rot && BY[L.gen].ctrls.indexOf('rot') !== -1 ? L.o.rot : 0, big = rot || el.inset || el.scale;
          var tw = big ? W * 2 : W, th = big ? H * 2 : H, tc = big ? P.makeCanvas(tw, th) : lc, tx = tc.getContext('2d');
          if (out.fill) { tx.fillStyle = C.css(out.fill); tx.fillRect(0, 0, tw, th); }
          var paints = (out.paints || []).filter(function (pp) { return !pp.sizeCSS; }).map(function (pp) { if (pp.sizePx) { var q = JSON.parse(JSON.stringify(pp)); q.tile = null; q.cover = false; return q; } return pp; });
          p = P.render(tx, paints, tw, th, scale).then(function () {
            if (big) { lx.save(); lx.translate(W / 2, H / 2); if (rot) lx.rotate(rot * Math.PI / 180); if (el.scale) lx.scale(el.scale, el.scale); lx.drawImage(tc, -tw / 2, -th / 2); lx.restore(); }
          });
        }
        return p.then(function () {
          if (el.mask && /to bottom, transparent/.test(el.mask)) { lx.globalCompositeOperation = 'destination-in'; var mg = lx.createLinearGradient(0, H * 0.45, 0, H); mg.addColorStop(0, 'rgba(0,0,0,0)'); mg.addColorStop(0.35, '#000'); lx.fillStyle = mg; lx.fillRect(0, 0, W, H); lx.globalCompositeOperation = 'source-over'; }
          if (el.mask && /to bottom, #000/.test(el.mask)) { lx.globalCompositeOperation = 'destination-in'; var mg2 = lx.createLinearGradient(0, 0, 0, H); mg2.addColorStop(0, '#000'); mg2.addColorStop(0.85, 'rgba(0,0,0,0)'); lx.fillStyle = mg2; lx.fillRect(0, 0, W, H); lx.globalCompositeOperation = 'source-over'; }
          if (el.mask && /to top/.test(el.mask)) { lx.globalCompositeOperation = 'destination-in'; var mg3 = lx.createLinearGradient(0, H, 0, 0); mg3.addColorStop(0.1, '#000'); mg3.addColorStop(0.75, 'rgba(0,0,0,0)'); lx.fillStyle = mg3; lx.fillRect(0, 0, W, H); lx.globalCompositeOperation = 'source-over'; }
          ctx.save(); ctx.globalAlpha = L.opacity; var bl = L.blend !== 'normal' ? L.blend : el.blend; if (bl) ctx.globalCompositeOperation = bl;
          var blur = (el.filter && (el.filter.match(/blur\(([\d.]+)px\)/) || [])[1]) || (L.o.blur && BY[L.gen].ctrls.indexOf('blur') !== -1 ? L.o.blur : 0);
          if (blur) ctx.filter = 'blur(' + r2(blur * scale) + 'px)';
          ctx.drawImage(lc, 0, 0); ctx.restore();
        });
      });
    });
    return chain.then(function () {
      if (cfg.fx.vignette) { var g = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.hypot(W, H) / 2); g.addColorStop(0.45, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,' + cfg.fx.vignette / 100 + ')'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
      var f = cfg.fx;
      if (f.brightness !== 100 || f.contrast !== 100 || f.saturate !== 100) { var out = P.makeCanvas(W, H), ox = out.getContext('2d'); ox.filter = 'brightness(' + f.brightness / 100 + ') contrast(' + f.contrast / 100 + ') saturate(' + f.saturate / 100 + ')'; ox.drawImage(cv, 0, 0); return out; }
      return cv;
    });
  }

  /* ---------------- randomizer ---------------- */
  var LOCK_GROUPS = { colors: ['Colours'], pattern: ['Pattern'], texture: ['Texture'], lighting: ['Lighting'], motion: ['Motion', 'Interaction'] };
  function randomizeLayer(l, seed, locks) {
    var g = BY[l.gen], r = C.rng(seed), o = JSON.parse(JSON.stringify(l.o)); locks = locks || {};
    var skip = {}; Object.keys(locks).forEach(function (k) { if (locks[k]) (LOCK_GROUPS[k] || []).forEach(function (gr) { skip[gr] = 1; }); });
    var pal = C.randomPalette(seed, 3, r.pick(['vibrant', 'balanced', 'neon', 'soft']));
    var ci = 0;
    g.ctrls.forEach(function (k) {
      var c = CTRL[k]; if (!c || skip[c.g] || k === 'fill') return;
      if (c.t === 'color') { var a = (C.parse(o[k]) || { a: 1 }).a; o[k] = C.css(pal[ci++ % 3], a); }
      else if (c.t === 'range') { var d = g.def[k], lo = Math.max(c.min, d * 0.5), hi = Math.min(c.max, d * 1.8); if (hi <= lo) { lo = c.min; hi = c.max; } o[k] = C.round(lo + r() * (hi - lo), c.step < 1 ? 2 : 0); }
      else if (c.t === 'seed') o[k] = C.newSeed();
      else if (c.t === 'select' && k !== 'ease' && k !== 'dir') o[k] = r.pick(c.opts)[0];
    });
    if (o.fill && !skip.Colours && g.ctrls.indexOf('fill') !== -1) { var p = C.toOklch(pal[0]); o.fill = C.fromOklch(r.pick([0.12, 0.16, 0.2, 0.93]), 0.03, p.H); }
    if (o.gradient && !skip.Colours) o.gradient = G.generate('random', { seed: seed, prev: o.gradient });
    return normOpts(g, o);
  }
  /* Tasteful whole-stack randomizer: base + structure + texture + optional light + optional motion */
  function randomStack(seed, opt) {
    opt = opt || {}; var r = C.rng('stack:' + seed), dark = opt.dark == null ? r() < 0.75 : opt.dark;
    var pal = C.randomPalette(seed, 3, r.pick(['vibrant', 'neon', 'balanced', 'soft'])), base = dark ? C.fromOklch(r.range(0.1, 0.18), r.range(0.01, 0.04), C.toOklch(pal[0]).H) : C.fromOklch(r.range(0.93, 0.98), r.range(0.005, 0.03), C.toOklch(pal[0]).H);
    if (opt.brand && opt.brand.length) pal = opt.brand.concat(pal).slice(0, 3);
    var layers = [], pick = function (ids) { return r.pick(ids); };
    var color = function (id, o) { o = o || {}; var g = BY[id]; ['c1', 'c2', 'c3'].forEach(function (k, i) { if (g.def[k] != null) o[k] = C.css(pal[i % 3], (C.parse(g.def[k]) || { a: 1 }).a); }); if (g.def.fill != null) o.fill = base; return o; };
    var structure = pick(['mesh', 'aurora', 'blobs', 'orbs', 'spotlight', 'glow-orbs', 'liquid', 'gradient', 'hills', 'nebula']);
    var o0 = color(structure, { seed: C.newSeed() });
    if (structure === 'gradient') o0.gradient = G.generate(dark ? 'dark' : 'soft', { seed: seed });
    layers.push({ gen: structure, o: o0, opacity: structure === 'hills' ? 1 : r.range(0.6, 1) });
    var patt = pick(['grid', 'dots', 'diagonal', 'blueprint', 'topo', 'circuit', 'plus', 'flowlines', 'none', 'none']);
    if (patt !== 'none') { var po = color(patt, { seed: C.newSeed() }); if (BY[patt].def.c1 && /rgba/.test(BY[patt].def.c1)) po.c1 = C.css(dark ? '#FFFFFF' : '#000000', r.range(0.05, 0.12)); layers.push({ gen: patt, o: po, opacity: 1, blend: dark ? 'normal' : 'multiply' }); }
    if (r() < 0.7) layers.push({ gen: 'grain', o: { noise: r.range(12, 26) } });
    if (opt.motion !== false && r() < (opt.motion ? 1 : 0.45)) { var mot = pick(['float-particles', 'starfield', 'network', 'cursor-spotlight', 'constellation']); layers.push({ gen: mot, o: color(mot, { seed: C.newSeed() }), opacity: r.range(0.5, 0.9) }); }
    return normalize({ name: 'Surprise ' + seed, bg: base, layers: layers.map(function (l) { return layer(l.gen, l.o, { opacity: l.opacity, blend: l.blend }); }), fx: { vignette: r() < 0.4 ? r.range(20, 45) : 0 } });
  }
  /* A config with one layer of the given generator (used for the type gallery). */
  function single(genId) { var g = BY[genId]; return normalize({ name: g.name, bg: '#0E0F11', layers: [layer(genId, g.def)] }); }
  /* Compact preset -> config: { id, n, col, bg, l: [[gen, o, opacity, blend]], fx } */
  function presetToConfig(p) { var c = normalize({ name: p.n, bg: p.bg || '#0E0F11', fx: p.fx, layers: p.l.map(function (x) { return layer(x[0], Object.assign ? Object.assign({}, BY[x[0]] ? BY[x[0]].def : {}, x[1] || {}) : x[1], { opacity: x[2] == null ? 1 : x[2], blend: x[3] || 'normal', name: x[4] }); }) }); c.preset = p.id; return c; }
  /* Gradient extraction: the first gradient-like layer of a background, as a Gradient Maker config */
  function toGradient(cfg) {
    cfg = normalize(cfg);
    for (var i = 0; i < cfg.layers.length; i++) { var l = cfg.layers[i]; if (l.gen === 'gradient') return G.normalize(l.o.gradient); if (l.gen === 'soft-gradient') return G.normalize({ name: cfg.name + ' gradient', type: 'linear', angle: l.o.angle, stops: [{ c: l.o.c1, p: 0 }, { c: l.o.c2, p: 100 }] }); if (l.gen === 'mesh' || l.gen === 'blobs' || l.gen === 'orbs' || l.gen === 'aurora') { var out = renderLayer(l), pts = out.paints.map(function (p) { var c0 = C.parse(p.stops[0].c); return { x: p.at[0], y: p.at[1], c: C.hex(c0), a: C.round(c0.a, 2), r: 60 }; }); return G.normalize({ name: cfg.name + ' mesh', type: 'mesh', mesh: { base: out.fill || cfg.bg, blur: l.o.blur || 0, points: pts } }); } }
    return null;
  }
  function describe(cfg) { cfg = normalize(cfg); return cfg.layers.filter(function (l) { return l.visible; }).map(function (l) { return BY[l.gen].name; }).join(' + ') || 'Solid ' + cfg.bg; }

  return {
    CTRL: CTRL, GROUPS: GROUPS, GENS: GENS, BY: BY, CATS: CATS, BLENDS: BLENDS, LIMITS: LIMITS, IMG_RE: IMG_RE,
    normalize: normalize, normOpts: normOpts, layer: layer, check: check, build: build, mount: mount, exports: exports, raster: raster,
    randomizeLayer: randomizeLayer, randomStack: randomStack, single: single, presetToConfig: presetToConfig, toGradient: toGradient, describe: describe, renderLayer: renderLayer
  };
});
