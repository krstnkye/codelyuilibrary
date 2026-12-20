/* SaaS app shell — behaviour. ES5, no dependencies. Every handler degrades gracefully if its markup is absent. */
(function () {
  'use strict';
  var root = document.documentElement;
  function $(sel, scope) { return (scope || document).querySelector(sel); }
  function $$(sel, scope) { return [].slice.call((scope || document).querySelectorAll(sel)); }
  function store(key, value) { try { if (value === undefined) return localStorage.getItem(key); localStorage.setItem(key, value); } catch (e) { return null; } }

  /* Theme toggle. assets/theme.js applies the saved or OS theme before paint. */
  if (!root.getAttribute('data-theme')) root.setAttribute('data-theme', 'light');
  $$('[data-theme-toggle]').forEach(function (btn) {
    function label() { var dark = root.getAttribute('data-theme') === 'dark'; btn.setAttribute('aria-pressed', String(dark)); btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme'); }
    label();
    btn.addEventListener('click', function () { var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; root.setAttribute('data-theme', next); store('kit-theme', next); label(); });
  });

  /* Toast for status messages (announced politely). */
  var toastEl = $('[data-toast]'), toastTimer;
  function toast(msg) { if (!toastEl) return; toastEl.textContent = msg; toastEl.classList.add('is-visible'); clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.classList.remove('is-visible'); }, 4200); }

  /* Mobile navigation disclosure. */
  var shell = $('.shell'), toggle = $('[data-menu-toggle]'), sidebar = $('#sidebar');
  if (shell && toggle && sidebar) {
    function setOpen(open) { shell.classList.toggle('nav-open', open); toggle.setAttribute('aria-expanded', String(open)); if (open) { var first = $('a', sidebar); if (first) first.focus(); } }
    toggle.addEventListener('click', function () { setOpen(!shell.classList.contains('nav-open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && shell.classList.contains('nav-open')) { setOpen(false); toggle.focus(); } });
    document.addEventListener('click', function (e) { if (shell.classList.contains('nav-open') && !sidebar.contains(e.target) && !toggle.contains(e.target)) setOpen(false); });
  }

  /* Dashboard: load data with real loading, empty and error states.
     Demo controls: ?state=empty | error | slow simulate those conditions so they can be reviewed. */
  var region = $('[data-approvals]');
  if (region) {
    var params = new URLSearchParams(location.search), mode = params.get('state'), body = $('tbody', region), view = $('[data-view]', region), items = [];
    var money = function (n, c) { try { return new Intl.NumberFormat(undefined, { style: 'currency', currency: c }).format(n); } catch (e) { return c + ' ' + n.toFixed(2); } };
    function show(name) { $$('[data-state]', region).forEach(function (el) { el.hidden = el.getAttribute('data-state') !== name; }); region.setAttribute('aria-busy', String(name === 'loading')); }
    function stats(summary) { $$('[data-stat]').forEach(function (el) { var k = el.getAttribute('data-stat'); el.textContent = summary && summary[k] != null ? (k === 'averageHoursToApprove' ? summary[k] + ' h' : summary[k]) : '—'; }); }
    function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
    function render() {
      var filter = view ? view.value : 'pending', rows = items.filter(function (i) { return filter === 'all' || i.status === filter; });
      if (!rows.length) { show('empty'); return; }
      body.innerHTML = rows.map(function (i) {
        return '<tr><td><input type="checkbox" data-select value="' + esc(i.id) + '" aria-label="Select ' + esc(i.title) + '"' + (i.status !== 'pending' ? ' disabled' : '') + '></td>' +
          '<td><strong>' + esc(i.title) + '</strong><br><small class="hide-sm" style="color:var(--color-text-muted)">' + esc(i.id) + '</small></td>' +
          '<td class="hide-sm">' + esc(i.requester) + '</td><td class="hide-sm">' + esc(i.submitted) + '</td>' +
          '<td class="num">' + esc(money(i.amount, i.currency)) + '</td><td><span class="pill pill-' + esc(i.status) + '">' + esc(i.status.charAt(0).toUpperCase() + i.status.slice(1)) + '</span></td></tr>';
      }).join('');
      show('ready'); sync();
    }
    var bulk = $('[data-bulk-approve]', region), count = $('[data-selected-count]', region), all = $('[data-select-all]', region);
    function selected() { return $$('[data-select]:checked', region); }
    function sync() { var n = selected().length; if (count) count.textContent = n ? n + ' selected' : 'None selected'; if (bulk) bulk.disabled = !n; if (all) { var boxes = $$('[data-select]:not([disabled])', region); all.checked = !!boxes.length && n === boxes.length; all.indeterminate = n > 0 && n < boxes.length; } }
    region.addEventListener('change', function (e) { if (e.target === all) $$('[data-select]:not([disabled])', region).forEach(function (b) { b.checked = all.checked; }); sync(); });
    if (view) view.addEventListener('change', render);
    if (bulk) bulk.addEventListener('click', function () {
      var ids = selected().map(function (b) { return b.value; });
      items.forEach(function (i) { if (ids.indexOf(i.id) >= 0) i.status = 'approved'; });
      render(); toast(ids.length + ' approved in this browser only. Connect your API in assets/kit.js to save changes.');
    });
    function load() {
      show('loading'); stats(null);
      var delay = mode === 'slow' ? 2500 : 250;
      setTimeout(function () {
        if (mode === 'error') { show('error'); return; }
        fetch('data/approvals.json', { headers: { Accept: 'application/json' } })
          .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
          .then(function (data) { items = mode === 'empty' ? [] : data.items; stats(mode === 'empty' ? { pending: 0, approvedThisMonth: 0, averageHoursToApprove: 0 } : data.summary); render(); })
          .catch(function () { show('error'); var hint = $('[data-error-hint]', region); if (hint && location.protocol === 'file:') hint.textContent = 'Browsers block data loading from file:// pages. Serve the folder over HTTP (see README) and retry.'; });
      }, delay);
    }
    $$('[data-retry]', region).forEach(function (b) { b.addEventListener('click', function () { mode = null; load(); }); });
    load();
  }

  /* Forms: inline validation; never pretend a submission succeeded. */
  $$('form[data-validate]').forEach(function (form) {
    form.setAttribute('novalidate', '');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      $$('input[required], select[required]', form).forEach(function (input) {
        var msg = '', err = document.getElementById((input.getAttribute('aria-describedby') || '').split(' ').filter(function (id) { return /-error$/.test(id); })[0]);
        if (!input.value.trim()) msg = 'This field is required.';
        else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) msg = 'Enter an email address like name@example.com.';
        else if (input.minLength > 0 && input.value.length < input.minLength) msg = 'Use at least ' + input.minLength + ' characters.';
        input.setAttribute('aria-invalid', msg ? 'true' : 'false'); if (err) err.textContent = msg;
        if (msg && !firstBad) firstBad = input;
      });
      if (firstBad) { firstBad.focus(); return; }
      var mode = form.getAttribute('data-validate');
      if (mode === 'local') {
        $$('input, select', form).forEach(function (el) { if (el.name) store('kit-setting-' + el.name, el.type === 'checkbox' ? String(el.checked) : el.value); });
        toast('Saved in this browser. Connect your API to sync settings across devices.');
      } else {
        var status = $('[data-form-status]', form); if (status) { status.hidden = false; status.textContent = 'Sign-in is not connected yet. Nothing was sent. Connect an auth provider (see README).'; status.focus(); }
      }
    });
    if (form.getAttribute('data-validate') === 'local') $$('input, select', form).forEach(function (el) { var v = el.name && store('kit-setting-' + el.name); if (v == null) return; if (el.type === 'checkbox') el.checked = v === 'true'; else el.value = v; });
  });
})();
