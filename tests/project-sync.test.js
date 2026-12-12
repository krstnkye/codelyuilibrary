'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const Sync = require('../core/project-sync.js'), Project = require('../core/project.js');
const link = { serverId: '00000000-0000-4000-8000-000000000001', revision: 1, syncedAt: null };
function response(status, value) { return { ok: status >= 200 && status < 300, status, json: function () { return Promise.resolve(value); } }; }
function session(id) { return response(200, { user: { id: id || 'owner' }, csrfToken: 'x'.repeat(43) }); }

test('sync client sends only canonical project data and rejects unsafe links', async function () {
  const calls = [];
  const client = Sync.createClient({ accountId: 'owner', now: function () { return '2026-12-11T00:00:00Z'; }, fetch: function (url, opts) {
    calls.push({ url: url, opts: opts });
    return Promise.resolve(url === '/api/auth/session' ? session() : response(200, { project: { id: link.serverId, revision: 2, project: Project.blank('Test'), brain: { notes: ['private'] }, ownerId: 'private' } }));
  } });
  const input = Object.assign(Project.blank('Test'), { ownerId: 'spoofed' });
  const saved = await client.save(link, input);
  assert.equal(saved.link.revision, 2);
  assert.deepEqual(Object.keys(saved.link).sort(), ['revision', 'serverId', 'syncedAt']);
  assert.deepEqual(Object.keys(saved).sort(), ['archived', 'link', 'project']);
  assert.equal(calls[1].opts.credentials, 'same-origin');
  assert.equal(calls[1].opts.redirect, 'error');
  assert.equal(calls[1].opts.headers['X-CSRF-Token'], 'x'.repeat(43));
  const body = JSON.parse(calls[1].opts.body);
  assert.equal(body.baseRevision, 1);
  assert.equal(body.project.ownerId, undefined);
  await assert.rejects(client.get({ serverId: '../../auth', revision: 1 }), function (e) { return e.code === 'invalid_sync_link'; });
  assert.equal(calls.length, 3, 'save confirms the same account again after the response');
});

test('lost response and CSRF failures are never retried automatically', async function () {
  for (const failure of ['network', 'csrf']) {
    let writes = 0;
    const client = Sync.createClient({ accountId: 'owner', fetch: function (url) {
      if (url === '/api/auth/session') return Promise.resolve(session());
      writes++;
      return failure === 'network' ? Promise.reject(new Error('Network failure')) : Promise.resolve(response(403, { code: 'csrf', error: 'Expired' }));
    } });
    await assert.rejects(client.create(Project.blank('Draft')), function (e) { return e.code === (failure === 'network' ? 'network_unconfirmed' : 'csrf'); });
    assert.equal(writes, 1);
  }
});

test('sync client never sends a project after account changes or sign-out', async function () {
  for (const value of [session('different'), response(200, { user: null }), response(200, { user: { id: 'owner', mustChangePassword: true } })]) {
    let calls = 0;
    const client = Sync.createClient({ accountId: 'owner', fetch: function () { calls++; return Promise.resolve(value); } });
    await assert.rejects(client.create(Project.blank('Draft')), function (e) { return e.code === 'account_changed' || e.code === 'account_required'; });
    assert.equal(calls, 1);
  }
});

test('account list excludes archived or invalid records and exposes summary fields only', async function () {
  const calls = [];
  const client = Sync.createClient({ accountId: 'owner', fetch: function (url, opts) {
    calls.push([url, opts.method]);
    return Promise.resolve(url === '/api/auth/session' ? session() : response(200, { projects: [
      { id: link.serverId, revision: 3, name: 'Draft', type: 'website', ownerId: 'owner', brain: { private: true } },
      { id: link.serverId, revision: 2, archived: true }, { id: '../../auth', revision: 1 }
    ] }));
  } });
  assert.deepEqual(await client.list(), [{ serverId: link.serverId, revision: 3, name: 'Draft', type: 'website' }]);
  assert.deepEqual(calls, [['/api/auth/session', 'GET'], ['/api/projects', 'GET'], ['/api/auth/session', 'GET']]);
});

test('sync discards stale asynchronous read and write results after an account switch', async function () {
  for (const operation of ['list', 'create']) {
    let sessions = 0;
    const client = Sync.createClient({ accountId: 'owner', fetch: function (url) {
      if (url === '/api/auth/session') return Promise.resolve(session(++sessions === 1 ? 'owner' : 'different'));
      if (url === '/api/projects' && operation === 'list') return Promise.resolve(response(200, { projects: [{ id: link.serverId, revision: 1, name: 'Private project' }] }));
      return Promise.resolve(response(200, { project: { id: link.serverId, revision: 1, project: Project.blank('Private project') } }));
    } });
    await assert.rejects(operation === 'list' ? client.list() : client.create(Project.blank('Draft')), function (e) { return e.code === 'account_changed'; });
  }
});

test('sync reports when a remote write succeeded before the account changed', async function () {
  let sessions = 0;
  const client = Sync.createClient({ accountId: 'owner', fetch: function (url) {
    if (url === '/api/auth/session') return Promise.resolve(session(++sessions === 1 ? 'owner' : 'different'));
    return Promise.resolve(response(201, { project: { id: link.serverId, revision: 1, project: Project.blank('Remote copy') } }));
  } });
  await assert.rejects(client.create(Project.blank('Local draft')), function (error) {
    return error.code === 'account_changed' && error.remoteWriteConfirmed === true;
  });
});

test('revision conflicts expose current revision without mutating caller state', async function () {
  const original = Object.assign({}, link), draft = Project.blank('Local draft');
  let writes = 0;
  const client = Sync.createClient({ accountId: 'owner', fetch: function (url) {
    if (url === '/api/auth/session') return Promise.resolve(session());
    writes++;
    return Promise.resolve(response(409, { code: 'revision_conflict', error: 'Newer work exists.', currentRevision: 4 }));
  } });
  await assert.rejects(client.save(original, draft), function (e) { return e.code === 'revision_conflict' && e.currentRevision === 4; });
  assert.deepEqual(original, link);
  assert.equal(draft.name, 'Local draft');
  assert.equal(writes, 1);
});
