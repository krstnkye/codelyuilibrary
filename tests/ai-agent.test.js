'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const path = require('path');
const { selectAdapter } = require(path.join(__dirname, '..', 'server', 'ai', 'index.js'));
const { createProvider } = require(path.join(__dirname, '..', 'server', 'ai-provider.js'));
const Agent = require(path.join(__dirname, '..', 'server', 'ai', 'agent.js'));
const Client = require(path.join(__dirname, '..', 'core', 'agent-client.js'));
const AI = require(path.join(__dirname, '..', 'core', 'ai.js'));

function jsonResponse(obj, status) {
  return { ok: (status || 200) < 300, status: status || 200, json: function () { return Promise.resolve(obj); } };
}
function sseResponse(events) {
  const enc = new TextEncoder();
  const chunks = events.map(function (e) { return enc.encode('data: ' + JSON.stringify(e) + '\r\n\r\n'); });
  return { ok: true, status: 200, body: { [Symbol.asyncIterator]: async function* () { for (const c of chunks) yield c; } } };
}
function cand(text, finish) { return { candidates: [{ content: { role: 'model', parts: [{ text: text }] }, finishReason: finish }] }; }

test('registry picks Gemini first, honours CODELY_AI_PROVIDER and reports missing keys', function () {
  assert.equal(selectAdapter({}).adapter, null);
  assert.match(selectAdapter({}).reason, /GEMINI_API_KEY/);
  assert.equal(selectAdapter({ GEMINI_API_KEY: 'g', ANTHROPIC_API_KEY: 'a' }).adapter.id, 'gemini');
  assert.equal(selectAdapter({ GEMINI_API_KEY: 'g', CODELY_AI_MODEL: 'gemini-x' }).adapter.model, 'gemini-x');
  assert.equal(selectAdapter({ CODELY_AI_PROVIDER: 'none', GEMINI_API_KEY: 'g' }).adapter, null);
  assert.match(selectAdapter({ CODELY_AI_PROVIDER: 'gemini' }).reason, /GEMINI_API_KEY/);
  assert.match(selectAdapter({ CODELY_AI_PROVIDER: 'nope' }).reason, /Unknown/);
});

test('Gemini AI Studio request: key in header, JSON schema, validated result', async function () {
  const seen = [];
  const good = AI.emptyResult('Blue button'); good.code = { html: '<button type="button">Hi</button>', css: '', js: '' };
  const fakeFetch = function (url, init) { seen.push({ url: url, init: init }); return Promise.resolve(jsonResponse(cand(JSON.stringify(good), 'STOP'))); };
  const p = createProvider({ env: { GEMINI_API_KEY: 'test-key' }, fetch: fakeFetch });
  assert.equal(p.status().providerId, 'gemini');
  assert.ok(!JSON.stringify(p.status()).includes('test-key'));
  const r = await p.run('generate', { prompt: 'a blue button' });
  assert.equal(r.title, 'Blue button');
  assert.match(seen[0].url, /models\/gemini-[\w.-]+:generateContent$/);
  assert.ok(!seen[0].url.includes('test-key'));
  assert.equal(seen[0].init.headers['x-goog-api-key'], 'test-key');
  const body = JSON.parse(seen[0].init.body);
  assert.equal(body.generationConfig.responseMimeType, 'application/json');
  assert.equal(body.generationConfig.responseJsonSchema.type, 'object');
  assert.ok(body.systemInstruction.parts[0].text.length > 50);
});

test('Gemini errors and safety blocks become clear results', async function () {
  const blocked = createProvider({ env: { GEMINI_API_KEY: 'k' }, fetch: function () { return Promise.resolve(jsonResponse({ promptFeedback: { blockReason: 'SAFETY' } })); } });
  const r = await blocked.run('generate', { prompt: 'a blue button' });
  assert.ok(r.warnings.indexOf('needs-input') !== -1);
  const badKey = createProvider({ env: { GEMINI_API_KEY: 'k' }, fetch: function () { return Promise.resolve(jsonResponse({ error: { message: 'API key not valid' } }, 400)); } });
  await assert.rejects(badKey.run('generate', { prompt: 'a blue button' }), function (e) { return e.status === 401; });
  const cut = createProvider({ env: { GEMINI_API_KEY: 'k' }, fetch: function () { return Promise.resolve(jsonResponse(cand('{"tit', 'MAX_TOKENS'))); } });
  await assert.rejects(cut.run('generate', { prompt: 'a blue button' }), /cut off/);
});

test('agent chat streams Gemini SSE text, grounds on the real registry and checks links', async function () {
  const seen = [];
  const fakeFetch = function (url, init) { seen.push({ url: url, body: JSON.parse(init.body) }); return Promise.resolve(sseResponse([cand('Try the '), cand('[Glass card](#component/glass-pricing-card) or [Fake](#component/not-a-real-one).', 'STOP')])); };
  const p = createProvider({ env: { GEMINI_API_KEY: 'k' }, fetch: fakeFetch });
  const events = [];
  const out = await p.chat({ messages: [{ role: 'assistant', content: 'hi' }, { role: 'user', content: 'glass pricing card?' }], context: { page: '#home' } }, function (e) { events.push(e); });
  assert.equal(out.text, 'Try the [Glass card](#component/glass-pricing-card) or [Fake](#component/not-a-real-one).');
  assert.deepEqual(events.filter(function (e) { return e.t === 'delta'; }).map(function (e) { return e.text; }), ['Try the ', '[Glass card](#component/glass-pricing-card) or [Fake](#component/not-a-real-one).']);
  assert.deepEqual(events.filter(function (e) { return e.t === 'progress'; }).map(function (e) { return e.stage; }), ['accepted', 'retrieving', 'validating', 'complete']);
  const src = events.filter(function (e) { return e.t === 'sources'; })[0];
  assert.deepEqual(src.components.map(function (c) { return c.id; }), ['glass-pricing-card']);
  assert.deepEqual(src.invalid, ['not-a-real-one']);
  assert.ok(seen[0].url.endsWith(':streamGenerateContent?alt=sse'));
  const sys = seen[0].body.systemInstruction.parts[0].text;
  assert.ok(sys.includes('ID glass-pricing-card |'));
  assert.match(sys, /Codely AI/);
  assert.ok(seen[0].body.tools[0].functionDeclarations.length >= 5);
  assert.equal(seen[0].body.contents.length, 1, 'leading assistant turn is dropped');
});

test('agent input checks', function () {
  assert.throws(function () { Agent.checkInput({}); }, /at least one/);
  assert.throws(function () { Agent.checkInput({ messages: [{ role: 'user', content: 'a' }, { role: 'assistant', content: 'b' }] }); }, /last message/);
  assert.throws(function () { Agent.checkInput({ messages: [{ role: 'system', content: 'x' }] }); }, /role/);
  const c = Agent.checkInput({ messages: Array.from({ length: 40 }, function (_, i) { return { role: i % 2 ? 'assistant' : 'user', content: 'm' + i }; }).concat([{ role: 'user', content: 'x'.repeat(20000) }]) });
  assert.ok(c.messages.length <= 16);
  assert.ok(c.messages[c.messages.length - 1].content.length <= 8000);
});

test('chat reports a denied status instead of suggesting an offline answer', async function (t) {
  t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 401 }));
  const result = await Client.status(true);
  assert.equal(result.status, 401);
  assert.equal(result.connected, false);
});

test('chat rejects an interrupted stream and preserves the partial response', async function (t) {
  t.mock.method(globalThis, 'fetch', async () => new Response('data: {"t":"delta","text":"Partial"}\n\n', {
    headers: { 'content-type': 'text/event-stream' }
  }));
  await assert.rejects(Client.stream([], {}), error => error.code === 'interrupted' && error.partial === 'Partial');
});

test('chat handles split CRLF event boundaries and reports progress before completion', async function (t) {
  const parts = ['data: {"t":"progress","message":"Checking"}\r', '\n\r\ndata: {"t":"delta","text":"Hi"}\r\n\r\ndata: {"t":"done"}\r\n\r\n'];
  const progress = [];
  t.mock.method(globalThis, 'fetch', async () => new Response(new ReadableStream({
    start(controller) {
      parts.forEach(part => controller.enqueue(new TextEncoder().encode(part)));
      controller.close();
    }
  }), { headers: { 'content-type': 'text/event-stream' } }));
  const result = await Client.stream([], {}, { onProgress: event => progress.push(event.message) });
  assert.deepEqual(progress, ['Checking']);
  assert.equal(result.text, 'Hi');
});

test('chat decodes split UTF-8 and LF frames and rejects structured errors', async function (t) {
  const encoder = new TextEncoder();
  const bytes = encoder.encode('data: {"t":"delta","text":"Café"}\n\ndata: {"t":"done"}\n\n');
  const split = bytes.indexOf(0xc3) + 1;
  t.mock.method(globalThis, 'fetch', async () => new Response(new ReadableStream({
    start(controller) {
      controller.enqueue(bytes.slice(0, split));
      controller.enqueue(bytes.slice(split));
      controller.close();
    }
  }), { headers: { 'content-type': 'text/event-stream' } }));
  assert.equal((await Client.stream([], {})).text, 'Café');
  globalThis.fetch = async () => new Response('data: {"t":"delta","text":"partial"}\n\ndata: {"t":"error","error":"Stream failed"}\n\n', {
    headers: { 'content-type': 'text/event-stream' }
  });
  await assert.rejects(Client.stream([], {}), error => error.message === 'Stream failed' && error.partial === 'partial');
});

test('chat markdown is escaped and only allows safe links', function () {
  const html = Client.markdown('Hi <script>alert(1)</script> **bold** [ok](#component/a) [bad](javascript:alert(1)) [web](https://example.com)\n\n```html\n<b>x</b>\n```\n- one\n- two');
  assert.ok(!html.includes('<script>'));
  assert.ok(html.includes('&lt;script&gt;'));
  assert.ok(html.includes('<strong>bold</strong>'));
  assert.ok(html.includes('href="#component/a" data-agent-link'));
  assert.ok(!html.includes('javascript:'));
  assert.ok(html.includes('rel="noopener noreferrer"'));
  assert.ok(html.includes('&lt;b&gt;x&lt;/b&gt;'));
  assert.ok(html.includes('<ul><li>one</li><li>two</li></ul>'));
});

test('chat context uses the registry search', function () {
  const reg = { list: [] };
  const Registry = { query: function (r, q) { return /pricing/.test(q.q) ? [{ id: 'p1', name: 'Pricing card', categoryName: 'Pricing', description: 'd' }] : []; } };
  const ctx = Client.context('Can you show me a pricing table?', reg, Registry, { page: '#home' });
  assert.equal(ctx.components[0].id, 'p1');
  assert.equal(ctx.page, '#home');
  assert.equal(Client.context('hi', reg, Registry).components.length, 0);
});
