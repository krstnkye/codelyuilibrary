/* Codely controlled private beta.
   Disabled unless CODELY_BETA=1. Activation is fail-closed, uses an isolated synthetic data
   directory, closes public registration and live providers, and time-boxes every tester.

   Invite codes are temporary credentials. A tester signs in with the invited address and code,
   then the existing auth flow requires a new private password. Existing claimed testers, UUIDs,
   profiles and administrators are preserved across restarts and approved window changes. */
'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const DAY = 24 * 60 * 60 * 1000;
const GRACE = 60 * 60 * 1000;
const DEFAULT_MAX_DAYS = 30;
const HARD_MAX_DAYS = 90;
const SECRET_NAMES = /^(?:DATABASE_URL|POSTGRES_URL|PG(?:HOST|PORT|DATABASE|USER|PASSWORD|SSLMODE)|SUPABASE_[A-Z_]+|STRIPE_[A-Z_]+|GEMINI_API_KEY|ANTHROPIC_API_KEY|OPENAI_API_KEY|DEEPSEEK_API_KEY|OLLAMA_HOST|CODELY_FOUNDER_DATA_DIR)$/;
const TESTER_ID = /^tester[0-9]{2,3}$/;
const HASH = /^scrypt\$\d+\$\d+\$\d+\$[A-Za-z0-9+/=]+\$[A-Za-z0-9+/=]+$/;
const CLOSED_ROUTES = /^(?:\/api\/auth\/register|\/api\/admin\/users\/create|\/api\/admin\/users\/[0-9a-f-]{36}\/(?:approve|reject|renew)|\/(?:api\/)?client-preview(?:\/|$))/;
const INTERNAL_FILES = /^\/(?:[^/]+\.md|(?:docs|tools|qa|factory|scripts|schemas|examples|work)(?:\/.*)?|render\.yaml|vercel\.json|\.github(?:\/.*)?)$/i;
const PUBLIC = /^\/(?:beta\/beta\.(?:js|css)|healthz)$/;
const INJECT = '<link rel="stylesheet" href="/beta/beta.css"><script src="/beta/beta.js" defer></script>';

function fail(message) {
  const error = new Error('Beta configuration refused: ' + message);
  error.code = 'beta_config';
  throw error;
}

function on(env) {
  return String((env || {}).CODELY_BETA || '') === '1';
}

function maxDays(env) {
  const raw = env.CODELY_BETA_MAX_DAYS;
  const value = raw == null || raw === '' ? DEFAULT_MAX_DAYS : Number(raw);
  if (!Number.isInteger(value) || value < 1 || value > HARD_MAX_DAYS) {
    fail('CODELY_BETA_MAX_DAYS must be a whole number from 1 to ' + HARD_MAX_DAYS + '.');
  }
  return value;
}

function entries(value) {
  return String(value || '').split(';').map(function (item) { return item.trim(); }).filter(Boolean);
}

function configure(env, options) {
  env = env || {};
  if (!on(env)) return null;
  options = options || {};
  const start = Date.parse(env.CODELY_BETA_START || '');
  const end = Date.parse(env.CODELY_BETA_END || '');
  const inviteEnd = Date.parse(env.CODELY_BETA_INVITE_END || '');
  const allowedDays = maxDays(env);
  const maxLength = allowedDays * DAY + GRACE;
  if (!Number.isFinite(start) || !Number.isFinite(end) || !Number.isFinite(inviteEnd)) {
    fail('set CODELY_BETA_START, CODELY_BETA_END and CODELY_BETA_INVITE_END as ISO UTC dates.');
  }
  if (end <= start) fail('CODELY_BETA_END must be after CODELY_BETA_START.');
  if (end - start > maxLength) fail('the beta may last at most ' + allowedDays + ' days.');
  if (inviteEnd <= start || inviteEnd > end) fail('CODELY_BETA_INVITE_END must be after the start and no later than the global beta end.');

  Object.keys(env).forEach(function (name) {
    if (env[name] && SECRET_NAMES.test(name)) {
      fail(name + ' is set. Beta mode refuses provider keys, database credentials, payment keys and founder paths.');
    }
  });
  if (env.CODELY_AI_PROVIDER && !/^(none|off)$/i.test(env.CODELY_AI_PROVIDER)) fail('CODELY_AI_PROVIDER must be empty or none.');
  if (env.CODELY_DATA_ENVIRONMENT && !/^synthetic$/i.test(env.CODELY_DATA_ENVIRONMENT)) fail('CODELY_DATA_ENVIRONMENT must be empty or synthetic.');
  if (env.CODELY_ALLOW_SIGNUP === '1') fail('CODELY_ALLOW_SIGNUP must not be 1; public registration is closed.');

  const dataDir = path.resolve(env.CODELY_DATA_DIR || path.join(os.tmpdir(), 'codely-beta'));
  if (!/^codely-beta(?:-|$)/i.test(path.basename(dataDir))) fail('CODELY_DATA_DIR must be an isolated folder whose name starts with codely-beta.');
  if (options.appRoot) {
    const appRoot = path.resolve(options.appRoot);
    if (dataDir === appRoot || dataDir.startsWith(appRoot + path.sep)) fail('CODELY_DATA_DIR must be outside the application folder.');
  }

  const testers = [];
  entries(env.CODELY_BETA_INVITES).forEach(function (entry) {
    const split = entry.indexOf('=');
    const id = entry.slice(0, split).trim().toLowerCase();
    const hash = entry.slice(split + 1).trim();
    if (split < 1 || !TESTER_ID.test(id) || !HASH.test(hash)) {
      fail('CODELY_BETA_INVITES has an invalid entry. Generate invitations with `npm run beta:invite`.');
    }
    if (testers.some(function (tester) { return tester.id === id; })) fail('CODELY_BETA_INVITES lists ' + id + ' twice.');
    testers.push({ id: id, email: id + '@beta.codely', hash: hash });
  });
  if (!testers.length) fail('CODELY_BETA_INVITES is empty.');
  if (testers.length > 200) fail('at most 200 beta invitations are supported.');

  const extensions = {};
  entries(env.CODELY_BETA_EXTENSIONS).forEach(function (entry) {
    const split = entry.indexOf('=');
    const id = entry.slice(0, split).trim().toLowerCase();
    const value = entry.slice(split + 1).trim();
    const at = Date.parse(value);
    if (split < 1 || !TESTER_ID.test(id) || !testers.some(function (tester) { return tester.id === id; }) || !Number.isFinite(at)) {
      fail('CODELY_BETA_EXTENSIONS has an invalid tester or ISO date.');
    }
    if (at <= start || at - start > maxLength) fail('an individual beta extension must remain inside the configured maximum window.');
    if (extensions[id]) fail('CODELY_BETA_EXTENSIONS lists ' + id + ' twice.');
    extensions[id] = at;
  });

  let feedbackUrl = String(env.CODELY_BETA_FEEDBACK_URL || '').trim();
  if (feedbackUrl) {
    let parsed;
    try { parsed = new URL(feedbackUrl); } catch (_) { fail('CODELY_BETA_FEEDBACK_URL is not a valid URL.'); }
    if (parsed.protocol !== 'https:') fail('CODELY_BETA_FEEDBACK_URL must use HTTPS.');
    feedbackUrl = parsed.toString();
  }

  testers.forEach(function (tester) { tester.accessEnd = extensions[tester.id] || end; });
  const gateEnd = testers.reduce(function (latest, tester) { return Math.max(latest, tester.accessEnd); }, end);
  const safeEnv = Object.assign({}, env, {
    CODELY_AI_PROVIDER: 'none',
    CODELY_DATA_ENVIRONMENT: 'synthetic',
    CODELY_DATA_DIR: dataDir,
    CODELY_ALLOW_SIGNUP: '0'
  });
  return Object.freeze({
    start: start,
    end: end,
    inviteEnd: inviteEnd,
    gateEnd: gateEnd,
    maxDays: allowedDays,
    dataDir: dataDir,
    testers: testers,
    feedbackUrl: feedbackUrl,
    env: safeEnv,
    publicConfig: Object.freeze({
      beta: true,
      start: new Date(start).toISOString(),
      end: new Date(end).toISOString(),
      inviteEnd: new Date(inviteEnd).toISOString(),
      gateEnd: new Date(gateEnd).toISOString(),
      durationDays: Math.ceil((end - start) / DAY),
      maxDays: allowedDays,
      feedbackUrl: feedbackUrl || null
    })
  });
}

function readAccounts(file) {
  try {
    const value = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!value || !Array.isArray(value.users)) fail('the beta account store is malformed. Restore its verified backup before startup.');
    return value;
  } catch (error) {
    if (error.code === 'ENOENT') return { version: 1, users: [] };
    throw error;
  }
}

function writeAccounts(file, value) {
  const temporary = file + '.' + process.pid + '.' + Date.now() + '.tmp';
  fs.writeFileSync(temporary, JSON.stringify(value, null, 2), { mode: 0o600 });
  fs.renameSync(temporary, file);
}

function seed(config, now) {
  const at = now == null ? Date.now() : now;
  const createdAt = new Date(at).toISOString();
  const dir = config.dataDir;
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  const markerFile = path.join(dir, '.codely-environment.json');
  let marker;
  try { marker = JSON.parse(fs.readFileSync(markerFile, 'utf8')); } catch (_) { fail('the isolated beta data marker is missing or unreadable. Run `npm run beta:init -- <folder>` before creating the beta administrator.'); }
  if (!marker || marker.version !== 1 || marker.environment !== 'synthetic' || marker.purpose !== 'codely-private-beta') {
    fail('the isolated beta data marker is invalid. Founder, recovery and generic development stores are refused.');
  }
  const accountFile = path.join(dir, 'accounts.json');
  const document = readAccounts(accountFile);
  const admins = document.users.filter(function (user) { return user && user.role === 'admin'; });
  if (!admins.length) {
    fail('the isolated beta store has no administrator. Create one with CODELY_DATA_DIR set to the beta folder and `node tools/create-admin.js`.');
  }
  document.users.forEach(function (user) {
    if (!user || (user.role !== 'admin' && user.betaInvite !== true)) {
      fail('the isolated beta store contains a non-beta member. Use a new codely-beta data folder; records are never converted automatically.');
    }
  });

  const configured = new Set(config.testers.map(function (tester) { return tester.id; }));
  document.users.forEach(function (user) {
    if (user.betaInvite === true && !configured.has(user.betaInviteId)) {
      if (!user.disabled) user.sessionVersion = (user.sessionVersion || 1) + 1;
      user.disabled = true;
      user.betaInviteRevokedAt = user.betaInviteRevokedAt || createdAt;
    }
  });

  config.testers.forEach(function (tester) {
    let user = document.users.find(function (candidate) { return candidate && candidate.betaInvite === true && candidate.betaInviteId === tester.id; });
    if (!user) {
      user = {
        id: crypto.randomUUID(),
        email: tester.email,
        name: '',
        role: 'user',
        status: 'active',
        hash: tester.hash,
        paymentConfirmed: false,
        betaInvite: true,
        betaInviteId: tester.id,
        mustChangePassword: true,
        tempExpiresAt: new Date(config.inviteEnd).toISOString(),
        sessionVersion: 1,
        createdAt: createdAt,
        lastLoginAt: null,
        disabled: false
      };
      document.users.push(user);
    } else {
      if (user.email !== tester.email || user.role !== 'user') fail('the stored identity for ' + tester.id + ' conflicts with its invitation.');
      if (user.mustChangePassword) {
        user.hash = tester.hash;
        user.tempExpiresAt = new Date(config.inviteEnd).toISOString();
      }
      delete user.betaInviteRevokedAt;
    }
    user.accessExpiresAt = new Date(tester.accessEnd).toISOString();
  });

  writeAccounts(accountFile, document);
  return {
    administrators: admins.length,
    configuredTesters: config.testers.length,
    revokedTesters: document.users.filter(function (user) { return user && user.betaInvite === true && user.disabled; }).length
  };
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
  });
}

function statusPage(title, message, feedbackUrl) {
  return '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>' + esc(title) + '</title>' +
    '<link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="stylesheet" href="/beta/beta.css"></head><body class="cb-ended"><main class="cb-ended-card">' +
    '<img src="/favicon.svg" alt="" width="48" height="48"><h1>' + esc(title) + '</h1><p>' + esc(message) + '</p>' +
    (feedbackUrl ? '<p><a href="' + esc(feedbackUrl) + '" target="_blank" rel="noopener noreferrer">Send feedback</a></p>' : '') +
    '</main></body></html>';
}

function injectHtml(html) {
  return String(html).replace('</head>', INJECT + '</head>');
}

function guard(config, req, res, helpers, now) {
  let url = req.url.split('?')[0];
  const at = now == null ? Date.now() : now;
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  if (helpers.secure(req)) res.setHeader('Strict-Transport-Security', 'max-age=604800');
  if (url === '/healthz') { helpers.json(res, 200, { ok: true, beta: true, active: at >= config.start && at < config.gateEnd }); return true; }
  if (url === '/robots.txt') { helpers.send(res, 200, 'User-agent: *\nDisallow: /\n', { 'Content-Type': 'text/plain; charset=utf-8' }); return true; }
  if (url === '/beta/config.json') { helpers.json(res, 200, config.publicConfig); return true; }
  const asset = /^\/(?:beta\/beta\.(?:css|js)|favicon\.(?:svg|ico))$/.test(url);
  if (at >= config.gateEnd && !asset) {
    if (url.startsWith('/api/')) helpers.json(res, 410, { error: 'The Codely private beta has ended.' });
    else helpers.send(res, 410, statusPage('The Codely private beta has ended', 'Thank you for testing Codely. Your beta records remain in the isolated data environment for authorized review.', config.feedbackUrl), { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    return true;
  }
  if (at < config.start && !asset) {
    if (url.startsWith('/api/')) helpers.json(res, 403, { error: 'The Codely private beta has not opened yet.' });
    else helpers.send(res, 403, statusPage('The Codely private beta opens soon', 'Your invitation becomes active on ' + new Date(config.start).toUTCString() + '.', ''), { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    return true;
  }
  try { url = decodeURIComponent(url).replace(/\\/g, '/').replace(/\/{2,}/g, '/'); } catch (_) {}
  if (CLOSED_ROUTES.test(url) || INTERNAL_FILES.test(url)) {
    if (url.startsWith('/api/')) helpers.json(res, 404, { error: 'Not available in the private beta.' });
    else helpers.send(res, 404, 'Not found', { 'Content-Type': 'text/plain; charset=utf-8' });
    return true;
  }
  return false;
}

module.exports = {
  on: on,
  configure: configure,
  seed: seed,
  guard: guard,
  injectHtml: injectHtml,
  PUBLIC: PUBLIC,
  CLOSED_ROUTES: CLOSED_ROUTES,
  INTERNAL_FILES: INTERNAL_FILES,
  DEFAULT_MAX_DAYS: DEFAULT_MAX_DAYS,
  HARD_MAX_DAYS: HARD_MAX_DAYS
};
