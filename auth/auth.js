/* Codely sign-in page: member sign-in, request access, admin sign-in, first-time password.
   This is the only script served without a session (see PUBLIC in serve.js). It holds no app code
   and no component data; after signing in, the page reloads and the server sends the app.
   All security lives on the server (server/auth.js). */
(function () {
  'use strict';
  var root = document.getElementById('auth');
  var state = { user: null, csrf: '', signup: true, offline: false };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  var I = {
    lock: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="9" width="12" height="8.5" rx="1.8"/><path d="M7 9V6.5a3 3 0 0 1 6 0V9"/></svg>',
    shield: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2.5l6 2.3v4.6c0 4-2.6 6.9-6 8.1-3.4-1.2-6-4.1-6-8.1V4.8z"/><path d="M7.3 10l1.9 1.9 3.6-3.8"/></svg>',
    eye: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 10S4.5 4 10 4s8.5 6 8.5 6-3 6-8.5 6S1.5 10 1.5 10z"/><circle cx="10" cy="10" r="2.5"/></svg>',
    eyeOff: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l14 14"/><path d="M8.2 5.3A8.6 8.6 0 0 1 10 5c5.5 0 8.5 5 8.5 5a14 14 0 0 1-2.3 2.9M5.6 6.6C3.1 8 1.5 10 1.5 10s3 6 8.5 6a8 8 0 0 0 3.5-.8"/><path d="M8.3 8.4a2.5 2.5 0 0 0 3.3 3.3"/></svg>',
    user: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="6.5" r="3.5"/><path d="M3 17.5a7 7 0 0 1 14 0"/></svg>',
    check: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10.5l4 4 8-9"/></svg>'
  };

  /* ---------------- server calls ---------------- */
  function refresh() {
    return fetch('/api/auth/session', { credentials: 'same-origin', cache: 'no-store', headers: { Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error(); return r.json(); })
      .then(function (j) { state.user = j.user; state.csrf = j.csrfToken; state.signup = j.signup !== false; state.offline = false; })
      .catch(function () { state.offline = true; });
  }
  function post(url, body, retried) {
    return fetch(url, { method: 'POST', credentials: 'same-origin', cache: 'no-store', headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': state.csrf, Accept: 'application/json' }, body: JSON.stringify(body || {}) })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (r.status === 403 && j.code === 'csrf' && !retried) return refresh().then(function () { return post(url, body, true); });
          if (j.csrfToken) state.csrf = j.csrfToken;
          if (!r.ok) { var e = new Error(j.error || 'Something went wrong (' + r.status + ').'); e.status = r.status; e.field = j.field; e.code = j.code; throw e; }
          return j;
        });
      }, function () { var e = new Error('Cannot reach the Codely server. Check that it is running, then reload.'); e.status = 0; throw e; });
  }
  /* Only in-app routes may be the place to go after signing in. */
  function safeNext(n) { n = String(n || ''); return /^[a-z0-9][a-z0-9\/_-]{0,80}$/i.test(n) && !/^(login|signup|set-password|admin\/login)$/.test(n) ? n : ''; }
  function enterApp(hash) {
    if (!hash) { try { localStorage.setItem('codely-sb-collapsed', '1'); } catch (e) {} }
    location.replace('/#' + (hash || 'home')); location.reload();
  }

  /* ---------------- shared pieces ---------------- */
  function field(id, label, type, attrs, hint) {
    var a = Object.keys(attrs || {}).map(function (k) { return ' ' + k + '="' + esc(attrs[k]) + '"'; }).join('');
    var pw = type === 'password';
    return '<div class="cx-field cx-auth-field"><label for="' + id + '">' + esc(label) + '</label>' +
      '<div class="cx-auth-inwrap"><input class="cx-input" id="' + id + '" name="' + id + '" type="' + type + '"' + a + ' aria-describedby="' + id + '-err' + (hint ? ' ' + id + '-hint' : '') + '">' +
      (pw ? '<button type="button" class="cx-auth-eye" data-eye="' + id + '" aria-label="Show password" aria-pressed="false">' + I.eye + '</button>' : '') + '</div>' +
      (hint ? '<small class="cx-auth-hint" id="' + id + '-hint">' + esc(hint) + '</small>' : '') +
      '<small class="cx-auth-err" id="' + id + '-err" role="alert"></small></div>';
  }
  function clearErrors(form) { $$('.cx-auth-err', form).forEach(function (n) { n.textContent = ''; }); $$('[aria-invalid]', form).forEach(function (n) { n.removeAttribute('aria-invalid'); }); var b = $('[data-banner]', form); if (b) { b.hidden = true; b.textContent = ''; } }
  function showError(form, msg, fieldId) {
    var inp = fieldId && $('#' + fieldId, form);
    if (inp) { inp.setAttribute('aria-invalid', 'true'); $('#' + fieldId + '-err', form).textContent = msg; inp.focus(); return; }
    var b = $('[data-banner]', form); b.textContent = msg; b.hidden = false;
  }
  function busy(form, on, label) {
    var btn = $('button[type=submit]', form);
    if (on) { btn.setAttribute('data-label', btn.innerHTML); btn.disabled = true; btn.innerHTML = '<span class="cx-auth-spin" aria-hidden="true"></span>' + esc(label); }
    else { btn.disabled = false; if (btn.getAttribute('data-label')) btn.innerHTML = btn.getAttribute('data-label'); }
    $$('input', form).forEach(function (i) { i.readOnly = on; });
  }
  function strength(pw) { var s = 0; if (pw.length >= 12) s++; if (pw.length >= 16) s++; if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++; if (/\d/.test(pw)) s++; if (/[^A-Za-z0-9]/.test(pw)) s++; return pw.length < 12 ? 0 : Math.min(4, s); }
  var METER = '<div class="cx-auth-meter" aria-hidden="true"><i data-meter data-s="0"></i></div><small class="cx-auth-hint" data-meter-t aria-live="polite"></small>';
  function meter(form, id) {
    var inp = $('#' + id, form), bar = $('[data-meter]', form), txt = $('[data-meter-t]', form), L = ['Too short', 'Okay', 'Good', 'Strong', 'Very strong'];
    inp.addEventListener('input', function () { var s = strength(inp.value); bar.style.setProperty('--s', s); bar.setAttribute('data-s', s); txt.textContent = inp.value ? L[s] : ''; });
  }
  /* waving mascot: the raised arm of mascot.webp is cut out and swung from the shoulder */
  var ARM = 'M262 180L285 176L303 184L312 203L312 229L302 252L285 264L268 271L252 283L240 293L225 287L229 266L235 240L242 220L250 199Z';
  var SPARK = 'M238 0H312V84H262L256 60L240 40Z';
  function waving() {
    return '<svg class="cx-auth-wave" viewBox="0 0 312 440" width="57" height="80" aria-hidden="true" focusable="false">' +
      '<defs><clipPath id="cxw-base"><path clip-rule="evenodd" d="M0 0H312V440H0Z' + ARM + SPARK + '"/></clipPath><clipPath id="cxw-arm"><path d="' + ARM + '"/></clipPath><clipPath id="cxw-spark"><path d="' + SPARK + '"/></clipPath></defs>' +
      '<g class="cx-wave-body"><image href="/mascot.webp" width="312" height="440" clip-path="url(#cxw-base)"/>' +
      '<g class="cx-wave-spark"><image href="/mascot.webp" width="312" height="440" clip-path="url(#cxw-spark)"/></g>' +
      '<g class="cx-wave-arm"><image href="/mascot.webp" width="312" height="440" clip-path="url(#cxw-arm)"/></g></g></svg>';
  }
  function page(opts) {
    document.title = opts.docTitle + ' · Codely UI Library';
    root.innerHTML = '<div class="cx-auth' + (opts.admin ? ' is-admin' : '') + '"><div class="cx-auth-glow" aria-hidden="true"></div><div class="cx-auth-card">' +
      '<div class="cx-auth-brand">' + (opts.admin ? '<span class="cx-auth-badge vio">' + I.shield + 'Admin only</span>' : '<span class="cx-auth-badge">' + I.lock + 'Members</span>') + '</div>' +
      '<div class="cx-auth-m">' + (opts.admin ? '<img class="cx-auth-shy" src="/codely-brand/mascot-covering-eyes.svg" alt="" width="84" height="80" draggable="false">' : opts.mascot === false ? '' : waving()) + '</div>' +
      '<h1 tabindex="-1">' + esc(opts.title) + '</h1><p class="cx-muted cx-auth-sub">' + esc(opts.sub) + '</p>' +
      (state.offline ? '<p class="cx-auth-banner">Cannot reach the Codely server. Check that it is running (npm start), then reload.</p>' : '') +
      opts.body + '</div>' + (opts.foot ? '<p class="cx-auth-foot">' + opts.foot + '</p>' : '') + '</div>';
    $$('[data-eye]', root).forEach(function (b) {
      b.onclick = function () {
        var inp = $('#' + b.getAttribute('data-eye'), root), show = inp.type === 'password';
        inp.type = show ? 'text' : 'password'; b.setAttribute('aria-pressed', String(show)); b.setAttribute('aria-label', show ? 'Hide password' : 'Show password'); b.innerHTML = show ? I.eyeOff : I.eye;
      };
    });
    var first = $('input:not([type=hidden]):not([hidden])', root); if (first) first.focus();
  }

  /* ---------------- views ---------------- */
  function signIn(admin, next) {
    page({
      admin: admin, docTitle: admin ? 'Admin sign in' : 'Sign in',
      title: admin ? 'Admin sign in' : 'Welcome',
      sub: admin ? 'Restricted area. Every sign-in is logged.' : 'Sign in to explore, customize and export every component.',
      body: '<form class="cx-auth-form" novalidate><p class="cx-auth-banner err" data-banner role="alert" hidden></p>' +
        field('au-email', 'Email', 'email', { autocomplete: admin ? 'username' : 'email', required: 'required', maxlength: '254', inputmode: 'email', spellcheck: 'false', autocapitalize: 'off' }) +
        field('au-pass', admin ? 'Password' : 'Password or temporary password', 'password', { autocomplete: 'current-password', required: 'required', maxlength: '512' }) +
        '<button type="submit" class="btn ' + (admin ? 'vio' : 'pri') + ' cx-auth-submit">' + (admin ? I.shield : I.lock) + 'Sign in</button></form>',
      foot: admin ? '<a href="#login">Back to member sign in</a>' : (state.signup ? '<span>Subscribed but no login yet? <a href="#signup">Request access</a></span>' : '<span>Accounts are created by an admin.</span>') + '<span class="cx-auth-dot" aria-hidden="true">·</span><a href="#admin/login" class="cx-auth-quiet">Admin</a>'
    });
    var form = $('form', root);
    try {
      if (sessionStorage.getItem('codely-session-interrupted') === '1') {
        sessionStorage.removeItem('codely-session-interrupted');
        showError(form, 'Your session ended. Sign in again, then check your account projects before retrying a save.');
      }
    } catch (e) {}
    form.onsubmit = function (e) {
      e.preventDefault(); clearErrors(form);
      var email = $('#au-email', form).value.trim(), pw = $('#au-pass', form).value;
      if (!email) return showError(form, 'Enter your email.', 'au-email');
      if (!pw) return showError(form, 'Enter your password.', 'au-pass');
      busy(form, true, 'Signing in…');
      post(admin ? '/api/auth/admin/login' : '/api/auth/login', { email: email, password: pw }).then(function (j) {
        $('#au-pass', form).value = ''; state.user = j.user;
        if (j.user.mustChangePassword) { location.hash = '#set-password' + (next ? '?next=' + encodeURIComponent(next) : ''); return; }
        enterApp(admin ? 'admin' : '');
      }, function (err) {
        busy(form, false); $('#au-pass', form).value = '';
        var expiredBeta = err.status === 403 && err.code === 'renewal_required' &&
          document.querySelector('script[src="/beta/beta.js"]');
        showError(form, expiredBeta ? 'Thank you for testing Codely. Your private beta invitation has expired. Contact the beta organizer if you have questions about access.' : err.message, err.field === 'email' ? 'au-email' : '');
        if (!err.field) $('#au-pass', form).focus();
      });
    };
  }
  function requestAccess() {
    page({
      docTitle: 'Request access', title: 'Request access', sub: 'Use the name and email from your Codely UI Library subscription.',
      body: '<form class="cx-auth-form" novalidate><p class="cx-auth-banner err" data-banner role="alert" hidden></p>' +
        field('au-name', 'Full name', 'text', { autocomplete: 'name', required: 'required', maxlength: '80' }) +
        field('au-email', 'Subscription email', 'email', { autocomplete: 'email', required: 'required', maxlength: '254', inputmode: 'email', spellcheck: 'false', autocapitalize: 'off' }, 'The email you used to subscribe to Codely UI Library.') +
        '<ol class="cx-auth-steps"><li>An admin checks your subscription and payment.</li><li>You get a temporary password.</li><li>Sign in with it and choose your own password.</li></ol>' +
        '<button type="submit" class="btn pri cx-auth-submit">' + I.user + 'Request access</button></form>' +
        '<div class="cx-auth-done" data-done hidden><div class="cx-auth-check" aria-hidden="true">' + I.check + '</div><h2 tabindex="-1">Request sent</h2><p class="cx-muted">If this email matches a subscription, an admin will confirm your payment and send you a temporary password. Then <a href="#login">sign in</a> with it.</p></div>',
      foot: 'Already approved? <a href="#login">Sign in</a>'
    });
    var form = $('form', root);
    if (!state.signup) { showError(form, 'Access requests are closed. Contact an admin.'); $('button[type=submit]', form).disabled = true; }
    form.onsubmit = function (e) {
      e.preventDefault(); clearErrors(form);
      var name = $('#au-name', form).value.trim(), email = $('#au-email', form).value.trim();
      if (name.length < 2) return showError(form, 'Enter your full name.', 'au-name');
      if (!/^\S+@\S+\.\S+$/.test(email)) return showError(form, 'Enter a valid email address.', 'au-email');
      busy(form, true, 'Sending…');
      post('/api/auth/register', { name: name, email: email }).then(function () {
        form.hidden = true; var d = $('[data-done]', root); d.hidden = false; $('h2', d).focus();
      }, function (err) { busy(form, false); showError(form, err.message, err.field === 'email' ? 'au-email' : err.field === 'name' ? 'au-name' : ''); });
    };
  }
  function setPassword(next) {
    if (!state.user) { location.hash = '#login'; return; }
    page({
      docTitle: 'Choose your password', mascot: false, title: 'Choose your password', sub: 'Your access is approved. Replace the temporary password before you continue.',
      body: '<form class="cx-auth-form" novalidate><p class="cx-auth-banner err" data-banner role="alert" hidden></p>' +
        '<input type="email" autocomplete="username" value="' + esc(state.user.email) + '" hidden readonly>' +
        field('sp-new', 'New password', 'password', { autocomplete: 'new-password', required: 'required', minlength: '12', maxlength: '128' }, 'At least 12 characters. A short sentence is easy to remember and hard to guess.') + METER +
        field('sp-again', 'Type it again', 'password', { autocomplete: 'new-password', required: 'required', maxlength: '128' }) +
        '<button type="submit" class="btn pri cx-auth-submit">' + I.lock + 'Save and continue</button></form>',
      foot: '<button type="button" class="cx-auth-link" data-out>Sign out</button>'
    });
    var form = $('form', root);
    meter(form, 'sp-new');
    $('[data-out]', root).onclick = function () { post('/api/auth/logout', {}).then(function () { state.user = null; location.hash = '#login'; }, function () { location.hash = '#login'; }); };
    form.onsubmit = function (e) {
      e.preventDefault(); clearErrors(form);
      var pw = $('#sp-new', form).value, again = $('#sp-again', form).value;
      if (pw.length < 12) return showError(form, 'Use at least 12 characters.', 'sp-new');
      if (pw !== again) return showError(form, 'The two passwords do not match.', 'sp-again');
      busy(form, true, 'Saving…');
      post('/api/auth/password', { password: pw }).then(function () { form.reset(); enterApp(next); }, function (err) {
        busy(form, false);
        if (err.status === 401 || err.field === 'current') { showError(form, 'This page timed out. Sign in with your temporary password again.'); state.user = null; setTimeout(function () { location.hash = '#login'; }, 1800); return; }
        showError(form, err.message, err.field === 'password' ? 'sp-new' : '');
      });
    };
  }

  function route() {
    var h = location.hash.replace(/^#/, ''), qi = h.indexOf('?'), path = qi === -1 ? h : h.slice(0, qi), next = '';
    var m = /(?:^|&)next=([^&]*)/.exec(qi === -1 ? '' : h.slice(qi + 1)); if (m) try { next = safeNext(decodeURIComponent(m[1])); } catch (e) {}
    if (!next && path && !/^(login|signup|set-password|admin\/login)$/.test(path)) next = safeNext(path); // came here from a link into the app
    if (state.user && state.user.mustChangePassword) return setPassword(next);
    if (state.user) return enterApp(next || (state.user.role === 'admin' ? 'admin' : ''));
    if (path === 'signup') return requestAccess();
    if (path === 'admin/login' || path === 'admin') return signIn(true, '');
    return signIn(false, next);
  }
  window.addEventListener('hashchange', route);
  refresh().then(route);
})();
