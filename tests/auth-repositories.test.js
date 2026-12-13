'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const crypto = require('node:crypto');
const { createAuth, hashPassword } = require('../server/auth.js');

function json(res, status, value) {
  const body = Buffer.from(JSON.stringify(value));
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'content-length': body.length, 'cache-control': 'no-store' });
  res.end(body);
}

function repositories(account) {
  const sessions = new Map(), failures = new Map(), calls = [];
  return {
    calls: calls,
    repositories: {
      accounts: {
        list: async function () { return [account]; },
        findById: async function (id) { return id === account.id ? account : null; },
        findByEmail: async function (email) { return email === account.email ? account : null; },
        create: async function (record) { Object.assign(account, record); return account; },
        update: async function (id, patch) { if (id !== account.id) return null; Object.assign(account, patch); calls.push(['account.update', Object.keys(patch)]); return account; }
      },
      sessions: {
        create: async function (record) {
          calls.push(['session.create', record]);
          const stored = Object.assign({ id: crypto.randomUUID(), createdAt: new Date().toISOString(), lastSeenAt: new Date().toISOString(), revokedAt: null }, record);
          sessions.set(record.tokenHash, stored); return stored;
        },
        findByTokenHash: async function (tokenHash) { const value = sessions.get(tokenHash); return value && !value.revokedAt ? value : null; },
        touch: async function (tokenHash, at) { const value = sessions.get(tokenHash); if (value) value.lastSeenAt = new Date(at).toISOString(); calls.push(['session.touch', tokenHash]); return value || null; },
        revoke: async function (tokenHash) { const value = sessions.get(tokenHash); if (value) value.revokedAt = new Date().toISOString(); calls.push(['session.revoke', tokenHash]); return !!value; },
        revokeForAccount: async function (accountId) { let count = 0; sessions.forEach(function (value) { if (value.accountId === accountId && !value.revokedAt) { value.revokedAt = new Date().toISOString(); count++; } }); return count; }
      },
      authThrottle: {
        get: async function (scope) { return failures.get(scope) || { failureCount: 0, lockCount: 0, lockedUntil: null, windowStartedAt: null }; },
        recordFailure: async function (scope) { calls.push(['throttle.failure', scope]); const value = { failureCount: 1, lockCount: 0, lockedUntil: null, windowStartedAt: new Date().toISOString() }; failures.set(scope, value); return value; },
        clear: async function (scope) { calls.push(['throttle.clear', scope]); return failures.delete(scope); }
      }
    }
  };
}

function browser(base) {
  const jar = {};
  let csrf = '';
  function keep(response) {
    response.headers.getSetCookie().forEach(function (value) {
      const pair = value.split(';')[0], index = pair.indexOf('='), name = pair.slice(0, index);
      if (/Max-Age=0/.test(value)) delete jar[name]; else jar[name] = pair.slice(index + 1);
    });
  }
  function cookies() { return Object.keys(jar).map(function (name) { return name + '=' + jar[name]; }).join('; '); }
  return {
    async session() { const response = await fetch(base + '/api/auth/session', { headers: { cookie: cookies() } }); keep(response); const body = await response.json(); csrf = body.csrfToken; return { status: response.status, body: body }; },
    async post(path, body) {
      const response = await fetch(base + path, { method: 'POST', headers: { 'content-type': 'application/json', origin: base, cookie: cookies(), 'x-csrf-token': csrf }, body: JSON.stringify(body || {}) });
      keep(response); const value = await response.json(); if (value.csrfToken) csrf = value.csrfToken;
      return { status: response.status, body: value };
    }
  };
}

test('authentication uses durable account, session and throttle repositories without changing routes', async function (t) {
  const password = 'correct horse battery staple';
  const account = { id: '11111111-1111-4111-8111-111111111111', email: 'member@example.com', name: 'Member', avatar: '', role: 'user', status: 'active', hash: await hashPassword(password), sessionVersion: 1, disabled: false, mustChangePassword: false, paymentConfirmed: true, accessExpiresAt: new Date(Date.now() + 86400000).toISOString(), createdAt: new Date().toISOString(), lastLoginAt: null };
  const state = repositories(account);
  const options = { dataDir: '.', env: { CODELY_COOKIE_SECURE: '0', CODELY_REQUEST_RATE_LIMIT: '50' }, json: json, repositories: state.repositories, dataEnvironment: { id: 'test', label: 'Synthetic test', synthetic: true } };
  let auth = createAuth(options);
  const server = http.createServer(function (req, res) { const path = new URL(req.url, 'http://localhost').pathname; if (!auth.handle(req, res, path)) json(res, 404, { error: 'Not found.' }); });
  await new Promise(function (resolve) { server.listen(0, '127.0.0.1', resolve); });
  t.after(function () { return new Promise(function (resolve) { server.close(resolve); }); });
  const client = browser('http://127.0.0.1:' + server.address().port);

  await client.session();
  assert.equal((await client.post('/api/auth/login', { email: account.email, password: 'wrong password here' })).status, 401);
  const throttleCall = state.calls.filter(function (call) { return call[0] === 'throttle.failure'; })[0];
  assert.match(throttleCall[1], /^[0-9a-f]{64}$/); assert.ok(!throttleCall[1].includes(account.email));

  const login = await client.post('/api/auth/login', { email: account.email, password: password });
  assert.equal(login.status, 200); assert.equal(login.body.user.id, account.id);
  const createCall = state.calls.filter(function (call) { return call[0] === 'session.create'; })[0][1];
  assert.match(createCall.tokenHash, /^[0-9a-f]{64}$/); assert.match(createCall.csrfHash, /^[0-9a-f]{64}$/);
  assert.equal(Object.prototype.hasOwnProperty.call(createCall, 'password'), false);

  auth = createAuth(options);
  const restored = await client.session();
  assert.equal(restored.status, 200); assert.equal(restored.body.user.id, account.id, 'a second application instance can resolve the durable session');
  assert.ok(state.calls.some(function (call) { return call[0] === 'session.touch'; }));
  assert.equal((await client.post('/api/auth/logout', {})).status, 200);
  assert.ok(state.calls.some(function (call) { return call[0] === 'session.revoke'; }));
});
