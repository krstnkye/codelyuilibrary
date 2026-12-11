'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const path = require('path');
const { createProvider, buildPrompt } = require(path.join(__dirname, '..', 'server', 'ai-provider.js'));
const AI = require(path.join(__dirname, '..', 'core', 'ai.js'));

function fakeClient(message, seen) {
  return { messages: { stream: function (params) { if (seen) seen.push(params); return { finalMessage: function () { return Promise.resolve(message); } }; } } };
}
function good() { const r = AI.emptyResult('Blue button'); r.code = { html: '<button type="button" class="cg-b">Hi</button>', css: '.cg-b{color:#fff}', js: '' }; return r; }

test('not configured without a key', function () {
  const p = createProvider({});
  assert.equal(p.status().configured, false);
  return assert.rejects(p.run('generate', { prompt: 'a button' }), /No AI provider/);
});
test('sends structured-output request and validates the result', async function () {
  const seen = [];
  const p = createProvider({ client: fakeClient({ stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify(good()) }] }, seen) });
  assert.equal(p.status().configured, true);
  const r = await p.run('generate', { prompt: 'a blue button', framework: 'html' });
  assert.equal(r.title, 'Blue button');
  assert.equal(seen[0].model, 'claude-opus-5-5');
  assert.equal(seen[0].output_config.format.type, 'json_schema');
  assert.equal(seen[0].output_config.effort, 'medium');
  assert.ok(!('thinking' in seen[0]));
});
test('refusal becomes a needs-input result', async function () {
  const p = createProvider({ client: fakeClient({ stop_reason: 'refusal', content: [] }) });
  const r = await p.run('generate', { prompt: 'a blue button' });
  assert.ok(r.warnings.indexOf('needs-input') !== -1);
});
test('unreadable or invalid output is rejected', async function () {
  await assert.rejects(createProvider({ client: fakeClient({ stop_reason: 'end_turn', content: [{ type: 'text', text: 'not json' }] }) }).run('explain', { source: '<p>x</p>' }), /could not read/);
  await assert.rejects(createProvider({ client: fakeClient({ stop_reason: 'end_turn', content: [{ type: 'text', text: '{"title":"x"}' }] }) }).run('explain', { source: '<p>x</p>' }), /validation/);
  await assert.rejects(createProvider({ client: fakeClient({ stop_reason: 'max_tokens', content: [] }) }).run('explain', { source: '<p>x</p>' }), /cut off/);
});
test('prompt builder validates input per mode', function () {
  assert.throws(function () { buildPrompt('nope', {}); }, /Unknown mode/);
  assert.throws(function () { buildPrompt('generate', { prompt: '' }); }, /Describe/);
  assert.throws(function () { buildPrompt('repair', {}); }, /Send the code/);
  assert.throws(function () { buildPrompt('brand', { html: '<p>x</p>' }); }, /brand kit/);
  assert.match(buildPrompt('convert', { source: '<p>x</p>', target: 'tsx' }), /tsx/);
});

test('account budgets are shared by Studio and chat and reserved before concurrent provider work', async function () {
  const p = createProvider({ env: { CODELY_AI_PROVIDER: 'anthropic', CODELY_AI_ACCOUNT_DAILY_REQUESTS: '1', CODELY_AI_DAILY_REQUESTS: '2' }, client: fakeClient({ stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify(good()) }] }) });
  const results = await Promise.allSettled([
    p.run('generate', { prompt: 'a blue button' }, undefined, 'member-a'),
    p.run('generate', { prompt: 'a red button' }, undefined, 'member-a')
  ]);
  assert.equal(results.filter(function (x) { return x.status === 'fulfilled'; }).length, 1);
  assert.equal(results.filter(function (x) { return x.status === 'rejected' && x.reason.status === 429; }).length, 1);
  await assert.rejects(p.chat({ messages: [{ role: 'user', content: 'Explain my UI' }] }, function () {}, undefined, 'member-a'), function (e) { return e.status === 429; });
  assert.equal(p.status('member-a').usage.requests, 1);
  assert.equal(p.status('member-b').usage.requests, 0);
  assert.equal(p.status('member-a').usage.scope, 'account');
  assert.equal(p.status('member-a').usage.durable, false);
  assert.equal(p.status('member-a').usage.server.requests, 1);
  const instant = await p.chat({ messages: [{ role: 'user', content: 'How many components?' }] }, function () {}, undefined, 'member-a');
  assert.equal(instant.instant, true);
  assert.equal(p.status('member-a').usage.instantAnswers, 1);
  assert.equal(p.status('member-a').usage.requests, 1, 'deterministic registry answers do not spend hosted allowance');
});

test('server allowance, enforcement switch, cancellation, and provider failures are reported', async function () {
  const p = createProvider({ env: { CODELY_AI_PROVIDER: 'anthropic', CODELY_AI_ACCOUNT_DAILY_REQUESTS: '5', CODELY_AI_DAILY_REQUESTS: '1' }, client: fakeClient({ stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify(good()) }] }) });
  await p.run('generate', { prompt: 'a blue button' }, undefined, 'member-a');
  await assert.rejects(p.run('generate', { prompt: 'a red button' }, undefined, 'member-b'), function (e) { return e.status === 429; });
  const open = createProvider({ env: { CODELY_AI_PROVIDER: 'anthropic', CODELY_AI_ACCOUNT_DAILY_REQUESTS: '1', CODELY_AI_DAILY_REQUESTS: '1', CODELY_AI_ENFORCE_LIMITS: 'false' }, client: fakeClient({ stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify(good()) }] }) });
  await open.run('generate', { prompt: 'a blue button' }, undefined, 'member-a');
  await open.run('generate', { prompt: 'a red button' }, undefined, 'member-a');
  assert.equal(open.status('member-a').usage.enforced, false);
  assert.equal(open.status('member-a').usage.requests, 2);

  const aborted = new AbortController(); aborted.abort();
  await assert.rejects(open.run('generate', { prompt: 'a green button' }, aborted.signal, 'member-b'), function (e) { return e.name === 'AbortError'; });
  assert.equal(open.status('member-b').usage.requests, 0);

  const failed = createProvider({ env: { CODELY_AI_PROVIDER: 'anthropic' }, client: { messages: { stream: function () { return { finalMessage: function () { return Promise.reject(new Error('provider unavailable')); } }; } } } });
  await assert.rejects(failed.run('generate', { prompt: 'a blue button' }, undefined, 'member-a'), /provider unavailable/);
  assert.equal(failed.status('member-a').usage.requests, 1);
  assert.equal(failed.status('member-a').usage.failed, 1);
  assert.equal(failed.status('member-a').usage.succeeded, 0);
});
