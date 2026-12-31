/* Codely time-boxed private beta (CODELY_BETA=1).
   Off unless CODELY_BETA=1. When on, the server is locked into a safe, isolated configuration and
   refuses to start if anything would connect it to real founder data, payments or paid AI.

   Required environment (see docs/beta/BETA_DEPLOYMENT.md):
     CODELY_BETA=1
     CODELY_BETA_START=2026-12-15T00:00:00Z    beta opens (ISO 8601, UTC)
     CODELY_BETA_END=2027-01-14T00:00:00Z      global beta access end
     CODELY_BETA_MAX_DAYS=30                    authorized maximum window (1-30, default 30)
     CODELY_BETA_EXTENSIONS=tester01=2027-01-14T00:00:00Z   optional individual access ends
     CODELY_BETA_INVITES=tester01=scrypt$...;tester02=scrypt$...   from tools/beta-invite.js (hashes only)
     CODELY_BETA_FEEDBACK_URL=https://...      external feedback form (optional; a notice shows if missing)
     CODELY_DATA_DIR=<isolated codely-beta directory>  hosted beta requires approved durable storage

   What beta mode enforces on the server:
   - Invitation-only: the only accounts are synthetic testers seeded from CODELY_BETA_INVITES at every boot
     (tester01@beta.codely ...). Access requests, admin sign-in and every /api/admin route answer 404.
   - Accounts expire at their configured end. The service remains available until the latest authorized end.
   - Separate beta data folder with a synthetic data-environment marker; founder mode is refused.
   - AI is forced to demo mode: provider keys are refused at startup, so no paid AI calls can happen.
   - Public client-preview links are disabled, pages are marked noindex, HTTPS gets HSTS. */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');

const DAY = 24 * 60 * 60 * 1000, DEFAULT_MAX_DAYS = 30, HARD_MAX_DAYS = 30;
const DEFAULT_MIN_FREE_BYTES = 64 * 1024 * 1024;
const SECRET_NAMES = /(^|_)(API_KEY|SECRET|SECRET_KEY|TOKEN|PASSWORD)$|^(DATABASE_URL|POSTGRES_URL|PG[A-Z]*|SUPABASE_[A-Z_]+|STRIPE_[A-Z_]+|GEMINI_API_KEY|ANTHROPIC_API_KEY|OPENAI_API_KEY|DEEPSEEK_API_KEY|OLLAMA_HOST|CODELY_FOUNDER_DATA_DIR)$/;
const ALLOWED_SECRET_LIKE = /^(CODELY_BETA_INVITES)$/;
const TESTER_ID = /^tester[0-9]{2,3}$/;
const HASH = /^scrypt\$\d+\$\d+\$\d+\$[A-Za-z0-9+/=]+\$[A-Za-z0-9+/=]+$/;
const BLOCKED_ROUTES = /^\/(api\/admin(\/|$)|api\/auth\/admin(\/|$)|api\/auth\/register$|client-preview(\/|$)|api\/client-preview(\/|$)|admin(\/|$))/;
/* Internal project files (handoff notes, QA tools, factory drafts) are not part of the product. */
const INTERNAL_FILES = /^\/(?:[^/]+\.md|(?:docs|tools|qa|factory|scripts|schemas|examples|work)(?:\/.*)?|render\.yaml|vercel\.json|\.github(?:\/.*)?)$/i;

function fail(message) { const e = new Error('Beta configuration refused: ' + message); e.code = 'beta_config'; throw e; }
function on(env) { return String(env.CODELY_BETA || '') === '1'; }
function maxDays(env) {
  const value = env.CODELY_BETA_MAX_DAYS == null || env.CODELY_BETA_MAX_DAYS === '' ? DEFAULT_MAX_DAYS : Number(env.CODELY_BETA_MAX_DAYS);
  if (!Number.isInteger(value) || value < 1 || value > HARD_MAX_DAYS) fail('CODELY_BETA_MAX_DAYS must be a whole number from 1 to 30.');
  return value;
}
function utcTime(value, name) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/.test(value)) fail(name + ' must be an ISO UTC timestamp ending in Z.');
  const time = Date.parse(value);
  if (!Number.isFinite(time) || new Date(time).toISOString().slice(0, 19) !== value.slice(0, 19)) fail(name + ' is not a real UTC date and time.');
  return time;
}

/* Parses and checks the beta configuration. Returns null when beta mode is off. Throws on any unsafe setting. */
function configure(env, options) {
  if (!on(env)) return null;
  options = options || {};
  const start = utcTime(env.CODELY_BETA_START, 'CODELY_BETA_START'), end = utcTime(env.CODELY_BETA_END, 'CODELY_BETA_END'), allowedDays = maxDays(env), maxLength = allowedDays * DAY;
  if (end <= start) fail('CODELY_BETA_END must be after CODELY_BETA_START.');
  if (end - start > maxLength) fail('the beta may last at most ' + allowedDays + ' days.');

  Object.keys(env).forEach(function (k) {
    if (env[k] && SECRET_NAMES.test(k) && !ALLOWED_SECRET_LIKE.test(k)) fail(k + ' is set. The beta must not hold API keys, database URLs, payment keys or founder paths. Remove it.');
  });
  if (env.CODELY_AI_PROVIDER && !/^(none|off)$/i.test(env.CODELY_AI_PROVIDER)) fail('CODELY_AI_PROVIDER must be empty or none in the beta (demo AI only).');
  if (env.CODELY_DATA_ENVIRONMENT && !/^synthetic$/i.test(env.CODELY_DATA_ENVIRONMENT)) fail('CODELY_DATA_ENVIRONMENT must be empty or synthetic in the beta.');
  if (env.CODELY_ALLOW_SIGNUP === '1') fail('CODELY_ALLOW_SIGNUP must not be 1 in the beta (invitation only).');
  const minFreeBytes = env.CODELY_BETA_MIN_FREE_BYTES == null || env.CODELY_BETA_MIN_FREE_BYTES === '' ? DEFAULT_MIN_FREE_BYTES : Number(env.CODELY_BETA_MIN_FREE_BYTES);
  if (!Number.isSafeInteger(minFreeBytes) || minFreeBytes < 16 * 1024 * 1024 || minFreeBytes > 1024 * 1024 * 1024)
    fail('CODELY_BETA_MIN_FREE_BYTES must be a whole number from 16777216 through 1073741824.');

  const dataDir = path.resolve(env.CODELY_DATA_DIR || path.join(require('os').tmpdir(), 'codely-beta'));
  if (!/^codely-beta/.test(path.basename(dataDir))) fail('CODELY_DATA_DIR must be a temporary folder whose name starts with "codely-beta".');
  if (options.appRoot && (dataDir === path.resolve(options.appRoot) || dataDir.startsWith(path.resolve(options.appRoot) + path.sep))) fail('CODELY_DATA_DIR must be outside the application folder.');
  if ((env.RENDER === 'true' || env.RENDER === '1') &&
      (dataDir === require('os').tmpdir() || dataDir.startsWith(require('os').tmpdir() + path.sep) || env.CODELY_BETA_DURABLE_STORE_APPROVED !== '1'))
    fail('hosted beta requires an approved durable data directory outside temporary storage.');

  const testers = [];
  String(env.CODELY_BETA_INVITES || '').split(';').map(function (s) { return s.trim(); }).filter(Boolean).forEach(function (entry) {
    const i = entry.indexOf('='), id = entry.slice(0, i).trim().toLowerCase(), hash = entry.slice(i + 1).trim();
    if (i < 1 || !TESTER_ID.test(id) || !HASH.test(hash)) fail('CODELY_BETA_INVITES has an invalid entry. Generate it with: node tools/beta-invite.js <count>');
    if (testers.some(function (t) { return t.id === id; })) fail('CODELY_BETA_INVITES lists ' + id + ' twice.');
    testers.push({ id: id, hash: hash });
  });
  if (!testers.length) fail('CODELY_BETA_INVITES is empty. Generate invites with: node tools/beta-invite.js <count>');
  if (testers.length > 200) fail('at most 200 beta invitations.');

  const extensions = {};
  String(env.CODELY_BETA_EXTENSIONS || '').split(';').map(function (s) { return s.trim(); }).filter(Boolean).forEach(function (entry) {
    const i = entry.indexOf('='), id = entry.slice(0, i).trim().toLowerCase(), value = entry.slice(i + 1).trim();
    if (i < 1 || !TESTER_ID.test(id) || !testers.some(function (t) { return t.id === id; })) fail('CODELY_BETA_EXTENSIONS has an invalid tester.');
    const at = utcTime(value, 'CODELY_BETA_EXTENSIONS end');
    if (at <= start || at - start > maxLength) fail('an individual beta extension must end within the configured maximum window.');
    if (extensions[id]) fail('CODELY_BETA_EXTENSIONS lists ' + id + ' twice.');
    extensions[id] = at;
  });

  let feedbackUrl = String(env.CODELY_BETA_FEEDBACK_URL || '').trim();
  if (feedbackUrl) {
    let u; try { u = new URL(feedbackUrl); } catch (e) { fail('CODELY_BETA_FEEDBACK_URL is not a valid URL.'); }
    if (u.protocol !== 'https:') fail('CODELY_BETA_FEEDBACK_URL must use https.');
    feedbackUrl = u.toString();
  }

  /* The environment the rest of the server sees: no keys, demo AI, synthetic data, no sign-up. */
  const safeEnv = Object.assign({}, env, {
    CODELY_AI_PROVIDER: 'none',
    CODELY_DATA_ENVIRONMENT: 'synthetic',
    CODELY_DATA_DIR: dataDir,
    CODELY_ALLOW_SIGNUP: '0'
  });
  testers.forEach(function (tester) { tester.end = extensions[tester.id] || end; });
  const gateEnd = testers.reduce(function (latest, tester) { return Math.max(latest, tester.end); }, end);
  return Object.freeze({
    start: start, end: end, gateEnd: gateEnd, maxDays: allowedDays, minFreeBytes: minFreeBytes, dataDir: dataDir, testers: testers, feedbackUrl: feedbackUrl, env: safeEnv,
    publicConfig: { beta: true, start: new Date(start).toISOString(), end: new Date(end).toISOString(), gateEnd: new Date(gateEnd).toISOString(), maxDays: allowedDays, durationDays: Math.ceil((end - start) / DAY), feedbackUrl: feedbackUrl || null }
  });
}

function readStoredJson(file, label, required) {
  let stat;
  try { stat = fs.lstatSync(file); } catch (error) {
    if (error.code === 'ENOENT' && !required) return null;
    if (error.code === 'ENOENT' && label === 'beta data marker') fail('the existing data directory has no verified beta marker.');
    fail('the existing ' + label + ' is unavailable; no beta records were changed.');
  }
  if (!stat.isFile() || stat.isSymbolicLink()) fail('the existing ' + label + ' is not a regular file; no beta records were changed.');
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch (ignore) { fail('the existing ' + label + ' is unreadable; no beta records were changed.'); }
}

/* Read-only compatibility validation must finish before any seed write. */
function inspectStore(dir, options) {
  let stat;
  try { stat = fs.lstatSync(dir); } catch (error) {
    if (error.code === 'ENOENT') return { fresh: true, accounts: null };
    fail('CODELY_DATA_DIR is unavailable.');
  }
  if (!stat.isDirectory() || stat.isSymbolicLink() ||
      !(options && options.allowBackupName) && !/^codely-beta/.test(path.basename(fs.realpathSync(dir))))
    fail('CODELY_DATA_DIR must not redirect through a symbolic link.');
  const entries = fs.readdirSync(dir);
  if (!entries.length) return { fresh: true, accounts: null };
  const marker = readStoredJson(path.join(dir, '.codely-environment.json'), 'beta data marker', true);
  if (!marker || marker.version !== 1 || marker.environment !== 'synthetic' || marker.purpose !== 'codely-private-beta')
    fail('the existing data directory has no verified beta marker.');
  if (marker.betaStoreVersion !== 2) fail('the existing beta store needs a compatible runtime.');
  require('./beta-session-store.js').createBetaSessions(dir);
  const accounts = readStoredJson(path.join(dir, 'accounts.json'), 'account store', true);
  if (!accounts || Array.isArray(accounts) || accounts.version !== 1 || !Array.isArray(accounts.users) ||
      accounts.users.some(function (user) { return !user || typeof user !== 'object' || Array.isArray(user); }))
    fail('the existing account store has an unsupported format; no beta records were changed.');
  if (accounts.users.some(function (user) { return user.betaInvite !== true || !/^tester[0-9]{2,3}@beta\.codely$/.test(user.email) || user.role !== 'user'; }))
    fail('the existing account store contains non-beta records.');
  for (const [name, key] of [['projects.json', 'projects'], ['client-workspaces.json', 'workspaces']]) {
    const value = readStoredJson(path.join(dir, name), name, false);
    if (value && (Array.isArray(value) || value.version !== 1 || !Array.isArray(value[key])))
      fail('the existing ' + name + ' has an unsupported format; no beta records were changed.');
  }
  return { fresh: false, accounts: accounts };
}

function writeAtomic(file, value) {
  const tmp = file + '.' + process.pid + '.' + crypto.randomUUID() + '.tmp';
  try {
    fs.writeFileSync(tmp, JSON.stringify(value, null, 2), { mode: 0o600, flag: 'wx' });
    fs.renameSync(tmp, file);
  } catch (error) {
    try { fs.unlinkSync(tmp); } catch (ignore) {}
    throw error;
  }
}

/* Keep withdrawn testers' records disabled; never reseed over incompatible state. */
function seed(config, now) {
  const dir = config.dataDir, t = new Date(now || Date.now()).toISOString();
  const inspected = inspectStore(dir);
  const existing = inspected.accounts ? inspected.accounts.users : [];
  const activeEmails = new Set(config.testers.map(function (tester) { return tester.id + '@beta.codely'; }));
  const users = config.testers.map(function (tst) {
    const email = tst.id + '@beta.codely', prior = existing.find(function (user) { return user && user.email === email && user.betaInvite === true; });
    const disabled = prior && prior.betaInviteRevoked ? !!prior.betaDisabledBeforeRevocation : !!(prior && prior.disabled);
    return Object.assign({}, prior || {}, {
      id: prior && prior.id || crypto.createHash('sha256').update('codely-beta:' + tst.id).digest('hex').replace(/^(.{8})(.{4}).(.{3}).(.{3})(.{12}).*$/, '$1-$2-4$3-8$4-$5'),
      email: email, name: prior && prior.name || 'Beta tester ' + tst.id.replace('tester', ''), role: 'user', status: 'active',
      hash: prior && !prior.betaInviteRevoked && prior.hash || tst.hash, paymentConfirmed: false, betaInvite: true, betaInviteRevoked: false,
      accessExpiresAt: new Date(tst.end).toISOString(), mustChangePassword: false,
      sessionVersion: prior && prior.sessionVersion || 1, createdAt: prior && prior.createdAt || t,
      lastLoginAt: prior && prior.lastLoginAt || null, disabled: disabled
    });
  }).concat(existing.filter(function (user) { return !activeEmails.has(user.email); }).map(function (user) {
    return Object.assign({}, user, { status: 'revoked', disabled: true, betaInviteRevoked: true,
      sessionVersion: (user.sessionVersion || 1) + (user.betaInviteRevoked ? 0 : 1),
      betaDisabledBeforeRevocation: user.betaInviteRevoked ? !!user.betaDisabledBeforeRevocation : !!user.disabled });
  }));
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  writeAtomic(path.join(dir, 'accounts.json'), Object.assign({}, inspected.accounts || { version: 1 }, { users: users }));
  if (inspected.fresh) writeAtomic(path.join(dir, '.codely-environment.json'),
    { version: 1, environment: 'synthetic', purpose: 'codely-private-beta', betaStoreVersion: 2 });
  return config.testers.length;
}

function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function endedPage(config) {
  return '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Codely private beta has ended</title>' +
    '<link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="stylesheet" href="/beta/beta.css"></head><body class="cb-ended"><main class="cb-ended-card">' +
    '<img src="/favicon.svg" alt="" width="48" height="48"><h1>The Codely private beta has ended</h1>' +
    '<p>Thank you for testing Codely. This preview closed on ' + esc(new Date(config.gateEnd).toUTCString()) + '. Your saved test records are retained according to the beta data policy.</p>' +
    (config.feedbackUrl ? '<p><a href="' + esc(config.feedbackUrl) + '" target="_blank" rel="noopener noreferrer">Send any last feedback</a></p>' : '') +
    '</main></body></html>';
}
function notYetPage(config) {
  return '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Codely private beta opens soon</title>' +
    '<link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="stylesheet" href="/beta/beta.css"></head><body class="cb-ended"><main class="cb-ended-card">' +
    '<img src="/favicon.svg" alt="" width="48" height="48"><h1>The Codely private beta opens soon</h1>' +
    '<p>Your invitation becomes active on ' + esc(new Date(config.start).toUTCString()) + '. Come back then.</p></main></body></html>';
}

/* Files served without a session in beta mode (the notice must show on the sign-in page). */
const PUBLIC = /^\/(beta\/(beta\.js|beta\.css)|healthz)$/;
const INJECT = '<link rel="stylesheet" href="/beta/beta.css"><script src="/beta/beta.js" defer></script>';
function injectHtml(html) { return String(html).replace('</head>', INJECT + '</head>'); }

/* Runs first for every request. Returns true when it answered the request. */
function guard(config, req, res, helpers, now) {
  const url = req.url.split('?')[0], t = now || Date.now();
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  if (helpers.secure(req)) res.setHeader('Strict-Transport-Security', 'max-age=604800');
  if (url === '/healthz') {
    try { if (helpers.ready) helpers.ready(); }
    catch (error) { helpers.json(res, 503, { ok: false, beta: true }); return true; }
    helpers.json(res, 200, { ok: true, beta: true }); return true;
  }
  if (url === '/robots.txt') { helpers.send(res, 200, 'User-agent: *\nDisallow: /\n', { 'Content-Type': 'text/plain; charset=utf-8' }); return true; }
  if (url === '/beta/config.json') { helpers.json(res, 200, config.publicConfig); return true; }
  const asset = /^\/(beta\/beta\.(css|js)|favicon\.(svg|ico))$/.test(url);
  if (t >= config.gateEnd && !asset) {
    if (url.indexOf('/api/') === 0) helpers.json(res, 410, { error: 'The Codely private beta has ended.' });
    else helpers.send(res, 410, endedPage(config), { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    return true;
  }
  if (t < config.start && !asset) {
    if (url.indexOf('/api/') === 0) helpers.json(res, 403, { error: 'The Codely private beta has not opened yet.' });
    else helpers.send(res, 403, notYetPage(config), { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    return true;
  }
  let decoded = url; try { decoded = decodeURIComponent(url).replace(/\\/g, '/').replace(/\/{2,}/g, '/'); } catch (e) {}
  if (BLOCKED_ROUTES.test(url) || BLOCKED_ROUTES.test(decoded) || INTERNAL_FILES.test(decoded)) {
    if (url.indexOf('/api/') === 0) helpers.json(res, 404, { error: 'Not available in the private beta.' });
    else helpers.send(res, 404, 'Not found', { 'Content-Type': 'text/plain; charset=utf-8' });
    return true;
  }
  return false;
}

module.exports = { on: on, configure: configure, seed: seed, inspectStore: inspectStore, guard: guard, injectHtml: injectHtml, PUBLIC: PUBLIC, BLOCKED_ROUTES: BLOCKED_ROUTES, INTERNAL_FILES: INTERNAL_FILES, DEFAULT_MAX_DAYS: DEFAULT_MAX_DAYS, HARD_MAX_DAYS: HARD_MAX_DAYS };
