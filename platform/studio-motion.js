/* Codely Motion Studio — visual motion design tool.
   Route: #create/motion. Depends on CodelyMotion (core/motion.js) and CX.studio (studio-tools.js). */
(function () {
  'use strict';
  var M = typeof CodelyMotion !== 'undefined' ? CodelyMotion : null;
  if (!M) return;
  var V = CX.views, ST = CX.studio, U = CX.util, esc = U.esc, $ = U.$, el = U.el, icon = CX.icon;

  V['create/motion'] = function (root, r) {
    CX.setMeta('Motion Studio', 'Design motion with ' + M.PRESETS.length + ' presets, a visual timeline and live preview. Export CSS, JavaScript or standalone HTML. Reduced motion built in.');
    var cfg = (ST.handoff && ST.handoff.kind === 'motion') ? ST.handoff.cfg : (ST.draft('motion') || M.presetToConfig(M.PRESETS[0]));
    ST.handoff = null;
    var reducedMQ = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    var spec, ctrl, playing = false, viewReduced = !!(reducedMQ && reducedMQ.matches), rate = 1;

    /* ---- layout ---- */
    root.innerHTML = '<div class="cx-st-app cx-st-motion">' +
      '<div class="cx-st-bar"><a href="#create/studio" class="cx-iconbtn" aria-label="Back to Studio">' + icon('arrow-left') + '</a>' +
      '<span class="cx-st-tgl"><button type="button" class="cx-iconbtn" data-left aria-label="Show presets panel" aria-expanded="false">' + icon('grid') + '</button></span>' +
      '<span class="cx-st-name" data-name></span><div class="cx-row">' +
      '<button type="button" class="btn sm" data-save>' + icon('check') + 'Save</button>' +
      '<button type="button" class="btn sm ghost" data-export>' + icon('download') + 'Export</button>' +
      '<button type="button" class="cx-iconbtn" data-audit aria-label="Accessibility audit">' + icon('a11y') + '</button>' +
      '<span class="cx-st-tgl"><button type="button" class="cx-iconbtn" data-right aria-label="Show inspector panel" aria-expanded="false">' + icon('gear') + '</button></span>' +
      '</div></div>' +
      '<div class="cx-st-left">' +
        '<div class="cx-st-presets" data-presets></div>' +
      '</div>' +
      '<div class="cx-st-center">' +
        '<div class="cx-st-stagewrap"><div class="cx-st-canvas" data-stage></div></div>' +
        '<div class="cx-st-timeline" data-timeline></div>' +
        '<div class="cx-st-playbar" data-playbar></div>' +
      '</div>' +
      '<div class="cx-st-right">' +
        '<div class="cx-st-inspector" data-insp></div>' +
      '</div>' +
    '</div>';

    var stageEl = $('[data-stage]', root), timelineEl = $('[data-timeline]', root), inspEl = $('[data-insp]', root), presetsEl = $('[data-presets]', root);

    /* ---- presets panel ---- */
    function drawPresets() {
      var cats = {}, order = [];
      M.CATS.forEach(function (c) { cats[c[0]] = { n: c[1], items: [] }; order.push(c[0]); });
      M.PRESETS.forEach(function (p) { if (cats[p.cat]) cats[p.cat].items.push(p); });
      var h = '<div class="cx-st-phead"><span class="cx-eyebrow">Presets</span></div>';
      order.forEach(function (k) {
        var c = cats[k]; if (!c.items.length) return;
        h += '<details' + (k === cfg.preset ? ' open' : (k === 'entrance' ? ' open' : '')) + '><summary>' + esc(c.n) + ' <small>' + c.items.length + '</small></summary><div class="cx-st-pgrid">';
        c.items.forEach(function (p) {
          var active = cfg.preset === p.id ? ' active' : '';
          h += '<button type="button" class="cx-st-preset' + active + '" data-pid="' + p.id + '" title="' + esc(p.desc) + '"><b>' + esc(p.n) + '</b><small>' + esc(M.TRIGGER_LBL[p.trigger] || p.trigger) + '</small></button>';
        });
        h += '</div></details>';
      });
      presetsEl.innerHTML = h;
      presetsEl.onclick = function (e) {
        var btn = e.target.closest('[data-pid]'); if (!btn) return;
        cfg = M.presetToConfig(btn.dataset.pid);
        ST.saveDraft('motion', cfg);
        rebuild();
      };
    }

    /* ---- stage (live preview) ---- */
    function mountStage() {
      if (ctrl) { ctrl.destroy(); ctrl = null; }
      spec = M.compile(cfg);
      stageEl.innerHTML = M.sceneHTML(cfg.scene, spec.cls, { flip: spec.tracks.some(function (t) { return t.special === 'flip'; }) });
      var style = document.createElement('style');
      style.textContent = M.SCENE_CSS;
      stageEl.prepend(style);
      var sceneRoot = stageEl.querySelector('.' + spec.cls);
      if (sceneRoot) {
        ctrl = M.runtime(sceneRoot, spec, { manual: true, reduce: viewReduced });
        ctrl.setRate(rate);
      }
      playing = false;
    }

    /* ---- timeline ---- */
    function drawTimeline() {
      var total = spec ? spec.total : 1000;
      var h = '<div class="cx-st-tl-head"><span>Timeline</span><span class="cx-muted">' + total + ' ms</span></div>';
      h += '<div class="cx-st-tl-tracks">';
      cfg.tracks.forEach(function (t, i) {
        var pct = function (ms) { return Math.min(100, Math.max(0, ms / total * 100)).toFixed(2) + '%'; };
        var w = pct(t.dur + (t.stagger * (M.itemCount(cfg.scene, t.target) - 1)));
        var l = pct(t.start);
        h += '<div class="cx-st-tl-row' + (i === 0 ? ' sel' : '') + '" data-ti="' + i + '">' +
          '<span class="cx-st-tl-label">' + esc(t.label) + '</span>' +
          '<div class="cx-st-tl-bar" style="left:' + l + ';width:' + w + '"></div>' +
        '</div>';
      });
      h += '</div>';
      if (cfg.tracks.length < M.LIMITS.tracks) h += '<button type="button" class="btn sm ghost cx-st-tl-add" data-add>' + icon('plus') + 'Add track</button>';
      timelineEl.innerHTML = h;
      timelineEl.onclick = function (e) {
        var row = e.target.closest('[data-ti]');
        if (row) { selTrack = +row.dataset.ti; drawTimeline(); drawInspector(); return; }
        if (e.target.closest('[data-add]')) { addTrack(); }
      };
    }
    var selTrack = 0;
    function addTrack() {
      if (cfg.tracks.length >= M.LIMITS.tracks) return;
      var targets = Object.keys(M.SCENES[cfg.scene].targets);
      var group = M.genGroup(cfg.trigger);
      cfg.tracks.push({ target: targets[0], gen: M.GEN_FOR[group][0], params: { move: 'up', dist: 24, opacity: 0 }, start: 0, dur: 600, ease: 'snappy' });
      cfg = M.normalize(cfg);
      selTrack = cfg.tracks.length - 1;
      ST.saveDraft('motion', cfg);
      rebuild();
    }

    /* ---- inspector ---- */
    function drawInspector() {
      var t = cfg.tracks[selTrack];
      if (!t) { inspEl.innerHTML = '<div class="cx-empty"><p>Select a track</p></div>'; return; }
      var targets = Object.keys(M.SCENES[cfg.scene].targets);
      var group = M.genGroup(cfg.trigger), allowed = cfg.trigger === 'click' && t.gen === 'flip-layout' ? M.GEN_FOR.layout : M.GEN_FOR[group];
      var gen = M.GENS[t.gen];

      var h = '<div class="cx-st-insp-sec"><span class="cx-eyebrow">Track ' + (selTrack + 1) + '</span>';
      h += '<label>Target <select data-f="target">' + targets.map(function (tg) { return '<option value="' + tg + '"' + (t.target === tg ? ' selected' : '') + '>' + esc(M.TARGET_LBL[tg] || tg) + '</option>'; }).join('') + '</select></label>';
      h += '<label>Generator <select data-f="gen">' + allowed.map(function (g) { return '<option value="' + g + '"' + (t.gen === g ? ' selected' : '') + '>' + esc(M.GENS[g] ? M.GENS[g].n : g) + '</option>'; }).join('') + '</select></label>';
      h += '</div>';

      /* timing */
      h += '<div class="cx-st-insp-sec"><span class="cx-eyebrow">Timing</span>';
      h += '<label>Start delay <input type="number" data-f="start" value="' + t.start + '" min="0" max="' + M.LIMITS.start[1] + '" step="50"> ms</label>';
      h += '<label>Duration <input type="number" data-f="dur" value="' + t.dur + '" min="' + M.LIMITS.dur[0] + '" max="' + M.LIMITS.dur[1] + '" step="50"> ms</label>';
      h += '<label>Easing <select data-f="ease">' + Object.keys(M.EASINGS).map(function (e) { return '<option value="' + e + '"' + (t.ease === e ? ' selected' : '') + '>' + esc(M.EASE_LBL[e] || e) + '</option>'; }).join('') + '</select></label>';
      h += '<label>Stagger <input type="number" data-f="stagger" value="' + t.stagger + '" min="0" max="' + M.LIMITS.stagger[1] + '" step="10"> ms</label>';
      if (cfg.trigger === 'loop' || t.iter !== 1) {
        h += '<label>Iterations <input type="number" data-f="iter" value="' + (t.iter === 'infinite' ? 999 : t.iter) + '" min="1" max="20"></label>';
      }
      h += '<label>Direction <select data-f="dir">' + M.DIRS.map(function (d) { return '<option value="' + d + '"' + (t.dir === d ? ' selected' : '') + '>' + d + '</option>'; }).join('') + '</select></label>';
      h += '<label>Transform origin <select data-f="origin">' + M.ORIGINS.map(function (o) { return '<option value="' + o + '"' + (t.origin === o ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select></label>';
      h += '</div>';

      /* params */
      if (gen && !gen.special) {
        h += '<div class="cx-st-insp-sec"><span class="cx-eyebrow">Parameters</span>';
        (gen.uses || []).forEach(function (u) {
          if (u === 'move') { h += '<label>Direction <select data-p="move">' + M.MOVES.map(function (m) { return '<option' + (t.params.move === m ? ' selected' : '') + '>' + m + '</option>'; }).join('') + '</select></label>'; return; }
          var r = M.PROP_RANGE[u] || [0, 100], lbl = M.PROP_LBL[u] || u;
          h += '<label>' + esc(lbl) + ' <input type="range" data-p="' + u + '" value="' + (t.params[u] || 0) + '" min="' + r[0] + '" max="' + r[1] + '" step="' + (u === 'opacity' ? 0.01 : 1) + '"><output>' + (t.params[u] || 0) + '</output></label>';
        });
        h += '</div>';
      }

      /* keyframes */
      if (t.kf && t.kf.length && !gen.special) {
        h += '<div class="cx-st-insp-sec"><span class="cx-eyebrow">Keyframes (' + t.kf.length + ')</span><div class="cx-st-kf-list">';
        t.kf.forEach(function (k, j) {
          var props = [];
          M.PROPS.forEach(function (p) { if (k[p] != null && k[p] !== M.REST[p]) props.push(M.PROP_LBL[p] + ': ' + k[p]); });
          h += '<div class="cx-st-kf"><small>' + Math.round(k.o * 100) + '%</small><span>' + (props.length ? esc(props.join(', ')) : 'rest') + '</span></div>';
        });
        h += '</div>';
        if (t.custom) h += '<button type="button" class="btn sm ghost" data-regen>Regenerate from parameters</button>';
        h += '</div>';
      }

      /* delete */
      if (cfg.tracks.length > 1) h += '<div class="cx-st-insp-sec"><button type="button" class="btn sm danger" data-del>Delete track</button></div>';
      inspEl.innerHTML = h;

      /* events */
      inspEl.onchange = inspEl.oninput = function (e) {
        var field = e.target.dataset.f, param = e.target.dataset.p;
        if (field) {
          var v = e.target.value;
          if (field === 'start' || field === 'dur' || field === 'stagger' || field === 'iter') v = +v;
          t[field] = v;
          cfg = M.normalize(cfg);
          ST.saveDraft('motion', cfg);
          rebuild();
        } else if (param) {
          t.params[param] = param === 'move' ? e.target.value : param === 'opacity' ? parseFloat(e.target.value) : +e.target.value;
          t.custom = false;
          cfg = M.normalize(cfg);
          ST.saveDraft('motion', cfg);
          var out = e.target.parentNode.querySelector('output');
          if (out) out.textContent = e.target.value;
          rebuild();
        }
      };
      inspEl.onclick = function (e) {
        if (e.target.closest('[data-del]') && cfg.tracks.length > 1) {
          cfg.tracks.splice(selTrack, 1);
          selTrack = Math.min(selTrack, cfg.tracks.length - 1);
          cfg = M.normalize(cfg);
          ST.saveDraft('motion', cfg);
          rebuild();
        }
        if (e.target.closest('[data-regen]')) {
          M.regenerate(cfg.tracks[selTrack]);
          cfg = M.normalize(cfg);
          ST.saveDraft('motion', cfg);
          rebuild();
        }
      };
    }

    /* ---- playbar ---- */
    function drawPlaybar() {
      var pb = $('[data-playbar]', root);
      var total = spec ? spec.total : 1000;
      pb.innerHTML = '<div class="cx-row cx-st-pb">' +
        '<button type="button" class="cx-iconbtn" data-play aria-label="Play">' + icon('play') + '</button>' +
        '<button type="button" class="cx-iconbtn" data-pause aria-label="Pause">' + icon('pause') + '</button>' +
        '<button type="button" class="cx-iconbtn" data-replay aria-label="Replay">' + icon('refresh') + '</button>' +
        '<button type="button" class="cx-iconbtn" data-reset aria-label="Reset">' + icon('x') + '</button>' +
        '<input type="range" class="cx-st-scrub" data-scrub min="0" max="' + total + '" value="0" step="1" aria-label="Scrub timeline">' +
        '<span class="cx-st-pb-time" data-time>0 / ' + total + ' ms</span>' +
        '<select data-rate aria-label="Playback speed"><option value="0.25">0.25x</option><option value="0.5">0.5x</option><option value="1" selected>1x</option><option value="2">2x</option></select>' +
        '<button type="button" class="btn sm ghost' + (viewReduced ? ' active' : '') + '" data-rm>Reduced</button>' +
      '</div>';
      var scrub = $('[data-scrub]', pb), timeLabel = $('[data-time]', pb);
      var scrubRaf = 0;
      function syncScrub() {
        if (ctrl && playing) {
          var t = Math.round(ctrl.time());
          scrub.value = t;
          timeLabel.textContent = t + ' / ' + total + ' ms';
          scrubRaf = requestAnimationFrame(syncScrub);
        }
      }
      pb.onclick = function (e) {
        if (e.target.closest('[data-play]')) { if (ctrl) { ctrl.play(); playing = true; cancelAnimationFrame(scrubRaf); syncScrub(); } }
        if (e.target.closest('[data-pause]')) { if (ctrl) { ctrl.pause(); playing = false; cancelAnimationFrame(scrubRaf); } }
        if (e.target.closest('[data-replay]')) { if (ctrl) { ctrl.replay(); playing = true; cancelAnimationFrame(scrubRaf); syncScrub(); } }
        if (e.target.closest('[data-reset]')) { if (ctrl) { ctrl.reset(); playing = false; cancelAnimationFrame(scrubRaf); scrub.value = 0; timeLabel.textContent = '0 / ' + total + ' ms'; } }
        if (e.target.closest('[data-rm]')) { viewReduced = !viewReduced; rebuild(); }
      };
      if (scrub) scrub.oninput = function () { playing = false; cancelAnimationFrame(scrubRaf); if (ctrl) ctrl.seek(+scrub.value); timeLabel.textContent = scrub.value + ' / ' + total + ' ms'; };
      var rateEl = $('[data-rate]', pb);
      if (rateEl) rateEl.onchange = function () { rate = +rateEl.value; if (ctrl) ctrl.setRate(rate); };
    }

    /* ---- global controls ---- */
    function setupBar() {
      var nameEl = $('[data-name]', root);
      nameEl.textContent = cfg.name;
      nameEl.onclick = function () {
        CX.prompt('Rename motion', cfg.name, function (n) {
          if (n) { cfg.name = n.slice(0, M.LIMITS.name); nameEl.textContent = cfg.name; ST.saveDraft('motion', cfg); }
        });
      };
      $('[data-save]', root).onclick = function () {
        CX.prompt('Save as', cfg.name, function (n) {
          if (!n) return;
          cfg.name = n.slice(0, M.LIMITS.name);
          ST.saveDesign('motion', cfg, n);
          CX.notify('Saved to your vault');
        });
      };
      $('[data-export]', root).onclick = function () {
        var e = M.exports(cfg);
        ST.exportDialog({
          title: 'Export Motion', name: M.slug(cfg.name),
          files: [
            { path: M.slug(cfg.name) + '-css.css', content: e.css.supported ? e.css.css : e.transitions.supported ? e.transitions.css : '/* This trigger needs JavaScript. See the JS export. */' },
            { path: M.slug(cfg.name) + '-waapi.js', content: e.js },
            { path: M.slug(cfg.name) + '.html', content: e.pageJS },
            { path: M.slug(cfg.name) + '-config.json', content: e.config }
          ],
          note: (e.css.supported ? 'CSS: ' + e.css.note : e.transitions.supported ? 'Transitions: ' + e.transitions.note : 'Use the JS export.') + ' The HTML page is standalone.',
          extra: [
            { label: 'CSS page', hint: 'Standalone HTML with CSS animations', icon: 'code', fn: function () { CX.download(M.slug(cfg.name) + '-css.html', e.pageCSS, 'text/html'); } }
          ]
        });
      };
      $('[data-audit]', root).onclick = function () {
        var items = M.audit(cfg);
        var body = items.map(function (a) { return (a.level === 'warn' ? '⚠ ' : a.level === 'info' ? 'ℹ ' : '✓ ') + a.text; }).join('\n');
        CX.dialog('Accessibility audit', '<pre style="white-space:pre-wrap;font-size:14px;line-height:1.6">' + esc(body) + '</pre>', [{ label: 'Close' }]);
      };
    }

    /* ---- scene + trigger controls in inspector ---- */
    function drawSceneTrigger() {
      var h = '<div class="cx-st-insp-sec"><span class="cx-eyebrow">Scene and trigger</span>';
      h += '<label>Scene <select data-g="scene">' + Object.keys(M.SCENES).map(function (s) { return '<option value="' + s + '"' + (cfg.scene === s ? ' selected' : '') + '>' + esc(M.SCENES[s].name) + '</option>'; }).join('') + '</select></label>';
      h += '<label>Trigger <select data-g="trigger">' + M.TRIGGERS.map(function (t) { return '<option value="' + t + '"' + (cfg.trigger === t ? ' selected' : '') + '>' + esc(M.TRIGGER_LBL[t]) + '</option>'; }).join('') + '</select></label>';
      h += '<label>Reduced motion <select data-g="reduced"><option value="fade"' + (cfg.reduced === 'fade' ? ' selected' : '') + '>Short fade</option><option value="static"' + (cfg.reduced === 'static' ? ' selected' : '') + '>No animation</option></select></label>';
      h += '<label>Perspective <input type="number" data-g="persp" value="' + cfg.persp + '" min="' + M.LIMITS.persp[0] + '" max="' + M.LIMITS.persp[1] + '" step="50"> px</label>';
      h += '</div>';
      return h;
    }

    /* ---- rebuild everything ---- */
    function rebuild() {
      spec = M.compile(cfg);
      mountStage();
      drawTimeline();
      var sceneH = drawSceneTrigger();
      drawInspector();
      inspEl.innerHTML = sceneH + inspEl.innerHTML;
      drawPlaybar();
      drawPresets();
      $('[data-name]', root).textContent = cfg.name;

      /* scene/trigger change events */
      inspEl.querySelectorAll('[data-g]').forEach(function (el) {
        el.onchange = function () {
          var k = el.dataset.g, v = el.value;
          if (k === 'persp') cfg.persp = +v;
          else cfg[k] = v;
          cfg = M.normalize(cfg);
          selTrack = 0;
          ST.saveDraft('motion', cfg);
          rebuild();
        };
      });
    }

    /* ---- mobile panel toggles ---- */
    var app = root.firstChild, $$ = U.$$;
    function panelToggle(btnSel, cls) { var b = $(btnSel, root); if (!b) return; b.onclick = function () { var on = !app.classList.contains(cls); app.classList.remove('show-left', 'show-right'); if (on) app.classList.add(cls); $$('[data-left],[data-right]', root).forEach(function (x) { x.setAttribute('aria-expanded', 'false'); }); b.setAttribute('aria-expanded', String(on)); }; }
    panelToggle('[data-left]', 'show-left'); panelToggle('[data-right]', 'show-right');

    /* ---- init ---- */
    setupBar();
    rebuild();

    /* sync with OS reduced-motion preference */
    var onReducedChange = function (e) { viewReduced = e.matches; rebuild(); };
    if (reducedMQ && reducedMQ.addEventListener) reducedMQ.addEventListener('change', onReducedChange);

    /* take handoff from vault */
    ST.takeHandoff = function (kind, c) { if (kind === 'motion') { cfg = M.normalize(c); selTrack = 0; ST.saveDraft('motion', cfg); rebuild(); } };
    ST.own(root, function () { if (ctrl) ctrl.destroy(); ST.takeHandoff = null; if (reducedMQ && reducedMQ.removeEventListener) reducedMQ.removeEventListener('change', onReducedChange); });
  };
})();
