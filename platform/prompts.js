/* Codely Prompts — browse, fill in and copy reviewed AI prompts (#prompts, #prompts/<id>).
   Prompts come from content/prompts.js; filling uses core/prompts.js (same code as Codely AI's tools). */
(function () {
  'use strict';
  var CX = window.CX, U = CX.util, esc = U.esc, $ = U.$, $$ = U.$$, el = U.el, icon = CX.icon, V = CX.views;

  function all() { return window.CODELY_PROMPTS || []; }
  function cats() { var out = []; all().forEach(function (p) { if (out.indexOf(p.category) === -1) out.push(p.category); }); return out; }
  function matches(p, q) {
    if (!q) return true;
    var hay = [p.title, p.summary, p.category, p.use, (p.tags || []).join(' ')].join(' ').toLowerCase();
    return q.toLowerCase().split(/\s+/).filter(Boolean).every(function (w) { return hay.indexOf(w) !== -1; });
  }

  V.prompts = function (root, r) {
    if (r.sub) return detail(root, r.sub, r.q || {});
    CX.setMeta('Prompts', 'Reusable, reviewed AI prompts for building components, pages, copy and designs. Fill in your details and copy.');
    var cat = r.q.cat || '', q = r.q.q || '';
    root.innerHTML = '<div class="cx-page"><div class="cx-head"><div><span class="cx-eyebrow">Codely Prompts</span><h1>Prompts</h1><p>Reusable instructions for AI tools, written and reviewed by the Codely Team. Fill in your details, then copy into the AI tool you use.</p></div></div>' +
      '<div class="cx-row" style="flex-wrap:wrap;gap:10px;margin-bottom:16px"><label class="cx-sr" for="cx-pr-q">Search prompts</label><input class="cx-input" id="cx-pr-q" type="search" placeholder="Search prompts…" style="max-width:320px" value="' + esc(q) + '">' +
      '<div class="cx-seg" role="group" aria-label="Category">' + [''].concat(cats()).map(function (c) { return '<button type="button" data-cat="' + esc(c) + '" aria-pressed="' + (c === cat) + '">' + esc(c || 'All') + '</button>'; }).join('') + '</div></div>' +
      '<div class="cx-grid" style="--min:280px" data-list></div></div>';
    function render() {
      var list = $('[data-list]', root); list.innerHTML = '';
      all().filter(function (p) { return (!cat || p.category === cat) && matches(p, q); }).forEach(function (p) {
        list.appendChild(el('a', { class: 'cx-card hoverable', href: '#prompts/' + p.id, style: 'text-decoration:none;color:inherit;display:flex;flex-direction:column;gap:8px' },
          '<span class="cx-mono cx-subtle">' + esc(p.category) + ' · ' + esc(p.use) + '</span><h3 style="margin:0">' + esc(p.title) + '</h3><p class="cx-muted" style="margin:0;font-size:14px">' + esc(p.summary) + '</p>'));
      });
      if (!list.children.length) list.appendChild(el('p', { class: 'cx-muted' }, 'No prompt matches that yet. Ask Codely AI to write one for you.'));
    }
    $$('[data-cat]', root).forEach(function (b) { b.onclick = function () { cat = b.getAttribute('data-cat'); $$('[data-cat]', root).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); CX.setQuery('prompts', { cat: cat, q: q }); render(); }; });
    $('#cx-pr-q', root).addEventListener('input', function (e) { q = e.target.value.trim(); CX.setQuery('prompts', { cat: cat, q: q }); render(); });
    render();
  };

  function detail(root, id, query) {
    var p = all().filter(function (x) { return x.id === id; })[0];
    if (!p) return V['404'](root);
    CX.setMeta(p.title + ' (prompt)', p.summary);
    var vars = p.variables || [], records = CX.store.setting('creativeProjects'), mode = query.mode === 'comprehensive' ? 'comprehensive' : 'concise';
    records = Array.isArray(records) ? records.filter(function (record) { return record && record.id && record.project; }) : [];
    var selectedId = records.some(function (record) { return record.id === query.project; }) ? query.project : '', component = query.component && CX.reg.byId[query.component] || null;
    root.innerHTML = '<div class="cx-page"><nav class="cx-crumbs" aria-label="Breadcrumb"><a href="#prompts">Prompts</a><span aria-hidden="true">/</span><span aria-current="page">' + esc(p.title) + '</span></nav>' +
      '<article class="cx-lesson"><span class="cx-eyebrow">' + esc(p.category) + ' · works with ' + esc(p.use) + '</span><h1>' + esc(p.title) + '</h1><p style="font-size:18px">' + esc(p.summary) + '</p>' +
      (vars.length ? '<h2>Your details</h2><form class="cx-pr-form" data-form onsubmit="return false">' + vars.map(function (v) { return '<div class="cx-field"><label for="pv-' + esc(v.key) + '">' + esc(v.label) + '</label><input class="cx-input" id="pv-' + esc(v.key) + '" data-key="' + esc(v.key) + '" maxlength="300" placeholder="' + esc(v.example) + '"></div>'; }).join('') + '</form>' : '') +
      '<h2>Project context</h2><div class="cx-card cx-stack"><label class="cx-field">Use a saved creative project<select class="cx-select" data-project-context><option value="">No project context</option>' + records.map(function (record) { return '<option value="' + esc(record.id) + '"' + (record.id === selectedId ? ' selected' : '') + '>' + esc(record.project.name) + ' · ' + esc(record.project.type) + '</option>'; }).join('') + '</select></label>' +
      (!records.length ? '<p class="cx-hint">No local creative projects yet. <a href="#create">Create a website or funnel</a>, then return here to include its real structure and design tokens.</p>' : '<p class="cx-hint">Only the selected project name, objective, structure and verified design tokens are included. Private account data and credentials are never added.</p>') +
      (component ? '<p class="cx-hint"><b>Component context:</b> ' + esc(component.name) + ' <code>' + esc(component.id) + '</code>. Only recorded dependencies are included.</p>' : '') +
      '<div><span class="cx-field-label">Output detail</span><div class="cx-seg" role="group" aria-label="Output detail"><button type="button" data-mode="concise" aria-pressed="' + (mode === 'concise') + '">Concise</button><button type="button" data-mode="comprehensive" aria-pressed="' + (mode === 'comprehensive') + '">Comprehensive</button></div></div></div>' +
      '<div class="cx-row" style="justify-content:space-between;align-items:end"><div><h2 style="margin-bottom:4px">Portable instruction</h2><p class="cx-hint" style="margin:0">Manual Markdown export — this does not claim a native connection to any coding agent.</p></div><span class="cx-badge" data-size></span></div><pre class="cx-pr-out" data-out tabindex="0" aria-live="polite"></pre>' +
      '<div class="cx-row" style="flex-wrap:wrap;gap:8px"><button type="button" class="btn pri sm" data-copy>' + icon('copy') + 'Copy instruction</button><button type="button" class="btn sm" data-download>' + icon('download') + 'Download .md</button>' +
      (document.getElementById('chat') ? '<button type="button" class="btn sm" data-adapt>' + icon('spark') + 'Adapt with Codely AI</button>' : '') + '</div>' +
      '<p class="cx-hint">Empty fields use the example in [brackets]. Concise includes the essential context; Comprehensive also lists page sections and design-system checks. Your details stay in this browser until you copy, download or send them to Codely AI.</p>' +
      ((p.related || []).length ? '<h2>Components to try it with</h2><div class="cx-results grid" data-rel></div>' : '') + '</article></div>';
    function values() { var v = {}; $$('[data-key]', root).forEach(function (i) { v[i.getAttribute('data-key')] = i.value; }); return v; }
    function project() { var record = records.filter(function (item) { return item.id === selectedId; })[0]; return record ? record.project : null; }
    function composed() { return CodelyPrompts.compose(p, values(), { mode: mode, project: project(), component: component }); }
    function update() { var out = composed().text; $('[data-out]', root).textContent = out; $('[data-size]', root).textContent = out.trim().split(/\s+/).length + ' words'; }
    $$('[data-key]', root).forEach(function (i) { i.addEventListener('input', update); });
    $('[data-project-context]', root).onchange = function () { selectedId = this.value; update(); };
    $$('[data-mode]', root).forEach(function (button) { button.onclick = function () { mode = button.getAttribute('data-mode'); $$('[data-mode]', root).forEach(function (item) { item.setAttribute('aria-pressed', String(item === button)); }); update(); }; });
    update();
    $('[data-copy]', root).onclick = function () { CX.copy(composed().text, 'Instruction'); };
    $('[data-download]', root).onclick = function () { CX.download(p.id + '-codely-instruction.md', composed().text, 'text/markdown;charset=utf-8'); };
    var ad = $('[data-adapt]', root);
    /* the button only shows when an AI model is connected; the offline helper cannot adapt prompts */
    if (ad) { ad.hidden = true; if (window.CodelyAgent) CodelyAgent.status().then(function (s) { ad.hidden = !s.connected; }); }
    if (ad) ad.onclick = function () {
      var filled = values(), details = vars.filter(function (v) { return filled[v.key] && filled[v.key].trim(); }).map(function (v) { return v.key + '=' + filled[v.key].trim(); }).join('; ');
      if (window.CodelyChat) window.CodelyChat.ask('Adapt the Codely prompt "' + p.title + '" (id ' + p.id + ') for me.' + (details ? ' My details: ' + details + '.' : ' Ask me for the details you need.'), 'prompter');
    };
    var rel = $('[data-rel]', root);
    if (rel) p.related.forEach(function (cid) { if (CX.reg.byId[cid]) rel.appendChild(CX.card(CX.reg.byId[cid])); });
  }
})();
