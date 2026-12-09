'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const path = require('path');
delete process.env.ANTHROPIC_API_KEY;
process.env.CODELY_AI_PROVIDER = 'none';
const { server } = require(path.join(__dirname, '..', 'serve.js'));
let base;
test.before(function () { return new Promise(function (res) { server.listen(0, '127.0.0.1', function () { base = 'http://127.0.0.1:' + server.address().port; res(); }); }); });
test.after(function () { server.close(); });

test('serves the app with security headers', async function () {
  const r = await fetch(base + '/');
  assert.equal(r.status, 200);
  assert.match(r.headers.get('content-security-policy'), /object-src 'none'/);
  assert.equal(r.headers.get('x-content-type-options'), 'nosniff');
});
test('never serves secrets or server code', async function () {
  for (const p of ['/.env', '/.env.example', '/server/ai-provider.js', '/tests/helpers.js', '/package.json', '/%2e%2e/%2e%2e/etc/passwd', '/node_modules/x']) {
    const r = await fetch(base + p);
    assert.notEqual(r.status, 200, p + ' should not be served');
  }
});
test('AI status reports demo mode without a key', async function () {
  const j = await (await fetch(base + '/api/ai/status')).json();
  assert.equal(j.configured, false);
  assert.ok(!JSON.stringify(j).match(/sk-/));
});
test('AI endpoint validates requests', async function () {
  let r = await fetch(base + '/api/ai', { method: 'POST', headers: { 'content-type': 'text/plain' }, body: 'x' });
  assert.equal(r.status, 415);
  r = await fetch(base + '/api/ai', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{bad' });
  assert.equal(r.status, 400);
  r = await fetch(base + '/api/ai', { method: 'POST', headers: { 'content-type': 'application/json', origin: 'https://evil.example' }, body: '{}' });
  assert.equal(r.status, 403);
  r = await fetch(base + '/api/ai', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ mode: 'generate', input: { prompt: 'x'.repeat(300000) } }) });
  assert.equal(r.status, 413);
  r = await fetch(base + '/api/ai', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ mode: 'generate', input: { prompt: 'a button' } }) });
  assert.equal(r.status, 503);
  r = await fetch(base + '/api/ai');
  assert.equal(r.status, 405);
});
test('AI chat endpoint validates requests and reports no provider', async function () {
  let r = await fetch(base + '/api/ai/chat');
  assert.equal(r.status, 405);
  r = await fetch(base + '/api/ai/chat', { method: 'POST', headers: { 'content-type': 'application/json', origin: 'https://evil.example' }, body: '{}' });
  assert.equal(r.status, 403);
  r = await fetch(base + '/api/ai/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: [{ role: 'user', content: 'hi' }] }) });
  assert.equal(r.status, 503);
  assert.match((await r.json()).error, /No AI provider/);
});
