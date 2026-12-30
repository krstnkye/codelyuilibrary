/* Codely platform — library views: home, explorer (components/sections/animations), templates, component detail */
(function () {
  'use strict';
  var CX = window.CX, U = CX.util, esc = U.esc, $ = U.$, $$ = U.$$, el = U.el, icon = CX.icon, V = CX.views;
  var PAGE = 24;
  var FW_LABEL = { html: 'HTML/CSS/JS', react: 'React', tsx: 'TypeScript React', next: 'Next.js', tailwind: 'Tailwind CSS', systeme: 'Systeme.io' };
  CX.FW_LABEL = FW_LABEL;

  var BUILD_SUPPORT = [
    { key: 'html', name: 'HTML/CSS/JS', note: 'Universal web', icon: 'code' },
    { key: 'react', name: 'React', note: 'Component export', icon: 'grid' },
    { key: 'tsx', name: 'TypeScript React', note: 'Typed component', icon: 'layers' },
    { key: 'next', name: 'Next.js', note: 'App Router', icon: 'bolt' },
    { key: 'tailwind', name: 'Tailwind CSS', note: 'Utility classes', icon: 'wide' },
    { key: 'systeme', name: 'Systeme.io', note: 'Funnel builder', platform: 'systeme' },
    { key: 'wordpress', name: 'WordPress', note: 'CMS', platform: 'wordpress' },
    { key: 'webflow', name: 'Webflow', note: 'Visual builder', platform: 'webflow' },
    { key: 'shopify', name: 'Shopify', note: 'Commerce', platform: 'shopify' },
    { key: 'highlevel', name: 'HighLevel', note: 'CRM builder', platform: 'highlevel' }
  ];

  function buildSupportVisual(item) {
    if (item.platform && window.CodelyPlatformIcon) return window.CodelyPlatformIcon({ k: item.platform }, 'cx-fw-logo');
    return '<span class="cx-fw-visual cx-fw-' + esc(item.key) + '" aria-hidden="true">' + icon(item.icon) + '</span>';
  }

  function buildSupportCards() {
    return BUILD_SUPPORT.map(function (item) {
      return '<div class="cx-fw-card">' + buildSupportVisual(item) + '<span class="cx-fw-copy"><strong>' + esc(item.name) + '</strong><small>' + esc(item.note) + '</small></span></div>';
    }).join('');
  }

  function fmt(code) {
    var A = CX.API || {};
    return { name: code.name, html: code.html, css: A.fmtCSS && code.css && !/\n\s/.test(code.css) ? A.fmtCSS(code.css) : code.css, js: A.fmtJS && code.js && !/\n\s/.test(code.js) && CX.safeFmtJS ? A.fmtJS(code.js) : code.js, tailwind: code.tailwind };
  }
  CX.fmt = fmt;

  /* ================= HOME ================= */
  V.home = function (root) {
    CX.setMeta('', '');
    var reg = CX.reg, featured = reg.list.filter(function (r) { return r.featured; }).slice(0, 8);
    var demoIds = ['neon-glow-button', 'glassmorphism-card', 'floating-label-input', 'faq-accordion'].filter(function (id) { return reg.byId[id]; });
    root.innerHTML = '<div class="cx-page">' +
      '<section class="cx-hero" aria-labelledby="cx-hero-h"><div>' +
      '<span class="cx-eyebrow">' + reg.list.length + ' original components · HTML, React, TypeScript, Next.js, Systeme.io</span>' +
      '<h1 id="cx-hero-h">Build interfaces <em>without starting from zero.</em></h1>' +
      '<p class="lead">Explore, customize, test, and export production-ready UI components, with an AI coding assistant when you need one.</p>' +
      '<form class="cx-prompt" role="search" data-search><label class="cx-sr" for="cx-home-q">Search components or describe one</label>' + icon('search') + '<input id="cx-home-q" placeholder="Search components or describe what you need…" autocomplete="off"><button class="btn pri sm" type="submit">Search</button></form>' +
      '<div class="cx-row cx-mt-s"><a class="btn pri" href="#components">' + icon('grid') + 'Explore Components</a><a class="btn" href="#ai">' + icon('spark') + 'Open AI Studio</a></div>' +
      '</div><div class="cx-demo" aria-label="Interactive preview"><div class="cx-demo-bar"><i></i><i></i><i></i><span class="cx-mono cx-subtle" style="margin-left:8px" data-demo-name></span></div><iframe title="Live component preview"></iframe><div class="cx-demo-tabs" role="group" aria-label="Pick a component to preview">' +
      demoIds.map(function (id, i) { return '<button type="button" class="cx-chip" data-demo="' + id + '" aria-pressed="' + (i === 0) + '">' + esc(reg.byId[id].name) + '</button>'; }).join('') + '</div></div></section>' +

      /* nonstop category marquee (restored from the original home page) */
      (function () {
        var seen = {}, items = '';
        reg.list.forEach(function (r) { if (seen[r.category]) return; seen[r.category] = 1; items += '<li><a href="#category-' + esc(r.category) + '">' + esc(r.categoryName) + '</a></li>'; });
        return '<div class="cx-marq" aria-label="Browse categories"><div class="cx-marq-track"><ul>' + items + '</ul><ul aria-hidden="true">' + items.replace(/<a /g, '<a tabindex="-1" ') + '</ul></div></div>';
      })() +

      '<section class="cx-band" aria-labelledby="cx-h-feat"><span class="cx-eyebrow">Featured</span><h2 id="cx-h-feat">Start from something good</h2><p class="sub">Hand-made, original components. Every one has a live preview, accessibility notes and code in several formats.</p><div class="cx-results grid" data-featured></div><div class="cx-more"><a class="btn" href="#components">See all ' + reg.list.length + ' components</a></div></section>' +

      '<section class="cx-band" aria-labelledby="cx-h-cap"><span class="cx-eyebrow">What Codely does</span><h2 id="cx-h-cap">One workspace from idea to export</h2><p class="sub">' + esc(CX.POSITIONING) + '</p><div class="cx-grid" style="--min:230px">' +
      [['grid', 'Component library', 'Search and filter by category, tag, framework and difficulty. Favorites and collections keep your picks close.', '#components'],
        ['code', 'Live playground', 'Edit HTML, CSS and JS with instant, isolated previews, visual controls, undo/redo and saved versions.', '#playground'],
        ['spark', 'AI Studio', 'Generate, remix, repair, explain and convert code. Works in demo mode until an AI provider is connected.', '#ai'],
        ['palette', 'Brand kits', 'Store colours, fonts and radius once. Apply them to any component and export tokens as CSS, JSON or Tailwind.', '#brand-kits'],
        ['a11y', 'Accessibility checks', 'Find missing labels, poor contrast, heading jumps and ARIA mistakes, ordered by severity with fixes.', '#a11y'],
        ['download', 'Multi-framework export', 'Copy or download HTML, React, TypeScript, Next.js and Systeme.io code, with install and usage notes.', '#components']].map(function (f) {
        return '<a class="cx-card hoverable cx-feat" href="' + f[3] + '" style="text-decoration:none;color:inherit"><div class="cx-ic">' + icon(f[0]) + '</div><h3>' + f[1] + '</h3><p class="cx-muted" style="margin:0;font-size:14px">' + f[2] + '</p></a>';
      }).join('') + '</div></section>' +

      '<section class="cx-band" aria-labelledby="cx-h-how"><span class="cx-eyebrow">How it works</span><h2 id="cx-h-how">Four steps, no blank canvas</h2><div class="cx-steps">' +
      [['Discover', 'Search the library or describe what you need in AI Studio.'], ['Customize', 'Adjust colours, type, spacing and motion with controls made for that component.'], ['Test', 'Preview on six device sizes, light and dark, and run the accessibility check.'], ['Export', 'Copy the format your site uses, or download a ZIP with a README.']].map(function (s) { return '<div class="cx-card"><h3>' + s[0] + '</h3><p class="cx-muted" style="margin:0;font-size:14px">' + s[1] + '</p></div>'; }).join('') + '</div></section>' +

      '<section class="cx-band" aria-labelledby="cx-h-ai"><div class="cx-split" style="align-items:center"><div><span class="cx-eyebrow">AI Studio</span><h2 id="cx-h-ai" style="font-size:clamp(24px,3vw,34px);margin:8px 0 10px">Seven focused modes instead of one vague chat</h2><p class="cx-muted">Generate, Remix, Repair, Explain, Convert, Match My Brand and Build a Page. Results come back as structured data (code, files, editable properties, accessibility notes) and always preview in an isolated sandbox.</p><a class="btn pri" href="#ai">' + icon('spark') + 'Try AI Studio</a></div><div class="cx-card" data-ai-demo></div></div></section>' +

      '<section class="cx-band" aria-labelledby="cx-h-fw"><span class="cx-eyebrow">Framework support</span><h2 id="cx-h-fw">Use it where you build</h2><p class="sub">Only formats with real, valid code are offered. Tailwind appears on components that ship a Tailwind version.</p><div class="cx-fw">' +
      buildSupportCards() + '</div></section>' +

      footer() + '</div>';

    var demoFrame = $('.cx-demo iframe', root);
    function showDemo(id) {
      var rec = CX.reg.byId[id]; if (!rec) return;
      $('[data-demo-name]', root).textContent = rec.name;
      var c = CX.codeFor(rec);
      CodelySandbox.mount(demoFrame, { html: c.html, css: c.css, js: c.js, layout: rec.layout, theme: CX.previewTheme() });
      $$('[data-demo]', root).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-demo') === id)); });
    }
    $$('[data-demo]', root).forEach(function (b) { b.onclick = function () { showDemo(b.getAttribute('data-demo')); }; });
    if (demoIds[0]) showDemo(demoIds[0]);
    var spot = el('div', { class: 'cx-mascot-spot' }); spot.appendChild(CX.mascot(CX.store.setting('welcomed') ? 'idle' : 'welcome', 92)); $('.cx-demo', root).appendChild(spot);
    if (!CX.store.setting('welcomed')) CX.store.setting('welcomed', true);
    var fg = $('[data-featured]', root); featured.forEach(function (r) { fg.appendChild(CX.card(r)); });
    $('[data-search]', root).onsubmit = function (e) {
      e.preventDefault(); var v = $('#cx-home-q', root).value.trim(); if (!v) { location.hash = '#components'; return; }
      location.hash = '#components?q=' + encodeURIComponent(v);
    };
    var ad = $('[data-ai-demo]', root);
    ad.innerHTML = '<div class="cx-stack"><div class="cx-disclose">' + icon('spark') + 'Example request in demo mode</div><p style="margin:0;font-family:var(--font-code);font-size:13px">"a glowing blue pricing table with three plans"</p><div class="cx-row"><span class="cx-badge pri">title</span><span class="cx-badge">code</span><span class="cx-badge">variants</span><span class="cx-badge">properties</span><span class="cx-badge vio">accessibility</span><span class="cx-badge warn">warnings</span></div><a class="btn sm" href="#ai?mode=generate&prompt=' + encodeURIComponent('a glowing blue pricing table with three plans') + '">Run this example</a></div>';
  };

  function footer() {
    return '<footer class="cx-foot"><div><b style="color:var(--c-text)">codely_</b> UI Library<br>Original components and code by the Codely Team.</div><nav aria-label="Footer"><a href="#components">Components</a><a href="#playground">Playground</a><a href="#ai">AI Studio</a><a href="#learn">Learn</a><a href="#about">About</a><a href="#settings">Settings</a></nav></footer>';
  }
  CX.footer = footer;

  /* ================= EXPLORER ================= */
  function explorer(root, r, preset) {
    var reg = CX.reg, q = r.q;
    var st = { q: q.q || '', group: preset.group || q.group || '', tag: q.tag || '', fw: q.fw || '', lvl: q.lvl || '', sort: q.sort || '', view: q.view || 'grid', n: Math.max(PAGE, +q.n || PAGE) };
    var baseQ = { section: !!preset.section, animation: !!preset.animation };
    CX.setMeta(preset.title, preset.desc);
    var tags = CodelyRegistry.allTags(reg).slice(0, 16);
    root.innerHTML = '<div class="cx-page"><div class="cx-head"><div><span class="cx-eyebrow">' + esc(preset.eyebrow || 'Library') + '</span><h1>' + esc(preset.title) + '</h1><p>' + esc(preset.desc) + '</p></div><div class="cx-row"><a class="btn sm" href="#templates">' + icon('layers') + 'Templates</a><a class="btn sm" href="#finder">' + icon('search') + 'Find My Component</a></div></div>' +
      '<div class="cx-explorer"><aside class="cx-filters" aria-label="Filters"><button type="button" class="btn sm cx-only-mobile" data-togglefilters aria-expanded="false" style="display:none">' + icon('list') + 'Filters</button><div data-filterbody>' +
      '<div><h4 id="cx-f-cat">Category</h4><nav class="cx-catlist" aria-labelledby="cx-f-cat" data-cats></nav></div>' +
      '<div class="cx-mt-s"><h4 id="cx-f-tag">Tags</h4><div class="cx-chips" role="group" aria-labelledby="cx-f-tag">' + tags.map(function (t) { return '<button type="button" class="cx-chip" data-tag="' + esc(t.tag) + '" aria-pressed="' + (st.tag === t.tag) + '">' + esc(t.tag) + '</button>'; }).join('') + '</div></div>' +
      '<div class="cx-mt-s cx-stack"><div class="cx-field"><label for="cx-f-fw">Framework</label><select class="cx-select" id="cx-f-fw"><option value="">Any framework</option>' + reg.frameworks.map(function (f) { return '<option value="' + f.k + '"' + (st.fw === f.k ? ' selected' : '') + '>' + f.n + '</option>'; }).join('') + '</select></div>' +
      '<div class="cx-field"><label for="cx-f-lvl">Difficulty</label><select class="cx-select" id="cx-f-lvl"><option value="">Any level</option>' + ['Easy', 'Medium', 'Advanced'].map(function (l) { return '<option' + (st.lvl === l ? ' selected' : '') + '>' + l + '</option>'; }).join('') + '</select></div></div>' +
      '</div></aside><section aria-label="Results"><div class="cx-toolbar"><div class="cx-search">' + icon('search') + '<label class="cx-sr" for="cx-xq">Search components</label><input class="cx-input" id="cx-xq" type="search" placeholder="Search by name, tag or use…" value="' + esc(st.q) + '" autocomplete="off"></div>' +
      '<label class="cx-sr" for="cx-sort">Sort</label><select class="cx-select" id="cx-sort"><option value="">Featured</option><option value="relevance">Best match</option><option value="newest">Newest</option><option value="popular">Popular on this device</option><option value="az">A to Z</option><option value="za">Z to A</option></select>' +
      '<div class="cx-seg" role="group" aria-label="Layout"><button type="button" data-view="grid" aria-pressed="' + (st.view === 'grid') + '" aria-label="Grid view">' + icon('grid') + '</button><button type="button" data-view="list" aria-pressed="' + (st.view === 'list') + '" aria-label="List view">' + icon('list') + '</button></div></div>' +
      '<p class="cx-count" aria-live="polite" data-count></p><div class="cx-results" data-results></div><div class="cx-more" data-more></div></section></div></div>';
    $('#cx-sort', root).value = st.sort;
    if (window.matchMedia('(max-width:960px)').matches) {
      var tf = $('[data-togglefilters]', root), fb = $('[data-filterbody]', root);
      tf.style.display = ''; fb.hidden = true;
      tf.onclick = function () { fb.hidden = !fb.hidden; tf.setAttribute('aria-expanded', String(!fb.hidden)); };
    }

    function counts() {
      var base = CodelyRegistry.query(reg, Object.assign({ q: st.q, tag: st.tag, framework: st.fw, difficulty: st.lvl }, baseQ)), c = {};
      base.forEach(function (x) { c[x.group] = (c[x.group] || 0) + 1; });
      var path = preset.path;
      $('[data-cats]', root).innerHTML = '<a href="#' + path + '" data-g="" aria-current="' + (!st.group) + '">All<span>' + base.length + '</span></a>' + reg.groups.filter(function (g) { return c[g.k]; }).map(function (g) {
        return '<a href="#' + (preset.groupRoutes ? 'components/' + g.k : path + '?group=' + g.k) + '" data-g="' + g.k + '" aria-current="' + (st.group === g.k) + '">' + esc(g.n) + '<span>' + c[g.k] + '</span></a>';
      }).join('');
      $$('[data-g]', root).forEach(function (a) { a.onclick = function (e) { e.preventDefault(); st.group = a.getAttribute('data-g'); st.n = PAGE; if (preset.groupRoutes) history.replaceState(null, '', '#components' + (st.group ? '/' + st.group : '')); update(); }; });
    }
    function update() {
      var res = CodelyRegistry.query(reg, Object.assign({ q: st.q, group: st.group, tag: st.tag, framework: st.fw, difficulty: st.lvl, sort: st.sort, popularity: CX.store.popularity() }, baseQ));
      var box = $('[data-results]', root);
      box.className = 'cx-results ' + st.view;
      box.innerHTML = '';
      var gname = st.group ? (reg.groups.filter(function (g) { return g.k === st.group; })[0] || {}).n : '';
      $('[data-count]', root).textContent = res.length + ' component' + (res.length === 1 ? '' : 's') + (gname ? ' in ' + gname : '') + (st.q ? ' matching "' + st.q + '"' : '');
      if (!res.length) {
        var alternatives = st.q && window.CodelySearch ? CodelySearch.suggest(reg.list, st.q, { limit: 3 }) : [];
        box.className = 'cx-results';
        box.innerHTML = '<div class="cx-empty"><div data-m></div><h3>No components match</h3><p>Nothing in the approved registry satisfies the full request. Try fewer words, another category, or clear the filters.</p>' +
          (alternatives.length ? '<div class="cx-mt-s"><strong>Related alternatives</strong><p>These match part of your request; they are not exact results.</p><div class="cx-row">' + alternatives.map(function (item) { return '<a class="btn sm" href="#component/' + esc(item.record.slug) + '">' + esc(item.record.name) + '</a>'; }).join('') + '</div></div>' : '') +
          '<div class="cx-row cx-mt-s"><button type="button" class="btn sm" data-clear>Clear filters</button><a class="btn sm pri" href="#ai?mode=generate&prompt=' + encodeURIComponent(st.q) + '">' + icon('spark') + 'Describe it in AI Studio</a></div></div>';
        $('[data-m]', box).appendChild(CX.mascot('sleeping', 80));
        $('[data-clear]', box).onclick = function () { st = { q: '', group: preset.group || '', tag: '', fw: '', lvl: '', sort: '', view: st.view, n: PAGE }; $('#cx-xq', root).value = ''; ['#cx-f-fw', '#cx-f-lvl', '#cx-sort'].forEach(function (s) { $(s, root).value = ''; }); $$('[data-tag]', root).forEach(function (b) { b.setAttribute('aria-pressed', 'false'); }); counts(); update(); };
      } else res.slice(0, st.n).forEach(function (rec) { box.appendChild(CX.card(rec)); });
      var more = $('[data-more]', root); more.innerHTML = '';
      if (res.length > st.n) {
        var b = el('button', { type: 'button', class: 'btn' }, 'Load more (' + (res.length - st.n) + ' left)');
        b.onclick = function () { var first = st.n; st.n += PAGE; update(); var nx = $$('.cx-comp h3 a', box)[first]; if (nx) nx.focus(); };
        more.appendChild(b);
      }
      var path = preset.groupRoutes && st.group ? 'components/' + st.group : preset.path;
      CX.setQuery(path, { q: st.q, group: preset.groupRoutes ? '' : (st.group !== (preset.group || '') ? st.group : ''), tag: st.tag, fw: st.fw, lvl: st.lvl, sort: st.sort, view: st.view === 'grid' ? '' : st.view, n: st.n > PAGE ? st.n : '' });
    }
    var searchInput = $('#cx-xq', root);
    var onQ = U.debounce(function () {
      if (!searchInput.isConnected || $('#cx-xq', root) !== searchInput) return;
      st.q = searchInput.value.trim(); st.n = PAGE;
      if (st.q && !st.sort) $('#cx-sort', root).value = '';
      counts(); update();
    }, 180);
    searchInput.addEventListener('input', onQ);
    $('#cx-sort', root).onchange = function () { st.sort = this.value; update(); };
    $('#cx-f-fw', root).onchange = function () { st.fw = this.value; st.n = PAGE; counts(); update(); };
    $('#cx-f-lvl', root).onchange = function () { st.lvl = this.value; st.n = PAGE; counts(); update(); };
    $$('[data-tag]', root).forEach(function (b) { b.onclick = function () { st.tag = st.tag === b.getAttribute('data-tag') ? '' : b.getAttribute('data-tag'); $$('[data-tag]', root).forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-tag') === st.tag)); }); st.n = PAGE; counts(); update(); }; });
    $$('[data-view]', root).forEach(function (b) { b.onclick = function () { st.view = b.getAttribute('data-view'); $$('[data-view]', root).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); update(); }; });
    counts(); update();
    var gq = $('#q'); if (gq && st.q) gq.value = st.q;
  }
  V.components = function (root, r) {
    var g = r.sub && CX.reg.groups.filter(function (x) { return x.k === r.sub; })[0];
    if (r.sub && !g) return V['404'](root);
    explorer(root, r, { path: 'components', group: g ? g.k : '', groupRoutes: true, title: g ? g.n : 'Components', eyebrow: g ? 'Components' : 'Library', desc: g ? g.n + ' from the Codely library. Live previews, accessibility notes and code in several formats.' : 'Every Codely component, searchable and filterable. Filters are saved in the address bar so you can share a view.' });
  };
  V.sections = function (root, r) { explorer(root, r, { path: 'sections', section: true, title: 'Sections', eyebrow: 'Library', desc: 'Full-width building blocks for pages: heroes, feature grids, pricing, testimonials, FAQs, sign-in panels, dashboards and footers.' }); };
  V.animations = function (root, r) { explorer(root, r, { path: 'animations', animation: true, title: 'Animations', eyebrow: 'Motion', desc: 'Loaders, text effects, hover effects, scroll reveals and animated backgrounds. Check reduced-motion support on each detail page.' }); };

  /* also handle search from the top bar */
  V.search = null;

  /* ================= TEMPLATES ================= */
  var PAGE_TEMPLATES = [
    { k: 'saas', n: 'SaaS landing page', prompt: 'saas landing page with hero features pricing faq footer', d: 'Navigation, hero, feature grid, social proof, pricing, FAQ and footer.' },
    { k: 'course', n: 'Course launch page', prompt: 'course launch page violet with testimonials pricing faq', d: 'A launch page for a course or membership with testimonials and plans.' },
    { k: 'event', n: 'Webinar sign-up page', prompt: 'webinar page blue hero testimonials faq footer', d: 'Hero, testimonials, questions and footer for an event or webinar.' }
  ];
  V.templates = function (root) {
    CX.setMeta('Templates', 'Page templates and curated component packs from Codely.');
    var cols = (CX.API && CX.API.COLS_FULL) || [];
    root.innerHTML = '<div class="cx-page"><div class="cx-head"><div><span class="cx-eyebrow">Templates</span><h1>Templates</h1><p>Full pages assembled from library sections, plus curated packs for common funnel pages. Open any of them in the Playground to edit.</p></div></div>' +
      '<h2 class="cx-mb">Page templates</h2><div class="cx-grid" style="--min:340px" data-pages></div><h2 class="cx-mt cx-mb">Curated packs</h2><div class="cx-grid" style="--min:260px" data-packs></div>' + footer() + '</div>';
    var pages = $('[data-pages]', root);
    PAGE_TEMPLATES.forEach(function (t) {
      var res = CX.engine.run('page', { prompt: t.prompt });
      var c = el('article', { class: 'cx-comp' });
      c.innerHTML = '<div class="cx-thumb" style="aspect-ratio:4/3"><iframe title="Preview of ' + esc(t.n) + '" tabindex="-1" aria-hidden="true" style="width:250%;height:250%;transform:scale(.4);transform-origin:0 0"></iframe></div><div class="cx-body"><h3>' + esc(t.n) + '</h3><p>' + esc(t.d) + '</p><div class="cx-row cx-mt-s"><button type="button" class="btn sm pri" data-open>' + icon('code') + 'Open in Playground</button><button type="button" class="btn sm" data-dl>' + icon('download') + 'Download</button></div></div>';
      var pc = CX.codeFor(null, res.code); CodelySandbox.mount($('iframe', c), { html: pc.html, css: pc.css, js: pc.js, layout: 'full', theme: 'dark' });
      $('[data-open]', c).onclick = function () { CX.handoff = { name: t.n, code: res.code, layout: 'full' }; location.hash = '#playground'; };
      $('[data-dl]', c).onclick = function () { CX.exportZip({ name: t.n, html: res.code.html, css: res.code.css, js: res.code.js }, ['html', 'systeme']); };
      pages.appendChild(c);
    });
    var packs = $('[data-packs]', root);
    cols.forEach(function (col) {
      var n = col.items.filter(function (id) { return CX.reg.byId[id]; }).length;
      packs.appendChild(el('a', { class: 'cx-card hoverable', href: '#collections/' + col.k, style: 'text-decoration:none;color:inherit' }, '<span class="cx-dot" style="color:' + esc(col.color) + '"></span><h3 style="margin-top:10px">' + esc(col.n) + '</h3><p class="cx-muted" style="margin:0 0 10px;font-size:14px">' + esc(col.desc) + '</p><span class="cx-badge">' + n + ' components</span>'));
    });
  };

  /* ================= COMPONENT DETAIL ================= */
  V.component = function (root, r) {
    var rec = CX.reg.byId[r.sub];
    if (!rec) return V['404'](root);
    CX.store.bump(rec.id, 'open');
    CX.setMeta(rec.name, rec.description + ' Live preview, accessibility notes and code for HTML, React, TypeScript, Next.js and Systeme.io.');
    var schema = CodelyCustomize.analyze(rec.code, rec.selector);
    var values = {}; schema.forEach(function (c) { values[c.key] = c.value; });
    var kit = CX.store.activeKit();
    var VARIANTS = [{ k: 'default', n: 'Default' }, { k: 'blue', n: 'Electric blue', color: '#3D8BFF' }, { k: 'violet', n: 'Violet', color: '#A78BFA' }, { k: 'cyan', n: 'Cyan', color: '#22D3EE' }];
    if (kit) VARIANTS.push({ k: 'kit', n: 'Brand: ' + kit.name, kit: kit });
    var variant = 'default';
    var hasAccent = schema.some(function (c) { return c.key === 'accent'; });
    if (!hasAccent) VARIANTS = VARIANTS.filter(function (v) { return !v.color; });

    function current() {
      var base = { html: rec.code.html, css: rec.code.css, js: rec.code.js, tailwind: rec.code.tailwind };
      var v = VARIANTS.filter(function (x) { return x.k === variant; })[0];
      var vals = Object.assign({}, values);
      if (v && v.color) vals.accent = v.color;
      var out = CodelyCustomize.apply(base, schema, vals, rec.selector);
      if (v && v.kit) out = CodelyBrand.applyToCode(out, v.kit);
      return out;
    }
    var group = CX.reg.groups.filter(function (g) { return g.k === rec.group; })[0] || { n: rec.groupName };
    var fav = CX.store.isFavorite(rec.id);
    root.innerHTML = '<div class="cx-page"><nav class="cx-crumbs" aria-label="Breadcrumb"><a href="#components">Components</a><span aria-hidden="true">/</span><a href="#components/' + rec.group + '">' + esc(group.n) + '</a><span aria-hidden="true">/</span><span aria-current="page">' + esc(rec.name) + '</span></nav>' +
      '<div class="cx-detail-h"><div><h1>' + esc(rec.name) + '</h1><p>' + esc(rec.description) + '</p><div class="cx-row cx-mt-s"><span class="cx-badge">' + esc(rec.groupName) + '</span><span class="cx-badge">' + esc(rec.difficulty) + '</span>' + (rec.featured ? '<span class="cx-badge vio">Featured</span>' : '') + rec.tags.slice(0, 5).map(function (t) { return '<a class="cx-badge" href="#components?tag=' + encodeURIComponent(t) + '" style="text-decoration:none">#' + esc(t) + '</a>'; }).join('') + '</div></div>' +
      '<div class="cx-row"><button type="button" class="btn" data-fav aria-pressed="' + fav + '">' + icon('star') + '<span>' + (fav ? 'Favorited' : 'Favorite') + '</span></button><button type="button" class="btn" data-col aria-haspopup="menu" aria-expanded="false">' + icon('layers') + 'Save to collection</button><button type="button" class="btn" data-proj aria-haspopup="menu" aria-expanded="false">' + icon('folder') + 'Add to project</button>' +
      '<a class="btn" href="#playground/' + rec.slug + '">' + icon('code') + 'Open in Playground</a><a class="btn" href="#prompts/ui-component-from-brief?component=' + rec.id + '">' + icon('book') + 'Implementation brief</a><a class="btn vio" href="#ai?mode=remix&component=' + rec.id + '">' + icon('spark') + 'Modify in AI Studio</a></div></div>' +
      '<div class="cx-split"><div data-stage></div><aside class="cx-stack"><div class="cx-card"><h2 style="font-size:16px;margin-bottom:10px">Variants</h2><div class="cx-variants" role="group" aria-label="Variants">' + VARIANTS.map(function (v) { return '<button type="button" class="cx-chip" data-var="' + v.k + '" aria-pressed="' + (v.k === variant) + '">' + esc(v.n) + '</button>'; }).join('') + '</div>' + (kit ? '' : '<p class="cx-hint cx-mt-s">Set an active <a href="#brand-kits">brand kit</a> to get a variant in your brand.</p>') + '</div>' +
      '<div class="cx-card"><div class="cx-row" style="justify-content:space-between;margin-bottom:10px"><h2 style="font-size:16px">Customize</h2><button type="button" class="btn xs" data-resetc>' + icon('reset') + 'Reset</button></div><div class="cx-ctrls" data-ctrls></div><p class="cx-hint" style="margin:10px 0 0">Changes update the preview and supported downloads. Edit text and layout in Playground.</p></div></aside></div>' +
      '<section class="cx-section" aria-labelledby="cx-code-h"><div class="cx-row" style="justify-content:space-between"><h2 id="cx-code-h">Code</h2><div class="cx-row"><button type="button" class="btn sm" data-guide>' + icon('book') + 'Platform paste guide</button><button type="button" class="btn sm" data-copyall>' + icon('copy') + 'Copy all current files</button><button type="button" class="btn sm pri" data-zip>' + icon('download') + 'Download ZIP (all formats)</button></div></div><div class="cx-tabs cx-mt-s" role="tablist" aria-label="Code format" data-fmts></div><div class="cx-mt-s" id="cx-format-panel" role="tabpanel" data-code></div><div class="cx-info cx-mt-s" data-install></div></section>' +
      '<section class="cx-section" aria-labelledby="cx-a11y-h"><h2 id="cx-a11y-h">Accessibility</h2><div class="cx-info"><div class="cx-card"><h3>Notes</h3><ul>' + rec.accessibility.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul></div><div class="cx-card" data-a11y><h3>Automated check</h3></div></div></section>' +
      '<section class="cx-section" aria-labelledby="cx-meta-h"><h2 id="cx-meta-h">Details</h2><div class="cx-info"><div class="cx-card"><h3>Dependencies</h3><ul>' + (rec.dependencies.length ? rec.dependencies.map(function (d) { return '<li>' + esc(d.name) + (d.optional ? ' (optional)' : '') + '</li>'; }).join('') : '<li>None. Plain HTML, CSS' + (rec.code.js ? ' and JavaScript' : '') + '.</li>') + '</ul></div>' +
      '<div class="cx-card"><h3>Browser support</h3><p class="cx-muted" style="margin:0 0 6px;font-size:14px">' + esc(rec.compat.baseline) + '</p><ul>' + rec.compat.features.map(function (f) { return '<li><b style="color:var(--c-text)">' + esc(f.feature) + ':</b> ' + esc(f.support) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="cx-card"><h3>About this component</h3><ul><li>Author: ' + esc(rec.author) + '</li><li>Added: ' + esc(rec.createdAt) + '</li><li>Updated: ' + esc(rec.updatedAt) + '</li><li>ID: <code>' + esc(rec.id) + '</code></li><li>Selector: <code>' + esc(rec.selector || 'n/a') + '</code></li></ul></div></div></section>' +
      '<section class="cx-section" aria-labelledby="cx-rel-h"><h2 id="cx-rel-h">Related components</h2><div class="cx-results grid" data-related></div></section>' + footer() + '</div>';

    var st = CX.stage({ getCode: function () { return CX.codeFor(rec, current()); }, layout: rec.layout, title: 'Preview of ' + rec.name });
    $('[data-stage]', root).appendChild(st); st.refresh();

    /* controls */
    var ctrlBox = $('[data-ctrls]', root);
    var refresh = U.debounce(function () { st.refresh(); renderCode(); }, 120);
    function renderCtrls() {
      if (!schema.length) { ctrlBox.innerHTML = '<p class="cx-hint" style="margin:0">This component has no adjustable visual properties. Edit it freely in the Playground.</p>'; return; }
      var groups = {};
      schema.forEach(function (c) { (groups[c.group] = groups[c.group] || []).push(c); });
      ctrlBox.innerHTML = Object.keys(groups).map(function (g) {
        return '<div class="cx-stack"><h4 class="cx-eyebrow" style="margin:0;color:var(--c-subtle)">' + esc(g) + '</h4>' + groups[g].map(function (c, i) {
          var id = 'cx-c-' + c.key.replace(/[^a-z0-9]/gi, '');
          if (c.type === 'color') return '<div class="cx-ctrl"><label for="' + id + '">' + esc(c.label) + '</label><input type="color" id="' + id + '" data-k="' + esc(c.key) + '" value="' + esc(values[c.key]) + '"></div>';
          if (c.type === 'select') return '<div class="cx-field"><label for="' + id + '">' + esc(c.label) + '</label><select class="cx-select" id="' + id + '" data-k="' + esc(c.key) + '">' + c.options.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(values[c.key]) === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></div>';
          return '<div class="cx-ctrl"><label for="' + id + '">' + esc(c.label) + '</label><output for="' + id + '">' + values[c.key] + c.unit + '</output><input class="cx-range" type="range" id="' + id + '" data-k="' + esc(c.key) + '" min="' + c.min + '" max="' + c.max + '" step="' + c.step + '" value="' + values[c.key] + '"></div>';
        }).join('') + '</div>';
      }).join('');
      $$('[data-k]', ctrlBox).forEach(function (inp) {
        inp.addEventListener('input', function () {
          var k = inp.getAttribute('data-k'), c = schema.filter(function (x) { return x.key === k; })[0];
          values[k] = inp.type === 'range' ? +inp.value : inp.value;
          var o = inp.parentNode.querySelector('output'); if (o) o.textContent = inp.value + c.unit;
          refresh();
        });
      });
    }
    renderCtrls();
    $('[data-resetc]', root).onclick = function () { schema.forEach(function (c) { values[c.key] = c.value; }); variant = 'default'; $$('[data-var]', root).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-var') === 'default')); }); renderCtrls(); st.refresh(); renderCode(); CX.notify('Customizations reset'); };
    $$('[data-var]', root).forEach(function (b) { b.onclick = function () { variant = b.getAttribute('data-var'); $$('[data-var]', root).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); st.refresh(); renderCode(); }; });

    /* code tabs: only formats with real code */
    var formats = CodelyConvert.formats(rec), curFmt = formats[0], viewer = null;
    $('[data-fmts]', root).innerHTML = formats.map(function (f) { return '<button type="button" role="tab" class="cx-tab" id="cx-format-' + f + '" aria-controls="cx-format-panel" tabindex="' + (f === curFmt ? '0' : '-1') + '" data-f="' + f + '" aria-selected="' + (f === curFmt) + '">' + FW_LABEL[f] + '</button>'; }).join('');
    function selectFormat(b, focusTab) {
      curFmt = b.getAttribute('data-f');
      $$('[data-f]', root).forEach(function (x) { var active = x === b; x.setAttribute('aria-selected', String(active)); x.tabIndex = active ? 0 : -1; });
      $('[data-code]', root).setAttribute('aria-labelledby', b.id);
      renderCode();
      if (focusTab) b.focus();
    }
    $$('[data-f]', root).forEach(function (b) {
      b.onclick = function () { selectFormat(b, false); };
      b.onkeydown = function (e) { var tabs = $$('[data-f]', root), i = tabs.indexOf(b), n = null; if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length]; else if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length]; else if (e.key === 'Home') n = tabs[0]; else if (e.key === 'End') n = tabs[tabs.length - 1]; if (n) { e.preventDefault(); selectFormat(n, true); } };
    });
    $('[data-code]', root).setAttribute('aria-labelledby', 'cx-format-' + curFmt);
    function built() { return CodelyConvert.build(curFmt, fmt(CX.exportCode(rec, current()))); }
    function renderCode() {
      var out = built();
      if (!viewer) { viewer = CX.codeViewer(out.files, { onCopy: function () { CX.store.bump(rec.id, 'copy'); CX.recordRecentCopy(rec.id); } }); $('[data-code]', root).appendChild(viewer); }
      else viewer.setFiles(out.files);
      $('[data-install]', root).innerHTML = '<div class="cx-card"><h3>Install</h3><p class="cx-muted" style="font-size:14px;margin:0 0 6px">' + (out.dependencies.length ? 'Needs: ' + out.dependencies.map(function (d) { return '<code>' + esc(d) + '</code>'; }).join(' ') : 'No dependencies.') + '</p><pre class="cx-mono" style="white-space:pre-wrap;margin:0;padding:10px;border-radius:8px;background:var(--c-bg-2);border:1px solid var(--c-border)">' + esc(out.install) + '</pre></div>' +
        '<div class="cx-card"><h3>Where it goes</h3><p class="cx-muted" style="font-size:14px;margin:0">' + esc(out.placement) + '</p></div>' +
        '<div class="cx-card"><h3>Usage</h3><pre class="cx-mono" style="white-space:pre-wrap;margin:0;padding:10px;border-radius:8px;background:var(--c-bg-2);border:1px solid var(--c-border)">' + esc(out.usage) + '</pre>' + (out.limitations.length || out.warnings.length ? '<ul class="cx-mt-s">' + out.limitations.concat(out.warnings).map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>' : '') + '</div>';
    }
    renderCode();
    $('[data-copyall]', root).onclick = function () {
      var out = built();
      var payload = out.files.map(function (file) { return '/* --- ' + file.path + ' --- */\n' + file.content; }).join('\n\n');
      CX.copy(payload, 'All ' + out.label + ' files').then(function (done) { if (done) { CX.store.bump(rec.id, 'copy'); CX.recordRecentCopy(rec.id); } });
    };
    $('[data-zip]', root).onclick = function () { CX.exportZip(CX.exportCode(rec, current()), formats, rec.accessibility); CX.store.bump(rec.id, 'copy'); };
    $('[data-guide]', root).onclick = function () { if (CX.API && CX.API.openDrawer) CX.API.openDrawer(rec.raw); };
    $('[data-a11y]', root).appendChild(CX.a11yPanel(function () { return CX.codeFor(rec, current()); }, rec.layout));

    /* favorite / collection / project */
    var fb = $('[data-fav]', root);
    fb.onclick = function () { var on = CX.toggleFav(rec); fb.setAttribute('aria-pressed', String(on)); $('span', fb).textContent = on ? 'Favorited' : 'Favorite'; };
    $('[data-col]', root).onclick = function () { CX.collectionMenu(this, rec.id); };
    $('[data-proj]', root).onclick = function () { CX.projectMenu(this, { componentId: rec.id, name: rec.name, layout: rec.layout, code: current() }); };

    var rel = $('[data-related]', root);
    CodelyRegistry.related(CX.reg, rec, 4).forEach(function (x) { rel.appendChild(CX.card(x)); });
  };

  /* ZIP export: every requested format + README with deps, install, placement, usage, limitations, a11y */
  CX.exportZip = function (code, formats, a11y) {
    var name = CodelyConvert.kebab(code.name || 'component'), files = [], results = [];
    var src = fmt(code);
    formats.forEach(function (f) {
      var out = CodelyConvert.build(f, src); if (!out) return;
      results.push(out);
      out.files.forEach(function (file) { files.push({ path: name + '/' + f + '/' + file.path, content: file.content }); });
    });
    files.unshift({ path: name + '/README.md', content: CodelyConvert.readme(code.name || 'Component', results, a11y || ['Run the accessibility check in Codely and test with a keyboard.']) });
    CX.downloadZip(name + '.zip', files);
  };
})();
