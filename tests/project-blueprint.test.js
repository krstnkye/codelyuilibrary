'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const Blueprint = require('../core/project-blueprint.js');
const Creator = require('../core/creator.js');
const Kits = require('../content/creative-kits.js');
const registry = require('../data/component-registry.json');
const { build } = require('../tools/professional-workflows/build-package.js');

const brief = { name: 'Ledgerline', scenario: 'saas-app', idea: 'Expense approvals', goals: ['PLAN-ONLY-MARKER 200 sign-ups'], audience: ['Finance leads'], mustHave: ['Approval queue'], publicSummary: 'Approve expenses in minutes.' };

test('blueprint covers every required planning section', function () {
  const bp = Blueprint.create(brief, { components: registry.components });
  ['objectives', 'audience', 'sitemap', 'hierarchy', 'features', 'journeys', 'designDirection', 'responsive', 'dataRequirements', 'integrations', 'accessibility', 'implementation', 'testing', 'export'].forEach(function (key) { assert.ok(bp[key], key); });
  assert.equal(bp.kind, 'planning-document');
  assert.ok(bp.sitemap.length >= 3);
});

test('every scenario has a valid kit reference and status vocabulary', function () {
  Object.keys(Blueprint.SCENARIOS).forEach(function (id) {
    const sc = Blueprint.SCENARIOS[id];
    if (sc.kit) assert.ok(Kits.byId(sc.kit), id + ' kit ' + sc.kit);
    sc.features.forEach(function (f) { assert.ok(Blueprint.STATUS[f.status], id + ': ' + f.status); });
    sc.pages.forEach(function (p) { p.sections.forEach(function (s) { assert.ok(Blueprint.SECTION_CATEGORIES[s], id + ' section ' + s); }); });
  });
  assert.equal(Blueprint.readinessMatrix().length, 12);
});

test('component recommendations exist in the registry and section categories are real', function () {
  const ids = new Set(registry.components.map(function (c) { return c.id; })), cats = new Set(registry.categories.map(function (c) { return c.id; }));
  Object.values(Blueprint.SECTION_CATEGORIES).forEach(function (list) { list.forEach(function (c) { assert.ok(cats.has(c), 'category ' + c); }); });
  const bp = Blueprint.create(brief, { components: registry.components });
  bp.sitemap.forEach(function (p) { p.components.forEach(function (s) { s.components.forEach(function (c) { assert.ok(ids.has(c.id), c.id); }); }); });
});

test('requested features that Codely cannot build are marked for implementation, not claimed', function () {
  const bp = Blueprint.create(brief, {});
  const f = bp.features.find(function (x) { return x.name === 'Approval queue'; });
  assert.equal(f.status, 'agent');
  assert.ok(bp.features.some(function (x) { return x.status === 'integration'; }));
});

test('briefs with credentials are refused', function () {
  assert.throws(function () { Blueprint.create(Object.assign({}, brief, { idea: 'api_key = abcdef123456' })); }, /credential/);
  assert.throws(function () { Blueprint.create(Object.assign({}, brief, { idea: 'card 4242 4242 4242 4242' })); }, /credential/);
  assert.throws(function () { Blueprint.create(Object.assign({}, brief, { scenario: 'nope' })); }, /Unknown scenario/);
});

test('agent package refuses secrets in extra files and forbidden file names', function () {
  const bp = Blueprint.create(brief, {});
  assert.throws(function () { Blueprint.agentPackage(bp, [{ path: 'config.js', content: 'const token = "ghp_' + 'a'.repeat(30) + '"' }]); }, /Package refused/);
  assert.throws(function () { Blueprint.agentPackage(bp, [{ path: '.env', content: 'X=1' }]); }, /forbidden file/);
  const files = Blueprint.agentPackage(bp, []);
  ['README.md', 'BLUEPRINT.md', 'blueprint.json', 'IMPLEMENTATION_CHECKLIST.md', 'AGENTS.md', 'RECOVERY.md'].forEach(function (p) { assert.ok(files.some(function (f) { return f.path === p; }), p); });
});

test('planning text never reaches the generated site', function () {
  const r = build(brief);
  const html = r.files.filter(function (f) { return /^site\/.*\.html$/.test(f.path); });
  assert.ok(html.length >= 3, 'site pages');
  r.files.filter(function (f) { return /^site\//.test(f.path); }).forEach(function (f) { assert.ok(String(f.content).indexOf('PLAN-ONLY-MARKER') < 0, f.path); });
  assert.ok(r.files.some(function (f) { return f.path === 'site/agent-pack.json'; }), 'reuses the Agent Pack');
  assert.ok(html.some(function (f) { return f.content.indexOf('Approve expenses in minutes.') >= 0; }), 'public summary used');
  assert.ok(r.files.find(function (f) { return f.path === 'BLUEPRINT.md'; }).content.indexOf('PLAN-ONLY-MARKER') >= 0, 'plan keeps objectives');
});

test('creatorAnswers uses a neutral placeholder when no public summary is given', function () {
  const bp = Blueprint.create(brief, {});
  const a = Blueprint.creatorAnswers(bp);
  assert.equal(a.objective, 'Replace this line with audience-facing copy.');
  assert.ok(Creator.createFromKit('signal-saas', a));
});

test('client workspace briefs convert into blueprints', function () {
  const CW = require('../core/client-workspace.js');
  const cb = CW.normalizeBrief({ id: 'brief-1', name: 'Harbour Dental', businessObjectives: ['More booked check-ups'], targetAudiences: ['Families nearby'], requiredPages: ['Services', 'Book'], functionalRequirements: ['Online booking'], acceptanceCriteria: ['Works on phones'] });
  const brand = CW.normalizeBrand({ id: 'harbour', name: 'Harbour Dental', colors: { accent: '#1F6FEB' }, personality: ['calm'], typography: { heading: 'Fraunces', body: 'Inter' } });
  const bp = Blueprint.create(Blueprint.fromClientBrief(cb, brand, 'service-business'), {});
  assert.deepEqual(bp.objectives, ['More booked check-ups']);
  assert.ok(bp.features.some(function (f) { return f.name === 'Online booking' && f.status === 'agent'; }));
  assert.ok(bp.constraints.indexOf('Client acceptance: Works on phones') >= 0);
  assert.equal(bp.designDirection.brand.colors.accent, '#1F6FEB');
});
