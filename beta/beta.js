/* Codely controlled-beta notice. Loaded only when the server confirms CODELY_BETA=1. */
(function () {
  'use strict';
  var KEY = 'codely-beta-notice-ack';
  function esc(value) { return String(value).replace(/[&<>"']/g, function (character) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]; }); }
  function element(tag, attrs) { var node = document.createElement(tag), key; for (key in attrs) if (Object.prototype.hasOwnProperty.call(attrs, key)) node.setAttribute(key, attrs[key]); return node; }
  function date(value) { try { return new Date(value).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }); } catch (_) { return value; } }
  function feedback(cfg, cls, text) {
    if (!cfg.feedbackUrl) return '';
    return '<a class="' + cls + '" href="' + esc(cfg.feedbackUrl) + '" target="_blank" rel="noopener noreferrer">' + text + '<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)"> (opens in a new tab)</span></a>';
  }
  function notice(cfg) {
    var dialog = element('dialog', { 'class': 'cb-dialog', 'aria-labelledby': 'cb-title' });
    dialog.innerHTML = '<div class="cb-dialog-in"><span class="cb-tag">Controlled Beta</span>' +
      '<h2 id="cb-title">Welcome to the Codely controlled beta</h2>' +
      '<p>Thank you for helping test Codely before release.</p><ul>' +
      '<li>Use only the tester address and invitation code sent to you.</li>' +
      '<li>Your invitation code expires; after the first sign-in you must choose your own password.</li>' +
      '<li>Do not enter confidential or client information.</li>' +
      '<li>No payment is required and nothing can be purchased here.</li>' +
      '<li>AI features run in demo mode without a paid provider.</li>' +
      '<li>Your beta access ends at the date shown below unless an administrator authorizes an extension.</li></ul>' +
      '<div class="cb-dates">Beta open: <b>' + esc(date(cfg.start)) + '</b><br>Invitations expire: <b>' + esc(date(cfg.inviteEnd)) + '</b><br>Standard access ends: <b>' + esc(date(cfg.end)) + '</b></div>' +
      (cfg.feedbackUrl ? '<p>Use <b>Give feedback</b> to report a problem or suggestion.</p>' : '<p class="cb-missing">The feedback form is not configured. Use the private method described in your invitation.</p>') +
      '<div class="cb-actions">' + feedback(cfg, '', 'Give feedback') + '<button type="button" class="cb-primary" data-cb-ok>I understand</button></div></div>';
    document.body.appendChild(dialog);
    dialog.querySelector('[data-cb-ok]').addEventListener('click', function () { try { localStorage.setItem(KEY, cfg.start); } catch (_) {} dialog.close(); });
    dialog.addEventListener('close', function () { try { localStorage.setItem(KEY, cfg.start); } catch (_) {} });
    return dialog;
  }
  function pill(cfg, dialog) {
    var node = element('div', { 'class': 'cb-pill', role: 'region', 'aria-label': 'Controlled beta' });
    node.innerHTML = '<b>CONTROLLED BETA</b><button type="button" data-cb-about>About this beta</button>' + feedback(cfg, 'cb-go', 'Give feedback');
    node.querySelector('[data-cb-about]').addEventListener('click', function () { if (dialog.showModal) dialog.showModal(); else dialog.setAttribute('open', ''); });
    document.body.appendChild(node);
  }
  function signInHint() {
    var root = document.getElementById('auth');
    if (!root) return;
    function add() {
      var form = root.querySelector('form'), card = root.querySelector('.cx-auth-card');
      if (!card || card.querySelector('.cb-signin-hint') || !form || location.hash.indexOf('set-password') !== -1) return;
      var hint = element('p', { 'class': 'cb-signin-hint' });
      hint.textContent = location.hash.indexOf('admin/login') !== -1 ? 'Authorized beta administrators use the separate administrator sign-in.' : 'Private beta: sign in with the tester email and invitation code sent to you. You will then choose your own password.';
      card.appendChild(hint);
    }
    new MutationObserver(add).observe(root, { childList: true, subtree: true });
    add();
  }
  function closePublicRegistration() { if (/^#\/?signup/.test(location.hash)) location.replace('#home'); }
  function start(cfg) {
    document.body.classList.add('cb-beta');
    closePublicRegistration();
    window.addEventListener('hashchange', closePublicRegistration);
    var dialog = notice(cfg), seen = '';
    pill(cfg, dialog); signInHint();
    try { seen = localStorage.getItem(KEY) || ''; } catch (_) {}
    if (seen !== cfg.start && dialog.showModal) dialog.showModal();
  }
  function load() {
    var request = new XMLHttpRequest();
    request.open('GET', '/beta/config.json');
    request.onload = function () { if (request.status === 200) { try { var config = JSON.parse(request.responseText); if (config && config.beta) start(config); } catch (_) {} } };
    request.send();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load); else load();
})();
