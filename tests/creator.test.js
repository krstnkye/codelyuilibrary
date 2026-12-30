'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const Project = require('../core/project.js');
const Kits = require('../content/creative-kits.js');
const Creator = require('../core/creator.js');
const Compiler = require('../core/project-compiler.js');
const Quality = require('../core/quality.js');

function collectContent(project) {
  return project.pages.map(page => page.blocks.map(block => block.content));
}

test('creative catalog ships three website kits and two connected funnel kits', function () {
  assert.equal(Kits.all.length, 5);
  assert.equal(new Set(Kits.all.map(kit => kit.id)).size, 5);
  assert.equal(Kits.all.filter(kit => kit.projectType === 'website').length, 3);
  assert.equal(Kits.all.filter(kit => kit.projectType === 'funnel').length, 2);
  Kits.all.forEach(function (kit) {
    assert.ok(kit.name && kit.summary && kit.artDirection);
    assert.ok(kit.pages.length >= 3, kit.name + ' has a complete multi-page structure');
  });
});

test('kit creation returns a canonical project and uses the supplied business context', function () {
  const project = Creator.createFromKit('signal-saas', {
    name: 'Northstar launch',
    businessName: 'Northstar',
    objective: 'Invite product teams to join the private beta'
  });
  const validated = Project.validate(project);
  assert.equal(validated.ok, true, JSON.stringify(validated.errors));
  assert.equal(project.name, 'Northstar launch');
  assert.equal(project.type, 'website');
  assert.match(JSON.stringify(project.pages), /Northstar/);
  assert.match(JSON.stringify(project.settings), /private beta/);
  assert.equal(project.settings.creator.kitId, 'signal-saas');
  assert.equal(project.designSystem.fonts.heading, 'Space Grotesk');
});

test('funnel kits expose connected pages and never simulate a submitted form', function () {
  const project = Creator.createFromKit('field-notes-lead', { businessName: 'Field Notes Studio' });
  assert.equal(project.type, 'funnel');
  assert.deepEqual(project.pages.map(page => page.settings.funnelStep), ['landing', 'qualify', 'confirmation']);
  const form = project.pages.flatMap(page => page.blocks).find(block => block.kind === 'lead-form');
  assert.ok(form);
  assert.equal(form.content.submissionMode, 'integration-required');
  assert.equal(project.settings.forms.status, 'not-connected');
});

test('visual direction changes preserve content and can be restored', function () {
  const original = Creator.createFromKit('atelier-architecture', { businessName: 'Tide Atelier' });
  const content = collectContent(original);
  const changed = Creator.applyDirection(original, 'futurist');
  assert.deepEqual(collectContent(changed.project), content);
  assert.notDeepEqual(changed.project.designSystem, original.designSystem);
  assert.equal(changed.project.designSystem.fonts.heading, 'Space Grotesk');
  assert.equal(changed.project.designSystem.name, 'Futuristic 2050');
  assert.deepEqual(changed.before, original.designSystem);
  const restored = Creator.restoreDirection(changed.project, changed.before);
  assert.deepEqual(restored.designSystem, original.designSystem);
  assert.deepEqual(collectContent(restored), content);
});

test('section operations are immutable, canonical and maintain unique ids', function () {
  const original = Creator.createFromKit('signal-saas', {});
  const pageId = original.pages[0].id;
  const inserted = Creator.insertBlock(original, pageId, 'faq');
  assert.equal(inserted.pages[0].blocks.length, original.pages[0].blocks.length + 1);
  const added = inserted.pages[0].blocks.at(-1);
  const duplicated = Creator.duplicateBlock(inserted, pageId, added.id);
  const ids = duplicated.pages[0].blocks.map(block => block.id);
  assert.equal(new Set(ids).size, ids.length);
  const moved = Creator.moveBlock(duplicated, pageId, added.id, -1);
  assert.notEqual(moved.pages[0].blocks.findIndex(block => block.id === added.id), duplicated.pages[0].blocks.findIndex(block => block.id === added.id));
  const removed = Creator.removeBlock(moved, pageId, added.id);
  assert.equal(removed.pages[0].blocks.some(block => block.id === added.id), false);
  assert.equal(Project.validate(removed).ok, true);
  assert.notEqual(original, inserted);
});

test('content, gradient and motion edits update the rendered project', function () {
  let project = Creator.createFromKit('canvas-portfolio', { businessName: 'Mara Vale' });
  const page = project.pages[0], hero = page.blocks.find(block => block.kind === 'hero');
  project = Creator.updateBlock(project, page.id, hero.id, {
    content: { title: 'Objects, systems, and stories' },
    customization: { background: { type: 'gradient', angle: 132, from: '#151719', to: '#6C4BFF' } },
    motion: { preset: 'reveal', duration: 540, easing: 'cubic-bezier(.2,.8,.2,1)' }
  });
  const code = Creator.render(project, page.id);
  assert.match(code.html, /Objects, systems, and stories/);
  assert.ok(code.html.indexOf('<h1>') < code.html.indexOf('class="eyebrow"'), 'context label follows the primary heading instead of becoming a generic kicker');
  assert.doesNotMatch(code.html, /↗/, 'actions use the established SVG icon language instead of a Unicode glyph');
  assert.match(code.css, /132deg/);
  assert.match(code.css, /prefers-reduced-motion/);
  assert.match(code.js, /IntersectionObserver/);
});

test('Creator projects compile through the canonical engine and pass measured Quality checks', function () {
  const website = Creator.createFromKit('atelier-architecture', {});
  const canonical = Creator.compilerProject(website), registry = Creator.registry();
  const compiled = Compiler.compile(canonical, registry);
  const report = Quality.audit(canonical, registry, { compiled });
  assert.equal(report.ok, true, JSON.stringify(report.findings));
  assert.ok(compiled.files.some(file => file.path === 'index.html'));
  assert.ok(compiled.files.some(file => file.path === 'blueprint.json'));
  assert.ok(compiled.files.some(file => file.path === 'README.md'));
  const preview = Creator.render(website, website.pages[0].id);
  const compact = value => value.replace(/>\s+</g, '><');
  assert.ok(compact(compiled.files.find(file => file.path === 'index.html').content).includes(compact(preview.html)));
  assert.ok(compiled.files.find(file => file.path === 'assets/style.css').content.includes(preview.css));
  assert.ok(compiled.files.find(file => file.path === 'assets/script.js').content.includes(preview.js));
  const funnel = Creator.createFromKit('field-notes-lead', {});
  assert.equal(Creator.exportFiles(funnel).at(-1).path, 'funnel-specification.json');
});

test('planning objectives remain project context and do not leak into generated website copy', function () {
  const objective = 'Internal objective: measure ten event registrations';
  const website = Creator.createFromKit('signal-saas', { businessName: 'Northstar', objective });
  assert.equal(website.settings.creator.objective, objective);
  const rendered = Creator.render(website, website.pages[0].id);
  assert.doesNotMatch(rendered.html, /measure ten event registrations/i);
  const compiled = Compiler.compile(Creator.compilerProject(website), Creator.registry());
  assert.doesNotMatch(compiled.files.find(file => file.path === 'index.html').content, /measure ten event registrations/i);
});

test('Signal navigation resolves named pages and real product and pricing sections', function () {
  const project = Creator.createFromKit('signal-saas', {});
  const files = Compiler.compile(Creator.compilerProject(project), Creator.registry()).files;
  const home = files.find(f => f.path === 'index.html').content;
  const method = files.find(f => f.path === 'method/index.html').content;
  assert.match(home, /href="\/method\/">Method/);
  assert.match(home, /href="#product-showcase-4">Product/);
  assert.match(home, /id="product-showcase-4"/);
  assert.match(method, /href="\/#pricing-5">Pricing/);
  assert.match(home, /id="pricing-5"/);
  assert.match(method, /href="\/">Home/);
  assert.match(home, /href="\/contact\/">Join the beta/);
  assert.doesNotMatch(home + method, /href="#(?:next)?"/);
});

test('public export contains reviewed website files and keeps private planning data out', function () {
  const project = Creator.createFromKit('signal-saas', { objective: 'Internal planning marker' });
  const before = JSON.stringify(project);
  const review = Creator.publicContentReview(project);
  assert.ok(review.pending.length > 0);
  assert.throws(() => Creator.publicCompilerProject(project), /Review/);
  const approved = Creator.approvePublicContent(project, review.pending.map(f => f.key));
  const compiled = Compiler.compile(Creator.publicCompilerProject(approved), Creator.registry()).files;
  const publicFiles = Creator.publicExportFiles(approved, compiled);
  assert.ok(publicFiles.some(f => f.path === 'index.html'));
  assert.ok(publicFiles.some(f => f.path === 'README.md'));
  assert.ok(publicFiles.every(f => /(?:^|\/)index\.html$|^assets\/(?:style\.css|script\.js)$|^README\.md$/.test(f.path)));
  assert.doesNotMatch(JSON.stringify(publicFiles), /Internal planning marker|project\.json|blueprint\.json/);
  assert.match(Creator.exportFiles(project).find(f => f.path === 'project.json').content, /Internal planning marker/);
  assert.equal(JSON.stringify(project), before);
});

test('legacy and changed copy require explicit field review, including arbitrary private prose', function () {
  const project = Creator.createFromKit('signal-saas', { objective: 'Home' });
  project.pages[0].blocks[1].content.body = 'Private rehearsal notes for next quarter';
  const before = JSON.stringify(project);
  let review = Creator.publicContentReview(project);
  assert.ok(review.pending.length > 1);
  assert.ok(review.pending.some(f => /Private rehearsal/.test(f.value)));
  assert.throws(() => Creator.publicCompilerProject(project), /Review/);
  const privateData = Creator.privateExportFiles(project, Compiler.compile(Creator.compilerProject(project), Creator.registry()).files);
  assert.ok(privateData.some(f => f.path === 'project.json'));
  assert.ok(privateData.every(f => !/\.html$/.test(f.path)));
  assert.equal(JSON.stringify(project), before);
  const partial = Creator.approvePublicContent(project, [review.pending[0].key]);
  assert.equal(Creator.publicContentReview(partial).pending.length, review.pending.length - 1);
  assert.equal(Creator.publicContentReview(project).pending.length, review.pending.length);
  const approved = Creator.approvePublicContent(partial, Creator.publicContentReview(partial).pending.map(f => f.key));
  assert.equal(Creator.publicContentReview(approved).pending.length, 0);
  delete approved.settings.creator.publicContent;
  review = Creator.publicContentReview(approved);
  assert.equal(review.legacy, true);
  assert.ok(review.pending.length > 1);
  assert.throws(() => Creator.publicCompilerProject(approved), /Review/);
  const reviewedLegacy = Creator.approvePublicContent(approved, review.pending.map(f => f.key));
  assert.equal(Creator.publicContentReview(reviewedLegacy).pending.length, 0);
  assert.equal(Creator.publicContentReview(approved).legacy, true);
});

test('short benign objectives do not block approved copy; credentials still block public files', function () {
  const project = Creator.createFromKit('signal-saas', { objective: 'Home' });
  const approved = Creator.approvePublicContent(project, Creator.publicContentReview(project).pending.map(f => f.key));
  const files = Compiler.compile(Creator.publicCompilerProject(approved), Creator.registry()).files;
  assert.doesNotThrow(() => Creator.publicExportFiles(approved, files));
  assert.deepEqual(Creator.publicCopyRisks(project, [{ path: 'index.html', content: '<a>Home</a>' }]), []);
  assert.deepEqual(Creator.publicCopyRisks(project, [{ path: 'assets/script.js', content: 'apiKey="syntheticcredential"' }]), ['assets/script.js']);
  assert.throws(() => Creator.publicExportFiles(approved, [{ path: 'index.html', content: 'password="syntheticcredential"' }]), /Possible credential/);
});

test('every published creative kit is compiler-ready and clears blocking Quality findings', function () {
  const registry = Creator.registry();
  Kits.all.forEach(function (kit) {
    const project = Creator.compilerProject(Creator.createFromKit(kit.id, {}));
    const compiled = Compiler.compile(project, registry);
    const report = Quality.audit(project, registry, { compiled });
    assert.equal(report.ok, true, kit.id + ': ' + JSON.stringify(report.findings));
  });
});

test('preview rendering rejects unsafe imported design tokens', function () {
  const project = Creator.createFromKit('signal-saas', { businessName: 'Safe Studio' });
  project.designSystem.fonts.heading = 'Inter;display:none';
  const rendered = Creator.render(project, project.pages[0].id);
  assert.doesNotMatch(rendered.css, /Inter;display/);
  assert.match(rendered.css, /--heading:Interdisplaynone/);
});
