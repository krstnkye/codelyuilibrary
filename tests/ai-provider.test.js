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

test('durable usage repositories reserve before dispatch and finalize successful hosted work', async function () {
  const calls = [], accountId = '11111111-1111-4111-8111-111111111111', requestId = '22222222-2222-4222-8222-222222222222';
  const usageRepository = {
    reserve: async function (owner, input) { calls.push(['reserve', owner, input]); return { accepted: true, duplicate: false }; },
    commit: async function (owner, id, input) { calls.push(['commit', owner, id, input]); return { status: 'committed' }; },
    release: async function (owner, id, failed) { calls.push(['release', owner, id, failed]); return { status: failed ? 'failed' : 'released' }; },
    summary: async function (owner) { calls.push(['summary', owner]); return { day: '2026-12-14', used: 1, reserved: 0, committed: 1 }; }
  };
  const p = createProvider({ env: { CODELY_AI_PROVIDER: 'anthropic', CODELY_AI_ACCOUNT_DAILY_REQUESTS: '7', CODELY_AI_DAILY_REQUESTS: '70' }, client: fakeClient({ stop_reason: 'end_turn', usage: { input_tokens: 12, output_tokens: 8 }, content: [{ type: 'text', text: JSON.stringify(good()) }] }), usageRepository: usageRepository });
  const result = await p.run('generate', { prompt: 'a blue button' }, undefined, accountId, requestId);
  assert.equal(result.title, 'Blue button');
  assert.equal(calls[0][0], 'reserve'); assert.equal(calls[0][1], accountId);
  assert.equal(calls[0][2].requestId, requestId); assert.equal(calls[0][2].surface, 'ai-studio');
  assert.equal(calls[0][2].requestUnits, 1); assert.equal(calls[0][2].accountDailyLimit, 7); assert.equal(calls[0][2].serverDailyLimit, 70);
  assert.ok(Number.isFinite(new Date(calls[0][2].abandonBefore).getTime()));
  assert.equal(calls[1][0], 'commit');
  assert.equal(calls[1][1], accountId);
  assert.equal(calls[1][2], requestId);
  assert.equal(calls[1][3].provider, 'anthropic');
  const status = await p.statusAsync(accountId);
  assert.equal(status.usage.durable, true);
  assert.equal(status.usage.requests, 1);
  assert.equal(status.usage.committed, 1);
  assert.equal(status.usage.resets, 'midnight UTC');
});

test('durable usage releases failed work and refuses duplicate request dispatch', async function () {
  const accountId = '33333333-3333-4333-8333-333333333333', requestId = '44444444-4444-4444-8444-444444444444', released = [];
  const failedRepository = {
    reserve: async function () { return { accepted: true, duplicate: false }; },
    commit: async function () { throw new Error('commit should not run'); },
    release: async function (owner, id, failed) { released.push([owner, id, failed]); },
    summary: async function () { return { day: '2026-12-14', used: 1, reserved: 0, committed: 0 }; }
  };
  const failed = createProvider({ env: { CODELY_AI_PROVIDER: 'anthropic' }, client: { messages: { stream: function () { return { finalMessage: function () { return Promise.reject(new Error('provider unavailable')); } }; } } }, usageRepository: failedRepository });
  await assert.rejects(failed.run('generate', { prompt: 'a blue button' }, undefined, accountId, requestId), /provider unavailable/);
  assert.deepEqual(released, [[accountId, requestId, true]]);

  let providerCalls = 0;
  const duplicate = createProvider({ env: { CODELY_AI_PROVIDER: 'anthropic' }, client: { messages: { stream: function () { providerCalls++; return fakeClient({}).messages.stream(); } } }, usageRepository: {
    reserve: async function () { return { accepted: true, duplicate: true, usage: { status: 'committed' } }; },
    commit: async function () {}, release: async function () {}, summary: async function () { return { day: '2026-12-14', used: 1, reserved: 0, committed: 1 }; }
  } });
  await assert.rejects(duplicate.run('generate', { prompt: 'a blue button' }, undefined, accountId, requestId), function (error) { return error.status === 409 && error.code === 'duplicate_ai_request'; });
  assert.equal(providerCalls, 0, 'a duplicate request id cannot dispatch provider work again');
});

test('durable idempotency stores results before charging and safely replays without provider dispatch', async function () {
  const accountId = '55555555-5555-4555-8555-555555555555', requestId = '66666666-6666-4666-8666-666666666666', calls = [];
  let saved = null, providerCalls = 0;
  const usageRepository = {
    reserve: async function (owner, input) { calls.push('reserve'); return { accepted: true, duplicate: false, recovered: !!input.recoverDuplicate }; },
    commit: async function () { calls.push('commit'); return { status: 'committed' }; },
    release: async function () { calls.push('release'); },
    summary: async function () { return { day: '2026-12-14', used: 1, reserved: 0, committed: 1 }; }
  };
  const idempotencyRepository = {
    claim: async function () { calls.push('claim'); return saved ? { state: 'replay', responseStatus: 200, responseBody: saved } : { state: 'claimed', recovered: false }; },
    markDispatched: async function () { calls.push('dispatch'); return true; },
    complete: async function (owner, operation, key, status, body) { calls.push('store'); saved = body; return true; },
    fail: async function () { calls.push('fail'); return true; }
  };
  const client = { messages: { stream: function () { providerCalls += 1; return fakeClient({ stop_reason: 'end_turn', usage: { input_tokens: 3, output_tokens: 4 }, content: [{ type: 'text', text: JSON.stringify(good()) }] }).messages.stream(); } } };
  const p = createProvider({ env: { CODELY_AI_PROVIDER: 'anthropic' }, client: client, usageRepository: usageRepository, idempotencyRepository: idempotencyRepository });
  const first = await p.run('generate', { prompt: 'a blue button' }, undefined, accountId, requestId);
  const replay = await p.run('generate', { prompt: 'a blue button' }, undefined, accountId, requestId);
  assert.equal(first.title, 'Blue button'); assert.deepEqual(replay, first); assert.equal(providerCalls, 1);
  assert.ok(calls.indexOf('store') < calls.indexOf('commit'), 'recoverable result is stored before usage finalization');
  assert.equal(calls.filter(function (call) { return call === 'reserve'; }).length, 1);
  assert.equal(calls.filter(function (call) { return call === 'commit'; }).length, 2, 'replay reconciles a stranded reservation safely');
});

test('ambiguous durable requests are never redispatched', async function () {
  let providerCalls = 0;
  const p = createProvider({ env: { CODELY_AI_PROVIDER: 'anthropic' }, client: { messages: { stream: function () { providerCalls += 1; return fakeClient({}).messages.stream(); } } }, usageRepository: {}, idempotencyRepository: {
    claim: async function () { return { state: 'ambiguous', dispatchedAt: '2026-12-14T00:00:00.000Z' }; }
  } });
  await assert.rejects(p.run('generate', { prompt: 'a blue button' }, undefined, '77777777-7777-4777-8777-777777777777', '88888888-8888-4888-8888-888888888888'), function (error) { return error.status === 409 && error.code === 'ai_request_ambiguous'; });
  assert.equal(providerCalls, 0);
});

test('selected components are grounded from the approved registry with variant-safe provenance', async function () {
  const seen = [], response = good();
  response.variants = [{ title: 'Alternate', code: { html: '<button type="button">Alternate</button>', css: '', js: '' } }];
  const p = createProvider({ client: fakeClient({ stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify(response) }] }, seen) });
  const k = p.knowledge.get(), component = k.components[0], source = k.sources[component.id];
  const r = await p.run('remix', { componentId: component.id, resourceKey: 'component:' + component.id, html: '<script>untrusted override</script>' }, undefined, 'member-a');
  assert.ok(seen[0].messages[0].content.includes(source.html.slice(0, 40)), 'actual approved implementation source reaches the provider');
  assert.ok(!seen[0].messages[0].content.includes('untrusted override'), 'browser source cannot override an anchored resource');
  assert.equal(r.source.resourceKey, 'component:' + component.id);
  assert.equal(r.source.implementationHash, component.hash);
  assert.match(r.source.outputHash, /^[a-f0-9]{16}$/);
  assert.equal(r.variants[0].source.componentId, component.id);
  assert.equal(r.variants[0].source.variant, 'generated-1');

  await assert.rejects(p.run('remix', { componentId: 'missing-component' }, undefined, 'member-b'), function (e) { return e.status === 400 && /not an approved/.test(e.message); });
  await assert.rejects(p.run('remix', { componentId: component.id, resourceKey: 'component:another-id' }, undefined, 'member-b'), /do not match/);
  const noTailwind = k.components.find(function (item) { return item.frameworks.indexOf('tailwind') === -1; });
  await assert.rejects(p.run('convert', { componentId: noTailwind.id, target: 'tailwind' }, undefined, 'member-b'), /does not support/);
  assert.equal(p.status('member-b').usage.requests, 0, 'rejected anchors do not consume hosted allowance');
});

test('hosted results cannot fabricate provenance or framework compatibility', async function () {
  const fabricated = good(); fabricated.source = { componentId: 'made-up', resourceKey: 'component:made-up' };
  const p = createProvider({ client: fakeClient({ stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify(fabricated) }] }) });
  const r = await p.run('generate', { prompt: 'a blue button', framework: 'html' }, undefined, 'member-a');
  assert.equal(r.source, undefined);
  const mismatch = good(); mismatch.framework = 'html';
  const bad = createProvider({ client: fakeClient({ stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify(mismatch) }] }) });
  await assert.rejects(bad.run('generate', { prompt: 'a blue button', framework: 'react' }, undefined, 'member-a'), function (e) { return e.status === 502 && /requires react/.test(e.message); });
});
