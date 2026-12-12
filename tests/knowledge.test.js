'use strict';
/* Codely Knowledge Core, agent tools and orchestrator (evaluation scenarios that need no model). */
const test = require('node:test'), assert = require('node:assert/strict');
const path = require('path'), fs = require('fs');
const { buildKnowledge } = require(path.join(__dirname, '..', 'server', 'knowledge', 'core.js'));
const { loadRegistry } = require(path.join(__dirname, '..', 'tools', 'lib', 'registry.js'));
const Tools = require(path.join(__dirname, '..', 'server', 'ai', 'tools.js'));
const Agent = require(path.join(__dirname, '..', 'server', 'ai', 'agent.js'));
const { createProvider } = require(path.join(__dirname, '..', 'server', 'ai-provider.js'));
const Resources = require(path.join(__dirname, '..', 'server', 'knowledge', 'resources.js'));
const C2050 = require(path.join(__dirname, '..', 'core', 'c2050.js'));

const root = path.join(__dirname, '..');
const k = buildKnowledge(root);
const fixedKnowledge = { get: function () { return k; } };

test('knowledge matches the real registry and holds no secrets', function () {
  assert.equal(k.stats.components, loadRegistry(root).recipes.length);
  assert.equal(k.categories.reduce(function (s, c) { return s + c.count; }, 0), k.stats.components);
  const meta = JSON.stringify(k.components) + JSON.stringify(k.docs) + JSON.stringify(k.resources);
  assert.ok(!/API_KEY|sk-[a-z0-9]{10}/i.test(meta));
  assert.ok(k.docs.some(function (d) { return d.kind === 'lesson'; }));
});

test('generated Knowledge inventory matches every currently approved eligible record', function () {
  const generated = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'knowledge-index.json'), 'utf8'));
  assert.equal(generated.stats.components, k.stats.components);
  assert.equal(generated.stats.categories, k.stats.categories);
  assert.equal(generated.stats.prompts, k.stats.prompts);
  assert.equal(generated.stats.resources, k.stats.resources);
  assert.deepEqual(generated.components.map(function (x) { return x.id; }).sort(), k.components.map(function (x) { return x.id; }).sort());
  assert.deepEqual(generated.prompts.map(function (x) { return x.id; }).sort(), k.prompts.map(function (x) { return x.id; }).sort());
  assert.deepEqual(generated.resources.map(function (x) { return x.key; }).sort(), k.resources.map(function (x) { return x.key; }).sort());
  assert.ok(generated.docs.every(function (x) { return /^[a-f0-9]{16}$/.test(x.hash); }), 'every indexed document has a content hash for invalidation');
  assert.equal(Object.values(k.stats.resourceTypes).reduce(function (sum, count) { return sum + count; }, 0), k.stats.resources);
  assert.equal(k.stats.resourceTypes.component, k.stats.components, 'recipes and component resources are counted separately but reconcile exactly');
});

test('approved resource registry is typed, connected and includes complete Codely 2050 records', function () {
  assert.equal(k.stats.resourceTypes.component, k.stats.components);
  assert.equal(k.stats.resourceTypes['smart-block'], 4);
  assert.ok(k.stats.resourceTypes['website-kit'] >= 1);
  assert.ok(k.stats.resourceTypes['funnel-kit'] >= 1);
  assert.ok(k.stats.resourceTypes.shader >= 1);
  assert.ok(k.stats.resourceTypes['3d-scene'] >= 1);
  assert.equal(Object.keys(k.resourceByKey).length, k.resources.length);
  k.resources.forEach(function (resource) {
    assert.ok(!/^\.data|^\.env|factory\/drafts/.test(resource.source));
    resource.relations.forEach(function (relation) { assert.ok(k.resourceByKey[relation.target], resource.key + ' -> ' + relation.target); });
  });
  ['kinetic-type', 'depth-map', 'sound-garden', 'topology'].forEach(function (id) {
    const resource = k.resourceByKey['template:' + id];
    assert.ok(resource, id + ' is available as an approved blueprint resource');
    assert.equal(resource.status, 'blueprint');
    assert.match(resource.limitations.join(' '), /specification only; no live demo source/i);
  });
  assert.equal(k.resourceDiagnostics.length, 0, JSON.stringify(k.resourceDiagnostics));
});

test('completed Codely 2050 experiences preview and export as accessible responsive blueprints', function () {
  const loaded = Resources.loadC2050(root), ids = ['kinetic-type', 'depth-map', 'sound-garden', 'topology'];
  const requiredRenderers = { 'kinetic-type': ['css'], 'depth-map': ['css'], 'sound-garden': ['svg', 'webaudio'], topology: ['svg'] };
  const validation = C2050.validate(loaded.universes, loaded.experiences, {});
  ids.forEach(function (id) {
    const experience = loaded.experiences.find(function (item) { return item.id === id; });
    assert.ok(experience, id + ' source definition exists');
    const universe = loaded.universes.find(function (item) { return item.id === experience.universe; });
    assert.ok(universe, id + ' uses a known creative universe');
    assert.equal(validation.some(function (message) { return message.indexOf('experience ' + id + ':') === 0; }), false, validation.join('\n'));
    assert.ok(experience.sections.length >= 4, id + ' has a complete section sequence');
    assert.equal(new Set(experience.sections.map(function (section) { return section.name; })).size, experience.sections.length, id + ' section names are unique');
    experience.sections.forEach(function (section) {
      ['name', 'content', 'layout', 'visuals', 'motion', 'interaction', 'responsive'].forEach(function (field) {
        assert.ok(typeof section[field] === 'string' && section[field].trim(), id + ' ' + section.name + ' has ' + field);
      });
    });
    assert.match(experience.motion.reduced, /static|no |remove|instant|disabled/i);
    assert.ok(experience.a11y.some(function (item) { return /reduced motion/i.test(item); }));
    requiredRenderers[id].forEach(function (renderer) { assert.ok(experience.render.indexOf(renderer) !== -1, id + ' declares ' + renderer); });
    const summary = C2050.summary(experience);
    const preview = C2050.conceptSVG(summary, universe.motif);
    assert.match(preview, /^<svg/);
    assert.match(preview, /aria-label="Concept preview of/);
    const prompt = C2050.compile(experience, universe, { framework: 'html' });
    experience.sections.forEach(function (section) { assert.match(prompt, new RegExp(section.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))); });
    assert.match(prompt, /Reduced motion/);
    const blueprint = C2050.blueprintJSON(experience, universe, { framework: 'html' });
    assert.equal(blueprint.source.id, id);
    assert.equal(blueprint.source.blueprintVersion, 2);
    assert.equal(blueprint.blueprint.sections.length, experience.sections.length);
    assert.equal(blueprint.blueprint.status, 'prompt');
  });
});

test('eval: resource search and relationship tools return honest approved records', function () {
  const search = Tools.runTool(k, 'searchResources', { query: 'lime violet gradient', type: 'gradient' });
  assert.equal(search.results[0].key, 'gradient:codely-lime-violet');
  const kit = Tools.runTool(k, 'getResourceDetails', { key: 'website-kit:platform-engine-demo' });
  assert.ok(kit.capabilities.indexOf('standalone HTML export') !== -1);
  assert.ok(kit.limitations.some(function (item) { return /React or Next/.test(item); }));
  const related = Tools.runTool(k, 'getRelatedResources', { key: 'smart-block:codely-hero' });
  assert.ok(related.results.some(function (item) { return item.resource.key === 'gradient:codely-lime-violet'; }));
  const shader = Tools.runTool(k, 'searchResources', { query: 'shader', type: 'shader', limit: 1 }).results[0];
  assert.equal(shader.status, 'blueprint');
  assert.match(Tools.runTool(k, 'getResourceDetails', { key: shader.key }).limitations.join(' '), /no executable shader source/i);
  assert.match(Tools.runTool(k, 'getResourceDetails', { key: 'shader:not-real' }).error, /No approved Codely resource/);
});

test('eval: actual component count and categories come from the registry with no model', async function () {
  const p = createProvider({ env: { CODELY_AI_PROVIDER: 'none' }, knowledge: fixedKnowledge });
  const ev = [];
  const out = await p.chat({ messages: [{ role: 'user', content: 'How many components do you have?' }] }, function (e) { ev.push(e); });
  assert.ok(out.instant);
  assert.ok(out.text.includes('**' + k.stats.components + ' published components**'));
  const cats = await p.chat({ messages: [{ role: 'user', content: 'what categories are there?' }] }, function () {});
  assert.ok(cats.text.includes(k.categories.length + ' categories'));
  assert.equal(p.status().usage.instantAnswers, 2);
  await assert.rejects(p.chat({ messages: [{ role: 'user', content: 'make me a hero section' }] }, function () {}), function (e) { return e.status === 503; });
});

test('eval: search by category and style returns real components', function () {
  const r = Tools.runTool(k, 'searchComponents', { query: 'pricing card' });
  assert.ok(r.results.length > 0);
  r.results.forEach(function (c) { assert.ok(k.byId[c.id]); assert.equal(c.href, '#component/' + c.id); });
  const anim = Tools.runTool(k, 'searchComponents', { query: 'button', animated: true, limit: 5 });
  anim.results.forEach(function (c) { assert.ok(k.byId[c.id].isAnimation); });
  const tw = Tools.runTool(k, 'searchComponents', { query: 'button', framework: 'tailwind' });
  tw.results.forEach(function (c) { assert.ok(c.frameworks.indexOf('tailwind') !== -1); });
});

test('eval: components that do not exist are reported as not found', function () {
  assert.match(Tools.runTool(k, 'getComponentDetails', { id: 'quantum-hologram-unicorn' }).error, /No published Codely component/);
  const links = Agent.linkedComponents(k, '[A](#component/' + k.components[0].id + ') [B](#component/made-up-thing)');
  assert.deepEqual(links.valid, [k.components[0].id]);
  assert.deepEqual(links.invalid, ['made-up-thing']);
});

test('eval: real source code is returned and bounded', function () {
  const id = k.components[0].id;
  const s = Tools.runTool(k, 'getComponentSource', { id: id, part: 'html' });
  assert.equal(s.html, k.sources[id].html);
  assert.ok(!('css' in s));
  const big = k.components.slice().sort(function (a, b) { return (b.size.html + b.size.css + b.size.js) - (a.size.html + a.size.css + a.size.js); })[0];
  const all = Tools.runTool(k, 'getComponentSource', { id: big.id });
  assert.ok((all.html + all.css + all.js).length <= 12200);
});

test('eval: invalid tool arguments and unknown tools are rejected, never executed', function () {
  assert.match(Tools.runTool(k, 'searchComponents', {}).error, /missing query/);
  assert.match(Tools.runTool(k, 'searchComponents', { query: 'x', limit: 999 }).error, /out of range/);
  assert.match(Tools.runTool(k, 'searchComponents', { query: 'x', framework: 'cobol' }).error, /must be one of/);
  assert.match(Tools.runTool(k, 'searchResources', { query: 'x', type: 'imaginary' }).error, /must be one of/);
  assert.match(Tools.runTool(k, 'searchComponents', { query: 'x', admin: true }).error, /unknown argument/);
  assert.match(Tools.runTool(k, 'deleteComponent', { id: 'x' }).error, /Unknown tool/);
  assert.match(Tools.runTool(k, 'getComponentDetails', '{not json').error, /not valid JSON/);
  assert.ok(Tools.TOOLS.every(function (t) { return !/save|delete|publish|approve|deploy|write/i.test(t.name); }), 'all agent tools are read-only');
});

test('orchestrator runs tools in a bounded loop and reports sources', async function () {
  const id = k.components[0].id;
  let calls = 0;
  const adapter = {
    id: 'fake', name: 'Fake', model: 'fake-1',
    turn: async function (req, onDelta) {
      calls++;
      if (calls === 1) return { text: '', toolCalls: [{ id: 'c1', name: 'getComponentDetails', args: { id: id } }], raw: {}, usage: { inputTokens: 10, outputTokens: 2 } };
      const toolMsg = req.messages[req.messages.length - 1];
      assert.equal(toolMsg.role, 'tool');
      assert.equal(toolMsg.results[0].content.id, id);
      onDelta('Use [it](#component/' + id + ').');
      return { text: 'Use [it](#component/' + id + ').', toolCalls: [], raw: {}, usage: { inputTokens: 20, outputTokens: 5 } };
    }
  };
  const ev = [];
  const out = await Agent.chat(adapter, k, { messages: [{ role: 'user', content: 'tell me about it' }] }, function (e) { ev.push(e); });
  assert.equal(calls, 2);
  assert.deepEqual(out.toolsUsed, ['getComponentDetails']);
  assert.equal(out.usage.inputTokens, 30);
  assert.ok(ev.some(function (e) { return e.t === 'tool' && e.name === 'getComponentDetails'; }));
  assert.equal(ev.filter(function (e) { return e.t === 'sources'; })[0].components[0].id, id);

  let loops = 0;
  const greedy = { id: 'g', name: 'G', model: 'g', turn: async function (req) { loops++; return { text: '', toolCalls: req.tools ? [{ id: 'x' + loops, name: 'listCategories', args: {} }] : [], raw: {} }; } };
  await Agent.chat(greedy, k, { messages: [{ role: 'user', content: 'loop forever' }] }, function () {});
  assert.equal(loops, Agent.MAX_ROUNDS + 1, 'tool loop is bounded');
});

test('orchestrator stops deterministic and late provider results after cancellation', async function () {
  const early = new AbortController(), earlyEvents = []; early.abort();
  await assert.rejects(Agent.chat(null, k, { messages: [{ role: 'user', content: 'How many components?' }] }, function (event) { earlyEvents.push(event); }, early.signal), function (error) { return error.name === 'AbortError' && error.status === 499; });
  assert.equal(earlyEvents.length, 0);

  const late = new AbortController(), lateEvents = [];
  const adapter = { name: 'Fake', model: 'fake', turn: async function (request, onDelta) { late.abort(); onDelta('too late'); return { text: 'too late', toolCalls: [], raw: {}, usage: { inputTokens: 1, outputTokens: 1 } }; } };
  await assert.rejects(Agent.chat(adapter, k, { messages: [{ role: 'user', content: 'Help with this layout' }] }, function (event) { lateEvents.push(event); }, late.signal), function (error) { return error.name === 'AbortError' && error.status === 499; });
  assert.equal(lateEvents.some(function (event) { return event.t === 'delta' || event.t === 'sources' || event.stage === 'complete'; }), false);

  const beforeDispatch = new AbortController(), dispatchEvents = [], originalRunTool = Tools.runTool;
  let dispatches = 0;
  const toolAdapter = { name: 'Fake', model: 'fake', turn: async function () { await Promise.resolve(); return { text: '', toolCalls: [{ id: 'late-1', name: 'listCategories', args: {} }, { id: 'late-2', name: 'getLibraryStats', args: {} }], raw: {} }; } };
  Tools.runTool = function () { dispatches++; return originalRunTool.apply(Tools, arguments); };
  try {
    await assert.rejects(Agent.chat(toolAdapter, k, { mode: 'auto', messages: [{ role: 'user', content: 'Help me choose components for a layout' }] }, function (event) {
      dispatchEvents.push(event);
      if (event.stage === 'tools') beforeDispatch.abort();
    }, beforeDispatch.signal), function (error) { return error.name === 'AbortError' && error.status === 499; });
  } finally { Tools.runTool = originalRunTool; }
  assert.equal(dispatchEvents.filter(function (event) { return event.t === 'tool'; }).length, 0, 'no tool event is emitted after cancellation');
  assert.equal(dispatches, 0, 'no tool is dispatched after cancellation');
});

test('daily request cap is enforced', async function () {
  const enc = new TextEncoder();
  const fakeFetch = function () { return Promise.resolve({ ok: true, status: 200, body: { [Symbol.asyncIterator]: async function* () { yield enc.encode('data: ' + JSON.stringify({ candidates: [{ content: { parts: [{ text: 'ok' }] }, finishReason: 'STOP' }] }) + '\n\n'); } } }); };
  const p = createProvider({ env: { GEMINI_API_KEY: 'k', CODELY_AI_DAILY_REQUESTS: '1' }, fetch: fakeFetch, knowledge: fixedKnowledge });
  await p.chat({ messages: [{ role: 'user', content: 'hello there' }] }, function () {});
  await assert.rejects(p.chat({ messages: [{ role: 'user', content: 'hello again' }] }, function () {}), function (e) { return e.status === 429; });
  assert.equal(p.status().usage.requests, 1);
});

test('orchestrator rejects oversized and mode-forbidden tool calls and caps cumulative execution', async function () {
  const input = { messages: [{ role: 'user', content: 'Recommend a useful component' }], mode: 'guide' };
  function call(i) { return { id: 'c' + i, name: 'listCategories', args: {} }; }
  const events = [];
  const over = { name: 'Fake', model: 'fake', turn: async function () { return { text: '', toolCalls: Array.from({ length: Agent.MAX_TOOL_CALLS + 1 }, function (_, i) { return call(i); }), raw: {} }; } };
  await assert.rejects(Agent.chat(over, k, input, function (e) { events.push(e); }), /too many tool calls/);
  assert.equal(events.filter(function (e) { return e.t === 'tool'; }).length, 0);
  const forbidden = { name: 'Fake', model: 'fake', turn: async function () { return { text: '', toolCalls: [{ id: 'bad', name: 'getComponentSource', args: { id: k.components[0].id } }], raw: {} }; } };
  await assert.rejects(Agent.chat(forbidden, k, input, function () {}), /not available in this mode/);
  let rounds = 0;
  const bounded = { name: 'Fake', model: 'fake', turn: async function (req) {
    rounds++;
    return { text: '', toolCalls: req.tools ? Array.from({ length: 3 }, function (_, i) { return call(rounds * 3 + i); }) : [], raw: {} };
  } };
  const out = await Agent.chat(bounded, k, input, function () {});
  assert.equal(out.toolsUsed.length, Agent.MAX_TOOL_CALLS);
  assert.equal(rounds, 3);
});
