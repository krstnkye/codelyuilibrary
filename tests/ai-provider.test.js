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
