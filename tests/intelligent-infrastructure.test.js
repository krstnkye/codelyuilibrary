'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), crypto = require('crypto');
const Context = require('../core/project-context.js');
const AI = require('../core/ai.js'), AIContract = require('../core/ai-contract.js');
const AgentPack = require('../server/agent-pack.js');
const ProfessionalHandoff = require('../server/professional-handoff.js');
const Example = require('../examples/platform-engine-example.js');

function zipEntries(value) {
  const buffer = Buffer.from(value), files = {}; let offset = 0;
  while (offset + 30 <= buffer.length && buffer.readUInt32LE(offset) === 0x04034b50) {
    assert.equal(buffer.readUInt16LE(offset + 8), 0, 'Agent Pack ZIP uses the supported store method');
    const size = buffer.readUInt32LE(offset + 18), nameLength = buffer.readUInt16LE(offset + 26), extraLength = buffer.readUInt16LE(offset + 28);
    const nameStart = offset + 30, dataStart = nameStart + nameLength + extraLength, name = buffer.subarray(nameStart, nameStart + nameLength).toString('utf8');
    files[name] = buffer.subarray(dataStart, dataStart + size); offset = dataStart + size;
  }
  return files;
}
function sha(value) { return crypto.createHash('sha256').update(value).digest('hex'); }
function brain() { return { objectives: ['Launch a professional creative service'], design: { preferences: ['editorial spacing'] }, technical: { requirements: ['Static deployment'], constraints: ['No invented backend'] }, selectedResources: [{ key: 'smart-block:codely-hero', purpose: 'Primary hero' }], notes: ['Private client direction must stay out of a default portable pack.'] }; }

test('Project Context Composer produces bounded scoped instructions and a Design Lock', function () {
  const project = Example.websiteProject();
  const context = Context.compose(project, brain(), { task: 'edit', revision: 7, pageId: 'home', blockId: 'home-hero', request: 'Change only the hero heading.' });
  assert.equal(context.checkpoint.scope, 'block'); assert.equal(context.checkpoint.revision, 7);
  assert.equal(context.architecture.pages.length, 1); assert.equal(context.architecture.pages[0].blocks.length, 3, 'page architecture remains visible while the block is the edit target');
  assert.ok(context.relevantResources.includes('smart-block:codely-hero'));
  assert.match(context.markdown, /Design Lock/); assert.match(context.markdown, /Change only the hero heading/);
  assert.throws(function () { Context.compose(project, {}, { blockId: 'missing' }); }, /does not exist/);
  assert.throws(function () { Context.compose(project, {}, { request: 'api_key=sk-do-not-export-this' }); }, /credentials/);
});

test('AI-3 contract exposes validated readiness, progress, usage and recoverable failures', function () {
  const result = AI.emptyResult('Approved result'); result.code.html = '<button type="button">Continue</button>'; result.properties.push({ label: 'Accent', selector: '.button', property: 'accent', type: 'color', value: '#B9F36B' });
  result.source = { resourceKey: 'component:neon-glow-button', componentId: 'neon-glow-button', variant: 'default', grounding: 'approved-registry-source', implementationHash: 'a', outputHash: 'b' };
  const contract = AIContract.studio(result, { usage: { requests: 3, dailyLimit: 20 } });
  assert.equal(contract.version, 1); assert.equal(contract.state, 'ready'); assert.equal(contract.preview.ready, true); assert.equal(contract.preview.isolation, 'sandboxed-opaque-origin');
  assert.deepEqual(contract.actions, ['preview', 'export', 'customize']); assert.equal(contract.modification.requiresExplicitApproval, true); assert.equal(contract.usage.requests, 3);
  assert.equal(AIContract.progress('retrieving', 15, 'Approved resources').t, 'progress');
  assert.equal(AIContract.failure(Object.assign(new Error('Provider busy'), { code: 'provider' }), 503).error.recoverable, true);
  assert.equal(AIContract.failure(Object.assign(new Error('Stopped'), { name: 'AbortError' }), 499).state, 'cancelled');
});

test('Agent Pack contains verified source, truthful contracts, hashes and authorized assets', function () {
  const project = Example.websiteProject();
  project.assets = [{ id: 'brand-logo', name: 'Brand logo', type: 'image/svg+xml', source: 'private-local-source.svg', meta: { privateNote: 'not portable' } }];
  const pack = AgentPack.build(project, Example.registry(), {
    revision: 4, brain: brain(), includeProjectBrain: false, request: 'Continue the validated website implementation.', when: new Date(2026, 11, 11),
    authorizedAssets: [{ id: 'brand-logo', path: 'assets/brand-logo.svg', content: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"></svg>' }]
  });
  const extracted = zipEntries(pack.zip), names = Object.keys(extracted);
  assert.match(extracted['PROJECT_SETUP.md'].toString('utf8'), /static server/);
  assert.match(extracted['README.md'].toString('utf8'), /Codely Agent Pack/);
  AgentPack.REQUIRED.concat(['agent-pack.json', 'index.html', 'assets/style.css', 'assets/script.js', 'assets/brand-logo.svg']).forEach(function (name) { assert.ok(extracted[name], name); });
  assert.equal(names.length, pack.files.length, 'the actual ZIP contains every declared file once');
  const manifest = JSON.parse(extracted['agent-pack.json'].toString('utf8'));
  assert.equal(manifest.format, 'codely-agent-pack'); assert.equal(manifest.fullStack, false); assert.equal(manifest.sourceIncluded, true); assert.equal(manifest.projectBrainIncluded, false);
  manifest.files.forEach(function (entry) { assert.equal(sha(extracted[entry.path]), entry.sha256, entry.path); assert.equal(extracted[entry.path].length, entry.bytes, entry.path); });
  const config = JSON.parse(extracted['project-config.json'].toString('utf8')), components = JSON.parse(extracted['component-manifest.json'].toString('utf8')), assets = JSON.parse(extracted['asset-manifest.json'].toString('utf8'));
  assert.equal(config.assets[0].source, 'assets/brand-logo.svg'); assert.deepEqual(config.assets[0].meta, {}); assert.equal(assets.assets[0].included, true);
  assert.ok(components.records.some(function (item) { return item.resourceId === 'codely-hero'; }));
  const allText = names.filter(function (name) { return /\.(md|json|html|css|js)$/.test(name); }).map(function (name) { return extracted[name].toString('utf8'); }).join('\n');
  assert.doesNotMatch(allText, /Private client direction|private-local-source|privateNote/);
  assert.match(extracted['DATABASE.md'].toString('utf8'), /No database schema/); assert.match(extracted['API.md'].toString('utf8'), /No hosted API/);
  assert.equal(AgentPack.verify(pack.files).ok, true);
});

test('Agent Pack rejects unsupported frameworks, unsafe assets and secret-bearing output', function () {
  const project = Example.websiteProject(); project.assets = [{ id: 'logo', name: 'Logo', type: 'image/svg+xml', source: 'logo.svg', meta: {} }];
  assert.throws(function () { AgentPack.build(project, Example.registry(), { framework: 'next' }); }, /standalone HTML only/);
  assert.throws(function () { AgentPack.build(project, Example.registry(), { authorizedAssets: [{ id: 'logo', path: '../logo.svg', content: 'x' }] }); }, /safe/);
  assert.throws(function () { AgentPack.build(project, Example.registry(), { authorizedAssets: [{ id: 'logo', path: 'assets/.env', content: 'x' }] }); }, /safe/);
  assert.equal(AgentPack.verify([{ path: 'README.md', content: 'api_key=sk-abcdefghijklmnop' }]).ok, false);
});

test('Agent Pack reuses the existing professional client handoff contract', function () {
  const projectId = '00000000-0000-4000-8000-000000000007', projectRevision = 3;
  const pack = AgentPack.build(Example.websiteProject(), Example.registry(), { revision: projectRevision });
  const workspace = {
    id: '00000000-0000-4000-8000-000000000008', approvals: [],
    workspace: { name: 'Synthetic client workspace', organizationName: 'Synthetic Studio', brandProfiles: [], briefs: [], projectRefs: [{ projectId: projectId, projectRevision: projectRevision, brandProfileId: null, briefId: null }] }
  };
  const handoff = ProfessionalHandoff.build({ workspace: workspace, project: { id: projectId, revision: projectRevision, project: pack.project }, projectFiles: pack.files, quality: pack.quality });
  assert.equal(handoff.manifest.sourceIncluded, true); assert.equal(handoff.manifest.projectRevision, projectRevision);
  assert.ok(handoff.files.some(function (file) { return file.path === 'agent-pack.json'; }));
  assert.ok(handoff.files.some(function (file) { return file.path === 'CLIENT.md'; }));
  assert.equal(zipEntries(handoff.zip)['agent-pack.json'].length > 0, true);
});
