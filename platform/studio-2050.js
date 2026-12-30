/* Codely 2050 Studio — #create/2050 (deep link: #create/2050?x=<experience id>)
   Explore, customise and export Codely 2050 experience blueprints. Experiences with a live demo
   (status 'demo' or 'validated') run in the opaque-origin sandbox with the shared demo kit, and the
   customiser drives them live (colours, site name, motion, quality) through postMessage.
   Depends: CX.*, CX.studio, CodelyC2050 (core/c2050.js), CodelySandbox, C2050_UNIVERSES, C2050_EXPERIENCES */
(function () {
  'use strict';
  var V = CX.views, U = CX.util, ST = CX.studio;
  var C = typeof CodelyC2050 !== 'undefined' ? CodelyC2050 : null;
  if (!C || !ST) return;

  var el = U.el, esc = U.esc;
  var unis = typeof C2050_UNIVERSES !== 'undefined' ? C2050_UNIVERSES : [];
  var exps = typeof C2050_EXPERIENCES !== 'undefined' ? C2050_EXPERIENCES : [];
  var PREF = 'c2050-custom'; /* per-experience customisation, kept in the Studio vault prefs */

  function hasDemo(e) { return !!(e && e.status !== 'prompt' && e.demo && e.demo.file); }
  function uniMap() { var m = {}; unis.forEach(function (u) { m[u.id] = u; }); return m; }

  /* ---- demo source cache (same-origin GET; the sandbox itself has no network) ---- */
  var cache = {};
  function fetchText(url) {
    if (!cache[url]) cache[url] = fetch(url, { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); });
    cache[url].catch(function () { delete cache[url]; });
    return cache[url];
  }
  function demoSource(e) { return Promise.all([fetchText('codely2050/' + e.demo.file), fetchText('codely2050/kit.js')]); }
  /* A standalone file: kit inlined, the user's customisation applied, no sandbox bridge. */
  function standaloneDemo(e, cfg, src) {
    return C.prepareDemo(src[0], { kit: src[1], config: C.liveConfig(e, cfg), comment: 'Codely 2050 live demo "' + e.name + '" exported from Codely Studio. Original Codely work; review before publishing.' });
  }

  function savedCfg(e) { var all = ST.pref(PREF) || {}; return all[e.id] ? C.sanitize(e, all[e.id]) : C.defaults(e); }
  var saveCfg = U.debounce(function (e, cfg) { var all = ST.pref(PREF) || {}; all[e.id] = C.sanitize(e, cfg); ST.pref(PREF, all); }, 400);
  function forgetCfg(e) { var all = ST.pref(PREF) || {}; delete all[e.id]; ST.pref(PREF, all); }

  V['create/2050'] = function (root, r) {
    CX.setMeta('Codely 2050', 'Explore, customise and export Codely 2050 experience blueprints, and try the live demos.');
    if (!exps.length) { root.innerHTML = '<h1 class="cx-sr">Codely 2050</h1><p class="cx-empty">No Codely 2050 experiences loaded.</p>'; return; }

    var um = uniMap(), live = exps.filter(hasDemo);
    var curUni = '', liveOnly = false, curExp = null, cfg = {};
    var frame = null, frameToken = '', frameState = { paused: false, reduced: false, quality: '' }, offMsg = null;

    root.innerHTML = '';
    root.className = 'cx-st-wrap cx-st-2050';
    var h1 = el('h1', 'cx-sr'); h1.textContent = 'Codely 2050'; root.appendChild(h1);
    var left = el('div', 'cx-st-left cx-st-presets'), stage = el('div', 'cx-st-stage'), right = el('div', 'cx-st-right cx-st-insp');
    left.setAttribute('aria-label', 'Experiences'); right.setAttribute('aria-label', 'Customise');
    root.appendChild(left); root.appendChild(stage); root.appendChild(right);

    function list() { return exps.filter(function (e) { return (!curUni || e.universe === curUni) && (!liveOnly || hasDemo(e)); }); }
    function select(e) {
      curExp = e; cfg = e ? savedCfg(e) : {};
      try { history.replaceState(null, '', '#create/2050' + (e ? '?x=' + encodeURIComponent(e.id) : '')); } catch (x) {}
      renderLeft(); renderStage(); renderInspector();
    }

    /* ── left: universes, live filter, experiences ── */
    function renderLeft() {
      left.innerHTML = '';
      var hd = el('div', 'cx-st-phead'); hd.innerHTML = '<b>Universes</b> <span class="cx-mute">(' + unis.length + ')</span>'; left.appendChild(hd);
      var grid = el('div', 'cx-st-pgrid');
      [{ id: '', name: 'All', line: 'Every universe' }].concat(unis).forEach(function (u) {
        var count = exps.filter(function (e) { return !u.id || e.universe === u.id; }).length;
        var b = el('button', 'cx-st-preset' + (curUni === u.id ? ' active' : ''));
        b.type = 'button'; b.setAttribute('aria-pressed', String(curUni === u.id)); b.title = u.line || '';
        b.textContent = u.name + ' (' + count + ')';
        b.onclick = function () { curUni = u.id; renderLeft(); };
        grid.appendChild(b);
      });
      left.appendChild(grid);

      var tog = el('label', 'cx-st-2050-livetoggle');
      tog.innerHTML = '<input type="checkbox"' + (liveOnly ? ' checked' : '') + '> Live demos only <span class="cx-mute">(' + live.length + ')</span>';
      tog.querySelector('input').onchange = function (ev) { liveOnly = ev.target.checked; renderLeft(); };
      left.appendChild(tog);

      var items = list();
      var ehd = el('div', 'cx-st-phead'); ehd.innerHTML = '<b>Experiences</b> <span class="cx-mute">(' + items.length + ')</span>'; left.appendChild(ehd);
      var elist = el('div', 'cx-st-pgrid');
      items.forEach(function (e) {
        var b = el('button', 'cx-st-preset' + (curExp && curExp.id === e.id ? ' active' : ''));
        b.type = 'button'; b.setAttribute('aria-pressed', String(!!(curExp && curExp.id === e.id)));
        b.innerHTML = '<b>' + esc(C.titleCase(e.name)) + '</b>' + (hasDemo(e) ? ' <span class="cx-badge pri">Live demo</span>' : '') + '<br><span class="cx-mute">' + esc(e.tagline || '') + '</span>';
        b.onclick = function () { select(e); };
        elist.appendChild(b);
      });
      if (!items.length) elist.innerHTML = '<p class="cx-mute">No experiences match.</p>';
      left.appendChild(elist);
    }

    /* ── stage ── */
    function teardownFrame() {
      if (offMsg) { offMsg(); offMsg = null; }
      if (frame) { try { frame.src = 'about:blank'; } catch (x) {} frame.remove(); frame = null; }
    }
    function renderStage() {
      teardownFrame();
      stage.innerHTML = '';
      if (!curExp) {
        var intro = el('div', 'cx-st-2050-intro');
        intro.innerHTML = '<h2>Codely 2050</h2><p>' + exps.length + ' experience blueprints across ' + unis.length + ' design universes. ' + live.length + ' of them have a working live demo; the rest are implementation prompts with a concept preview.</p>';
        if (live.length) {
          var row = el('div', 'cx-st-2050-actions');
          live.forEach(function (e) { var b = el('button', 'btn sm pri'); b.type = 'button'; b.textContent = 'Open ' + C.titleCase(e.name); b.onclick = function () { select(e); }; row.appendChild(b); });
          intro.appendChild(row);
        }
        stage.appendChild(intro);
        return;
      }
      var uni = um[curExp.universe];
      if (hasDemo(curExp)) stage.appendChild(livePanel(curExp));
      else {
        var svgWrap = el('figure', 'cx-st-2050-svg');
        svgWrap.innerHTML = C.conceptSVG(C.summary(curExp), uni ? uni.motif : '') + '<figcaption class="cx-mute">Concept preview, not a working site. Codely has not built this experience yet.</figcaption>';
        stage.appendChild(svgWrap);
      }

      var info = el('div', 'cx-st-2050-info');
      var st = C.STATUS[curExp.status] ? C.STATUS[curExp.status].label : curExp.status;
      if (hasDemo(curExp)) st = 'Experimental · ' + st;
      info.innerHTML = '<h2 class="cx-st-2050-title">' + esc(C.titleCase(curExp.name)) + '</h2>' +
        '<p class="cx-mute">' + esc(uni ? uni.name : curExp.universe) + '</p><p>' + esc(curExp.tagline || '') + '</p>' +
        '<div class="cx-st-2050-tags"><span class="cx-tag">' + esc(st) + '</span><span class="cx-tag">' + esc(curExp.complexity || '') + '</span>' +
        (curExp.render || []).map(function (x) { return '<span class="cx-tag">' + esc(C.RENDER_LABEL[x] || x) + '</span>'; }).join('') +
        '<span class="cx-tag">' + esc(curExp.interactivity || '') + '</span><span class="cx-tag">' + esc(curExp.perf || '') + ' performance cost</span></div>' +
        '<div class="cx-st-2050-palette" aria-label="Palette">' + (curExp.palette || []).map(function (p) { return '<span class="cx-st-2050-swatch" style="background:' + esc(cfg['c_' + p[0]] || p[2]) + '" title="' + esc(p[1] + ' ' + (cfg['c_' + p[0]] || p[2])) + '"></span>'; }).join('') + '</div>' +
        (curExp.demo && curExp.demo.notes ? '<p class="cx-st-2050-note">' + esc(curExp.demo.notes) + '</p>' : '') +
        (curExp.sections && curExp.sections.length ? '<h3>Sections</h3><ol class="cx-st-2050-sections">' + curExp.sections.map(function (s) { return '<li><b>' + esc(s.name) + '</b> — ' + esc(s.content.length > 90 ? s.content.slice(0, 90) + '…' : s.content) + '</li>'; }).join('') + '</ol>' : '');
      stage.appendChild(info);

      var actions = el('div', 'cx-st-2050-actions');
      [['Implementation prompt', showPrompt, 'btn pri'], ['Export', showExport, 'btn'], ['Similar experiences', showSimilar, 'btn']].forEach(function (a) {
        var b = el('button', a[2]); b.type = 'button'; b.textContent = a[0]; b.onclick = a[1]; actions.appendChild(b);
      });
      stage.appendChild(actions);
    }

    /* ── live demo panel ── */
    function livePanel(e) {
      var wrap = el('div', 'cx-st-2050-live');
      var bar = el('div', 'cx-st-2050-livebar'); bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', 'Live demo controls');
      bar.innerHTML =
        '<button type="button" class="btn sm" data-a="pause" aria-pressed="false">Pause motion</button>' +
        '<button type="button" class="btn sm" data-a="reduced" aria-pressed="false">Reduced motion</button>' +
        '<button type="button" class="btn sm" data-a="replay">Replay entrance</button>' +
        '<label class="cx-st-2050-q">Quality <select data-a="quality">' + Object.keys(C.OPTIONS.quality).map(function (q) { return '<option value="' + q + '">' + esc(C.OPTIONS.quality[q]) + '</option>'; }).join('') + '</select></label>' +
        '<span class="grow"></span>' +
        '<button type="button" class="btn sm" data-a="size" aria-pressed="false">Phone width</button>' +
        '<button type="button" class="btn sm pri" data-a="open">Open full size</button>';
      var box = el('div', 'cx-st-2050-frame');
      var status = el('p', 'cx-st-2050-status'); status.setAttribute('role', 'status'); status.textContent = 'Loading the live demo…';
      box.appendChild(status);
      wrap.appendChild(bar); wrap.appendChild(box);
      var sel = bar.querySelector('[data-a="quality"]'); sel.value = cfg.quality;

      function post(type, value) { if (frame && frame.contentWindow) frame.contentWindow.postMessage({ c2050: 1, type: type, value: value }, '*'); }
      function syncBar() {
        var p = bar.querySelector('[data-a="pause"]'), rd = bar.querySelector('[data-a="reduced"]');
        p.setAttribute('aria-pressed', String(frameState.paused)); p.textContent = frameState.paused ? 'Play motion' : 'Pause motion';
        rd.setAttribute('aria-pressed', String(frameState.reduced));
        if (frameState.quality) sel.value = frameState.quality;
      }
      bar.addEventListener('click', function (ev) {
        var b = ev.target.closest && ev.target.closest('button[data-a]'); if (!b) return;
        var a = b.getAttribute('data-a');
        if (a === 'pause') { frameState.paused = !frameState.paused; post('pause', frameState.paused); syncBar(); }
        else if (a === 'reduced') { frameState.reduced = !frameState.reduced; post('reduced', frameState.reduced); syncBar(); }
        else if (a === 'replay') post('replay');
        else if (a === 'size') { var on = !box.classList.contains('phone'); box.classList.toggle('phone', on); b.setAttribute('aria-pressed', String(on)); }
        else if (a === 'open') openFull(e);
      });
      sel.onchange = function () { cfg.quality = sel.value; post('quality', sel.value); saveCfg(e, cfg); renderChanges(); };

      demoSource(e).then(function (src) {
        if (curExp !== e || !wrap.isConnected) return;
        var token = CodelySandbox.newToken();
        var html = C.prepareDemo(src[0], { kit: src[1], csp: CodelySandbox.CSP, bridge: CodelySandbox.bridge(token), config: C.liveConfig(e, cfg) });
        frame = el('iframe', 'cx-st-2050-iframe');
        frame.title = C.titleCase(e.name) + ' live demo';
        frame.setAttribute('sandbox', CodelySandbox.SANDBOX);
        frame.setAttribute('referrerpolicy', 'no-referrer');
        frameToken = token; frameState = { paused: false, reduced: false, quality: cfg.quality };
        function onMsg(ev) {
          if (!frame || ev.source !== frame.contentWindow) return;
          var d = ev.data; if (!d || d.codely !== frameToken) return;
          if (d.kind === 'ready') { status.hidden = true; }
          else if (d.kind === 'c2050' && d.data) { frameState.paused = !!d.data.paused; frameState.reduced = !!d.data.reduced; frameState.quality = d.data.quality || frameState.quality; syncBar(); }
          else if (d.kind === 'error') { status.hidden = false; status.className = 'cx-st-2050-status err'; status.textContent = 'The demo reported an error: ' + String(d.data && d.data.message || 'unknown').slice(0, 160); }
        }
        window.addEventListener('message', onMsg);
        offMsg = function () { window.removeEventListener('message', onMsg); };
        frame.srcdoc = html;
        box.appendChild(frame);
      }).catch(function () {
        if (curExp !== e) return;
        status.className = 'cx-st-2050-status err';
        status.innerHTML = 'The live demo could not be loaded. <button type="button" class="btn sm">Try again</button>';
        status.querySelector('button').onclick = function () { renderStage(); };
      });
      return wrap;
    }
    function sendConfig() { if (frame && frame.contentWindow) frame.contentWindow.postMessage({ c2050: 1, type: 'config', value: C.liveConfig(curExp, cfg) }, '*'); }
    function openFull(e) {
      demoSource(e).then(function (src) {
        var body = el('div', 'cx-st-2050-full'), f = el('iframe', 'cx-st-2050-iframe');
        f.title = C.titleCase(e.name) + ' live demo, full size';
        f.setAttribute('sandbox', CodelySandbox.SANDBOX); f.setAttribute('referrerpolicy', 'no-referrer');
        var token = CodelySandbox.newToken();
        f.srcdoc = C.prepareDemo(src[0], { kit: src[1], csp: CodelySandbox.CSP, bridge: CodelySandbox.bridge(token), config: C.liveConfig(e, cfg) });
        body.appendChild(f);
        CX.dialog({ title: C.titleCase(e.name) + ' · live demo', size: 'full', body: body, footer: false, onClose: function () { f.src = 'about:blank'; } });
      }, function () { CX.notify('The live demo could not be loaded.', 'error'); });
    }

    /* ── inspector ── */
    var changesBox = null;
    function renderChanges() {
      if (!changesBox || !curExp) return;
      var chg = C.changes(curExp, cfg);
      changesBox.innerHTML = chg.length ? '<label>Changes from the blueprint</label><ul class="cx-st-2050-changes">' + chg.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' : '<p class="cx-mute">No changes from the blueprint.</p>';
    }
    function update(live) { saveCfg(curExp, cfg); renderChanges(); if (live) sendConfig(); }
    function renderInspector() {
      right.innerHTML = '';
      if (!curExp) { right.innerHTML = '<p class="cx-mute" style="padding:1rem">Select an experience to customise it.</p>'; return; }
      var hd = el('div', 'cx-st-phead'); hd.innerHTML = '<b>Customise</b>' + (hasDemo(curExp) ? ' <span class="cx-mute">changes apply to the live demo</span>' : ''); right.appendChild(hd);

      renderBrandKit();
      addText('Site name', cfg.siteName, function (v) { cfg.siteName = v; update(true); });
      var palHd = el('div', 'cx-st-insp-sec'); palHd.innerHTML = '<b>Palette</b>'; right.appendChild(palHd);
      (curExp.palette || []).forEach(function (p) {
        var key = 'c_' + p[0], row = el('div', 'cx-st-insp-sec cx-st-2050-color'), id = 'c2050-' + p[0];
        row.innerHTML = '<label for="' + id + '">' + esc((C.ROLE_LABEL[p[0]] || p[0]) + ' · ' + p[1]) + '</label>';
        var inp = el('input'); inp.type = 'color'; inp.id = id; inp.value = (cfg[key] || p[2]).toLowerCase();
        inp.oninput = function () { cfg[key] = inp.value.toUpperCase(); update(true); };
        row.appendChild(inp); right.appendChild(row);
      });
      addRange('Motion intensity', 'intensity', 0, 100, 1);
      addRange('Motion speed', 'speed', 0.5, 1.5, 0.1);
      addSelect('Framework for the prompt', C.FRAMEWORKS, 'framework', function (o) { return o.label; });
      addSelect('Styling', C.STYLING, 'styling', function (o) { return typeof o === 'string' ? o : o.label; });
      addSelect('Navigation', C.OPTIONS.nav, 'nav', short);
      addSelect('Hero layout', C.OPTIONS.hero, 'hero', short);
      addSelect('Footer', C.OPTIONS.footer, 'footer', short);
      changesBox = el('div', 'cx-st-insp-sec'); right.appendChild(changesBox); renderChanges();
      var reset = el('button', 'btn sm'); reset.type = 'button'; reset.textContent = 'Reset to blueprint';
      reset.onclick = function () { forgetCfg(curExp); cfg = C.defaults(curExp); renderInspector(); sendConfig(); renderStageInfoOnly(); };
      var rr = el('div', 'cx-st-insp-sec'); rr.appendChild(reset); right.appendChild(rr);
    }
    /* Brand Kit identity (Design Genome v2 shape). Applies once on request and stays undoable; the
       experience keeps its concept, its demo-specific settings and any later manual edits. */
    var undoCfg = null, kitNotes = null;
    function renderBrandKit() {
      var kits = (CX.store && CX.store.brandKits) ? CX.store.brandKits() : [], active = CX.store && CX.store.activeKit ? CX.store.activeKit() : null;
      var sec = el('div', 'cx-st-insp-sec cx-st-2050-kit'); sec.setAttribute('role', 'group'); sec.setAttribute('aria-label', 'Brand Kit');
      if (!kits.length) {
        sec.innerHTML = '<b>Brand Kit</b><p class="cx-mute">No Brand Kits yet. <a href="#brand-kits?new=1">Create one</a> to apply your colours, type and motion here.</p>';
        right.appendChild(sec); return;
      }
      sec.innerHTML = '<label for="c2050-kit"><b>Brand Kit</b></label>';
      var sel = el('select'); sel.id = 'c2050-kit';
      kits.forEach(function (k) { var o = el('option'); o.value = k.id; o.textContent = k.name + (active && active.id === k.id ? ' (active)' : ''); if ((cfg.brand && cfg.brand === k.name) || (!cfg.brand && active && active.id === k.id)) o.selected = true; sel.appendChild(o); });
      sec.appendChild(sel);
      var opts = el('div', 'cx-st-2050-kitopts');
      [['colors', 'Colours'], ['motion', 'Motion'], ['fonts', 'Fonts (prompt)']].forEach(function (o) {
        var l = el('label'); l.innerHTML = '<input type="checkbox" checked data-k="' + o[0] + '"> ' + esc(o[1]); opts.appendChild(l);
      });
      sec.appendChild(opts);
      var row = el('div', 'cx-st-2050-kitbtns');
      var apply = el('button', 'btn sm pri'); apply.type = 'button'; apply.textContent = 'Apply Brand Kit';
      var undo = el('button', 'btn sm'); undo.type = 'button'; undo.textContent = 'Undo'; undo.disabled = !(undoCfg && undoCfg.id === curExp.id);
      row.appendChild(apply); row.appendChild(undo); sec.appendChild(row);
      kitNotes = el('div', 'cx-st-2050-kitnotes'); kitNotes.setAttribute('aria-live', 'polite'); sec.appendChild(kitNotes);
      apply.onclick = function () {
        var kit = kits.filter(function (k) { return k.id === sel.value; })[0], o = {};
        Array.prototype.forEach.call(opts.querySelectorAll('input'), function (i) { o[i.getAttribute('data-k')] = i.checked; });
        var res = C.applyIdentity(curExp, cfg, kit, o);
        undoCfg = { id: curExp.id, cfg: cfg };
        cfg = res.cfg; saveCfg(curExp, cfg); renderInspector(); sendConfig();
        showKitNotes(res);
      };
      undo.onclick = function () {
        if (!undoCfg || undoCfg.id !== curExp.id) return;
        cfg = undoCfg.cfg; undoCfg = null; saveCfg(curExp, cfg); renderInspector(); sendConfig();
        kitNotes.innerHTML = '<p class="cx-mute">Brand Kit removed. The previous settings are back.</p>';
      };
      right.appendChild(sec);
    }
    function showKitNotes(res) {
      if (!kitNotes) return;
      var h = '';
      if (res.applied.length) h += '<ul>' + res.applied.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
      res.kept.concat(res.warnings).forEach(function (x) { h += '<p class="cx-st-2050-kitwarn">' + esc(x) + '</p>'; });
      kitNotes.innerHTML = h || '<p class="cx-mute">Nothing to apply from this kit.</p>';
    }
    function renderStageInfoOnly() { if (!hasDemo(curExp)) renderStage(); }
    function short(v, k) { return C.titleCase(k.replace(/-/g, ' ')); }
    function addText(label, value, fn) {
      var row = el('div', 'cx-st-insp-sec'), id = 'c2050-t-' + label.replace(/\W/g, '');
      row.innerHTML = '<label for="' + id + '">' + esc(label) + '</label>';
      var inp = el('input'); inp.type = 'text'; inp.id = id; inp.value = value || ''; inp.maxLength = 60;
      inp.oninput = function () { fn(inp.value); };
      row.appendChild(inp); right.appendChild(row);
    }
    function addRange(label, key, min, max, step) {
      var row = el('div', 'cx-st-insp-sec'), id = 'c2050-r-' + key;
      row.innerHTML = '<label for="' + id + '">' + esc(label) + ' <output for="' + id + '">' + esc(cfg[key]) + '</output></label>';
      var inp = el('input'); inp.type = 'range'; inp.id = id; inp.min = min; inp.max = max; inp.step = step; inp.value = cfg[key];
      inp.oninput = function () { cfg[key] = +inp.value; row.querySelector('output').textContent = inp.value; update(true); };
      row.appendChild(inp); right.appendChild(row);
    }
    function addSelect(label, options, key, labelOf) {
      var row = el('div', 'cx-st-insp-sec'), id = 'c2050-s-' + key;
      row.innerHTML = '<label for="' + id + '">' + esc(label) + '</label>';
      var sel = el('select'); sel.id = id;
      Object.keys(options).forEach(function (k) { var o = el('option'); o.value = k; o.textContent = labelOf(options[k], k); if (k === cfg[key]) o.selected = true; sel.appendChild(o); });
      sel.onchange = function () { cfg[key] = sel.value; update(false); };
      row.appendChild(sel); right.appendChild(row);
    }

    /* ── prompt, export, similar ── */
    function showPrompt() {
      var md = C.compile(curExp, um[curExp.universe], cfg);
      CX.dialog({ title: C.titleCase(curExp.name) + ' · implementation prompt', size: 'wide', body: CX.codeViewer([{ path: curExp.id + '-prompt.md', content: md }]), footer: false });
    }
    function showExport() {
      var e = curExp, uni = um[e.universe], c = C.sanitize(e, cfg);
      var files = [
        { path: e.id + '-prompt.md', content: C.compile(e, uni, cfg) },
        { path: e.id + '-blueprint.json', content: JSON.stringify(C.blueprintJSON(e, uni, cfg), null, 2) },
        { path: e.id + '-config.json', content: JSON.stringify({ codely2050: 1, experience: e.id, customization: c }, null, 2) }
      ];
      var extra = [
        { label: 'Download prompt', hint: 'Markdown for any AI coding tool', fn: function () { CX.download(files[0].path, files[0].content, 'text/markdown'); } },
        { label: 'Download blueprint', hint: 'Structured JSON with your changes', fn: function () { CX.download(files[1].path, files[1].content, 'application/json'); } },
        { label: 'Download concept SVG', hint: 'The preview image', fn: function () { CX.download(e.id + '-concept.svg', C.conceptSVG(C.summary(e), uni ? uni.motif : ''), 'image/svg+xml'); } }
      ];
      if (hasDemo(e)) {
        extra.unshift(
          { label: 'Download live demo (HTML)', hint: 'One self-contained file with your colours and name', fn: function () { demoSource(e).then(function (src) { CX.download(e.id + '.html', standaloneDemo(e, cfg, src), 'text/html'); }, function () { CX.notify('The live demo could not be loaded.', 'error'); }); } },
          { label: 'Open in Playground', hint: 'Edit the demo source live', icon: 'code', fn: function () {
            demoSource(e).then(function (src) {
              if (dialog.closed) return;
              var parts = C.splitDemo(standaloneDemo(e, c, src), '');
              dialog.close();
              CX.openInPlayground({ name: C.titleCase(e.name) + ' (Codely 2050)', code: parts, layout: 'full' });
            }, function () { CX.notify('The live demo could not be loaded.', 'error'); });
          } }
        );
      }
      var dialog = ST.exportDialog({ title: 'Export ' + C.titleCase(e.name), name: e.id, files: files, extra: extra, note: hasDemo(e) ? 'The live demo export is a working page. The prompt and blueprint describe the full experience for your own build.' : 'This experience is a prompt-only blueprint: Codely has no working demo of it yet.' });
    }
    function showSimilar() {
      var e = curExp, pool = exps.filter(function (x) { return x.id !== e.id; }).map(C.summary);
      var res = C.recommend(pool, { tone: e.tone, industry: e.industry, purpose: e.purpose, universe: e.universe, keywords: (e.mood || []).join(' ') }, unis).slice(0, 5);
      var body = el('div');
      if (!res.length) body.innerHTML = '<p class="cx-mute">No close matches.</p>';
      res.forEach(function (x) {
        var b = el('button', 'cx-st-2050-rec'); b.type = 'button';
        b.innerHTML = '<b>' + esc(C.titleCase(x.rec.name)) + '</b>' + (x.rec.hasDemo ? ' <span class="cx-badge pri">Live demo</span>' : '') + '<br><span class="cx-mute">' + esc(x.reasons.join('; ')) + '</span>';
        b.onclick = function () { d.close(); select(exps.filter(function (y) { return y.id === x.rec.id; })[0]); };
        body.appendChild(b);
      });
      var d = CX.dialog({ title: 'Similar to ' + C.titleCase(e.name), body: body, footer: false });
    }

    /* ── init + deep link ── */
    var want = r && r.q && (r.q.x || r.q.exp);
    var first = want ? exps.filter(function (e) { return e.id === want; })[0] : null;
    if (first) select(first); else { renderLeft(); renderStage(); renderInspector(); }
    ST.own(root, function () { teardownFrame(); root.innerHTML = ''; });
  };

  ST.registerTool({
    id: '2050', name: 'Codely 2050', icon: 'spark',
    desc: 'Explore immersive experience blueprints and try the live demos.',
    route: '#create/2050'
  });
})();
