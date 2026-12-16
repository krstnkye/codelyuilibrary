/* Codely Studio: Gradient Maker (#create/gradient).
   Model + CSS/SVG/export logic: core/gradient.js. Shared services (storage, colour picker, export dialog,
   contrast, offline describe parser): platform/studio-tools.js. Nothing here needs an AI API. */
(function () {
  'use strict';
  var CX = window.CX; if (!CX || !CX.studio) return;
  var V = CX.views, U = CX.util, esc = U.esc, $ = U.$, $$ = U.$$, el = U.el, icon = CX.icon, ST = CX.studio;
  var C = window.CodelyColor, G = window.CodelyGradient, B = window.CodelyBackground, E = window.CodelyBgEngines;
  var PRESETS = window.CODELY_GRADIENT_PRESETS || [], COLS = window.CODELY_GRADIENT_COLLECTIONS || [];
  var FEATURED = COLS.map(function (c) { return PRESETS.filter(function (p) { return p.cat === c; })[0]; }).filter(Boolean).map(function (p) { return p.id; });
  var BYID = {}; PRESETS.forEach(function (p) { BYID[p.id] = p; });
  var ASPECTS = [['16:9', 16 / 9], ['21:9', 21 / 9], ['4:3', 4 / 3], ['1:1', 1], ['4:5', 4 / 5], ['9:16', 9 / 16]];
  var TYPE_LBL = { linear: 'Linear', radial: 'Radial', conic: 'Conic', mesh: 'Mesh' };
  var INTERP_LBL = { srgb: 'sRGB (classic)', hsl: 'HSL (vivid hues)', oklab: 'OKLab (smooth, no grey middle)', oklch: 'OKLCH (keeps chroma)' };
  var EASE_LBL = { linear: 'Linear', ease: 'Ease', 'ease-in-out': 'Ease in-out', 'ease-in': 'Ease in', 'ease-out': 'Ease out', 'cubic-bezier(.65,0,.35,1)': 'Smooth S-curve' };
  var DIR_LBL = { normal: 'Forward', reverse: 'Reverse', alternate: 'Back and forth', 'alternate-reverse': 'Back and forth (reversed)' };
  var n = 0;

  function asBackground(g) { return B.normalize({ name: g.name, bg: g.type === 'mesh' ? g.mesh.base : '#151719', layers: [B.layer('gradient', { gradient: g })] }); }
  function methodOf(g) { if (g.type === 'mesh' && g.mesh.mode === 'canvas') return 'canvas'; return g.anim.kind === 'cursor' || g.anim.kind === 'scroll' ? 'css+js' : 'css'; }
  var METHOD = { css: ['Pure CSS', 'pri', 'Copy the CSS and you are done. No JavaScript.'], 'css+js': ['CSS + small JS', 'vio', 'CSS draws the gradient; a few lines of JavaScript feed it the pointer or scroll position.'], canvas: ['Canvas + JS', 'warn', 'A true point-to-point mesh blend drawn on a canvas. Needs the exported script; pauses when hidden.'] };

  V['create/gradient'] = function (root, r) {
    var id = ++n, FILL = 'cgm-fill-' + id;
    CX.setMeta('Gradient Maker', 'Design linear, radial, conic and mesh gradients with a visual stop editor, motion and 200+ presets. Export CSS, Tailwind, React, SVG or images.');
    var hand = ST.takeHandoff('gradient');
    var g = G.normalize(hand ? hand.cfg : (ST.draft('gradient') || G.DEFAULT));
    var designId = hand && hand.opts.designId || null;
    var hist = ST.history(g), sel = 0, play = { on: true, speed: 1, reduce: false, t: 0 }, view = { aspect: ST.pref('gAspect') || '16:9', overlay: 'none', text: '#F5F5F0' };
    var leftTab = r.q.tab === 'generate' || r.q.tab === 'image' ? r.q.tab : 'presets';
    var meshStop = null, contrastT = null;

    root.innerHTML = '<div class="cx-st-app" data-app>' +
      '<header class="cx-st-bar" role="toolbar" aria-label="Gradient Maker">' +
        '<a class="cx-st-crumb" href="#create/studio">' + icon('palette') + '<span>Studio</span></a><span class="cx-st-sep">/</span>' +
        '<h1 class="cx-sr">Gradient Maker</h1><label class="cx-st-name"><span class="cx-sr">Gradient name</span><input class="cx-input" data-name maxlength="60"></label>' +
        '<span class="cx-st-tgl"><button type="button" class="cx-iconbtn" data-left aria-label="Show presets panel" aria-expanded="false">' + icon('grid') + '</button></span>' +
        '<span class="grow"></span>' +
        '<button type="button" class="cx-iconbtn" data-undo aria-label="Undo (Ctrl+Z)" data-tip="Undo">' + icon('undo') + '</button><button type="button" class="cx-iconbtn" data-redo aria-label="Redo (Ctrl+Shift+Z)" data-tip="Redo">' + icon('redo') + '</button>' +
        '<button type="button" class="cx-iconbtn" data-reset aria-label="Reset to default" data-tip="Reset">' + icon('reset') + '</button>' +
        '<button type="button" class="btn" data-rand>' + icon('spark') + '<span>Randomize</span></button>' +
        '<button type="button" class="btn" data-save>' + icon('save') + '<span>Save</span></button>' +
        (hand && hand.opts.returnTo ? '<button type="button" class="btn vio" data-back>' + icon('layers') + '<span>Apply to background</span></button>' : '') +
        '<button type="button" class="btn pri" data-export>' + icon('download') + '<span>Export</span></button>' +
        '<button type="button" class="cx-iconbtn" data-more aria-label="More actions" aria-haspopup="menu">' + icon('list') + '</button>' +
        '<span class="cx-st-tgl"><button type="button" class="cx-iconbtn" data-right aria-label="Show inspector panel" aria-expanded="false">' + icon('gear') + '</button></span>' +
      '</header>' +
      '<aside class="cx-st-left" aria-label="Presets and generators"><div class="cx-tabs" role="tablist"><button type="button" class="cx-tab" role="tab" data-lt="presets">Presets</button><button type="button" class="cx-tab" role="tab" data-lt="generate">Generate</button><button type="button" class="cx-tab" role="tab" data-lt="image">From image</button></div><div class="cx-st-lbody" data-lbody></div></aside>' +
      '<main class="cx-st-center" aria-label="Canvas">' +
        '<div class="cx-st-viewbar"><div class="cx-seg" role="group" aria-label="Aspect ratio">' + ASPECTS.map(function (a) { return '<button type="button" data-asp="' + a[0] + '">' + a[0] + '</button>'; }).join('') + '<button type="button" data-asp="fill">Fill</button></div>' +
          '<label class="cx-st-ovsel"><span class="cx-sr">Preview content</span><select class="cx-select" data-ov aria-label="Preview content">' + ST.OVERLAYS.map(function (o) { return '<option value="' + o[0] + '">' + esc(o[1]) + '</option>'; }).join('') + '</select></label><span class="grow"></span>' +
          '<button type="button" class="cx-iconbtn" data-full aria-label="Fullscreen preview" data-tip="Fullscreen (F)">' + icon('expand') + '</button></div>' +
        '<div class="cx-st-stagewrap" data-wrap><div class="cx-st-canvas" data-canvas role="img" aria-label="Gradient preview"><div class="cx-st-fill" id="' + FILL + '"></div><canvas class="cx-st-meshcv" hidden></canvas><div class="cx-st-ovl" data-ovl></div><div class="cx-st-handles" data-handles></div></div></div>' +
        '<div class="cx-st-motion" data-motion></div>' +
        '<div class="cx-st-stops" data-stopwrap><div class="cx-st-stopbar" data-stopbar><div class="cx-st-stoptrack" data-track title="Click to add a colour stop"></div></div><div class="cx-st-stopacts"><button type="button" class="btn xs" data-addstop>' + icon('plus') + 'Add stop</button><button type="button" class="btn xs" data-even>Space evenly</button><button type="button" class="btn xs" data-flip>Reverse</button><span class="cx-hint">Drag stops, or focus one and use ← →, Delete, Enter.</span></div></div>' +
        '<div class="cx-st-contrast" role="status" data-contrast hidden></div>' +
        '<section class="cx-st-drawer" data-drawer><button type="button" class="cx-st-drawerh" data-dh aria-expanded="false">' + icon('code') + '<b>Code</b><span data-method></span><span class="grow"></span>' + icon('up', 'cx-st-chev') + '</button><div class="cx-st-drawerb" data-db hidden></div></section>' +
      '</main>' +
      '<aside class="cx-st-right" aria-label="Inspector" data-insp></aside>' +
      '<style data-style></style></div>';

    var app = $('[data-app]', root), fill = $('#' + FILL, root), canvas = $('[data-canvas]', root), meshCv = $('.cx-st-meshcv', root), styleEl = $('[data-style]', root);
    var nameIn = $('[data-name]', root), insp = $('[data-insp]', root), lbody = $('[data-lbody]', root);

    /* ---------- state changes ---------- */
    function set(next, opts) {
      opts = opts || {};
      g = G.normalize(next);
      if (g.type === 'mesh') sel = Math.min(sel, g.mesh.points.length - 1); else sel = Math.min(sel, g.stops.length - 1);
      if (opts.push !== false) hist.push(g);
      paint(); if (opts.insp !== false) inspector(); stopBar(); handles(); syncBar(); code(); ST.saveDraft('gradient', g); checkContrast();
    }
    function live(mut) { mut(g); g = G.normalize(g); paint(); stopBar(); handles(); }
    function commit() { hist.push(g); inspector(); code(); syncBar(); ST.saveDraft('gradient', g); checkContrast(); }

    /* ---------- preview ---------- */
    function paint() {
      var b = G.build(g, '#' + FILL), canvasMode = b.meshCanvas;
      var css = b.css;
      if (view.overlay === 'button' || view.overlay === 'text' || view.overlay === 'border') {
        var e = G.exports(g), cls = e.cls;
        css = '#' + FILL + '{background:#151719}' + G.build(g, '.' + FILL + '-btn').css.replace(/  filter: blur\([^)]*\);\n  transform: scale\([^)]*\);\n/, '') + '\n' + e.text.split('.' + cls + '-text').join('.' + FILL + '-text') + '\n' + e.border.split('.' + cls + '-border').join('.' + FILL + '-border');
      }
      styleEl.textContent = css;
      fill.className = 'cx-st-fill';
      fill.style.animation = play.reduce ? 'none' : '';
      if (!play.reduce) {
        fill.style.animationDuration = g.anim.dur / play.speed + 's';
        fill.style.animationPlayState = play.on ? '' : 'paused';
        fill.style.animationDelay = play.on ? '' : -(play.t * g.anim.dur / play.speed) + 's';
      }
      if (g.anim.kind === 'scroll') fill.style.setProperty('--cg-scroll', play.t.toFixed(3));
      if (meshStop) { meshStop(); meshStop = null; }
      meshCv.hidden = !canvasMode || /button|text|border/.test(view.overlay);
      if (canvasMode && !meshCv.hidden) meshStop = E.engines.mesh(meshCv, { points: g.mesh.points, base: g.mesh.base, speed: g.anim.kind === 'drift' && !play.reduce ? g.anim.amount / 40 * play.speed : 0, still: !play.on || play.reduce, motionOK: !play.reduce, t: play.t * 20 }, E.kit);
      overlay();
      canvas.setAttribute('aria-label', 'Preview of ' + g.name + ': ' + TYPE_LBL[g.type] + ' gradient with ' + (g.type === 'mesh' ? g.mesh.points.length + ' colour points' : g.stops.length + ' colour stops'));
    }
    ST.own(root, function () { if (meshStop) meshStop(); });
    function overlay() {
      var o = $('[data-ovl]', root), k = view.overlay;
      if (k === 'button') o.innerHTML = '<div class="cx-ov cx-ov-apply"><span class="cx-ov-gbtn ' + FILL + '-btn">Get started</span><span class="cx-ov-gbtn sm ' + FILL + '-btn">Small</span></div>';
      else if (k === 'text') o.innerHTML = '<div class="cx-ov cx-ov-apply"><h2 class="' + FILL + '-text cx-ov-gtext">Gradient headline</h2></div>';
      else if (k === 'border') o.innerHTML = '<div class="cx-ov cx-ov-apply"><div class="' + FILL + '-border cx-ov-gborder"><b>Pro plan</b><span>$29 / month</span></div></div>';
      else o.innerHTML = ST.overlayHTML(k, view.text);
    }
    function aspect() {
      var a = ASPECTS.filter(function (x) { return x[0] === view.aspect; })[0];
      canvas.style.aspectRatio = a ? String(a[1]) : ''; canvas.classList.toggle('fill', !a); canvas.classList.toggle('tall', !!a && a[1] <= 1);
      $$('[data-asp]', root).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-asp') === view.aspect)); });
    }

    /* ---------- motion bar (play, slow-mo, scrub, reduced-motion preview) ---------- */
    function motionBar() {
      var m = $('[data-motion]', root), k = g.anim.kind;
      if (k === 'none') { m.innerHTML = ''; m.hidden = true; return; }
      m.hidden = false;
      var timed = k !== 'cursor' && k !== 'scroll';
      m.innerHTML = (timed ? '<button type="button" class="cx-iconbtn" data-play aria-label="' + (play.on ? 'Pause' : 'Play') + ' animation">' + icon(play.on ? 'stop' : 'play') + '</button>' : '') +
        (timed || k === 'scroll' ? '<label class="cx-st-scrub"><span>' + (k === 'scroll' ? 'Scroll position' : 'Timeline') + '</span><input type="range" class="cx-range" min="0" max="1000" value="' + Math.round(play.t * 1000) + '" data-scrub aria-label="' + (k === 'scroll' ? 'Simulated scroll position' : 'Scrub the animation') + '"></label>' : '<span class="cx-hint">Move your pointer over the canvas to test it.</span>') +
        (timed ? '<div class="cx-seg" role="group" aria-label="Playback speed">' + [[0.25, '¼×'], [0.5, '½×'], [1, '1×'], [2, '2×']].map(function (s) { return '<button type="button" data-spd="' + s[0] + '" aria-pressed="' + (play.speed === s[0]) + '">' + s[1] + '</button>'; }).join('') + '</div>' : '') +
        '<label class="cx-check"><input type="checkbox" data-rm' + (play.reduce ? ' checked' : '') + '> Preview reduced motion</label>';
      var pb = $('[data-play]', m); if (pb) pb.onclick = function () { play.on = !play.on; paint(); motionBar(); };
      var sc = $('[data-scrub]', m); if (sc) sc.oninput = function () { play.t = +sc.value / 1000; if (timed) play.on = false; paint(); var p = $('[data-play]', m); if (p) { p.innerHTML = icon('play'); p.setAttribute('aria-label', 'Play animation'); } };
      $$('[data-spd]', m).forEach(function (b) { b.onclick = function () { play.speed = +b.getAttribute('data-spd'); paint(); motionBar(); }; });
      $('[data-rm]', m).onchange = function () { play.reduce = this.checked; paint(); };
    }

    /* ---------- pointer preview for cursor-follow gradients ---------- */
    canvas.addEventListener('pointermove', function (e) {
      if (g.anim.kind !== 'cursor' || play.reduce) return;
      var rc = canvas.getBoundingClientRect(), x = (e.clientX - rc.left) / rc.width * 100, y = (e.clientY - rc.top) / rc.height * 100;
      fill.style.setProperty('--cg-x', x.toFixed(1) + '%'); fill.style.setProperty('--cg-y', y.toFixed(1) + '%');
      fill.style.setProperty('--cg-pointer', Math.round(Math.atan2(y - 50, x - 50) * 180 / Math.PI + 90) + 'deg');
    });

    /* ---------- on-canvas handles: angle dial, origin, mesh points ---------- */
    function handles() {
      var h = $('[data-handles]', root);
      if (view.overlay !== 'none') { h.innerHTML = ''; return; }
      if (g.type === 'linear') h.innerHTML = '<div class="cx-st-dial" style="--a:' + g.angle + 'deg"><button type="button" class="cx-st-knob" role="slider" aria-label="Gradient angle" aria-valuemin="0" aria-valuemax="360" aria-valuenow="' + Math.round(((g.angle % 360) + 360) % 360) + '" aria-valuetext="' + Math.round(g.angle) + ' degrees"></button></div>';
      else if (g.type === 'mesh') h.innerHTML = g.mesh.points.map(function (p, i) { return '<button type="button" class="cx-st-pt' + (i === sel ? ' on' : '') + '" data-pt="' + i + '" style="left:' + p.x + '%;top:' + p.y + '%;--c:' + p.c + '" aria-label="Colour point ' + (i + 1) + ' at ' + Math.round(p.x) + '%, ' + Math.round(p.y) + '%. Arrow keys move it."></button>'; }).join('');
      else h.innerHTML = '<button type="button" class="cx-st-origin" style="left:' + g.cx + '%;top:' + g.cy + '%" aria-label="Gradient centre at ' + Math.round(g.cx) + '%, ' + Math.round(g.cy) + '%. Drag or use arrow keys."></button>';
      var knob = $('.cx-st-knob', h);
      if (knob) {
        var dial = knob.parentNode;
        knob.onpointerdown = function (e) { knob.setPointerCapture(e.pointerId); knob.onpointermove = function (ev) { var rc = dial.getBoundingClientRect(), a = Math.atan2(ev.clientY - (rc.top + rc.height / 2), ev.clientX - (rc.left + rc.width / 2)) * 180 / Math.PI + 90; if (ev.shiftKey) a = Math.round(a / 15) * 15; live(function (x) { x.angle = Math.round((a + 360) % 360); }); syncAngle(); }; };
        knob.onpointerup = function () { knob.onpointermove = null; commit(); };
        knob.onkeydown = function (e) { var d = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -1 : 0; if (!d) return; e.preventDefault(); set(Object.assign({}, g, { angle: (g.angle + d * (e.shiftKey ? 15 : 1) + 360) % 360 })); $('.cx-st-knob', root).focus(); };
      }
      function dragXY(node, apply) {
        node.onpointerdown = function (e) { node.setPointerCapture(e.pointerId); node.onpointermove = function (ev) { var rc = canvas.getBoundingClientRect(); var x = Math.max(0, Math.min(100, (ev.clientX - rc.left) / rc.width * 100)), y = Math.max(0, Math.min(100, (ev.clientY - rc.top) / rc.height * 100)); live(function (c) { apply(c, Math.round(x * 10) / 10, Math.round(y * 10) / 10); }); }; };
        node.onpointerup = function () { node.onpointermove = null; commit(); };
        node.onkeydown = function (e) { var st = e.shiftKey ? 10 : 1, dx = e.key === 'ArrowRight' ? st : e.key === 'ArrowLeft' ? -st : 0, dy = e.key === 'ArrowDown' ? st : e.key === 'ArrowUp' ? -st : 0; if (!dx && !dy) return; e.preventDefault(); var c = G.clone(g); apply(c, null, null, dx, dy); set(c); var again = node.getAttribute('data-pt'); (again != null ? $('[data-pt="' + again + '"]', root) : $('.cx-st-origin', root)).focus(); };
      }
      var org = $('.cx-st-origin', h);
      if (org) dragXY(org, function (c, x, y, dx, dy) { if (x == null) { c.cx = Math.max(0, Math.min(100, c.cx + dx)); c.cy = Math.max(0, Math.min(100, c.cy + dy)); } else { c.cx = x; c.cy = y; } });
      $$('[data-pt]', h).forEach(function (b) {
        var i = +b.getAttribute('data-pt');
        dragXY(b, function (c, x, y, dx, dy) { var p = c.mesh.points[i]; if (x == null) { p.x = Math.max(0, Math.min(100, p.x + dx)); p.y = Math.max(0, Math.min(100, p.y + dy)); } else { p.x = x; p.y = y; } });
        b.addEventListener('focus', function () { if (sel !== i) { sel = i; inspector(); $$('[data-pt]', h).forEach(function (x) { x.classList.toggle('on', x === b); }); } });
      });
    }
    function syncAngle() { var a = $('[data-angle]', insp); if (a) a.value = g.angle; var w = $('.cx-st-wheel', insp); if (w) w.style.setProperty('--a', g.angle + 'deg'); var d = $('.cx-st-dial', root); if (d) d.style.setProperty('--a', g.angle + 'deg'); }

    /* ---------- stop editor ---------- */
    function stopBar() {
      var wrap = $('[data-stopwrap]', root); wrap.hidden = g.type === 'mesh';
      if (g.type === 'mesh') return;
      var track = $('[data-track]', root), st = G.sortedStops(g);
      track.style.background = 'linear-gradient(90deg,' + st.map(function (s) { return C.css(s.c, s.a) + ' ' + s.p + '%'; }).join(',') + '), repeating-conic-gradient(#3a3f44 0 25%, #2a2e32 0 50%) 0 0/12px 12px';
      var html = g.stops.map(function (s, i) { return '<button type="button" class="cx-st-stop' + (i === sel ? ' on' : '') + (s.lock ? ' locked' : '') + '" data-s="' + i + '" role="slider" aria-label="Colour stop ' + (i + 1) + ', ' + s.c + (s.lock ? ', locked' : '') + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + s.p + '" aria-valuetext="' + s.p + '%, ' + s.c + '" style="left:' + s.p + '%;--c:' + C.css(s.c, s.a) + '"></button>'; }).join('');
      $$('.cx-st-stop', track.parentNode).forEach(function (x) { x.remove(); });
      track.insertAdjacentHTML('afterend', html);
      $$('.cx-st-stop', track.parentNode).forEach(function (b) {
        var i = +b.getAttribute('data-s'), moved = false;
        b.onpointerdown = function (e) { e.preventDefault(); b.focus(); moved = false; if (sel !== i) { sel = i; inspector(); $$('.cx-st-stop', track.parentNode).forEach(function (x) { x.classList.toggle('on', x === b); }); } b.setPointerCapture(e.pointerId); b.onpointermove = function (ev) { moved = true; var rc = track.getBoundingClientRect(); var p = Math.max(0, Math.min(100, (ev.clientX - rc.left) / rc.width * 100)); live(function (c) { c.stops[i].p = Math.round(p * 10) / 10; }); $('[data-s="' + i + '"]', root).focus(); }; };
        b.onpointerup = function () { b.onpointermove = null; if (moved) commit(); };
        b.ondblclick = function () { openStopColor(i, b); };
        b.onkeydown = function (e) {
          var st = e.shiftKey ? 10 : 1, d = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? st : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -st : 0;
          if (d) { e.preventDefault(); var c = G.clone(g); c.stops[i].p = Math.max(0, Math.min(100, c.stops[i].p + d)); set(c); $('[data-s="' + i + '"]', root).focus(); return; }
          if ((e.key === 'Delete' || e.key === 'Backspace') && g.stops.length > 2) { e.preventDefault(); removeStop(i); var nb = $('[data-s="' + Math.min(i, g.stops.length - 1) + '"]', root); if (nb) nb.focus(); return; }
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openStopColor(i, b); }
        };
      });
    }
    $('[data-track]', root).onclick = function (e) { var rc = this.getBoundingClientRect(); addStop(Math.round((e.clientX - rc.left) / rc.width * 1000) / 10); };
    function colorAt(p) { var st = G.sortedStops(g), a = st[0], b = st[st.length - 1]; for (var i = 0; i < st.length - 1; i++) if (p >= st[i].p && p <= st[i + 1].p) { a = st[i]; b = st[i + 1]; break; } var t = b.p === a.p ? 0 : (p - a.p) / (b.p - a.p); return { c: C.hex(C.mix(a.c, b.c, Math.max(0, Math.min(1, t)), g.interp === 'srgb' ? 'srgb' : 'oklab')), a: Math.round((a.a + (b.a - a.a) * t) * 1000) / 1000 }; }
    function addStop(p) { if (g.stops.length >= 16) { CX.notify('Up to 16 colour stops.'); return; } if (p == null) { var st = G.sortedStops(g), gap = 0, at = 50; for (var i = 0; i < st.length - 1; i++) if (st[i + 1].p - st[i].p > gap) { gap = st[i + 1].p - st[i].p; at = (st[i].p + st[i + 1].p) / 2; } p = at; } var c = G.clone(g), col = colorAt(p); c.stops.push({ c: col.c, a: col.a, p: p }); sel = c.stops.length - 1; set(c); var nb = $('[data-s="' + sel + '"]', root); if (nb) nb.focus(); }
    function removeStop(i) { if (g.stops.length <= 2) { CX.notify('A gradient needs at least two stops.'); return; } var c = G.clone(g); c.stops.splice(i, 1); sel = Math.max(0, i - 1); set(c); }
    function openStopColor(i, anchor) { var s = g.stops[i]; ST.colorPicker(anchor, s.c, s.a, function (v, a, final) { if (final) { var c = G.clone(g); c.stops[i].c = v; c.stops[i].a = a; set(c); } else live(function (c) { c.stops[i].c = v; c.stops[i].a = a; }); }, { label: 'Stop ' + (i + 1) + ' colour' }); }
    $('[data-addstop]', root).onclick = function () { addStop(); };
    $('[data-even]', root).onclick = function () { var c = G.clone(g), order = c.stops.map(function (s, i) { return i; }).sort(function (a, b) { return c.stops[a].p - c.stops[b].p; }); order.forEach(function (idx, k) { c.stops[idx].p = Math.round(k / (order.length - 1) * 1000) / 10; }); set(c); };
    $('[data-flip]', root).onclick = function () { var c = G.clone(g); c.stops.forEach(function (s) { s.p = Math.round((100 - s.p) * 10) / 10; }); set(c); };

    /* ---------- inspector ---------- */
    function rng(k, label, min, max, step, val, unit) { return '<div class="cx-ctrl"><label for="gi-' + k + id + '">' + label + '</label><output>' + val + (unit || '') + '</output><input class="cx-range" type="range" id="gi-' + k + id + '" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"' + (unit ? ' data-u="' + unit + '"' : '') + '></div>'; }
    function selectHTML(k, label, opts, val) { return '<label class="cx-field cx-st-f"><span class="cx-label">' + label + '</span><select class="cx-select" data-k="' + k + '">' + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === val ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></label>'; }
    function section(title, body, open) { return '<details class="cx-st-sec"' + (open === false ? '' : ' open') + '><summary>' + title + '</summary><div class="cx-st-secb">' + body + '</div></details>'; }
    function inspector() {
      var open = {}; $$('.cx-st-sec', insp).forEach(function (d) { open[$('summary', d).textContent] = d.open; });
      var t = g.type, h = '';
      h += '<div class="cx-st-insph"><span class="cx-badge ' + METHOD[methodOf(g)][1] + '">' + METHOD[methodOf(g)][0] + '</span><span class="cx-hint">' + METHOD[methodOf(g)][2] + '</span></div>';
      h += section('Type', '<div class="cx-seg cx-st-types" role="group" aria-label="Gradient type">' + G.TYPES.map(function (x) { return '<button type="button" data-type="' + x + '" aria-pressed="' + (x === t) + '">' + TYPE_LBL[x] + '</button>'; }).join('') + '</div>' +
        (t !== 'mesh' ? '<label class="cx-check"><input type="checkbox" data-rep' + (g.repeat ? ' checked' : '') + '> Repeating</label>' + (g.repeat ? rng('repeatSize', 'Repeat length', 2, 100, 1, g.repeatSize, '%') : '') : ''));
      if (t === 'linear') h += section('Direction', '<div class="cx-st-anglerow"><div class="cx-st-wheel" style="--a:' + g.angle + 'deg" data-wheel role="presentation"><i></i></div><label class="cx-field"><span class="cx-label">Angle</span><input class="cx-input" type="number" min="-720" max="720" data-angle value="' + g.angle + '"></label></div><div class="cx-st-quick">' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<button type="button" class="cx-chip" data-qa="' + a + '" aria-label="' + a + ' degrees" aria-pressed="' + (g.angle === a) + '">' + a + '°</button>'; }).join('') + '</div>');
      if (t === 'radial' || t === 'conic') h += section(t === 'radial' ? 'Shape & centre' : 'Start angle & centre', (t === 'radial' ? '<div class="cx-seg" role="group" aria-label="Shape"><button type="button" data-shape="ellipse" aria-pressed="' + (g.shape === 'ellipse') + '">Ellipse</button><button type="button" data-shape="circle" aria-pressed="' + (g.shape === 'circle') + '">Circle</button></div>' + selectHTML('size', 'Reach', G.SIZES.map(function (s) { return [s, s.replace('-', ' ')]; }), g.size) : rng('angle', 'Start angle', 0, 360, 1, g.angle, '°')) + rng('cx', 'Centre X', 0, 100, 1, g.cx, '%') + rng('cy', 'Centre Y', 0, 100, 1, g.cy, '%') + '<p class="cx-hint">Tip: drag the centre handle on the canvas.</p>');
      if (t !== 'mesh') {
        var s = g.stops[sel] || g.stops[0];
        h += section('Colour stops', '<div class="cx-st-stoprow"><span data-sw></span><div><b>Stop ' + (sel + 1) + ' of ' + g.stops.length + '</b><span class="cx-mono">' + s.c + (s.a < 1 ? ' · ' + Math.round(s.a * 100) + '%' : '') + '</span></div><button type="button" class="cx-iconbtn" data-lock aria-pressed="' + s.lock + '" aria-label="' + (s.lock ? 'Unlock' : 'Lock') + ' this stop for randomize" data-tip="' + (s.lock ? 'Locked' : 'Lock for randomize') + '">' + (s.lock ? '🔒' : '🔓') + '</button><button type="button" class="cx-iconbtn" data-del aria-label="Delete stop"' + (g.stops.length <= 2 ? ' disabled' : '') + '>' + icon('trash') + '</button></div>' +
          rng('stopP', 'Position', 0, 100, 0.5, s.p, '%') + rng('stopA', 'Opacity', 0, 100, 1, Math.round(s.a * 100), '%') +
          '<div class="cx-st-stoplist">' + g.stops.map(function (x, i) { return '<button type="button" data-pick="' + i + '" class="' + (i === sel ? 'on' : '') + '" style="--c:' + C.css(x.c, x.a) + '" aria-label="Select stop ' + (i + 1) + ' ' + x.c + '"></button>'; }).join('') + '</div>' +
          selectHTML('interp', 'Blend colours in', G.INTERP.map(function (x) { return [x, INTERP_LBL[x]]; }), g.interp) + '<p class="cx-hint">' + (g.interp === 'srgb' ? 'Classic browser blending.' : 'Exported as extra sRGB stops, so it looks the same in every browser (no <code>in ' + g.interp + '</code> support needed).') + '</p>');
      } else {
        var p = g.mesh.points[sel] || g.mesh.points[0];
        h += section('Mesh', '<div class="cx-seg" role="group" aria-label="Mesh method"><button type="button" data-mm="css" aria-pressed="' + (g.mesh.mode === 'css') + '">Layered radial (CSS)</button><button type="button" data-mm="canvas" aria-pressed="' + (g.mesh.mode === 'canvas') + '">True blend (canvas)</button></div>' +
          '<p class="cx-hint">' + (g.mesh.mode === 'css' ? 'Pure CSS: soft radial gradients stacked on a base colour. It looks like a mesh but colours fade into the base, not into each other.' : 'Real point-to-point interpolation in OKLab, drawn on a small canvas and scaled up. Needs the exported JavaScript.') + '</p>' +
          '<div class="cx-st-row2"><span class="cx-label">Base colour</span><span data-base></span></div>' + (g.mesh.mode === 'css' ? rng('blur', 'Softness (blur)', 0, 80, 1, g.mesh.blur, 'px') : '') +
          '<div class="cx-st-stoprow"><span data-sw></span><div><b>Point ' + (sel + 1) + ' of ' + g.mesh.points.length + '</b><span class="cx-mono">' + p.c + '</span></div><button type="button" class="cx-iconbtn" data-lock aria-pressed="' + p.lock + '" aria-label="' + (p.lock ? 'Unlock' : 'Lock') + ' this point for randomize">' + (p.lock ? '🔒' : '🔓') + '</button><button type="button" class="cx-iconbtn" data-del aria-label="Delete point"' + (g.mesh.points.length <= 2 ? ' disabled' : '') + '>' + icon('trash') + '</button></div>' +
          rng('px', 'Point X', 0, 100, 0.5, p.x, '%') + rng('py', 'Point Y', 0, 100, 0.5, p.y, '%') + rng('pr', 'Reach', 5, 120, 1, p.r, '%') + rng('pa', 'Strength', 0, 100, 1, Math.round(p.a * 100), '%') +
          '<div class="cx-st-stoplist">' + g.mesh.points.map(function (x, i) { return '<button type="button" data-pick="' + i + '" class="' + (i === sel ? 'on' : '') + '" style="--c:' + x.c + '" aria-label="Select point ' + (i + 1) + '"></button>'; }).join('') + '<button type="button" class="cx-iconbtn" data-addpt aria-label="Add a colour point"' + (g.mesh.points.length >= 12 ? ' disabled' : '') + '>' + icon('plus') + '</button></div>');
      }
      h += section('Texture', rng('noise', 'Grain amount', 0, 100, 1, g.noise, '%') + (g.noise ? rng('grain', 'Grain size', 0.2, 2, 0.05, g.grain, '') : '') + '<p class="cx-hint">Grain is an SVG noise layer: it removes banding and adds a print-like feel.</p>', open['Texture'] !== undefined ? open['Texture'] : g.noise > 0);
      var kinds = G.ANIM_FOR[t];
      h += section('Motion', selectHTML('anim', 'Animation', kinds.map(function (k) { return [k, G.ANIMS[k]]; }), g.anim.kind) +
        (g.anim.kind !== 'none' && g.anim.kind !== 'cursor' && g.anim.kind !== 'scroll' ? rng('dur', 'Duration', 0.5, 60, 0.5, g.anim.dur, 's') + selectHTML('ease', 'Easing', G.EASE.map(function (x) { return [x, EASE_LBL[x]]; }), g.anim.ease) + selectHTML('dir', 'Loop', G.DIRS.map(function (x) { return [x, DIR_LBL[x]]; }), g.anim.dir) : '') +
        (g.anim.kind !== 'none' && g.anim.kind !== 'rotate' && g.anim.kind !== 'cursor' ? rng('amount', 'Intensity', 1, 100, 1, g.anim.amount, '%') : '') +
        (g.anim.kind !== 'none' ? '<p class="cx-hint">Exports stop all motion for visitors who ask for reduced motion. Movement is slow and smooth: no flashing.</p>' : ''), open['Motion'] !== undefined ? open['Motion'] : g.anim.kind !== 'none');
      h += section('Contrast check', '<div class="cx-st-row2"><span class="cx-label">Text colour</span><span data-textc></span></div><p class="cx-hint">Pick a preview content type above the canvas to test real text on this gradient.</p>', open['Contrast check'] || false);
      insp.innerHTML = h;
      Object.keys(open).forEach(function (k) { $$('.cx-st-sec', insp).forEach(function (d) { if ($('summary', d).textContent === k) d.open = open[k]; }); });
      wireInspector();
    }
    function wireInspector() {
      $$('[data-type]', insp).forEach(function (b) { b.onclick = function () { var c = G.clone(g), to = b.getAttribute('data-type'); if (to === 'mesh' && c.type !== 'mesh') { c.mesh.points = G.meshFromStops(c.stops, 'type'); c.mesh.base = C.hex(C.adjust(G.sortedStops(c)[c.stops.length - 1].c, { l: -0.35 })); } if (c.type === 'mesh' && to !== 'mesh') c.stops = c.mesh.points.slice(0, 6).map(function (p, i, a) { return { c: p.c, a: 1, p: Math.round(i / (a.length - 1) * 100) }; }); c.type = to; sel = 0; set(c); ST.react('thinking'); }; });
      var rep = $('[data-rep]', insp); if (rep) rep.onchange = function () { set(Object.assign(G.clone(g), { repeat: rep.checked })); };
      $$('input[type=range][data-k]', insp).forEach(function (inp) {
        var k = inp.getAttribute('data-k'), out = inp.previousElementSibling;
        function apply(c, v) {
          if (k === 'stopP') c.stops[sel].p = v; else if (k === 'stopA') c.stops[sel].a = v / 100;
          else if (k === 'px') c.mesh.points[sel].x = v; else if (k === 'py') c.mesh.points[sel].y = v; else if (k === 'pr') c.mesh.points[sel].r = v; else if (k === 'pa') c.mesh.points[sel].a = v / 100;
          else if (k === 'blur') c.mesh.blur = v; else if (k === 'dur' || k === 'amount') c.anim[k] = v; else c[k] = v;
        }
        inp.oninput = function () { out.textContent = inp.value + (inp.getAttribute('data-u') || ''); live(function (c) { apply(c, +inp.value); }); if (k === 'angle') syncAngle(); };
        inp.onchange = function () { commit(); };
      });
      $$('select[data-k]', insp).forEach(function (s) { s.onchange = function () { var c = G.clone(g), k = s.getAttribute('data-k'); if (k === 'anim' || k === 'ease' || k === 'dir') c.anim[k === 'anim' ? 'kind' : k] = s.value; else c[k] = s.value; if (k === 'anim') { play.t = 0; play.on = true; } set(c); motionBar(); if (k === 'anim' && s.value !== 'none') ST.react('coding'); }; });
      var ang = $('[data-angle]', insp); if (ang) ang.onchange = function () { set(Object.assign(G.clone(g), { angle: +ang.value || 0 })); };
      $$('[data-qa]', insp).forEach(function (b) { b.onclick = function () { set(Object.assign(G.clone(g), { angle: +b.getAttribute('data-qa') })); }; });
      var wheel = $('[data-wheel]', insp);
      if (wheel) { wheel.onpointerdown = function (e) { wheel.setPointerCapture(e.pointerId); function mv(ev) { var rc = wheel.getBoundingClientRect(), a = Math.atan2(ev.clientY - (rc.top + rc.height / 2), ev.clientX - (rc.left + rc.width / 2)) * 180 / Math.PI + 90; if (ev.shiftKey) a = Math.round(a / 15) * 15; live(function (c) { c.angle = Math.round((a + 360) % 360); }); syncAngle(); } mv(e); wheel.onpointermove = mv; }; wheel.onpointerup = function () { wheel.onpointermove = null; commit(); }; }
      $$('[data-shape]', insp).forEach(function (b) { b.onclick = function () { set(Object.assign(G.clone(g), { shape: b.getAttribute('data-shape') })); }; });
      $$('[data-mm]', insp).forEach(function (b) { b.onclick = function () { var c = G.clone(g); c.mesh.mode = b.getAttribute('data-mm'); set(c); }; });
      $$('[data-pick]', insp).forEach(function (b) { b.onclick = function () { sel = +b.getAttribute('data-pick'); inspector(); stopBar(); handles(); }; });
      var swHost = $('[data-sw]', insp);
      if (swHost) {
        if (g.type === 'mesh') { var p = g.mesh.points[sel]; swHost.appendChild(ST.swatch(p.c, null, 'Point colour', function (v, a, final) { if (final) { var c = G.clone(g); c.mesh.points[sel].c = v; set(c); } else live(function (c) { c.mesh.points[sel].c = v; }); })); }
        else { var s = g.stops[sel]; swHost.appendChild(ST.swatch(s.c, s.a, 'Stop colour', function (v, a, final) { if (final) { var c = G.clone(g); c.stops[sel].c = v; c.stops[sel].a = a; set(c); } else live(function (c) { c.stops[sel].c = v; c.stops[sel].a = a; }); })); }
      }
      var baseHost = $('[data-base]', insp); if (baseHost) baseHost.appendChild(ST.swatch(g.mesh.base, null, 'Mesh base colour', function (v, a, final) { if (final) { var c = G.clone(g); c.mesh.base = v; set(c); } else live(function (c) { c.mesh.base = v; }); }));
      var tc = $('[data-textc]', insp); if (tc) tc.appendChild(ST.swatch(view.text, null, 'Preview text colour', function (v, a, final) { view.text = v; overlay(); if (final) checkContrast(); }));
      var lk = $('[data-lock]', insp); if (lk) lk.onclick = function () { var c = G.clone(g); if (c.type === 'mesh') c.mesh.points[sel].lock = !c.mesh.points[sel].lock; else c.stops[sel].lock = !c.stops[sel].lock; set(c); };
      var dl = $('[data-del]', insp); if (dl) dl.onclick = function () { if (g.type === 'mesh') { var c = G.clone(g); c.mesh.points.splice(sel, 1); sel = 0; set(c); } else removeStop(sel); };
      var ap = $('[data-addpt]', insp); if (ap) ap.onclick = function () { var c = G.clone(g), r0 = C.rng(Date.now()); c.mesh.points.push({ x: Math.round(r0.range(10, 90)), y: Math.round(r0.range(10, 90)), c: C.hex(C.adjust(c.mesh.points[sel].c, { h: 60 })), a: 1, r: 55 }); sel = c.mesh.points.length - 1; set(c); };
    }

    /* ---------- contrast (debounced; samples the rendered gradient) ---------- */
    function checkContrast() {
      var box = $('[data-contrast]', root), ov = view.overlay;
      if (ov === 'none' || ov === 'button' || ov === 'text' || ov === 'border' || ov === 'cards' || ov === 'login') { box.hidden = true; return; }
      clearTimeout(contrastT);
      contrastT = setTimeout(function () {
        ST.contrast(function (w, h) { return B.raster(asBackground(g), w, h); }, view.text, ov === 'nav' ? [0, 0, 1, 0.15] : [0.15, 0.3, 0.85, 0.7]).then(function (res) { box.hidden = false; box.innerHTML = '<b>Text contrast</b> ' + ST.contrastHTML(res, g.anim.kind !== 'none'); }).catch(function () { box.hidden = true; });
      }, 350);
    }

    /* ---------- code drawer ---------- */
    var viewer = null;
    function files() {
      var m = methodOf(g);
      if (m === 'canvas') { var bx = B.exports(asBackground(g), { mount: 'section' }); return [{ path: 'gradient.css', content: bx.css }, { path: 'gradient.html', content: bx.html }, { path: 'gradient.js', content: bx.js }, { path: 'page.html', content: bx.page }, { path: 'Gradient.jsx', content: bx.react }, { path: 'gradient.json', content: ST.wrapConfig('gradient', g) }]; }
      var e = G.exports(g), pg = G.page(g);
      return [{ path: 'gradient.css', content: e.css }, { path: 'background.css', content: '/* One line, for any element */\n.' + e.cls + ' {\n  ' + e.background + '\n}' }, e.js ? { path: 'gradient.js', content: e.js } : null,
        { path: 'tailwind.txt', content: e.tailwind ? e.tailwind : '/* Tailwind: this gradient uses features Tailwind classes cannot express (animation, multiple layers or a mesh). Use the CSS file instead. */' },
        { path: 'Gradient.jsx', content: e.react }, { path: 'variables.css', content: e.vars }, { path: 'text.css', content: e.text }, { path: 'border.css', content: e.border },
        { path: 'index.html', content: '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>' + esc(g.name) + '</title>\n<style>\nbody { margin: 0; }\n' + pg.css + '\n</style>\n</head>\n<body>\n' + pg.html + '\n' + (pg.js ? '<script>\n' + pg.js + '\n</script>\n' : '') + '</body>\n</html>\n' },
        e.svg ? { path: 'gradient.svg', content: e.svg } : null, { path: 'gradient.json', content: ST.wrapConfig('gradient', g) }].filter(Boolean);
    }
    function code() {
      var m = methodOf(g); $('[data-method]', root).innerHTML = '<span class="cx-badge ' + METHOD[m][1] + '">' + METHOD[m][0] + '</span>';
      if (!$('[data-db]', root).hidden) { var f = files(); if (viewer) viewer.setFiles(f); else { viewer = CX.codeViewer(f, { onCopy: function () { ST.react('celebrate'); } }); $('[data-db]', root).appendChild(viewer); } }
    }
    $('[data-dh]', root).onclick = function () { var b = $('[data-db]', root), open = b.hidden; b.hidden = !open; this.setAttribute('aria-expanded', String(open)); app.classList.toggle('drawer-open', open); ST.pref('gDrawer', open); code(); };

    /* ---------- left panel ---------- */
    var pf = { q: '', col: '', chip: 'all', limit: 48 };
    function left() {
      $$('[data-lt]', root).forEach(function (t) { t.setAttribute('aria-selected', String(t.getAttribute('data-lt') === leftTab)); });
      if (leftTab === 'presets') presetsTab(); else if (leftTab === 'generate') generateTab(); else imageTab();
    }
    $$('[data-lt]', root).forEach(function (t) { t.onclick = function () { leftTab = t.getAttribute('data-lt'); left(); }; });
    function presetsTab() {
      lbody.innerHTML = '<div class="cx-search">' + icon('search') + '<input class="cx-input" type="search" data-pq placeholder="Search ' + PRESETS.length + ' presets" aria-label="Search presets" value="' + esc(pf.q) + '"></div>' +
        '<select class="cx-select" data-pc aria-label="Collection"><option value="">All collections</option>' + COLS.map(function (c) { return '<option' + (c === pf.col ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') + '</select>' +
        '<div class="cx-chips" role="group" aria-label="Filter">' + [['all', 'All'], ['featured', 'Featured'], ['fav', 'Favourites'], ['recent', 'Recent'], ['animated', 'Animated'], ['mesh', 'Mesh']].map(function (c) { return '<button type="button" class="cx-chip" data-pchip="' + c[0] + '" aria-pressed="' + (pf.chip === c[0]) + '">' + c[1] + '</button>'; }).join('') + '</div>' +
        '<div class="cx-row"><button type="button" class="btn xs" data-prand>' + icon('refresh') + 'Random preset</button><button type="button" class="btn xs" data-surprise>' + icon('spark') + 'Surprise me</button></div>' +
        (g.preset && BYID[g.preset] ? '<div class="cx-st-related"><span class="cx-label">Related to ' + esc(BYID[g.preset].n) + '</span><div class="cx-st-grid sm" data-rel></div></div>' : '') +
        '<div class="cx-st-grid" data-pgrid role="list"></div><div data-pmore></div>';
      var q = $('[data-pq]', lbody);
      q.oninput = U.debounce(function () { pf.q = q.value; pf.limit = 48; grid(); }, 100);
      $('[data-pc]', lbody).onchange = function () { pf.col = this.value; pf.limit = 48; grid(); };
      $$('[data-pchip]', lbody).forEach(function (b) { b.onclick = function () { pf.chip = b.getAttribute('data-pchip'); pf.limit = 48; $$('[data-pchip]', lbody).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); grid(); }; });
      $('[data-prand]', lbody).onclick = function () { usePreset(PRESETS[Math.floor(Math.random() * PRESETS.length)]); };
      $('[data-surprise]', lbody).onclick = function () { var keys = Object.keys(G.STYLES), k = keys[Math.floor(Math.random() * keys.length)]; set(G.style(k, { prev: g })); ST.react('celebrate'); CX.notify('Surprise: ' + G.STYLES[k]); };
      var rel = $('[data-rel]', lbody);
      if (rel) { var cur = BYID[g.preset]; PRESETS.filter(function (p) { return p.cat === cur.cat && p.id !== cur.id; }).slice(0, 6).forEach(function (p) { rel.appendChild(presetBtn(p)); }); }
      grid();
    }
    function presetBtn(p) {
      var cfg = G.presetToConfig(p), fav = ST.isFav('gradient', p.id);
      var b = el('div', { class: 'cx-st-pre', role: 'listitem' }, '<button type="button" class="cx-st-preb" aria-label="Apply ' + esc(p.n) + (p.anim ? ' (animated)' : '') + '"><i style="' + esc(ST.gradThumbCSS(cfg)) + '"></i><span>' + esc(p.n) + '</span>' + (p.anim ? '<em aria-hidden="true">' + icon('play') + '</em>' : '') + '</button><button type="button" class="cx-st-fav" aria-pressed="' + fav + '" aria-label="' + (fav ? 'Remove from' : 'Add to') + ' favourites">' + icon('star') + '</button>');
      $('.cx-st-preb', b).onclick = function () { usePreset(p); };
      $('.cx-st-fav', b).onclick = function () { var on = ST.toggleFav('gradient', p.id); this.setAttribute('aria-pressed', String(on)); this.setAttribute('aria-label', (on ? 'Remove from' : 'Add to') + ' favourites'); if (pf.chip === 'fav') grid(); };
      return b;
    }
    function grid() {
      var box = $('[data-pgrid]', lbody); if (!box) return;
      var q = pf.q.trim().toLowerCase(), d = ST.data();
      var list = PRESETS.filter(function (p) {
        if (pf.col && p.cat !== pf.col) return false;
        if (q && (p.n + ' ' + p.cat + ' ' + p.t + ' ' + p.s.join(' ')).toLowerCase().indexOf(q) === -1) return false;
        if (pf.chip === 'featured') return FEATURED.indexOf(p.id) !== -1;
        if (pf.chip === 'fav') return d.favs.gradient.indexOf(p.id) !== -1;
        if (pf.chip === 'recent') return d.recents.gradient.indexOf(p.id) !== -1;
        if (pf.chip === 'animated') return !!p.anim;
        if (pf.chip === 'mesh') return p.t === 'mesh';
        return true;
      });
      if (pf.chip === 'recent') list.sort(function (a, b) { return d.recents.gradient.indexOf(a.id) - d.recents.gradient.indexOf(b.id); });
      box.innerHTML = '';
      list.slice(0, pf.limit).forEach(function (p) { box.appendChild(presetBtn(p)); });
      if (!list.length) box.innerHTML = '<p class="cx-muted">' + (pf.chip === 'fav' ? 'No favourites yet. Tap the star on any preset.' : pf.chip === 'recent' ? 'Presets you open will show up here.' : 'No presets match.') + '</p>';
      var more = $('[data-pmore]', lbody); more.innerHTML = list.length > pf.limit ? '<button type="button" class="btn sm" style="width:100%">Show more (' + (list.length - pf.limit) + ')</button>' : '';
      if (more.firstChild) more.firstChild.onclick = function () { pf.limit += 48; grid(); };
    }
    function usePreset(p) { sel = 0; play.t = 0; play.on = true; set(G.presetToConfig(p)); ST.addRecent('gradient', p.id); designId = null; motionBar(); if (leftTab === 'presets') presetsTab(); }
    function generateTab() {
      var base = ST.pref('gBase') || G.sortedStops(g)[0].c;
      lbody.innerHTML = '<div class="cx-st-desc"><label class="cx-label" for="gdesc' + id + '">Describe it</label><div class="cx-row"><input class="cx-input" id="gdesc' + id + '" data-desc placeholder="e.g. dark purple aurora with grain"><button type="button" class="btn sm" data-dgo>Make</button></div><p class="cx-hint">Offline keyword matcher (not AI): it understands colours, styles like aurora or neon, and words like animated or grainy. <a href="javascript:void 0" data-ai>Ask Codely AI</a> <span class="cx-badge soon" data-aib></span></p><p class="cx-hint" data-dres role="status"></p></div>' +
        '<div class="cx-st-row2"><span class="cx-label">Base colour</span><span data-gbase></span></div>' +
        '<div class="cx-st-gens">' + Object.keys(G.GEN_KINDS).map(function (k) { return '<button type="button" class="btn sm" data-gen="' + k + '">' + esc(G.GEN_KINDS[k]) + '</button>'; }).join('') + '</div>' +
        '<span class="cx-label">Styles</span><div class="cx-st-gens">' + Object.keys(G.STYLES).map(function (k) { return '<button type="button" class="btn sm" data-style="' + k + '">' + esc(G.STYLES[k]) + '</button>'; }).join('') + '</div>' +
        '<div class="cx-row" style="justify-content:space-between"><span class="cx-label">Variations of this gradient</span><button type="button" class="btn xs" data-morev>' + icon('refresh') + 'More</button></div><div class="cx-st-grid sm" data-vars></div>' +
        '<p class="cx-hint">Locked stops (🔒 in the inspector) keep their colour when you generate. Seed: <span class="cx-mono">' + esc(String(g.seed || '–')) + '</span></p>';
      $('[data-gbase]', lbody).appendChild(ST.swatch(base, null, 'Base colour for generators', function (v, a, final) { if (final) { base = v; ST.pref('gBase', v); } }));
      $$('[data-gen]', lbody).forEach(function (b) { b.onclick = function () { var brand = ST.brandColors(); set(G.generate(b.getAttribute('data-gen'), { base: base, prev: g, brand: brand[1] ? brand[1][1] : brand[0][1] })); designId = null; ST.react('thinking'); generateTab(); }; });
      $$('[data-style]', lbody).forEach(function (b) { b.onclick = function () { set(G.style(b.getAttribute('data-style'), { base: base, prev: g })); designId = null; motionBar(); ST.react('coding'); generateTab(); }; });
      var vseed = 1;
      function vars() { var box = $('[data-vars]', lbody); box.innerHTML = ''; G.variations(g, 6, 'v' + vseed + g.name).forEach(function (v) { var b = el('button', { type: 'button', class: 'cx-st-preb', 'aria-label': 'Apply ' + v.name }, '<i style="' + esc(ST.gradThumbCSS(v)) + '"></i>'); b.onclick = function () { set(v); }; box.appendChild(b); }); }
      $('[data-morev]', lbody).onclick = function () { vseed++; vars(); };
      vars();
      var din = $('[data-desc]', lbody);
      function go() { var t = din.value.trim(); if (!t) { din.focus(); return; } var res = ST.describeGradient(t, g); set(res.cfg); motionBar(); $('[data-dres]', lbody).textContent = res.parsed.matched.length ? 'Understood: ' + res.parsed.matched.join(', ') + '.' : 'No known words found, so this is a random gradient. Try colours (teal, gold), styles (aurora, neon, glass) or moods (dark, pastel).'; ST.react(res.parsed.matched.length ? 'celebrate' : 'confused'); }
      $('[data-dgo]', lbody).onclick = go; din.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } };
      $('[data-ai]', lbody).onclick = function (e) { e.preventDefault(); ST.askAI('Help me design a CSS gradient' + (din.value.trim() ? ': ' + din.value.trim() : '') + '. My current gradient is:\n' + G.exports(g).background); };
      ST.aiBadge($('[data-aib]', lbody));
    }
    function imageTab() {
      lbody.innerHTML = '<div class="cx-st-drop" tabindex="0" role="button" data-drop>' + icon('upload') + '<b>Drop an image or click to choose</b><span>PNG, JPEG, WebP or GIF up to 10 MB. It is processed in your browser and never uploaded.</span></div><div data-ires></div>';
      var drop = $('[data-drop]', lbody);
      function handle(f) {
        if (!f || !/^image\/(png|jpeg|webp|gif)$/.test(f.type)) { CX.notify('Please choose a PNG, JPEG, WebP or GIF image.', 'error'); return; }
        if (f.size > 10 * 1024 * 1024) { CX.notify('That image is larger than 10 MB.', 'error'); return; }
        var url = URL.createObjectURL(f), img = new Image();
        img.onload = function () {
          var s = Math.min(1, 160 / Math.max(img.width, img.height)), cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(img.width * s)); cv.height = Math.max(1, Math.round(img.height * s));
          var cx2 = cv.getContext('2d'); cx2.drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
          var pal = C.extractPalette(cx2.getImageData(0, 0, cv.width, cv.height).data, 6, { seed: f.name }), cols = pal.map(function (p) { return p.color || p; });
          var sug = G.fromPalette(cols);
          var res = $('[data-ires]', lbody);
          res.innerHTML = '<div class="cx-st-imgprev"><img alt="Your image" src="' + cv.toDataURL('image/jpeg', 0.8) + '"><div class="cx-st-pal">' + cols.map(function (c) { return '<button type="button" data-pc="' + c + '" style="background:' + c + '" aria-label="Copy ' + c + '" title="' + c + '"></button>'; }).join('') + '</div></div><span class="cx-label">Suggestions</span><div class="cx-st-grid sm" data-sug></div>';
          sug.forEach(function (v) { var b = el('button', { type: 'button', class: 'cx-st-preb', 'aria-label': 'Apply ' + v.name }, '<i style="' + esc(ST.gradThumbCSS(v)) + '"></i><span>' + esc(v.name.replace('Image · ', '')) + '</span>'); b.onclick = function () { set(v); }; $('[data-sug]', res).appendChild(b); });
          $$('[data-pc]', res).forEach(function (b) { b.onclick = function () { CX.copy(b.getAttribute('data-pc'), 'Colour'); }; });
          ST.react('celebrate');
        };
        img.onerror = function () { URL.revokeObjectURL(url); CX.notify('That image could not be read.', 'error'); };
        img.src = url;
      }
      drop.onclick = function () { ST.pickFile('image/png,image/jpeg,image/webp,image/gif', handle); };
      drop.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); drop.click(); } };
      drop.ondragover = function (e) { e.preventDefault(); drop.classList.add('over'); };
      drop.ondragleave = function () { drop.classList.remove('over'); };
      drop.ondrop = function (e) { e.preventDefault(); drop.classList.remove('over'); handle(e.dataTransfer.files[0]); };
    }

    /* ---------- toolbar ---------- */
    function syncBar() { if (document.activeElement !== nameIn) nameIn.value = g.name; $('[data-undo]', root).disabled = !hist.canUndo(); $('[data-redo]', root).disabled = !hist.canRedo(); }
    nameIn.onchange = function () { set(Object.assign(G.clone(g), { name: nameIn.value.trim() || 'Untitled gradient' })); };
    function undo() { var c = hist.undo(); if (c) set(c, { push: false }); motionBar(); }
    function redo() { var c = hist.redo(); if (c) set(c, { push: false }); motionBar(); }
    function randomize() { set(G.generate('random', { prev: g })); designId = null; motionBar(); ST.react('thinking'); }
    function save() {
      var d = ST.saveDesign('gradient', g, g.name, designId);
      if (d) { designId = d.id; CX.notify('Saved to My designs', null, { label: 'Open vault', fn: function () { location.hash = '#create/saved?kind=gradient'; } }); ST.react('celebrate'); }
    }
    function exportAll() {
      var f = files(), m = methodOf(g);
      ST.exportDialog({ title: 'Export “' + g.name + '”', name: g.name, files: f,
        note: '<span class="cx-badge ' + METHOD[m][1] + '">' + METHOD[m][0] + '</span> ' + METHOD[m][2] + (g.type === 'mesh' && g.mesh.mode === 'css' ? ' This is a layered-radial approximation of a mesh.' : '') + (!G.exports(g).svg && m !== 'canvas' ? ' SVG is not offered: SVG has no conic or repeating gradients.' : ''),
        raster: function (w, h, o) { return B.raster(asBackground(g), w, h, o); }, imageOpts: { transparent: g.stops.some(function (s) { return s.a < 1; }) },
        extra: [
          { label: 'Download all files (.zip)', hint: 'CSS, HTML, React, SVG and config', icon: 'download', fn: function () { CX.downloadZip(G.slug(g.name) + '-gradient.zip', f); } },
          { label: 'Download standalone page', hint: 'A complete HTML file', icon: 'download', fn: function () { var p = f.filter(function (x) { return /index\.html|page\.html/.test(x.path); })[0]; CX.download(G.slug(g.name) + '.html', p.content, 'text/html'); } },
          { label: 'Open in Playground', hint: 'Edit the code live', icon: 'code', fn: openPlayground },
          { label: 'Use as a background', hint: 'Opens Background Maker with this as a layer', icon: 'layers', fn: toBackground },
          { label: 'Download config (.json)', hint: 'Re-import later or share', icon: 'save', fn: function () { CX.download(G.slug(g.name) + '.codely-gradient.json', ST.wrapConfig('gradient', g), 'application/json'); } },
          { label: 'Factory draft (.json)', hint: 'For maintainers. Not counted as a component', icon: 'bolt', fn: factory }
        ] });
    }
    function openPlayground() { var m = methodOf(g); if (m === 'canvas') { var bx = B.exports(asBackground(g), { mount: 'section' }); CX.openInPlayground({ name: g.name, code: { html: '<section style="position:relative;min-height:100vh">' + bx.html + '<h1 style="position:relative;color:#fff;font-family:system-ui;text-align:center;padding-top:40vh;margin:0">' + esc(g.name) + '</h1></section>', css: 'body{margin:0}\n' + bx.css, js: bx.js }, layout: 'full' }); return; } var p = G.page(g); CX.openInPlayground({ name: g.name, code: { html: p.html, css: 'body{margin:0}\n' + p.css, js: p.js }, layout: 'full' }); }
    function toBackground() { ST.open('background', asBackground(g)); }
    function factory() { var e = methodOf(g) === 'canvas' ? B.exports(asBackground(g), { mount: 'section' }) : G.page(g); CX.download('studio-' + G.slug(g.name) + '.draft.json', JSON.stringify(ST.factoryDraft('gradient', g, { html: e.html, css: e.css, js: e.js, cls: G.exports(g).cls }), null, 2), 'application/json'); CX.notify('Factory draft downloaded. Put it in factory/drafts and run the factory validator.'); }
    function applyComponent() { ST.pickComponent(function (rec) { ST.loadComponent(rec).then(function (code) { CX.openInPlayground({ name: rec.name + ' · ' + g.name, code: ST.applyGradientToCode(code, g), layout: rec.layout, componentId: rec.id }); ST.react('celebrate'); }).catch(function () { CX.notify('Could not load that component.', 'error'); }); }); }
    $('[data-undo]', root).onclick = undo; $('[data-redo]', root).onclick = redo;
    $('[data-reset]', root).onclick = function () { CX.confirm('Reset the gradient?', 'This replaces your current gradient with the default. You can undo it.', 'Reset').then(function (ok) { if (ok) { designId = null; set(G.DEFAULT); motionBar(); } }); };
    $('[data-rand]', root).onclick = randomize;
    $('[data-save]', root).onclick = save;
    $('[data-export]', root).onclick = exportAll;
    var back = $('[data-back]', root);
    if (back) back.onclick = function () { var rt = hand.opts.returnTo, bg = JSON.parse(JSON.stringify(rt.bg)); bg.layers.forEach(function (l) { if (l.id === rt.layerId) l.o.gradient = g; }); ST.open('background', bg, { designId: rt.designId }); };
    $('[data-more]', root).onclick = function () {
      CX.menu(this, [
        { label: 'Copy CSS', icon: 'copy', fn: function () { CX.copy(methodOf(g) === 'canvas' ? B.exports(asBackground(g), { mount: 'section' }).css : G.exports(g).css, 'CSS'); } },
        { label: 'Copy one-line background', icon: 'copy', fn: function () { CX.copy(G.exports(g).background, 'Background'); } },
        { label: 'Copy config JSON', icon: 'copy', fn: function () { CX.copy(ST.wrapConfig('gradient', g), 'Config'); } },
        { label: 'Import config…', icon: 'upload', fn: function () { ST.importDialog('gradient', function (cfg) { designId = null; set(cfg); motionBar(); }); } },
        '-',
        { label: 'Use as a background', icon: 'layers', fn: toBackground },
        { label: 'Apply to a Codely component…', icon: 'grid', fn: applyComponent },
        { label: 'Open in Playground', icon: 'code', fn: openPlayground },
        { label: 'Ask Codely AI about this', icon: 'spark', fn: function () { ST.askAI('Review this CSS gradient and suggest improvements for a hero section:\n' + G.exports(g).css); } },
        '-',
        { label: 'My designs', icon: 'folder', fn: function () { location.hash = '#create/saved?kind=gradient'; } },
        { label: 'Keyboard shortcuts', icon: 'list', fn: shortcuts }
      ]);
    };
    $('[data-full]', root).onclick = fullscreen;
    function fullscreen() { var w = $('[data-wrap]', root); if (document.fullscreenElement) { document.exitFullscreen(); return; } if (w.requestFullscreen) w.requestFullscreen().catch(function () { CX.notify('Fullscreen is not available here.'); }); }
    function shortcuts() { CX.dialog({ title: 'Keyboard shortcuts', body: '<table class="cx-st-keys"><tr><td><kbd>Ctrl</kbd>+<kbd>Z</kbd></td><td>Undo</td></tr><tr><td><kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> or <kbd>Ctrl</kbd>+<kbd>Y</kbd></td><td>Redo</td></tr><tr><td><kbd>Ctrl</kbd>+<kbd>S</kbd></td><td>Save to My designs</td></tr><tr><td><kbd>R</kbd></td><td>Randomize (keeps locked stops)</td></tr><tr><td><kbd>E</kbd></td><td>Export</td></tr><tr><td><kbd>F</kbd></td><td>Fullscreen preview</td></tr><tr><td><kbd>A</kbd></td><td>Add a colour stop</td></tr><tr><td><kbd>←</kbd> <kbd>→</kbd> (on a stop)</td><td>Move the stop (Shift = 10%)</td></tr><tr><td><kbd>Delete</kbd> (on a stop)</td><td>Remove the stop</td></tr><tr><td><kbd>Enter</kbd> (on a stop)</td><td>Edit its colour</td></tr></table>', actions: [{ label: 'Close', kind: 'pri' }] }); }
    ST.keys(root, { 'mod+z': undo, 'mod+shift+z': redo, 'mod+y': redo, 'mod+s': save, r: randomize, e: exportAll, f: fullscreen, a: function () { if (g.type !== 'mesh') addStop(); }, '?': shortcuts, 'shift+?': shortcuts });
    $$('[data-asp]', root).forEach(function (b) { b.onclick = function () { view.aspect = b.getAttribute('data-asp'); ST.pref('gAspect', view.aspect); aspect(); }; });
    $('[data-ov]', root).onchange = function () { view.overlay = this.value; paint(); handles(); checkContrast(); if (view.overlay !== 'none') ST.react('explain'); };
    function panelToggle(btnSel, cls) { var b = $(btnSel, root); b.onclick = function () { var on = !app.classList.contains(cls); app.classList.remove('show-left', 'show-right'); if (on) app.classList.add(cls); $$('[data-left],[data-right]', root).forEach(function (x) { x.setAttribute('aria-expanded', 'false'); }); b.setAttribute('aria-expanded', String(on)); }; }
    panelToggle('[data-left]', 'show-left'); panelToggle('[data-right]', 'show-right');

    /* ---------- go ---------- */
    if (ST.pref('gDrawer')) { $('[data-db]', root).hidden = false; $('[data-dh]', root).setAttribute('aria-expanded', 'true'); app.classList.add('drawer-open'); }
    aspect(); set(g, { push: false }); motionBar(); left();
    if (hand) CX.notify('Opened “' + g.name + '”');
  };
})();
