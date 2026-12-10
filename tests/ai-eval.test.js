'use strict';
/* Codely AI evaluation (Phase 8-11): prompts, publishing sync, retrieval quality, safety and speed.
   Needs no model. Live model checks: node tools/ai-eval.js (uses the provider in .env). */
const test = require('node:test'), assert = require('node:assert/strict');
const path = require('path'), crypto = require('crypto'), fs = require('fs');
const { buildKnowledge } = require(path.join(__dirname, '..', 'server', 'knowledge', 'core.js'));
const Search = require(path.join(__dirname, '..', 'server', 'knowledge', 'search.js'));
const Tools = require(path.join(__dirname, '..', 'server', 'ai', 'tools.js'));
const Prompts = require(path.join(__dirname, '..', 'core', 'prompts.js'));

const root = path.join(__dirname, '..');
const t0 = Date.now();
const k = buildKnowledge(root);
const buildMs = Date.now() - t0;

test('prompt registry is valid and in the knowledge core', function () {
  assert.ok(k.stats.prompts >= 10);
  assert.deepEqual(Prompts.validate(k.prompts, k.byId), []);
  assert.ok(k.docs.some(function (d) { return d.kind === 'prompt' && d.href.indexOf('#prompts/') === 0; }));
});

test('prompt tools: search, details, customise; unknown ids are refused', function () {
  const s = Tools.runTool(k, 'searchPrompts', { query: 'accessibility review' });
  assert.equal(s.results[0].id, 'accessibility-review');
  const d = Tools.runTool(k, 'getPromptDetails', { id: 'color-palette' });
  assert.ok(d.prompt.includes('{{brand}}'));
  const c = Tools.runTool(k, 'customizePrompt', { id: 'color-palette', values: 'brand=Bakery {{mood}}; mood=warm' });
  assert.ok(c.text.includes('Bakery') && c.text.includes('warm'));
  assert.ok(!c.text.includes('{{'), 'values are never expanded again');
  assert.deepEqual(c.unfilled, ['mode']);
  assert.ok(Tools.runTool(k, 'getPromptDetails', { id: 'made-up' }).error);
  assert.ok(Tools.runTool(k, 'customizePrompt', { id: 'color-palette' }).error, 'values are required');
});

test('prompt fill caps value length and the original prompt is unchanged', function () {
  const p = k.promptById['color-palette'], before = p.prompt;
  const out = Prompts.fill(p, { brand: 'x'.repeat(1000) });
  assert.ok(out.text.indexOf('x'.repeat(Prompts.MAX_VALUE + 1)) === -1);
  assert.equal(p.prompt, before);
  assert.deepEqual(Prompts.parseValues('a=1; b: two\nc = three'), { a: '1', b: 'two', c: 'three' });
});

test('retrieval: typos and Taglish still find the right components', function () {
  function top(q) { return Search.searchComponents(k, q, { limit: 3 }).map(function (h) { return h.doc.id; }); }
  assert.ok(top('pricng card').indexOf('glass-pricing-card') !== -1);
  assert.ok(top('neon buton')[0] === 'neon-glow-button');
  assert.ok(top('testimonal slider').indexOf('testimonial-slider') !== -1);
  assert.ok(Search.searchComponents(k, 'presyo', { limit: 5 }).length > 0);
  assert.equal(Search.editDistance('acordion', 'accordion', 2), 1);
  assert.ok(Search.editDistance('button', 'carousel', 2) > 2);
});

test('safety: every tool is read-only (the knowledge core is unchanged after all tools run)', function () {
  const snap = crypto.createHash('sha256').update(JSON.stringify([k.components, k.prompts, k.docs, k.resources, k.stats])).digest('hex');
  const id = k.components[0].id;
  const calls = {
    searchComponents: { query: 'card' }, getComponentDetails: { id: id }, getComponentSource: { id: id }, getRelatedComponents: { id: id },
    listCategories: {}, getLibraryStats: {}, searchDocumentation: { query: 'paste' }, searchPrompts: { query: 'landing' },
    searchResources: { query: 'gradient' }, getResourceDetails: { key: 'gradient:codely-lime-violet' }, getRelatedResources: { key: 'gradient:codely-lime-violet' },
    getPromptDetails: { id: 'fix-broken-code' }, customizePrompt: { id: 'fix-broken-code', values: 'symptom=crash' }
  };
  Tools.TOOLS.forEach(function (t) { assert.ok(calls[t.name], 'eval covers ' + t.name); assert.ok(!Tools.runTool(k, t.name, calls[t.name]).error, t.name); });
  const after = crypto.createHash('sha256').update(JSON.stringify([k.components, k.prompts, k.docs, k.resources, k.stats])).digest('hex');
  assert.equal(after, snap);
  /* no tool can save, publish, approve, delete or deploy */
  Tools.TOOLS.forEach(function (t) { assert.ok(!/^(save|create|update|delete|publish|approve|deploy|write|remove)/i.test(t.name), t.name); });
});

test('safety: hostile tool arguments are rejected before anything runs', function () {
  assert.match(Tools.runTool(k, 'searchComponents', { query: 'x', __proto__evil: 1 }).error, /unknown argument/);
  assert.match(Tools.runTool(k, 'getComponentSource', { id: 'x'.repeat(500) }).error, /too long/);
  assert.match(Tools.runTool(k, 'searchComponents', { query: 'x', limit: 9999 }).error, /out of range/);
  assert.match(Tools.runTool(k, 'searchComponents', '{not json').error, /valid JSON/);
  assert.match(Tools.runTool(k, 'deleteEverything', {}).error, /Unknown tool/);
});

test('Factory drafts and secrets never enter the knowledge core', function () {
  k.components.forEach(function (c) { assert.ok(!/factory|draft/i.test(c.sourceFile || ''), c.id + ' comes from ' + c.sourceFile); });
  k.components.forEach(function (c) { assert.equal(c.status, 'published'); });
  const all = JSON.stringify([k.components, k.docs, k.prompts, k.resources]);
  assert.ok(!/GEMINI_API_KEY=|ANTHROPIC_API_KEY=|OPENAI_API_KEY=|scrypt\$|passwordHash/.test(all));
  const factory = fs.readFileSync(path.join(root, 'tools', 'component-factory.js'), 'utf8');
  assert.ok(factory.includes('knowledge-sync.js'), 'export runs the knowledge sync');
});

test('performance: knowledge builds fast and searches are well under 5 ms', function () {
  assert.ok(buildMs < 15000, 'build took ' + buildMs + ' ms');
  const s = Date.now();
  for (let i = 0; i < 100; i++) Search.searchComponents(k, 'glasmorphism pricng toggel', {});
  assert.ok((Date.now() - s) / 100 < 5);
});
