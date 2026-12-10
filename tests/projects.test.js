'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const fs = require('fs'), os = require('os'), path = require('path');
const Project = require('../core/project.js');
const { createProjectStore, HISTORY_LIMIT } = require('../server/project-store.js');

function sample(name) {
  return {
    name: name || 'Launch site',
    type: 'website',
    pages: [{ id: 'home', name: 'Home', slug: '/', blocks: [{ id: 'hero', resourceId: 'hero-card', kind: 'component', content: { title: 'Hello' }, customization: {}, responsive: {}, motion: {}, dependencies: [] }], settings: {} }],
    designSystem: { colors: { primary: '#B9F36B' } }, assets: [], dependencies: [], settings: {}
  };
}
function capture(fn) { try { fn(); } catch (error) { return error; } throw new Error('Expected function to throw.'); }

test('canonical project normalizes defaults and rejects unsafe or duplicate records', function () {
  const project = Project.normalize(sample());
  assert.equal(project.schemaVersion, 1);
  assert.equal(project.visibility, 'private');
  assert.equal(project.description, '');
  assert.equal(Project.validate(Object.assign(sample(), { pages: [sample().pages[0], sample().pages[0]] })).ok, false);
  assert.equal(Project.validate(Object.assign(sample(), { schemaVersion: 2 })).errors[0].field, 'schemaVersion');
  assert.equal(Project.validate(Object.assign(sample(), { type: 'unknown-product' })).errors[0].field, 'type');
  const polluted = JSON.parse('{"name":"Bad","settings":{"__proto__":{"admin":true}}}');
  assert.match(capture(function () { Project.normalize(polluted); }).message, /unsafe key/);
});

test('project store isolates tenants, detects stale saves, restores revisions and archives safely', function () {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-projects-'));
  let tick = 0, ids = 0;
  const store = createProjectStore(path.join(dir, 'projects.json'), {
    now: function () { tick++; return new Date(Date.UTC(2026, 11, 10, 0, 0, tick)).toISOString(); },
    uid: function () { ids++; return '00000000-0000-4000-8000-' + String(ids).padStart(12, '0'); }
  });
  try {
    const created = store.create('user-a', sample());
    assert.equal(created.revision, 1);
    assert.equal(store.list('user-a', false).length, 1);
    assert.equal(store.list('user-b', true).length, 0);
    assert.equal(store.get('user-b', created.id), null, 'another tenant cannot inspect the project');

    const changed = sample('Updated site');
    const saved = store.update('user-a', created.id, 1, changed, 'Rename');
    assert.equal(saved.revision, 2);
    const conflict = capture(function () { store.update('user-a', created.id, 1, changed); });
    assert.equal(conflict.status, 409); assert.equal(conflict.code, 'revision_conflict'); assert.equal(conflict.currentRevision, 2);

    const restored = store.restoreRevision('user-a', created.id, 2, 1);
    assert.equal(restored.revision, 3); assert.equal(restored.project.name, 'Launch site');
    assert.deepEqual(store.history('user-a', created.id).map(function (entry) { return entry.revision; }), [3, 2, 1]);

    const archived = store.setArchived('user-a', created.id, 3, true);
    assert.equal(archived.archived, true); assert.equal(store.list('user-a', false).length, 0); assert.equal(store.list('user-a', true).length, 1);
    assert.equal(capture(function () { store.update('user-a', created.id, 4, sample()); }).code, 'project_archived');
    assert.equal(HISTORY_LIMIT, 30);
    const disk = JSON.parse(fs.readFileSync(path.join(dir, 'projects.json'), 'utf8'));
    assert.equal(disk.projects[0].ownerId, 'user-a');
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
