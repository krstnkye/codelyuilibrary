/* Codely private beta notice and feedback entry. Loaded only when the server runs with CODELY_BETA=1.
   Shows the Private Beta notice once per browser (and on demand), plus a small pill with
   "About this beta" and "Give feedback". Feedback goes to the external form set in
   CODELY_BETA_FEEDBACK_URL; nothing is submitted from this page. */
(function () {
  'use strict';
  var KEY = 'codely-beta-notice-ack';
  function el(tag, attrs, html) { var e = document.createElement(tag); for (var k in attrs) if (attrs.hasOwnProperty(k)) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(iso) { try { return new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }); } catch (e) { return iso; } }

  function feedbackLink(cfg, cls, text) {
    if (!cfg.feedbackUrl) return '';
    return '<a class="' + cls + '" href="' + esc(cfg.feedbackUrl) + '" target="_blank" rel="noopener noreferrer">' + text + '<span class="cb-sr" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)"> (opens in a new tab)</span></a>';
  }

  function notice(cfg) {
    var d = el('dialog', { 'class': 'cb-dialog', 'aria-labelledby': 'cb-title' });
    d.innerHTML = '<div class="cb-dialog-in">' +
      '<span class="cb-tag">Private Beta</span>' +
      '<h2 id="cb-title">Welcome to the Codely private beta</h2>' +
      '<p>Thank you for helping test Codely before its official launch. Please keep these points in mind:</p>' +
      '<ul>' +
      '<li>Codely is under active development.</li>' +
      '<li>Some features may be incomplete, and some are marked "Coming soon".</li>' +
      '<li>Do not enter confidential or client information.</li>' +
      '<li>Test data may be reset at any time, including saved projects.</li>' +
      '<li>No payment is required. Nothing can be purchased here.</li>' +
      '<li>AI features run in demo mode, without a live AI model.</li>' +
      '<li>Access expires at the date shown below.</li>' +
      '</ul>' +
      '<div class="cb-dates">Beta open: <b>' + esc(fmt(cfg.start)) + '</b><br>' + (cfg.personalEnd ? 'Your access ends: ' : 'General access ends: ') + '<b>' + esc(fmt(cfg.end)) + '</b></div>' +
      (cfg.feedbackUrl ? '<p>Use <b>Give feedback</b> to open the external form. Submit it there and check for confirmation before closing the tab.</p>' : '<p class="cb-missing">The feedback form has not been connected yet. Please send feedback the way your invitation describes.</p>') +
      '<div class="cb-actions">' + feedbackLink(cfg, '', 'Give feedback') + '<button type="button" class="cb-primary" data-cb-ok>I understand</button></div>' +
      '</div>';
    document.body.appendChild(d);
    d.querySelector('[data-cb-ok]').addEventListener('click', function () {
      try { localStorage.setItem(KEY, cfg.start); } catch (e) {}
      d.close();
    });
    d.addEventListener('close', function () { try { localStorage.setItem(KEY, cfg.start); } catch (e) {} });
    return d;
  }

  function pill(cfg, dialog) {
    var p = el('div', { 'class': 'cb-pill', role: 'region', 'aria-label': 'Private beta' });
    p.innerHTML = '<b>PRIVATE BETA</b><button type="button" data-cb-about>About this beta</button>' + feedbackLink(cfg, 'cb-go', 'Give feedback');
    p.querySelector('[data-cb-about]').addEventListener('click', function () { if (dialog.showModal) dialog.showModal(); else dialog.setAttribute('open', ''); });
    document.body.appendChild(p);
  }

  function signInHint() {
    var root = document.getElementById('auth');
    if (!root) return;
    function add() {
      var form = root.querySelector('form'), card = root.querySelector('.cx-auth-card');
      if (!card || card.querySelector('.cb-signin-hint') || !form || location.hash.indexOf('set-password') !== -1) return;
      var hint = el('p', { 'class': 'cb-signin-hint' }, 'Private beta: sign in with the tester email (for example <b>tester01@beta.codely</b>) and the invite code from your invitation.');
      card.appendChild(hint);
    }
    new MutationObserver(add).observe(root, { childList: true });
    add();
  }

  /* Admin is disabled in the beta (the server answers 404); keep testers off the admin screens. */
  function noAdmin() { if (/^#\/?admin/.test(location.hash) || /^#signup/.test(location.hash)) location.replace('#home'); }

  function start(cfg) {
    document.body.classList.add('cb-beta');
    noAdmin(); window.addEventListener('hashchange', noAdmin);
    var dialog = notice(cfg);
    pill(cfg, dialog);
    signInHint();
    var seen = ''; try { seen = localStorage.getItem(KEY) || ''; } catch (e) {}
    if (seen !== cfg.start && dialog.showModal) dialog.showModal();
  }

  function load() {
    var x = new XMLHttpRequest();
    x.open('GET', '/beta/config.json');
    x.onload = function () { if (x.status === 200) { try {
      var c = JSON.parse(x.responseText);
      if (!c || !c.beta) return;
      var s = new XMLHttpRequest();
      var shown = false;
      function show() { if (!shown) { shown = true; start(c); } }
      s.open('GET', '/api/auth/session');
      s.timeout = 5000;
      s.onload = function () { try {
        if (s.status === 200) {
          var session = JSON.parse(s.responseText);
          if (session.user && session.user.accessExpiresAt) { c.end = session.user.accessExpiresAt; c.personalEnd = true; }
        }
      } catch (e) {} show(); };
      s.onerror = show;
      s.ontimeout = show;
      s.send();
    } catch (e) {} } };
    x.send();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load); else load();
})();
