/* Codely 2050 Studio — #create/2050
   Explore, customise and export Codely 2050 experience blueprints.
   Depends: CX.*, CodelyC2050 (core/c2050.js), C2050_UNIVERSES, C2050_EXPERIENCES */
(function () {
  'use strict';
  var V = CX.views, U = CX.util, ST = CX.studio;
  var C = typeof CodelyC2050 !== 'undefined' ? CodelyC2050 : null;
  if (!C) return;

  var $ = U.$, $$ = U.$$, el = U.el, esc = U.esc;
  var unis = typeof C2050_UNIVERSES !== 'undefined' ? C2050_UNIVERSES : [];
  var exps = typeof C2050_EXPERIENCES !== 'undefined' ? C2050_EXPERIENCES : [];

  /* ── helpers ── */
  function uniMap() { var m = {}; unis.forEach(function (u) { m[u.id] = u; }); return m; }
  function byUniverse(uid) { return exps.filter(function (e) { return !uid || e.universe === uid; }); }

  /* ── view ── */
  V['create/2050'] = function (root) {
    CX.setMeta('Codely 2050', 'Explore, customise and export Codely 2050 experience blueprints across creative universes.');
    if (!exps.length) { root.innerHTML = '<p class="cx-empty">No Codely 2050 experiences loaded.</p>'; return; }

    var um = uniMap();
    var curUni = '';     // '' = all universes
    var curExp = null;   // selected experience
    var cfg = {};        // customizer state

    root.innerHTML = '';
    root.className = 'cx-st-wrap';

    /* left: universe / experience browser */
    var left = el('div', 'cx-st-left cx-st-presets');
    var stage = el('div', 'cx-st-stage');
    var right = el('div', 'cx-st-right cx-st-insp');

    root.appendChild(left);
    root.appendChild(stage);
    root.appendChild(right);

    /* ── left panel: universes + experience list ── */
    function renderLeft() {
      left.innerHTML = '';
      var hd = el('div', 'cx-st-phead');
      hd.innerHTML = '<b>Universes</b> <span class="cx-mute">(' + unis.length + ')</span>';
      left.appendChild(hd);

      /* universe filter buttons */
      var grid = el('div', 'cx-st-pgrid');
      var allBtn = el('button', 'cx-st-preset' + (!curUni ? ' active' : ''));
      allBtn.textContent = 'All (' + exps.length + ')';
      allBtn.onclick = function () { curUni = ''; curExp = null; renderLeft(); renderStage(); renderInspector(); };
      grid.appendChild(allBtn);

      unis.forEach(function (u) {
        var count = byUniverse(u.id).length;
        var btn = el('button', 'cx-st-preset' + (curUni === u.id ? ' active' : ''));
        btn.textContent = u.name + ' (' + count + ')';
        btn.title = u.line;
        btn.onclick = function () { curUni = u.id; curExp = null; renderLeft(); renderStage(); renderInspector(); };
        grid.appendChild(btn);
      });
      left.appendChild(grid);

      /* experience list */
      var ehd = el('div', 'cx-st-phead');
      var filtered = byUniverse(curUni);
      ehd.innerHTML = '<b>Experiences</b> <span class="cx-mute">(' + filtered.length + ')</span>';
      left.appendChild(ehd);

      var elist = el('div', 'cx-st-pgrid');
      filtered.forEach(function (e) {
        var btn = el('button', 'cx-st-preset' + (curExp && curExp.id === e.id ? ' active' : ''));
        btn.innerHTML = '<b>' + esc(C.titleCase(e.name)) + '</b><br><span class="cx-mute">' + esc(e.line || '') + '</span>';
        btn.onclick = function () {
          curExp = e;
          cfg = C.defaults(e);
          renderLeft(); renderStage(); renderInspector();
        };
        elist.appendChild(btn);
      });
      left.appendChild(elist);
    }

    /* ── stage: concept preview + summary ── */
    function renderStage() {
      stage.innerHTML = '';
      if (!curExp) {
        var intro = el('div', 'cx-st-2050-intro');
        intro.innerHTML = '<h2>Codely 2050</h2>' +
          '<p>' + exps.length + ' immersive experience blueprints across ' + unis.length + ' design universes.</p>' +
          '<p class="cx-mute">Select a universe or experience to explore, customise and export.</p>';
        stage.appendChild(intro);
        return;
      }

      var uni = um[curExp.universe];
      var summary = C.summary(curExp);

      /* concept SVG */
      var svgWrap = el('div', 'cx-st-2050-svg');
      svgWrap.innerHTML = C.conceptSVG(summary, uni ? uni.motif : '');
      stage.appendChild(svgWrap);

      /* info panel */
      var info = el('div', 'cx-st-2050-info');
      info.innerHTML =
        '<h3>' + esc(C.titleCase(curExp.name)) + '</h3>' +
        '<p class="cx-mute">' + esc(uni ? uni.name : curExp.universe) + '</p>' +
        '<p>' + esc(curExp.line) + '</p>' +
        '<div class="cx-st-2050-tags">' +
          '<span class="cx-tag">' + esc(C.STATUS[curExp.status] ? C.STATUS[curExp.status].label : curExp.status) + '</span>' +
          '<span class="cx-tag">' + esc(curExp.complexity || 'considered') + '</span>' +
          (curExp.render || []).map(function (r) { return '<span class="cx-tag">' + esc(C.RENDER_LABEL[r] || r) + '</span>'; }).join('') +
          '<span class="cx-tag">' + esc(curExp.tone || '') + ' tone</span>' +
          '<span class="cx-tag">' + esc(curExp.performance || 'light') + ' perf</span>' +
        '</div>' +
        '<div class="cx-st-2050-palette">' +
          (curExp.palette || []).map(function (p) {
            return '<span class="cx-st-2050-swatch" style="background:' + esc(p[2]) + '" title="' + esc(p[0] + ': ' + p[1]) + '"></span>';
          }).join('') +
        '</div>';

      /* sections outline */
      if (curExp.sections && curExp.sections.length) {
        info.innerHTML += '<h4>Sections</h4><ol class="cx-st-2050-sections">' +
          curExp.sections.map(function (s) {
            return '<li><b>' + esc(s.name) + '</b> — ' + esc(s.content.slice(0, 80)) + (s.content.length > 80 ? '…' : '') + '</li>';
          }).join('') + '</ol>';
      }
      stage.appendChild(info);

      /* action buttons */
      var actions = el('div', 'cx-st-2050-actions');
      var compileBtn = el('button', 'cx-btn');
      compileBtn.textContent = 'Compile prompt';
      compileBtn.onclick = function () { compileAndShow(); };
      actions.appendChild(compileBtn);

      var exportBtn = el('button', 'cx-btn cx-btn-sec');
      exportBtn.textContent = 'Export';
      exportBtn.onclick = function () { showExportDialog(); };
      actions.appendChild(exportBtn);

      var saveBtn = el('button', 'cx-btn cx-btn-sec');
      saveBtn.textContent = 'Save to vault';
      saveBtn.onclick = function () { saveToVault(); };
      actions.appendChild(saveBtn);

      /* Experience Director recommendation */
      var recBtn = el('button', 'cx-btn cx-btn-sec');
      recBtn.textContent = 'Recommend';
      recBtn.onclick = function () { showRecommendation(); };
      actions.appendChild(recBtn);

      stage.appendChild(actions);
    }

    /* ── inspector: customizer ── */
    function renderInspector() {
      right.innerHTML = '';
      if (!curExp) {
        right.innerHTML = '<p class="cx-mute" style="padding:1rem">Select an experience to customise.</p>';
        return;
      }

      var hd = el('div', 'cx-st-phead');
      hd.innerHTML = '<b>Customise</b>';
      right.appendChild(hd);

      /* framework */
      addSelect(right, 'Framework', Object.keys(C.FRAMEWORKS), cfg.framework || 'html', function (v) { cfg.framework = v; });

      /* styling */
      addSelect(right, 'Styling', Object.keys(C.STYLING), cfg.styling || 'css', function (v) { cfg.styling = v; });

      /* nav option */
      addSelect(right, 'Navigation', Object.keys(C.OPTIONS.nav), cfg.nav || 'blueprint', function (v) { cfg.nav = v; });

      /* hero option */
      addSelect(right, 'Hero layout', Object.keys(C.OPTIONS.hero), cfg.hero || 'blueprint', function (v) { cfg.hero = v; });

      /* footer option */
      addSelect(right, 'Footer', Object.keys(C.OPTIONS.footer), cfg.footer || 'blueprint', function (v) { cfg.footer = v; });

      /* palette colour overrides */
      var palHd = el('div', 'cx-st-insp-sec');
      palHd.innerHTML = '<label>Palette</label>';
      right.appendChild(palHd);

      (curExp.palette || []).forEach(function (p) {
        var row = el('div', 'cx-st-insp-sec');
        var key = 'c_' + p[0];
        row.innerHTML = '<label>' + esc(C.ROLES.indexOf(p[0]) >= 0 ? C.ROLE_LABEL[p[0]] : p[0]) + '</label>';
        var inp = el('input');
        inp.type = 'color';
        inp.value = cfg[key] || p[2];
        inp.onchange = function () { cfg[key] = inp.value; };
        row.appendChild(inp);
        right.appendChild(row);
      });

      /* site name */
      var nameRow = el('div', 'cx-st-insp-sec');
      nameRow.innerHTML = '<label>Site name</label>';
      var nameInp = el('input');
      nameInp.type = 'text';
      nameInp.value = cfg.siteName || '';
      nameInp.placeholder = 'Your site name';
      nameInp.oninput = function () { cfg.siteName = nameInp.value; };
      nameRow.appendChild(nameInp);
      right.appendChild(nameRow);

      /* changes preview */
      var chg = C.changes(curExp, cfg);
      if (chg.length) {
        var chgSec = el('div', 'cx-st-insp-sec');
        chgSec.innerHTML = '<label>Changes from default</label><ul class="cx-st-2050-changes">' +
          chg.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>';
        right.appendChild(chgSec);
      }
    }

    /* ── compile + show prompt ── */
    function compileAndShow() {
      if (!curExp) return;
      var uni = um[curExp.universe];
      var prompt = C.compile(curExp, uni, cfg);
      CX.codeViewer(prompt, { title: curExp.name + ' — Implementation Prompt', lang: 'markdown' });
    }

    /* ── export dialog ── */
    function showExportDialog() {
      if (!curExp) return;
      var uni = um[curExp.universe];

      var items = [
        { label: 'Implementation prompt (Markdown)', fn: function () {
          var prompt = C.compile(curExp, uni, cfg);
          CX.download(curExp.id + '-prompt.md', prompt, 'text/markdown');
        }},
        { label: 'Blueprint JSON', fn: function () {
          var bp = C.blueprintJSON(curExp, uni, cfg);
          CX.download(curExp.id + '-blueprint.json', JSON.stringify(bp, null, 2), 'application/json');
        }},
        { label: 'Config JSON', fn: function () {
          var sanitised = C.sanitize(curExp, cfg);
          CX.download(curExp.id + '-config.json', JSON.stringify(sanitised, null, 2), 'application/json');
        }}
      ];

      /* live demo HTML if experience has demo status */
      if (curExp.status === 'demo' || curExp.status === 'validated') {
        items.push({ label: 'Live demo HTML', fn: function () {
          var lc = C.liveConfig(curExp, cfg);
          var demo = C.prepareDemo(curExp, uni, lc);
          if (demo && demo.html) CX.download(curExp.id + '-demo.html', demo.html, 'text/html');
          else CX.notify('No live demo available for this experience.', 'warn');
        }});
      }

      /* concept SVG */
      items.push({ label: 'Concept SVG', fn: function () {
        var summary = C.summary(curExp);
        var svg = C.conceptSVG(summary, uni ? uni.motif : '');
        CX.download(curExp.id + '-concept.svg', svg, 'image/svg+xml');
      }});

      ST.exportDialog(curExp.name, items);
    }

    /* ── save to vault ── */
    function saveToVault() {
      if (!curExp) return;
      var sanitised = C.sanitize(curExp, cfg);
      var config = { kind: '2050', id: curExp.id, name: curExp.name, universe: curExp.universe, cfg: sanitised };
      ST.saveDesign(curExp.name, config);
      CX.notify('Saved "' + curExp.name + '" to vault.');
    }

    /* ── Experience Director ── */
    function showRecommendation() {
      var pool = byUniverse(curUni);
      var rec = C.recommend(pool, unis, { complexity: 'considered', tone: 'dark', render: ['css'] });
      if (!rec || !rec.length) { CX.notify('No recommendations for current filters.', 'warn'); return; }

      var body = rec.slice(0, 5).map(function (r, i) {
        return '<div class="cx-st-2050-rec">' +
          '<b>' + (i + 1) + '. ' + esc(C.titleCase(r.rec.name)) + '</b>' +
          ' <span class="cx-mute">(' + (um[r.rec.universe] ? um[r.rec.universe].name : r.rec.universe) + ')</span>' +
          '<br>' + esc(r.reasons.join('; ')) +
          '</div>';
      }).join('');

      CX.dialog('Experience Director', body, { width: 480 });
    }

    /* ── select helper ── */
    function addSelect(parent, label, options, current, onChange) {
      var row = el('div', 'cx-st-insp-sec');
      row.innerHTML = '<label>' + esc(label) + '</label>';
      var sel = el('select');
      options.forEach(function (o) {
        var opt = el('option');
        opt.value = o;
        opt.textContent = C.titleCase ? C.titleCase(o.replace(/-/g, ' ')) : o;
        if (o === current) opt.selected = true;
        sel.appendChild(opt);
      });
      sel.onchange = function () { onChange(sel.value); };
      row.appendChild(sel);
      parent.appendChild(row);
    }

    /* ── init ── */
    renderLeft();
    renderStage();
    renderInspector();

    /* lifecycle cleanup */
    ST.own(root, function () { root.innerHTML = ''; });
  };

  /* register tool */
  ST.registerTool({
    id: '2050', name: 'Codely 2050', icon: 'spark',
    desc: 'Explore and export immersive experience blueprints.',
    route: '#create/2050'
  });
})();
