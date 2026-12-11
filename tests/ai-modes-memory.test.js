'use strict';
/* Codely AI modes (Phase 6) and memory (Phase 7). No model needed: a scripted adapter records what it receives. */
const test = require('node:test'), assert = require('node:assert/strict');
const path = require('path');
const { buildKnowledge } = require(path.join(__dirname, '..', 'server', 'knowledge', 'core.js'));
const Agent = require(path.join(__dirname, '..', 'server', 'ai', 'agent.js'));
const Modes = require(path.join(__dirname, '..', 'server', 'ai', 'modes.js'));
const Memory = require(path.join(__dirname, '..', 'core', 'agent-memory.js'));

const k = buildKnowledge(path.join(__dirname, '..'));

function recorder() {
  const seen = [];
  return { seen: seen, adapter: { id: 'fake', name: 'Fake', model: 'fake-1', turn: async function (req, onDelta) { seen.push(req); onDelta('ok'); return { text: 'ok', toolCalls: [], raw: null, usage: { inputTokens: 1, outputTokens: 1 } }; } } };
}

test('ten modes, each with instructions and only real tools', function () {
  assert.equal(Modes.MODES.length, 10);
  const ids = Modes.MODES.map(function (m) { return m.id; });
  ['guide', 'designer', 'developer', 'animator', 'remix', 'architect', 'debugger', 'tutor', 'prompter', 'reviewer'].forEach(function (id) { assert.ok(ids.includes(id), id); });
  Modes.MODES.forEach(function (m) { assert.ok(m.instructions.length > 40); assert.ok(m.tools.length > 0); });
  assert.ok(Modes.BY_ID.developer.tools.includes('getComponentSource'));
  assert.ok(!Modes.BY_ID.guide.tools.includes('getComponentSource'));
  assert.ok(Modes.BY_ID.prompter.tools.includes('customizePrompt'));
  assert.ok(!Modes.BY_ID.prompter.tools.includes('getComponentSource'));
});

test('auto mode picks a sensible specialist', function () {
  assert.equal(Modes.detect('my button is broken and shows an error').id, 'debugger');
  assert.equal(Modes.detect('plan a full website for my coffee shop').id, 'architect');
  assert.equal(Modes.detect('add a fade animation on scroll').id, 'animator');
  assert.equal(Modes.detect('explain what flexbox is').id, 'tutor');
  assert.equal(Modes.detect('pick a color palette for a modern brand').id, 'designer');
  assert.equal(Modes.detect('hello').id, 'guide');
  assert.equal(Modes.resolve('reviewer', 'my button is broken').mode.id, 'reviewer');
});

test('the chosen mode reaches the model and is reported', async function () {
  const r = recorder(), ev = [];
  const out = await Agent.chat(r.adapter, k, { messages: [{ role: 'user', content: 'review my pricing card for accessibility' }], mode: 'auto' }, function (e) { ev.push(e); });
  assert.equal(out.mode, 'reviewer');
  assert.ok(r.seen[0].system.includes('Active mode: Codely Reviewer'));
  assert.ok(ev.some(function (e) { return e.t === 'mode' && e.id === 'reviewer' && e.auto; }));
  /* tools offered are a subset of the real tools */
  const real = require(path.join(__dirname, '..', 'server', 'ai', 'tools.js')).TOOLS.map(function (t) { return t.name; });
  r.seen[0].tools.forEach(function (t) { assert.ok(real.includes(t.name), t.name); });
});

test('unknown modes are rejected', function () {
  assert.throws(function () { Agent.checkInput({ messages: [{ role: 'user', content: 'hi' }], mode: 'admin' }); }, /Unknown mode/);
});

test('memory notes and the open component reach the system prompt, bounded', async function () {
  const r = recorder();
  const id = k.components[0].id;
  const notes = []; for (let i = 0; i < 30; i++) notes.push('note ' + i + ' ' + 'x'.repeat(400));
  await Agent.chat(r.adapter, k, { messages: [{ role: 'user', content: 'make this component darker' }], memory: ['I build on Systeme.io'].concat(notes), context: { component: id } }, function () {});
  const sys = r.seen[0].system;
  assert.ok(sys.includes('- I build on Systeme.io'));
  assert.ok(sys.includes('looking at this component right now: ID ' + id));
  assert.equal((sys.match(/^- note /gm) || []).length, 19);
  assert.ok(!sys.includes('x'.repeat(300)));
  const bad = Agent.checkInput({ messages: [{ role: 'user', content: 'hi' }], context: { component: '../../etc/passwd' } });
  assert.equal(bad.context.component, '');
});

test('authorized Project Brain context reaches the model as bounded private data', async function () {
  const r = recorder();
  await Agent.chat(r.adapter, k, { messages: [{ role: 'user', content: 'suggest a hero' }], projectBrain: { revision: 7, text: 'AUTHORIZED PRIVATE PROJECT CONTEXT:\nBrand: Northstar\nAudience: founders' } }, function () {});
  assert.ok(r.seen[0].system.includes('Brand: Northstar'));
  assert.ok(r.seen[0].system.includes('private user data'));
  const checked = Agent.checkInput({ messages: [{ role: 'user', content: 'hi' }], projectBrain: { revision: 1, text: 'x'.repeat(9000) } });
  assert.ok(checked.projectBrain.text.length <= 8001);
});

function fakeStorage() { const m = {}; return { getItem: function (key) { return key in m ? m[key] : null; }, setItem: function (key, v) { m[key] = String(v); } }; }

test('memory: add, edit, delete, clear, switch off; persists', function () {
  const st = fakeStorage();
  const mem = Memory.createMemory(st);
  const n = mem.add('I like dark minimal designs');
  assert.deepEqual(mem.forChat(), ['I like dark minimal designs']);
  mem.update(n.id, 'I like light minimal designs');
  assert.deepEqual(Memory.createMemory(st).forChat(), ['I like light minimal designs']);
  mem.setEnabled(false);
  assert.deepEqual(mem.forChat(), []);
  assert.equal(Memory.createMemory(st).enabled(), false);
  mem.remove(n.id);
  assert.equal(mem.list().length, 0);
  mem.add('a'); mem.add('b'); mem.clear();
  assert.equal(Memory.createMemory(st).list().length, 0);
});

test('memory refuses secrets, duplicates and overflow', function () {
  const mem = Memory.createMemory(fakeStorage());
  assert.throws(function () { mem.add('my password is hunter2'); }, /will not remember secrets/);
  assert.throws(function () { mem.add('key sk-abcdefghijklmnop1234'); }, /secrets/);
  assert.throws(function () { mem.add('AIzaSyA1234567890abcdefghijklmnop'); }, /secrets/);
  assert.throws(function () { mem.add('4111 1111 1111 1111'); }, /secrets/);
  assert.throws(function () { mem.add('   '); }, /Write something/);
  assert.throws(function () { mem.add('y'.repeat(300)); }, /under 240/);
  mem.add('Uses Webflow');
  assert.throws(function () { mem.add('uses webflow'); }, /already/);
  for (let i = 0; i < Memory.MAX_NOTES - 1; i++) mem.add('note ' + i);
  assert.throws(function () { mem.add('one more'); }, /up to 20/);
});
