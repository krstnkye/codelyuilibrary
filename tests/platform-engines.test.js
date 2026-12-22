'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const fs = require('fs'), os = require('os'), path = require('path'), http = require('http');
const Project = require('../core/project.js');
const State = require('../core/project-state.js');
const Compatibility = require('../core/compatibility.js');
const Compiler = require('../core/project-compiler.js');
const Quality = require('../core/quality.js');
const Sandbox = require('../core/sandbox.js');
const { createProjectStore } = require('../server/project-store.js');
const Example = require('../examples/platform-engine-example.js');

function capture(fn) { try { fn(); } catch (error) { return error; } throw new Error('Expected function to throw.'); }
function file(result, name) { return result.files.filter(function (item) { return item.path === name; })[0].content; }

test('Smart Blocks compose into one validated canonical website project', function () {
  const registry = Example.registry(), project = Project.normalize(Example.websiteProject());
  assert.equal(registry.all().length, 4);
  assert.equal(project.pages.length, 3); assert.equal(project.forms.length, 1);
  project.pages.forEach(function (page) { page.blocks.forEach(function (block) { assert.equal(registry.validate(block).ok, true, block.id); }); });
  const report = Compatibility.audit(project, registry);
  assert.equal(report.ok, true, JSON.stringify(report.findings));
  assert.ok(report.findings.some(function (item) { return item.code === 'form_submission_disabled'; }), 'display-only forms are labelled honestly');
});

test('structured edits are scoped, reviewable, revision-safe and recoverable', function () {
  const registry = Example.registry(), initial = Project.normalize(Example.websiteProject());
  const state = State.create(initial, { revision: 4, validate: function (project) { return Compatibility.audit(project, registry); } });
  const proposal = state.propose([
    { op: 'set', target: { type: 'block', pageId: 'home', blockId: 'home-hero' }, path: 'content.heading', value: 'A connected creative platform.' },
    { op: 'set', target: { type: 'block', pageId: 'home', blockId: 'home-hero' }, path: 'design.accent', value: '#22D3EE' },
    { op: 'set', target: { type: 'block', pageId: 'home', blockId: 'home-hero' }, path: 'design.gradient', value: { from: '#151719', to: '#234C66', angle: 120 } },
    { op: 'set', target: { type: 'block', pageId: 'home', blockId: 'home-hero' }, path: 'motion.preset', value: 'fade-up' }
  ], 4);
  assert.equal(proposal.comparisons.length, 4); assert.equal(state.project().pages[0].blocks[1].content.heading, 'Build the unbelievable.');
  const forged = Project.copy(proposal); forged.id = 'not-pending'; forged.project.name = 'Forged project'; assert.equal(capture(function () { state.accept(forged); }).code, 'revision_conflict');
  state.accept(proposal, 'Refresh hero'); assert.equal(state.revision(), 5); assert.equal(state.project().pages[0].blocks[1].design.gradient.angle, 120);
  const rejected = state.propose([{ op: 'set', target: { type: 'project' }, path: 'description', value: 'Do not keep' }], 5);
  state.reject(rejected); assert.equal(state.project().description, '');
  assert.equal(state.undo().revision, 6); assert.equal(state.project().pages[0].blocks[1].content.heading, 'Build the unbelievable.');
  assert.equal(state.redo().revision, 7); assert.equal(state.project().pages[0].blocks[1].content.heading, 'A connected creative platform.');
  const conflict = capture(function () { state.propose([{ op: 'set', target: { type: 'project' }, path: 'name', value: 'Old edit' }], 4); });
  assert.equal(conflict.code, 'revision_conflict'); assert.equal(conflict.currentRevision, 7);
  assert.equal(capture(function () { state.propose([{ op: 'set', target: { type: 'block', pageId: 'home', blockId: 'home-hero' }, path: 'dependencies.hack', value: true }], 7); }).code, 'unsupported_property');
});

test('compiler produces preview-consistent standalone HTML, tokens, DESIGN.md, JSON and Blueprint ZIP', async function () {
  const registry = Example.registry(), project = Project.normalize(Example.websiteProject());
  const preview = Compiler.preview(project, 'home', registry);
  const sandbox = Sandbox.buildDoc(preview);
  assert.match(sandbox.doc, /Build the unbelievable/); assert.match(sandbox.doc, /Content-Security-Policy/);
  const result = Compiler.compile(project, registry, { when: new Date(2026, 11, 10) });
  assert.deepEqual(result.manifest.pages.map(function (page) { return page.file; }), ['index.html', 'features/index.html', 'contact/index.html']);
  assert.match(file(result, 'index.html'), /Build the unbelievable/); assert.match(file(result, 'index.html'), /rel="icon" href="data:,"/);
  assert.match(file(result, 'assets/style.css'), /linear-gradient\(135deg,#151719,#4C2A85\)/);
  assert.match(file(result, 'DESIGN.md'), /Smart Block gradients/); assert.match(file(result, 'DEPENDENCIES.md'), /never simulate a successful submission/i);
  assert.match(file(result, 'README.md'), /local static server/i);
  assert.equal(JSON.parse(file(result, 'project.json')).schemaVersion, 1); assert.equal(JSON.parse(file(result, 'blueprint.json')).format, 'codely-blueprint');
  assert.equal(result.manifest.runtime.directFile, false); assert.equal(result.manifest.runtime.http, true); assert.match(result.manifest.runtime.notes.join(' '), /file:\/\//);
  assert.equal(Buffer.from(result.zip).readUInt32LE(0), 0x04034b50); assert.equal(Compiler.verify(result.files).ok, true);

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-export-'));
  result.files.forEach(function (item) { const target = path.join(dir, item.path); fs.mkdirSync(path.dirname(target), { recursive: true }); fs.writeFileSync(target, item.content); });
  const server = http.createServer(function (req, res) { const requestPath = req.url === '/' ? 'index.html' : req.url.replace(/^\//, ''); const target = path.resolve(dir, requestPath); if (!target.startsWith(dir + path.sep)) { res.writeHead(403); return res.end(); } fs.readFile(target, function (error, data) { if (error) { res.writeHead(404); return res.end(); } res.writeHead(200); res.end(data); }); });
  await new Promise(function (resolve) { server.listen(0, '127.0.0.1', resolve); });
  try {
    const base = 'http://127.0.0.1:' + server.address().port;
    assert.match(await (await fetch(base + '/')).text(), /assets\/style\.css/);
    assert.match(await (await fetch(base + '/features/index.html')).text(), /Shared platform engines/);
    assert.match(await (await fetch(base + '/assets/script.js')).text(), /information was not sent/);
  } finally { await new Promise(function (resolve) { server.close(resolve); }); fs.rmSync(dir, { recursive: true, force: true }); }
});

test('supported three-page funnel has valid navigation and exports every step', function () {
  const registry = Example.registry(), project = Project.normalize(Example.funnelProject());
  const report = Compatibility.audit(project, registry);
  assert.equal(report.ok, true, JSON.stringify(report.findings));
  const result = Compiler.compile(project, registry);
  assert.deepEqual(result.manifest.pages.map(function (page) { return page.file; }), ['index.html', 'offer/index.html', 'complete/index.html']);
  assert.match(file(result, 'index.html'), /href="\/offer\/"/); assert.match(file(result, 'offer/index.html'), /href="\/complete\/"/);
  const broken = Project.copy(project); broken.funnel.steps[1].nextStepId = 'landing-step';
  const failure = Compatibility.audit(broken, registry); assert.equal(failure.ok, false); assert.ok(failure.findings.some(function (item) { return item.code === 'funnel_cycle'; }));
});

test('quality engine gates professional exports with measured and heuristic findings', function () {
  const registry = Example.registry(), website = Project.normalize(Example.websiteProject()), funnel = Project.normalize(Example.funnelProject());
  const websiteReport = Quality.audit(website, registry), funnelReport = Quality.audit(funnel, registry);
  assert.equal(websiteReport.ok, true, JSON.stringify(websiteReport.findings));
  assert.equal(funnelReport.ok, true, JSON.stringify(funnelReport.findings));
  assert.ok(websiteReport.findings.some(function (item) { return item.code === 'form_submission_disabled'; }), 'display-only form disclosure remains visible');

  const compiled = Compiler.compile(website, registry), files = compiled.files.map(function (item) { return { path: item.path, content: item.content }; });
  const page = files.filter(function (item) { return item.path === 'features/index.html'; })[0];
  page.content = page.content.replace(/<h1>/, '<h2>').replace(/<\/h1>/, '</h2>').replace('</body>', '<input type="text"><a href="/missing/">Missing</a></body>');
  files.splice(files.findIndex(function (item) { return item.path === 'DEPENDENCIES.md'; }), 1);
  files.filter(function (item) { return item.path === 'assets/style.css'; })[0].content += '\n.risky{min-width:480px}';
  const report = Quality.audit(website, registry, { compiled: { files: files } });
  ['missing_h1', 'missing_form_label', 'broken_internal_link', 'missing_export_file'].forEach(function (code) { assert.ok(report.findings.some(function (item) { return item.code === code && item.certainty === 'measured'; }), code); });
  assert.ok(report.findings.some(function (item) { return item.code === 'possible_mobile_overflow' && item.certainty === 'heuristic'; }));
  assert.equal(Quality.audit(website, registry, { platform: 'wordpress' }).findings.some(function (item) { return item.code === 'unsupported_project_adapter'; }), true);
  const lowContrast = Project.copy(website); lowContrast.designSystem.colors.text = lowContrast.designSystem.colors.background;
  assert.ok(Quality.audit(lowContrast, registry).findings.some(function (item) { return item.code === 'low_color_contrast' && item.certainty === 'measured'; }));
});

test('compatibility engine rejects unknown blocks, missing assets, dependency conflicts and unauthorized form endpoints', function () {
  const registry = Example.registry(), project = Project.normalize(Example.websiteProject());
  project.pages[0].blocks[0].resourceId = 'not-approved';
  project.pages[0].blocks[1].content.heroAssetId = 'missing-image';
  project.dependencies = [{ id: 'widget', version: '1', source: 'npm' }];
  registry.get('codely-hero').dependencies.push({ id: 'widget', version: '2', source: 'npm' });
  project.forms[0].submit = { mode: 'endpoint', endpointId: 'private-leads', successPageId: null };
  const report = Compatibility.audit(project, registry, { authorizedEndpoints: [] });
  assert.equal(report.ok, false);
  ['unknown_smart_block', 'missing_asset', 'dependency_version_conflict', 'unauthorized_form_endpoint'].forEach(function (code) { assert.ok(report.findings.some(function (item) { return item.code === code; }), code); });
  assert.ok(report.findings.filter(function (item) { return item.code === 'unknown_smart_block'; })[0].alternatives.length > 0);
});

test('legacy projects migrate additively and durable projects reopen, duplicate and remain tenant-isolated', function () {
  const legacy = { id: 'old-project', name: 'Legacy project', items: [{ id: 'item-one', componentId: 'codely-hero', name: 'Hero', code: { html: '<h1>Old</h1>', css: '', js: '' } }, { id: 'custom', name: 'Custom code', code: { html: '<p>Keep me</p>', css: '.x{}', js: '' } }] };
  const migrated = Project.migrate(legacy);
  assert.equal(migrated.settings.migratedFrom, 'codely-ws-v1'); assert.equal(migrated.pages[0].blocks.length, 2); assert.equal(migrated.assets.length, 1); assert.match(migrated.assets[0].source, /Keep me/);

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-time-machine-')), filePath = path.join(dir, 'projects.json');
  let n = 0; const opts = { uid: function () { n++; return '00000000-0000-4000-8000-' + String(n).padStart(12, '0'); } };
  try {
    const firstStore = createProjectStore(filePath, opts), created = firstStore.create('owner-a', Example.websiteProject());
    const saved = firstStore.update('owner-a', created.id, 1, Object.assign(Project.copy(created.project), { description: 'Autosaved' }), 'Autosave');
    const reopened = createProjectStore(filePath, opts); assert.equal(reopened.get('owner-a', created.id).project.description, 'Autosaved'); assert.equal(reopened.get('owner-b', created.id), null);
    const copy = reopened.duplicate('owner-a', created.id, saved.revision, 'Duplicated project'); assert.equal(copy.revision, 1); assert.equal(copy.project.name, 'Duplicated project'); assert.notEqual(copy.id, created.id);
    const restored = reopened.restoreRevision('owner-a', created.id, saved.revision, 1); assert.equal(restored.project.description, '');
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
