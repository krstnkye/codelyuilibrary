/* Codely platform — AI Studio (7 modes), Learning Center, Pricing, About.
   AI requests go to the server endpoint (api/ai), which holds the API key. With no server or
   no key configured, AI Studio runs in demo mode using Codely's deterministic engine. */
(function () {
  'use strict';
  var CX = window.CX, U = CX.util, esc = U.esc, $ = U.$, $$ = U.$$, el = U.el, icon = CX.icon, V = CX.views;

  var MODES = [
    { k: 'generate', n: 'Generate', d: 'Describe a component', ic: 'spark' },
    { k: 'remix', n: 'Remix', d: 'Variations of one', ic: 'layers' },
    { k: 'repair', n: 'Repair', d: 'Fix broken code', ic: 'bolt' },
    { k: 'explain', n: 'Explain', d: 'Walk through code', ic: 'book' },
    { k: 'convert', n: 'Convert', d: 'Change framework', ic: 'code' },
    { k: 'brand', n: 'Brand', d: 'Apply a brand kit', ic: 'palette' },
    { k: 'page', n: 'Page', d: 'Build a full page', ic: 'grid' }
  ];
  var EXAMPLES = {
    generate: ['A pricing card with a highlighted plan in #3B82F6', 'Sign-in form with show password', 'Empty state for a new inbox', 'Animated FAQ accordion'],
    page: ['Landing page for a fitness coach with pricing and FAQ', 'SaaS homepage in electric blue with testimonials', 'Webinar sign-up page, just hero and FAQ']
  };

  V.ai = function (root, r) {
    CX.setMeta('AI Studio', 'Generate, remix, repair, explain, convert and brand UI code. Runs in demo mode until an AI provider is configured on the server.');
    var q = r.q, mode = MODES.some(function (m) { return m.k === q.mode; }) ? q.mode : 'generate';
    var handoff = CX.aiHandoff || null; CX.aiHandoff = null;
    var ctrl = null, lastInput = null, provider = null, status = null, current = null;

    root.innerHTML = '<div class="cx-page"><div class="cx-head"><div><span class="cx-eyebrow">AI Studio</span><h1>Ask Codely</h1><p>Generate, remix, repair, explain and convert UI code. Every result opens in an isolated preview you can test before you use it.</p></div><div class="cx-provider" data-prov style="max-width:420px"><span class="cx-spin"></span> Checking AI provider…</div></div>' +
      '<div class="cx-ai"><div class="cx-stack"><div class="cx-modes" role="group" aria-label="AI mode">' + MODES.map(function (m) { return '<button type="button" class="cx-mode" data-mode="' + m.k + '" aria-pressed="' + (m.k === mode) + '">' + icon(m.ic) + '<b>' + m.n + '</b><span style="font-size:12px">' + m.d + '</span></button>'; }).join('') + '</div>' +
      '<form class="cx-card cx-stack" data-form novalidate></form>' +
      '<div class="cx-disclose">' + icon('warn') + '<span>AI output can be wrong. Review the code, test it in the preview and run the accessibility check before you ship it.</span></div>' +
      '<section class="cx-card"><div class="cx-row" style="justify-content:space-between;margin-bottom:8px"><h2 style="font-size:16px">History</h2><button type="button" class="btn xs" data-clearh>Clear</button></div><div class="cx-hist" data-hist></div></section></div>' +
      '<section class="cx-card cx-aires" aria-labelledby="cx-res-h" aria-live="polite" data-res></section></div></div>';

    var form = $('[data-form]', root), resBox = $('[data-res]', root);

    /* provider status */
    CX.aiStatus().then(function (s) {
      status = s;
      provider = s.connected ? CodelyAI.serverProvider('api/ai') : CodelyAI.demoProvider(CX.engine);
      $('[data-prov]', root).innerHTML = s.connected ? icon('check') + '<div><b>Connected to ' + esc(s.provider) + '</b><br>Requests go through your Codely server. Your API key stays on the server.</div>'
        : icon('spark') + '<div><b>Demo mode</b> · no AI model connected<br>Results are assembled from the Codely library with rule-based tools. <a href="#settings">How to connect a provider</a></div>';
    });

    function kits() { return CX.store.brandKits(); }
    function compSelect(id, sel, label) {
      return '<div class="cx-field"><label for="' + id + '">' + esc(label || 'Library component') + '</label><select class="cx-select" id="' + id + '"><option value="">' + (handoff ? 'Use the code from ' + esc(handoff.name || 'Playground') : 'Choose a component…') + '</option>' + CX.reg.list.map(function (x) { return '<option value="' + x.id + '"' + (sel === x.id ? ' selected' : '') + '>' + esc(x.name) + '</option>'; }).join('') + '</select></div>';
    }
    function sourceArea(label, hint) {
      var pre = handoff ? CodelyConvert.allInOne(handoff.code) : '';
      return '<div class="cx-field"><label for="ai-src">' + esc(label) + '</label><textarea class="cx-textarea cx-mono" id="ai-src" rows="10" spellcheck="false" placeholder="Paste HTML (with optional &lt;style&gt; and &lt;script&gt;), CSS, JavaScript or a React component">' + esc(pre) + '</textarea>' + (hint ? '<span class="cx-hint">' + esc(hint) + '</span>' : '') + '</div>';
    }
    function promptArea(label, ph) {
      return '<div class="cx-field"><label for="ai-prompt">' + esc(label) + '</label><textarea class="cx-textarea" id="ai-prompt" rows="4" maxlength="2000" placeholder="' + esc(ph) + '">' + esc(q.prompt || '') + '</textarea><span class="cx-hint" id="ai-perr" role="alert" style="color:var(--c-error)"></span></div>' +
        (EXAMPLES[mode] ? '<div class="cx-chips" aria-label="Examples">' + EXAMPLES[mode].map(function (x) { return '<button type="button" class="cx-chip" data-ex>' + esc(x) + '</button>'; }).join('') + '</div>' : '');
    }
    function fwSelect(id, label, opts, v) { return '<div class="cx-field"><label for="' + id + '">' + label + '</label><select class="cx-select" id="' + id + '">' + opts.map(function (o) { return '<option value="' + o + '"' + (o === v ? ' selected' : '') + '>' + CX.FW_LABEL[o] + '</option>'; }).join('') + '</select></div>'; }

    function renderForm() {
      var h = '';
      if (mode === 'generate') h = promptArea('Describe the component', 'e.g. a newsletter sign-up card with a violet button') + fwSelect('ai-fw', 'Output format', ['html', 'react', 'tsx', 'next'], 'html') + compSelect('ai-resource', q.component, 'Approved resource (optional)') + '<p class="cx-hint" style="margin:0">Choose a reviewed implementation when you need exact source provenance. Leave it blank for deterministic Smart Match.</p>';
      else if (mode === 'remix') h = compSelect('ai-comp', q.component, 'Component to remix') + '<p class="cx-hint" style="margin:0">You get three variations. Pick one to open in the Playground or save.</p>';
      else if (mode === 'repair') h = sourceArea('Code to repair', 'Fixes unbalanced tags and braces, missing alt text and labels, smart quotes, missing semicolons and common React mistakes. Every change is listed.');
      else if (mode === 'explain') h = sourceArea('Code to explain', 'Get a plain-language walkthrough of structure, styling and behaviour.');
      else if (mode === 'convert') h = sourceArea('Code to convert') + fwSelect('ai-target', 'Convert to', ['react', 'tsx', 'next', 'systeme', 'tailwind'], q.target || 'react');
      else if (mode === 'brand') h = compSelect('ai-comp', q.component, 'Component') + '<div class="cx-field"><label for="ai-kit">Brand kit</label><select class="cx-select" id="ai-kit">' + (kits().length ? kits().map(function (k) { return '<option value="' + k.id + '"' + (CX.store.activeKit() && CX.store.activeKit().id === k.id ? ' selected' : '') + '>' + esc(k.name) + '</option>'; }).join('') : '<option value="">No brand kits yet</option>') + '</select>' + (kits().length ? '' : '<span class="cx-hint"><a href="#brand-kits?new=1">Create a brand kit</a> first.</span>') + '</div>';
      else if (mode === 'page') h = promptArea('Describe the page', 'e.g. landing page for a yoga studio with pricing and FAQ');
      if (handoff && /repair|explain|convert/.test(mode)) h = '<div class="cx-local">' + icon('code') + '<span>Loaded from <b>' + esc(handoff.name || 'Playground') + '</b>. Edit below if you like.</span></div>' + h;
      form.innerHTML = h + '<div class="cx-row"><button type="submit" class="btn pri" data-go>' + icon('spark') + MODES.filter(function (m) { return m.k === mode; })[0].n + '</button><span class="cx-hint">Ctrl+Enter to run</span></div>';
      $$('[data-ex]', form).forEach(function (b) { b.onclick = function () { $('#ai-prompt', form).value = b.textContent; $('#ai-prompt', form).focus(); }; });
    }
    function collect() {
      var inp = {}, v;
      if (mode === 'generate' || mode === 'page') {
        v = $('#ai-prompt', form).value.trim();
        if (v.length < 4) { $('#ai-perr', form).textContent = 'Describe what you want in a few words.'; $('#ai-prompt', form).setAttribute('aria-invalid', 'true'); $('#ai-prompt', form).focus(); return null; }
        inp.prompt = v;
        if (mode === 'generate') {
          inp.framework = $('#ai-fw', form).value;
          var resource = $('#ai-resource', form), selected = resource && resource.value && CX.reg.byId[resource.value];
          if (selected && selected.frameworks.indexOf(inp.framework) === -1) { CX.notify('That resource is not available for the selected output format.', 'error'); resource.focus(); return null; }
          if (selected) inp.componentId = selected.id;
        }
      }
      if (mode === 'remix' || mode === 'brand') {
        v = $('#ai-comp', form).value;
        if (v) inp.componentId = v; else if (handoff) { inp.html = handoff.code.html; inp.css = handoff.code.css; inp.js = handoff.code.js; inp.name = handoff.name; }
        else { CX.notify('Choose a component first.', 'error'); $('#ai-comp', form).focus(); return null; }
      }
      if (mode === 'brand') { var kid = $('#ai-kit', form).value; if (!kid) { CX.notify('Create a brand kit first.', 'error'); return null; } inp.kit = CX.store.brandKit(kid); }
      if (/repair|explain|convert/.test(mode)) {
        v = $('#ai-src', form).value;
        if (!v.trim()) { CX.notify('Paste some code first.', 'error'); $('#ai-src', form).focus(); return null; }
        if (v.length > 60000) { CX.notify('That is too much code for one request (60 KB max).', 'error'); return null; }
        inp.source = v; if (mode === 'convert') inp.target = $('#ai-target', form).value;
      }
      return inp;
    }

    function idle() {
      resBox.innerHTML = '<div class="cx-thinking"><div data-m></div><h2 id="cx-res-h" style="font-size:18px;color:var(--c-text)">Results appear here</h2><p style="max-width:42ch;margin:0">Pick a mode, fill in the form and run it. Nothing leaves your browser in demo mode.</p></div>';
      $('[data-m]', resBox).appendChild(CX.mascot('idle', 110));
    }
    function loading() {
      resBox.innerHTML = '<div class="cx-thinking"><div data-m></div><h2 id="cx-res-h" style="font-size:18px;color:var(--c-text)">Codely is working…</h2><p style="margin:0">' + (status && status.connected ? 'Waiting for the AI model. This can take up to a minute.' : 'Demo mode: assembling a result.') + '</p><button type="button" class="btn sm" data-cancel>' + icon('stop') + 'Cancel</button></div>';
      $('[data-m]', resBox).appendChild(CX.mascot('thinking', 110));
      $('[data-cancel]', resBox).onclick = function () { if (ctrl) ctrl.abort(); };
    }
    function failed(e) {
      var cancelled = e && e.name === 'AbortError';
      resBox.innerHTML = '<div class="cx-thinking"><div data-m></div><h2 id="cx-res-h" style="font-size:18px;color:var(--c-text)">' + (cancelled ? 'Cancelled' : 'That did not work') + '</h2><p style="max-width:46ch;margin:0">' + esc(cancelled ? 'Nothing was saved.' : (e && e.message) || 'Unknown error') + '</p><div class="cx-row"><button type="button" class="btn pri sm" data-retry>' + icon('refresh') + 'Try again</button>' + (!cancelled && status && status.connected ? '<button type="button" class="btn sm" data-demo>Use demo mode</button>' : '') + '</div></div>';
      $('[data-m]', resBox).appendChild(CX.mascot(cancelled ? 'idle' : 'confused', 110));
      $('[data-retry]', resBox).onclick = function () { run(lastInput); };
      var dm = $('[data-demo]', resBox); if (dm) dm.onclick = function () { provider = CodelyAI.demoProvider(CX.engine); status = { connected: false }; run(lastInput); };
      if (window.Codely && window.Codely.emit) window.Codely.emit(cancelled ? 'ai-done' : 'error', {});
    }
    function run(inp) {
      if (!inp || !provider) return;
      lastInput = inp;
      if (ctrl) ctrl.abort();
      ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var myCtrl = ctrl;
      loading();
      if (window.Codely && window.Codely.emit) window.Codely.emit('ai-thinking', {});
      var send = inp;
      if (status && status.connected && inp.componentId && CX.reg.byId[inp.componentId]) { var rc = CX.reg.byId[inp.componentId]; send = Object.assign({}, inp, { name: rc.name, html: rc.code.html, css: rc.code.css, js: rc.code.js }); }
      provider.run(mode, send, myCtrl && myCtrl.signal).then(function (res) {
        if (myCtrl !== ctrl) return;
        var saved = null;
        try { saved = CX.store.addAIHistory({ mode: mode, prompt: inp.prompt || inp.source || inp.componentId || inp.name || '', provider: res.provider, result: res }); } catch (e) {}
        show(res, inp, saved);
        renderHist();
        if (window.Codely && window.Codely.emit) window.Codely.emit('ai-done', {});
      }).catch(function (e) { if (myCtrl === ctrl) failed(e); });
    }

    function show(res, inp, entry) {
      current = res;
      var needs = res.warnings.indexOf('needs-input') !== -1, unsupported = res.warnings.indexOf('unsupported-direction') !== -1;
      var warns = res.warnings.filter(function (w) { return w !== 'needs-input' && w !== 'unsupported-direction'; });
      var hasCode = !!(res.code.html || res.code.css || res.code.js);
      if (needs || unsupported || (!hasCode && !res.files.length && !res.explanation.length)) {
        resBox.innerHTML = '<div class="cx-thinking"><div data-m></div><h2 id="cx-res-h" style="font-size:18px;color:var(--c-text)">' + esc(needs ? 'I need a bit more' : unsupported ? 'Not available in demo mode' : res.title) + '</h2><p style="max-width:46ch;margin:0">' + esc(res.summary) + '</p></div>';
        $('[data-m]', resBox).appendChild(CX.mascot(needs ? 'waiting' : 'confused', 110));
        return;
      }
      var name = res.title, layout = res.code.html && /<(section|header|nav|footer)\b/i.test(res.code.html) && res.code.html.length > 1500 ? 'full' : 'center', activeSource = res.source || null;
      function sourceMarkup(source) {
        var rec = source && source.componentId && CX.reg.byId[source.componentId];
        if (!rec) return '<div class="cx-info" data-source><b>Source provenance unavailable</b><span class="cx-hint">This result is not attributed to an approved registry implementation.</span></div>';
        return '<div class="cx-info" data-source><div><b>Approved source</b><br><a href="#component/' + esc(rec.slug) + '">' + esc(rec.name) + '</a></div><div><b>Variant</b><br><span data-source-variant>' + esc(source.variant || 'default') + '</span></div><div><b>Compatibility</b><br><span data-source-frameworks>' + esc(rec.frameworks.join(', ')) + '</span></div></div>';
      }
      resBox.innerHTML = '<div class="cx-stack"><div class="cx-row" style="justify-content:space-between;align-items:flex-start"><div><h2 id="cx-res-h" style="font-size:20px">' + esc(res.title) + '</h2><p class="cx-muted" style="margin:4px 0 0">' + esc(res.summary) + '</p></div><span class="cx-badge ' + (res.provider === 'demo' ? '' : 'vio') + '">' + (res.provider === 'demo' ? 'Demo mode' : 'AI: ' + esc(res.provider || 'server')) + '</span></div>' +
        (warns.length ? '<ul class="cx-hint" style="margin:0;padding-left:18px">' + warns.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul>' : '') +
        sourceMarkup(activeSource) +
        (hasCode ? '<div class="cx-row"><button type="button" class="btn sm pri" data-pg>' + icon('code') + 'Open in Playground</button><button type="button" class="btn sm" data-proj aria-haspopup="menu" aria-expanded="false">' + icon('folder') + 'Save to project</button><button type="button" class="btn sm" data-cp>' + icon('copy') + 'Copy</button><button type="button" class="btn sm" data-zip>' + icon('download') + 'ZIP</button></div>' : '') +
        (res.variants.length ? '<div class="cx-tabs" role="tablist" aria-label="Variants">' + res.variants.map(function (v, i) { return '<button type="button" role="tab" class="cx-tab" data-vi="' + i + '" aria-selected="' + (i === 0) + '">' + esc(v.title) + '</button>'; }).join('') + '</div>' : '') +
        (res.properties.length ? '<div class="cx-card cx-stack" data-custom><h3 style="font-size:16px">Customize selected implementation</h3>' + res.properties.map(function (property, index) { return '<label>' + esc(property.label) + '<input class="cx-input" data-property="' + index + '" data-property-value="' + esc(property.value) + '" type="' + (property.type === 'color' ? 'color' : 'text') + '" value="' + esc(property.value) + '"></label>'; }).join('') + '<p class="cx-hint">Changes update this preview, inspected code and downloaded implementation together.</p></div>' : '') +
        (hasCode ? '<div data-stage></div>' : '') + '<div data-code></div>' +
        (res.explanation.length ? '<div class="cx-stack"><h3 style="font-size:16px">Explanation</h3>' + res.explanation.map(function (x) { return '<div class="cx-panel"><b>' + esc(x.heading) + '</b><p class="cx-muted" style="margin:6px 0 0;font-size:14px;white-space:pre-wrap">' + esc(x.body) + '</p></div>'; }).join('') + '</div>' : '') +
        '<div class="cx-info">' + (res.accessibility.length ? '<div class="cx-card"><h3>Accessibility</h3><ul>' + res.accessibility.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul></div>' : '') +
        (res.install.length || res.dependencies.length ? '<div class="cx-card"><h3>Install and use</h3><ul>' + res.dependencies.map(function (d) { return '<li>Needs <code>' + esc(d) + '</code></li>'; }).join('') + res.install.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul></div>' : '') + '</div>' +
        (hasCode ? '<div class="cx-card" data-a11y><h3>Accessibility check</h3></div>' : '') + '</div>';
      var code = res.code;
      function files() { if (res.files.length) return res.files; var f = CX.fmt({ name: name, html: code.html, css: code.css, js: code.js }); return [{ path: 'index.html', content: f.html }, { path: 'style.css', content: f.css }, { path: 'script.js', content: f.js }].filter(function (f) { return f.content; }); }
      var viewer = CX.codeViewer(files());
      $('[data-code]', resBox).appendChild(viewer);
      if (hasCode) {
        var st = CX.stage({ getCode: function () { return CX.codeFor(null, code); }, layout: layout, title: 'Preview of ' + name, height: 380, compact: true });
        $('[data-stage]', resBox).appendChild(st); st.refresh();
        function updateSource(source) { activeSource = source || null; var old = $('[data-source]', resBox); if (old) old.outerHTML = sourceMarkup(activeSource); }
        function replaceValue(value, from, to) { return String(value || '').split(from).join(to); }
        $$('[data-property]', resBox).forEach(function (input) { input.onchange = function () { var from = input.getAttribute('data-property-value'), to = input.value; if (!from || from === to) return; code = { html: replaceValue(code.html, from, to), css: replaceValue(code.css, from, to), js: replaceValue(code.js, from, to) }; input.setAttribute('data-property-value', to); res.files = []; st.refresh(); viewer.setFiles(files()); }; });
        $$('[data-vi]', resBox).forEach(function (b) { b.onclick = function () { var variant = res.variants[+b.getAttribute('data-vi')]; code = variant.code; updateSource(variant.source); $$('[data-vi]', resBox).forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); }); st.refresh(); viewer.setFiles(files()); }; });
        $('[data-pg]', resBox).onclick = function () { CX.openInPlayground({ name: name, code: code, layout: layout, componentId: res.source && res.source.componentId }); };
        $('[data-proj]', resBox).onclick = function () { CX.projectMenu(this, { name: name, layout: layout, code: code, source: 'ai', componentId: res.source && res.source.componentId, label: 'From AI Studio (' + mode + ')' }); };
        $('[data-cp]', resBox).onclick = function () { CX.copy(res.files.length ? res.files.map(function (f) { return '// ' + f.path + '\n' + f.content; }).join('\n\n') : CodelyConvert.allInOne(code), 'Code'); };
        $('[data-zip]', resBox).onclick = function () { CX.exportZip(Object.assign({ name: name }, code), ['html', 'react', 'tsx', 'next', 'systeme'], res.accessibility); };
        $('[data-a11y]', resBox).appendChild(CX.a11yPanel(function () { return CX.codeFor(null, code); }, layout));
        CX.mascotEvent('celebrate');
      }
    }

    function renderHist() {
      var h = CX.store.aiHistory(), box = $('[data-hist]', root);
      box.innerHTML = h.length ? h.slice(0, 12).map(function (x) { return '<button type="button" data-h="' + esc(x.id) + '"><b>' + esc(x.result && x.result.title || x.mode) + '</b><small>' + esc(x.mode) + ' · ' + esc(x.provider) + ' · ' + esc(U.ago(x.at)) + '</small></button>'; }).join('') : '<p class="cx-hint" style="margin:0">Your last 40 results are kept in this browser.</p>';
      $$('[data-h]', box).forEach(function (b) { b.onclick = function () { openHist(b.getAttribute('data-h')); }; });
    }
    function openHist(id) {
      var e = CX.store.aiHistory().filter(function (x) { return x.id === id; })[0];
      if (!e || !e.result) { CX.notify('That result is no longer stored.', 'info'); return; }
      setMode(e.mode, true); show(e.result, {}, e);
    }
    $('[data-clearh]', root).onclick = function () { CX.confirm('Clear AI history?', 'Removes stored AI results from this browser. Anything you saved to projects stays.', 'Clear history', true).then(function (ok) { if (ok) { CX.store.clearAIHistory(); renderHist(); } }); };

    function setMode(m, keep) {
      mode = m;
      $$('[data-mode]', root).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mode') === m)); });
      renderForm();
      CX.setQuery('ai', { mode: m === 'generate' ? '' : m, component: q.component });
      if (!keep) idle();
    }
    $$('[data-mode]', root).forEach(function (b) { b.onclick = function () { setMode(b.getAttribute('data-mode')); }; });
    form.addEventListener('submit', function (e) { e.preventDefault(); var inp = collect(); if (!inp) return; if (!provider) { CX.aiStatus().then(function () { run(inp); }); return; } run(inp); });
    form.addEventListener('keydown', function (e) { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit')); } });
    form.addEventListener('input', function (e) { if (e.target.id === 'ai-prompt') { $('#ai-perr', form).textContent = ''; e.target.removeAttribute('aria-invalid'); } });

    renderForm(); renderHist();
    if (q.history) openHist(q.history); else idle();
    /* deep links: #ai?prompt=...&run=1 runs immediately (used by the homepage search) */
    if (q.run && (q.prompt || q.component)) CX.aiStatus().then(function () { var inp = collect(); if (inp) run(inp); });
  };

  /* ================= LEARN ================= */
  function lessons() { return window.CODELY_LESSONS || []; }
  V.learn = function (root, r) {
    if (r.sub) return lesson(root, r.sub);
    CX.setMeta('Learn', 'Short, practical lessons on building accessible, responsive UI with HTML, CSS, JavaScript and React.');
    var L = lessons(), level = r.q.level || '';
    root.innerHTML = '<div class="cx-page"><div class="cx-head"><div><span class="cx-eyebrow">Learning center</span><h1>Learn</h1><p>Short lessons written by the Codely Team. Every example runs in the Playground.</p></div><div class="cx-seg" role="group" aria-label="Level">' + ['', 'Beginner', 'Intermediate', 'Advanced'].map(function (l) { return '<button type="button" data-lv="' + l + '" aria-pressed="' + (l === level) + '">' + (l || 'All') + '</button>'; }).join('') + '</div></div><div class="cx-grid" style="--min:280px" data-list></div></div>';
    function render() {
      var list = $('[data-list]', root); list.innerHTML = '';
      L.filter(function (x) { return !level || x.level === level; }).forEach(function (x, i) {
        list.appendChild(el('a', { class: 'cx-card hoverable', href: '#learn/' + x.slug, style: 'text-decoration:none;color:inherit;display:flex;flex-direction:column;gap:8px' }, '<span class="cx-mono cx-subtle">' + String(L.indexOf(x) + 1).padStart(2, '0') + ' · ' + esc(x.level) + ' · ' + x.minutes + ' min</span><h3 style="margin:0">' + esc(x.title) + '</h3><p class="cx-muted" style="margin:0;font-size:14px">' + esc(x.summary) + '</p>'));
      });
      if (!list.children.length) list.appendChild(el('p', { class: 'cx-muted' }, 'No lessons at this level yet.'));
    }
    $$('[data-lv]', root).forEach(function (b) { b.onclick = function () { level = b.getAttribute('data-lv'); $$('[data-lv]', root).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); CX.setQuery('learn', { level: level }); render(); }; });
    render();
  };
  function lesson(root, slug) {
    var L = lessons(), i = -1;
    L.forEach(function (x, j) { if (x.slug === slug) i = j; });
    if (i === -1) return V['404'](root);
    var x = L[i], prev = L[i - 1], next = L[i + 1];
    CX.setMeta(x.title + ' (lesson)', x.summary);
    root.innerHTML = '<div class="cx-page"><nav class="cx-crumbs" aria-label="Breadcrumb"><a href="#learn">Learn</a><span aria-hidden="true">/</span><span aria-current="page">' + esc(x.title) + '</span></nav><article class="cx-lesson"><span class="cx-eyebrow">' + esc(x.level) + ' · ' + x.minutes + ' min read</span><h1>' + esc(x.title) + '</h1><p style="font-size:18px">' + esc(x.summary) + '</p><div data-body></div>' +
      (x.related && x.related.length ? '<h2>Components that use this</h2><div class="cx-results grid" data-rel></div>' : '') +
      '<nav class="cx-pn" aria-label="Lessons">' + (prev ? '<a href="#learn/' + prev.slug + '"><small>Previous</small>' + esc(prev.title) + '</a>' : '<span></span>') + (next ? '<a class="next" href="#learn/' + next.slug + '"><small>Next</small>' + esc(next.title) + '</a>' : '') + '</nav></article></div>';
    var body = $('[data-body]', root);
    x.sections.forEach(function (s) {
      var sec = el('section');
      sec.innerHTML = (s.h ? '<h2>' + esc(s.h) + '</h2>' : '') + (s.p || []).map(function (p) { return '<p>' + inline(p) + '</p>'; }).join('') + (s.list ? '<ul>' + s.list.map(function (p) { return '<li>' + inline(p) + '</li>'; }).join('') + '</ul>' : '') + (s.tip ? '<p class="cx-tip">' + inline(s.tip) + '</p>' : '');
      if (s.code) {
        var files = [];
        if (s.code.html) files.push({ path: 'index.html', content: s.code.html });
        if (s.code.css) files.push({ path: 'style.css', content: s.code.css });
        if (s.code.js) files.push({ path: 'script.js', content: s.code.js });
        if (s.code.jsx) files.push({ path: s.code.file || 'Component.jsx', content: s.code.jsx });
        sec.appendChild(CX.codeViewer(files));
        if (s.code.html) { var b = el('button', { type: 'button', class: 'btn sm', style: 'margin-top:-8px' }, icon('code') + 'Try it in the Playground'); b.onclick = function () { CX.openInPlayground({ name: x.title + ' example', code: s.code, layout: 'center' }); }; sec.appendChild(b); }
      }
      body.appendChild(sec);
    });
    var rel = $('[data-rel]', root);
    if (rel) x.related.forEach(function (id) { if (CX.reg.byId[id]) rel.appendChild(CX.card(CX.reg.byId[id])); });
  }
  /* `code` and **bold** in lesson text; everything else is escaped. */
  function inline(t) { return esc(t).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>'); }

  /* ================= PRICING ================= */
  V.pricing = function (root) {
    CX.setMeta('Pricing', 'Codely is free while it grows. Pro and Team plans are coming soon.');
    var n = CX.reg.list.length;
    function plan(name, price, desc, feats, cta, hi) {
      return '<div class="cx-card cx-stack" style="' + (hi ? 'border-color:var(--c-primary-line);box-shadow:0 0 0 1px var(--c-primary-line)' : '') + '"><div class="cx-row" style="justify-content:space-between"><h2 style="font-size:20px">' + name + '</h2>' + (hi ? '<span class="cx-badge pri">Available now</span>' : '<span class="cx-badge vio">Coming Soon</span>') + '</div><div style="font:700 30px/1 var(--font-head)">' + price + '</div><p class="cx-muted" style="margin:0">' + desc + '</p><ul style="margin:0;padding-left:18px;color:var(--c-muted);line-height:1.9">' + feats.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul>' + cta + '</div>';
    }
    root.innerHTML = '<div class="cx-page"><div class="cx-head"><div><span class="cx-eyebrow">Pricing</span><h1>Free while Codely grows</h1><p>Everything that works today is free. Paid plans will add hosted AI credits, cloud sync and team features. No prices are set yet.</p></div></div>' +
      '<div class="cx-grid" style="--min:280px">' +
      plan('Free', '$0', 'For creators, designers and developers.', ['All ' + n + ' components with live previews', 'Playground with versions and visual controls', 'AI Studio in demo mode, or connect your own AI provider on your server', 'Projects, collections, favorites and brand kits (stored in your browser)', 'Export to HTML, React, TypeScript, Next.js and Systeme.io', 'Accessibility checker'], '<a class="btn pri" href="#components">Start building</a>', true) +
      plan('Pro', 'Coming Soon', 'For freelancers who ship every week.', ['Hosted AI generation (no server setup)', 'Cloud sync across devices', 'Private share links with expiry', 'Priority new components'], '<button type="button" class="btn" disabled>Coming Soon</button>') +
      plan('Team', 'Coming Soon', 'For agencies and product teams.', ['Shared projects and brand kits', 'Roles and permissions', 'Review comments on components'], '<button type="button" class="btn" disabled>Coming Soon</button>') +
      '</div><section class="cx-section"><h2>Questions</h2><div class="cx-stack cx-mt-s">' + [['Can I use the components in client work?', 'Yes. Components in the library are original work by the Codely Team and are free to use in personal and commercial projects. See the README in each export.'], ['Do I need an API key?', 'No. AI Studio runs in demo mode without one. If you host Codely yourself you can add a key on the server to use a real AI model; it is never sent to the browser.'], ['Where is my data stored?', 'In your browser (local storage). Export it from Settings to back it up or move it to another browser.']].map(function (f) { return '<details class="cx-panel"><summary style="cursor:pointer;font-weight:600">' + f[0] + '</summary><p class="cx-muted" style="margin:8px 0 0">' + f[1] + '</p></details>'; }).join('') + '</div></section>' + CX.footer() + '</div>';
  };

  /* ================= ABOUT ================= */
  /* The founder portrait is excluded from the repository until its publication is approved.
     Set to true and add codely-brand/founder-portrait.webp to show it in the approved layout. */
  var FOUNDER_PORTRAIT_PUBLISHED = false;
  V.about = function (root) {
    CX.setMeta('About', CX.POSITIONING);
    var products = [
      ['Website & Funnel Creator', 'Available now', 'Start from a complete kit, edit pages and sections, apply design tokens, preview responsive layouts, save locally and download the supported project package.', '#create', 'Open Creator'],
      ['Codely UI', 'Available now', 'Discover verified component previews, accessibility notes, source formats and real installation guidance.', '#components', 'Explore components'],
      ['Codely Prompts', 'Available now', 'Build concise or comprehensive portable instructions with bounded context from a saved local project.', '#prompts', 'Build an instruction'],
      ['Playground', 'Available now', 'Edit component code, preview it inside an isolated sandbox and keep local versions.', '#playground', 'Open Playground'],
      ['Design Systems', 'Available now', 'Create local brand kits and export supported color, typography and token formats.', '#brand-kits', 'Open brand kits'],
      ['Codely AI & Remix', 'Available with limits', 'Use deterministic local workflows today. Hosted generation works only when an authorized server-side provider is configured.', '#ai', 'Open AI Studio'],
      ['Component Factory', 'Developer tooling', 'Repository tooling validates published components and keeps the runtime catalog synchronized; it is not presented as a hosted no-code service.', '', '']
    ];
    root.innerHTML = '<main class="cx-page cx-about"><section class="cx-about-hero"><div><span class="cx-eyebrow">Codely — The Creative Development Platform for the AI Era</span><h1>Built by a creator, for creators.</h1><p>Build the unbelievable. Without the complexity.</p><p class="cx-about-tagline">Dream it. Design it. Vibe code it. Build it.</p><div class="cx-row cx-mt-s"><a class="btn pri" href="#create">Create a website or funnel</a><a class="btn" href="#components">Explore components</a></div></div><div data-m></div></section>' +
      '<section class="cx-about-mascot"><div class="cx-mascot-showcase"><div class="cx-mascot-glow"></div><img src="mascot.webp" alt="The official Codely mascot" class="cx-mascot-hero" width="312" height="440" loading="lazy" decoding="async"></div><div class="cx-mascot-intro"><span class="cx-eyebrow">About Codely</span><h2>The creative development platform for the AI era.</h2><p>Codely brings together design components, creative tools, and professional workflows in one connected platform. Built for creators who want to move from an idea to a finished website or funnel without losing their creative direction.</p><p>From verified UI components to design systems, from AI-assisted workflows to complete starter kits — every tool is designed to respect the creator&apos;s point of view while making professional results approachable.</p></div></section>' +
      '<section class="cx-about-founder"><div class="cx-founder-info"><span class="cx-eyebrow">Meet the founder</span><h2>Kristine Danan</h2><p class="cx-about-role">Founder &amp; Creator of Codely · Socials by Tine</p><p class="cx-about-role-sub">Freelancer · Social Media Manager · Creative Designer · Website &amp; Funnel Builder</p>' + (FOUNDER_PORTRAIT_PUBLISHED ? '<div class="cx-founder-portrait"><img src="codely-brand/founder-portrait.webp" alt="Kristine Danan, Founder of Codely" class="cx-founder-img" width="437" height="600" loading="lazy" decoding="async"></div>' : '') + '</div><div><p>Kristine is a Freelancer, Social Media Manager, Creative Designer, Web Designer and Builder, and Funnel Designer and Builder. Codely was created by a fellow creator who understands the everyday struggle of finding the right direction, moving between disconnected tools, handling technical details and still delivering professional work.</p><p>Her experience shapes a platform built to make those decisions clearer without hiding real limitations or replacing the creator&apos;s point of view.</p><p>Codely began as a UI component library and grew into a creative development platform because of how Kristine works: by reviewing every screen herself and writing down what a working creator actually needs. Clearer navigation, a single place to check and fix code, brand kits you can start from, honest labels on what is finished and what is not—many of the decisions on this site trace back to those handwritten notes.</p><p>Through Socials by Tine she works with clients who need results they can trust, and Codely holds itself to the same standard: no invented numbers, no decorative buttons, no promises the product cannot keep.</p></div></section>' +
      '<section class="cx-section"><div class="cx-about-statement"><div><h2>Founder’s Letter</h2><p class="cx-about-role">From Kristine Danan</p></div><div><p>Creators deserve tools that respect both imagination and reality. Codely is being built to reduce repeated setup, make creative decisions clearer, and help people move from an idea to work they can inspect, customize and hand off.</p><p>The promise is simple: keep the creative process approachable, preserve the creator&apos;s point of view, and stay honest about what works today and what is still being built.</p></div></div></section>' +
      '<section class="cx-section"><div class="cx-about-statement"><div><span class="cx-eyebrow">Mission</span><h2>Make extraordinary creation approachable.</h2><p>Give creators useful components, connected project tools and honest guidance so they can move from an idea to a working website or funnel—and prepare dependable implementation instructions for application work.</p></div><div><span class="cx-eyebrow">Vision</span><h2>Creative ambition without technical overwhelm.</h2><p>A dependable platform where beginners can start simply and professionals can progressively reach deeper controls, real code and supported exports.</p></div></div></section>' +
      '<section class="cx-section cx-about-philosophy"><span class="cx-eyebrow">Brand philosophy</span><h2>Clarity is a creative tool.</h2><p class="cx-about-lede">Codely is built on one idea: the less a creator has to fight their tools, the more of their own direction survives into the finished work.</p><div class="cx-about-pillars">' + [
        ['Clarity over complexity', 'Every screen should answer three questions quickly: where am I, what can I do here, and what happens next. Features earn their place by removing steps, not adding them.'],
        ['Your direction stays yours', 'Components, kits and AI suggestions are starting points. Colours, type, spacing and motion stay editable, so the result looks like your brand and not like a template.'],
        ['Honest by default', 'Codely says what works today, what is limited and what is still being built. Counts are real, previews run the real code, and exports contain exactly what they claim.']
      ].map(function (x) { return '<article><h3>' + x[0] + '</h3><p>' + x[1] + '</p></article>'; }).join('') + '</div>' +
      '<div class="cx-about-palette" aria-label="What the brand colours stand for">' + [['#B9F36B', 'Lime', 'Momentum: the next action, the thing that moves work forward.'], ['#A78BFA', 'Violet', 'Imagination: AI, creative tools and ideas still taking shape.'], ['#151719', 'Charcoal', 'Focus: a calm surface that lets your work be the brightest thing on screen.'], ['#F5F5F0', 'Off-white', 'Readability: warm, legible text that is easy on long sessions.']].map(function (c) { return '<div><span style="background:' + c[0] + '"></span><b>' + c[1] + '</b><small>' + c[2] + '</small></div>'; }).join('') + '</div></section>' +
      '<section class="cx-section"><span class="cx-eyebrow">The creative struggle</span><h2>Great ideas are often slowed by disconnected tools.</h2><div class="cx-grid cx-mt-s" style="--min:230px">' + [['Starting from zero', 'Begin with complete kits and working sections instead of an empty canvas.'], ['Losing the creative direction', 'Keep colors, typography, gradients and motion connected to the same project.'], ['Technical uncertainty', 'Preview safely, understand limitations and export only formats Codely actually supports.'], ['Too many decisions', 'Use beginner-friendly defaults, then reveal professional controls when they are useful.']].map(function (x) { return '<article class="cx-card"><h3>' + x[0] + '</h3><p class="cx-muted">' + x[1] + '</p></article>'; }).join('') + '</div></section>' +
      '<section class="cx-section"><div class="cx-about-statement"><div><span class="cx-eyebrow">Who Codely is for</span><h2>Creators who design, build and ship.</h2></div><div><p>Codely supports freelancers, social media managers, creative designers, website builders, funnel builders, developers, students and agencies—alongside vibe coders and AI-assisted application developers who need strong visual direction and reliable implementation context.</p><p>The goal is not to replace creative judgment. It is to reduce repetitive setup, preserve design intent and make supported technical handoffs easier to understand.</p></div></div></section>' +
      '<section class="cx-section"><span class="cx-eyebrow">Core values</span><div class="cx-about-values">' + [
        ['Original', 'Create distinct work instead of copying proprietary products.', 'Every component is written for Codely. Near-duplicates are held back rather than counted.'],
        ['Honest', 'Never fabricate compatibility, AI output, submissions or results.', 'Labels say "device-local", "demo mode" or "manual guide" wherever that is the truth.'],
        ['Useful', 'Every visible control should perform its stated function.', 'If a button cannot do its job yet, it is removed or clearly marked, not left as decoration.'],
        ['Accessible', 'Respect responsive layouts, keyboard use and reduced motion.', 'Components are checked for labels, contrast, focus and reduced motion before they ship.'],
        ['Crafted', 'Care about the details people feel but rarely name.', 'Spacing, focus states, empty states and motion timing get the same attention as headline features.'],
        ['Approachable', 'Beginners and professionals should both feel at home.', 'Plain-language explanations sit next to the code, and nothing assumes you already know the jargon.'],
        ['Respectful', 'Treat creators&apos; time, attention and data with care.', 'No dark patterns, no surprise uploads: your workspace stays on your device unless you choose otherwise.'],
        ['Evolving', 'Improve in public, one verified step at a time.', 'The timeline below shows what is finished and what is not, and it changes as the work does.']
      ].map(function (x, i) { return '<div><span>0' + (i + 1) + '</span><h3>' + x[0] + '</h3><p>' + x[1] + '<small class="cx-about-practice">In practice: ' + x[2] + '</small></p></div>'; }).join('') + '</div></section>' +
      '<section class="cx-section"><span class="cx-eyebrow">The Codely ecosystem</span><h2>Use what works today. See what is still developing.</h2><div class="cx-about-ecosystem">' + products.map(function (product) { return '<article data-about-product><div><h3>' + product[0] + '</h3><span class="cx-badge' + (product[1] === 'Available now' ? ' pri' : '') + '">' + product[1] + '</span></div><p>' + product[2] + '</p>' + (product[3] ? '<a data-about-link href="' + product[3] + '">' + product[4] + ' →</a>' : '') + '</article>'; }).join('') + '</div><div class="cx-local cx-mt-s"><span><b>In development.</b> Complete Agent Packs, cross-device project sync, team collaboration, hosted form submissions and full application starter kits are future work. Codely does not present them as available today.</span></div></section>' +
      '<section class="cx-section"><h2>Development timeline</h2><p class="cx-muted">A factual view of how the product has grown—and what remains unfinished.</p><div class="cx-about-ecosystem"><article><div><h3>Library foundation</h3><span class="cx-badge pri">Available now</span></div><p>Original components, safe previews, discovery, customization and bounded code exports established Codely&apos;s working base.</p></article><article><div><h3>Connected creative tools</h3><span class="cx-badge pri">Available now</span></div><p>Remix, Playground, prompts, design tools and local projects began sharing real resources instead of becoming separate catalogs.</p></article><article><div><h3>Creator workflows</h3><span class="cx-badge pri">Available now</span></div><p>Website and funnel kits added editable pages, sections, responsive previews, revisions, recovery and honest configuration exports.</p></article><article><div><h3>AI-era handoff</h3><span class="cx-badge">In development</span></div><p>Project-aware AI, account sync, professional workspaces and complete Agent Packs remain gated by verified contracts and integration testing.</p></article></div></section>' +
      '<section class="cx-section" data-about-community><div class="cx-about-statement"><div><h2>Community and feedback</h2></div><div><p>Codely is being shaped around the practical work of creators, designers, developers, freelancers and agencies. A dedicated in-product feedback and community workflow is still in development.</p><p>Until a verified channel is connected, Codely will not present a decorative form or pretend that a message was submitted.</p></div></div></section>' +
      '<section class="cx-section"><div class="cx-about-statement"><div><span class="cx-eyebrow">Credits</span><h2>Built with care.</h2></div><div><p>Codely is designed and developed by Kristine Danan. Component development, accessibility auditing, design system standardization and quality engineering are supported by a coordinated multi-agent development team working under the founder&apos;s direction.</p><p>All components are original creations. Codely does not copy proprietary products, use unlicensed assets or redistribute protected work. Space Grotesk, Inter and JetBrains Mono are used under their respective open-source licenses.</p></div></div></section>' +
      '<section class="cx-about-promise"><span class="cx-eyebrow">The Codely Promise</span><h2>Powerful enough for real work. Clear enough to enjoy using.</h2><p>Codely will communicate what is working, what remains limited and what an export contains—so creators can make informed decisions for their own projects and their clients.</p><a class="btn pri" href="#create">Start a project</a></section>' + CX.footer() + '</main>';
    $('[data-m]', root).appendChild(CX.mascot('welcome', 120));
    var portraitImg = $('.cx-founder-img', root);
    if (portraitImg) {
      portraitImg.onerror = function () {
        this.style.display = 'none';
        var wrap = this.closest('.cx-founder-portrait');
        if (wrap) wrap.style.display = 'none';
      };
    }
  };
})();
