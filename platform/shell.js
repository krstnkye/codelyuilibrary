/* Codely platform — shell
   Namespace (window.CX), router hook, top navigation, theme switcher, command palette,
   dialogs, menus, toasts, mascot controller, code viewer, sandboxed preview stage,
   accessibility panel and the shared component card. Views live in platform/*.js. */
(function () {
  'use strict';
  var CX = window.CX = window.CX || {};
  var views = CX.views = {};
  var API = null; /* app.js CAPI, set in init */

  /* ---------------- tiny DOM helpers ---------------- */
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function $(s, p) { return (p || document).querySelector(s); }
  function $$(s, p) { return [].slice.call((p || document).querySelectorAll(s)); }
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (typeof attrs === 'string') { e.className = attrs; }
    else if (attrs) Object.keys(attrs).forEach(function (k) { if (attrs[k] === false || attrs[k] == null) return; if (k === 'class') e.className = attrs[k]; else e.setAttribute(k, attrs[k] === true ? '' : attrs[k]); });
    if (html != null) e.innerHTML = html;
    return e;
  }
  function debounce(fn, ms) { var t; return function () { var a = arguments, s = this; clearTimeout(t); t = setTimeout(function () { fn.apply(s, a); }, ms); }; }
  function fmtDate(iso) { try { var d = new Date(iso); return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) + ', ' + d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }); } catch (e) { return iso; } }
  function ago(iso) { var s = (Date.now() - new Date(iso).getTime()) / 1000; if (s < 60) return 'just now'; if (s < 3600) return Math.floor(s / 60) + ' min ago'; if (s < 86400) return Math.floor(s / 3600) + ' h ago'; return Math.floor(s / 86400) + ' d ago'; }
  CX.util = { esc: esc, $: $, $$: $$, el: el, debounce: debounce, fmtDate: fmtDate, ago: ago };

  /* ---------------- icons (original, stroke-based) ---------------- */
  var P = {
    search: '<circle cx="8.5" cy="8.5" r="5.5"/><path d="M13 13l4 4"/>', copy: '<rect x="6" y="6" width="10" height="10" rx="2"/><path d="M4 13V5a1 1 0 0 1 1-1h8"/>',
    star: '<path d="M10 2.8l2.1 4.4 4.8.6-3.5 3.3.9 4.8L10 13.6l-4.3 2.3.9-4.8L3.1 7.8l4.8-.6z"/>', eye: '<path d="M1.5 10S4.5 4 10 4s8.5 6 8.5 6-3 6-8.5 6S1.5 10 1.5 10z"/><circle cx="10" cy="10" r="2.5"/>',
    download: '<path d="M10 3v10M5.5 8.5L10 13l4.5-4.5M4 16.5h12"/>', play: '<path d="M6 4l10 6-10 6z"/>', pause: '<rect x="5" y="4" width="3" height="12" rx="1"/><rect x="12" y="4" width="3" height="12" rx="1"/>', plus: '<path d="M10 4v12M4 10h12"/>',
    folder: '<path d="M2.5 5.5a1 1 0 0 1 1-1h4l2 2h7a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1z"/>', layers: '<path d="M10 2.5l7.5 4-7.5 4-7.5-4z"/><path d="M2.5 10.5l7.5 4 7.5-4"/>',
    spark: '<path d="M10 2.5l1.6 4.4 4.4 1.6-4.4 1.6L10 14.5l-1.6-4.4L4 8.5l4.4-1.6z"/><path d="M15.5 13.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
    sun: '<circle cx="10" cy="10" r="3.5"/><path d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M4 4l1.4 1.4M14.6 14.6L16 16M4 16l1.4-1.4M14.6 5.4L16 4"/>', moon: '<path d="M16.5 12.5A7 7 0 0 1 7.5 3.5a7 7 0 1 0 9 9z"/>',
    desktop: '<rect x="2" y="3.5" width="16" height="10.5" rx="1.5"/><path d="M7 17h6M10 14v3"/>', tablet: '<rect x="4" y="2" width="12" height="16" rx="2"/><path d="M9 15.5h2"/>', mobile: '<rect x="6" y="2" width="8" height="16" rx="2"/><path d="M9.2 15.5h1.6"/>',
    laptop: '<rect x="4" y="4" width="12" height="9" rx="1"/><path d="M2 16h16"/>', wide: '<rect x="1.5" y="4.5" width="17" height="9" rx="1.5"/><path d="M8 16.5h4"/>',
    refresh: '<path d="M3 10a7 7 0 0 1 12-4.9M17 3v4h-4M17 10a7 7 0 0 1-12 4.9M3 17v-4h4"/>', expand: '<path d="M3 8V3h5M17 8V3h-5M3 12v5h5M17 12v5h-5"/>', close: '<path d="M5 5l10 10M15 5L5 15"/>',
    undo: '<path d="M7 5L3 9l4 4"/><path d="M3 9h9a5 5 0 0 1 0 10H9"/>', redo: '<path d="M13 5l4 4-4 4"/><path d="M17 9H8a5 5 0 0 0 0 10h3"/>', save: '<path d="M4 3h10l3 3v11H3V3z"/><path d="M6 3v5h7V3M6 17v-5h8v5"/>',
    dup: '<rect x="3" y="6" width="9" height="11" rx="1.5"/><path d="M8 6V4.5A1.5 1.5 0 0 1 9.5 3h6A1.5 1.5 0 0 1 17 4.5v8a1.5 1.5 0 0 1-1.5 1.5H12"/>', reset: '<path d="M4 4v5h5"/><path d="M4.5 13a6.5 6.5 0 1 0 1.4-6.9L4 9"/>',
    trash: '<path d="M3.5 5.5h13M8 5.5V3.5h4v2M5 5.5l1 11h8l1-11"/>', edit: '<path d="M13.5 3.5l3 3L7 16H4v-3z"/>', share: '<circle cx="15" cy="4.5" r="2"/><circle cx="5" cy="10" r="2"/><circle cx="15" cy="15.5" r="2"/><path d="M6.8 9l6.4-3.5M6.8 11l6.4 3.5"/>',
    a11y: '<circle cx="10" cy="3.8" r="1.6"/><path d="M3.5 7h13M10 7v5M10 12l-3 5.5M10 12l3 5.5"/>', grid: '<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="11" y="3" width="6" height="6" rx="1"/><rect x="3" y="11" width="6" height="6" rx="1"/><rect x="11" y="11" width="6" height="6" rx="1"/>',
    list: '<path d="M7 5h10M7 10h10M7 15h10"/><circle cx="3.5" cy="5" r=".9"/><circle cx="3.5" cy="10" r=".9"/><circle cx="3.5" cy="15" r=".9"/>', book: '<path d="M3 4.5A1.5 1.5 0 0 1 4.5 3H10v14H4.5A1.5 1.5 0 0 1 3 15.5z"/><path d="M17 4.5A1.5 1.5 0 0 0 15.5 3H10v14h5.5a1.5 1.5 0 0 0 1.5-1.5z"/>',
    code: '<path d="M7 6l-4 4 4 4M13 6l4 4-4 4"/>', palette: '<path d="M10 2.5a7.5 7.5 0 1 0 0 15c1 0 1.5-.7 1.5-1.4 0-1.2-1-1.4-1-2.4 0-.8.6-1.2 1.4-1.2h2.1A3.5 3.5 0 0 0 17.5 9 7.5 7.5 0 0 0 10 2.5z"/><circle cx="6.5" cy="9" r="1"/><circle cx="9" cy="5.8" r="1"/><circle cx="13" cy="6.3" r="1"/>',
    home: '<path d="M3 9l7-5.5L17 9v7.5a1 1 0 0 1-1 1h-3.5v-5h-5v5H4a1 1 0 0 1-1-1z"/>', gear: '<circle cx="10" cy="10" r="2.6"/><path d="M10 1.8v2.4M10 15.8v2.4M1.8 10h2.4M15.8 10h2.4M4.2 4.2l1.7 1.7M14.1 14.1l1.7 1.7M4.2 15.8l1.7-1.7M14.1 5.9l1.7-1.7"/>',
    check: '<path d="M4 10.5l4 4 8-9"/>', warn: '<path d="M10 3l8 14H2z"/><path d="M10 8.5v4M10 14.8v.2"/>', link: '<path d="M8.5 11.5a3.5 3.5 0 0 0 5 0l2.5-2.5a3.5 3.5 0 0 0-5-5l-1 1"/><path d="M11.5 8.5a3.5 3.5 0 0 0-5 0L4 11a3.5 3.5 0 0 0 5 5l1-1"/>',
    up: '<path d="M10 16V4M5 9l5-5 5 5"/>', down: '<path d="M10 4v12M5 11l5 5 5-5"/>', history: '<path d="M3 10a7 7 0 1 0 2-4.9L3 7"/><path d="M3 3v4h4M10 6v4l3 2"/>', chevron: '<path d="M7 5l5 5-5 5"/>',
    stop: '<rect x="5" y="5" width="10" height="10" rx="1.5"/>', upload: '<path d="M10 14V3M5.5 7.5L10 3l4.5 4.5M4 16.5h12"/>', bolt: '<path d="M11 2L4 11h5l-1 7 7-9h-5z"/>', user: '<circle cx="10" cy="6.5" r="3.5"/><path d="M3 17.5a7 7 0 0 1 14 0"/>'
  };
  function icon(n, cls) { return '<svg class="' + (cls || '') + '" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || '') + '</svg>'; }
  CX.icon = icon;

  /* ---------------- toasts ---------------- */
  var toastBox;
  function notify(msg, type, action) {
    if (!toastBox) { toastBox = el('div', { class: 'cx-toasts', role: 'status', 'aria-live': 'polite' }); document.body.appendChild(toastBox); }
    var t = el('div', { class: 'cx-toast ' + (type || '') }, '<i aria-hidden="true"></i><span>' + esc(msg) + '</span>');
    if (action) { var b = el('button', { class: 'btn xs', type: 'button' }, esc(action.label)); b.onclick = function () { action.fn(); kill(); }; t.appendChild(b); }
    toastBox.appendChild(t);
    function kill() { t.classList.add('out'); setTimeout(function () { t.remove(); }, 200); }
    setTimeout(kill, type === 'error' ? 6000 : action ? 5000 : 2600);
    return kill;
  }
  CX.notify = notify;

  function recordRecentCopy(componentId) {
    if (!componentId || !window.CodelyActivity) return;
    var current = [];
    try { current = JSON.parse(localStorage.getItem('codely-recent') || '[]'); } catch (e) {}
    try { localStorage.setItem('codely-recent', JSON.stringify(CodelyActivity.recordCopy(current, componentId, true, 20))); } catch (e2) {}
  }
  CX.recordRecentCopy = recordRecentCopy;

  /* ---------------- dialogs (focus-trapped) ---------------- */
  var dialogStack = [];
  function dialog(opts) {
    var prev = document.activeElement;
    var inerted = [];
    var scrim = el('div', { class: 'cx-scrim cxp' });
    var d = el('div', { class: 'cx-dialog ' + (opts.size || ''), role: opts.role || 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'cxd-t' + dialogStack.length });
    d.innerHTML = '<div class="cx-dialog-h"><h2 id="cxd-t' + dialogStack.length + '">' + esc(opts.title || '') + '</h2><button type="button" class="cx-iconbtn" data-close aria-label="Close">' + icon('close') + '</button></div><div class="cx-dialog-b"></div>' + (opts.footer !== false ? '<div class="cx-dialog-f"></div>' : '');
    var body = $('.cx-dialog-b', d), foot = $('.cx-dialog-f', d);
    if (typeof opts.body === 'string') body.innerHTML = opts.body; else if (opts.body) body.appendChild(opts.body);
    scrim.appendChild(d); document.body.appendChild(scrim);
    [].forEach.call(document.body.children, function (node) { if (node !== scrim && !node.inert) { node.inert = true; inerted.push(node); } });
    var api = { el: d, body: body, foot: foot, close: close };
    function close(val) {
      if (api.closed) return; api.closed = true;
      document.removeEventListener('keydown', onKey, true);
      document.removeEventListener('focusin', onFocus, true);
      scrim.remove(); dialogStack.pop();
      inerted.forEach(function (node) { if (node.isConnected) node.inert = false; });
      if (prev && prev.focus) try { prev.focus(); } catch (e) {}
      if (opts.onClose) opts.onClose(val);
    }
    function onKey(e) {
      if (dialogStack[dialogStack.length - 1] !== api) return;
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
      if (e.key !== 'Tab') return;
      var f = $$('button:not([disabled]),a[href],input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"]),iframe', d).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
    function onFocus(e) {
      if (dialogStack[dialogStack.length - 1] !== api || d.contains(e.target)) return;
      var first = $('[autofocus]', d) || $('input,textarea,select', body) || $('.cx-dialog-f .btn:last-child', d) || $('[data-close]', d);
      if (first) first.focus();
    }
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('focusin', onFocus, true);
    scrim.addEventListener('mousedown', function (e) { if (e.target === scrim && opts.dismissable !== false) close(); });
    $('[data-close]', d).onclick = function () { close(); };
    (opts.actions || []).forEach(function (a) {
      var b = el('button', { type: 'button', class: 'btn ' + (a.kind || '') }, esc(a.label));
      b.onclick = function () { var r = a.fn ? a.fn(api) : undefined; if (r !== false) close(a.value); };
      foot.appendChild(b);
    });
    dialogStack.push(api);
    function focusInitial() { var f = $('[autofocus]', d) || $('input,textarea,select', body) || $('.cx-dialog-f .btn:last-child', d) || $('[data-close]', d); if (f) f.focus(); }
    focusInitial();
    setTimeout(function () { if (!api.closed && !d.contains(document.activeElement)) focusInitial(); }, 0);
    return api;
  }
  function confirmDialog(title, message, okLabel, danger) {
    return new Promise(function (res) {
      var done = false;
      dialog({ title: title, body: '<p class="cx-muted" style="margin:0">' + esc(message) + '</p>', role: 'alertdialog',
        actions: [{ label: 'Cancel', fn: function () { done = true; res(false); } }, { label: okLabel || 'Confirm', kind: danger ? 'danger' : 'pri', fn: function () { done = true; res(true); } }],
        onClose: function () { if (!done) res(false); } });
    });
  }
  function promptDialog(title, label, value, okLabel, hint) {
    return new Promise(function (res) {
      var done = false;
      var body = el('form', { class: 'cx-field' }, '<label for="cx-prompt-in">' + esc(label) + '</label><input class="cx-input" id="cx-prompt-in" maxlength="80" autocomplete="off" value="' + esc(value || '') + '">' + (hint ? '<span class="cx-hint">' + esc(hint) + '</span>' : '') + '<span class="cx-hint" id="cx-prompt-err" role="alert" style="color:var(--c-error)"></span>');
      var dlg;
      function submit() { var v = $('#cx-prompt-in', body).value.trim(); if (!v) { $('#cx-prompt-err', body).textContent = 'Please enter a name.'; $('#cx-prompt-in', body).setAttribute('aria-invalid', 'true'); return false; } done = true; res(v); return true; }
      body.onsubmit = function (e) { e.preventDefault(); if (submit()) dlg.close(); };
      dlg = dialog({ title: title, body: body, actions: [{ label: 'Cancel', fn: function () { done = true; res(null); } }, { label: okLabel || 'Save', kind: 'pri', fn: function () { return submit(); } }], onClose: function () { if (!done) res(null); } });
    });
  }
  CX.dialog = dialog; CX.confirm = confirmDialog; CX.prompt = promptDialog;

  /* ---------------- dropdown menus ---------------- */
  function menu(anchor, items) {
    closeMenus();
    var m = el('div', { class: 'cx-menu cxp', role: 'menu' });
    items.forEach(function (it) {
      if (it === '-') { m.appendChild(el('hr')); return; }
      if (it.header) { m.appendChild(el('div', { class: 'cx-menu-h' }, esc(it.header))); return; }
      var b = el('button', { type: 'button', role: 'menuitem', disabled: it.disabled ? true : null }, (it.icon ? icon(it.icon) : '') + '<span>' + esc(it.label) + '</span>');
      b.onclick = function () { closeMenus(); anchor.focus(); it.fn(); };
      m.appendChild(b);
    });
    document.body.appendChild(m);
    var r = anchor.getBoundingClientRect(), mw = m.offsetWidth, mh = m.offsetHeight;
    var left = Math.min(Math.max(8, r.left), window.innerWidth - mw - 8), top = r.bottom + 6;
    if (top + mh > window.innerHeight - 8) top = Math.max(8, r.top - mh - 6);
    m.style.left = left + 'px'; m.style.top = top + 'px';
    anchor.setAttribute('aria-expanded', 'true');
    var first = $('[role=menuitem]', m); if (first) first.focus();
    m.addEventListener('keydown', function (e) {
      var list = $$('[role=menuitem]:not([disabled])', m), i = list.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); list[(i + 1) % list.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); list[(i - 1 + list.length) % list.length].focus(); }
      else if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); closeMenus(); anchor.focus(); }
    });
    m.__anchor = anchor;
    return m;
  }
  function closeMenus() { $$('.cx-menu').forEach(function (m) { if (m.__anchor) m.__anchor.setAttribute('aria-expanded', 'false'); m.remove(); }); }
  document.addEventListener('mousedown', function (e) { if (!e.target.closest('.cx-menu') && !e.target.closest('[aria-haspopup]')) closeMenus(); });
  window.addEventListener('resize', closeMenus);
  CX.menu = menu; CX.closeMenus = closeMenus;

  /* ---------------- clipboard + downloads ---------------- */
  function copy(text, label) {
    function ok() { notify((label || 'Code') + ' copied'); CX.mascotEvent('celebrate'); return true; }
    function fallback() {
      var ta = el('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.appendChild(ta); ta.select();
      var done = false; try { done = document.execCommand('copy'); } catch (e) {}
      ta.remove();
      if (done) return ok();
      notify('Copy was blocked by the browser. Select the code and press Ctrl+C.', 'error'); return false;
    }
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).then(ok, fallback);
    return Promise.resolve(fallback());
  }
  function download(name, data, type) {
    var url, a;
    try {
      var blob = data instanceof Blob ? data : new Blob([data], { type: type || 'text/plain;charset=utf-8' });
      url = URL.createObjectURL(blob);
      a = el('a', { href: url, download: name });
      document.body.appendChild(a);
      a.click();
      notify('Download requested for ' + name + '. Check your browser downloads.');
      return true;
    } catch (error) {
      notify('The download could not start. Check your browser and try again.', 'error');
      return false;
    } finally {
      if (a) a.remove();
      if (url) setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    }
  }
  function downloadZip(name, files) {
    try { return download(name, new Blob([CodelyZip.create(files)], { type: 'application/zip' })); }
    catch (error) { notify('Could not prepare the ZIP. Review the project and try again.', 'error'); return false; }
  }
  CX.copy = copy; CX.download = download; CX.downloadZip = downloadZip;

  /* ---------------- syntax highlighting (tokenizer: escapes every piece) ---------------- */
  var TOK = /(\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->|\/\/[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|(<\/?[A-Za-z][\w.:-]*|\/?>)|\b(const|let|var|function|return|if|else|for|while|import|from|export|default|new|this|true|false|null|undefined|class|extends|async|await|try|catch|typeof|of|in)\b|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|%|ms|s|vh|vw|deg|fr)?\b)|(@[a-z-]+|\b[a-z-]+(?=\s*:\s*[^:]))/g;
  function highlight(code) {
    var out = '', last = 0, m;
    code = String(code || '');
    TOK.lastIndex = 0;
    while ((m = TOK.exec(code))) {
      out += esc(code.slice(last, m.index));
      var cls = m[1] ? 'c' : m[2] ? 's' : m[3] ? 't' : m[4] ? 'k' : m[5] ? 'n' : 'a';
      out += '<span class="' + cls + '">' + esc(m[0]) + '</span>';
      last = TOK.lastIndex;
      if (m[0] === '') TOK.lastIndex++;
    }
    return out + esc(code.slice(last));
  }
  CX.highlight = highlight;

  /* Code viewer with file tabs, copy and download. files: [{path, content}] */
  var codeViewerSeq = 0;
  function codeViewer(files, opts) {
    opts = opts || {};
    var wrap = el('div', { class: 'cx-code' }), cur = 0, viewerId = 'cx-code-' + (++codeViewerSeq);
    function selectFile(index, focusTab) {
      cur = index;
      render();
      if (focusTab) $('[data-i="' + cur + '"]', wrap).focus();
    }
    function render() {
      var f = files[cur] || { path: '', content: '' };
      wrap.innerHTML = '<div class="cx-code-h"><div role="tablist" aria-label="Files" class="cx-row">' + files.map(function (x, i) { return '<button type="button" role="tab" class="cx-file" id="' + viewerId + '-tab-' + i + '" aria-controls="' + viewerId + '-panel" aria-selected="' + (i === cur) + '" tabindex="' + (i === cur ? '0' : '-1') + '" data-i="' + i + '">' + esc(x.path) + '</button>'; }).join('') + '</div><span class="grow"></span>' +
        '<button type="button" class="btn" data-dl>' + icon('download') + 'File</button><button type="button" class="btn" data-cp>' + icon('copy') + 'Copy</button></div>' +
        '<pre id="' + viewerId + '-panel" role="tabpanel" tabindex="0" aria-labelledby="' + viewerId + '-tab-' + cur + '" aria-label="' + esc(f.path) + ' code"><code>' + highlight(f.content) + '</code></pre>';
      $$('[data-i]', wrap).forEach(function (b) {
        b.onclick = function () { selectFile(+b.getAttribute('data-i'), true); };
        b.onkeydown = function (e) {
          var tabs = $$('[data-i]', wrap), i = tabs.indexOf(b), next = -1;
          if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
          else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
          else if (e.key === 'Home') next = 0;
          else if (e.key === 'End') next = tabs.length - 1;
          if (next >= 0) { e.preventDefault(); selectFile(next, true); }
        };
      });
      $('[data-cp]', wrap).onclick = function () { copy(f.content, f.path).then(function (done) { if (done && opts.onCopy) opts.onCopy(f); }); };
      $('[data-dl]', wrap).onclick = function () { download(f.path.split('/').pop(), f.content); };
    }
    render();
    wrap.setFiles = function (fs) { files = fs; cur = Math.min(cur, fs.length - 1); render(); };
    return wrap;
  }
  CX.codeViewer = codeViewer;

  /* ---------------- mascot controller ---------------- */
  var lastCelebrate = 0, mascots = [];
  function mascot(state, size) {
    var h = size || 96, w = Math.round(h * 312 / 440);
    var m = el('span', { class: 'cx-mascot', 'aria-hidden': 'true', style: 'width:' + w + 'px;height:' + h + 'px' },
      '<span class="bot bot3d st-' + (state || 'idle') + '" style="--bh:' + h + 'px"><img class="bot-img" src="mascot.webp" alt="" width="' + w + '" height="' + h + '" loading="lazy" decoding="async" draggable="false"><span class="fx"></span></span>');
    mascots.push(m);
    return m;
  }
  function setMascot(m, state) {
    if (!m) return;
    var b = $('.bot', m); if (!b) return;
    b.className = b.className.replace(/\bst-[\w-]+/g, '').trim() + ' st-' + state;
  }
  /* Product events -> mascot states. Celebrations are rate-limited so they never get annoying. */
  CX.mascotEvent = function (ev) {
    var map = { celebrate: 'celebrating', thinking: 'thinking', coding: 'coding', fixing: 'fixing', confused: 'confused', explain: 'explaining', idle: 'idle', welcome: 'welcome', sleeping: 'sleeping' };
    if (ev === 'celebrate') { if (Date.now() - lastCelebrate < 15000) return; lastCelebrate = Date.now(); }
    mascots = mascots.filter(function (m) { return document.body.contains(m); });
    mascots.forEach(function (m) { setMascot(m, map[ev] || 'idle'); });
    var lab = window.CL_LAB && window.CL_LAB.mascot;
    if (lab && lab.play && map[ev] && map[ev] !== 'fixing') try { lab.play(map[ev]); } catch (e) {}
  };
  CX.mascot = mascot; CX.setMascot = setMascot;

  /* ---------------- sandboxed preview stage ---------------- */
  var DEVICES = [
    { k: 'mobile', n: 'Mobile', w: 360, ic: 'mobile' }, { k: 'mobile-l', n: 'Large mobile', w: 428, ic: 'mobile' }, { k: 'tablet', n: 'Tablet', w: 768, ic: 'tablet' },
    { k: 'laptop', n: 'Laptop', w: 1280, ic: 'laptop' }, { k: 'desktop', n: 'Desktop', w: 1440, ic: 'desktop' }, { k: 'wide', n: 'Wide', w: 1920, ic: 'wide' }, { k: 'fit', n: 'Fit', w: 0, ic: 'expand' }
  ];
  CX.DEVICES = DEVICES;
  /* stage({getCode() -> {html,css,js}, layout, theme, height, onError, compact}) */
  function stage(opts) {
    var s = el('div', { class: 'cx-stage' }), state = { device: opts.device || 'fit', theme: opts.theme || 'dark', errors: [] };
    s.innerHTML = '<div class="cx-stagebar"><div class="cx-seg" role="group" aria-label="Device size">' + DEVICES.filter(function (d) { return !opts.compact || /mobile$|tablet|fit/.test(d.k); }).map(function (d) {
      return '<button type="button" data-dev="' + d.k + '" aria-pressed="' + (d.k === state.device) + '" data-tip="' + d.n + (d.w ? ' · ' + d.w + 'px' : '') + '" aria-label="' + d.n + '">' + icon(d.ic) + (opts.compact ? '' : '') + '</button>';
    }).join('') + '</div><span class="cx-devlabel" data-lbl></span><span class="grow"></span>' +
      '<div class="cx-seg" role="group" aria-label="Preview background"><button type="button" data-th="dark" aria-pressed="' + (state.theme === 'dark') + '">Dark</button><button type="button" data-th="light" aria-pressed="' + (state.theme === 'light') + '">Light</button><button type="button" data-th="navy" aria-pressed="' + (state.theme === 'navy') + '">Navy</button></div>' +
      '<button type="button" class="cx-iconbtn" data-reload data-tip="Reload preview" aria-label="Reload preview">' + icon('refresh') + '</button>' +
      (opts.noExpand ? '' : '<button type="button" class="cx-iconbtn" data-expand data-tip="Larger preview" aria-label="Open larger preview">' + icon('expand') + '</button>') +
      '</div><div class="cx-viewport"><iframe title="' + esc(opts.title || 'Component preview') + '" loading="lazy"></iframe></div><div class="cx-errbar" role="status" hidden></div>';
    var frame = $('iframe', s), errbar = $('.cx-errbar', s);
    if (opts.height) frame.style.height = opts.height + 'px';
    function size() {
      var d = DEVICES.filter(function (x) { return x.k === state.device; })[0];
      var vw = $('.cx-viewport', s).clientWidth - 32;
      frame.style.width = d.w ? d.w + 'px' : '100%';
      frame.style.maxWidth = d.w ? 'none' : '100%';
      frame.style.transform = ''; frame.style.transformOrigin = 'top left';
      $('[data-lbl]', s).textContent = d.w ? d.w + 'px' + (d.w > vw ? ' (scroll to see all)' : '') : 'Fit to panel';
    }
    function render() {
      var c = opts.getCode();
      state.errors = [];
      errbar.hidden = true;
      CodelySandbox.mount(frame, { html: c.html, css: c.css, js: c.js, layout: opts.layout || 'center', theme: state.theme, extraScripts: opts.extraScripts ? opts.extraScripts() : [] }, function (kind, data) {
        if (kind === 'error') {
          state.errors.push(data);
          errbar.hidden = false;
          errbar.innerHTML = icon('warn') + '<span>' + esc(data.message) + (data.jsLine > 0 ? ' (JS line ' + data.jsLine + ')' : '') + '</span>';
          if (opts.onError) opts.onError(data);
        }
        if (kind === 'escape' && opts.onEscape) opts.onEscape();
        if (opts.onMessage) opts.onMessage(kind, data);
      });
    }
    $$('[data-dev]', s).forEach(function (b) { b.onclick = function () { state.device = b.getAttribute('data-dev'); $$('[data-dev]', s).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); size(); }; });
    $$('[data-th]', s).forEach(function (b) { b.onclick = function () { state.theme = b.getAttribute('data-th'); $$('[data-th]', s).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); render(); }; });
    $('[data-reload]', s).onclick = render;
    var ex = $('[data-expand]', s);
    if (ex) ex.onclick = function () {
      var d = dialog({ title: opts.title || 'Preview', size: 'full', footer: false });
      var big = stage({ getCode: opts.getCode, layout: opts.layout, title: opts.title, noExpand: true, theme: state.theme, device: 'fit', onEscape: d.close });
      big.querySelector('.cx-viewport').classList.add('full');
      d.body.appendChild(big); big.refresh();
    };
    s.refresh = render; s.state = state;
    s.frame = frame;
    window.addEventListener('resize', debounce(size, 150));
    setTimeout(size, 0);
    return s;
  }
  CX.stage = stage;

  /* ---------------- accessibility panel ---------------- */
  function a11yPanel(getCode, layout) {
    var box = el('div', { class: 'cx-stack' });
    box.innerHTML = '<div class="cx-row"><button type="button" class="btn pri sm" data-run>' + icon('a11y') + 'Run accessibility check</button><span class="cx-hint">Runs inside the isolated preview. Automated checks catch only some issues: also test with a keyboard and a screen reader.</span></div><div data-out></div>';
    var hidden = el('iframe', { title: 'Accessibility check sandbox', 'aria-hidden': 'true', tabindex: '-1', style: 'position:absolute;width:1024px;height:768px;left:-10000px;top:0;border:0' });
    $('[data-run]', box).onclick = function () {
      var out = $('[data-out]', box);
      out.innerHTML = '<p class="cx-muted"><span class="cx-spin"></span> Checking…</p>';
      if (!hidden.isConnected) document.body.appendChild(hidden);
      var c = getCode(), done = false;
      CodelySandbox.mount(hidden, { html: c.html, css: c.css, js: c.js, layout: layout || 'center', theme: 'dark', extraScripts: [CodelyA11y.injection()] }, function (kind, data) {
        if (kind !== 'a11y' || done) return;
        done = true;
        hidden.remove();
        renderFindings(out, data);
      });
      setTimeout(function () { if (!done) { done = true; hidden.remove(); out.innerHTML = '<p class="cx-muted">The check did not finish (the component may have a script error). Fix errors shown under the preview and try again.</p>'; } }, 6000);
    };
    return box;
  }
  function renderFindings(out, data) {
    if (data.error) { out.innerHTML = '<p class="cx-muted">Check failed: ' + esc(data.error) + '</p>'; return; }
    var f = data.findings || [], counts = { critical: 0, serious: 0, moderate: 0, minor: 0 };
    f.forEach(function (x) { counts[x.impact]++; });
    var html = '<div class="cx-sevbar" aria-label="Summary">' + CodelyA11y.IMPACTS.map(function (k) { return '<span class="cx-sev cx-finding" data-impact="' + k + '" style="border-left-width:3px"><span class="cx-imp">' + k + '</span><b>' + counts[k] + '</b></span>'; }).join('') + '</div>';
    if (!f.length) html += '<div class="cx-empty" style="padding:20px;margin-top:10px"><h3>No automatic issues found</h3><p>That does not mean the component is fully accessible. Tab through it, check the focus order and try it with a screen reader.</p></div>';
    else html += '<div class="cx-findings cx-mt-s">' + f.map(function (x, i) {
      var g = CodelyA11y.guidance(x);
      return '<div class="cx-finding" data-impact="' + x.impact + '"><span class="cx-imp">' + x.impact + (x.count > 1 ? ' · ' + x.count + ' places' : '') + '</span><b>' + esc(x.message) + '</b>' +
        '<p><strong>Affected:</strong> <code>' + esc(g.affected) + '</code></p><p><strong>Why it matters:</strong> ' + esc(g.why) + '</p><p><strong>Recommended correction:</strong> ' + esc(g.fix) + '</p>' +
        '<p><strong>Example:</strong></p><code>' + esc(g.example) + '</code><p><strong>Verify:</strong> ' + esc(g.verify) + '</p>' +
        '<button type="button" class="btn xs" data-fix-prompt="' + i + '">' + icon('copy') + 'Copy fix prompt</button></div>';
    }).join('') + '</div>';
    out.innerHTML = html;
    $$('[data-fix-prompt]', out).forEach(function (button) { button.onclick = function () { var item = f[+button.getAttribute('data-fix-prompt')]; copy(CodelyA11y.guidance(item).prompt, 'Fix prompt'); }; });
    if (counts.critical || counts.serious) CX.mascotEvent('confused');
  }
  CX.a11yPanel = a11yPanel;

  /* ---------------- shared component card ---------------- */
  var thumbObs = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { thumbObs.unobserve(e.target); loadThumb(e.target); } });
  }, { rootMargin: '300px' }) : null;
  function loadThumb(frame) {
    var rec = CX.reg.byId[frame.getAttribute('data-thumb')]; if (!rec) return;
    var c = CX.codeFor(rec);
    CodelySandbox.mount(frame, { html: c.html, css: c.css, js: c.js, layout: rec.layout, theme: CX.previewTheme() }, function (k) { if (k === 'ready') { var sk = frame.parentNode.querySelector('.cx-skel'); if (sk) sk.remove(); } });
    setTimeout(function () { var sk = frame.parentNode && frame.parentNode.querySelector('.cx-skel'); if (sk) sk.remove(); }, 2500);
  }
  function card(rec, opts) {
    opts = opts || {};
    var fav = CX.store.isFavorite(rec.id);
    var c = el('article', { class: 'cx-comp', 'data-cid': rec.id });
    c.innerHTML = '<div class="cx-thumb"><div class="cx-skel"></div><iframe data-thumb="' + esc(rec.id) + '" title="Preview of ' + esc(rec.name) + '" tabindex="-1" aria-hidden="true"></iframe></div>' +
      '<div class="cx-acts"><button type="button" class="cx-iconbtn' + (fav ? ' cx-fav-on' : '') + '" data-fav aria-pressed="' + fav + '" aria-label="' + (fav ? 'Remove ' : 'Add ') + esc(rec.name) + (fav ? ' from' : ' to') + ' favorites">' + icon('star') + '</button>' +
      '<button type="button" class="cx-iconbtn" data-quick aria-label="Quick preview of ' + esc(rec.name) + '">' + icon('eye') + '</button></div>' +
      '<div class="cx-body"><h3><a href="#component/' + esc(rec.slug) + '">' + esc(rec.name) + '</a></h3><p>' + esc(rec.description) + '</p>' +
      '<div class="cx-meta"><span class="cx-badge">' + esc(rec.groupName) + '</span><span class="cx-badge">' + esc(rec.difficulty) + '</span>' + (rec.featured ? '<span class="cx-badge pri">Featured</span>' : '') + (rec.code.tailwind ? '<span class="cx-badge info">Tailwind</span>' : '') + (opts.extraBadge || '') + '</div></div>';
    var star = $('[data-fav]', c);
    if (fav) $('[data-fav] svg', c).setAttribute('fill', 'currentColor');
    star.onclick = function (e) { e.preventDefault(); toggleFav(rec, star); };
    $('[data-quick]', c).onclick = function (e) { e.preventDefault(); quickPreview(rec); };
    var f = $('iframe', c);
    if (thumbObs) thumbObs.observe(f); else loadThumb(f);
    return c;
  }
  function toggleFav(rec, btn) {
    var on = CX.store.toggleFavorite(rec.id);
    if (btn) { btn.setAttribute('aria-pressed', String(on)); btn.classList.toggle('cx-fav-on', on); btn.setAttribute('aria-label', (on ? 'Remove ' : 'Add ') + rec.name + (on ? ' from' : ' to') + ' favorites'); var s = $('svg', btn); if (s) s.setAttribute('fill', on ? 'currentColor' : 'none'); }
    notify(on ? 'Added to favorites' : 'Removed from favorites', on ? '' : 'info');
    syncLegacyFavs();
    return on;
  }
  function syncLegacyFavs() { var ct = document.getElementById('fav-ct'); if (ct) ct.textContent = CX.store.favorites().length; }
  function quickPreview(rec) {
    var d = dialog({ title: rec.name, size: 'wide', actions: [{ label: 'Copy HTML/CSS/JS', fn: function () { copy(CodelyConvert.allInOne(CX.codeFor(rec)), 'Code').then(function (done) { if (done) { CX.store.bump(rec.id, 'copy'); recordRecentCopy(rec.id); } }); return false; } }, { label: 'Open full page', kind: 'pri', fn: function () { location.hash = '#component/' + rec.slug; } }] });
    d.body.innerHTML = '<p class="cx-muted" style="margin:0 0 12px">' + esc(rec.description) + '</p>';
    var st = stage({ getCode: function () { return CX.codeFor(rec); }, layout: rec.layout, title: 'Preview of ' + rec.name, noExpand: true, compact: true, height: 380 });
    d.body.appendChild(st); st.refresh();
  }
  CX.card = card; CX.toggleFav = toggleFav; CX.quickPreview = quickPreview; CX.syncLegacyFavs = syncLegacyFavs;

  /* Code for a record as shown in previews: images swapped for a data-URI placeholder. */
  var IMG = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#2B3136"/><path d="M0 300l150-120 120 90 110-70 220 150v50H0z" fill="#343A3F"/><circle cx="460" cy="110" r="40" fill="#3e454b"/></svg>');
  CX.codeFor = function (rec, code) {
    code = code || rec.code;
    function f(s) { return String(s || '').replace(/\{\{IMG\}\}/g, IMG); }
    return { name: rec ? rec.name : 'Component', html: f(code.html), css: f(code.css), js: f(code.js), tailwind: code.tailwind || '' };
  };
  CX.exportCode = function (rec, code) { code = code || rec.code; return { name: rec ? rec.name : (code.name || 'Component'), html: code.html || '', css: code.css || '', js: code.js || '', tailwind: code.tailwind || '' }; };
  CX.previewTheme = function () { var t = document.documentElement.getAttribute('data-theme'); return t === 'light' ? 'light' : t === 'midnight' ? 'navy' : 'dark'; };

  /* ---------------- theme ---------------- */
  var THEMES = [{ k: 'dark', n: 'Codely Dark', ic: 'moon' }, { k: 'midnight', n: 'Midnight Blue', ic: 'moon' }, { k: 'light', n: 'Light', ic: 'sun' }];
  function applyTheme(t) {
    if (!THEMES.some(function (x) { return x.k === t; })) t = 'dark';
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('codely-theme', t); } catch (e) {}
    var mc = $('meta[name="theme-color"]'); if (mc) mc.setAttribute('content', t === 'light' ? '#F6F5F0' : t === 'midnight' ? '#0B1220' : '#151719');
    var b = $('#cx-theme'); if (b) { b.innerHTML = icon(t === 'light' ? 'sun' : 'moon'); b.setAttribute('aria-label', 'Theme: ' + THEMES.filter(function (x) { return x.k === t; })[0].n + '. Change theme'); }
  }
  CX.THEMES = THEMES; CX.applyTheme = applyTheme;
  CX.themeMenu = function (anchor) { menu(anchor, THEMES.map(function (t) { return { label: t.n + (document.documentElement.getAttribute('data-theme') === t.k ? '  ✓' : ''), icon: t.ic, fn: function () { applyTheme(t.k); notify('Theme: ' + t.n); } }; })); };

  /* ---------------- command palette ---------------- */
  var PAGES = [
    ['Home', '#home', 'home'], ['Codely Studio', '#create/studio', 'spark'], ['Gradient Maker', '#create/gradient', 'palette'], ['Background Maker', '#create/background', 'layers'], ['Motion Studio', '#create/motion', 'spark'], ['Motion Director', '#create/director', 'spark'], ['Codely 2050', '#create/2050', 'spark'], ['Design Atlas', '#create/atlas', 'palette'], ['Reference Studio', '#create/reference', 'book'], ['Unified Studio', '#create/unified', 'spark'], ['Workflow Packs', '#create/packs', 'layers'], ['My Studio designs', '#create/saved', 'folder'], ['Components', '#components', 'grid'], ['Sections', '#sections', 'layers'], ['Templates', '#templates', 'layers'], ['Animations', '#animations', 'spark'],
    ['Create a website or funnel', '#create', 'plus'], ['Playground', '#playground', 'code'], ['AI Studio', '#ai', 'spark'], ['Learn', '#learn', 'book'], ['Accessibility checker', '#a11y', 'a11y'], ['Dashboard', '#dashboard', 'home'],
    ['Projects', '#projects', 'folder'], ['Collections', '#collections', 'layers'], ['Favorites', '#favorites', 'star'], ['Brand kits', '#brand-kits', 'palette'], ['Settings', '#settings', 'gear'],
    ['About Codely', '#about', 'user'], ['Code Library (classic)', '#library', 'list'], ['Explorer (lab)', '#explore', 'grid'], ['Find My Component', '#finder', 'search'],
    ['Mascot Studio', '#studio', 'user'], ['Code Doctor', '#doctor', 'a11y'], ['Code Checker', '#checker', 'check'], ['Showcase (immersive home)', '#showcase', 'spark']
  ];
  function palette() {
    if ($('.cx-palette')) return;
    var prev = document.activeElement;
    var scrim = el('div', { class: 'cx-scrim cxp', style: 'z-index:var(--z-palette)' });
    scrim.innerHTML = '<div class="cx-palette" role="dialog" aria-modal="true" aria-label="Command menu"><div class="cx-pal-in">' + icon('search') + '<input type="text" role="combobox" aria-expanded="true" aria-controls="cx-pal-list" aria-autocomplete="list" aria-describedby="cx-pal-status" placeholder="Search components, pages, lessons, actions…" autocomplete="off" spellcheck="false"><span class="cx-kbd">Esc</span></div><div class="cx-sr" id="cx-pal-status" role="status" aria-live="polite" aria-atomic="true"></div><div class="cx-pal-list" id="cx-pal-list" role="listbox" aria-label="Command results"></div><div class="cx-pal-foot"><span>↑↓ to move</span><span>Enter to open</span><span>Esc to close</span></div></div>';
    document.body.appendChild(scrim);
    var input = $('input', scrim), list = $('.cx-pal-list', scrim), status = $('#cx-pal-status', scrim), items = [], sel = 0;
    var ACTIONS = [
      ['Switch theme', function () { var i = THEMES.map(function (t) { return t.k; }).indexOf(document.documentElement.getAttribute('data-theme')); applyTheme(THEMES[(i + 1) % THEMES.length].k); }, 'moon'],
      ['Create a website or funnel', function () { location.hash = '#create'; }, 'plus'],
      ['New component project', function () { location.hash = '#projects'; setTimeout(function () { CX.newProject && CX.newProject(); }, 50); }, 'folder'],
      ['New brand kit', function () { location.hash = '#brand-kits?new=1'; }, 'palette'],
      ['Generate a component with AI', function () { location.hash = '#ai'; }, 'spark'],
      ['Open Ask Codely', function () { var b = $('#fab'); if (b) b.click(); }, 'spark']
    ];
    function close() { scrim.remove(); document.removeEventListener('keydown', key, true); if (prev && prev.focus) prev.focus(); }
    function build() {
      input.removeAttribute('aria-activedescendant');
      var q = input.value.trim(), ql = q.toLowerCase(), groups = [];
      var pages = PAGES.filter(function (p) { return !q || p[0].toLowerCase().indexOf(ql) !== -1; }).slice(0, q ? 6 : 8);
      if (pages.length) groups.push(['Pages', pages.map(function (p) { return { label: p[0], ic: p[2], go: function () { location.hash = p[1]; } }; })]);
      if (q) {
        var comps = CodelyRegistry.query(CX.reg, { q: q }).slice(0, 8);
        if (comps.length) groups.push(['Components', comps.map(function (r) { return { label: r.name, hint: r.groupName, ic: 'grid', go: function () { location.hash = '#component/' + r.slug; } }; })]);
        var lessons = (window.CODELY_LESSONS || []).filter(function (l) { return (l.title + ' ' + l.summary).toLowerCase().indexOf(ql) !== -1; }).slice(0, 4);
        if (lessons.length) groups.push(['Lessons', lessons.map(function (l) { return { label: l.title, hint: l.level, ic: 'book', go: function () { location.hash = '#learn/' + l.slug; } }; })]);
      }
      var acts = ACTIONS.filter(function (a) { return !q || a[0].toLowerCase().indexOf(ql) !== -1; });
      if (acts.length) groups.push(['Actions', acts.map(function (a) { return { label: a[0], ic: a[2], go: a[1] }; })]);
      items = []; var html = '';
      groups.forEach(function (g) { html += '<div class="cx-pal-g" role="presentation">' + g[0] + '</div>'; g[1].forEach(function (it) { html += '<div class="cx-pal-item" role="option" id="cx-pal-' + items.length + '" data-i="' + items.length + '" aria-selected="false">' + icon(it.ic) + '<span>' + esc(it.label) + '</span>' + (it.hint ? '<small>' + esc(it.hint) + '</small>' : '') + '</div>'; items.push(it); }); });
      if (!items.length) html = '<div class="cx-empty" style="margin:10px;padding:24px"><p>No matches for "' + esc(q) + '". Try "button", "pricing" or "playground".</p></div>';
      list.innerHTML = html; sel = 0; mark();
      status.textContent = items.length ? items.length + ' results available.' : 'No command results for ' + q + '.';
      $$('.cx-pal-item', list).forEach(function (n) { n.onclick = function () { run(+n.getAttribute('data-i')); }; n.onmousemove = function () { sel = +n.getAttribute('data-i'); mark(); }; });
    }
    function mark() {
      var options = $$('.cx-pal-item', list), active = options[sel];
      if (!active) input.removeAttribute('aria-activedescendant');
      options.forEach(function (n, i) { n.setAttribute('aria-selected', String(i === sel)); if (i === sel) { input.setAttribute('aria-activedescendant', n.id); n.scrollIntoView({ block: 'nearest' }); } });
    }
    function run(i) { var it = items[i]; if (!it) return; close(); it.go(); }
    function key(e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); if (items.length) sel = Math.min(items.length - 1, sel + 1); mark(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (items.length) sel = Math.max(0, sel - 1); mark(); }
      else if (e.key === 'Enter') { e.preventDefault(); run(sel); }
      else if (e.key === 'Tab') { e.preventDefault(); input.focus(); }
    }
    document.addEventListener('keydown', key, true);
    scrim.addEventListener('mousedown', function (e) { if (e.target === scrim) close(); });
    input.addEventListener('input', debounce(build, 60));
    build(); input.focus();
  }
  CX.palette = palette;

  /* ---------------- top bar + sidebar wiring ---------------- */
  function buildTopbar() {
    var top = $('.top'); if (!top || $('.cx-topnav', top)) return;
    var nav = el('nav', { class: 'cx-topnav', 'aria-label': 'Primary' },
      '<a href="#create" data-nav="create">Create</a><a href="#components" data-nav="components">Components</a><a href="#playground" data-nav="playground">Playground</a><a href="#templates" data-nav="templates" class="opt">Templates</a><a href="#learn" data-nav="learn" class="opt">Learn</a><a href="#projects" data-nav="projects" class="opt">Projects</a>');
    var search = $('.search', top);
    if (search) search.after(nav); else top.appendChild(nav);
    var q = $('#q');
    if (q) {
      q.setAttribute('aria-label', 'Search components');
      var kb = $('.search kbd', top);
      if (kb) { kb.textContent = (/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : 'Ctrl ') + 'K'; kb.setAttribute('role', 'button'); kb.setAttribute('tabindex', '0'); kb.setAttribute('aria-label', 'Open command menu'); kb.onclick = palette; kb.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); palette(); } }; }
    }
    var chip = $('.chip-live', top); if (chip) chip.style.display = 'none';
    var tb = el('button', { type: 'button', class: 'cx-iconbtn cx-themebtn', id: 'cx-theme', 'aria-haspopup': 'menu', 'aria-expanded': 'false' });
    tb.onclick = function () { CX.themeMenu(tb); };
    var ask = $('#ask-btn', top);
    if (ask) { ask.before(tb); ask.innerHTML = icon('spark') + 'AI Studio'; ask.onclick = function (e) { e.preventDefault(); e.stopImmediatePropagation(); location.hash = '#ai'; }; }
    else top.appendChild(tb);
    var burger = $('#burger'); if (burger) burger.setAttribute('aria-controls', 'sb');
  }

  /* ---------------- meta / SEO per route ---------------- */
  var BASE_TITLE = 'Codely UI Library';
  CX.POSITIONING = 'Codely — The Creative Development Platform for the AI Era. Built by a creator, for creators. Build the unbelievable. Without the complexity.';
  function setMeta(title, desc) {
    document.title = title ? title + ' · ' + BASE_TITLE : BASE_TITLE + ' — Build interfaces without starting from zero';
    function m(sel, attr, val) { var n = $(sel); if (n) n.setAttribute(attr, val); }
    var d = desc || CX.POSITIONING;
    m('meta[name="description"]', 'content', d);
    m('meta[property="og:title"]', 'content', document.title);
    m('meta[property="og:description"]', 'content', d);
    m('meta[name="twitter:title"]', 'content', document.title);
    m('meta[name="twitter:description"]', 'content', d);
  }
  CX.setMeta = setMeta;

  /* ---------------- router hook (called by app.js route()) ---------------- */
  var LEGACY = ['library', 'category', 'cat', 'search', 'platform', 'collection', 'checker', 'doctor', 'brand', 'saved', 'recent', 'explore', 'finder', 'studio'];
  function parse(hash) {
    var h = hash.replace(/^#/, ''), qi = h.indexOf('?'), path = qi === -1 ? h : h.slice(0, qi), qs = qi === -1 ? '' : h.slice(qi + 1), q = {};
    qs.split('&').forEach(function (p) { if (!p) return; var i = p.indexOf('='); var k = decodeURIComponent(i === -1 ? p : p.slice(0, i)), v = i === -1 ? '' : decodeURIComponent(p.slice(i + 1).replace(/\+/g, ' ')); q[k] = v; });
    var parts = path.split('/');
    return { path: path, view: parts[0] || 'home', sub: parts.slice(1).join('/'), q: q };
  }
  CX.parse = parse;
  CX.setQuery = function (path, q) {
    var qs = Object.keys(q).filter(function (k) { return q[k] !== '' && q[k] != null && q[k] !== false; }).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(q[k]); }).join('&');
    history.replaceState(null, '', '#' + path + (qs ? '?' + qs : ''));
  };
  var AUTH_VIEWS = { login: 1, signup: 1, 'set-password': 1, 'admin/login': 1 };
  CX.tryRoute = function (hash, app) {
    /* A pending logout is not authorization state, but every initialized route must
       preserve concealment until the server confirms revocation. */
    if (CX.auth && CX.auth.guardPendingSignOut && CX.auth.guardPendingSignOut()) return true;
    var r = parse(hash || location.hash || '#home');
    if (!AUTH_VIEWS[r.path] && !AUTH_VIEWS[r.view] && CX.auth && CX.auth.loaded && !CX.auth.user && !CX.auth.offline) {
      location.hash = '#login';
      return true;
    }
    var handler = views[r.path] ? r.path : views[r.view] ? r.view : null;
    if (!handler) {
      var legacyView = r.view.split('-')[0];
      if (r.view === 'remix' && r.sub) return false;
      if (LEGACY.indexOf(r.view) !== -1 || LEGACY.indexOf(legacyView) !== -1) return false;
      handler = '404';
    }
    closeMenus();
    var LAB = window.CL_LAB;
    if (LAB && LAB.beforeRoute) try { LAB.beforeRoute(r.path); } catch (e) {}
    app.innerHTML = '';
    app.classList.remove('lab-view');
    var links = $$('.sb a.nl');
    var activePath = r.path;
    if (/^create\/(studio|gradient|background|motion|director|2050|atlas|reference|unified|packs|saved)$/.test(r.path)) activePath = 'create/studio';
    var exact = links.some(function (a) { return a.getAttribute('data-v') === activePath; });
    links.forEach(function (a) { var v = a.getAttribute('data-v'), on = exact ? v === activePath : v === r.view; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    $$('.cx-topnav a').forEach(function (a) { if (a.getAttribute('data-nav') === r.view) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    var sb = $('#sb'); if (sb) sb.classList.remove('on');
    var root = el('div', { class: 'cxp' });
    app.appendChild(root);
    try {
      setMeta('', '');
      views[handler](root, r, API);
    } catch (err) {
      console.error(err);
      root.innerHTML = '';
      views.error(root, err);
    }
    if (LAB && LAB.afterRoute) try { LAB.afterRoute(r.path, app); } catch (e) {}
    if (!CX._firstRoute) {
      var h1 = $('h1', root);
      if (h1) { h1.setAttribute('tabindex', '-1'); try { h1.focus({ preventScroll: true }); } catch (e) {} }
    }
    CX._firstRoute = false;
    if (!r.q.keepScroll) window.scrollTo(0, 0);
    return true;
  };
  CX._firstRoute = true;

  /* error boundary + 404 */
  views.error = function (root, err) {
    setMeta('Something went wrong');
    root.innerHTML = '<div class="cx-page cx-404"><div class="cx-mascot-slot"></div><h1>Something went wrong on this page</h1><p class="cx-muted">The rest of Codely still works. Your saved work is safe in this browser.</p><pre class="cx-mono cx-subtle" style="white-space:pre-wrap">' + esc(err && err.message || err) + '</pre><div class="cx-row" style="justify-content:center;margin-top:16px"><button type="button" class="btn pri" data-retry>Try again</button><a class="btn" href="#home">Go home</a></div></div>';
    $('.cx-mascot-slot', root).appendChild(mascot('confused', 110));
    $('[data-retry]', root).onclick = function () { window.dispatchEvent(new HashChangeEvent('hashchange')); };
  };
  views['404'] = function (root) {
    setMeta('Page not found');
    root.innerHTML = '<div class="cx-page cx-404"><div class="cx-mascot-slot"></div><div class="cx-mono">404</div><h1>This page does not exist</h1><p class="cx-muted">The link may be old or mistyped. Try the command menu or start from components.</p><div class="cx-row" style="justify-content:center;margin-top:16px"><a class="btn pri" href="#components">Browse components</a><button type="button" class="btn" data-pal>Open command menu</button></div></div>';
    $('.cx-mascot-slot', root).appendChild(mascot('confused', 110));
    $('[data-pal]', root).onclick = palette;
  };

  /* ---------------- init ---------------- */
  CX.init = function (capi) {
    API = capi; CX.API = capi;
    var catNames = {}, a11y = {};
    Object.keys(capi.CATS || {}).forEach(function (k) { catNames[k] = capi.CATS[k]; });
    (window.CL_CATS || []).forEach(function (c) { if (c.a11y) a11y[c.k] = c.a11y; });
    CX.reg = CodelyRegistry.build(window.CL_R || [], { catNames: catNames, a11y: a11y });
    CX.store = CodelyStore.createStore();
    CX.engine = CodelyAI.createEngine({ registry: CX.reg, Registry: CodelyRegistry, Convert: CodelyConvert, Brand: CodelyBrand });
    var saved = null; try { saved = localStorage.getItem('codely-theme'); } catch (e) {}
    buildTopbar();
    applyTheme(saved || 'dark');
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); palette(); }
    });
    var topSearch = document.querySelector('.top .search');
    if (topSearch) {
      var narrow = window.matchMedia('(max-width:560px)');
      var syncSearch = function () { if (narrow.matches) { topSearch.setAttribute('role', 'button'); topSearch.setAttribute('tabindex', '0'); topSearch.setAttribute('aria-label', 'Search'); } else { topSearch.removeAttribute('role'); topSearch.removeAttribute('tabindex'); topSearch.removeAttribute('aria-label'); } };
      syncSearch(); if (narrow.addEventListener) narrow.addEventListener('change', syncSearch);
      topSearch.addEventListener('click', function (e) { if (narrow.matches) { e.preventDefault(); palette(); } });
      topSearch.addEventListener('keydown', function (e) { if (narrow.matches && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); palette(); } });
    }
    window.addEventListener('storage', function (e) { if (e.key === 'codely-fav') { CX.store.reloadFavorites(); syncLegacyFavs(); } });
    /* app-level errors (never preview errors: those stay inside the sandbox) */
    window.addEventListener('error', function (e) { if (e.filename && /platform|core|app\.js|lab\.js/.test(e.filename)) notify('Something went wrong: ' + e.message, 'error'); });
  };
})();
