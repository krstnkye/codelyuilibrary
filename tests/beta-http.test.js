'use strict';
/* Disposable HTTP lifecycle: no founder store, paid provider or hosted service. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { hashPassword } = require('../server/auth.js');

test('private beta enforces global and individual expiry on authenticated HTTP routes', async function () {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-beta-http-'));
  const originalNow = Date.now;
  let clock = Date.parse('2026-12-14T00:00:00Z');
  Date.now = function () { return clock; };
  let server;
  try {
    const code = 'synthetic-beta-code-1234';
    const hash = await hashPassword(code);
    // The test process must not inherit a developer's real account or provider configuration.
    Object.keys(process.env).forEach(function (key) {
      if (/^(CODELY_FOUNDER_DATA_DIR|DATABASE_URL|POSTGRES_URL|SUPABASE_.*|STRIPE_.*|GEMINI_API_KEY|ANTHROPIC_API_KEY|OPENAI_API_KEY|DEEPSEEK_API_KEY|OLLAMA_HOST)$/.test(key)) delete process.env[key];
    });
    Object.assign(process.env, {
      CODELY_BETA: '1', CODELY_BETA_START: '2026-12-15T00:00:00Z', CODELY_BETA_END: '2026-12-22T00:00:00Z',
      CODELY_BETA_MAX_DAYS: '30', CODELY_BETA_EXTENSIONS: 'tester02=2027-01-14T00:00:00Z',
      CODELY_BETA_INVITES: 'tester01=' + hash + ';tester02=' + hash,
      CODELY_DATA_DIR: dir, CODELY_DATA_ENVIRONMENT: 'synthetic', CODELY_AI_PROVIDER: 'none',
      CODELY_ALLOW_SIGNUP: '0', CODELY_COOKIE_SECURE: '0'
    });
    ({ server } = require('../serve.js'));
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    const base = 'http://127.0.0.1:' + server.address().port;
    const jar = new Map();
    async function request(route, body) {
      const headers = { Cookie: [...jar].map(function (entry) { return entry[0] + '=' + entry[1]; }).join('; ') };
      if (body) { headers.Origin = base; headers['Content-Type'] = 'application/json'; headers['X-CSRF-Token'] = body.csrf; }
      const response = await fetch(base + route, { method: body ? 'POST' : 'GET', headers: headers,
        body: body ? JSON.stringify(body.data) : undefined });
      const cookies = response.headers.getSetCookie ? response.headers.getSetCookie() : [];
      cookies.forEach(function (cookie) { const part = cookie.split(';')[0], i = part.indexOf('='); jar.set(part.slice(0, i), part.slice(i + 1)); });
      let data; try { data = await response.json(); } catch (error) { data = null; }
      return { status: response.status, data: data };
    }

    assert.equal((await request('/')).status, 403);
    assert.equal((await request('/api/auth/login', { csrf: 'none', data: {} })).status, 403);
    clock = Date.parse('2026-12-16T00:00:00Z');
    let session = await request('/api/auth/session');
    assert.equal(session.status, 200);
    assert.equal(session.data.signup, false);
    assert.equal((await request('/api/auth/register', { csrf: session.data.csrfToken, data: {} })).status, 404);
    assert.equal((await request('/api/auth/admin/login', { csrf: session.data.csrfToken, data: {} })).status, 404);
    const first = await request('/api/auth/login', { csrf: session.data.csrfToken, data: { email: 'tester01@beta.codely', password: code } });
    assert.equal(first.status, 200);
    assert.equal(first.data.user.role, 'user');
    assert.equal((await request('/app.js')).status, 200);

    clock = Date.parse('2026-12-22T00:00:00Z');
    session = await request('/api/auth/session');
    assert.equal(session.data.user, null, 'expired tester cannot reuse a live session');
    const expired = await request('/api/auth/login', { csrf: session.data.csrfToken, data: { email: 'tester01@beta.codely', password: code } });
    assert.equal(expired.status, 403);
    assert.equal(expired.data.code, 'beta_access_ended');
    assert.doesNotMatch(expired.data.error, /subscription|renewal|payment/i);
    const extended = await request('/api/auth/login', { csrf: session.data.csrfToken, data: { email: 'tester02@beta.codely', password: code } });
    assert.equal(extended.status, 200);
    assert.equal(extended.data.user.accessExpiresAt, '2027-01-14T00:00:00.000Z');
    assert.equal((await request('/app.js')).status, 200);

    clock = Date.parse('2027-01-14T00:00:00Z');
    assert.equal((await request('/app.js')).status, 410);
    assert.equal((await request('/api/auth/session')).status, 410);
    assert.equal((await request('/api/auth/login', { csrf: session.data.csrfToken, data: { email: 'tester02@beta.codely', password: code } })).status, 410);
  } finally {
    Date.now = originalNow;
    if (server && server.listening) await new Promise(resolve => server.close(resolve));
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
