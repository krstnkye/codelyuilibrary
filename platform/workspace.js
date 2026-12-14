/* Codely platform — workspace views: playground, dashboard, projects, collections, favorites,
   brand kits, settings, accessibility tool, share links, and the lab showcase/configurator.
   Everything is stored locally in this browser (core/store.js). Cloud accounts are "Coming Soon". */
(function () {
  'use strict';
  var CX = window.CX, U = CX.util, esc = U.esc, $ = U.$, $$ = U.$$, el = U.el, icon = CX.icon, V = CX.views;

  function err(e) { CX.notify(e && e.message ? e.message : String(e), 'error'); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function codeOf(c) { return { html: c && c.html || '', css: c && c.css || '', js: c && c.js || '' }; }
  function localNote() { return '<div class="cx-local" data-local-scope>' + icon('user') + '<span><b>On this device.</b> Workspace projects, collections, favorites, brand kits and AI history shown here are saved in this browser only. Export them from <a href="#settings">Settings</a> to back them up. Creator account copies are saved only when you explicitly choose that action; they are not included in these workspace totals. Full workspace sync and team sharing are unavailable.</span></div>'; }
  function empty(title, text, actions, state) {
    var d = el('div', { class: 'cx-empty' }, '<div data-m></div><h3>' + esc(title) + '</h3><p>' + esc(text) + '</p><div class="cx-row" style="justify-content:center">' + (actions || '') + '</div>');
    $('[data-m]', d).appendChild(CX.mascot(state || 'waiting', 90));
    return d;
  }

  /* ================= shared menus (used by library + AI views) ================= */
  CX.newProject = function (then) {
    return CX.prompt('New project', 'Project name', '', 'Create project', 'Group the components and pages you are building together.').then(function (name) {
      if (!name) return null;
      try { var p = CX.store.createProject(name); CX.notify('Project "' + p.name + '" created'); if (then) then(p); return p; } catch (e) { err(e); return null; }
    });
  };
  CX.newCollection = function (then) {
    return CX.prompt('New collection', 'Collection name', '', 'Create collection', 'Collections are lists of library components you want to keep together.').then(function (name) {
      if (!name) return null;
      try { var c = CX.store.createCollection(name); CX.notify('Collection "' + c.name + '" created'); if (then) then(c); return c; } catch (e) { err(e); return null; }
    });
  };
  CX.collectionMenu = function (anchor, compId) {
    var cols = CX.store.collections(), items = [{ header: 'Save to collection' }];
    cols.slice(0, 12).forEach(function (c) {
      var has = c.items.indexOf(compId) !== -1;
      items.push({ label: c.name + (has ? '  ✓' : ''), icon: 'layers', fn: function () {
        try {
          if (has) { CX.store.removeFromCollection(c.id, compId); CX.notify('Removed from "' + c.name + '"', 'info'); }
          else { CX.store.addToCollection(c.id, compId); CX.notify('Saved to "' + c.name + '"'); }
        } catch (e) { err(e); }
      } });
    });
    if (cols.length) items.push('-');
    items.push({ label: 'New collection…', icon: 'plus', fn: function () { CX.newCollection(function (c) { try { CX.store.addToCollection(c.id, compId); CX.notify('Saved to "' + c.name + '"'); } catch (e) { err(e); } }); } });
    CX.menu(anchor, items);
  };
  /* item: {componentId, name, layout, code, source, label} */
  CX.projectMenu = function (anchor, item) {
    function add(p) {
      try {
        var it = CX.store.addItem(p.id, { componentId: item.componentId, name: item.name, layout: item.layout, code: codeOf(item.code), source: item.source || (item.componentId ? 'library' : 'custom'), label: item.label });
        CX.notify('Added to "' + p.name + '"', '', { label: 'Open', fn: function () { location.hash = '#playground?project=' + p.id + '&item=' + it.id; } });
        CX.mascotEvent('celebrate');
      } catch (e) { err(e); }
    }
    var ps = CX.store.projects(), items = [{ header: 'Add to project' }];
    ps.slice(0, 12).forEach(function (p) { items.push({ label: p.name, icon: 'folder', fn: function () { add(p); } }); });
    if (ps.length) items.push('-');
    items.push({ label: 'New project…', icon: 'plus', fn: function () { CX.newProject(add); } });
    CX.menu(anchor, items);
  };
  /* Open arbitrary code in the playground (AI results, templates). */
  CX.openInPlayground = function (h) { CX.handoff = { name: h.name, code: codeOf(h.code), layout: h.layout || 'center', componentId: h.componentId || null }; location.hash = '#playground?from=handoff'; };

  /* ================= PLAYGROUND ================= */
  var DRAFT_KEY = 'codely-pg-draft';
  var STARTER = { name: 'Untitled component', layout: 'center', code: {
    html: '<button class="my-btn" type="button">Hello, Codely</button>',
    css: '.my-btn {\n  padding: 12px 22px;\n  border: 0;\n  border-radius: 10px;\n  background: #B9F36B;\n  color: #151719;\n  font: 600 15px/1 Inter, system-ui, sans-serif;\n  cursor: pointer;\n  transition: transform .2s ease;\n}\n.my-btn:hover { transform: translateY(-2px); }\n.my-btn:focus-visible { outline: 3px solid #A78BFA; outline-offset: 3px; }',
    js: "document.querySelector('.my-btn').addEventListener('click', function () {\n  this.textContent = 'Clicked!';\n});" } };

  V.playground = function (root, r) {
    var src = { name: '', layout: 'center', code: null, componentId: null, project: null, item: null, kind: 'draft' };
    var rec = r.sub ? CX.reg.byId[r.sub] : null;
    if (r.sub && !rec) return V['404'](root);
    if (rec) { src.name = rec.name; src.layout = rec.layout; src.code = codeOf(rec.code); src.componentId = rec.id; src.kind = 'library'; CX.store.bump(rec.id, 'open'); }
    else if (r.q.project && r.q.item) {
      try { var p = CX.store.project(r.q.project), it = CX.store.item(r.q.project, r.q.item); src.project = p; src.item = it; src.name = it.name; src.layout = it.layout; src.code = codeOf(it.code); src.componentId = it.componentId; src.kind = 'project'; }
      catch (e) { return V['404'](root); }
    } else if (CX.handoff) { var h = CX.handoff; CX.handoff = null; src.name = h.name || 'Untitled component'; src.layout = h.layout || 'center'; src.code = codeOf(h.code); src.componentId = h.componentId; src.kind = 'handoff'; }
    else {
      var d = null; try { d = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null'); } catch (e) {}
      var s = d && d.code ? d : STARTER; src.name = s.name; src.layout = s.layout; src.code = codeOf(s.code);
    }
    var original = clone(src.code), code = clone(src.code), lang = 'html';
    var hist = [clone(code)], hi = 0, ctrlBase = null, dirty = false;
    var schema = [], values = {};
    CX.setMeta('Playground' + (src.name ? ': ' + src.name : ''), 'Edit HTML, CSS and JavaScript with a live, isolated preview, visual controls, undo and redo, and saved versions.');

    var where = src.kind === 'project' ? 'Editing <b>' + esc(src.item.name) + '</b> in project <a href="#projects/' + src.project.id + '">' + esc(src.project.name) + '</a>. Save a version to keep your changes.'
      : src.kind === 'library' ? 'Your own copy of <a href="#component/' + rec.slug + '">' + esc(rec.name) + '</a>. The library original never changes.'
      : src.kind === 'handoff' ? 'Opened from ' + esc(r.q.from === 'handoff' ? 'AI Studio or templates' : 'another page') + '. Save it to a project to keep it.'
      : 'Scratchpad. Your draft is kept in this browser automatically.';
    var fontCategories = '<option value="">All categories</option>' + CodelyFonts.CATEGORIES.map(function (cat) { return '<option value="' + esc(cat) + '">' + esc(cat) + '</option>'; }).join('');
    root.innerHTML = '<div class="cx-page"><div class="cx-head"><div><span class="cx-eyebrow">Playground</span><h1>' + esc(src.name || 'Playground') + '</h1><p>' + where + '</p></div>' +
      '<div class="cx-row"><button type="button" class="cx-iconbtn" data-undo aria-label="Undo" data-tip="Undo (Ctrl+Z)">' + icon('undo') + '</button><button type="button" class="cx-iconbtn" data-redo aria-label="Redo" data-tip="Redo (Ctrl+Y)">' + icon('redo') + '</button>' +
      '<button type="button" class="btn sm" data-reset>' + icon('reset') + 'Reset</button><button type="button" class="btn sm" data-copy>' + icon('copy') + 'Copy all</button><button type="button" class="btn sm" data-zip>' + icon('download') + 'ZIP</button>' +
      (src.kind === 'project' ? '<button type="button" class="btn sm" data-versions>' + icon('history') + 'Versions</button><button type="button" class="btn sm" data-dup>' + icon('dup') + 'Duplicate</button><button type="button" class="btn sm pri" data-save>' + icon('save') + 'Save version</button>'
        : '<button type="button" class="btn sm pri" data-saveto aria-haspopup="menu" aria-expanded="false">' + icon('save') + 'Save to project</button>') +
      '</div></div>' +
      '<div class="cx-pg"><aside class="cx-pg-side" aria-label="Playground options"><div class="cx-card"><h2 style="font-size:16px;margin-bottom:10px">Layout</h2><div class="cx-seg" role="group" aria-label="Preview layout"><button type="button" data-lay="center" aria-pressed="' + (src.layout !== 'full') + '">Centered</button><button type="button" data-lay="full" aria-pressed="' + (src.layout === 'full') + '">Full width</button></div></div>' +
      '<div class="cx-card"><div class="cx-row" style="justify-content:space-between;margin-bottom:10px"><h2 style="font-size:16px">Visual controls</h2><span class="cx-hint" style="margin:0">Grouped by what they change</span></div><div class="cx-ctrls" data-ctrls></div></div>' +
      '<div class="cx-card cx-stack"><div><h2 style="font-size:16px">Typography</h2><p class="cx-hint">270 open-source Google Fonts. Only the selected family is loaded and exported.</p></div><label class="cx-field">Search fonts<input class="cx-input" data-font-search placeholder="Try Space Grotesk"></label><label class="cx-field">Category<select class="cx-select" data-font-category>' + fontCategories + '</select></label><label class="cx-field">Family<select class="cx-select" data-font-family></select></label><div class="cx-grid" style="--min:110px"><label class="cx-field">Weight<select class="cx-select" data-font-weight></select></label><label class="cx-field">Style<select class="cx-select" data-font-style><option value="normal">Normal</option><option value="italic">Italic</option></select></label></div><label class="cx-field">CSS target<input class="cx-input" data-font-target value="' + esc(rec ? rec.selector || 'body' : 'body') + '" placeholder=".hero-title"></label><div class="cx-row"><button type="button" class="btn xs" data-font-fav aria-pressed="false">' + icon('star') + 'Favorite</button><button type="button" class="btn xs pri" data-font-apply>Apply to preview &amp; code</button></div><p class="cx-hint" data-font-meta></p></div>' +
      '<div class="cx-card"><h2 style="font-size:16px;margin-bottom:8px">Ask Codely</h2><p class="cx-hint" style="margin:0 0 10px">Send this code to AI Studio to explain it, repair it, or convert it.</p><div class="cx-row"><button type="button" class="btn xs" data-ai="explain">Explain</button><button type="button" class="btn xs" data-ai="repair">Repair</button><button type="button" class="btn xs" data-ai="convert">Convert</button></div></div>' +
      '<div class="cx-card"><h2 style="font-size:16px;margin-bottom:8px">Keyboard</h2><p class="cx-hint" style="margin:0">Tab inserts two spaces. Press <span class="cx-kbd">Esc</span> then <span class="cx-kbd">Tab</span> to leave the editor. <span class="cx-kbd">Ctrl</span>+<span class="cx-kbd">Z</span> undo, <span class="cx-kbd">Ctrl</span>+<span class="cx-kbd">Y</span> redo, <span class="cx-kbd">Ctrl</span>+<span class="cx-kbd">S</span> save.</p></div></aside>' +
      '<div class="cx-pg-main"><div class="cx-pg-work"><div class="cx-editor"><div class="cx-tabs" role="tablist" aria-label="Code language">' + ['html', 'css', 'js'].map(function (l) { return '<button type="button" role="tab" class="cx-tab" id="cx-pgt-' + l + '" aria-controls="cx-pg-ta" data-lang="' + l + '" aria-selected="' + (l === lang) + '">' + l.toUpperCase() + '</button>'; }).join('') + '</div>' +
      '<div class="cx-ed"><div class="cx-gutter" aria-hidden="true" data-gutter>1</div><div class="cx-edwrap"><pre class="cx-hl" aria-hidden="true"><code data-hl></code></pre><textarea id="cx-pg-ta" spellcheck="false" autocapitalize="off" autocomplete="off" aria-labelledby="cx-pgt-html"></textarea></div></div>' +
      '<div class="cx-console" role="log" aria-live="polite" aria-label="Console and errors" data-console><div class="ok">Console ready. Errors and warnings from the preview appear here.</div></div></div>' +
      '<div data-stage></div></div><section class="cx-card" aria-labelledby="cx-pg-a11y"><h2 id="cx-pg-a11y" style="font-size:16px;margin-bottom:10px">Accessibility check</h2><div data-a11y></div></section></div></div></div>';

    var ta = $('#cx-pg-ta', root), gutter = $('[data-gutter]', root), con = $('[data-console]', root), ctrlBox = $('[data-ctrls]', root);
    var st = CX.stage({ getCode: function () { return CX.codeFor(null, code); }, layout: src.layout, title: 'Playground preview', height: 460,
      onError: function (d) { log('err', d.message + (d.jsLine > 0 ? ' (JS line ' + d.jsLine + ')' : '')); },
      onMessage: function (k, d) { if (k === 'console') log(d.level === 'error' ? 'err' : 'warn', d.message); if (k === 'ready') log('ok', 'Preview updated ' + new Date().toLocaleTimeString()); } });
    $('[data-stage]', root).appendChild(st);
    var lines = 0;
    function log(kind, msg) {
      if (kind === 'ok') { var last = con.lastElementChild; if (last && last.className === 'ok') { last.textContent = msg; return; } }
      if (++lines > 60) con.firstElementChild.remove();
      con.appendChild(el('div', { class: kind }, esc(msg))); con.scrollTop = con.scrollHeight;
      if (kind === 'err') CX.mascotEvent('confused');
    }
    var hlPre = $('.cx-hl', root), hlCode = $('[data-hl]', root);
    /* syntax colouring: a highlighted <pre> sits under a transparent textarea (no editor dependency) */
    var paintHL = U.debounce(function () { hlCode.innerHTML = CX.highlight(ta.value) + '\n'; syncHL(); }, 40);
    function syncHL() { hlPre.scrollTop = ta.scrollTop; hlPre.scrollLeft = ta.scrollLeft; }
    function gut() { var n = ta.value.split('\n').length, s = ''; for (var i = 1; i <= n; i++) s += i + '\n'; gutter.textContent = s; gutter.scrollTop = ta.scrollTop; if (ta.value.length > 60000) { hlCode.textContent = ''; hlPre.hidden = true; ta.classList.remove('hl'); } else { hlPre.hidden = false; ta.classList.add('hl'); paintHL(); } }
    function showLang() { ta.value = code[lang]; ta.setAttribute('aria-labelledby', 'cx-pgt-' + lang); gut(); }
    function persist() {
      dirty = JSON.stringify(code) !== JSON.stringify(original);
      if (src.kind === 'draft' || src.kind === 'handoff') try { localStorage.setItem(DRAFT_KEY, JSON.stringify({ name: src.name, layout: src.layout, code: code })); } catch (e) {}
    }
    var preview = U.debounce(function () { st.refresh(); }, 350);
    var snap = U.debounce(function () { if (JSON.stringify(hist[hi]) === JSON.stringify(code)) return; hist = hist.slice(0, hi + 1); hist.push(clone(code)); if (hist.length > 100) hist.shift(); hi = hist.length - 1; }, 500);
    ta.addEventListener('input', function () { code[lang] = ta.value; ctrlBase = null; gut(); preview(); snap(); persist(); reanalyze(); });
    ta.addEventListener('scroll', function () { gutter.scrollTop = ta.scrollTop; syncHL(); });
    var tabTrap = true;
    ta.addEventListener('keydown', function (e) {
      var mod = e.ctrlKey || e.metaKey;
      if (e.key === 'Escape') { tabTrap = false; return; }
      if (mod && (e.key === 'z' || e.key === 'Z') && !e.shiftKey) { e.preventDefault(); undo(); return; }
      if (mod && (e.key === 'y' || ((e.key === 'z' || e.key === 'Z') && e.shiftKey))) { e.preventDefault(); redo(); return; }
      if (mod && (e.key === 's' || e.key === 'S')) { e.preventDefault(); var b = $('[data-save]', root) || $('[data-saveto]', root); b.click(); return; }
      if (e.key === 'Tab' && tabTrap && !e.shiftKey) {
        e.preventDefault();
        var s = ta.selectionStart, en = ta.selectionEnd;
        ta.setRangeText('  ', s, en, 'end'); ta.dispatchEvent(new Event('input'));
      }
    });
    ta.addEventListener('focus', function () { tabTrap = true; });
    function setCode(c, msg) { code = clone(c); showLang(); st.refresh(); persist(); if (msg) CX.notify(msg, 'info'); }
    function undo() { if (hi <= 0) { CX.notify('Nothing to undo', 'info'); return; } hi--; ctrlBase = null; setCode(hist[hi]); reanalyze(true); }
    function redo() { if (hi >= hist.length - 1) { CX.notify('Nothing to redo', 'info'); return; } hi++; ctrlBase = null; setCode(hist[hi]); reanalyze(true); }
    $('[data-undo]', root).onclick = undo; $('[data-redo]', root).onclick = redo;

    $$('[data-lang]', root).forEach(function (b) {
      b.onclick = function () { lang = b.getAttribute('data-lang'); $$('[data-lang]', root).forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); }); showLang(); ta.focus(); };
      b.onkeydown = function (e) { var tabs = $$('[data-lang]', root), i = tabs.indexOf(b); if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); var n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + 3) % 3]; n.focus(); n.click(); } };
    });
    $$('[data-lay]', root).forEach(function (b) { b.onclick = function () { src.layout = b.getAttribute('data-lay'); $$('[data-lay]', root).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); st.remove(); st = CX.stage({ getCode: function () { return CX.codeFor(null, code); }, layout: src.layout, title: 'Playground preview', height: 460, onError: function (d) { log('err', d.message); } }); $('[data-stage]', root).appendChild(st); st.refresh(); persist(); }; });

    /* visual controls: only those the code supports; applying writes into the editor (undoable) */
    var applyCtrls = U.debounce(function () { snap(); }, 400);
    function reanalyze(force) {
      if (ctrlBase && !force) return;
      clearTimeout(reanalyze.t);
      reanalyze.t = setTimeout(function () { schema = CodelyCustomize.analyze(code, rec ? rec.selector : guessSelector(code.css)); values = {}; schema.forEach(function (c) { values[c.key] = c.value; }); renderCtrls(); }, force ? 0 : 700);
    }
    function guessSelector(css) { var m = /^\s*(\.[a-zA-Z][\w-]*)\s*\{/m.exec(css || ''); return m ? m[1] : ''; }
    function renderCtrls() {
      if (!schema.length) { ctrlBox.innerHTML = '<p class="cx-hint" style="margin:0">No visual controls for this code yet. Controls appear for colours, fonts, spacing and motion the CSS actually uses.</p>'; return; }
      var groups = {}, order = [];
      schema.forEach(function (c) { if (!groups[c.group]) { groups[c.group] = []; order.push(c.group); } groups[c.group].push(c); });
      ctrlBox.innerHTML = order.map(function (g) { return '<fieldset class="cx-ctrl-group"><legend>' + esc(g) + '</legend>' + groups[g].map(ctrlHtml).join('') + '</fieldset>'; }).join('');
      function ctrlHtml(c) {
        var id = 'cx-pc-' + c.key.replace(/[^a-z0-9]/gi, '');
        if (c.type === 'color') return '<div class="cx-ctrl"><label for="' + id + '">' + esc(c.label) + '</label><input type="color" id="' + id + '" data-k="' + esc(c.key) + '" value="' + esc(values[c.key]) + '"></div>';
        if (c.type === 'select') return '<div class="cx-field"><label for="' + id + '">' + esc(c.label) + '</label><select class="cx-select" id="' + id + '" data-k="' + esc(c.key) + '">' + c.options.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(values[c.key]) === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></div>';
        return '<div class="cx-ctrl"><label for="' + id + '">' + esc(c.label) + '</label><output for="' + id + '">' + values[c.key] + c.unit + '</output><input class="cx-range" type="range" id="' + id + '" data-k="' + esc(c.key) + '" min="' + c.min + '" max="' + c.max + '" step="' + c.step + '" value="' + values[c.key] + '"></div>';
      }
      $$('[data-k]', ctrlBox).forEach(function (inp) {
        inp.addEventListener('input', function () {
          var k = inp.getAttribute('data-k'), c = schema.filter(function (x) { return x.key === k; })[0];
          values[k] = inp.type === 'range' ? +inp.value : inp.value;
          var o = inp.parentNode.querySelector('output'); if (o) o.textContent = inp.value + c.unit;
          if (!ctrlBase) ctrlBase = clone(code);
          code = CodelyCustomize.apply(ctrlBase, schema, values, rec ? rec.selector : guessSelector(ctrlBase.css));
          showLang(); preview(); persist(); applyCtrls();
        });
      });
    }

    /* shared font catalog: choosing a family changes the actual CSS used by preview and export */
    var fontSearch = $('[data-font-search]', root), fontCategory = $('[data-font-category]', root), fontFamily = $('[data-font-family]', root), fontWeight = $('[data-font-weight]', root), fontStyle = $('[data-font-style]', root), fontMeta = $('[data-font-meta]', root), fontFav = $('[data-font-fav]', root);
    function fontList(key) { try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) { return []; } }
    function saveFontList(key, list) { try { localStorage.setItem(key, JSON.stringify(list.slice(0, 20))); } catch (e) {} }
    function refreshWeights() {
      var font = CodelyFonts.byFamily(fontFamily.value), variants = font ? font.variants : ['400'];
      var weights = variants.map(function (v) { return v.replace('i', ''); }).filter(function (v, i, a) { return a.indexOf(v) === i; });
      fontWeight.innerHTML = weights.map(function (v) { return '<option value="' + v + '">' + v + '</option>'; }).join('');
      fontStyle.querySelector('[value="italic"]').disabled = !variants.some(function (v) { return /i$/.test(v); });
      var favs = fontList('codely-font-favorites'); fontFav.setAttribute('aria-pressed', String(favs.indexOf(fontFamily.value) !== -1));
      fontMeta.innerHTML = font ? esc(font.category + ' · ' + font.variants.length + ' variants · ') + '<a href="' + esc(font.sourceUrl) + '" target="_blank" rel="noopener">Open-source font details</a>' : 'Choose a catalog family.';
    }
    function refreshFonts() {
      var found = CodelyFonts.search(fontSearch.value, fontCategory.value, 60), recent = fontList('codely-font-recent'), favs = fontList('codely-font-favorites');
      found.sort(function (a, b) { return (favs.indexOf(b.family) !== -1) - (favs.indexOf(a.family) !== -1) || (recent.indexOf(a.family) < 0) - (recent.indexOf(b.family) < 0); });
      fontFamily.innerHTML = found.length ? found.map(function (font) { return '<option value="' + esc(font.family) + '">' + esc(font.family + ' — ' + font.category) + '</option>'; }).join('') : '<option value="">No matching fonts</option>';
      refreshWeights();
    }
    fontSearch.oninput = U.debounce(refreshFonts, 120); fontCategory.onchange = refreshFonts; fontFamily.onchange = refreshWeights;
    fontFav.onclick = function () { if (!fontFamily.value) return; var list = fontList('codely-font-favorites'), i = list.indexOf(fontFamily.value); if (i < 0) list.unshift(fontFamily.value); else list.splice(i, 1); saveFontList('codely-font-favorites', list); refreshWeights(); };
    $('[data-font-apply]', root).onclick = function () {
      if (!fontFamily.value) { CX.notify('Choose a font family first', 'error'); return; }
      var target = $('[data-font-target]', root).value.trim() || 'body';
      code = CodelyFonts.apply(code, { family: fontFamily.value, weight: fontWeight.value, style: fontStyle.value }, target);
      CodelyFonts.load(fontFamily.value, [fontWeight.value + (fontStyle.value === 'italic' ? 'i' : '')]);
      var recent = fontList('codely-font-recent').filter(function (name) { return name !== fontFamily.value; }); recent.unshift(fontFamily.value); saveFontList('codely-font-recent', recent);
      showLang(); st.refresh(); persist(); hist = hist.slice(0, hi + 1); hist.push(clone(code)); hi = hist.length - 1; ctrlBase = null; reanalyze(true); CX.notify(fontFamily.value + ' applied to ' + target);
    };
    refreshFonts();

    $('[data-reset]', root).onclick = function () {
      CX.confirm('Reset the code?', src.kind === 'project' ? 'The editor goes back to the last saved version. Saved versions are not touched.' : src.kind === 'library' ? 'The editor goes back to the library original.' : 'The editor goes back to where this session started.', 'Reset').then(function (ok) {
        if (!ok) return; ctrlBase = null; setCode(original, 'Code reset'); hist.push(clone(code)); hi = hist.length - 1; reanalyze(true);
      });
    };
    $('[data-copy]', root).onclick = function () { CX.copy(CodelyConvert.allInOne(code), 'Code').then(function (done) { if (done && src.componentId) { CX.store.bump(src.componentId, 'copy'); CX.recordRecentCopy(src.componentId); } }); };
    $('[data-zip]', root).onclick = function () { CX.exportZip(Object.assign({ name: src.name || 'component' }, code), ['html', 'react', 'tsx', 'next', 'systeme'], rec ? rec.accessibility : null); };
    $$('[data-ai]', root).forEach(function (b) { b.onclick = function () { CX.aiHandoff = { code: clone(code), name: src.name }; location.hash = '#ai?mode=' + b.getAttribute('data-ai') + '&from=playground'; }; });

    var sv = $('[data-save]', root);
    if (sv) sv.onclick = function () {
      CX.prompt('Save version', 'Version label', 'Edited in Playground', 'Save version', 'Earlier versions stay in history; you can restore any of them.').then(function (label) {
        if (!label) return;
        try { CX.store.saveVersion(src.project.id, src.item.id, code, label); original = clone(code); dirty = false; CX.notify('Version saved'); CX.mascotEvent('celebrate'); } catch (e) { err(e); }
      });
    };
    var sto = $('[data-saveto]', root);
    if (sto) sto.onclick = function () { CX.projectMenu(sto, { componentId: src.componentId, name: src.name || 'Untitled component', layout: src.layout, code: code, source: src.kind === 'library' ? 'library' : 'custom', label: 'Saved from Playground' }); };
    var dup = $('[data-dup]', root);
    if (dup) dup.onclick = function () { try { var c = CX.store.duplicateItem(src.project.id, src.item.id); CX.store.saveVersion(src.project.id, c.id, code, 'Duplicated with current edits'); CX.notify('Duplicated as "' + c.name + '"'); location.hash = '#playground?project=' + src.project.id + '&item=' + c.id; } catch (e) { err(e); } };
    var vb = $('[data-versions]', root);
    if (vb) vb.onclick = function () { versionsDialog(src.project.id, src.item.id, function (c) { ctrlBase = null; original = clone(c); setCode(c, 'Version restored'); hist.push(clone(c)); hi = hist.length - 1; reanalyze(true); }); };

    $('[data-a11y]', root).appendChild(CX.a11yPanel(function () { return CX.codeFor(null, code); }, src.layout));
    /* leaving with unsaved project edits */
    function beforeUnload(e) { if (dirty && src.kind === 'project') { e.preventDefault(); e.returnValue = ''; } }
    window.addEventListener('beforeunload', beforeUnload);
    window.addEventListener('hashchange', function off() { window.removeEventListener('beforeunload', beforeUnload); window.removeEventListener('hashchange', off); if (dirty && src.kind === 'project') CX.notify('You left "' + src.item.name + '" with unsaved edits. Saved versions are unchanged.', 'info'); });

    showLang(); st.refresh(); reanalyze(true);
  };

  function versionsDialog(pid, iid, onRestore) {
    var it = CX.store.item(pid, iid);
    var d = CX.dialog({ title: 'Versions of ' + it.name, size: 'wide', actions: [{ label: 'Close' }] });
    function render() {
      it = CX.store.item(pid, iid);
      d.body.innerHTML = '<p class="cx-hint" style="margin:0 0 12px">Up to ' + CX.store.LIMITS.versions + ' versions are kept. Restoring creates a new version, so nothing is lost.</p><div class="cx-stack">' + it.versions.map(function (v, i) {
        return '<div class="cx-panel cx-row" style="justify-content:space-between"><div><b>' + esc(v.label) + '</b>' + (i === 0 ? ' <span class="cx-badge pri">Current</span>' : '') + '<div class="cx-hint">' + esc(U.fmtDate(v.at)) + ' · ' + (v.code.html.length + v.code.css.length + v.code.js.length) + ' characters</div></div><div class="cx-row"><button type="button" class="btn xs" data-pv="' + v.id + '">' + icon('eye') + 'Preview</button>' + (i === 0 ? '' : '<button type="button" class="btn xs pri" data-rs="' + v.id + '">' + icon('history') + 'Restore</button>') + '</div></div>';
      }).join('') + '</div>';
      $$('[data-pv]', d.body).forEach(function (b) { b.onclick = function () { var v = it.versions.filter(function (x) { return x.id === b.getAttribute('data-pv'); })[0]; var pd = CX.dialog({ title: v.label, size: 'wide', footer: false }); var s = CX.stage({ getCode: function () { return CX.codeFor(null, v.code); }, layout: it.layout, noExpand: true, compact: true, height: 380 }); pd.body.appendChild(s); s.refresh(); }; });
      $$('[data-rs]', d.body).forEach(function (b) { b.onclick = function () { try { var x = CX.store.restoreVersion(pid, iid, b.getAttribute('data-rs')); CX.notify('Version restored'); if (onRestore) onRestore(x.code); render(); } catch (e) { err(e); } }; });
    }
    render();
  }
  CX.versionsDialog = versionsDialog;

  /* ================= DASHBOARD ================= */
  V.dashboard = function (root) {
    CX.setMeta('Dashboard', 'Your Codely workspace: projects, collections, favorites, brand kits and recent AI work.');
    var s = CX.store, ps = s.projects(), favs = s.favorites().filter(function (id) { return CX.reg.byId[id]; }), hist = s.aiHistory();
    root.innerHTML = '<div class="cx-page"><div class="cx-head"><div><span class="cx-eyebrow">Workspace</span><h1>Dashboard</h1><p>Pick up where you left off.</p></div><div class="cx-row"><button type="button" class="btn" data-np>' + icon('plus') + 'New project</button><a class="btn" href="#playground">' + icon('code') + 'Playground</a><a class="btn pri" href="#ai">' + icon('spark') + 'AI Studio</a></div></div>' + localNote() +
      continueCard(ps) +
      '<h2 class="cx-dash-h">On this device</h2><div class="cx-dash-stats" role="list">' + [['folder', 'Projects', ps.length, '#projects'], ['layers', 'Collections', s.collections().length, '#collections'], ['star', 'Favorites', favs.length, '#favorites'], ['palette', 'Brand kits', s.brandKits().length, '#brand-kits'], ['spark', 'AI results', hist.length, '#ai']].map(function (x) {
        return '<a class="cx-stat" role="listitem" href="' + x[3] + '"><span class="cx-stat-ic">' + icon(x[0]) + '</span><span class="cx-stat-n">' + x[2] + '</span><span class="cx-stat-l">' + x[1] + '</span></a>';
      }).join('') + '<a class="cx-stat cx-stat-lib" role="listitem" href="#components"><span class="cx-stat-ic">' + icon('grid') + '</span><span class="cx-stat-n">' + CX.reg.list.length.toLocaleString() + '</span><span class="cx-stat-l">Components in the library</span></a></div>' +
      '<section class="cx-section"><div class="cx-row" style="justify-content:space-between"><h2>Recent projects on this device</h2><a href="#projects">All projects</a></div><div class="cx-grid cx-mt-s" style="--min:260px" data-rp></div></section>' +
      '<section class="cx-section"><div class="cx-row" style="justify-content:space-between"><h2>Favorites</h2><a href="#favorites">All favorites</a></div><div class="cx-results grid cx-mt-s" data-fv></div></section>' +
      '<section class="cx-section"><h2>Recent AI work on this device</h2><div class="cx-hist cx-mt-s" data-ah></div></section>' + CX.footer() + '</div>';
    $('[data-np]', root).onclick = function () { CX.newProject(function (p) { location.hash = '#projects/' + p.id; }); };
    var rp = $('[data-rp]', root);
    if (!ps.length) rp.appendChild(empty('No projects on this device yet', 'Device-local projects hold the components and pages you are building, with version history.', '<button type="button" class="btn pri" data-np2>' + icon('plus') + 'Create your first project</button>', 'pointing-right'));
    ps.slice(0, 6).forEach(function (p) { rp.appendChild(projectCard(p)); });
    var np2 = $('[data-np2]', root); if (np2) np2.onclick = $('[data-np]', root).onclick;
    var fv = $('[data-fv]', root);
    if (!favs.length) fv.appendChild(empty('No favorites yet', 'Tap the star on any component to keep it here.', '<a class="btn" href="#components">Browse components</a>', 'idle'));
    favs.slice(-4).reverse().forEach(function (id) { fv.appendChild(CX.card(CX.reg.byId[id])); });
    var ah = $('[data-ah]', root);
    ah.innerHTML = hist.length ? hist.slice(0, 6).map(function (h) { return '<button type="button" data-h="' + esc(h.id) + '"><b>' + esc(h.result && h.result.title || h.mode) + '</b><small>' + esc(h.mode) + ' · ' + esc(U.ago(h.at)) + '</small></button>'; }).join('') : '<p class="cx-muted">No AI results saved on this device yet. Results you generate in AI Studio appear here.</p>';
    $$('[data-h]', ah).forEach(function (b) { b.onclick = function () { location.hash = '#ai?history=' + encodeURIComponent(b.getAttribute('data-h')); }; });
  };
  /* Continue card: the most recently updated device-local project, or a first step when there is none. */
  function continueCard(ps) {
    var p = ps.slice().sort(function (a, b) { return String(b.updatedAt).localeCompare(String(a.updatedAt)); })[0];
    if (!p) return '<div class="cx-continue"><div><span class="cx-eyebrow">Start here</span><h2>Build your first page</h2><p>Pick a component, adjust it in the Playground, then save it to a project.</p></div><div class="cx-row"><a class="btn pri" href="#components">' + icon('grid') + 'Browse components</a><a class="btn" href="#templates">' + icon('layers') + 'Start from a template</a></div></div>';
    var last = p.items.slice().sort(function (a, b) { return String(b.updatedAt).localeCompare(String(a.updatedAt)); })[0];
    return '<div class="cx-continue"><div><span class="cx-eyebrow">Continue</span><h2>' + esc(p.name) + '</h2><p>' + p.items.length + ' item' + (p.items.length === 1 ? '' : 's') + ' · updated ' + esc(U.ago(p.updatedAt)) + (last ? ' · last edited ' + esc(last.name) : '') + '</p></div><div class="cx-row">' + (last ? '<a class="btn pri" href="#playground?project=' + p.id + '&item=' + last.id + '">' + icon('code') + 'Resume editing</a>' : '') + '<a class="btn" href="#projects/' + p.id + '">' + icon('folder') + 'Open project</a></div></div>';
  }
  function projectCard(p) {
    var a = el('a', { class: 'cx-card hoverable', href: '#projects/' + p.id, style: 'text-decoration:none;color:inherit;display:flex;flex-direction:column;gap:6px' });
    a.innerHTML = '<div class="cx-row" style="justify-content:space-between"><h3 style="margin:0">' + esc(p.name) + '</h3>' + icon('folder') + '</div><p class="cx-muted" style="margin:0;font-size:14px">' + (p.description ? esc(p.description) : p.items.length + ' item' + (p.items.length === 1 ? '' : 's')) + '</p><div class="cx-row"><span class="cx-badge">' + p.items.length + ' items</span><span class="cx-badge">' + (p.visibility === 'link' ? 'Link sharing' : 'Private') + '</span><span class="cx-hint cx-right">Updated ' + esc(U.ago(p.updatedAt)) + '</span></div>';
    return a;
  }

  /* ================= PROJECTS ================= */
  V.projects = function (root, r) {
    if (r.sub) return projectDetail(root, r.sub);
    CX.setMeta('Projects', 'Group components and pages into projects with version history, brand kits and ZIP export.');
    var ps = CX.store.projects();
    root.innerHTML = '<div class="cx-page"><div class="cx-head"><div><span class="cx-eyebrow">Workspace</span><h1>Projects</h1><p>Save components and pages together, keep versions, apply a brand kit and export everything at once.</p></div><button type="button" class="btn pri" data-np>' + icon('plus') + 'New project</button></div>' + localNote() + '<div class="cx-grid cx-mt" style="--min:280px" data-list></div></div>';
    var list = $('[data-list]', root);
    $('[data-np]', root).onclick = function () { CX.newProject(function (p) { location.hash = '#projects/' + p.id; }); };
    if (!ps.length) { list.style.display = 'block'; list.appendChild(empty('No projects yet', 'Create a project, then add components from the library, the Playground or AI Studio.', '<button type="button" class="btn pri" data-np2>' + icon('plus') + 'New project</button><a class="btn" href="#components">Browse components</a>', 'pointing-right')); $('[data-np2]', root).onclick = $('[data-np]', root).onclick; }
    ps.forEach(function (p) { list.appendChild(projectCard(p)); });
  };

  function projectDetail(root, id) {
    var p; try { p = CX.store.project(id); } catch (e) { return V['404'](root); }
    CX.setMeta(p.name + ' (project)', 'A Codely project.');
    var kits = CX.store.brandKits();
    root.innerHTML = '<div class="cx-page"><nav class="cx-crumbs" aria-label="Breadcrumb"><a href="#projects">Projects</a><span aria-hidden="true">/</span><span aria-current="page">' + esc(p.name) + '</span></nav>' +
      '<div class="cx-head"><div><h1>' + esc(p.name) + '</h1><p>' + p.items.length + ' item' + (p.items.length === 1 ? '' : 's') + ' · created ' + esc(U.fmtDate(p.createdAt)) + '</p></div><div class="cx-row">' +
      '<button type="button" class="btn sm" data-rn>' + icon('edit') + 'Rename</button><button type="button" class="btn sm" data-share>' + icon('share') + 'Share</button><button type="button" class="btn sm" data-zip' + (p.items.length ? '' : ' disabled') + '>' + icon('download') + 'Export ZIP</button><button type="button" class="btn sm danger" data-del>' + icon('trash') + 'Delete</button></div></div>' +
      '<div class="cx-grid" style="--min:260px"><div class="cx-card"><h2 style="font-size:16px">Add to this project</h2><div class="cx-row cx-mt-s"><a class="btn xs" href="#components">' + icon('grid') + 'From library</a><button type="button" class="btn xs" data-blank>' + icon('code') + 'Blank component</button><a class="btn xs" href="#ai?project=' + p.id + '">' + icon('spark') + 'With AI</a></div></div>' +
      '<div class="cx-card"><h2 style="font-size:16px">Brand kit</h2><div class="cx-row cx-mt-s"><label class="cx-sr" for="cx-pk">Project brand kit</label><select class="cx-select" id="cx-pk" style="flex:1"><option value="">None</option>' + kits.map(function (k) { return '<option value="' + k.id + '"' + (p.brandKit === k.id ? ' selected' : '') + '>' + esc(k.name) + '</option>'; }).join('') + '</select><button type="button" class="btn xs" data-applykit' + (p.brandKit && p.items.length ? '' : ' disabled') + '>Apply to all</button></div>' + (kits.length ? '' : '<p class="cx-hint cx-mt-s" style="margin-bottom:0"><a href="#brand-kits?new=1">Create a brand kit</a> to use it here.</p>') + '</div>' +
      '<div class="cx-card"><h2 style="font-size:16px">Visibility</h2><div class="cx-seg cx-mt-s" role="group" aria-label="Visibility"><button type="button" data-vis="private" aria-pressed="' + (p.visibility !== 'link') + '">Private</button><button type="button" data-vis="link" aria-pressed="' + (p.visibility === 'link') + '">Anyone with link</button></div><p class="cx-hint cx-mt-s" style="margin-bottom:0">Share links carry a read-only copy of the code inside the link itself. Nothing is uploaded.</p></div></div>' +
      '<section class="cx-section"><h2>Items</h2><div class="cx-stack cx-mt-s" data-items></div></section></div>';
    var box = $('[data-items]', root);
    function rerender() { projectDetail(root, id); }
    if (!p.items.length) box.appendChild(empty('This project is empty', 'Add a component from the library, start a blank one, or generate one with AI.', '<a class="btn pri" href="#components">Browse components</a>', 'pointing-down'));
    p.items.forEach(function (it, i) {
      var row = el('div', { class: 'cx-card cx-row', style: 'justify-content:space-between;align-items:center' });
      row.innerHTML = '<div style="min-width:0"><h3 style="margin:0"><a href="#playground?project=' + p.id + '&item=' + it.id + '">' + esc(it.name) + '</a></h3><div class="cx-hint">' + esc(it.source === 'library' ? 'From library' : it.source === 'ai' ? 'Made with AI' : 'Custom') + ' · ' + it.versions.length + ' version' + (it.versions.length === 1 ? '' : 's') + ' · updated ' + esc(U.ago(it.updatedAt)) + '</div></div>' +
        '<div class="cx-row"><a class="btn xs pri" href="#playground?project=' + p.id + '&item=' + it.id + '">' + icon('code') + 'Edit</a><button type="button" class="btn xs" data-v>' + icon('history') + 'Versions</button>' +
        '<button type="button" class="cx-iconbtn" data-up aria-label="Move ' + esc(it.name) + ' up"' + (i === 0 ? ' disabled' : '') + '>' + icon('up') + '</button><button type="button" class="cx-iconbtn" data-dn aria-label="Move ' + esc(it.name) + ' down"' + (i === p.items.length - 1 ? ' disabled' : '') + '>' + icon('down') + '</button>' +
        '<button type="button" class="cx-iconbtn" data-more aria-label="More actions for ' + esc(it.name) + '" aria-haspopup="menu" aria-expanded="false">' + icon('list') + '</button></div>';
      $('[data-v]', row).onclick = function () { versionsDialog(p.id, it.id, rerender); };
      $('[data-up]', row).onclick = function () { CX.store.moveItem(p.id, it.id, -1); rerender(); };
      $('[data-dn]', row).onclick = function () { CX.store.moveItem(p.id, it.id, 1); rerender(); };
      $('[data-more]', row).onclick = function () {
        CX.menu(this, [
          { label: 'Rename', icon: 'edit', fn: function () { CX.prompt('Rename item', 'Name', it.name, 'Rename').then(function (n) { if (n) try { CX.store.renameItem(p.id, it.id, n); rerender(); } catch (e) { err(e); } }); } },
          { label: 'Duplicate', icon: 'dup', fn: function () { try { CX.store.duplicateItem(p.id, it.id); CX.notify('Duplicated'); rerender(); } catch (e) { err(e); } } },
          { label: 'Copy code', icon: 'copy', fn: function () { CX.copy(CodelyConvert.allInOne(it.code), 'Code'); } },
          { label: 'Share read-only link', icon: 'share', fn: function () { shareLink({ t: 'item', n: it.name, l: it.layout, c: it.code }); } },
          '-',
          { label: 'Remove from project', icon: 'trash', fn: function () { CX.confirm('Remove "' + it.name + '"?', 'This removes the item and its ' + it.versions.length + ' saved version(s) from the project. This cannot be undone.', 'Remove', true).then(function (ok) { if (ok) { CX.store.removeItem(p.id, it.id); CX.notify('Removed'); rerender(); } }); } }
        ]);
      };
      box.appendChild(row);
    });
    $('[data-rn]', root).onclick = function () { CX.prompt('Rename project', 'Project name', p.name, 'Rename').then(function (n) { if (n) try { CX.store.renameProject(p.id, n); rerender(); } catch (e) { err(e); } }); };
    $('[data-del]', root).onclick = function () { CX.confirm('Delete "' + p.name + '"?', 'This deletes the project and all ' + p.items.length + ' item(s) with their versions from this browser. Export a ZIP first if you want a copy. This cannot be undone.', 'Delete project', true).then(function (ok) { if (ok) { CX.store.deleteProject(p.id); CX.notify('Project deleted', 'info'); location.hash = '#projects'; } }); };
    $('[data-blank]', root).onclick = function () { try { var it = CX.store.addItem(p.id, { name: 'Untitled component', code: STARTER.code, source: 'custom' }); location.hash = '#playground?project=' + p.id + '&item=' + it.id; } catch (e) { err(e); } };
    $('#cx-pk', root).onchange = function () { try { CX.store.setProjectKit(p.id, this.value || null); rerender(); CX.notify(this.value ? 'Brand kit set' : 'Brand kit removed', 'info'); } catch (e) { err(e); } };
    $('[data-applykit]', root).onclick = function () {
      var kit = CX.store.brandKit(p.brandKit);
      CX.confirm('Apply "' + kit.name + '" to all items?', 'Each item gets a new version with the brand colours, fonts and radius. Current versions stay in history.', 'Apply brand kit').then(function (ok) {
        if (!ok) return;
        p.items.forEach(function (it) { CX.store.saveVersion(p.id, it.id, CodelyBrand.applyToCode(it.code, kit), 'Brand kit: ' + kit.name); });
        CX.notify('Brand kit applied to ' + p.items.length + ' item(s)'); rerender();
      });
    };
    $$('[data-vis]', root).forEach(function (b) { b.onclick = function () { try { CX.store.setProjectVisibility(p.id, b.getAttribute('data-vis')); rerender(); } catch (e) { err(e); } }; });
    $('[data-share]', root).onclick = function () {
      if (p.visibility !== 'link') { CX.notify('Set visibility to "Anyone with link" first. The project is private.', 'info'); return; }
      shareLink({ t: 'project', n: p.name, items: p.items.map(function (it) { return { n: it.name, l: it.layout, c: it.code }; }) });
    };
    $('[data-zip]', root).onclick = function () {
      var files = [], base = CodelyConvert.kebab(p.name);
      files.push({ path: base + '/project.json', content: JSON.stringify({ app: 'codely', name: p.name, exportedAt: new Date().toISOString(), items: p.items.map(function (it) { return { name: it.name, layout: it.layout, source: it.source, componentId: it.componentId, versions: it.versions.length }; }) }, null, 2) });
      p.items.forEach(function (it, i) {
        var dir = base + '/' + String(i + 1).padStart(2, '0') + '-' + CodelyConvert.kebab(it.name);
        ['html', 'react', 'next'].forEach(function (f) { var out = CodelyConvert.build(f, CX.fmt(Object.assign({ name: it.name }, it.code))); if (out) out.files.forEach(function (x) { files.push({ path: dir + '/' + f + '/' + x.path, content: x.content }); }); });
      });
      files.push({ path: base + '/README.md', content: '# ' + p.name + '\n\nExported from Codely on ' + new Date().toLocaleDateString() + '.\n\nEach numbered folder holds one item in three formats:\n\n- `html/` plain HTML, CSS and JavaScript\n- `react/` a React component (CSS in its own file)\n- `next/` a Next.js App Router page\n\n`project.json` lists the items in order.\n' });
      CX.downloadZip(base + '.zip', files);
    };
  }

  /* ================= SHARE (read-only, data in the link) ================= */
  function b64e(s) { var b = new TextEncoder().encode(s), bin = ''; for (var i = 0; i < b.length; i++) bin += String.fromCharCode(b[i]); return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function b64d(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; var bin = atob(s), b = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i); return new TextDecoder().decode(b); }
  function shareLink(data) {
    var enc = b64e(JSON.stringify(data));
    if (enc.length > 60000) { CX.notify('Too large for a share link. Export a ZIP instead.', 'error'); return; }
    var url = location.href.split('#')[0] + '#share/' + enc;
    CX.copy(url, 'Share link');
  }
  CX.shareLink = shareLink;
  V.share = function (root, r) {
    var data = null;
    try { data = JSON.parse(b64d(r.path.slice(6))); } catch (e) {}
    if (!data || (data.t !== 'item' && data.t !== 'project')) { CX.setMeta('Share link'); root.innerHTML = '<div class="cx-page"></div>'; $('.cx-page', root).appendChild(empty('This share link is broken', 'It may have been cut off when it was copied. Ask for the link again.', '<a class="btn" href="#home">Go home</a>', 'confused')); return; }
    var items = data.t === 'item' ? [{ n: data.n, l: data.l, c: data.c }] : (data.items || []);
    CX.setMeta(String(data.n || 'Shared') + ' (shared)', 'A read-only Codely share.');
    root.innerHTML = '<div class="cx-page"><div class="cx-head"><div><span class="cx-eyebrow">Shared · read-only</span><h1>' + esc(data.n || 'Shared component') + '</h1><p>Someone shared this from Codely. You are viewing a copy; open it in the Playground to make your own.</p></div></div><div class="cx-stack" data-items></div></div>';
    var box = $('[data-items]', root);
    items.slice(0, 50).forEach(function (it) {
      var c = codeOf(it.c), sec = el('section', { class: 'cx-card cx-stack' });
      sec.innerHTML = '<div class="cx-row" style="justify-content:space-between"><h2 style="font-size:18px">' + esc(it.n || 'Component') + '</h2><button type="button" class="btn sm pri" data-open>' + icon('code') + 'Open a copy in Playground</button></div><div data-st></div><div data-cv></div>';
      var s = CX.stage({ getCode: function () { return CX.codeFor(null, c); }, layout: it.l, title: 'Preview of ' + (it.n || 'shared component'), height: 360 });
      $('[data-st]', sec).appendChild(s); s.refresh();
      $('[data-cv]', sec).appendChild(CX.codeViewer([{ path: 'index.html', content: c.html }, { path: 'style.css', content: c.css }, { path: 'script.js', content: c.js }].filter(function (f) { return f.content; })));
      $('[data-open]', sec).onclick = function () { CX.openInPlayground({ name: it.n, code: c, layout: it.l }); };
      box.appendChild(sec);
    });
  };

  /* ================= COLLECTIONS ================= */
  function curated() { return ((CX.API && CX.API.COLS_FULL) || []).map(function (c) { return { id: c.k, name: c.n, description: c.desc, color: c.color, items: c.items.filter(function (id) { return CX.reg.byId[id]; }), curated: true }; }); }
  V.collections = function (root, r) {
    if (r.sub) return collectionDetail(root, r.sub);
    CX.setMeta('Collections', 'Curated component packs and your own collections.');
    var mine = CX.store.collections(), cur = curated();
    root.innerHTML = '<div class="cx-page"><div class="cx-head"><div><span class="cx-eyebrow">Workspace</span><h1>Collections</h1><p>Lists of components you want to keep together, plus packs curated by the Codely team.</p></div><button type="button" class="btn pri" data-nc>' + icon('plus') + 'New collection</button></div>' +
      '<section><h2>Your collections</h2><div class="cx-grid cx-mt-s" style="--min:260px" data-mine></div></section><section class="cx-section"><h2>Curated packs</h2><div class="cx-grid cx-mt-s" style="--min:260px" data-cur></div></section></div>';
    $('[data-nc]', root).onclick = function () { CX.newCollection(function (c) { location.hash = '#collections/' + c.id; }); };
    var m = $('[data-mine]', root);
    if (!mine.length) { m.style.display = 'block'; m.appendChild(empty('No collections yet', 'Use "Save to collection" on any component page, or create one here.', '<button type="button" class="btn" data-nc2>' + icon('plus') + 'New collection</button>', 'idle')); $('[data-nc2]', root).onclick = $('[data-nc]', root).onclick; }
    mine.forEach(function (c) { m.appendChild(colCard(c)); });
    cur.forEach(function (c) { $('[data-cur]', root).appendChild(colCard(c)); });
  };
  function colCard(c) {
    return el('a', { class: 'cx-card hoverable', href: '#collections/' + c.id, style: 'text-decoration:none;color:inherit;display:flex;flex-direction:column;gap:6px' },
      '<div class="cx-row" style="justify-content:space-between"><h3 style="margin:0">' + esc(c.name) + '</h3>' + (c.curated ? '<span class="cx-badge vio">Curated</span>' : (c.public ? '<span class="cx-badge">Shareable</span>' : '<span class="cx-badge">Private</span>')) + '</div><p class="cx-muted" style="margin:0;font-size:14px">' + esc(c.description || 'Your collection') + '</p><span class="cx-badge" style="align-self:flex-start">' + c.items.length + ' components</span>');
  }
  function collectionDetail(root, id) {
    var c = curated().filter(function (x) { return x.id === id; })[0], mine = false;
    if (!c) { try { c = CX.store.collection(id); mine = true; } catch (e) { return V['404'](root); } }
    CX.setMeta(c.name + ' (collection)', c.description || 'A Codely collection.');
    var ids = c.items.filter(function (x) { return CX.reg.byId[x]; });
    root.innerHTML = '<div class="cx-page"><nav class="cx-crumbs" aria-label="Breadcrumb"><a href="#collections">Collections</a><span aria-hidden="true">/</span><span aria-current="page">' + esc(c.name) + '</span></nav><div class="cx-head"><div><h1>' + esc(c.name) + '</h1><p>' + esc(c.description || '') + ' ' + ids.length + ' components.</p></div><div class="cx-row">' +
      (mine ? '<button type="button" class="btn sm" data-rn>' + icon('edit') + 'Rename</button><button type="button" class="btn sm" data-share>' + icon('share') + 'Share</button><button type="button" class="btn sm danger" data-del>' + icon('trash') + 'Delete</button>' : '<button type="button" class="btn sm" data-copyc>' + icon('dup') + 'Copy to my collections</button>') + '</div></div><div class="cx-results grid" data-list></div></div>';
    var list = $('[data-list]', root);
    if (!ids.length) list.appendChild(empty('Nothing in here yet', 'Open any component and choose "Save to collection".', '<a class="btn pri" href="#components">Browse components</a>', 'pointing-down'));
    ids.forEach(function (x) {
      var card = CX.card(CX.reg.byId[x]);
      if (mine) { var b = el('button', { type: 'button', class: 'cx-iconbtn', 'aria-label': 'Remove ' + CX.reg.byId[x].name + ' from collection' }, icon('close')); b.onclick = function () { CX.store.removeFromCollection(c.id, x); CX.notify('Removed', 'info'); collectionDetail(root, id); }; $('.cx-acts', card).appendChild(b); }
      list.appendChild(card);
    });
    if (mine) {
      $('[data-rn]', root).onclick = function () { CX.prompt('Rename collection', 'Name', c.name, 'Rename').then(function (n) { if (n) try { CX.store.renameCollection(c.id, n); collectionDetail(root, id); } catch (e) { err(e); } }); };
      $('[data-del]', root).onclick = function () { CX.confirm('Delete "' + c.name + '"?', 'The collection is removed. The components stay in the library.', 'Delete', true).then(function (ok) { if (ok) { CX.store.deleteCollection(c.id); location.hash = '#collections'; } }); };
      $('[data-share]', root).onclick = function () { CX.store.setCollectionPublic(c.id, true); CX.copy(location.href.split('#')[0] + '#components?ids=' + ids.join(','), 'Share link'); };
    } else $('[data-copyc]', root).onclick = function () { try { var n = CX.store.createCollection(c.name + ' (copy)', c.description); ids.forEach(function (x) { CX.store.addToCollection(n.id, x); }); CX.notify('Copied to your collections'); location.hash = '#collections/' + n.id; } catch (e) { err(e); } };
  }

  /* ================= FAVORITES ================= */
  V.favorites = function (root) {
    CX.setMeta('Favorites', 'Components you starred.');
    var ids = CX.store.favorites().filter(function (id) { return CX.reg.byId[id]; });
    root.innerHTML = '<div class="cx-page"><div class="cx-head"><div><span class="cx-eyebrow">Workspace</span><h1>Favorites</h1><p>' + ids.length + ' starred component' + (ids.length === 1 ? '' : 's') + '. Favorites are shared with the classic library view.</p></div>' + (ids.length ? '<button type="button" class="btn sm" data-tocol>' + icon('layers') + 'Save all as a collection</button>' : '') + '</div><div class="cx-results grid" data-list></div></div>';
    var list = $('[data-list]', root);
    if (!ids.length) list.appendChild(empty('No favorites yet', 'Tap the star on any component to keep it here.', '<a class="btn pri" href="#components">Browse components</a>', 'idle'));
    ids.slice().reverse().forEach(function (id) { list.appendChild(CX.card(CX.reg.byId[id])); });
    var tc = $('[data-tocol]', root);
    if (tc) tc.onclick = function () { CX.newCollection(function (c) { ids.forEach(function (x) { try { CX.store.addToCollection(c.id, x); } catch (e) {} }); location.hash = '#collections/' + c.id; }); };
  };

  /* ================= BRAND KITS ================= */
  var COLOR_FIELDS = [['primary', 'Primary'], ['secondary', 'Secondary'], ['accent', 'Accent'], ['background', 'Background'], ['surface', 'Surface'], ['text', 'Text'], ['muted', 'Muted text'], ['lightBackground', 'Light-mode background'], ['lightText', 'Light-mode text']];
  /* Eight original starter kits (founder item 10). Each one passes AA for text on background and surface. */
  var KIT_PRESETS = [
    { slug: 'codely-night', name: 'Codely Night', note: 'Lime on charcoal. The house style.', colors: { primary: '#B9F36B', secondary: '#A78BFA', accent: '#5EE7F5', background: '#151719', surface: '#1E2124', text: '#F5F5F0', muted: '#A3A9AE' }, fonts: { heading: 'Space Grotesk', body: 'Inter', code: 'JetBrains Mono' }, radius: 12, spacing: 'comfortable', shadow: 'soft', mode: 'dark' },
    { slug: 'paper-studio', name: 'Paper Studio', note: 'Warm off-white with ink and a terracotta accent.', colors: { primary: '#C2410C', secondary: '#1F2937', accent: '#0F766E', background: '#FAF7F2', surface: '#FFFFFF', text: '#1C1917', muted: '#57534E' }, fonts: { heading: 'Playfair Display', body: 'DM Sans', code: 'JetBrains Mono' }, radius: 6, spacing: 'spacious', shadow: 'none', mode: 'light' },
    { slug: 'harbor', name: 'Harbor', note: 'Calm navy and sea glass for trusted products.', colors: { primary: '#38BDF8', secondary: '#34D399', accent: '#FBBF24', background: '#0B1626', surface: '#13233A', text: '#E6EEF8', muted: '#9FB3C8' }, fonts: { heading: 'Manrope', body: 'Inter', code: 'JetBrains Mono' }, radius: 10, spacing: 'comfortable', shadow: 'soft', mode: 'dark' },
    { slug: 'orchard', name: 'Orchard', note: 'Fresh green and cream for food, health and local brands.', colors: { primary: '#15803D', secondary: '#B45309', accent: '#BE185D', background: '#FBFAF4', surface: '#FFFFFF', text: '#14210F', muted: '#4D5B45' }, fonts: { heading: 'DM Sans', body: 'DM Sans', code: 'JetBrains Mono' }, radius: 16, spacing: 'spacious', shadow: 'soft', mode: 'light' },
    { slug: 'signal', name: 'Signal', note: 'High-contrast black, white and signal red.', colors: { primary: '#EF4444', secondary: '#F5F5F5', accent: '#FACC15', background: '#0A0A0A', surface: '#171717', text: '#FAFAFA', muted: '#A3A3A3' }, fonts: { heading: 'Montserrat', body: 'Inter', code: 'JetBrains Mono' }, radius: 2, spacing: 'compact', shadow: 'strong', mode: 'dark' },
    { slug: 'lavender-lab', name: 'Lavender Lab', note: 'Soft violet for creative tools and communities.', colors: { primary: '#7C3AED', secondary: '#DB2777', accent: '#0891B2', background: '#F7F5FF', surface: '#FFFFFF', text: '#1E1B2E', muted: '#5B5675' }, fonts: { heading: 'Poppins', body: 'Inter', code: 'JetBrains Mono' }, radius: 14, spacing: 'comfortable', shadow: 'glow', mode: 'light' },
    { slug: 'ember', name: 'Ember', note: 'Amber glow on deep brown for events and launches.', colors: { primary: '#F59E0B', secondary: '#FB7185', accent: '#A3E635', background: '#1A1210', surface: '#261A16', text: '#FBEFE6', muted: '#C4ADA0' }, fonts: { heading: 'Space Grotesk', body: 'Manrope', code: 'JetBrains Mono' }, radius: 12, spacing: 'comfortable', shadow: 'glow', mode: 'dark' },
    { slug: 'ledger', name: 'Ledger', note: 'Quiet slate and blue for dashboards and finance.', colors: { primary: '#2563EB', secondary: '#0F172A', accent: '#16A34A', background: '#F8FAFC', surface: '#FFFFFF', text: '#0F172A', muted: '#475569' }, fonts: { heading: 'Inter', body: 'Inter', code: 'JetBrains Mono' }, radius: 8, spacing: 'compact', shadow: 'soft', mode: 'light' }
  ];
  function presetCard(p) {
    var c = p.colors;
    return '<a class="bk-preset" href="#brand-kits?new=1&preset=' + p.slug + '" style="--p:' + c.primary + ';--bg:' + c.background + ';--sf:' + c.surface + ';--tx:' + c.text + ';--mu:' + c.muted + ';--r:' + Math.min(p.radius, 16) + 'px">' +
      '<span class="bk-preset-demo" aria-hidden="true"><span class="bk-preset-card"><b style="font-family:\'' + p.fonts.heading + '\',sans-serif">Aa</b><i></i><i class="s"></i><span class="bk-preset-btn">Button</span></span></span>' +
      '<span class="bk-preset-meta"><b>' + esc(p.name) + '</b><small>' + esc(p.note) + '</small><span class="bk-preset-sw">' + ['primary', 'secondary', 'accent', 'background', 'text'].map(function (n) { return '<i style="background:' + c[n] + '"></i>'; }).join('') + '</span><small class="bk-preset-f">' + esc(p.fonts.heading) + ' / ' + esc(p.fonts.body) + '</small></span></a>';
  }
  V['brand-kits'] = function (root, r) {
    CX.setMeta('Brand kits', 'Store brand colours, fonts, radius and spacing. Apply them to components and export design tokens.');
    var kits = CX.store.brandKits(), active = CX.store.activeKit();
    if (r.q.new || r.q.edit) return kitEditor(root, r.q.edit ? kits.filter(function (k) { return k.id === r.q.edit; })[0] : null, KIT_PRESETS.filter(function (p) { return p.slug === r.q.preset; })[0]);
    root.innerHTML = '<div class="cx-page"><div class="cx-head"><div><span class="cx-eyebrow">Workspace</span><h1>Brand kits</h1><p>Set your brand once. The active kit appears as a variant on every component page, and projects can apply it to all their items.</p></div><a class="btn pri" href="#brand-kits?new=1">' + icon('plus') + 'New brand kit</a></div><section class="cx-section" style="margin-top:0"><h2 class="cx-dash-h" style="margin-top:0">Your kits</h2><div class="cx-grid" style="--min:300px" data-list></div></section><section class="cx-section"><div class="cx-row" style="justify-content:space-between;align-items:baseline"><h2>Start from a preset</h2><span class="cx-hint" style="margin:0">Eight original kits. Pick one, then change anything before you save.</span></div><div class="bk-presets cx-mt-s">' + KIT_PRESETS.map(presetCard).join('') + '</div></section></div>';
    var list = $('[data-list]', root);
    if (!kits.length) { list.style.display = 'block'; list.appendChild(empty('No brand kits yet', 'Start from one of the presets below, or set your own colours, fonts and logo.', '<a class="btn pri" href="#brand-kits?new=1">Create a brand kit</a>', 'pointing-down')); }
    kits.forEach(function (k) {
      var c = el('div', { class: 'cx-card cx-stack' });
      c.innerHTML = '<div class="cx-row" style="justify-content:space-between"><div class="cx-row">' + (k.logo ? '<img src="' + esc(k.logo) + '" alt="" style="width:32px;height:32px;object-fit:contain;border-radius:6px">' : '') + '<h3 style="margin:0">' + esc(k.name) + '</h3></div>' + (active && active.id === k.id ? '<span class="cx-badge pri">Active</span>' : '') + '</div>' +
        '<div class="cx-row" aria-label="Colours">' + Object.keys(k.colors).slice(0, 7).map(function (n) { return '<span title="' + esc(n + ' ' + k.colors[n]) + '" style="width:26px;height:26px;border-radius:50%;background:' + esc(k.colors[n]) + ';border:1px solid var(--c-border)"></span>'; }).join('') + '</div>' +
        '<div class="cx-row"><a class="btn xs" href="#brand-kits?edit=' + k.id + '">' + icon('edit') + 'Edit</a><button type="button" class="btn xs" data-act>' + (active && active.id === k.id ? 'Deactivate' : 'Set active') + '</button><button type="button" class="btn xs" data-exp aria-haspopup="menu" aria-expanded="false">' + icon('download') + 'Export</button><button type="button" class="btn xs danger" data-del>' + icon('trash') + 'Delete</button></div>';
      $('[data-act]', c).onclick = function () { CX.store.setActiveKit(active && active.id === k.id ? null : k.id); CX.notify(active && active.id === k.id ? 'No active brand kit' : '"' + k.name + '" is now active'); V['brand-kits'](root, r); };
      $('[data-exp]', c).onclick = function () { exportMenu(this, k); };
      $('[data-del]', c).onclick = function () { CX.confirm('Delete "' + k.name + '"?', 'Projects that use it keep their saved versions but lose the link to this kit.', 'Delete', true).then(function (ok) { if (ok) { CX.store.deleteBrandKit(k.id); V['brand-kits'](root, r); } }); };
      list.appendChild(c);
    });
  };
  function exportMenu(anchor, k) {
    var base = CodelyBrand.slug(k.name);
    CX.menu(anchor, [
      { label: 'CSS variables (.css)', icon: 'download', fn: function () { CX.download(base + '-tokens.css', CodelyBrand.toCSS(k)); } },
      { label: 'Design tokens (.json)', icon: 'download', fn: function () { CX.download(base + '-tokens.json', CodelyBrand.toJSON(k)); } },
      { label: 'Tailwind config (.js)', icon: 'download', fn: function () { CX.download(base + '-tailwind.config.js', CodelyBrand.toTailwind(k)); } },
      '-',
      { label: 'Copy CSS variables', icon: 'copy', fn: function () { CX.copy(CodelyBrand.toCSS(k), 'CSS variables'); } }
    ]);
  }
  function kitEditor(root, kit, preset) {
    var D = CodelyBrand.DEFAULTS;
    var k = kit ? clone(kit) : preset ? { name: preset.name, logo: '', colors: clone(preset.colors), fonts: clone(preset.fonts), radius: preset.radius, spacing: preset.spacing, shadow: preset.shadow, mode: preset.mode } : { name: '', logo: '', colors: { primary: D.primary, secondary: D.secondary, accent: D.accent, background: D.background, surface: D.surface, text: D.text, muted: D.muted }, fonts: { heading: 'Space Grotesk', body: 'Inter', code: 'JetBrains Mono' }, radius: 12, spacing: 'comfortable', shadow: 'soft', mode: 'dark' };
    var fontOptions = CodelyFonts.CATALOG.map(function (font) { return '<option value="' + esc(font.family) + '"></option>'; }).join('');
    var fontCategories = '<option value="">All categories</option>' + CodelyFonts.CATEGORIES.map(function (cat) { return '<option value="' + esc(cat) + '">' + esc(cat) + '</option>'; }).join('');
    CX.setMeta(kit ? 'Edit ' + kit.name : 'New brand kit');
    root.innerHTML = '<div class="cx-page"><nav class="cx-crumbs" aria-label="Breadcrumb"><a href="#brand-kits">Brand kits</a><span aria-hidden="true">/</span><span aria-current="page">' + (kit ? esc(kit.name) : 'New') + '</span></nav><div class="cx-head"><div><h1>' + (kit ? 'Edit brand kit' : 'New brand kit') + '</h1><p>' + (preset && !kit ? 'Starting from the ' + esc(preset.name) + ' preset. ' : '') + 'Changes preview live. Nothing is saved until you press Save.</p></div><div class="cx-row"><a class="btn" href="#brand-kits">Cancel</a><button type="button" class="btn pri" data-save>' + icon('save') + 'Save brand kit</button></div></div>' +
      '<div class="cx-split"><form class="cx-stack" data-form novalidate><div class="cx-card cx-stack"><div class="cx-field"><label for="bk-name">Brand name</label><input class="cx-input" id="bk-name" maxlength="80" required value="' + esc(k.name) + '"><span class="cx-hint" id="bk-err" role="alert" style="color:var(--c-error)"></span></div>' +
      '<div class="cx-field"><label for="bk-logo">Logo (PNG, JPG, SVG or WebP, up to 300 KB)</label><div class="cx-row"><input type="file" id="bk-logo" accept="image/png,image/jpeg,image/svg+xml,image/webp"><img data-logo alt="Logo preview" style="width:40px;height:40px;object-fit:contain;' + (k.logo ? '' : 'display:none') + '" src="' + esc(k.logo || '') + '"><button type="button" class="btn xs" data-nologo' + (k.logo ? '' : ' hidden') + '>Remove</button></div></div></div>' +
      '<div class="cx-card"><h2 style="font-size:16px;margin-bottom:10px">Colours</h2><div class="cx-grid" style="--min:200px">' + COLOR_FIELDS.map(function (f) { var v = k.colors[f[0]] || ''; return '<div class="cx-field"><label for="bk-' + f[0] + '">' + f[1] + '</label><div class="cx-color"><input type="color" data-c="' + f[0] + '" value="' + esc(v || D[f[0]]) + '" aria-label="' + f[1] + ' colour picker"><input class="cx-input" id="bk-' + f[0] + '" data-hex="' + f[0] + '" value="' + esc(v) + '" placeholder="' + (f[0] === 'primary' ? 'Required' : 'Optional') + '" maxlength="7" style="font-family:var(--font-code)"></div></div>'; }).join('') + '</div></div>' +
      '<div class="cx-card cx-stack"><div><h2 style="font-size:16px;margin-bottom:4px">Type and shape</h2><p class="cx-hint">Choose from the same 270-family open-source catalog used by Playground. Only selected fonts load in previews.</p></div><datalist id="bk-fonts">' + fontOptions + '</datalist><div class="cx-grid" style="--min:180px">' +
      [['heading', 'Heading font'], ['body', 'Body font'], ['code', 'Code font']].map(function (f) { return '<div class="cx-field"><label for="bk-f-' + f[0] + '">' + f[1] + '</label><input class="cx-input" id="bk-f-' + f[0] + '" data-font="' + f[0] + '" list="bk-fonts" value="' + esc(k.fonts[f[0]] || '') + '"></div>'; }).join('') +
      '<div class="cx-ctrl"><label for="bk-radius">Corner radius</label><output for="bk-radius">' + k.radius + 'px</output><input class="cx-range" type="range" id="bk-radius" min="0" max="32" value="' + k.radius + '"></div>' +
      sel('spacing', 'Spacing', [['compact', 'Compact'], ['comfortable', 'Comfortable'], ['spacious', 'Spacious']], k.spacing) + sel('shadow', 'Shadow', [['none', 'None'], ['soft', 'Soft'], ['strong', 'Strong'], ['glow', 'Glow']], k.shadow) + sel('mode', 'Mode', [['dark', 'Dark'], ['light', 'Light'], ['both', 'Dark and light']], k.mode) + '</div><details><summary>Browse font catalog</summary><div class="cx-stack cx-mt-s"><div class="cx-grid" style="--min:150px"><label class="cx-field">Search<input class="cx-input" data-kit-font-search placeholder="Search 270 families"></label><label class="cx-field">Category<select class="cx-select" data-kit-font-category>' + fontCategories + '</select></label><label class="cx-field">Results<select class="cx-select" data-kit-font-result></select></label><label class="cx-field">Apply to<select class="cx-select" data-kit-font-target><option value="heading">Heading</option><option value="body">Body</option><option value="code">Code</option></select></label></div><div class="cx-row"><button class="btn xs pri" type="button" data-kit-font-apply>Use selected font</button><span class="cx-hint" data-kit-font-meta></span></div></div></details></div></form>' +
      '<aside class="cx-stack"><div class="cx-card"><h2 style="font-size:16px;margin-bottom:10px">Preview</h2><iframe data-prev title="Brand kit preview" style="width:100%;height:360px;border:1px solid var(--c-border);border-radius:var(--radius-md)"></iframe></div><div class="cx-card"><h2 style="font-size:16px;margin-bottom:10px">Contrast</h2><div data-contrast></div></div></aside></div></div>';
    function sel(key, label, opts, v) { return '<div class="cx-field"><label for="bk-' + key + '">' + label + '</label><select class="cx-select" id="bk-' + key + '" data-s="' + key + '">' + opts.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === v ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div>'; }
    var form = $('[data-form]', root);
    function read() {
      k.name = $('#bk-name', root).value.trim();
      $$('[data-hex]', root).forEach(function (i) { var v = i.value.trim(); if (v && v[0] !== '#') v = '#' + v; if (v) k.colors[i.getAttribute('data-hex')] = v; else delete k.colors[i.getAttribute('data-hex')]; });
      $$('[data-font]', root).forEach(function (i) { k.fonts[i.getAttribute('data-font')] = i.value.trim(); });
      k.radius = +$('#bk-radius', root).value;
      $$('[data-s]', root).forEach(function (s) { k[s.getAttribute('data-s')] = s.value; });
    }
    function preview() {
      read();
      ['heading', 'body', 'code'].forEach(function (slot) { if (CodelyFonts.byFamily(k.fonts[slot])) CodelyFonts.load(k.fonts[slot]); });
      var ok = /^#[0-9a-f]{6}$/i, kk = clone(k); Object.keys(kk.colors).forEach(function (c) { if (!ok.test(kk.colors[c])) delete kk.colors[c]; });
      var t = CodelyBrand.tokens(kk), css = CodelyBrand.toCSS(Object.assign({ name: kk.name || 'Brand' }, kk)) +
        'body{background:var(--color-background);color:var(--color-text);font-family:var(--font-body);padding:20px;display:block!important}h3{font-family:var(--font-heading);margin:0 0 6px;font-size:20px}p{color:var(--color-muted);margin:0 0 14px;font-size:14px}' +
        '.card{background:var(--color-surface);border-radius:var(--radius-lg);padding:var(--space-5);box-shadow:var(--shadow-md);margin-bottom:14px}.btn{display:inline-block;padding:10px 18px;border-radius:var(--radius-md);background:var(--color-primary);color:var(--color-on-primary);font-weight:600;border:0;margin-right:8px}.btn.s{background:transparent;color:var(--color-text);border:1px solid var(--color-muted)}' +
        '.in{width:100%;padding:10px 12px;border-radius:var(--radius-md);border:1px solid var(--color-muted);background:var(--color-background);color:var(--color-text);margin-bottom:10px}.tag{display:inline-block;padding:3px 10px;border-radius:999px;background:var(--color-secondary);color:#111;font-size:12px;margin-right:6px}.tag.a{background:var(--color-accent)}';
      var html = '<div class="card">' + (k.logo ? '<img src="' + esc(k.logo) + '" alt="" style="height:28px;margin-bottom:10px">' : '') + '<h3>' + esc(k.name || 'Your brand') + '</h3><p>Body text in your brand fonts and muted colour.</p><button class="btn" type="button">Primary action</button><button class="btn s" type="button">Secondary</button></div><div class="card"><label for="e" style="font-size:13px">Email</label><input class="in" id="e" placeholder="you@example.com"><span class="tag">Secondary</span><span class="tag a">Accent</span></div>';
      CodelySandbox.mount($('[data-prev]', root), { html: html, css: css, js: '', layout: 'full', bg: t.color.background, fg: t.color.text });
      var rows = CodelyBrand.checks(kk);
      $('[data-contrast]', root).innerHTML = '<table class="cx-contrast"><thead><tr><th scope="col">Pair</th><th scope="col">Ratio</th><th scope="col">Result</th></tr></thead><tbody>' + rows.map(function (x) { return '<tr><td><span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:' + x.bg + ';border:1px solid var(--c-border);vertical-align:-1px"></span> ' + esc(x.pair) + '</td><td>' + x.ratio + ':1</td><td class="' + (x.pass ? 'cx-pass' : 'cx-fail') + '">' + (x.pass ? x.rating : 'Fails (needs ' + x.need + ':1)') + '</td></tr>'; }).join('') + '</tbody></table>';
    }
    var later = U.debounce(preview, 200);
    var kitFontSearch = $('[data-kit-font-search]', root), kitFontCategory = $('[data-kit-font-category]', root), kitFontResult = $('[data-kit-font-result]', root), kitFontMeta = $('[data-kit-font-meta]', root);
    function refreshKitFonts() {
      var found = CodelyFonts.search(kitFontSearch.value, kitFontCategory.value, 60);
      kitFontResult.innerHTML = found.length ? found.map(function (font) { return '<option value="' + esc(font.family) + '">' + esc(font.family + ' — ' + font.category) + '</option>'; }).join('') : '<option value="">No matching fonts</option>';
      var selected = CodelyFonts.byFamily(kitFontResult.value); kitFontMeta.innerHTML = selected ? '<a href="' + esc(selected.sourceUrl) + '" target="_blank" rel="noopener">Open-source font details</a>' : 'Try another search.';
    }
    kitFontSearch.oninput = U.debounce(refreshKitFonts, 120); kitFontCategory.onchange = refreshKitFonts; kitFontResult.onchange = refreshKitFonts;
    $('[data-kit-font-apply]', root).onclick = function () { var family = kitFontResult.value, target = $('[data-kit-font-target]', root).value; if (!family) return; $('[data-font="' + target + '"]', root).value = family; CodelyFonts.load(family); preview(); CX.notify(family + ' applied to ' + target + ' type'); };
    refreshKitFonts();
    form.addEventListener('input', function (e) {
      var t = e.target;
      if (t.hasAttribute('data-c')) { $('[data-hex="' + t.getAttribute('data-c') + '"]', root).value = t.value.toUpperCase(); }
      if (t.hasAttribute('data-hex') && /^#?[0-9a-f]{6}$/i.test(t.value.trim())) { $('[data-c="' + t.getAttribute('data-hex') + '"]', root).value = (t.value.trim()[0] === '#' ? '' : '#') + t.value.trim(); }
      if (t.id === 'bk-radius') t.parentNode.querySelector('output').textContent = t.value + 'px';
      later();
    });
    form.addEventListener('change', later);
    $('#bk-logo', root).onchange = function () {
      var f = this.files[0]; if (!f) return;
      if (f.size > 220000) { CX.notify('Logo is too large. Use an image under about 220 KB.', 'error'); this.value = ''; return; }
      var rd = new FileReader();
      rd.onload = function () { k.logo = rd.result; var im = $('[data-logo]', root); im.src = k.logo; im.style.display = ''; $('[data-nologo]', root).hidden = false; preview(); };
      rd.readAsDataURL(f);
    };
    $('[data-nologo]', root).onclick = function () { k.logo = ''; $('[data-logo]', root).style.display = 'none'; this.hidden = true; $('#bk-logo', root).value = ''; preview(); };
    $('[data-save]', root).onclick = function () {
      read();
      var errBox = $('#bk-err', root); errBox.textContent = '';
      try { var saved = CX.store.saveBrandKit(k); if (!CX.store.activeKit()) CX.store.setActiveKit(saved.id); CX.notify('Brand kit saved'); CX.mascotEvent('celebrate'); location.hash = '#brand-kits'; }
      catch (e) { errBox.textContent = e.message; if (/name/i.test(e.message)) { $('#bk-name', root).setAttribute('aria-invalid', 'true'); $('#bk-name', root).focus(); } else CX.notify(e.message, 'error'); }
    };
    preview();
  }

  /* ================= SETTINGS ================= */
  V.settings = function (root) {
    CX.setMeta('Settings', 'Theme, motion, data export and AI provider status.');
    var LAB = window.CL_LAB || {}, theme = document.documentElement.getAttribute('data-theme') || 'dark', motion = LAB.getMotion ? LAB.getMotion() || 'system' : 'system';
    root.innerHTML = '<div class="cx-page cx-narrow"><div class="cx-head"><div><span class="cx-eyebrow">Workspace</span><h1>Settings</h1><p>Preferences are stored in this browser.</p></div></div><div class="cx-stack">' +
      '<section class="cx-card cx-stack"><h2 style="font-size:18px">Appearance</h2><div class="cx-field"><span class="cx-label" id="st-th">Theme</span><div class="cx-seg" role="group" aria-labelledby="st-th">' + CX.THEMES.map(function (t) { return '<button type="button" data-th="' + t.k + '" aria-pressed="' + (t.k === theme) + '">' + esc(t.n) + '</button>'; }).join('') + '</div></div>' +
      '<div class="cx-field"><span class="cx-label" id="st-mo">Motion</span><div class="cx-seg" role="group" aria-labelledby="st-mo"><button type="button" data-mo="system" aria-pressed="' + (motion === 'system') + '">Follow system</button><button type="button" data-mo="reduce" aria-pressed="' + (motion === 'reduce') + '">Reduce</button><button type="button" data-mo="full" aria-pressed="' + (motion === 'full') + '">Full</button></div></div>' +
      '<div class="cx-row"><button type="button" class="btn sm" data-intro>' + icon('play') + 'Replay intro</button>' + (LAB.setSound ? '<button type="button" class="btn sm" data-sound aria-pressed="' + !!LAB.getSound() + '">Sound effects: ' + (LAB.getSound() ? 'on' : 'off') + '</button>' : '') + '</div>' + (LAB.setSoundVolume ? '<label class="cx-ctrl" for="st-sound-volume">Sound volume <output for="st-sound-volume">' + LAB.getSoundVolume() + '%</output><input class="cx-range" id="st-sound-volume" type="range" min="0" max="100" step="5" value="' + LAB.getSoundVolume() + '"></label>' : '') + '<p class="cx-hint">Sound is off by default and starts only after you opt in. Browser autoplay restrictions are respected.</p></section>' +
      '<section class="cx-card cx-stack"><h2 style="font-size:18px">AI provider</h2><div class="cx-provider" data-ai><span class="cx-spin"></span> Checking…</div><p class="cx-hint" style="margin:0">API keys are only ever set on the server in a <code>.env</code> file. Codely never asks for keys in the browser.</p></section>' +
      '<section class="cx-card cx-stack"><h2 style="font-size:18px">Your data</h2>' + localNote() + '<div class="cx-row"><button type="button" class="btn sm" data-exp>' + icon('download') + 'Export workspace (.json)</button><label class="btn sm" style="cursor:pointer">' + icon('upload') + 'Import workspace<input type="file" accept="application/json,.json" data-imp class="cx-sr"></label></div><p class="cx-hint" style="margin:0">Import adds projects, collections, brand kits and favorites. It never overwrites or deletes what you already have.</p>' +
      '<hr style="border:0;border-top:1px solid var(--c-border);width:100%"><div><h3 style="font-size:15px;color:var(--c-error)">Danger zone</h3><p class="cx-hint">Deletes every project, collection, brand kit, favorite and AI result in this browser.</p><button type="button" class="btn sm danger" data-clear>' + icon('trash') + 'Delete all local data</button></div></section>' +
      '<section class="cx-card cx-stack" data-settings-account aria-live="polite"><h2 style="font-size:18px">Account</h2><div class="cx-provider"><span class="cx-spin"></span> Checking your authenticated session…</div></section></div></div>';
    $$('[data-th]', root).forEach(function (b) { b.onclick = function () { CX.applyTheme(b.getAttribute('data-th')); $$('[data-th]', root).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); }; });
    $$('[data-mo]', root).forEach(function (b) { b.onclick = function () { var v = b.getAttribute('data-mo'); if (LAB.setMotion) LAB.setMotion(v === 'system' ? null : v); $$('[data-mo]', root).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); CX.notify('Motion: ' + b.textContent, 'info'); }; });
    $('[data-intro]', root).onclick = function () { if (LAB.replayBoot) LAB.replayBoot(); else CX.notify('Intro is not available', 'info'); };
    var sb = $('[data-sound]', root); if (sb) sb.onclick = function () { var on = !LAB.getSound(); LAB.setSound(on); sb.setAttribute('aria-pressed', String(on)); sb.textContent = 'Sound effects: ' + (on ? 'on' : 'off'); };
    var svl = $('#st-sound-volume', root); if (svl) svl.oninput = function () { LAB.setSoundVolume(svl.value); svl.parentNode.querySelector('output').textContent = LAB.getSoundVolume() + '%'; };
    var accountBox = $('[data-settings-account]', root);
    CX.auth.ready().then(function (user) {
      if (!accountBox.isConnected) return;
      if (!user) {
        accountBox.innerHTML = '<h2 style="font-size:18px">Account</h2><div class="cx-stack"><p class="cx-muted" style="margin:0"><b>Session status unavailable.</b> Codely could not confirm the current authenticated account. Your device-local workspace remains available.</p><a class="btn sm" href="#login">Open sign in</a><p class="cx-hint" style="margin:0">Full workspace sync and team sharing are unavailable.</p></div>';
        return;
      }
      var display = user.name ? '<b>' + esc(user.name) + '</b><span class="cx-hint">' + esc(user.email) + '</span>' : '<b>' + esc(user.email) + '</b>';
      var environment = CX.auth.dataEnvironment || {}, environmentLabel = environment.label || 'Unidentified local data';
      accountBox.innerHTML = '<h2 style="font-size:18px">Account</h2><div class="cx-row" style="justify-content:space-between"><div class="cx-stack" style="gap:3px">' + display + '<span class="cx-badge pri">Signed in · ' + esc(user.role || 'member') + '</span><span class="cx-hint">Data environment: <b>' + esc(environmentLabel) + '</b>' + (environment.shared ? ' · shared database' : ' · this computer') + '</span></div></div><div class="cx-row"><a class="btn sm" href="#account">' + icon('user') + 'Manage account</a>' + (user.role === 'admin' ? '<a class="btn sm" href="#admin">Admin console</a>' : '') + '<button type="button" class="btn sm" data-settings-signout>Sign out</button></div><p class="cx-hint" style="margin:0">Authentication and private Creator account copies are supported. Full workspace sync and team sharing are unavailable.</p>';
      $('[data-settings-signout]', accountBox).onclick = function () { CX.auth.signOut(); };
    }).catch(function () {
      if (accountBox.isConnected) accountBox.innerHTML = '<h2 style="font-size:18px">Account</h2><p class="cx-muted" style="margin:0">Session status unavailable. Check your connection and try again. Device-local workspace data is unchanged.</p>';
    });
    $('[data-exp]', root).onclick = function () { CX.download('codely-workspace-' + new Date().toISOString().slice(0, 10) + '.json', CX.store.exportWorkspace(), 'application/json'); };
    $('[data-imp]', root).onchange = function () {
      var f = this.files[0], inp = this; if (!f) return;
      if (f.size > 4000000) { CX.notify('That file is too large to import (4 MB max).', 'error'); inp.value = ''; return; }
      var rd = new FileReader(); rd.onload = function () { try { CX.store.importWorkspace(rd.result); CX.syncLegacyFavs(); CX.notify('Workspace imported'); } catch (e) { err(e); } inp.value = ''; }; rd.readAsText(f);
    };
    $('[data-clear]', root).onclick = function () {
      CX.confirm('Delete all local data?', 'Every project, collection, brand kit, favorite and AI result in this browser will be deleted. Export your workspace first if you might need it. This cannot be undone.', 'Delete everything', true).then(function (ok) {
        if (!ok) return;
        try { ['codely-ws-v1', 'codely-fav', 'codely-pg-draft'].forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {}
        CX.store = CodelyStore.createStore(); CX.syncLegacyFavs(); CX.notify('Local data deleted', 'info'); location.hash = '#dashboard';
      });
    };
    var aiBox = $('[data-ai]', root);
    CX.aiStatus().then(function (s) {
      aiBox.innerHTML = s.connected ? icon('check') + '<div><b>Connected: ' + esc(s.provider) + '</b><br>Model: <code>' + esc(s.model || 'default') + '</code>. Requests go through your server; the key never reaches the browser.</div>'
        : icon('warn') + '<div><b>Demo mode</b><br>' + esc(s.reason || 'No AI provider is configured.') + ' AI Studio still works using Codely\'s built-in rules and library. To connect a provider, add <code>ANTHROPIC_API_KEY</code> to <code>.env</code> on the server and restart it (see README).</div>';
    });
  };
  /* Cached provider status (server endpoint; demo mode when absent). */
  var statusP = null;
  CX.aiStatus = function (fresh) {
    if (statusP && !fresh) return statusP;
    statusP = (CodelyAI.serverProvider ? CodelyAI.serverProvider('api/ai').status() : Promise.reject(new Error('no provider')))
      .then(function (s) { return s && s.configured ? { connected: true, provider: s.provider, model: s.model } : { connected: false, reason: s && s.reason }; })
      .catch(function () { return { connected: false, reason: 'No AI server is running (static hosting).' }; });
    return statusP;
  };

  /* ================= ACCESSIBILITY TOOL ================= */
  V.a11y = function (root, r) {
    CX.setMeta('Accessibility check', 'Paste HTML, CSS and JavaScript to find missing labels, low contrast, heading problems and ARIA mistakes.');
    var rec = r.q.component ? CX.reg.byId[r.q.component] : null;
    var code = rec ? codeOf(rec.code) : { html: '<img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjAiIGhlaWdodD0iODAiPjxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iODAiIGZpbGw9IiM0NDQiLz48L3N2Zz4=">\n<div class="btn" onclick="go()">Buy now</div>\n<input placeholder="Email">', css: '.btn { color: #999; background: #aaa; padding: 10px; }', js: '' };
    root.innerHTML = '<div class="cx-page"><div class="cx-head"><div><span class="cx-eyebrow">Check &amp; fix</span><h1>Accessibility check</h1><p>Paste your code or load a library component. The check runs inside an isolated preview and lists issues by severity, with how to fix each one.</p></div></div>' +
      '<div class="ac-work"><section class="ac-left cx-card" aria-label="Code under test"><div class="cx-field"><label for="ac-comp">Load a library component</label><select class="cx-select" id="ac-comp"><option value="">Choose…</option>' + CX.reg.list.map(function (x) { return '<option value="' + x.id + '"' + (rec && rec.id === x.id ? ' selected' : '') + '>' + esc(x.name) + '</option>'; }).join('') + '</select></div>' +
      '<div class="ac-tabs" role="tablist" aria-label="Code language">' + ['html', 'css', 'js'].map(function (l, i) { return '<button type="button" role="tab" id="ac-t-' + l + '" aria-controls="ac-p-' + l + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + l.toUpperCase() + '</button>'; }).join('') + '</div>' +
      ['html', 'css', 'js'].map(function (l, i) { return '<div class="ac-pane" role="tabpanel" id="ac-p-' + l + '" aria-labelledby="ac-t-' + l + '"' + (i ? ' hidden' : '') + '><label class="cx-sr" for="ac-' + l + '">' + l.toUpperCase() + '</label><textarea class="cx-textarea cx-mono ac-code" id="ac-' + l + '" spellcheck="false">' + esc(code[l]) + '</textarea></div>'; }).join('') +
      '</section><section class="ac-right" aria-label="Preview and results"><div data-stage></div><div class="cx-card" data-panel></div><div class="cx-card ac-prompt" data-prompt hidden><div class="cx-row" style="justify-content:space-between"><h2 style="font-size:16px;margin:0">Fix prompt</h2><button type="button" class="btn xs" data-copyprompt>' + icon('copy') + 'Copy prompt</button></div><p class="cx-hint" style="margin:6px 0 8px">Paste it into AI Studio or any coding assistant together with your code.</p><pre class="ac-prompt-text" data-prompttext></pre></div></section></div></div>';
    function cur() { return { html: $('#ac-html', root).value, css: $('#ac-css', root).value, js: $('#ac-js', root).value }; }
    var st = CX.stage({ getCode: function () { return CX.codeFor(null, cur()); }, layout: rec ? rec.layout : 'center', title: 'Code under test', compact: true, height: 380 });
    $('[data-stage]', root).appendChild(st); st.refresh();
    $('[data-panel]', root).appendChild(CX.a11yPanel(function () { return CX.codeFor(null, cur()); }, rec ? rec.layout : 'center'));
    var rf = U.debounce(function () { st.refresh(); }, 400);
    $$('textarea', root).forEach(function (t) { t.addEventListener('input', rf); });
    /* tabs: arrow keys move between HTML, CSS and JS */
    var tabs = $$('[role=tab]', root);
    function pick(t, focus) { tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls'), root).hidden = !on; }); if (focus) t.focus(); }
    tabs.forEach(function (t, i) {
      t.onclick = function () { pick(t); };
      t.onkeydown = function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); pick(tabs[(i + d + tabs.length) % tabs.length], true); } };
    });
    /* fix prompt: built from the findings the panel renders */
    var out = $('[data-panel] [data-out]', root), promptBox = $('[data-prompt]', root);
    new MutationObserver(function () {
      var items = $$('.cx-findings .cx-finding', out);
      if (!items.length) { promptBox.hidden = true; return; }
      var lines = items.map(function (n, k) { var imp = $('.cx-imp', n), msg = $('b', n), help = $('p', n), where = $('code', n); return (k + 1) + '. [' + (imp ? imp.textContent : '') + '] ' + (msg ? msg.textContent : '') + (where ? ' At: ' + where.textContent : '') + (help ? ' Fix: ' + help.textContent : ''); });
      $('[data-prompttext]', root).textContent = 'Fix these accessibility issues in my component. Keep the design and behaviour the same, change only what each fix needs, and return the full corrected HTML, CSS and JavaScript.\n\n' + lines.join('\n');
      promptBox.hidden = false;
    }).observe(out, { childList: true, subtree: true });
    $('[data-copyprompt]', root).onclick = function () { CX.copy($('[data-prompttext]', root).textContent, 'Fix prompt'); };
    $('#ac-comp', root).onchange = function () { if (this.value) location.hash = '#a11y?component=' + this.value; };
  };

  /* ================= LAB views kept from the previous version ================= */
  V.showcase = function (root) {
    var LAB = window.CL_LAB; CX.setMeta('Showcase');
    if (!LAB || !LAB.views || !LAB.views.home) return V['404'](root);
    root.parentNode.classList.add('lab-view'); LAB.views.home(root, CX.API);
  };
  V.configurator = function (root, r) {
    var LAB = window.CL_LAB; CX.setMeta('Configurator');
    if (!LAB || !LAB.views || !LAB.views.playground || !r.sub) return V['404'](root);
    root.parentNode.classList.add('lab-view');
    if (!LAB.views.playground(root, CX.API, r.sub)) return V['404'](root);
  };
})();
