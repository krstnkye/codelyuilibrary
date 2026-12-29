/* Reference Studio — #create/reference
   Visual component reference browser with categorised views, usage
   patterns and quick-copy integration. Depends: CX.* */
(function () {
  'use strict';
  var V = CX.views, U = CX.util, ST = CX.studio;
  var $ = U.$, $$ = U.$$, el = U.el, esc = U.esc;

  /* ── category groups ── */
  var GROUPS = [
    { name: 'Layout', cats: ['Bento Grids', 'Grids & Layouts', 'Cards'] },
    { name: 'Navigation', cats: ['Navbars & Sidebars', 'Breadcrumbs & Pagination', 'Tabs & Menus', 'Footers'] },
    { name: 'Hero & Sections', cats: ['Hero Sections', 'Background Effects', 'Pricing Tables', 'Comparison Tables'] },
    { name: 'Data Display', cats: ['Charts & Graphs', 'Counters & Stats', 'Timelines & Steps', 'Tables & Data'] },
    { name: 'Feedback', cats: ['Alerts & Toasts', 'Modals & Dialogs', 'Tooltips & Popovers', 'Loading & Skeletons'] },
    { name: 'Forms', cats: ['Form Inputs', 'Search Bars', 'File Upload', 'Authentication'] },
    { name: 'Media', cats: ['Image Galleries', 'Video Players', 'Testimonials & Reviews'] },
    { name: 'Interactive', cats: ['Buttons', 'Toggles & Switches', 'Accordions & FAQ', 'Cursor Effects', 'Scroll Effects'] },
    { name: 'Content', cats: ['Blog & Articles', 'Team Profiles', 'Avatars & Profiles', 'Badges & Chips'] },
    { name: 'Effects', cats: ['CSS Art & Decor', 'Text Effects', 'Hover Effects', 'Gradient Effects', 'Animations'] }
  ];

  V['create/reference'] = function (root) {
    CX.setMeta('Component Reference', 'Browse, search and inspect all ' + ((CX.reg && CX.reg.list) || []).length + ' Codely components with live previews and Open in Playground.');
    root.innerHTML = '';
    root.className = 'cx-st-wrap';
    var recipes = (CX.reg && CX.reg.list) || (Array.isArray(window.CL_R) ? window.CL_R : []);

    var left = el('div', 'cx-st-left cx-st-presets');
    var stage = el('div', 'cx-st-stage');
    var right = el('div', 'cx-st-right cx-st-insp');
    root.appendChild(el('h1', 'cx-sr', 'Reference Studio'));
    root.appendChild(left);
    root.appendChild(stage);
    root.appendChild(right);

    var selectedCat = '';
    var selectedComponent = null;
    var searchQuery = '';

    /* ── left: category browser ── */
    function renderLeft() {
      left.innerHTML = '';
      var hd = el('div', 'cx-st-phead');
      hd.innerHTML = '<b>Reference Studio</b>';
      left.appendChild(hd);

      /* search */
      var searchRow = el('div', 'cx-st-ref-search');
      var searchInp = el('input');
      searchInp.type = 'search';
      searchInp.placeholder = 'Search components...';
      searchInp.value = searchQuery;
      searchInp.oninput = function () { searchQuery = searchInp.value; renderStage(); };
      searchRow.appendChild(searchInp);
      left.appendChild(searchRow);

      /* stats */
      var stats = el('div', 'cx-st-ref-stats');
      stats.innerHTML = '<span>' + recipes.length + ' components</span> · <span>' + catList().length + ' categories</span>';
      left.appendChild(stats);

      /* category groups */
      var grid = el('div', 'cx-st-pgrid');
      var allBtn = el('button', 'cx-st-preset' + (!selectedCat ? ' active' : ''));
      allBtn.textContent = 'All categories';
      allBtn.onclick = function () { selectedCat = ''; selectedComponent = null; renderLeft(); renderStage(); renderInspector(); };
      grid.appendChild(allBtn);

      GROUPS.forEach(function (g) {
        var ghd = el('div', 'cx-st-ref-group');
        ghd.textContent = g.name;
        grid.appendChild(ghd);
        g.cats.forEach(function (cat) {
          var count = recipes.filter(function (r) { return r.category === cat; }).length;
          if (!count) return;
          var btn = el('button', 'cx-st-preset' + (selectedCat === cat ? ' active' : ''));
          btn.innerHTML = esc(cat) + ' <span class="cx-mute">' + count + '</span>';
          btn.onclick = function () { selectedCat = cat; selectedComponent = null; renderLeft(); renderStage(); renderInspector(); };
          grid.appendChild(btn);
        });
      });

      /* uncategorised */
      var known = {};
      GROUPS.forEach(function (g) { g.cats.forEach(function (c) { known[c] = true; }); });
      var other = catList().filter(function (c) { return !known[c.name]; });
      if (other.length) {
        var ohd = el('div', 'cx-st-ref-group');
        ohd.textContent = 'Other';
        grid.appendChild(ohd);
        other.forEach(function (c) {
          var btn = el('button', 'cx-st-preset' + (selectedCat === c.name ? ' active' : ''));
          btn.innerHTML = esc(c.name) + ' <span class="cx-mute">' + c.count + '</span>';
          btn.onclick = function () { selectedCat = c.name; selectedComponent = null; renderLeft(); renderStage(); renderInspector(); };
          grid.appendChild(btn);
        });
      }

      left.appendChild(grid);
    }

    /* ── helpers ── */
    function catList() {
      var map = {};
      recipes.forEach(function (r) {
        if (!r.category) return;
        if (!map[r.category]) map[r.category] = { name: r.category, count: 0 };
        map[r.category].count++;
      });
      return Object.keys(map).sort().map(function (k) { return map[k]; });
    }

    function filtered() {
      var list = recipes;
      if (selectedCat) list = list.filter(function (r) { return r.category === selectedCat; });
      if (searchQuery) {
        var q = searchQuery.toLowerCase();
        list = list.filter(function (r) {
          return (r.name && r.name.toLowerCase().indexOf(q) !== -1) ||
            (r.id && r.id.toLowerCase().indexOf(q) !== -1) ||
            (r.category && r.category.toLowerCase().indexOf(q) !== -1) ||
            (r.tags && r.tags.join(' ').toLowerCase().indexOf(q) !== -1);
        });
      }
      return list;
    }

    /* ── stage: component grid ── */
    function renderStage() {
      stage.innerHTML = '';
      var list = filtered();

      var header = el('div', 'cx-st-ref-header');
      header.innerHTML = '<h3>' + (selectedCat ? esc(selectedCat) : 'All components') + '</h3><span class="cx-mute">' + list.length + ' results</span>';
      stage.appendChild(header);

      if (!list.length) {
        stage.innerHTML += '<div class="cx-empty"><h2>No matches</h2><p>Try a different category or search term.</p></div>';
        return;
      }

      var grid = el('div', 'cx-st-ref-grid');
      list.slice(0, 60).forEach(function (r) {
        var card = el('div', 'cx-st-ref-card' + (selectedComponent && selectedComponent.id === r.id ? ' active' : ''));
        card.innerHTML =
          '<div class="cx-st-ref-thumb" style="background:var(--cx-surface-1,rgba(255,255,255,.04))">' +
            '<span class="cx-st-ref-id">' + esc(r.id) + '</span>' +
          '</div>' +
          '<div class="cx-st-ref-meta">' +
            '<b>' + esc(r.name || r.id) + '</b>' +
            '<small>' + esc(r.category || '') + '</small>' +
          '</div>';
        card.onclick = function () { selectedComponent = r; renderStage(); renderInspector(); };
        grid.appendChild(card);
      });
      if (list.length > 60) {
        var more = el('div', 'cx-st-ref-more');
        more.textContent = '+ ' + (list.length - 60) + ' more. Narrow with search or category filter.';
        grid.appendChild(more);
      }
      stage.appendChild(grid);
    }

    /* ── inspector: component detail ── */
    function renderInspector() {
      right.innerHTML = '';
      if (!selectedComponent) {
        var hd = el('div', 'cx-st-phead');
        hd.innerHTML = '<b>Select a component</b>';
        right.appendChild(hd);
        var tip = el('p', 'cx-mute');
        tip.style.padding = '0 1rem';
        tip.style.fontSize = '13px';
        tip.textContent = 'Click any component card to see its details, tags, and usage options.';
        right.appendChild(tip);
        return;
      }

      var r = selectedComponent;
      var hd = el('div', 'cx-st-phead');
      hd.innerHTML = '<b>' + esc(r.name || r.id) + '</b>';
      right.appendChild(hd);

      var info = el('div', 'cx-st-ref-detail');

      /* category */
      info.innerHTML = '<div class="cx-st-insp-sec"><label>Category</label><span>' + esc(r.category || 'None') + '</span></div>';

      /* id */
      info.innerHTML += '<div class="cx-st-insp-sec"><label>ID</label><code>' + esc(r.id) + '</code></div>';

      /* tags */
      if (r.tags && r.tags.length) {
        var tagHtml = '<div class="cx-st-2050-tags">';
        r.tags.forEach(function (t) { tagHtml += '<span class="cx-tag">' + esc(t) + '</span>'; });
        tagHtml += '</div>';
        info.innerHTML += '<div class="cx-st-insp-sec"><label>Tags</label>' + tagHtml + '</div>';
      }

      /* difficulty */
      if (r.difficulty) {
        info.innerHTML += '<div class="cx-st-insp-sec"><label>Difficulty</label><span>' + esc(r.difficulty) + '</span></div>';
      }

      /* framework */
      if (r.framework) {
        info.innerHTML += '<div class="cx-st-insp-sec"><label>Framework</label><span>' + esc(r.framework) + '</span></div>';
      }

      right.appendChild(info);

      /* actions */
      var actions = el('div', 'cx-st-ref-actions');

      var previewBtn = el('button', 'cx-btn');
      previewBtn.textContent = 'Open in Playground';
      previewBtn.onclick = function () { location.hash = '#playground/' + r.id; };
      actions.appendChild(previewBtn);

      var copyBtn = el('button', 'cx-btn cx-btn-sec');
      copyBtn.textContent = 'Copy ID';
      copyBtn.onclick = function () {
        if (navigator.clipboard) navigator.clipboard.writeText(r.id);
        CX.notify('Copied ' + r.id);
      };
      actions.appendChild(copyBtn);

      if (r.code || r.html) {
        var codeBtn = el('button', 'cx-btn cx-btn-sec');
        codeBtn.textContent = 'View code';
        codeBtn.onclick = function () {
          CX.codeViewer(r.code || r.html, { title: r.name || r.id, lang: 'html' });
        };
        actions.appendChild(codeBtn);
      }

      right.appendChild(actions);
    }

    /* ── init ── */
    renderLeft();
    renderStage();
    renderInspector();

    ST.own(root, function () { root.innerHTML = ''; });
  };

  ST.registerTool({
    id: 'reference', name: 'Reference Studio', icon: 'lib',
    desc: 'Browse, search and inspect every component by category with usage details and quick-open.',
    route: '#create/reference'
  });
})();
