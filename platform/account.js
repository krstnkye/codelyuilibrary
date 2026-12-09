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
  var auth = CX.auth = { user: null, csrf: '', loaded: false, offline: false, signup: true, listeners: [] };
  auth.onChange = function (fn) { auth.listeners.push(fn); };
  function changed() { auth.listeners.forEach(function (fn) { try { fn(auth.user); } catch (e) { console.error(e); } }); }
  auth.refresh = function () {
    return fetch('/api/auth/session', { credentials: 'same-origin', cache: 'no-store', headers: { Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error('status ' + r.status); return r.json(); })
      .then(function (j) { auth.user = j.user; auth.csrf = j.csrfToken; auth.signup = j.signup !== false; auth.loaded = true; auth.offline = false; changed(); return auth.user; })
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
        if (!r.ok) { var e = new Error(j.error || 'Something went wrong (' + r.status + ').'); e.status = r.status; e.field = j.field; throw e; }
        return j;
      });
    }, function () { var e = new Error('Cannot reach the Codely server. Start it with npm start, then reload.'); e.status = 0; throw e; });
  };
  auth.signOut = function () {
    return auth.post('/api/auth/logout', {}).then(function () { auth.user = null; changed(); CX.notify('You are signed out.'); location.hash = '#login'; }, function (e) { CX.notify(e.message, 'error'); });
  };

  /* Only allow in-app routes as the place to return to after signing in. */
  function safeNext(n) { n = String(n || ''); return /^[a-z0-9][a-z0-9\/_-]{0,80}$/i.test(n) && !/^(login|signup|admin\/login)$/.test(n) ? n : ''; }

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
    $$('input', form).forEach(function (i) { i.readOnly = on; });
  }
  function shell(root, opts) {
    root.innerHTML = '<div class="cx-auth' + (opts.admin ? ' is-admin' : '') + '"><div class="cx-auth-glow" aria-hidden="true"></div>' +
      '<div class="cx-auth-card">' +
      '<div class="cx-auth-brand">' + (opts.admin ? '<span class="cx-auth-badge vio">' + SVG_SHIELD + 'Admin console</span>' : '<span class="cx-auth-badge">' + SVG_LOCK + 'Members</span>') + '</div>' +
      '<div class="cx-auth-m" data-m></div>' +
      '<h1>' + esc(opts.title) + '</h1><p class="cx-muted cx-auth-sub">' + esc(opts.sub) + '</p>' +
      '<p class="cx-auth-banner" data-offline hidden></p>' +
      opts.body +
      '</div>' + (opts.foot ? '<p class="cx-auth-foot">' + opts.foot + '</p>' : '') + '</div>';
    if (opts.mascot) { try { $('[data-m]', root).appendChild(CX.mascot(opts.mascot, 64)); } catch (e) {} }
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
        admin: admin, mascot: admin ? '' : 'welcome',
        title: admin ? 'Admin sign in' : 'Welcome back',
        sub: admin ? 'Restricted area. Every sign-in is logged.' : 'Sign in to explore, customize and export every component.',
        body: '<form class="cx-auth-form" novalidate>' +
          '<p class="cx-auth-banner err" data-banner role="alert" hidden></p>' +
          field('au-email', 'Email', 'email', { autocomplete: admin ? 'username' : 'email', required: 'required', maxlength: '254', inputmode: 'email', spellcheck: 'false', autocapitalize: 'off' }) +
          field('au-pass', 'Password', 'password', { autocomplete: 'current-password', required: 'required', maxlength: '512' }) +
          '<button type="submit" class="btn ' + (admin ? 'vio' : 'pri') + ' cx-auth-submit">' + (admin ? SVG_SHIELD : SVG_LOCK) + 'Sign in</button>' +
          '</form>',
        foot: admin ? '<a href="#login">Back to member sign in</a>' :
          '<span data-signup>New to Codely? <a href="#signup' + (next ? '?next=' + encodeURIComponent(next) : '') + '">Create an account</a></span><span class="cx-auth-dot" aria-hidden="true">·</span><a href="#admin/login" class="cx-auth-quiet">Admin</a>'
      });
      auth.ready().then(function () {
        if (!admin && !auth.signup) { var s = $('[data-signup]', root); if (s) s.textContent = 'Accounts are created by an admin.'; }
        if (auth.user && (!admin || auth.user.role === 'admin')) location.hash = '#' + (admin ? 'admin' : (next || 'account'));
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
          auth.user = j.user; changed();
          CX.notify(admin ? 'Signed in to the admin console.' : 'Welcome back' + (j.user.name ? ', ' + j.user.name : '') + '.');
          location.hash = '#' + (admin ? 'admin' : (next || 'components'));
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
  V.signup = function (root, r) {
    CX.setMeta('Create account', 'Create a Codely account to use the full library.');
    var next = safeNext(r.q.next);
    shell(root, {
      mascot: 'welcome', title: 'Create your account', sub: 'One account unlocks every component, the playground and AI Studio.',
      body: '<form class="cx-auth-form" novalidate>' +
        '<p class="cx-auth-banner err" data-banner role="alert" hidden></p>' +
        field('au-name', 'Name (optional)', 'text', { autocomplete: 'name', maxlength: '80' }) +
        field('au-email', 'Email', 'email', { autocomplete: 'email', required: 'required', maxlength: '254', inputmode: 'email', spellcheck: 'false', autocapitalize: 'off' }) +
        field('au-pass', 'Password', 'password', { autocomplete: 'new-password', required: 'required', minlength: '12', maxlength: '128' }, 'At least 12 characters. A short sentence is easy to remember and hard to guess.') + METER +
        '<button type="submit" class="btn pri cx-auth-submit">' + icon('user') + 'Create account</button>' +
        '</form>',
      foot: 'Already have an account? <a href="#login' + (next ? '?next=' + encodeURIComponent(next) : '') + '">Sign in</a>'
    });
    var form = $('form', root);
    meter(form, 'au-pass');
    auth.ready().then(function () {
      if (auth.user) location.hash = '#' + (next || 'account');
      else if (!auth.offline && !auth.signup) { $('[data-banner]', form).textContent = 'Sign-up is closed. Ask an admin for an account.'; $('[data-banner]', form).hidden = false; $('button[type=submit]', form).disabled = true; }
    });
    form.onsubmit = function (e) {
      e.preventDefault(); clearErrors(form);
      var name = $('#au-name', form).value.trim(), email = $('#au-email', form).value.trim(), pw = $('#au-pass', form).value;
      if (!/^\S+@\S+\.\S+$/.test(email)) return showError(form, 'Enter a valid email address.', 'au-email');
      if (pw.length < 12) return showError(form, 'Use at least 12 characters.', 'au-pass');
      busy(form, true, 'Creating account…');
      auth.post('/api/auth/register', { name: name, email: email, password: pw }).then(function (j) {
        $('#au-pass', form).value = '';
        auth.user = j.user; changed();
        CX.notify('Your account is ready. Welcome to Codely.');
        location.hash = '#' + (next || 'components');
      }, function (err) {
        busy(form, false);
        showError(form, err.message, err.field === 'email' ? 'au-email' : err.field === 'password' ? 'au-pass' : '');
      });
    };
  };

  /* ================= ACCOUNT ================= */
  V.account = function (root) {
    CX.setMeta('Your account', 'Manage your Codely account.');
    root.innerHTML = '<div class="cx-page cx-narrow"><p class="cx-muted">Loading your account…</p></div>';
    auth.ready().then(function (u) {
      if (!u) { location.hash = '#login?next=account'; return; }
      var since = u.createdAt ? new Date(u.createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' }) : '';
      root.innerHTML = '<div class="cx-page cx-narrow"><div class="cx-head"><div><span class="cx-eyebrow">Account</span><h1>Your account</h1><p>Signed in as ' + esc(u.email) + '.</p></div><div class="cx-row">' + (u.role === 'admin' ? '<a class="btn sm vio" href="#admin">' + SVG_SHIELD + 'Admin console</a>' : '') + '<button type="button" class="btn sm" data-out>Sign out</button></div></div>' +
        '<div class="cx-grid" style="--min:280px">' +
        '<section class="cx-card cx-stack" aria-labelledby="ac-h1"><h2 id="ac-h1" style="font-size:18px">Profile</h2><dl class="cx-auth-dl"><dt>Name</dt><dd>' + esc(u.name || 'Not set') + '</dd><dt>Email</dt><dd>' + esc(u.email) + '</dd><dt>Role</dt><dd><span class="cx-badge ' + (u.role === 'admin' ? 'vio' : 'pri') + '">' + (u.role === 'admin' ? 'Admin' : 'Member') + '</span></dd>' + (since ? '<dt>Member since</dt><dd>' + esc(since) + '</dd>' : '') + '</dl></section>' +
        '<section class="cx-card" aria-labelledby="ac-h2"><h2 id="ac-h2" style="font-size:18px">Change password</h2><p class="cx-muted" style="margin:4px 0 12px">This signs you out on every other device.</p>' +
        '<form class="cx-auth-form" novalidate><p class="cx-auth-banner err" data-banner role="alert" hidden></p>' +
        '<input type="email" autocomplete="username" value="' + esc(u.email) + '" hidden readonly>' +
        field('ac-cur', 'Current password', 'password', { autocomplete: 'current-password', required: 'required', maxlength: '512' }) +
        field('ac-new', 'New password', 'password', { autocomplete: 'new-password', required: 'required', minlength: '12', maxlength: '128' }, 'At least 12 characters.') + METER +
        '<button type="submit" class="btn pri">Update password</button></form></section></div>' + CX.footer() + '</div>';
      wireEyes(root);
      $('[data-out]', root).onclick = auth.signOut;
      var form = $('form', root); meter(form, 'ac-new');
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
  V.admin = function (root) {
    CX.setMeta('Admin console', 'Codely admin console.');
    root.innerHTML = '<div class="cx-page"><p class="cx-muted">Checking access…</p></div>';
    auth.ready().then(function (u) {
      if (!u || u.role !== 'admin') { location.hash = '#admin/login'; return; }
      root.innerHTML = '<div class="cx-page"><div class="cx-head"><div><span class="cx-eyebrow">Admin</span><h1>Admin console</h1><p>Signed in as ' + esc(u.email) + '. Admin sessions end after 30 minutes without activity.</p></div><div class="cx-row"><button type="button" class="btn sm" data-reload>' + icon('refresh') + 'Refresh</button><button type="button" class="btn sm" data-out>Sign out</button></div></div>' +
        '<section class="cx-card" aria-labelledby="ad-h"><div class="cx-row" style="justify-content:space-between"><h2 id="ad-h" style="font-size:18px">Accounts</h2><span class="cx-muted" data-total></span></div><div class="cx-auth-tablewrap"><table class="cx-auth-table"><thead><tr><th scope="col">Email</th><th scope="col">Name</th><th scope="col">Role</th><th scope="col">Created</th><th scope="col">Last sign-in</th><th scope="col">Status</th><th scope="col"><span class="cx-sr">Actions</span></th></tr></thead><tbody data-rows><tr><td colspan="7" class="cx-muted">Loading…</td></tr></tbody></table></div>' +
        '<p class="cx-muted" style="margin-top:12px;font-size:13px">New admins are created on the server with <code>node tools/create-admin.js you@example.com</code>.</p></section>' + CX.footer() + '</div>';
      $('[data-out]', root).onclick = auth.signOut;
      $('[data-reload]', root).onclick = load;
      function d(s) { return s ? esc(String(s).slice(0, 16).replace('T', ' ')) : '<span class="cx-subtle">Never</span>'; }
      function load() {
        fetch('/api/admin/users', { credentials: 'same-origin', cache: 'no-store' }).then(function (r) {
          if (r.status === 401 || r.status === 403) { auth.user = null; changed(); location.hash = '#admin/login'; throw new Error('signed out'); }
          return r.json();
        }).then(function (j) {
          $('[data-total]', root).textContent = j.users.length + ' account' + (j.users.length === 1 ? '' : 's');
          $('[data-rows]', root).innerHTML = j.users.map(function (x) {
            return '<tr><td>' + esc(x.email) + '</td><td>' + esc(x.name || '') + '</td><td><span class="cx-badge ' + (x.role === 'admin' ? 'vio' : '') + '">' + (x.role === 'admin' ? 'Admin' : 'Member') + '</span></td><td>' + d(x.createdAt) + '</td><td>' + d(x.lastLoginAt) + '</td><td>' + (x.disabled ? '<span class="cx-badge cx-auth-off">Disabled</span>' : '<span class="cx-badge pri">Active</span>') + '</td><td>' +
              (x.id === u.id ? '<span class="cx-subtle">You</span>' : '<button type="button" class="btn xs' + (x.disabled ? '' : ' danger') + '" data-act="' + (x.disabled ? 'enable' : 'disable') + '" data-id="' + esc(x.id) + '" data-email="' + esc(x.email) + '">' + (x.disabled ? 'Enable' : 'Disable') + '</button>') + '</td></tr>';
          }).join('') || '<tr><td colspan="7" class="cx-muted">No accounts yet.</td></tr>';
          $$('[data-act]', root).forEach(function (b) {
            b.onclick = function () {
              var act = b.getAttribute('data-act'), em = b.getAttribute('data-email');
              var go = act === 'disable' ? CX.confirm('Disable ' + em + '?', 'They are signed out everywhere and cannot sign in until you enable the account again.', 'Disable account', true) : Promise.resolve(true);
              Promise.resolve(go).then(function (yes) {
                if (!yes) return;
                auth.post('/api/admin/users/' + b.getAttribute('data-id') + '/' + act, {}).then(function () { CX.notify((act === 'disable' ? 'Disabled ' : 'Enabled ') + em + '.'); load(); }, function (e) { CX.notify(e.message, 'error'); });
              });
            };
          });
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
      var initial = (u.name || u.email || '?').trim().charAt(0).toUpperCase();
      b.setAttribute('href', '#account'); b.setAttribute('aria-haspopup', 'menu');
      b.innerHTML = '<span class="cx-acct-av' + (u.role === 'admin' ? ' vio' : '') + '" aria-hidden="true">' + esc(initial) + '</span><span class="cx-acct-name">' + esc(u.name || u.email.split('@')[0]) + '</span>';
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
  var baseInit = CX.init;
  CX.init = function (capi) { baseInit(capi); mountTopbar(); auth.refresh(); };
})();
