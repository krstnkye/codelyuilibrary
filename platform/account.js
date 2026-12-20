/* Codely platform — accounts: sign in, create account, account settings, admin sign-in and admin console.
   All security lives on the server (server/auth.js): password hashing, sessions in HttpOnly cookies,
   CSRF tokens, rate limits and account locks. This file only draws the pages and calls /api/auth/*.
   The browser never stores passwords or session tokens; the CSRF token is kept in memory only. */
(function () {
  'use strict';
  var CX = window.CX, U = CX.util, esc = U.esc, $ = U.$, $$ = U.$$, el = U.el, icon = CX.icon, V = CX.views;

  var SVG_LOCK = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="9" width="12" height="8.5" rx="1.8"/><path d="M7 9V6.5a3 3 0 0 1 6 0V9"/></svg>';
  var SVG_SHIELD = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2.5l6 2.3v4.6c0 4-2.6 6.9-6 8.1-3.4-1.2-6-4.1-6-8.1V4.8z"/><path d="M7.3 10l1.9 1.9 3.6-3.8"/></svg>';
  var SVG_EYE_OFF = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l14 14"/><path d="M8.2 5.3A8.6 8.6 0 0 1 10 5c5.5 0 8.5 5 8.5 5a14 14 0 0 1-2.3 2.9M5.6 6.6C3.1 8 1.5 10 1.5 10s3 6 8.5 6a8 8 0 0 0 3.5-.8"/><path d="M8.3 8.4a2.5 2.5 0 0 0 3.3 3.3"/></svg>';

  /* ---------------- client for /api/auth ---------------- */
  var auth = CX.auth = { user: null, csrf: '', loaded: false, offline: false, signup: true, dataEnvironment: null, listeners: [] };
  auth.onChange = function (fn) { auth.listeners.push(fn); };
  function changed() { auth.listeners.forEach(function (fn) { try { fn(auth.user); } catch (e) { console.error(e); } }); }
  auth.refresh = function () {
    return fetch('/api/auth/session', { credentials: 'same-origin', cache: 'no-store', headers: { Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error('status ' + r.status); return r.json(); })
      .then(function (j) { auth.user = j.user; auth.csrf = j.csrfToken; auth.signup = j.signup !== false; auth.dataEnvironment = j.dataEnvironment || null; auth.loaded = true; auth.offline = false; changed(); return auth.user; })
      .catch(function () { auth.user = null; auth.loaded = true; auth.offline = true; changed(); return null; });
  };
  auth.ready = function () { return auth.loaded ? Promise.resolve(auth.user) : auth.refresh(); };
  /* POST JSON with the CSRF token. Retries once with a fresh token if the old one expired. */
  auth.post = function (url, body, retried) {
    var go = auth.csrf ? Promise.resolve() : auth.refresh();
    return go.then(function () {
      return fetch(url, { method: 'POST', credentials: 'same-origin', cache: 'no-store', headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': auth.csrf, Accept: 'application/json' }, body: JSON.stringify(body || {}) });
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.status === 403 && j.code === 'csrf' && !retried) return auth.refresh().then(function () { return auth.post(url, body, true); });
        if (j.csrfToken) auth.csrf = j.csrfToken;
        if (!r.ok) { var e = new Error(j.error || 'Something went wrong (' + r.status + ').'); e.status = r.status; e.field = j.field; e.code = j.code; throw e; }
        return j;
      });
    }, function () { var e = new Error('Cannot reach the Codely server. Start it with npm start, then reload.'); e.status = 0; throw e; });
  };
  /* The app is only served to signed-in members. When the session ends, reload: the server then sends
     the sign-in page instead of the app, and nothing from the app stays on screen.
     Guard against a reload loop: if we already tried leaving recently, do not reload again. */
  var leaveGuard = 0;
  function leave() {
    auth.user = null;
    var now = Date.now();
    if (now - leaveGuard < 5000) return;
    leaveGuard = now;
    var app = document.getElementById('app');
    if (app) app.innerHTML = '';
    var sb = document.getElementById('sb');
    if (sb) sb.style.display = 'none';
    try { sessionStorage.removeItem('codely-signin-cue'); } catch (e) {}
    try { localStorage.removeItem('codely-workspace-draft'); } catch (e) {}
    try { location.replace('/#login'); } catch (e) {}
    location.reload();
  }
  function concealApp() {
    var app = document.getElementById('app');
    if (app) app.innerHTML = '';
    var sb = document.getElementById('sb');
    if (sb) sb.style.display = 'none';
  }
  /* Durable pending sign-out (candidate, awaiting Codex 01 review).
     The pending marker is a flag and a timestamp only, never a credential.
     - The sessionStorage key (existing) keeps per-tab behaviour.
     - The localStorage key survives a browser restart and reaches every tab through
       the storage event, so all open tabs conceal content together.
     A tab reports success only after the server confirms there is no session:
     /api/auth/logout succeeded, or /api/auth/session answered with no user.
     A network failure is never treated as signed out. */
  var PENDING = 'codely-signout-pending';
  function setPending() {
    try { sessionStorage.setItem(PENDING, '1'); } catch (e) {}
    try { localStorage.setItem(PENDING, JSON.stringify({ at: Date.now() })); } catch (e) {}
  }
  function clearPending() {
    try { sessionStorage.removeItem(PENDING); } catch (e) {}
    try { localStorage.removeItem(PENDING); } catch (e) {}
  }
  function storedPending() {
    try { if (sessionStorage.getItem(PENDING) === '1') return true; } catch (e) {}
    try { return !!localStorage.getItem(PENDING); } catch (e) { return false; }
  }
  function localPending() { try { return !!localStorage.getItem(PENDING); } catch (e) { return false; } }
  var retryTimer = null, retryDelay = 5000, revoking = false;
  function confirmedSignedOut() {
    auth.signOutPending = false; clearPending();
    if (retryTimer) { clearTimeout(retryTimer); retryTimer = null; }
    try { sessionStorage.clear(); } catch (e) {}
    leave();
  }
  /* Ask the server: revoke if a session is still there, confirm if it is gone. */
  function revokePending() {
    if (revoking || (!storedPending() && !auth.signOutPending)) return Promise.resolve();
    revoking = true;
    return auth.refresh().then(function (u) {
      if (!u && !auth.offline) return confirmedSignedOut();
      if (auth.offline) throw new Error('The server could not be reached. Your session may still be active.');
      return auth.post('/api/auth/logout', {}).then(confirmedSignedOut);
    }).then(function () { revoking = false; }, function (e) {
      revoking = false;
      var msg = $('[data-signout-status]', document); if (msg) msg.textContent = (e && e.message) || 'Sign-out is still pending.';
      var b = $('[data-retry-signout]', document); if (b) { b.disabled = false; b.textContent = 'Retry sign out'; }
      scheduleRetry();
    });
  }
  function scheduleRetry() {
    if (retryTimer) clearTimeout(retryTimer);
    retryTimer = setTimeout(function () { retryTimer = null; revokePending(); }, retryDelay);
    retryDelay = Math.min(retryDelay * 2, 60000);
  }
  function showSignOutRetry(errorMsg) {
    concealApp();
    var app = document.getElementById('app');
    auth.signOutPending = true;
    if (!storedPending()) setPending();
    if (!app) return;
    /* Route guards, visibility checks and cross-tab storage events can all reach
       this function while the same sign-out is pending. Preserve the existing
       controls so a keyboard or pointer activation cannot lose its target. */
    var existing = $('[data-retry-signout]', app);
    if (existing) {
      var currentStatus = $('[data-signout-status]', app);
      if (currentStatus && errorMsg) currentStatus.textContent = errorMsg;
      scheduleRetry();
      return;
    }
    app.innerHTML = '<div style="max-width:400px;margin:120px auto;padding:24px;text-align:center;font-family:var(--font-body,Inter,sans-serif);color:var(--c-text,#F5F5F0)">' +
      '<h2 style="margin:0 0 12px">Sign-out interrupted</h2>' +
      '<p data-signout-status role="status" style="color:var(--c-muted,#999);margin:0 0 20px">' + U.esc(errorMsg || 'The server could not be reached. Your session may still be active.') + '</p>' +
      '<p style="color:var(--c-muted,#999);margin:0 0 20px;font-size:13px">Protected content is hidden while sign-out is pending. Codely retries automatically when your connection is restored.</p>' +
      '<button type="button" class="btn pri" data-retry-signout>Retry sign out</button>' +
      '</div>';
    var retry = $('[data-retry-signout]', app);
    if (retry) retry.onclick = function () {
      retry.disabled = true; retry.textContent = 'Signing out…';
      retryDelay = 5000; revokePending();
    };
    scheduleRetry();
  }
  window.addEventListener('online', function () { if (storedPending()) { retryDelay = 5000; revokePending(); } });
  /* Another tab started or finished a sign-out. */
  window.addEventListener('storage', function (e) {
    if (e.key !== PENDING && e.key !== null) return;
    if (localPending()) { if (!auth.signOutPending) showSignOutRetry('Signing out in another tab…'); return; }
    if (!auth.signOutPending) return;
    /* Cleared elsewhere: believe it only after the server agrees. */
    auth.refresh().then(function (u) {
      if (!u && !auth.offline) confirmedSignedOut();
      else if (u && !localPending()) { auth.signOutPending = false; try { sessionStorage.removeItem(PENDING); } catch (e) {} location.reload(); }
    });
  });
  auth.signOut = function () {
    concealApp();
    auth.signOutPending = true;
    setPending();
    return auth.post('/api/auth/logout', {}).then(confirmedSignedOut, function (e) {
      showSignOutRetry(e.message);
    });
  };

  /* Only allow in-app routes as the place to return to after signing in. */
  function safeNext(n) { n = String(n || ''); return /^[a-z0-9][a-z0-9\/_-]{0,80}$/i.test(n) && !/^(login|signup|set-password|admin\/login)$/.test(n) ? n : ''; }
  function resetSidebarAfterLogin() {
    document.documentElement.classList.add('sb-collapsed');
    try { localStorage.setItem('codely-sb-collapsed', '1'); } catch (e) {}
    var sidebar = document.getElementById('sb'), burger = document.getElementById('burger');
    if (sidebar) sidebar.classList.remove('on');
    if (burger) { burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Show sidebar'); burger.title = 'Show sidebar'; }
  }

  /* ---------------- shared form pieces ---------------- */
  function field(id, label, type, attrs, hint) {
    var a = Object.keys(attrs || {}).map(function (k) { return ' ' + k + '="' + esc(attrs[k]) + '"'; }).join('');
    var pw = type === 'password';
    return '<div class="cx-field cx-auth-field"><label for="' + id + '">' + esc(label) + '</label>' +
      '<div class="cx-auth-inwrap"><input class="cx-input" id="' + id + '" name="' + id + '" type="' + type + '"' + a + ' aria-describedby="' + id + '-err' + (hint ? ' ' + id + '-hint' : '') + '">' +
      (pw ? '<button type="button" class="cx-auth-eye" data-eye="' + id + '" aria-label="Show password" aria-pressed="false">' + icon('eye') + '</button>' : '') + '</div>' +
      (hint ? '<small class="cx-auth-hint" id="' + id + '-hint">' + esc(hint) + '</small>' : '') +
      '<small class="cx-auth-err" id="' + id + '-err" role="alert"></small></div>';
  }
  function monthOptions() {
    var out = '';
    for (var i = 1; i <= 12; i++) out += '<option value="' + i + '">' + i + ' ' + (i === 1 ? 'month' : 'months') + '</option>';
    return out;
  }
  function monthSelect(id, label, hint) {
    return '<div class="cx-field cx-auth-field"><label for="' + id + '">' + esc(label) + '</label><select class="cx-input" id="' + id + '" name="' + id + '" aria-describedby="' + id + '-err' + (hint ? ' ' + id + '-hint' : '') + '">' + monthOptions() + '</select>' +
      (hint ? '<small class="cx-auth-hint" id="' + id + '-hint">' + esc(hint) + '</small>' : '') + '<small class="cx-auth-err" id="' + id + '-err" role="alert"></small></div>';
  }
  function wireEyes(root) {
    $$('[data-eye]', root).forEach(function (b) {
      b.onclick = function () {
        var inp = $('#' + b.getAttribute('data-eye'), root), show = inp.type === 'password';
        inp.type = show ? 'text' : 'password';
        b.setAttribute('aria-pressed', String(show)); b.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
        b.innerHTML = show ? SVG_EYE_OFF : icon('eye');
      };
    });
  }
  function clearErrors(form) { $$('.cx-auth-err', form).forEach(function (n) { n.textContent = ''; }); $$('[aria-invalid]', form).forEach(function (n) { n.removeAttribute('aria-invalid'); }); var b = $('[data-banner]', form); if (b) { b.hidden = true; b.textContent = ''; } }
  function showError(form, msg, fieldId) {
    var inp = fieldId && $('#' + fieldId, form);
    if (inp) { inp.setAttribute('aria-invalid', 'true'); $('#' + fieldId + '-err', form).textContent = msg; inp.focus(); return; }
    var b = $('[data-banner]', form); b.textContent = msg; b.hidden = false;
  }
  function busy(form, on, label) {
    var btn = $('button[type=submit]', form);
    if (on) { btn.dataset.label = btn.innerHTML; btn.disabled = true; btn.innerHTML = '<span class="cx-auth-spin" aria-hidden="true"></span>' + esc(label); }
    else { btn.disabled = false; if (btn.dataset.label) btn.innerHTML = btn.dataset.label; }
    $$('input,select', form).forEach(function (i) { if (i.tagName === 'SELECT') i.disabled = on; else i.readOnly = on; });
  }
  function avatar(u, extra) {
    var initial = (u.name || u.email || '?').trim().charAt(0).toUpperCase();
    return '<span class="cx-acct-av' + (u.role === 'admin' ? ' vio' : '') + (extra ? ' ' + extra : '') + '" aria-hidden="true">' +
      (u.avatar ? '<img src="' + esc(u.avatar) + '" alt="">' : esc(initial)) + '</span>';
  }
  function resizeAvatar(file) {
    return new Promise(function (resolve, reject) {
      if (!/^image\/(jpeg|png|webp)$/.test(file.type || '')) return reject(new Error('Choose a JPG, PNG or WebP image.'));
      if (file.size > 5 * 1024 * 1024) return reject(new Error('Choose an image smaller than 5 MB.'));
      var reader = new FileReader();
      reader.onerror = function () { reject(new Error('Codely could not read that image.')); };
      reader.onload = function () {
        var img = new Image();
        img.onerror = function () { reject(new Error('Choose a valid image file.')); };
        img.onload = function () {
          if (img.naturalWidth > 8192 || img.naturalHeight > 8192) return reject(new Error('Choose a photo no larger than 8192 pixels on either side.'));
          var size = 192, side = Math.min(img.naturalWidth, img.naturalHeight), sx = (img.naturalWidth - side) / 2, sy = (img.naturalHeight - side) / 2;
          var canvas = document.createElement('canvas'); canvas.width = size; canvas.height = size;
          canvas.getContext('2d').drawImage(img, sx, sy, side, side, 0, 0, size, size);
          var data = canvas.toDataURL('image/webp', .82);
          if (!/^data:image\/webp/.test(data)) data = canvas.toDataURL('image/jpeg', .82);
          if (data.length > 88 * 1024) return reject(new Error('This photo is still too large after resizing. Try a simpler image.'));
          resolve(data);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }
  /* The member mascot waving: the raised arm of mascot.webp is cut out and swung from the shoulder,
     and the little motion lines pulse. Same picture, three clipped layers, so nothing new to load. */
  var WAVE_ARM = 'M262 180L285 176L303 184L312 203L312 229L302 252L285 264L268 271L252 283L240 293L225 287L229 266L235 240L242 220L250 199Z';
  var WAVE_SPARK = 'M238 0H312V84H262L256 60L240 40Z';
  function wavingMascot() {
    return '<svg class="cx-auth-wave" viewBox="0 0 312 440" width="57" height="80" aria-hidden="true" focusable="false">' +
      '<defs><clipPath id="cxw-base"><path clip-rule="evenodd" d="M0 0H312V440H0Z' + WAVE_ARM + WAVE_SPARK + '"/></clipPath>' +
      '<clipPath id="cxw-arm"><path d="' + WAVE_ARM + '"/></clipPath><clipPath id="cxw-spark"><path d="' + WAVE_SPARK + '"/></clipPath></defs>' +
      '<g class="cx-wave-body"><image href="mascot.webp" width="312" height="440" clip-path="url(#cxw-base)"/>' +
      '<g class="cx-wave-spark"><image href="mascot.webp" width="312" height="440" clip-path="url(#cxw-spark)"/></g>' +
      '<g class="cx-wave-arm"><image href="mascot.webp" width="312" height="440" clip-path="url(#cxw-arm)"/></g></g></svg>';
  }
  function shell(root, opts) {
    root.innerHTML = '<div class="cx-auth' + (opts.admin ? ' is-admin' : '') + '"><div class="cx-auth-glow" aria-hidden="true"></div>' +
      '<div class="cx-auth-card">' +
      '<div class="cx-auth-brand">' + (opts.admin ? '<span class="cx-auth-badge vio">' + SVG_SHIELD + 'Admin only</span>' : '<span class="cx-auth-badge">' + SVG_LOCK + 'Members</span>') + '</div>' +
      '<div class="cx-auth-m" data-m></div>' +
      '<h1>' + esc(opts.title) + '</h1><p class="cx-muted cx-auth-sub">' + esc(opts.sub) + '</p>' +
      '<p class="cx-auth-banner" data-offline hidden></p>' +
      opts.body +
      '</div>' + (opts.foot ? '<p class="cx-auth-foot">' + opts.foot + '</p>' : '') + '</div>';
    if (opts.mascot === 'waving') $('[data-m]', root).innerHTML = wavingMascot();
    else if (opts.mascot === 'covering-eyes') $('[data-m]', root).innerHTML = '<img class="cx-auth-shy" src="codely-brand/mascot-covering-eyes.svg" alt="" width="84" height="80" aria-hidden="true" draggable="false">';
    else if (opts.mascot) { try { $('[data-m]', root).appendChild(CX.mascot(opts.mascot, 64)); } catch (e) {} }
    wireEyes(root);
    auth.ready().then(function () {
      if (auth.offline) { var o = $('[data-offline]', root); if (o) { o.textContent = 'Accounts need the Codely server. Run npm start in the project folder, then open http://localhost:8080.'; o.hidden = false; } }
    });
  }

  /* ================= SIGN IN ================= */
  function signInView(admin) {
    return function (root, r) {
      CX.setMeta(admin ? 'Admin sign in' : 'Sign in', admin ? 'Sign in to the Codely admin console.' : 'Sign in to your Codely account to use the full library.');
      var next = safeNext(r.q.next);
      shell(root, {
        admin: admin, mascot: admin ? 'covering-eyes' : 'waving',
        title: admin ? 'Admin sign in' : 'Welcome',
        sub: admin ? 'Restricted area. Every sign-in is logged.' : 'Sign in to explore, customize and export every component.',
        body: '<form class="cx-auth-form" novalidate>' +
          '<p class="cx-auth-banner err" data-banner role="alert" hidden></p>' +
          field('au-email', 'Email', 'email', { autocomplete: admin ? 'username' : 'email', required: 'required', maxlength: '254', inputmode: 'email', spellcheck: 'false', autocapitalize: 'off' }) +
          field('au-pass', admin ? 'Password' : 'Password or temporary password', 'password', { autocomplete: 'current-password', required: 'required', maxlength: '512' }) +
          '<button type="submit" class="btn ' + (admin ? 'vio' : 'pri') + ' cx-auth-submit">' + (admin ? SVG_SHIELD : SVG_LOCK) + 'Sign in</button>' +
          '</form>',
        foot: admin ? '<a href="#login">Back to member sign in</a>' :
          '<span data-signup>Subscribed but no login yet? <a href="#signup">Request access</a></span><span class="cx-auth-dot" aria-hidden="true">·</span><a href="#admin/login" class="cx-auth-quiet">Admin</a>'
      });
      auth.ready().then(function () {
        if (!admin && !auth.signup) { var s = $('[data-signup]', root); if (s) s.textContent = 'Accounts are created by an admin.'; }
        if (auth.user && auth.user.mustChangePassword) location.hash = '#set-password';
        else if (auth.user && (!admin || auth.user.role === 'admin')) location.hash = '#' + (admin ? 'admin' : (next || 'account'));
      });
      var form = $('form', root);
      form.onsubmit = function (e) {
        e.preventDefault(); clearErrors(form);
        var email = $('#au-email', form).value.trim(), pw = $('#au-pass', form).value;
        if (!email) return showError(form, 'Enter your email.', 'au-email');
        if (!pw) return showError(form, 'Enter your password.', 'au-pass');
        busy(form, true, 'Signing in…');
        auth.post(admin ? '/api/auth/admin/login' : '/api/auth/login', { email: email, password: pw }).then(function (j) {
          $('#au-pass', form).value = '';
          auth.user = j.user; clearPending(); changed();
          if (j.user.mustChangePassword) { location.hash = '#set-password' + (next ? '?next=' + encodeURIComponent(next) : ''); return; }
          CX.notify(admin ? 'Signed in to the admin console.' : 'Welcome back' + (j.user.name ? ', ' + j.user.name : '') + '.');
          if (!admin) resetSidebarAfterLogin();
          location.hash = '#' + (admin ? 'admin' : 'home');
        }, function (err) {
          busy(form, false); $('#au-pass', form).value = '';
          showError(form, err.message, err.field === 'email' ? 'au-email' : '');
          if (!err.field) $('#au-pass', form).focus();
        });
      };
    };
  }
  V.login = signInView(false);
  V['admin/login'] = signInView(true);

  /* ================= CREATE ACCOUNT ================= */
  function strength(pw) {
    var s = 0; if (pw.length >= 12) s++; if (pw.length >= 16) s++; if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++; if (/\d/.test(pw)) s++; if (/[^A-Za-z0-9]/.test(pw)) s++;
    return pw.length < 12 ? 0 : Math.min(4, s);
  }
  function meter(form, inputId) {
    var inp = $('#' + inputId, form), bar = $('[data-meter]', form), txt = $('[data-meter-t]', form);
    var LABELS = ['Too short', 'Okay', 'Good', 'Strong', 'Very strong'];
    inp.addEventListener('input', function () { var s = strength(inp.value); bar.style.setProperty('--s', s); bar.setAttribute('data-s', s); txt.textContent = inp.value ? LABELS[s] : ''; });
  }
  var METER = '<div class="cx-auth-meter" aria-hidden="true"><i data-meter data-s="0"></i></div><small class="cx-auth-hint" data-meter-t aria-live="polite"></small>';
  V.signup = function (root) {
    CX.setMeta('Request access', 'Request access to Codely UI Library with the email you subscribed with.');
    shell(root, {
      mascot: 'waving', title: 'Request access', sub: 'Use the name and email from your Codely UI Library subscription.',
      body: '<form class="cx-auth-form" novalidate>' +
        '<p class="cx-auth-banner err" data-banner role="alert" hidden></p>' +
        field('au-name', 'Full name', 'text', { autocomplete: 'name', required: 'required', maxlength: '80' }) +
        field('au-email', 'Subscription email', 'email', { autocomplete: 'email', required: 'required', maxlength: '254', inputmode: 'email', spellcheck: 'false', autocapitalize: 'off' }, 'The email you used to subscribe to Codely UI Library.') +
        '<ol class="cx-auth-steps"><li>An admin checks your subscription and payment.</li><li>You get a temporary password.</li><li>Sign in with it and choose your own password.</li></ol>' +
        '<button type="submit" class="btn pri cx-auth-submit">' + icon('user') + 'Request access</button>' +
        '</form>' +
        '<div class="cx-auth-done" data-done hidden><div class="cx-auth-check" aria-hidden="true">' + icon('check') + '</div><h2>Request sent</h2><p class="cx-muted">If this email matches a subscription, an admin will confirm your payment and send you a temporary password. Then <a href="#login">sign in</a> with it.</p></div>',
      foot: 'Already approved? <a href="#login">Sign in</a>'
    });
    var form = $('form', root);
    auth.ready().then(function () {
      if (auth.user) location.hash = '#' + (auth.user.mustChangePassword ? 'set-password' : 'account');
      else if (!auth.offline && !auth.signup) { $('[data-banner]', form).textContent = 'Access requests are closed. Contact an admin.'; $('[data-banner]', form).hidden = false; $('button[type=submit]', form).disabled = true; }
    });
    form.onsubmit = function (e) {
      e.preventDefault(); clearErrors(form);
      var name = $('#au-name', form).value.trim(), email = $('#au-email', form).value.trim();
      if (name.length < 2) return showError(form, 'Enter your full name.', 'au-name');
      if (!/^\S+@\S+\.\S+$/.test(email)) return showError(form, 'Enter a valid email address.', 'au-email');
      busy(form, true, 'Sending…');
      auth.post('/api/auth/register', { name: name, email: email }).then(function () {
        form.hidden = true; var d = $('[data-done]', root); d.hidden = false; $('h2', d).setAttribute('tabindex', '-1'); $('h2', d).focus();
      }, function (err) {
        busy(form, false);
        showError(form, err.message, err.field === 'email' ? 'au-email' : err.field === 'name' ? 'au-name' : '');
      });
    };
  };

  /* ================= FIRST SIGN-IN: choose your own password ================= */
  V['set-password'] = function (root, r) {
    CX.setMeta('Choose your password', 'Replace your temporary password.');
    var next = safeNext(r.q.next);
    shell(root, {
      title: 'Choose your password', sub: 'Your access is approved. Replace the temporary password before you continue.',
      body: '<form class="cx-auth-form" novalidate>' +
        '<p class="cx-auth-banner err" data-banner role="alert" hidden></p>' +
        '<input type="email" autocomplete="username" data-user hidden readonly>' +
        field('sp-new', 'New password', 'password', { autocomplete: 'new-password', required: 'required', minlength: '12', maxlength: '128' }, 'At least 12 characters. A short sentence is easy to remember and hard to guess.') + METER +
        field('sp-again', 'Type it again', 'password', { autocomplete: 'new-password', required: 'required', maxlength: '128' }) +
        '<button type="submit" class="btn pri cx-auth-submit">' + SVG_LOCK + 'Save and continue</button>' +
        '</form>',
      foot: '<button type="button" class="cx-auth-link" data-out>Sign out</button>'
    });
    var form = $('form', root);
    meter(form, 'sp-new');
    $('[data-out]', root).onclick = auth.signOut;
    auth.ready().then(function (u) {
      if (!u) { location.hash = '#login'; return; }
      if (!u.mustChangePassword) { location.hash = '#' + (next || 'account'); return; }
      $('[data-user]', form).value = u.email;
    });
    form.onsubmit = function (e) {
      e.preventDefault(); clearErrors(form);
      var pw = $('#sp-new', form).value, again = $('#sp-again', form).value;
      if (pw.length < 12) return showError(form, 'Use at least 12 characters.', 'sp-new');
      if (pw !== again) return showError(form, 'The two passwords do not match.', 'sp-again');
      busy(form, true, 'Saving…');
      auth.post('/api/auth/password', { password: pw }).then(function (j) {
        form.reset(); auth.user = j.user; changed();
        CX.notify('Password saved. Welcome to Codely' + (j.user.name ? ', ' + j.user.name : '') + '.');
        location.hash = '#' + (next || 'components');
      }, function (err) {
        busy(form, false);
        if (err.status === 401) { CX.notify('Your sign-in expired. Sign in with your temporary password again.', 'error'); location.hash = '#login'; return; }
        if (err.field === 'current') { showError(form, 'This page timed out. Sign out, then sign in with your temporary password again.'); return; }
        showError(form, err.message, err.field === 'password' ? 'sp-new' : '');
      });
    };
  };
  /* Until the temporary password is replaced, every page leads to the password page. */
  window.addEventListener('hashchange', function () {
    if (auth.user && auth.user.mustChangePassword && !/^#(set-password|login|admin\/login)/.test(location.hash)) location.hash = '#set-password';
  });
  auth.onChange(function (u) { if (u && u.mustChangePassword && !/^#set-password/.test(location.hash)) location.hash = '#set-password'; });

  /* ================= ACCOUNT ================= */
  V.account = function (root) {
    CX.setMeta('Your account', 'Manage your Codely account.');
    root.innerHTML = '<div class="cx-page cx-narrow"><p class="cx-muted">Loading your account…</p></div>';
    auth.ready().then(function (u) {
      if (!u) { location.hash = '#login?next=account'; return; }
      var since = u.createdAt ? new Date(u.createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' }) : '';
      root.innerHTML = '<div class="cx-page cx-narrow"><div class="cx-head"><div><span class="cx-eyebrow">Account</span><h1>Your account</h1><p>Signed in as ' + esc(u.email) + '.</p></div><div class="cx-row">' + (u.role === 'admin' ? '<a class="btn sm vio" href="#admin">' + SVG_SHIELD + 'Admin console</a>' : '') + '<button type="button" class="btn sm" data-out>Sign out</button></div></div>' +
        '<div class="cx-grid" style="--min:280px">' +
        '<section class="cx-card cx-stack cx-profile" aria-labelledby="ac-h1"><h2 id="ac-h1" style="font-size:18px">Profile</h2>' +
        '<div class="cx-profile-photo">' + avatar(u, 'lg') + '<div><input id="ac-photo" type="file" accept="image/jpeg,image/png,image/webp" hidden><button type="button" class="btn sm" data-photo>' + icon('upload') + (u.avatar ? 'Change photo' : 'Add photo') + '</button><small class="cx-auth-hint">JPG, PNG or WebP. Codely crops and resizes it before saving.</small><small class="cx-auth-err" data-photo-error role="alert"></small></div></div>' +
        (u.name ? '<div class="cx-profile-fixed"><span class="cx-muted">Name</span><strong>' + esc(u.name) + '</strong><small class="cx-auth-hint">Your name was set once and is now locked.</small></div>' : '<form class="cx-profile-name" data-name-form novalidate><label for="ac-name">Name</label><div class="cx-row"><input class="cx-input" id="ac-name" autocomplete="name" maxlength="80" placeholder="Your display name"><button type="submit" class="btn sm pri">Set name</button></div><small class="cx-auth-hint">Choose carefully. Your name can only be set once.</small><small class="cx-auth-err" id="ac-name-err" role="alert"></small></form>') +
        '<div class="cx-profile-fixed"><span class="cx-muted">Email</span><strong>' + esc(u.email) + '</strong><small class="cx-auth-hint">Your sign-in email cannot be changed.</small></div>' +
        '<dl class="cx-auth-dl"><dt>Role</dt><dd><span class="cx-badge ' + (u.role === 'admin' ? 'vio' : 'pri') + '">' + (u.role === 'admin' ? 'Admin' : 'Member') + '</span></dd>' + (since ? '<dt>Member since</dt><dd>' + esc(since) + '</dd>' : '') + '</dl></section>' +
        '<section class="cx-card" aria-labelledby="ac-h2"><h2 id="ac-h2" style="font-size:18px">Change password</h2><p class="cx-muted" style="margin:4px 0 12px">This signs you out on every other device.</p>' +
        '<form class="cx-auth-form" novalidate><p class="cx-auth-banner err" data-banner role="alert" hidden></p>' +
        '<input type="email" autocomplete="username" value="' + esc(u.email) + '" hidden readonly>' +
        field('ac-cur', 'Current password', 'password', { autocomplete: 'current-password', required: 'required', maxlength: '512' }) +
        field('ac-new', 'New password', 'password', { autocomplete: 'new-password', required: 'required', minlength: '12', maxlength: '128' }, 'At least 12 characters.') + METER +
        '<button type="submit" class="btn pri">Update password</button></form></section></div>' + CX.footer() + '</div>';
      wireEyes(root);
      $('[data-out]', root).onclick = auth.signOut;
      var photo = $('#ac-photo', root), photoBtn = $('[data-photo]', root), photoErr = $('[data-photo-error]', root);
      photoBtn.onclick = function () { photo.click(); };
      photo.onchange = function () {
        var file = photo.files && photo.files[0]; if (!file) return;
        photoErr.textContent = ''; photoBtn.disabled = true; photoBtn.textContent = 'Preparing…';
        resizeAvatar(file).then(function (data) { return auth.post('/api/auth/profile', { avatar: data }); }).then(function (j) {
          auth.user = j.user; changed(); CX.notify(u.avatar ? 'Profile photo changed.' : 'Profile photo added.'); V.account(root);
        }, function (err) { photoBtn.disabled = false; photoBtn.innerHTML = icon('upload') + (u.avatar ? 'Change photo' : 'Add photo'); photoErr.textContent = err.message; photo.value = ''; });
      };
      var nameForm = $('[data-name-form]', root);
      if (nameForm) nameForm.onsubmit = function (e) {
        e.preventDefault(); var inp = $('#ac-name', nameForm), err = $('#ac-name-err', nameForm), name = inp.value.trim(); err.textContent = '';
        if (name.length < 2) { err.textContent = 'Use at least 2 characters.'; inp.focus(); return; }
        busy(nameForm, true, 'Saving…');
        auth.post('/api/auth/profile', { name: name }).then(function (j) { auth.user = j.user; changed(); CX.notify('Your name is set.'); V.account(root); }, function (x) { busy(nameForm, false); err.textContent = x.message; inp.focus(); });
      };
      var form = $('#ac-cur', root).form; meter(form, 'ac-new');
      form.onsubmit = function (e) {
        e.preventDefault(); clearErrors(form);
        var cur = $('#ac-cur', form).value, pw = $('#ac-new', form).value;
        if (!cur) return showError(form, 'Enter your current password.', 'ac-cur');
        if (pw.length < 12) return showError(form, 'Use at least 12 characters.', 'ac-new');
        busy(form, true, 'Updating…');
        auth.post('/api/auth/password', { current: cur, password: pw }).then(function () {
          busy(form, false); form.reset(); CX.notify('Password updated. Other devices are signed out.');
        }, function (err) { busy(form, false); showError(form, err.message, err.field === 'current' ? 'ac-cur' : err.field === 'password' ? 'ac-new' : ''); });
      };
    });
  };

  /* ================= ADMIN CONSOLE ================= */
  function showTemp(email, temp, expires) {
    var exp = new Date(expires).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
    var dlg = CX.dialog({
      title: 'Temporary password for ' + email,
      body: '<p class="cx-muted" style="margin:0 0 10px">Send this to the member privately. It is shown only once, works until ' + esc(exp) + ', and must be changed at the first sign-in.</p>' +
        '<div class="cx-auth-temp"><code data-temp>' + esc(temp) + '</code><button type="button" class="btn sm" data-copytemp>' + icon('copy') + 'Copy</button></div>',
      actions: [{ label: 'Done', kind: 'pri' }],
      dismissable: false
    });
    $('[data-copytemp]', dlg.body).onclick = function () { CX.copy(temp, 'Temporary password'); };
  }
  V.admin = function (root) {
    CX.setMeta('Admin console', 'Codely admin console.');
    root.innerHTML = '<div class="cx-page"><p class="cx-muted">Checking access…</p></div>';
    auth.ready().then(function (u) {
      if (!u || u.role !== 'admin') { location.hash = '#admin/login'; return; }
      root.innerHTML = '<div class="cx-page"><div class="cx-head"><div><h1>Admin console</h1><p>Signed in as ' + esc(u.email) + '. Admin sessions end after 30 minutes without activity.</p></div><div class="cx-row"><button type="button" class="btn sm" data-reload>' + icon('refresh') + 'Refresh</button><button type="button" class="btn sm" data-out>Sign out</button></div></div>' +
        '<section class="cx-card cx-admin-create" aria-labelledby="ad-create-h"><div><h2 id="ad-create-h" style="font-size:18px">Create paid member</h2><p class="cx-muted">For a customer whose payment you already confirmed. Codely creates a temporary password for you to send privately.</p></div><form data-create-form novalidate><p class="cx-auth-banner err" data-banner role="alert" hidden></p>' +
        field('ad-name', 'Full name', 'text', { autocomplete: 'off', required: 'required', maxlength: '80' }) + field('ad-email', 'Subscription email', 'email', { autocomplete: 'off', required: 'required', maxlength: '254', inputmode: 'email', spellcheck: 'false', autocapitalize: 'off' }) + monthSelect('ad-months', 'Access period', 'Choose from 1 to 12 months. You can extend it later.') + '<button type="submit" class="btn pri">Create member account</button></form></section>' +
        '<section class="cx-card cx-auth-req" aria-labelledby="ad-hp"><div class="cx-row" style="justify-content:space-between"><h2 id="ad-hp" style="font-size:18px">Access requests</h2><span class="cx-badge vio" data-ptotal></span></div><p class="cx-muted" style="margin:4px 0 0;font-size:13px">Check each payment first, then set the paid access period. Approval creates a temporary password for you to send to the member.</p><div class="cx-auth-tablewrap"><table class="cx-auth-table"><thead><tr><th scope="col">Name</th><th scope="col">Subscription email</th><th scope="col">Requested</th><th scope="col">Payment</th><th scope="col">Access period</th><th scope="col"><span class="cx-sr">Actions</span></th></tr></thead><tbody data-pending><tr><td colspan="6" class="cx-muted">Loading…</td></tr></tbody></table></div></section>' +
        '<section class="cx-card" aria-labelledby="ad-h"><div class="cx-row" style="justify-content:space-between"><h2 id="ad-h" style="font-size:18px">Accounts</h2><span class="cx-muted" data-total></span></div><p class="cx-muted" style="margin:4px 0 0;font-size:13px">Confirming a renewal extends access from the current end date, or from today if access already ended.</p><form class="cx-admin-account-search" data-account-search role="search"><label class="cx-sr" for="ad-account-q">Search accounts</label><input class="cx-input" id="ad-account-q" type="search" placeholder="Search name, email, role, or status" autocomplete="off"><button type="submit" class="btn sm">' + icon('search') + 'Search</button><button type="button" class="btn sm" data-account-clear hidden>Clear</button></form><div class="cx-auth-tablewrap"><table class="cx-auth-table"><thead><tr><th scope="col">Email</th><th scope="col">Name</th><th scope="col">Role</th><th scope="col">Access until</th><th scope="col">Last sign-in</th><th scope="col">Status</th><th scope="col"><span class="cx-sr">Actions</span></th></tr></thead><tbody data-rows><tr><td colspan="7" class="cx-muted">Loading…</td></tr></tbody></table></div><div class="cx-admin-pager" data-account-pager hidden><span class="cx-muted" data-account-range aria-live="polite"></span><div class="cx-row"><button type="button" class="btn sm" data-account-prev>Previous</button><span class="cx-admin-page" data-account-page aria-live="polite"></span><button type="button" class="btn sm" data-account-next>Next</button></div></div>' +
        '<p class="cx-muted" style="margin-top:12px;font-size:13px">New admins are created on the server with <code>node tools/create-admin.js you@example.com</code>.</p></section>' + CX.footer() + '</div>';
      $('[data-out]', root).onclick = auth.signOut;
      $('[data-reload]', root).onclick = load;
      function d(s) { return s ? esc(new Date(s).toLocaleString(undefined, { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' })) : '<span class="cx-subtle">Never</span>'; }
      function act(id, action, body, email) {
        return auth.post('/api/admin/users/' + id + '/' + action, body || {}).then(function (j) {
          if (j.tempPassword) showTemp(email, j.tempPassword, j.expiresAt);
          else CX.notify(({ reject: 'Rejected ', disable: 'Disabled ', enable: 'Enabled ', renew: 'Renewed access for ' }[action] || 'Updated ') + email + '.');
          load();
        }, function (e) { CX.notify(e.message, 'error'); });
      }
      function status(x) {
        if (x.disabled) return '<span class="cx-badge cx-auth-off">Disabled</span>';
        if (x.status === 'rejected') return '<span class="cx-badge cx-auth-off">Rejected</span>';
        if (x.renewalRequired) return '<span class="cx-badge cx-auth-off">Renewal required</span>';
        if (x.mustChangePassword) return '<span class="cx-badge vio">Waiting for first sign-in</span>';
        return '<span class="cx-badge pri">Active</span>';
      }
      function months(input) {
        var n = Number(input && input.value);
        return Math.floor(n) === n && n >= 1 && n <= 12 ? n : 0;
      }
      function monthLabel(n) {
        return n + ' ' + (n === 1 ? 'month' : 'months');
      }
      var createForm = $('[data-create-form]', root);
      createForm.onsubmit = function (e) {
        e.preventDefault(); clearErrors(createForm);
        var name = $('#ad-name', createForm).value.trim(), email = $('#ad-email', createForm).value.trim(), accessMonths = months($('#ad-months', createForm));
        if (name.length < 2) return showError(createForm, 'Enter the member\'s full name.', 'ad-name');
        if (!/^\S+@\S+\.\S+$/.test(email)) return showError(createForm, 'Enter a valid subscription email.', 'ad-email');
        if (!accessMonths) return showError(createForm, 'Choose an access period from 1 to 12 months.', 'ad-months');
        busy(createForm, true, 'Creating…');
        auth.post('/api/admin/users/create', { name: name, email: email, durationMonths: accessMonths }).then(function (j) {
          busy(createForm, false); createForm.reset(); showTemp(email, j.tempPassword, j.expiresAt); load();
        }, function (err) { busy(createForm, false); showError(createForm, err.message, err.field === 'name' ? 'ad-name' : err.field === 'email' ? 'ad-email' : err.field === 'durationMonths' ? 'ad-months' : ''); });
      };
      var ACCOUNT_PAGE_SIZE = 20, accountUsers = [], accountPage = 1, accountQuery = '';
      function accountState(x) {
        if (x.disabled) return 'disabled';
        if (x.status === 'rejected') return 'rejected';
        if (x.renewalRequired) return 'renewal required';
        if (x.mustChangePassword) return 'waiting for first sign-in';
        return 'active';
      }
      function filteredAccounts() {
        var q = accountQuery.toLowerCase();
        return accountUsers.filter(function (x) {
          var role = x.role === 'admin' ? 'admin' : 'member';
          return !q || [x.email, x.name || '', role, accountState(x)].join(' ').toLowerCase().indexOf(q) >= 0;
        });
      }
      function bindAccountActions() {
        $$('[data-reconsider]', root).forEach(function (b) { b.onclick = function () { var id = b.getAttribute('data-reconsider'), em = b.getAttribute('data-email'), accessMonths = months($('[data-renew-months="' + id + '"]', root)); if (!accessMonths) return CX.notify('Choose an access period from 1 to 12 months.', 'error'); CX.confirm('Approve ' + em + '?', 'This gives the member ' + monthLabel(accessMonths) + ' of access and creates a temporary password.', 'Payment confirmed, approve').then(function (yes) { if (yes) act(id, 'approve', { paymentConfirmed: true, durationMonths: accessMonths }, em); }); }; });
        $$('[data-renew]', root).forEach(function (b) { b.onclick = function () { var id = b.getAttribute('data-renew'), em = b.getAttribute('data-email'), accessMonths = months($('[data-renew-months="' + id + '"]', root)); if (!accessMonths) return CX.notify('Choose an access period from 1 to 12 months.', 'error'); CX.confirm((b.textContent.trim() || 'Renew access') + ' for ' + em + '?', 'Confirm only after payment. This adds ' + monthLabel(accessMonths) + ' to the member\'s available access.', b.textContent.trim() || 'Renew access').then(function (yes) { if (yes) act(id, 'renew', { durationMonths: accessMonths }, em); }); }; });
        $$('[data-reset]', root).forEach(function (b) { b.onclick = function () { var em = b.getAttribute('data-email'); CX.confirm('New temporary password for ' + em + '?', 'Their current password stops working and they are signed out everywhere. They must choose a new password at the next sign-in.', 'Create temporary password', true).then(function (yes) { if (yes) act(b.getAttribute('data-reset'), 'reset-password', {}, em); }); }; });
        $$('[data-toggle]', root).forEach(function (b) {
          b.onclick = function () {
            var action = b.getAttribute('data-toggle'), em = b.getAttribute('data-email');
            var go = action === 'disable' ? CX.confirm('Disable ' + em + '?', 'They are signed out everywhere and cannot sign in until you enable the account again.', 'Disable account', true) : Promise.resolve(true);
            Promise.resolve(go).then(function (yes) { if (yes) act(b.getAttribute('data-id'), action, {}, em); });
          };
        });
      }
      function renderAccounts() {
        var q = accountQuery.toLowerCase(), filtered = filteredAccounts();
        var pages = Math.max(1, Math.ceil(filtered.length / ACCOUNT_PAGE_SIZE));
        if (accountPage > pages) accountPage = pages;
        var start = (accountPage - 1) * ACCOUNT_PAGE_SIZE, shown = filtered.slice(start, start + ACCOUNT_PAGE_SIZE);
        $('[data-total]', root).textContent = (q ? filtered.length + ' of ' : '') + accountUsers.length + ' account' + (accountUsers.length === 1 ? '' : 's');
        $('[data-rows]', root).innerHTML = shown.map(function (x) {
          var btns = '';
          if (x.id === u.id) btns = '<span class="cx-subtle">You</span>';
          else if (x.role === 'user') {
            if (x.status === 'rejected') btns = '<span class="cx-auth-renew"><select class="cx-input cx-auth-period" data-csel="native" data-renew-months="' + esc(x.id) + '" aria-label="Access period for ' + esc(x.email) + '">' + monthOptions() + '</select><button type="button" class="btn xs" data-reconsider="' + esc(x.id) + '" data-email="' + esc(x.email) + '">Approve…</button></span>';
            else btns = '<span class="cx-auth-renew"><select class="cx-input cx-auth-period" data-csel="native" data-renew-months="' + esc(x.id) + '" aria-label="Renewal period for ' + esc(x.email) + '">' + monthOptions() + '</select><button type="button" class="btn xs pri" data-renew="' + esc(x.id) + '" data-email="' + esc(x.email) + '">' + (x.renewalRequired ? 'Confirm renewal' : 'Extend access') + '</button></span><button type="button" class="btn xs" data-reset="' + esc(x.id) + '" data-email="' + esc(x.email) + '">New temporary password</button><button type="button" class="btn xs' + (x.disabled ? '' : ' danger') + '" data-toggle="' + (x.disabled ? 'enable' : 'disable') + '" data-id="' + esc(x.id) + '" data-email="' + esc(x.email) + '">' + (x.disabled ? 'Enable' : 'Disable') + '</button>';
            btns = '<span class="cx-auth-actionset">' + btns + '</span>';
          }
          var access = x.role === 'admin' ? '<span class="cx-subtle">n/a</span>' : x.accessExpiresAt ? d(x.accessExpiresAt) : x.status === 'rejected' ? '<span class="cx-subtle">Not approved</span>' : '<span class="cx-subtle">No end date</span>';
          return '<tr><td>' + esc(x.email) + '</td><td>' + esc(x.name || '') + '</td><td><span class="cx-badge ' + (x.role === 'admin' ? 'vio' : '') + '">' + (x.role === 'admin' ? 'Admin' : 'Member') + '</span></td><td>' + access + '</td><td>' + d(x.lastLoginAt) + '</td><td>' + status(x) + '</td><td class="cx-auth-actions">' + btns + '</td></tr>';
        }).join('') || '<tr><td colspan="7" class="cx-muted">' + (q ? 'No accounts match your search.' : 'No accounts yet.') + '</td></tr>';
        $('[data-account-pager]', root).hidden = false;
        $('[data-account-range]', root).textContent = filtered.length ? (start + 1) + '–' + Math.min(start + ACCOUNT_PAGE_SIZE, filtered.length) + ' of ' + filtered.length : '0 of 0';
        $('[data-account-page]', root).textContent = 'Page ' + accountPage + ' of ' + pages;
        $('[data-account-prev]', root).disabled = accountPage <= 1;
        $('[data-account-next]', root).disabled = accountPage >= pages;
        $('[data-account-clear]', root).hidden = !accountQuery;
        bindAccountActions();
      }
      $('[data-account-search]', root).onsubmit = function (e) { e.preventDefault(); accountQuery = $('#ad-account-q', root).value.trim(); accountPage = 1; renderAccounts(); };
      $('[data-account-clear]', root).onclick = function () { $('#ad-account-q', root).value = ''; accountQuery = ''; accountPage = 1; renderAccounts(); $('#ad-account-q', root).focus(); };
      $('[data-account-prev]', root).onclick = function () { if (accountPage > 1) { accountPage--; renderAccounts(); } };
      $('[data-account-next]', root).onclick = function () { var pages = Math.max(1, Math.ceil(filteredAccounts().length / ACCOUNT_PAGE_SIZE)); if (accountPage < pages) { accountPage++; renderAccounts(); } };
      function load() {
        fetch('/api/admin/users', { credentials: 'same-origin', cache: 'no-store' }).then(function (r) {
          if (r.status === 401 || r.status === 403) { auth.user = null; changed(); location.hash = '#admin/login'; throw new Error('signed out'); }
          return r.json();
        }).then(function (j) {
          var pend = j.users.filter(function (x) { return x.status === 'pending'; }), rest = j.users.filter(function (x) { return x.status !== 'pending'; });
          $('[data-ptotal]', root).textContent = pend.length + ' waiting';
          $('[data-pending]', root).innerHTML = pend.map(function (x) {
            return '<tr><td>' + esc(x.name || '') + '</td><td>' + esc(x.email) + '</td><td>' + d(x.createdAt) + '</td>' +
              '<td><label class="cx-auth-paid"><input type="checkbox" data-paid="' + esc(x.id) + '"> Payment confirmed</label></td>' +
              '<td><select class="cx-input cx-auth-period" data-csel="native" data-approve-months="' + esc(x.id) + '" aria-label="Access period for ' + esc(x.email) + '">' + monthOptions() + '</select></td>' +
              '<td class="cx-auth-actions"><button type="button" class="btn xs pri" data-approve="' + esc(x.id) + '" data-email="' + esc(x.email) + '" disabled>Approve</button><button type="button" class="btn xs danger" data-reject="' + esc(x.id) + '" data-email="' + esc(x.email) + '">Reject</button></td></tr>';
          }).join('') || '<tr><td colspan="6" class="cx-muted">No requests waiting.</td></tr>';
          accountUsers = rest; renderAccounts();
          $$('[data-paid]', root).forEach(function (c) { c.onchange = function () { $('[data-approve="' + c.getAttribute('data-paid') + '"]', root).disabled = !c.checked; }; });
          $$('[data-approve]', root).forEach(function (b) {
            b.onclick = function () {
              var id = b.getAttribute('data-approve'), em = b.getAttribute('data-email');
              if (!$('[data-paid="' + id + '"]', root).checked) return CX.notify('Confirm the payment first.', 'error');
              var accessMonths = months($('[data-approve-months="' + id + '"]', root)); if (!accessMonths) return CX.notify('Choose an access period from 1 to 12 months.', 'error');
              CX.confirm('Approve ' + em + '?', 'This gives the member ' + monthLabel(accessMonths) + ' of access and creates a temporary password for you to send them.', 'Approve and create password').then(function (yes) { if (yes) act(id, 'approve', { paymentConfirmed: true, durationMonths: accessMonths }, em); });
            };
          });
          $$('[data-reject]', root).forEach(function (b) { b.onclick = function () { var em = b.getAttribute('data-email'); CX.confirm('Reject ' + em + '?', 'They will not get access. You can still approve them later from the accounts list.', 'Reject request', true).then(function (yes) { if (yes) act(b.getAttribute('data-reject'), 'reject', {}, em); }); }; });
        }).catch(function (e) { if (e.message !== 'signed out') $('[data-rows]', root).innerHTML = '<tr><td colspan="7" class="cx-muted">Could not load accounts. ' + esc(e.message) + '</td></tr>'; });
      }
      load();
    });
  };

  /* ---------------- top bar: Sign in / account menu ---------------- */
  function mountTopbar() {
    var top = $('.top'); if (!top || $('#cx-acct', top)) return;
    var b = el('a', { class: 'btn sm cx-acct', id: 'cx-acct', href: '#login' });
    var theme = $('#cx-theme', top);
    if (theme) theme.before(b); else top.appendChild(b);
    function draw() {
      var u = auth.user;
      if (!u) { b.setAttribute('href', '#login'); b.removeAttribute('aria-haspopup'); b.innerHTML = SVG_LOCK + '<span>Sign in</span>'; b.onclick = null; return; }
      b.setAttribute('href', '#account'); b.setAttribute('aria-haspopup', 'menu');
      b.innerHTML = avatar(u) + '<span class="cx-acct-name">' + esc(u.name || u.email.split('@')[0]) + '</span>';
      b.setAttribute('aria-label', 'Account menu for ' + u.email);
      b.onclick = function (e) {
        e.preventDefault();
        var items = [{ label: 'Your account', icon: 'user', fn: function () { location.hash = '#account'; } }];
        if (u.role === 'admin') items.push({ label: 'Admin console', icon: 'gear', fn: function () { location.hash = '#admin'; } });
        items.push({ label: 'Sign out', icon: 'close', fn: auth.signOut });
        CX.menu(b, items);
      };
    }
    auth.onChange(draw); draw();
  }
  /* ---------------- sidebar: who is signed in + Sign out ---------------- */
  function mountSidebar() {
    var sb = $('#sb'); if (!sb || $('.cx-sbacct', sb)) return;
    var box = el('div', { class: 'cx-sbacct cxp', 'aria-label': 'Account' });
    var foot = $('.sb-foot', sb);
    if (foot) sb.insertBefore(box, foot); else sb.appendChild(box);
    function draw() {
      var u = auth.user;
      if (!u) {
        box.innerHTML = '<a class="cx-sbacct-in" href="#login">' + SVG_LOCK + '<span>Sign in</span></a>';
        return;
      }
      box.innerHTML = '<a class="cx-sbacct-who" href="#account" title="Your account">' + avatar(u) + '<span class="cx-sbacct-t"><b>' + esc(u.name || u.email.split('@')[0]) + '</b><small>' + esc(u.email) + '</small></span></a>' +
        (u.role === 'admin' ? '<a class="cx-sbacct-btn" href="#admin">' + SVG_SHIELD + '<span>Admin console</span></a>' : '') +
        '<button type="button" class="cx-sbacct-btn cx-sbacct-out" data-signout><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3.5H5a1.5 1.5 0 0 0-1.5 1.5v10A1.5 1.5 0 0 0 5 16.5h3"/><path d="M12.5 6.5L16 10l-3.5 3.5M16 10H8"/></svg><span>Sign out</span></button>';
      $('[data-signout]', box).onclick = auth.signOut;
    }
    auth.onChange(draw); draw();
  }
  var baseInit = CX.init;
  var watchPending = false;
  function isSignOutPending() { return auth.signOutPending || storedPending(); }
  auth.guardPendingSignOut = function () {
    if (!isSignOutPending()) return false;
    showSignOutRetry('Finishing an interrupted sign-out…');
    revokePending();
    return true;
  };
  function watch() {
    if (watchPending) return;
    if (isSignOutPending()) { showSignOutRetry('Sign-out was interrupted. Your session may still be active.'); return; }
    watchPending = true;
    auth.refresh().then(function (u) {
      watchPending = false;
      if (!u && !auth.offline) leave();
    }, function () { watchPending = false; });
  }
  CX.init = function (capi) {
    if (auth.guardPendingSignOut()) return;
    baseInit(capi); mountTopbar(); mountSidebar(); watch();
    setInterval(watch, 60000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) watch(); });
    window.addEventListener('pageshow', function (e) { if (e.persisted) watch(); });
  };
})();
