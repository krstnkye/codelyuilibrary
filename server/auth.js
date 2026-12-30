/* Codely accounts: users and admins.
   Security model
   - Passwords: scrypt (N=2^15, r=8, p=1, 64-byte key, 16-byte random salt per user), compared in constant time.
     Unknown emails still run a full scrypt check, so response time does not reveal which emails exist.
   - Sessions: 256-bit random tokens in an HttpOnly, SameSite=Strict cookie. Only a SHA-256 of the token is
     kept on the server. A new token is issued at every sign-in (no session fixation). Sessions expire when idle
     and after a hard maximum; admin sessions are much shorter.
   - CSRF: every state-changing request must come from this origin (Origin header) and carry an
     X-CSRF-Token header that matches the HttpOnly CSRF cookie (double submit), compared in constant time.
   - Rate limits: per IP for sign-in and sign-up, plus a per-email lock after repeated failures
     (kept by email whether or not the account exists, so a lock does not reveal accounts).
   - Access is approved by an admin. "Request access" only records a name and the email used for the
     Codely subscription (status "pending"); it never creates a usable login. An admin confirms the payment and
     approves the request, which issues a one-time temporary password (shown to the admin once, stored only as
     a hash, valid for 72 hours). The first sign-in with it must set a new password before anything else; after
     that, sign-in is normal while the paid access period is active. Expired members cannot start or keep a
     session until an admin confirms the renewal and extends their access.
   - Admins use a separate sign-in endpoint. Admin accounts cannot sign in on the user page and are only
     created from the command line: node tools/create-admin.js
   - Account data is stored in .data/accounts.json (never served: the static server blocks dot-folders). */
'use strict';
const crypto = require('crypto'), fs = require('fs'), path = require('path');

const SCRYPT = { N: 32768, r: 8, p: 1, keylen: 64, maxmem: 96 * 1024 * 1024 };
const TEMP_TTL = 72 * 60 * 60 * 1000, FORCED_CHANGE_GRACE = 15 * 60 * 1000;
const PW_MIN = 12, PW_MAX = 128, BODY_LIMIT = 96 * 1024, AVATAR_MAX = 64 * 1024;
const MIN = 60 * 1000, HOUR = 60 * MIN, DAY = 24 * HOUR;
const SESSION = {
  user: { idle: 24 * HOUR, max: 7 * DAY },
  admin: { idle: 30 * MIN, max: 8 * HOUR }
};
const LIMITS = {
  loginFail: { windowMs: 15 * MIN, max: 20 },  // failed sign-ins per IP (successful ones do not count)
  loginBurst: { windowMs: MIN, max: 30 },      // any sign-in requests per IP per minute
  register: { windowMs: HOUR, max: 5 },        // access requests per IP (CODELY_REQUEST_RATE_LIMIT)
  lockAfter: 5,                                // failures per email before a lock
  lockMs: 15 * MIN,                            // first lock; doubles each time, up to lockMaxMs
  lockMaxMs: DAY
};
const COMMON = ['password', 'password1', 'password123', '123456789', '1234567890', '123456789012', 'qwertyuiop', 'qwerty123456', 'iloveyou', 'letmein', 'welcome', 'admin', 'administrator', 'codely', 'changeme', 'abc123', '111111111111', '000000000000', 'passw0rd'];
const EMAIL_RE = /^[^\s@<>()\[\]\\,;:"]{1,64}@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;

function b64(buf) { return buf.toString('base64'); }
function sha256(s) { return crypto.createHash('sha256').update(s).digest('hex'); }
function token(bytes) { return crypto.randomBytes(bytes || 32).toString('base64url'); }
function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}
function scrypt(password, salt, opts) {
  return new Promise(function (resolve, reject) {
    crypto.scrypt(password, salt, opts.keylen, { N: opts.N, r: opts.r, p: opts.p, maxmem: opts.maxmem }, function (err, key) { if (err) reject(err); else resolve(key); });
  });
}
function normPassword(pw) { return String(pw).normalize('NFKC'); }
async function hashPassword(pw) {
  const salt = crypto.randomBytes(16);
  const key = await scrypt(normPassword(pw), salt, SCRYPT);
  return ['scrypt', SCRYPT.N, SCRYPT.r, SCRYPT.p, b64(salt), b64(key)].join('$');
}
async function verifyPassword(pw, stored) {
  const parts = String(stored || '').split('$');
  if (parts.length !== 6 || parts[0] !== 'scrypt') return false;
  const opts = { N: +parts[1], r: +parts[2], p: +parts[3], keylen: Buffer.from(parts[5], 'base64').length, maxmem: SCRYPT.maxmem };
  if (!(opts.N >= 16384 && opts.N <= 1048576 && opts.r >= 8 && opts.r <= 32 && opts.p >= 1 && opts.p <= 4 && opts.keylen >= 32)) return false;
  const key = await scrypt(normPassword(pw), Buffer.from(parts[4], 'base64'), opts);
  return crypto.timingSafeEqual(key, Buffer.from(parts[5], 'base64'));
}
/* 16 random characters from an alphabet without look-alikes, in groups of 4: e.g. "k7Qm-xR3t-..." */
function tempPassword() {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789', out = [];
  while (out.length < 16) { const b = crypto.randomBytes(32); for (let i = 0; i < b.length && out.length < 16; i++) if (b[i] < 256 - (256 % A.length)) out.push(A[b[i] % A.length]); }
  return out.join('').match(/.{4}/g).join('-');
}
function statusOf(u) { return u.status || 'active'; }
function normEmail(e) { return typeof e === 'string' ? e.trim().toLowerCase() : ''; }
function validEmail(e) { return e.length <= 254 && EMAIL_RE.test(e); }
function cleanName(value) { return typeof value === 'string' ? value.trim().replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').slice(0, 80) : ''; }
function durationDays(value) {
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= 3650 ? n : 0;
}
function accessPeriod(body) {
  if (Object.prototype.hasOwnProperty.call(body, 'durationMonths')) {
    const months = Number(body.durationMonths);
    return Number.isInteger(months) && months >= 1 && months <= 12 ? { months: months } : null;
  }
  const days = durationDays(body.durationDays);
  return days ? { days: days } : null;
}
function accessPeriodError(body) {
  if (Object.prototype.hasOwnProperty.call(body, 'durationMonths')) return { error: 'Choose an access period from 1 to 12 months.', field: 'durationMonths' };
  return { error: 'Choose an access period from 1 to 3650 days.', field: 'durationDays' };
}
function accessExpired(u, time) {
  if (!u || u.role !== 'user' || !u.accessExpiresAt) return false; // legacy accounts remain active until an admin assigns an end date
  const end = Date.parse(u.accessExpiresAt);
  return Number.isFinite(end) && end <= time;
}
function accessEnd(period, time, current) {
  const existing = Date.parse(current || '');
  const start = Number.isFinite(existing) && existing > time ? existing : time;
  if (period.months) {
    const end = new Date(start), day = end.getUTCDate();
    end.setUTCDate(1);
    end.setUTCMonth(end.getUTCMonth() + period.months);
    const lastDay = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth() + 1, 0)).getUTCDate();
    end.setUTCDate(Math.min(day, lastDay));
    return end.toISOString();
  }
  return new Date(start + period.days * DAY).toISOString();
}
/* Returns an error message, or '' when the password is acceptable. */
function passwordProblem(pw, email) {
  if (typeof pw !== 'string') return 'Enter a password.';
  const p = normPassword(pw);
  if (p.length < PW_MIN) return 'Use at least ' + PW_MIN + ' characters.';
  if (p.length > PW_MAX) return 'Use ' + PW_MAX + ' characters or fewer.';
  const low = p.toLowerCase(), local = (email || '').split('@')[0];
  if (COMMON.indexOf(low) !== -1 || /^(.)\1+$/.test(p)) return 'That password is too easy to guess.';
  if (local && local.length >= 4 && low.indexOf(local) !== -1) return 'Do not use your email in your password.';
  return '';
}

/* ---------------- account store (JSON file, atomic writes) ---------------- */
function createStore(file) {
  let data = { version: 1, users: [] }, mtime = -1, seenFile = false;
  /* Re-read the file when another process (tools/create-admin.js) has changed it. */
  function load() {
    let m; try { m = fs.statSync(file).mtimeMs; } catch (e) {
      if (e.code !== 'ENOENT') { e.code = 'ACCOUNT_STORE_UNAVAILABLE'; throw e; }
      m = 0;
    }
    if (m === mtime) return;
    if (!m) {
      if (seenFile) { const error = new Error('Previously initialized account store is unavailable; no records were changed.'); error.code = 'ACCOUNT_STORE_UNAVAILABLE'; throw error; }
      data = { version: 1, users: [] }; mtime = 0; return;
    }
    let parsed;
    try { parsed = JSON.parse(fs.readFileSync(file, 'utf8')); }
    catch (error) { error.code = 'ACCOUNT_STORE_UNAVAILABLE'; throw error; }
    if (!parsed || Array.isArray(parsed) || parsed.version !== 1 || !Array.isArray(parsed.users) ||
      parsed.users.some(function (user) { return !user || typeof user !== 'object' || Array.isArray(user); })) {
      const error = new Error('Account store has an unsupported format; no records were changed.');
      error.code = 'ACCOUNT_STORE_UNAVAILABLE'; throw error;
    }
    data = parsed;
    mtime = m;
    seenFile = true;
  }
  load();
  function save(next) {
    const tmp = file + '.' + process.pid + '.' + crypto.randomUUID() + '.tmp';
    try {
      fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
      fs.writeFileSync(tmp, JSON.stringify(next, null, 2), { mode: 0o600, flag: 'wx' });
      fs.renameSync(tmp, file);
    } catch (error) {
      try { fs.unlinkSync(tmp); } catch (ignore) {}
      error.code = 'ACCOUNT_STORE_UNAVAILABLE';
      throw error;
    }
    data = next;
    seenFile = true;
    try { mtime = fs.statSync(file).mtimeMs; } catch (ignore) { mtime = -1; }
  }
  return {
    byEmail: function (email) { load(); return data.users.filter(function (u) { return u.email === email; })[0] || null; },
    byId: function (id) { load(); return data.users.filter(function (u) { return u.id === id; })[0] || null; },
    all: function () { load(); return data.users.slice(); },
    add: function (u) { load(); const added = Object.assign({}, u); save(Object.assign({}, data, { users: data.users.concat([added]) })); return added; },
    update: function (id, patch) {
      const u = this.byId(id); if (!u) return null;
      const updated = Object.assign({}, u, patch);
      save(Object.assign({}, data, { users: data.users.map(function (entry) { return entry === u ? updated : entry; }) }));
      return updated;
    }
  };
}

function publicUser(u) {
  return { id: u.id, email: u.email, name: u.name || '', avatar: u.avatar || '', role: u.role, status: statusOf(u), createdAt: u.createdAt, lastLoginAt: u.lastLoginAt || null, accessExpiresAt: u.accessExpiresAt || null, renewalRequired: accessExpired(u, Date.now()), disabled: !!u.disabled, mustChangePassword: !!u.mustChangePassword };
}
function adminView(u) {
  const v = Object.assign(publicUser(u), { paymentConfirmed: !!u.paymentConfirmed, approvedAt: u.approvedAt || null, approvedBy: u.approvedBy || null, tempExpiresAt: u.mustChangePassword ? u.tempExpiresAt || null : null });
  delete v.avatar;
  return v;
}

/* ---------------- HTTP helpers ---------------- */
function parseCookies(req) {
  const out = {};
  String(req.headers.cookie || '').split(';').forEach(function (part) {
    const i = part.indexOf('='); if (i === -1) return;
    const k = part.slice(0, i).trim(), v = part.slice(i + 1).trim();
    if (k && !(k in out)) { try { out[k] = decodeURIComponent(v); } catch (e) { out[k] = v; } }
  });
  return out;
}

/* createAuth({ dataDir, env, json, now }) returns { handle(req, res, url) -> true if it handled the request, store, sessions } */
function createAuth(options) {
  const env = options.env || process.env;
  const json = options.json;
  const now = options.now || Date.now;
  const store = options.store || createStore(path.join(options.dataDir, 'accounts.json'));
  const dataEnvironment = options.dataEnvironment || { id: 'development', label: 'Local development', founderData: false, synthetic: false, shared: false };
  const trustProxy = env.CODELY_TRUST_PROXY === '1';
  const cookieMode = (env.CODELY_COOKIE_SECURE || 'auto').toLowerCase();
  const allowSignup = env.CODELY_ALLOW_SIGNUP !== '0';
  if (+env.CODELY_REQUEST_RATE_LIMIT > 0) LIMITS.register.max = +env.CODELY_REQUEST_RATE_LIMIT;
  const durableSessions = env.CODELY_BETA === '1' ? require('./beta-session-store.js').createBetaSessions(options.dataDir) : null;
  const sessions = durableSessions ? durableSessions.sessions : new Map(); // sha256(token) -> session
  function saveSessions() { if (durableSessions) durableSessions.save(); }
  function deleteSession(key) {
    const prior = sessions.get(key);
    if (!sessions.delete(key)) return;
    try { saveSessions(); } catch (error) { sessions.set(key, prior); throw error; }
  }
  const ipHits = new Map();             // kind:ip -> [timestamps]
  const failures = new Map();           // email -> { count, lockedUntil, locks }
  let dummyHash = null;
  hashPassword(token(24)).then(function (h) { dummyHash = h; });

  function isSecure(req) {
    if (cookieMode === '1' || cookieMode === 'true') return true;
    if (cookieMode === '0' || cookieMode === 'false') return false;
    if (req.socket && req.socket.encrypted) return true;
    return trustProxy && /^https$/i.test(String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim());
  }
  function names(req) {
    const s = isSecure(req);
    return { sid: s ? '__Host-codely_sid' : 'codely_sid', csrf: s ? '__Host-codely_csrf' : 'codely_csrf', secure: s };
  }
  function cookie(name, value, opts, secure) {
    let c = name + '=' + encodeURIComponent(value) + '; Path=/; HttpOnly; SameSite=Strict';
    if (secure) c += '; Secure';
    if (opts.maxAge != null) c += '; Max-Age=' + Math.max(0, Math.floor(opts.maxAge / 1000));
    return c;
  }
  function addCookie(res, c) {
    const prev = res.getHeader('Set-Cookie');
    res.setHeader('Set-Cookie', (Array.isArray(prev) ? prev : prev ? [prev] : []).concat(c));
  }
  function clientIp(req) {
    if (trustProxy && req.headers['x-forwarded-for']) return String(req.headers['x-forwarded-for']).split(',')[0].trim();
    return (req.socket && req.socket.remoteAddress) || 'local';
  }
  /* limited(kind, ip) counts this request and says if the limit is passed.
     over(kind, ip) only looks; hit(kind, ip) only counts (used for failures). */
  function recent(kind, ip) { const lim = LIMITS[kind], t = now(); return (ipHits.get(kind + ':' + ip) || []).filter(function (x) { return t - x < lim.windowMs; }); }
  function hit(kind, ip) { const list = recent(kind, ip); list.push(now()); ipHits.set(kind + ':' + ip, list); if (ipHits.size > 20000) ipHits.clear(); return list.length; }
  function over(kind, ip) { return recent(kind, ip).length >= LIMITS[kind].max; }
  function limited(kind, ip) { return hit(kind, ip) > LIMITS[kind].max; }
  function locked(email) { const f = failures.get(email); return !!(f && f.lockedUntil > now()); }
  function recordFailure(email) {
    const f = failures.get(email) || { count: 0, lockedUntil: 0, locks: 0 };
    f.count++;
    if (f.count >= LIMITS.lockAfter) { f.lockedUntil = now() + Math.min(LIMITS.lockMs * Math.pow(2, f.locks), LIMITS.lockMaxMs); f.locks++; f.count = 0; }
    failures.set(email, f);
    if (failures.size > 50000) failures.clear();
  }

  /* ---- sessions ---- */
  function readSession(req) {
    const c = parseCookies(req), n = names(req), raw = c[n.sid];
    if (!raw || raw.length > 100) return null;
    const key = sha256(raw), s = sessions.get(key);
    if (!s) return null;
    const t = now(), lim = SESSION[s.role === 'admin' ? 'admin' : 'user'];
    const u = store.byId(s.userId);
    if (!u || u.disabled || statusOf(u) !== 'active' || accessExpired(u, t) || u.role !== s.role || u.sessionVersion !== s.version || t - s.lastSeen > lim.idle || t - s.created > lim.max) { deleteSession(key); return null; }
    const priorSeen = s.lastSeen;
    s.lastSeen = t;
    try { saveSessions(); } catch (error) { s.lastSeen = priorSeen; throw error; }
    return { key: key, session: s, user: u };
  }
  function startSession(req, res, user) {
    const n = names(req), raw = token(32), t = now();
    const lim = SESSION[user.role === 'admin' ? 'admin' : 'user'];
    const key = sha256(raw);
    sessions.set(key, { userId: user.id, role: user.role, version: user.sessionVersion, created: t, lastSeen: t });
    try { saveSessions(); } catch (error) { sessions.delete(key); throw error; }
    addCookie(res, cookie(n.sid, raw, { maxAge: lim.max }, n.secure));
    return rotateCsrf(req, res);
  }
  function removeSessionsWhere(predicate) {
    const removed = [];
    sessions.forEach(function (s, k) { if (predicate(s)) { removed.push([k, s]); sessions.delete(k); } });
    if (!removed.length) return;
    try { saveSessions(); } catch (error) { removed.forEach(function (entry) { sessions.set(entry[0], entry[1]); }); throw error; }
  }
  function endSessionsFor(userId) { removeSessionsWhere(function (s) { return s.userId === userId; }); }
  function sweep() {
    const t = now();
    removeSessionsWhere(function (s) { const lim = SESSION[s.role === 'admin' ? 'admin' : 'user']; return t - s.lastSeen > lim.idle || t - s.created > lim.max; });
  }
  const sweeper = setInterval(function () { try { sweep(); } catch (error) { console.error('[auth] session storage unavailable'); } }, 10 * MIN);
  if (sweeper.unref) sweeper.unref();

  /* ---- CSRF (double submit with an HttpOnly cookie; the token is handed out by GET /api/auth/session) ---- */
  function csrfFromCookie(req) { const v = parseCookies(req)[names(req).csrf]; return v && /^[A-Za-z0-9_-]{40,60}$/.test(v) ? v : ''; }
  function rotateCsrf(req, res) { const n = names(req), v = token(32); addCookie(res, cookie(n.csrf, v, {}, n.secure)); return v; }
  function ensureCsrf(req, res) { return csrfFromCookie(req) || rotateCsrf(req, res); }
  function sameOriginStrict(req) {
    const site = req.headers['sec-fetch-site'];
    if (site && site !== 'same-origin') return false;
    const o = req.headers.origin;
    if (!o) return false;
    try { return new URL(o).host === req.headers.host; } catch (e) { return false; }
  }
  /* Common checks for every auth POST. Resolves the parsed body, or undefined after sending an error. */
  async function readPost(req, res) {
    if (!sameOriginStrict(req)) { json(res, 403, { error: 'Cross-site requests are not allowed.' }); return undefined; }
    const sent = req.headers['x-csrf-token'], have = csrfFromCookie(req);
    if (!have || !safeEqual(String(sent || ''), have)) { json(res, 403, { error: 'Your security token expired. Reload the page and try again.', code: 'csrf' }); return undefined; }
    if (!/^application\/json\b/.test(req.headers['content-type'] || '')) { json(res, 415, { error: 'Send JSON.' }); return undefined; }
    if (+(req.headers['content-length'] || 0) > BODY_LIMIT) { req.resume(); json(res, 413, { error: 'Request is too large.' }); return undefined; }
    let size = 0; const chunks = [];
    for await (const c of req) { size += c.length; if (size > BODY_LIMIT) { json(res, 413, { error: 'Request is too large.' }); return undefined; } chunks.push(c); }
    try { const b = JSON.parse(Buffer.concat(chunks).toString('utf8')); return b && typeof b === 'object' ? b : {}; } catch (e) { json(res, 400, { error: 'Invalid JSON.' }); return undefined; }
  }

  /* ---- handlers ---- */
  const GENERIC = 'Incorrect email or password.';
  const GENERIC_USER = 'Incorrect email or password. If you requested access, an admin has to approve it first.';
  async function login(req, res, wantAdmin) {
    const body = await readPost(req, res); if (body === undefined) return;
    const ip = clientIp(req), email = normEmail(body.email), pw = body.password;
    if (limited('loginBurst', ip) || over('loginFail', ip)) return json(res, 429, { error: 'Too many sign-in attempts. Wait 15 minutes and try again.' });
    if (!email || typeof pw !== 'string' || !pw || pw.length > PW_MAX * 4) return json(res, 400, { error: 'Enter your email and password.' });
    if (locked(email)) return json(res, 429, { error: 'Too many failed attempts for this account. Try again later.' });
    const u = store.byEmail(email);
    let ok = false;
    if (u && u.hash && statusOf(u) === 'active') ok = await verifyPassword(pw, u.hash);
    else await verifyPassword(pw, dummyHash || await hashPassword('x'.repeat(PW_MIN))); // same work for unknown emails
    const roleOk = u && (wantAdmin ? u.role === 'admin' : u.role === 'user');
    if (!ok || !roleOk || u.disabled) {
      recordFailure(email); hit('loginFail', ip);
      if (ok && u && u.disabled) return json(res, 403, { error: 'This account is disabled. Contact support.' });
      return json(res, 401, { error: wantAdmin ? GENERIC : GENERIC_USER });
    }
    if (!wantAdmin && accessExpired(u, now())) {
      if (env.CODELY_BETA === '1') return json(res, 403, { error: 'Your private beta access has ended. Contact the beta organizer if you believe this is an error.', code: 'beta_access_ended' });
      return json(res, 403, { error: 'Your subscription access has ended. Renew your subscription, then ask an admin to confirm your renewal before signing in again.', code: 'renewal_required' });
    }
    if (u.mustChangePassword && !(u.tempExpiresAt && Date.parse(u.tempExpiresAt) > now())) {
      return json(res, 401, { error: 'Your temporary password has expired. Ask an admin for a new one.' });
    }
    failures.delete(email);
    // drop any session this browser already had, then issue a brand new one
    const cur = readSession(req); if (cur) deleteSession(cur.key);
    store.update(u.id, { lastLoginAt: new Date(now()).toISOString() });
    const csrf = startSession(req, res, u);
    if (wantAdmin) console.log('[auth] admin sign-in: ' + u.email + ' from ' + ip);
    json(res, 200, { user: publicUser(u), csrfToken: csrf });
  }
  async function register(req, res) {
    const body = await readPost(req, res); if (body === undefined) return;
    if (!allowSignup) return json(res, 403, { error: 'Sign-up is closed.' });
    if (limited('register', clientIp(req))) return json(res, 429, { error: 'Too many requests from this network. Try again later.' });
    const email = normEmail(body.email), name = cleanName(body.name);
    if (name.length < 2) return json(res, 400, { error: 'Enter your full name.', field: 'name' });
    if (!validEmail(email)) return json(res, 400, { error: 'Enter a valid email address.', field: 'email' });
    /* The same answer whether or not the email is already known, so this form cannot be used to find accounts. */
    if (!store.byEmail(email)) {
      store.add({ id: crypto.randomUUID(), email: email, name: name, role: 'user', status: 'pending', hash: null, paymentConfirmed: false, sessionVersion: 1, createdAt: new Date(now()).toISOString(), lastLoginAt: null, disabled: false });
      console.log('[auth] access request: ' + email);
    }
    json(res, 202, { ok: true, status: 'pending' });
  }
  async function logout(req, res) {
    const body = await readPost(req, res); if (body === undefined) return;
    const cur = readSession(req), n = names(req);
    if (cur) deleteSession(cur.key);
    addCookie(res, cookie(n.sid, '', { maxAge: 0 }, n.secure));
    const csrf = rotateCsrf(req, res);
    json(res, 200, { ok: true, csrfToken: csrf });
  }
  async function changePassword(req, res) {
    const body = await readPost(req, res); if (body === undefined) return;
    const cur = readSession(req);
    if (!cur) return json(res, 401, { error: 'Sign in first.' });
    const ip = clientIp(req);
    if (limited('loginBurst', ip) || over('loginFail', ip)) return json(res, 429, { error: 'Too many attempts. Wait 15 minutes and try again.' });
    const forced = cur.user.mustChangePassword && now() - cur.session.created < FORCED_CHANGE_GRACE;
    if (!forced && (typeof body.current !== 'string' || !(await verifyPassword(body.current, cur.user.hash)))) { hit('loginFail', ip); return json(res, 400, { error: 'Your current password is not correct.', field: 'current' }); }
    const problem = passwordProblem(body.password, cur.user.email);
    if (problem) return json(res, 400, { error: problem, field: 'password' });
    if (cur.user.mustChangePassword && await verifyPassword(body.password, cur.user.hash)) return json(res, 400, { error: 'Choose a new password, not the temporary one.', field: 'password' });
    const u = store.update(cur.user.id, { hash: await hashPassword(body.password), mustChangePassword: false, tempExpiresAt: null, sessionVersion: (cur.user.sessionVersion || 1) + 1 });
    endSessionsFor(u.id); // sign out every other device
    const csrf = startSession(req, res, u);
    json(res, 200, { ok: true, user: publicUser(u), csrfToken: csrf });
  }
  function validAvatar(value) {
    if (value === '') return '';
    if (typeof value !== 'string') return null;
    const m = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(value);
    if (!m) return null;
    const bytes = Buffer.from(m[2], 'base64');
    if (!bytes.length || bytes.length > AVATAR_MAX) return null;
    const jpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
    const png = bytes.length > 8 && bytes.slice(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    const webp = bytes.length > 12 && bytes.slice(0, 4).toString('ascii') === 'RIFF' && bytes.slice(8, 12).toString('ascii') === 'WEBP';
    return ((m[1] === 'jpeg' && jpeg) || (m[1] === 'png' && png) || (m[1] === 'webp' && webp)) ? value : null;
  }
  async function updateProfile(req, res) {
    const body = await readPost(req, res); if (body === undefined) return;
    const cur = readSession(req);
    if (!cur) return json(res, 401, { error: 'Sign in first.' });
    if (Object.prototype.hasOwnProperty.call(body, 'email')) return json(res, 400, { error: 'Your sign-in email cannot be changed.' });
    const patch = {};
    if (Object.prototype.hasOwnProperty.call(body, 'name')) {
      if (cur.user.name) return json(res, 409, { error: 'Your name has already been set and cannot be changed.', field: 'name' });
      const name = cleanName(body.name);
      if (name.length < 2) return json(res, 400, { error: 'Use at least 2 characters for your name.', field: 'name' });
      patch.name = name;
    }
    if (Object.prototype.hasOwnProperty.call(body, 'avatar')) {
      const avatar = validAvatar(body.avatar);
      if (avatar === null) return json(res, 400, { error: 'Use a JPG, PNG or WebP profile photo smaller than 64 KB after resizing.', field: 'avatar' });
      patch.avatar = avatar;
    }
    if (!Object.keys(patch).length) return json(res, 400, { error: 'Choose a profile detail to update.' });
    const u = store.update(cur.user.id, patch);
    json(res, 200, { ok: true, user: publicUser(u) });
  }
  function sessionInfo(req, res) {
    const cur = readSession(req), csrf = ensureCsrf(req, res);
    json(res, 200, { user: cur ? publicUser(cur.user) : null, csrfToken: csrf, signup: allowSignup, dataEnvironment: dataEnvironment });
  }
  function requireAdmin(req, res) {
    const cur = readSession(req);
    if (!cur || cur.user.role !== 'admin' || cur.session.role !== 'admin') { json(res, cur ? 403 : 401, { error: 'Admin sign-in required.' }); return null; }
    return cur;
  }
  async function adminUsers(req, res) {
    if (!requireAdmin(req, res)) return;
    json(res, 200, { users: store.all().map(adminView).sort(function (a, b) { return a.createdAt < b.createdAt ? 1 : -1; }) });
  }
  async function adminCreateUser(req, res) {
    const body = await readPost(req, res); if (body === undefined) return;
    const cur = requireAdmin(req, res); if (!cur) return;
    const email = normEmail(body.email), name = cleanName(body.name), period = accessPeriod(body);
    if (name.length < 2) return json(res, 400, { error: 'Enter the member\'s full name.', field: 'name' });
    if (!validEmail(email)) return json(res, 400, { error: 'Enter a valid subscription email.', field: 'email' });
    if (!period) return json(res, 400, accessPeriodError(body));
    if (store.byEmail(email)) return json(res, 409, { error: 'An account already exists for this email.', field: 'email' });
    const t = now(), temp = tempPassword(), tempEnd = new Date(t + TEMP_TTL).toISOString();
    const u = store.add({ id: crypto.randomUUID(), email: email, name: name, role: 'user', status: 'active', hash: await hashPassword(temp), paymentConfirmed: true, approvedAt: new Date(t).toISOString(), approvedBy: cur.user.email, accessExpiresAt: accessEnd(period, t), mustChangePassword: true, tempExpiresAt: tempEnd, sessionVersion: 1, createdAt: new Date(t).toISOString(), lastLoginAt: null, disabled: false });
    console.log('[auth] admin ' + cur.user.email + ' created paid member ' + email);
    json(res, 201, { user: adminView(u), tempPassword: temp, expiresAt: tempEnd });
  }
  async function adminSetDisabled(req, res, id, disabled) {
    const body = await readPost(req, res); if (body === undefined) return;
    const cur = requireAdmin(req, res); if (!cur) return;
    const u = store.byId(id);
    if (!u) return json(res, 404, { error: 'No such account.' });
    if (u.id === cur.user.id) return json(res, 400, { error: 'You cannot disable your own account.' });
    store.update(u.id, { disabled: disabled, sessionVersion: (u.sessionVersion || 1) + (disabled ? 1 : 0) });
    if (disabled) endSessionsFor(u.id);
    console.log('[auth] admin ' + cur.user.email + (disabled ? ' disabled ' : ' enabled ') + u.email);
    json(res, 200, { user: adminView(store.byId(u.id)) });
  }
  /* approve (pending or rejected request, payment must be confirmed), reject, or issue a new temporary password */
  async function adminAccess(req, res, id, action) {
    const body = await readPost(req, res); if (body === undefined) return;
    const cur = requireAdmin(req, res); if (!cur) return;
    const u = store.byId(id);
    if (!u) return json(res, 404, { error: 'No such account.' });
    if (u.role !== 'user') return json(res, 400, { error: 'Admin accounts are managed with tools/create-admin.js.' });
    const t = new Date(now()).toISOString(), st = statusOf(u);
    if (action === 'reject') {
      if (st !== 'pending') return json(res, 400, { error: 'Only pending requests can be rejected. Disable active accounts instead.' });
      store.update(u.id, { status: 'rejected', hash: null, rejectedAt: t, rejectedBy: cur.user.email });
      console.log('[auth] admin ' + cur.user.email + ' rejected ' + u.email);
      return json(res, 200, { user: adminView(store.byId(u.id)) });
    }
    if (action === 'approve') {
      if (st === 'active') return json(res, 400, { error: 'This account is already approved.' });
      if (body.paymentConfirmed !== true) return json(res, 400, { error: 'Confirm the payment before approving.', field: 'payment' });
      if (!accessPeriod(body)) return json(res, 400, accessPeriodError(body));
    } else if (st !== 'active') return json(res, 400, { error: 'Approve the request first.' });
    const temp = tempPassword();
    const patch = { hash: await hashPassword(temp), mustChangePassword: true, tempExpiresAt: new Date(now() + TEMP_TTL).toISOString(), sessionVersion: (u.sessionVersion || 1) + 1 };
    if (action === 'approve') Object.assign(patch, { status: 'active', paymentConfirmed: true, approvedAt: t, approvedBy: cur.user.email, accessExpiresAt: accessEnd(accessPeriod(body), now()), disabled: false });
    store.update(u.id, patch);
    endSessionsFor(u.id);
    failures.delete(u.email);
    console.log('[auth] admin ' + cur.user.email + (action === 'approve' ? ' approved ' : ' reset the password of ') + u.email);
    json(res, 200, { user: adminView(store.byId(u.id)), tempPassword: temp, expiresAt: patch.tempExpiresAt });
  }
  async function adminRenew(req, res, id) {
    const body = await readPost(req, res); if (body === undefined) return;
    const cur = requireAdmin(req, res); if (!cur) return;
    const u = store.byId(id), period = accessPeriod(body);
    if (!u) return json(res, 404, { error: 'No such account.' });
    if (u.role !== 'user' || statusOf(u) !== 'active') return json(res, 400, { error: 'Only active member accounts can be renewed.' });
    if (!period) return json(res, 400, accessPeriodError(body));
    const t = now(), updated = store.update(u.id, { paymentConfirmed: true, renewedAt: new Date(t).toISOString(), renewedBy: cur.user.email, accessExpiresAt: accessEnd(period, t, u.accessExpiresAt) });
    failures.delete(u.email);
    console.log('[auth] admin ' + cur.user.email + ' renewed ' + u.email + ' for ' + (period.months ? period.months + (period.months === 1 ? ' month' : ' months') : period.days + ' days'));
    json(res, 200, { user: adminView(updated) });
  }

  function method(req, res, m) { if (req.method === m) return true; json(res, 405, { error: 'Use ' + m + '.' }); return false; }
  function wrap(p, res) { p.catch(function (e) {
    const storage = e.code === 'BETA_SESSION_STORE_UNAVAILABLE' || e.code === 'ACCOUNT_STORE_UNAVAILABLE';
    if (env.CODELY_BETA === '1') require('./beta-operations.js').requestFailure('auth');
    else console.error('[auth]', storage ? (e.code === 'ACCOUNT_STORE_UNAVAILABLE' ? 'Account storage unavailable' : 'Beta session storage unavailable') : e);
    if (!res.headersSent) json(res, storage ? 503 : 500,
      { error: e.code === 'ACCOUNT_STORE_UNAVAILABLE' ? 'Account storage temporarily unavailable.' :
        e.code === 'BETA_SESSION_STORE_UNAVAILABLE' ? 'Session storage temporarily unavailable.' : 'Server error.' });
    else res.end();
  }); }

  function handle(req, res, url) {
    if (url === '/api/auth/session') { if (method(req, res, 'GET')) sessionInfo(req, res); return true; }
    if (url === '/api/auth/login') { if (method(req, res, 'POST')) wrap(login(req, res, false), res); return true; }
    if (url === '/api/auth/admin/login') { if (method(req, res, 'POST')) wrap(login(req, res, true), res); return true; }
    if (url === '/api/auth/register') { if (method(req, res, 'POST')) wrap(register(req, res), res); return true; }
    if (url === '/api/auth/logout') { if (method(req, res, 'POST')) wrap(logout(req, res), res); return true; }
    if (url === '/api/auth/password') { if (method(req, res, 'POST')) wrap(changePassword(req, res), res); return true; }
    if (url === '/api/auth/profile') { if (method(req, res, 'POST')) wrap(updateProfile(req, res), res); return true; }
    if (url === '/api/admin/users') { if (method(req, res, 'GET')) wrap(adminUsers(req, res), res); return true; }
    if (url === '/api/admin/users/create') { if (method(req, res, 'POST')) wrap(adminCreateUser(req, res), res); return true; }
    const m = /^\/api\/admin\/users\/([0-9a-f-]{36})\/(disable|enable)$/.exec(url);
    if (m) { if (method(req, res, 'POST')) wrap(adminSetDisabled(req, res, m[1], m[2] === 'disable'), res); return true; }
    const a = /^\/api\/admin\/users\/([0-9a-f-]{36})\/(approve|reject|reset-password)$/.exec(url);
    if (a) { if (method(req, res, 'POST')) wrap(adminAccess(req, res, a[1], a[2]), res); return true; }
    const r = /^\/api\/admin\/users\/([0-9a-f-]{36})\/renew$/.exec(url);
    if (r) { if (method(req, res, 'POST')) wrap(adminRenew(req, res, r[1]), res); return true; }
    if (url.indexOf('/api/auth/') === 0 || url.indexOf('/api/admin/') === 0) { json(res, 404, { error: 'Not found.' }); return true; }
    return false;
  }
  /* The signed-in member or admin for this request, or null. A session that still has to replace its
     temporary password does not count: it may only reach the sign-in pages. */
  function member(req) { const c = readSession(req); return c && !c.user.mustChangePassword ? c.user : null; }
  function csrfValid(req) {
    const sent = req.headers['x-csrf-token'], have = csrfFromCookie(req);
    return sameOriginStrict(req) && !!have && safeEqual(String(sent || ''), have);
  }
  function ready() { store.all(); saveSessions(); }
  return { handle: handle, member: member, csrfValid: csrfValid, store: store, sessions: sessions, isSecure: isSecure, ready: ready };
}

/* Used by tools/create-admin.js */
async function createAccount(store, email, password, role, name) {
  email = normEmail(email);
  if (!validEmail(email)) throw new Error('Enter a valid email address.');
  const problem = passwordProblem(password, email);
  if (problem) throw new Error(problem);
  const hash = await hashPassword(password), existing = store.byEmail(email);
  if (existing) return store.update(existing.id, { hash: hash, role: role, status: 'active', mustChangePassword: false, disabled: false, sessionVersion: (existing.sessionVersion || 1) + 1 });
  return store.add({ id: crypto.randomUUID(), email: email, name: name || '', role: role, status: 'active', hash: hash, sessionVersion: 1, createdAt: new Date().toISOString(), lastLoginAt: null, disabled: false });
}

module.exports = { tempPassword, createAuth, createStore, createAccount, hashPassword, verifyPassword, passwordProblem, normEmail, validEmail, SESSION, LIMITS };
