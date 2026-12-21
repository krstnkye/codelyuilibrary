'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { performance } = require('node:perf_hooks');

const [checkout, revision] = process.argv.slice(2);
assert.ok(checkout && /^[0-9a-f]{40}$/.test(revision));
const root = path.resolve(checkout);
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
assert.equal(git('rev-parse', 'HEAD'), revision);
assert.equal(git('status', '--porcelain', '--untracked-files=no'), '');

const G = require(path.join(root, 'core/design-genome'));
const P = require(path.join(root, 'core/project'));
const Creator = require(path.join(root, 'core/creator'));
const { createProjectStore } = require(path.join(root, 'server/project-store'));
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cq-project-'));
try {
  const kit = {
    name: 'Synthetic Genome Kit', id: 'kit-qa', colors: { primary: '#223344' },
    motion: { duration: 660, easing: 'ease-out', distance: 24 },
    type: { base: 18, ratio: 1.25, lineHeight: 1.55 },
    surfaces: { hero: { type: 'gradient', from: '#AABBCC', to: '#112233', angle: 90 } },
    responsive: { fluidType: true, minViewport: 340, maxViewport: 1080 },
  };
  const timings = [];
  for (let sample = 0; sample < 5; sample++) {
    const start = performance.now();
    for (let i = 0; i < 100; i++) G.create(kit);
    timings.push(Math.round((performance.now() - start) * 1000) / 1000);
  }
  const before = JSON.stringify(kit);
  const fromV1 = G.create({ schema: G.SCHEMA, version: 1, identity: kit });
  assert.equal(fromV1.version, 2);
  const linked = G.link(kit, kit.id);
  const overridden = G.override(linked, 'motion.duration', 820, kit);
  const changed = { ...kit, motion: { ...kit.motion, duration: 700 } };
  const synced = G.sync(overridden, changed);
  assert.deepEqual(synced.conflicts.map(conflict => conflict.path), ['motion.duration']);
  assert.equal(G.resolve(synced.designSystem, 'motion.duration', 'project', changed).motion.duration, 820);
  assert.equal(G.resolve(synced.designSystem, 'motion.duration', 'brand', changed).motion.duration, 700);
  assert.equal(G.reset(overridden, 'motion.duration', kit).motion.duration, 660);
  assert.equal(G.detach(overridden).inherits, undefined);
  assert.equal(linked.motion.duration, 660);
  assert.equal(JSON.stringify(kit), before);
  assert.throws(() => G.override(linked, 'notASetting', 1, kit));
  assert.equal(G.parse('{invalid').ok, false);

  const work = createProjectStore(path.join(dir, 'projects.json'));
  const project = Creator.insertBlock(P.blank('Synthetic Project'), 'home', 'hero');
  assert.ok(project.pages[0].blocks.some(block => block.kind === 'hero'));
  const p = { ...project, designSystem: overridden };
  const wroteAt = performance.now();
  const saved = work.create('owner', p);
  const store = createProjectStore(path.join(dir, 'projects.json'));
  const reopened = store.get('owner', saved.id);
  const writeReopenMs = Math.round((performance.now() - wroteAt) * 1000) / 1000;
  assert.equal(store.list('other').length, 0);
  assert.equal(reopened.project.designSystem.motion.duration, 820);
  assert.deepEqual(reopened.project.designSystem.type, overridden.type);
  assert.deepEqual(reopened.project.designSystem.surfaces, overridden.surfaces);
  assert.deepEqual(reopened.project.designSystem.responsive, overridden.responsive);
  assert.deepEqual(reopened.project.designSystem.inherits, overridden.inherits);
  const compatible = P.TYPES.map(type => P.normalize({ ...p, type }).type);
  const css = Creator.render(reopened.project).css;
  const variant = P.normalize({ ...p, designSystem: { ...overridden, responsive: { ...overridden.responsive, fluidType: false } } });
  const observations = {
    motionApplied: css.includes('0.82s'),
    bodyTypeApplied: css.includes('18px/1.55'),
    projectGradientApplied: /--hero-bg:linear-gradient\(90deg,#AABBCC,#112233\)/i.test(css),
    fluidTypeSettingChangesCss: css !== Creator.render(variant).css,
  };
  assert.equal(observations.motionApplied, true);
  assert.equal(observations.bodyTypeApplied, true);
  console.log(JSON.stringify({ revision, schema: G.VERSION, compatibleProjectTypes: compatible,
    timings: { genomeCreate100Ms: timings, projectWriteAndReopenMs: writeReopenMs }, observations }, null, 2));
} finally { fs.rmSync(dir, { recursive: true, force: true }); }
