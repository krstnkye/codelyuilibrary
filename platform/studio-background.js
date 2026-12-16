/* Codely Studio: Background Maker (#create/background).
   Generators, layer compositor, exports and raster: core/background.js (+ core/bg-engines.js for canvas).
   The live preview uses CodelyBackground.mount(), the exact same build() that every export uses.
   Configs are validated by CodelyBackground.normalize(); nothing imported is ever executed. */
(function () {
  'use strict';
  var CX = window.CX; if (!CX || !CX.studio) return;
  var V = CX.views, U = CX.util, esc = U.esc, $ = U.$, $$ = U.$$, el = U.el, icon = CX.icon, ST = CX.studio;
  var C = window.CodelyColor, G = window.CodelyGradient, B = window.CodelyBackground;
  var PRESETS = window.CODELY_BG_PRESETS || [], COLS = window.CODELY_BG_COLLECTIONS || [];
  var BYID = {}; PRESETS.forEach(function (p) { BYID[p.id] = p; });
  var FEATURED = COLS.map(function (c) { return PRESETS.filter(function (p) { return p.col === c; })[0]; }).filter(Boolean).map(function (p) { return p.id; });
  var DEVICES = [['desktop', 'Desktop', 1440, 900, 'desktop'], ['laptop', 'Laptop', 1280, 800, 'laptop'], ['tablet', 'Tablet', 768, 1024, 'tablet'], ['mobile', 'Mobile', 390, 844, 'mobile']];
  var ASPECTS = [['16:9', 16 / 9], ['21:9', 21 / 9], ['1:1', 1], ['4:5', 4 / 5], ['9:16', 9 / 16]];
  var METHOD = { css: ['Pure CSS', 'pri'], 'css+js': ['CSS + small JS', 'vio'], canvas: ['Canvas + JS', 'warn'] };
  var LOCKS = [['colors', 'Colours'], ['pattern', 'Pattern'], ['texture', 'Texture'], ['lighting', 'Lighting'], ['motion', 'Motion & interaction']];
  var n = 0;
  function isCanvas(l) { var g = B.BY[l.gen]; return g.method === 'canvas' || (l.gen === 'gradient' && l.o.gradient && l.o.gradient.type === 'mesh' && l.o.gradient.mesh.mode === 'canvas'); }
  function animated(cfg) { return cfg.layers.some(function (l) { var g = B.BY[l.gen]; return l.visible && (g.method === 'canvas' || l.o.anim || (l.o.drift && l.o.drift !== 'none') || (l.gen === 'gradient' && l.o.gradient.anim.kind !== 'none')); }); }

  V['create/background'] = function (root, r) {
    var id = ++n;
    CX.setMeta('Background Maker', 'Layer 80+ background generators: patterns, gradients, particles, aurora, grids and interactive effects. Export CSS, HTML, JS, React or images up to 4K.');
    var hand = ST.takeHandoff('background');
    var cfg = B.normalize(hand ? hand.cfg : (ST.draft('background') || (PRESETS[0] ? B.presetToConfig(PRESETS[0]) : B.single('mesh'))));
    var designId = hand && hand.opts.designId || null;
    var hist = ST.history(cfg), selId = cfg.layers.length ? cfg.layers[cfg.layers.length - 1].id : null;
    var view = { device: ST.pref('bDevice') || 'fit', aspect: ST.pref('bAspect') || '16:9', zoom: 'fit', overlay: 'hero', text: '#F5F5F0', playing: !ST.reducedMotion(), cw: 1200, ch: 800 };
    var leftTab = r.q.tab === 'presets' || r.q.tab === 'add' ? r.q.tab : 'layers', mounted = null, raf = 0, contrastT = null;

    root.innerHTML = '<div class="cx-st-app bgm" data-app>' +
      '<header class="cx-st-bar" role="toolbar" aria-label="Background Maker">' +
        '<a class="cx-st-crumb" href="#create/studio">' + icon('layers') + '<span>Studio</span></a><span class="cx-st-sep">/</span>' +
        '<h1 class="cx-sr">Background Maker</h1><label class="cx-st-name"><span class="cx-sr">Background name</span><input class="cx-input" data-name maxlength="60"></label>' +
        '<span class="cx-st-tgl"><button type="button" class="cx-iconbtn" data-left aria-label="Show layers panel" aria-expanded="false">' + icon('layers') + '</button></span>' +
        '<span class="grow"></span>' +
        '<button type="button" class="cx-iconbtn" data-undo aria-label="Undo (Ctrl+Z)">' + icon('undo') + '</button><button type="button" class="cx-iconbtn" data-redo aria-label="Redo (Ctrl+Shift+Z)">' + icon('redo') + '</button>' +
        '<button type="button" class="cx-iconbtn" data-reset aria-label="Start over" data-tip="Start over">' + icon('reset') + '</button>' +
        '<span class="cx-st-split"><button type="button" class="btn" data-rand>' + icon('spark') + '<span>Randomize</span></button><button type="button" class="btn" data-randm aria-label="Randomize options" aria-haspopup="menu">' + icon('chevron', 'cx-st-down') + '</button></span>' +
        '<button type="button" class="btn" data-save>' + icon('save') + '<span>Save</span></button>' +
        '<button type="button" class="btn pri" data-export>' + icon('download') + '<span>Export</span></button>' +
        '<button type="button" class="cx-iconbtn" data-more aria-label="More actions" aria-haspopup="menu">' + icon('list') + '</button>' +
        '<span class="cx-st-tgl"><button type="button" class="cx-iconbtn" data-right aria-label="Show inspector panel" aria-expanded="false">' + icon('gear') + '</button></span>' +
      '</header>' +
      '<aside class="cx-st-left" aria-label="Layers, generators and presets"><div class="cx-tabs" role="tablist"><button type="button" class="cx-tab" role="tab" data-lt="layers">Layers</button><button type="button" class="cx-tab" role="tab" data-lt="add">Add layer</button><button type="button" class="cx-tab" role="tab" data-lt="presets">Presets</button></div><div class="cx-st-lbody" data-lbody></div></aside>' +
      '<main class="cx-st-center" aria-label="Canvas">' +
        '<div class="cx-st-viewbar"><div class="cx-seg" role="group" aria-label="Preview size"><button type="button" data-dev="fit">Fit</button>' + DEVICES.map(function (d) { return '<button type="button" data-dev="' + d[0] + '" aria-label="' + d[1] + ' ' + d[2] + '×' + d[3] + '" data-tip="' + d[1] + ' · ' + d[2] + '×' + d[3] + '">' + icon(d[4]) + '</button>'; }).join('') + '<button type="button" data-dev="custom">Custom</button></div>' +
          '<div class="cx-seg" role="group" aria-label="Aspect ratio" data-asps>' + ASPECTS.map(function (a) { return '<button type="button" data-asp="' + a[0] + '">' + a[0] + '</button>'; }).join('') + '</div>' +
          '<span class="cx-st-custom" data-custom hidden><input class="cx-input" type="number" min="160" max="7680" data-cw aria-label="Custom width"> × <input class="cx-input" type="number" min="160" max="4320" data-ch aria-label="Custom height"></span>' +
          '<select class="cx-select cx-st-zoom" data-zoom aria-label="Zoom"><option value="fit">Zoom to fit</option><option value="0.5">50%</option><option value="0.75">75%</option><option value="1">100%</option></select>' +
          '<select class="cx-select" data-ov aria-label="Preview content">' + ST.OVERLAYS.filter(function (o) { return !/button|text|border/.test(o[0]); }).map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === 'hero' ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select><span class="grow"></span>' +
          '<button type="button" class="cx-iconbtn" data-play aria-label="Pause motion">' + icon('stop') + '</button><button type="button" class="cx-iconbtn" data-replay aria-label="Replay" data-tip="Replay">' + icon('refresh') + '</button>' +
          '<button type="button" class="cx-iconbtn" data-shot aria-label="Screenshot (PNG)" data-tip="Screenshot">' + icon('download') + '</button><button type="button" class="cx-iconbtn" data-full aria-label="Fullscreen preview" data-tip="Fullscreen (F)">' + icon('expand') + '</button></div>' +
        '<div class="cx-st-stagewrap bg" data-wrap><div class="cx-st-frame" data-frame><div class="cx-st-bghost" data-host></div><div class="cx-st-ovl" data-ovl></div></div><span class="cx-st-size" data-size></span></div>' +
        '<div class="cx-st-warn" role="status" data-warn hidden></div><div class="cx-st-contrast" role="status" data-contrast hidden></div>' +
        '<section class="cx-st-drawer" data-drawer><button type="button" class="cx-st-drawerh" data-dh aria-expanded="false">' + icon('code') + '<b>Code</b><span data-method></span><span class="grow"></span>' + icon('up', 'cx-st-chev') + '</button><div class="cx-st-drawerb" data-db hidden></div></section>' +
      '</main>' +
      '<aside class="cx-st-right" aria-label="Inspector" data-insp></aside></div>';

    var app = $('[data-app]', root), host = $('[data-host]', root), frame = $('[data-frame]', root), wrap = $('[data-wrap]', root), insp = $('[data-insp]', root), lbody = $('[data-lbody]', root), nameIn = $('[data-name]', root);

    /* ---------- state ---------- */
    function layerById(i) { return cfg.layers.filter(function (l) { return l.id === i; })[0] || null; }
    function set(next, opts) {
      opts = opts || {};
      cfg = B.normalize(next);
      if (!layerById(selId)) selId = cfg.layers.length ? cfg.layers[cfg.layers.length - 1].id : null;
      if (opts.push !== false) hist.push(cfg);
      preview(); if (opts.insp !== false) inspector(); if (leftTab === 'layers') layersTab(); syncBar(); code(); warn(); ST.saveDraft('background', cfg); checkContrast();
    }
    function live(mut) { mut(cfg); if (!raf) raf = requestAnimationFrame(function () { raf = 0; cfg = B.normalize(cfg); preview(); }); }
    function commit() { cfg = B.normalize(cfg); hist.push(cfg); preview(); syncBar(); code(); warn(); ST.saveDraft('background', cfg); checkContrast(); if (leftTab === 'layers') layersTab(); }
    function clone() { return JSON.parse(JSON.stringify(cfg)); }

    /* ---------- preview ---------- */
    function designSize() {
      if (view.device === 'custom') return [view.cw, view.ch];
      var d = DEVICES.filter(function (x) { return x[0] === view.device; })[0]; if (d) return [d[2], d[3]];
      var a = ASPECTS.filter(function (x) { return x[0] === view.aspect; })[0] || ASPECTS[0], W = Math.max(320, wrap.clientWidth - 24);
      return [Math.round(W), Math.round(W / a[1])];
    }
    function layout() {
      var s = designSize(), avW = Math.max(200, wrap.clientWidth - 24), avH = Math.max(200, (app.classList.contains('drawer-open') ? 0.42 : 0.62) * innerHeight);
      var z = view.zoom === 'fit' ? Math.min(1, avW / s[0], view.device === 'fit' ? 1 : avH / s[1]) : +view.zoom;
      frame.style.width = s[0] + 'px'; frame.style.height = s[1] + 'px'; frame.style.transform = z !== 1 ? 'scale(' + z + ')' : ''; frame.style.marginLeft = Math.max(0, Math.round((avW - s[0] * z) / 2)) + 'px';
      wrap.style.height = Math.round(s[1] * z + 24) + 'px';
      $('[data-size]', root).textContent = s[0] + ' × ' + s[1] + (z !== 1 ? ' · ' + Math.round(z * 100) + '%' : '');
      $$('[data-dev]', root).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-dev') === view.device)); });
      $$('[data-asp]', root).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-asp') === view.aspect)); });
      $('[data-asps]', root).hidden = view.device !== 'fit'; $('[data-custom]', root).hidden = view.device !== 'custom';
    }
    function preview() {
      if (mounted) mounted.destroy();
      mounted = B.mount(host, cfg, { root: 'cbgm' + id, still: !view.playing, motionOK: false });
      frame.classList.toggle('cx-st-paused', !view.playing);
      $('[data-play]', root).innerHTML = icon(view.playing ? 'stop' : 'play'); $('[data-play]', root).setAttribute('aria-label', (view.playing ? 'Pause' : 'Play') + ' motion');
      frame.setAttribute('aria-label', 'Preview: ' + B.describe(cfg));
    }
    ST.own(root, function () { if (mounted) mounted.destroy(); cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); });
    var onResize = U.debounce(layout, 120); window.addEventListener('resize', onResize);
    function overlay() { $('[data-ovl]', root).innerHTML = ST.overlayHTML(view.overlay, view.text); }
    function warn() { var w = B.check(cfg), box = $('[data-warn]', root); box.hidden = !w.length; box.innerHTML = w.map(function (x) { return icon('warn') + '<span>' + esc(x) + '</span>'; }).join('<br>'); }
    function rasterNow(w, h, o) { var c = clone(); c.w = designSize()[0]; c.h = designSize()[1]; return B.raster(c, w, h, o); }
    function checkContrast() {
      var box = $('[data-contrast]', root), ov = view.overlay;
      if (ov === 'none' || ov === 'cards' || ov === 'login') { box.hidden = true; return; }
      clearTimeout(contrastT);
      contrastT = setTimeout(function () {
        var s = designSize(), h = Math.round(240 * s[1] / s[0]);
        ST.contrast(function () { return rasterNow(240, h); }, view.text, ov === 'nav' ? [0, 0, 1, 0.12] : ov === 'portfolio' ? [0.1, 0.25, 0.9, 0.5] : [0.15, 0.3, 0.85, 0.7]).then(function (res) { box.hidden = false; box.innerHTML = '<b>Text contrast</b> ' + ST.contrastHTML(res, animated(cfg)); }).catch(function () { box.hidden = true; });
      }, 400);
    }

    /* ---------- layers panel ---------- */
    function layersTab() {
      var rows = cfg.layers.slice().reverse();
      lbody.innerHTML = '<div class="cx-row" style="justify-content:space-between"><span class="cx-label">' + cfg.layers.length + ' / ' + B.LIMITS.layers + ' layers</span><button type="button" class="btn xs" data-goadd>' + icon('plus') + 'Add layer</button></div>' +
        '<ol class="cx-st-layers" aria-label="Layers, top first">' + rows.map(function (l) { var g = B.BY[l.gen], i = cfg.layers.indexOf(l); return '<li class="cx-st-layer' + (l.id === selId ? ' on' : '') + (l.visible ? '' : ' off') + '" draggable="true" data-l="' + l.id + '">' +
          '<button type="button" class="cx-st-lmain" data-sel aria-pressed="' + (l.id === selId) + '"><i class="cx-st-lth" aria-hidden="true"></i><span><b>' + esc(l.name) + '</b><small>' + esc(g.name) + (l.opacity < 1 ? ' · ' + Math.round(l.opacity * 100) + '%' : '') + (l.blend !== 'normal' ? ' · ' + l.blend : '') + '</small></span></button>' +
          '<button type="button" class="cx-iconbtn" data-vis aria-pressed="' + l.visible + '" aria-label="' + (l.visible ? 'Hide' : 'Show') + ' ' + esc(l.name) + '">' + icon('eye') + '</button>' +
          '<button type="button" class="cx-iconbtn" data-lock aria-pressed="' + l.locked + '" aria-label="' + (l.locked ? 'Unlock' : 'Lock') + ' ' + esc(l.name) + '" data-tip="' + (l.locked ? 'Locked: randomize and edits skip it' : 'Lock') + '">' + (l.locked ? '🔒' : '🔓') + '</button>' +
          '<button type="button" class="cx-iconbtn" data-lmenu aria-label="Layer actions for ' + esc(l.name) + '" aria-haspopup="menu">' + icon('list') + '</button></li>'; }).join('') + '</ol>' +
        (cfg.layers.length ? '<p class="cx-hint">Drag to reorder, or select a layer and press Alt+↑/↓. Top of the list draws on top.</p>' : '<div class="cx-empty"><p>No layers yet. Add one, or pick a preset.</p></div>') +
        '<div class="cx-st-row2"><span class="cx-label">Base colour</span><span data-bgc></span></div>';
      $('[data-bgc]', lbody).appendChild(ST.swatch(cfg.bg, null, 'Base colour', function (v, a, final) { if (final) { var c = clone(); c.bg = v; set(c); } else live(function (c) { c.bg = v; }); }));
      $('[data-goadd]', lbody).onclick = function () { leftTab = 'add'; left(); };
      $$('.cx-st-layer', lbody).forEach(function (li) {
        var lid = li.getAttribute('data-l'), l = layerById(lid);
        var th = $('.cx-st-lth', li); try { var one = B.normalize({ bg: '#0E0F11', layers: [l] }); one.layers[0].opacity = 1; ST.bgThumb(th, one); } catch (e) {}
        $('[data-sel]', li).onclick = function () { selId = lid; inspector(); layersTab(); if (app.classList.contains('show-left') && innerWidth < 1100) { app.classList.remove('show-left'); app.classList.add('show-right'); } };
        $('[data-vis]', li).onclick = function () { var c = clone(); c.layers.forEach(function (x) { if (x.id === lid) x.visible = !x.visible; }); set(c); };
        $('[data-lock]', li).onclick = function () { var c = clone(); c.layers.forEach(function (x) { if (x.id === lid) x.locked = !x.locked; }); set(c); };
        $('[data-lmenu]', li).onclick = function () { layerMenu(this, lid); };
        li.ondragstart = function (e) { e.dataTransfer.setData('text/plain', lid); e.dataTransfer.effectAllowed = 'move'; li.classList.add('drag'); };
        li.ondragend = function () { li.classList.remove('drag'); };
        li.ondragover = function (e) { e.preventDefault(); li.classList.add('over'); };
        li.ondragleave = function () { li.classList.remove('over'); };
        li.ondrop = function (e) { e.preventDefault(); li.classList.remove('over'); var from = e.dataTransfer.getData('text/plain'); if (!from || from === lid) return; var c = clone(), a = c.layers.filter(function (x) { return x.id === from; })[0]; c.layers.splice(c.layers.indexOf(a), 1); var ti = c.layers.map(function (x) { return x.id; }).indexOf(lid); c.layers.splice(ti + 1, 0, a); set(c); };
      });
    }
    function moveLayer(lid, d) { var c = clone(), i = c.layers.map(function (x) { return x.id; }).indexOf(lid), j = i + d; if (i < 0 || j < 0 || j >= c.layers.length) return; var t = c.layers[i]; c.layers[i] = c.layers[j]; c.layers[j] = t; set(c); }
    function layerMenu(anchor, lid) {
      var l = layerById(lid), i = cfg.layers.indexOf(l);
      CX.menu(anchor, [
        { label: 'Edit', icon: 'edit', fn: function () { selId = lid; inspector(); layersTab(); } },
        { label: 'Rename', icon: 'edit', fn: function () { CX.prompt('Rename layer', 'Layer name', l.name, 'Rename').then(function (v) { if (v) { var c = clone(); c.layers[i].name = v; set(c); } }); } },
        { label: 'Duplicate', icon: 'dup', disabled: cfg.layers.length >= B.LIMITS.layers, fn: function () { var c = clone(), d = JSON.parse(JSON.stringify(l)); d.id = 'l' + Math.random().toString(36).slice(2, 8); d.name = l.name + ' copy'; c.layers.splice(i + 1, 0, d); var before = c.layers.length; c = B.normalize(c); if (c.layers.length < before) CX.notify('Limit reached: ' + B.LIMITS.canvas + ' canvas layers.', 'error'); selId = d.id; set(c); } },
        { label: 'Move up', icon: 'up', disabled: i >= cfg.layers.length - 1, fn: function () { moveLayer(lid, 1); } },
        { label: 'Move down', icon: 'down', disabled: i <= 0, fn: function () { moveLayer(lid, -1); } },
        { label: 'Randomize this layer', icon: 'spark', fn: function () { var c = clone(); c.layers[i].o = B.randomizeLayer(c.layers[i], C.newSeed(), locks()); set(c); } },
        { label: 'Reset to defaults', icon: 'reset', fn: function () { var c = clone(); c.layers[i].o = JSON.parse(JSON.stringify(B.BY[l.gen].def)); c.layers[i].opacity = 1; c.layers[i].blend = 'normal'; set(c); } },
        '-',
        { label: 'Delete', icon: 'trash', fn: function () { var c = clone(); c.layers.splice(i, 1); set(c); CX.notify('Layer deleted', null, { label: 'Undo', fn: undo }); } }
      ]);
    }

    /* ---------- add layer (generator gallery, lazy still thumbnails) ---------- */
    var af = { q: '', cat: '' };
    function addTab() {
      lbody.innerHTML = '<div class="cx-search">' + icon('search') + '<input class="cx-input" type="search" data-aq placeholder="Search ' + B.GENS.length + ' generators" aria-label="Search generators" value="' + esc(af.q) + '"></div>' +
        '<div class="cx-chips" role="group" aria-label="Category"><button type="button" class="cx-chip" data-cat="" aria-pressed="' + !af.cat + '">All</button>' + B.CATS.map(function (c) { return '<button type="button" class="cx-chip" data-cat="' + c[0] + '" aria-pressed="' + (af.cat === c[0]) + '">' + esc(c[1].split(' & ')[0]) + '</button>'; }).join('') + '</div><div class="cx-st-gengrid" data-agrid role="list"></div>';
      var q = $('[data-aq]', lbody);
      q.oninput = U.debounce(function () { af.q = q.value; agrid(); }, 100);
      $$('[data-cat]', lbody).forEach(function (b) { b.onclick = function () { af.cat = b.getAttribute('data-cat'); $$('[data-cat]', lbody).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); agrid(); }; });
      agrid();
    }
    function agrid() {
      var box = $('[data-agrid]', lbody), q = af.q.trim().toLowerCase(); box.innerHTML = '';
      B.GENS.filter(function (g) { return (!af.cat || g.cat === af.cat) && (!q || (g.name + ' ' + g.desc + ' ' + g.cat + ' ' + g.id).toLowerCase().indexOf(q) !== -1); }).forEach(function (g) {
        var b = el('button', { type: 'button', class: 'cx-st-gen', role: 'listitem', 'aria-label': 'Add ' + g.name + ' layer. ' + g.desc }, '<i class="cx-st-gth" aria-hidden="true"></i><span><b>' + esc(g.name) + '</b><small>' + esc(g.desc) + '</small><em>' + (g.method === 'canvas' ? '<span class="cx-badge warn">Canvas</span>' : g.method === 'svg' ? '<span class="cx-badge info">SVG</span>' : '<span class="cx-badge pri">CSS</span>') + (g.anim ? '<span class="cx-badge">Animated</span>' : '') + (g.inter ? '<span class="cx-badge vio">Interactive</span>' : '') + '</em></span>');
        b.onclick = function () { addLayer(g.id); };
        if (g.id === 'image') { $('i', b).innerHTML = icon('upload'); } else ST.bgThumb($('i', b), B.single(g.id));
        box.appendChild(b);
      });
      if (!box.firstChild) box.innerHTML = '<p class="cx-muted">No generators match.</p>';
    }
    function addLayer(gid, o) {
      if (cfg.layers.length >= B.LIMITS.layers) { CX.notify('Up to ' + B.LIMITS.layers + ' layers. Delete or merge one first.', 'error'); return; }
      var L = B.layer(gid, o || B.BY[gid].def);
      if (isCanvas(L) && cfg.layers.filter(isCanvas).length >= B.LIMITS.canvas) { CX.notify('Up to ' + B.LIMITS.canvas + ' canvas layers, to keep pages fast.', 'error'); return; }
      var c = clone(), at = selId ? c.layers.map(function (x) { return x.id; }).indexOf(selId) + 1 : c.layers.length; c.layers.splice(at, 0, L);
      selId = L.id; set(c); leftTab = 'layers'; left(); ST.react('coding');
      if (gid === 'image') pickImage(L.id);
      if (app.classList.contains('show-left') && innerWidth < 1100) { app.classList.remove('show-left'); app.classList.add('show-right'); }
    }
    function pickImage(lid) {
      ST.pickFile('image/png,image/jpeg,image/webp,image/gif', function (f) {
        if (!/^image\/(png|jpeg|webp|gif)$/.test(f.type)) { CX.notify('Use a PNG, JPEG, WebP or GIF image.', 'error'); return; }
        if (f.size > B.LIMITS.imageBytes) { CX.notify('Images can be up to 1.5 MB (they are stored in your browser). Compress it first.', 'error'); return; }
        var fr = new FileReader(); fr.onload = function () { var c = clone(); c.layers.forEach(function (x) { if (x.id === lid) x.o.src = String(fr.result); }); set(c); }; fr.readAsDataURL(f);
      });
    }

    /* ---------- presets ---------- */
    var pf = { q: '', col: '', chip: 'all' };
    function presetsTab() {
      lbody.innerHTML = '<div class="cx-search">' + icon('search') + '<input class="cx-input" type="search" data-pq placeholder="Search ' + PRESETS.length + ' presets" aria-label="Search presets" value="' + esc(pf.q) + '"></div>' +
        '<select class="cx-select" data-pc aria-label="Collection"><option value="">All ' + COLS.length + ' collections</option>' + COLS.map(function (c) { return '<option' + (c === pf.col ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') + '</select>' +
        '<div class="cx-chips" role="group" aria-label="Filter">' + [['all', 'All'], ['featured', 'Featured'], ['fav', 'Favourites'], ['recent', 'Recent'], ['moving', 'Animated']].map(function (c) { return '<button type="button" class="cx-chip" data-pchip="' + c[0] + '" aria-pressed="' + (pf.chip === c[0]) + '">' + c[1] + '</button>'; }).join('') + '</div>' +
        '<div class="cx-row"><button type="button" class="btn xs" data-prand>' + icon('refresh') + 'Random preset</button><button type="button" class="btn xs" data-surprise>' + icon('spark') + 'Surprise me</button></div>' +
        (cfg.preset && BYID[cfg.preset] ? '<div class="cx-st-related"><span class="cx-label">Related to ' + esc(BYID[cfg.preset].n) + '</span><div class="cx-st-grid bg sm" data-rel></div></div>' : '') +
        '<div class="cx-st-grid bg" data-pgrid role="list"></div>';
      var q = $('[data-pq]', lbody);
      q.oninput = U.debounce(function () { pf.q = q.value; pgrid(); }, 100);
      $('[data-pc]', lbody).onchange = function () { pf.col = this.value; pgrid(); };
      $$('[data-pchip]', lbody).forEach(function (b) { b.onclick = function () { pf.chip = b.getAttribute('data-pchip'); $$('[data-pchip]', lbody).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); pgrid(); }; });
      $('[data-prand]', lbody).onclick = function () { usePreset(PRESETS[Math.floor(Math.random() * PRESETS.length)]); };
      $('[data-surprise]', lbody).onclick = surprise;
      var rel = $('[data-rel]', lbody); if (rel) { var cur = BYID[cfg.preset]; PRESETS.filter(function (p) { return p.col === cur.col && p.id !== cur.id; }).slice(0, 4).forEach(function (p) { rel.appendChild(presetCard(p)); }); }
      pgrid();
    }
    function presetCard(p) {
      var fav = ST.isFav('background', p.id), c = B.presetToConfig(p);
      var b = el('div', { class: 'cx-st-pre', role: 'listitem' }, '<button type="button" class="cx-st-preb" aria-label="Use ' + esc(p.n) + ' (' + esc(p.col) + ')"><i></i><span>' + esc(p.n) + '</span>' + (animated(c) ? '<em aria-hidden="true">' + icon('play') + '</em>' : '') + '</button><button type="button" class="cx-st-fav" aria-pressed="' + fav + '" aria-label="' + (fav ? 'Remove from' : 'Add to') + ' favourites">' + icon('star') + '</button>');
      ST.bgThumb($('i', b), c);
      $('.cx-st-preb', b).onclick = function () { usePreset(p); };
      $('.cx-st-fav', b).onclick = function () { var on = ST.toggleFav('background', p.id); this.setAttribute('aria-pressed', String(on)); if (pf.chip === 'fav') pgrid(); };
      return b;
    }
    function pgrid() {
      var box = $('[data-pgrid]', lbody); if (!box) return;
      var q = pf.q.trim().toLowerCase(), d = ST.data();
      var list = PRESETS.filter(function (p) {
        if (pf.col && p.col !== pf.col) return false;
        if (q && (p.n + ' ' + p.col + ' ' + p.l.map(function (x) { return x[0]; }).join(' ')).toLowerCase().indexOf(q) === -1) return false;
        if (pf.chip === 'featured') return FEATURED.indexOf(p.id) !== -1;
        if (pf.chip === 'fav') return d.favs.background.indexOf(p.id) !== -1;
        if (pf.chip === 'recent') return d.recents.background.indexOf(p.id) !== -1;
        if (pf.chip === 'moving') return animated(B.presetToConfig(p));
        return true;
      });
      if (pf.chip === 'recent') list.sort(function (a, b) { return d.recents.background.indexOf(a.id) - d.recents.background.indexOf(b.id); });
      box.innerHTML = '';
      list.forEach(function (p) { box.appendChild(presetCard(p)); });
      if (!list.length) box.innerHTML = '<p class="cx-muted">' + (pf.chip === 'fav' ? 'No favourites yet. Tap the star on any preset.' : pf.chip === 'recent' ? 'Presets you open will show up here.' : 'No presets match.') + '</p>';
    }
    function usePreset(p) { var c = B.presetToConfig(p); selId = null; designId = null; set(c); ST.addRecent('background', p.id); if (leftTab === 'presets') presetsTab(); ST.react('celebrate'); }
    function surprise() { var brand = ST.brandColors(); set(B.randomStack(C.newSeed(), { brand: ST.pref('bBrand') && brand[1] ? brand[1][1] : null })); selId = null; designId = null; ST.react('celebrate'); if (leftTab === 'layers') layersTab(); }

    function left() {
      $$('[data-lt]', root).forEach(function (t) { t.setAttribute('aria-selected', String(t.getAttribute('data-lt') === leftTab)); });
      if (leftTab === 'layers') layersTab(); else if (leftTab === 'add') addTab(); else presetsTab();
    }
    $$('[data-lt]', root).forEach(function (t) { t.onclick = function () { leftTab = t.getAttribute('data-lt'); left(); }; });

    /* ---------- inspector: only the controls the selected generator declares ---------- */
    function inspector() {
      var l = layerById(selId), h = '';
      if (l) {
        var g = B.BY[l.gen], meth = l.gen === 'gradient' ? (isCanvas(l) ? 'canvas' : l.o.gradient.anim.kind === 'cursor' || l.o.gradient.anim.kind === 'scroll' ? 'css+js' : 'css') : g.method === 'canvas' ? 'canvas' : g.inter ? 'css+js' : 'css';
        h += '<div class="cx-st-insph"><b>' + esc(l.name) + '</b><span class="cx-badge ' + METHOD[meth][1] + '">' + METHOD[meth][0] + '</span>' + (l.locked ? '<span class="cx-badge">🔒 Locked</span>' : '') + '<p class="cx-hint">' + esc(g.name) + ': ' + esc(g.desc) + '</p></div>';
        h += sec('Layer', rng('opacity', 'Opacity', 0, 100, 1, Math.round(l.opacity * 100), '%') + '<label class="cx-field cx-st-f"><span class="cx-label">Blend mode</span><select class="cx-select" data-blend>' + B.BLENDS.map(function (b) { return '<option' + (b === l.blend ? ' selected' : '') + '>' + b + '</option>'; }).join('') + '</select></label><div class="cx-row"><button type="button" class="btn xs" data-lrand>' + icon('spark') + 'Randomize layer</button><button type="button" class="btn xs" data-lreset>' + icon('reset') + 'Reset</button></div>');
        if (l.gen === 'gradient') h += sec('Gradient', '<div class="cx-st-gprev" style="' + esc(ST.gradThumbCSS(l.o.gradient)) + '"></div><div class="cx-row"><button type="button" class="btn sm pri" data-gedit>' + icon('palette') + 'Edit in Gradient Maker</button><button type="button" class="btn sm" data-grand>' + icon('spark') + 'New colours</button></div>');
        if (l.gen === 'image') h += sec('Image', (l.o.src ? '<img class="cx-st-imgth" alt="Layer image" src="' + esc(l.o.src) + '">' : '<p class="cx-hint">No image yet.</p>') + '<button type="button" class="btn sm" data-img>' + icon('upload') + (l.o.src ? 'Replace image' : 'Choose image') + '</button><p class="cx-hint">PNG, JPEG, WebP or GIF up to 1.5 MB. Stays in your browser.</p>');
        B.GROUPS.forEach(function (grp) {
          var keys = g.ctrls.filter(function (k) { var c = B.CTRL[k]; return c && c.g === grp && (!c.when || l.o[c.when]); });
          if (keys.length) h += sec(grp, keys.map(function (k) { return ctrl(k, B.CTRL[k], l.o[k]); }).join(''));
        });
      } else h += '<div class="cx-st-insph"><b>Background</b><p class="cx-hint">Select a layer to edit it.</p></div>';
      h += sec('Whole background', '<div class="cx-st-row2"><span class="cx-label">Base colour</span><span data-bgc2></span></div>' + rng('fx.intensity', 'Layer intensity', 0, 100, 1, cfg.fx.intensity, '%') + rng('fx.vignette', 'Vignette', 0, 100, 1, cfg.fx.vignette, '%') + rng('fx.brightness', 'Brightness', 40, 160, 1, cfg.fx.brightness, '%') + rng('fx.contrast', 'Contrast', 40, 160, 1, cfg.fx.contrast, '%') + rng('fx.saturate', 'Saturation', 0, 200, 1, cfg.fx.saturate, '%'), !l);
      h += sec('Preview text', '<div class="cx-st-row2"><span class="cx-label">Text colour</span><span data-textc></span></div><p class="cx-hint">Used by the content preview and the contrast check.</p>', false);
      insp.innerHTML = h; wireInsp();
    }
    function sec(t, b, open) { return '<details class="cx-st-sec"' + (open === false ? '' : ' open') + '><summary>' + t + '</summary><div class="cx-st-secb">' + b + '</div></details>'; }
    function rng(k, label, min, max, step, val, unit) { return '<div class="cx-ctrl"><label for="bi-' + k.replace('.', '-') + id + '">' + esc(label) + '</label><output>' + val + (unit || '') + '</output><input class="cx-range" type="range" id="bi-' + k.replace('.', '-') + id + '" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '" data-u="' + esc(unit || '') + '"></div>'; }
    function ctrl(k, c, v) {
      if (c.t === 'range') return rng('o.' + k, c.l, Math.min(c.min, v), Math.max(c.max, v), c.step, v, c.u);
      if (c.t === 'color') return '<div class="cx-st-row2"><span class="cx-label">' + esc(c.l) + '</span><span data-color="' + k + '"></span></div>';
      if (c.t === 'select') return '<label class="cx-field cx-st-f"><span class="cx-label">' + esc(c.l) + '</span><select class="cx-select" data-sel-k="' + k + '">' + c.opts.map(function (o) { o = Array.isArray(o) ? o : [o, o]; return '<option value="' + esc(o[0]) + '"' + (o[0] === v ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></label>';
      if (c.t === 'toggle') return '<label class="cx-check"><input type="checkbox" data-tog="' + k + '"' + (v ? ' checked' : '') + '> ' + esc(c.l) + '</label>';
      if (c.t === 'seed') return '<div class="cx-st-row2"><span class="cx-label">' + esc(c.l) + '</span><span class="cx-row"><input class="cx-input cx-st-seed" data-seed="' + k + '" value="' + esc(v) + '" maxlength="24" aria-label="' + esc(c.l) + '"><button type="button" class="cx-iconbtn" data-reseed="' + k + '" aria-label="New random seed">' + icon('refresh') + '</button></span></div>';
      return '';
    }
    function wireInsp() {
      var l = layerById(selId), i = l ? cfg.layers.indexOf(l) : -1;
      function guard() { if (l && l.locked) { CX.notify('This layer is locked. Unlock it in the Layers panel to edit.'); return true; } return false; }
      $$('input[type=range][data-k]', insp).forEach(function (inp) {
        var k = inp.getAttribute('data-k'), out = inp.previousElementSibling;
        inp.oninput = function () {
          if (k.indexOf('fx.') !== 0 && guard()) { inp.value = k === 'opacity' ? Math.round(l.opacity * 100) : l.o[k.slice(2)]; return; }
          out.textContent = inp.value + inp.getAttribute('data-u'); var v = +inp.value;
          live(function (c) { if (k === 'opacity') c.layers[i].opacity = v / 100; else if (k.indexOf('fx.') === 0) c.fx[k.slice(3)] = v; else c.layers[i].o[k.slice(2)] = v; });
        };
        inp.onchange = commit;
      });
      $$('[data-color]', insp).forEach(function (s) { var k = s.getAttribute('data-color'), p = C.parse(l.o[k]) || { a: 1 }; s.appendChild(ST.swatch(l.o[k], p.a < 1 || /rgba/.test(l.o[k]) ? p.a : null, B.CTRL[k].l, function (v, a, final) { if (guard()) return; var val = C.css(v, a == null ? 1 : a); if (final) { var c = clone(); c.layers[i].o[k] = val; set(c); } else live(function (c) { c.layers[i].o[k] = val; }); })); });
      $$('[data-sel-k]', insp).forEach(function (s) { s.onchange = function () { if (guard()) return; var c = clone(); c.layers[i].o[s.getAttribute('data-sel-k')] = s.value; set(c); }; });
      $$('[data-tog]', insp).forEach(function (t) { t.onchange = function () { if (guard()) { t.checked = !t.checked; return; } var c = clone(); c.layers[i].o[t.getAttribute('data-tog')] = t.checked; set(c); }; });
      $$('[data-seed]', insp).forEach(function (t) { t.onchange = function () { if (guard()) return; var c = clone(); c.layers[i].o[t.getAttribute('data-seed')] = t.value; set(c); }; });
      $$('[data-reseed]', insp).forEach(function (b) { b.onclick = function () { if (guard()) return; var c = clone(); c.layers[i].o[b.getAttribute('data-reseed')] = C.newSeed(); set(c); }; });
      var bl = $('[data-blend]', insp); if (bl) bl.onchange = function () { var c = clone(); c.layers[i].blend = bl.value; set(c); };
      var lr = $('[data-lrand]', insp); if (lr) lr.onclick = function () { if (guard()) return; var c = clone(); c.layers[i].o = B.randomizeLayer(c.layers[i], C.newSeed(), locks()); set(c); ST.react('thinking'); };
      var rs = $('[data-lreset]', insp); if (rs) rs.onclick = function () { if (guard()) return; var c = clone(); c.layers[i].o = JSON.parse(JSON.stringify(B.BY[l.gen].def)); set(c); };
      var ge = $('[data-gedit]', insp); if (ge) ge.onclick = function () { ST.open('gradient', l.o.gradient, { returnTo: { bg: cfg, layerId: l.id, designId: designId } }); };
      var gr = $('[data-grand]', insp); if (gr) gr.onclick = function () { if (guard()) return; var c = clone(); c.layers[i].o.gradient = G.generate('random', { prev: l.o.gradient, type: l.o.gradient.type }); set(c); };
      var im = $('[data-img]', insp); if (im) im.onclick = function () { pickImage(l.id); };
      var bc = $('[data-bgc2]', insp); if (bc) bc.appendChild(ST.swatch(cfg.bg, null, 'Base colour', function (v, a, final) { if (final) { var c = clone(); c.bg = v; set(c); } else live(function (c) { c.bg = v; }); }));
      var tc = $('[data-textc]', insp); if (tc) tc.appendChild(ST.swatch(view.text, null, 'Preview text colour', function (v, a, final) { view.text = v; overlay(); if (final) checkContrast(); }));
    }

    /* ---------- code ---------- */
    var viewer = null;
    function files() {
      var e = B.exports(cfg, { mount: 'page' }), s = B.exports(cfg, { mount: 'section' });
      return [{ path: 'background.css', content: e.css }, { path: 'background.html', content: e.html }, e.js ? { path: 'background.js', content: e.js } : null, { path: 'page.html', content: e.page },
        { path: 'section.css', content: '/* Use inside a section instead of the whole page: give the section position: relative. */\n' + s.css }, { path: 'Background.jsx', content: e.react },
        { path: 'tailwind.txt', content: e.tailwind || '/* Tailwind: only single, still CSS layers can be written as Tailwind classes. This background has ' + cfg.layers.length + ' layers' + (e.js ? ' and needs JavaScript' : '') + ', so use the CSS file. */' },
        { path: 'variables.css', content: e.vars }, { path: 'background.json', content: ST.wrapConfig('background', cfg) }].filter(Boolean);
    }
    function code() {
      var m = B.build(cfg).method; $('[data-method]', root).innerHTML = '<span class="cx-badge ' + METHOD[m][1] + '">' + METHOD[m][0] + '</span>';
      if (!$('[data-db]', root).hidden) { var f = files(); if (viewer) viewer.setFiles(f); else { viewer = CX.codeViewer(f); $('[data-db]', root).appendChild(viewer); } }
    }
    $('[data-dh]', root).onclick = function () { var b = $('[data-db]', root), open = b.hidden; b.hidden = !open; this.setAttribute('aria-expanded', String(open)); app.classList.toggle('drawer-open', open); ST.pref('bDrawer', open); code(); layout(); };

    /* ---------- toolbar ---------- */
    function locks() { return ST.pref('bLocks') || {}; }
    function syncBar() { if (document.activeElement !== nameIn) nameIn.value = cfg.name; $('[data-undo]', root).disabled = !hist.canUndo(); $('[data-redo]', root).disabled = !hist.canRedo(); }
    nameIn.onchange = function () { var c = clone(); c.name = nameIn.value.trim() || 'Untitled background'; set(c); };
    function undo() { var c = hist.undo(); if (c) set(c, { push: false }); }
    function redo() { var c = hist.redo(); if (c) set(c, { push: false }); }
    function randomize() {
      if (!cfg.layers.length) { surprise(); return; }
      var c = clone(), seed = C.newSeed(), lk = locks(), changed = 0;
      c.layers.forEach(function (l, i) { if (l.locked) return; l.o = B.randomizeLayer(l, seed + ':' + i, lk); changed++; });
      if (!changed) { CX.notify('Every layer is locked. Unlock a layer to randomize it.'); return; }
      c.seed = seed; set(c); designId = null; ST.react('thinking');
    }
    function save() { var d = ST.saveDesign('background', cfg, cfg.name, designId); if (d) { designId = d.id; CX.notify('Saved to My designs', null, { label: 'Open vault', fn: function () { location.hash = '#create/saved?kind=background'; } }); ST.react('celebrate'); } }
    function exportAll() {
      var f = files(), m = B.build(cfg).method, s = designSize();
      ST.exportDialog({ title: 'Export “' + cfg.name + '”', name: cfg.name, files: f,
        note: '<span class="cx-badge ' + METHOD[m][1] + '">' + METHOD[m][0] + '</span> ' + (m === 'canvas' ? 'Canvas layers need background.js. It pauses when the tab is hidden or the background is off-screen and draws one still frame for reduced-motion visitors.' : m === 'css+js' ? 'CSS draws it; a tiny script feeds pointer or scroll position.' : 'No JavaScript needed.') + ' The page version is fixed behind your content; section.css fits inside one section.',
        raster: function (w, h, o) { return rasterNow(w, h, o); }, imageOpts: { size: null },
        extra: [
          { label: 'Download all files (.zip)', hint: 'CSS, HTML, JS, React, config', icon: 'download', fn: function () { CX.downloadZip(G.slug(cfg.name) + '-background.zip', f); } },
          { label: 'Download standalone page', hint: 'A complete HTML file', icon: 'download', fn: function () { CX.download(G.slug(cfg.name) + '.html', B.exports(cfg).page, 'text/html'); } },
          { label: 'Open in Playground', hint: 'Edit the code live', icon: 'code', fn: openPlayground },
          { label: 'Extract the gradient', hint: 'Opens Gradient Maker with its gradient layer', icon: 'palette', fn: extractGradient },
          { label: 'Download config (.json)', hint: 'Re-import later or share', icon: 'save', fn: function () { CX.download(G.slug(cfg.name) + '.codely-background.json', ST.wrapConfig('background', cfg), 'application/json'); } },
          { label: 'Factory draft (.json)', hint: 'For maintainers. Not counted as a component', icon: 'bolt', fn: factory }
        ] });
      void s;
    }
    function openPlayground() { var e = B.exports(cfg, { mount: 'section' }); CX.openInPlayground({ name: cfg.name, code: { html: '<section class="cbg-demo">\n' + e.html + '\n  <div class="cbg-content"><h1>' + esc(cfg.name) + '</h1><p>Your content here</p></div>\n</section>', css: 'body { margin: 0; font-family: system-ui, sans-serif; }\n.cbg-demo { position: relative; min-height: 100vh; display: grid; place-items: center; color: #F5F5F0; overflow: hidden; }\n.cbg-content { position: relative; text-align: center; }\n' + e.css, js: e.js }, layout: 'full' }); }
    function extractGradient() { var g = B.toGradient(cfg); if (g) ST.open('gradient', g); else CX.notify('This background has no gradient-like layer. Add a Gradient, Mesh, Aurora or Blobs layer first.'); }
    function factory() { var e = B.exports(cfg, { mount: 'section' }); CX.download('studio-' + G.slug(cfg.name) + '.draft.json', JSON.stringify(ST.factoryDraft('background', cfg, { html: e.html, css: e.css, js: e.js, cls: 'cbg' }), null, 2), 'application/json'); CX.notify('Factory draft downloaded. Put it in factory/drafts and run the factory validator.'); }
    function screenshot() { var s = designSize(); ST.react('coding'); rasterNow(s[0], s[1]).then(function (cv) { return ST.canvasBlob(cv, 'image/png'); }).then(function (b) { CX.download(G.slug(cfg.name) + '-' + s[0] + 'x' + s[1] + '.png', b); }).catch(function (e) { CX.notify(e.message || 'Screenshot failed', 'error'); }); }
    $('[data-undo]', root).onclick = undo; $('[data-redo]', root).onclick = redo;
    $('[data-reset]', root).onclick = function () { CX.confirm('Start over?', 'This clears every layer. You can undo it.', 'Start over').then(function (ok) { if (ok) { designId = null; set(B.normalize({ name: 'Untitled background', bg: '#151719', layers: [] })); leftTab = 'add'; left(); } }); };
    $('[data-rand]', root).onclick = randomize;
    $('[data-randm]', root).onclick = function () {
      var lk = locks();
      CX.menu(this, [{ header: 'Randomize keeps' }].concat(LOCKS.map(function (x) { return { label: (lk[x[0]] ? '✓ ' : '   ') + x[1], fn: function () { lk[x[0]] = !lk[x[0]]; ST.pref('bLocks', lk); CX.notify((lk[x[0]] ? 'Randomize keeps ' : 'Randomize changes ') + x[1].toLowerCase()); } }; })).concat(['-',
        { label: 'Surprise me (new stack)', icon: 'spark', fn: surprise },
        { label: 'Surprise me with my brand colours', icon: 'palette', fn: function () { ST.pref('bBrand', true); surprise(); ST.pref('bBrand', false); } },
        { label: 'Lock or unlock layers in the Layers panel', disabled: true }]));
    };
    $('[data-save]', root).onclick = save; $('[data-export]', root).onclick = exportAll;
    $('[data-more]', root).onclick = function () {
      CX.menu(this, [
        { label: 'Copy CSS', icon: 'copy', fn: function () { CX.copy(B.exports(cfg).css, 'CSS'); } },
        { label: 'Copy HTML', icon: 'copy', fn: function () { CX.copy(B.exports(cfg).html, 'HTML'); } },
        { label: 'Copy config JSON', icon: 'copy', fn: function () { CX.copy(ST.wrapConfig('background', cfg), 'Config'); } },
        { label: 'Import config…', icon: 'upload', fn: function () { ST.importDialog('background', function (c) { designId = null; selId = null; set(c); }); } },
        '-',
        { label: 'Extract the gradient', icon: 'palette', fn: extractGradient },
        { label: 'Open in Playground', icon: 'code', fn: openPlayground },
        { label: 'Screenshot (PNG)', icon: 'download', fn: screenshot },
        { label: 'Ask Codely AI about this', icon: 'spark', fn: function () { ST.askAI('I built this background in Codely Studio: ' + B.describe(cfg) + '. Suggest how to make it work better behind a landing page hero, including text contrast.'); } },
        '-',
        { label: 'My designs', icon: 'folder', fn: function () { location.hash = '#create/saved?kind=background'; } },
        { label: 'Keyboard shortcuts', icon: 'list', fn: shortcuts }
      ]);
    };
    function shortcuts() { CX.dialog({ title: 'Keyboard shortcuts', body: '<table class="cx-st-keys"><tr><td><kbd>Ctrl</kbd>+<kbd>Z</kbd></td><td>Undo</td></tr><tr><td><kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> or <kbd>Ctrl</kbd>+<kbd>Y</kbd></td><td>Redo</td></tr><tr><td><kbd>Ctrl</kbd>+<kbd>S</kbd></td><td>Save</td></tr><tr><td><kbd>R</kbd></td><td>Randomize unlocked layers</td></tr><tr><td><kbd>Shift</kbd>+<kbd>R</kbd></td><td>Surprise me (new stack)</td></tr><tr><td><kbd>E</kbd></td><td>Export</td></tr><tr><td><kbd>F</kbd></td><td>Fullscreen preview</td></tr><tr><td><kbd>P</kbd></td><td>Play / pause motion</td></tr><tr><td><kbd>H</kbd></td><td>Hide / show selected layer</td></tr><tr><td><kbd>Alt</kbd>+<kbd>↑</kbd> / <kbd>↓</kbd></td><td>Move selected layer up / down</td></tr><tr><td><kbd>Delete</kbd></td><td>Delete selected layer</td></tr></table>', actions: [{ label: 'Close', kind: 'pri' }] }); }
    function togglePlay() { view.playing = !view.playing; preview(); }
    function fullscreen() { if (document.fullscreenElement) { document.exitFullscreen(); return; } if (wrap.requestFullscreen) wrap.requestFullscreen().then(function () { setTimeout(layout, 60); }).catch(function () { CX.notify('Fullscreen is not available here.'); }); }
    document.addEventListener('fullscreenchange', function fsc() { if (!document.body.contains(root)) { document.removeEventListener('fullscreenchange', fsc); return; } setTimeout(layout, 60); });
    $('[data-play]', root).onclick = togglePlay;
    $('[data-replay]', root).onclick = function () { view.playing = true; preview(); };
    $('[data-shot]', root).onclick = screenshot;
    $('[data-full]', root).onclick = fullscreen;
    ST.keys(root, { 'mod+z': undo, 'mod+shift+z': redo, 'mod+y': redo, 'mod+s': save, r: randomize, 'shift+r': surprise, e: exportAll, f: fullscreen, p: togglePlay, '?': shortcuts, 'shift+?': shortcuts,
      h: function () { var l = layerById(selId); if (!l) return; var c = clone(); c.layers.forEach(function (x) { if (x.id === selId) x.visible = !x.visible; }); set(c); },
      'alt+arrowup': function () { if (selId) moveLayer(selId, 1); }, 'alt+arrowdown': function () { if (selId) moveLayer(selId, -1); },
      'delete': function () { var l = layerById(selId); if (!l) return; var c = clone(); c.layers = c.layers.filter(function (x) { return x.id !== selId; }); set(c); CX.notify('Layer deleted', null, { label: 'Undo', fn: undo }); } });
    $$('[data-dev]', root).forEach(function (b) { b.onclick = function () { view.device = b.getAttribute('data-dev'); ST.pref('bDevice', view.device); if (view.device === 'custom') { var s = designSize(); $('[data-cw]', root).value = view.cw; $('[data-ch]', root).value = view.ch; void s; } layout(); preview(); checkContrast(); }; });
    $$('[data-asp]', root).forEach(function (b) { b.onclick = function () { view.aspect = b.getAttribute('data-asp'); ST.pref('bAspect', view.aspect); layout(); preview(); }; });
    $('[data-cw]', root).onchange = $('[data-ch]', root).onchange = function () { view.cw = Math.max(160, Math.min(3840, +$('[data-cw]', root).value || 1200)); view.ch = Math.max(160, Math.min(2160, +$('[data-ch]', root).value || 800)); layout(); preview(); };
    $('[data-zoom]', root).onchange = function () { view.zoom = this.value; layout(); };
    $('[data-ov]', root).onchange = function () { view.overlay = this.value; overlay(); checkContrast(); if (view.overlay !== 'none') ST.react('explain'); };
    function panelToggle(btnSel, cls) { var b = $(btnSel, root); b.onclick = function () { var on = !app.classList.contains(cls); app.classList.remove('show-left', 'show-right'); if (on) app.classList.add(cls); $$('[data-left],[data-right]', root).forEach(function (x) { x.setAttribute('aria-expanded', 'false'); }); b.setAttribute('aria-expanded', String(on)); }; }
    panelToggle('[data-left]', 'show-left'); panelToggle('[data-right]', 'show-right');

    /* ---------- go ---------- */
    if (ST.pref('bDrawer')) { $('[data-db]', root).hidden = false; $('[data-dh]', root).setAttribute('aria-expanded', 'true'); app.classList.add('drawer-open'); }
    if (r.q.preset && BYID[r.q.preset]) cfg = B.presetToConfig(BYID[r.q.preset]);
    hist.reset(cfg);
    left(); overlay();
    setTimeout(function () { layout(); set(cfg, { push: false }); }, 0);
    if (hand) CX.notify('Opened “' + cfg.name + '”');
  };
})();
