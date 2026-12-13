'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

let PersistenceUI = null;
try { PersistenceUI = require('../core/persistence-ui.js'); } catch (ignore) {}

function moduleReady() {
  assert.ok(PersistenceUI, 'core/persistence-ui.js must expose the Project Core frontend state contract');
  return PersistenceUI;
}

test('account save is synced only after a matching confirmed revision', function () {
  const UI = moduleReady();
  let state = UI.createProjectState({ accountId: 'account-a', localRevision: 2, localSavedAt: '2026-12-13T01:00:00.000Z' });
  state = UI.beginSave(state, { requestId: 'save-1', accountId: 'account-a', localRevision: 2 });
  assert.equal(state.status, 'saving');

  const stale = UI.confirmSave(state, { requestId: 'save-1', accountId: 'account-a', localRevision: 1 }, { serverId: '11111111-1111-4111-8111-111111111111', revision: 4, syncedAt: '2026-12-13T01:01:00.000Z' });
  assert.equal(stale.status, 'saving');

  state = UI.confirmSave(state, { requestId: 'save-1', accountId: 'account-a', localRevision: 2 }, { serverId: '11111111-1111-4111-8111-111111111111', revision: 4, syncedAt: '2026-12-13T01:01:00.000Z' });
  assert.equal(state.status, 'synced');
  assert.equal(state.revision, 4);
  assert.equal(UI.describe(state).label, 'Saved to account · revision 4');
});

test('local saves remain device-only until an account revision is confirmed', function () {
  const UI = moduleReady();
  let state = UI.createProjectState({ localRevision: 0 });
  state = UI.markDirty(state, 1);
  assert.equal(state.status, 'unsaved');
  state = UI.markLocalSaved(state, '2026-12-13T02:00:00.000Z');
  assert.equal(state.status, 'local-only');
  assert.equal(UI.describe(state).label, 'Saved on this device');
});

test('documented failures preserve the draft and map to honest recovery states', function () {
  const UI = moduleReady();
  const cases = [
    [{ code: 'persistence_unavailable', status: 503 }, 'offline'],
    [{ code: 'session_expired', status: 401 }, 'session-expired'],
    [{ code: 'account_changed', status: 409 }, 'account-changed'],
    [{ code: 'revision_conflict', status: 409, currentRevision: 8 }, 'conflict'],
    [{ code: 'too_many_requests', status: 429 }, 'delayed'],
    [{ code: 'invalid_response', status: 502 }, 'failed']
  ];
  cases.forEach(function (entry, index) {
    let state = UI.createProjectState({ accountId: 'account-a', localRevision: index + 1 });
    const token = { requestId: 'save-' + index, accountId: 'account-a', localRevision: index + 1 };
    state = UI.beginSave(state, token);
    state = UI.failSave(state, token, entry[0]);
    assert.equal(state.status, entry[1]);
    assert.equal(state.draftPreserved, true);
  });
});

test('session preflight failure is visible before an account save request starts', function () {
  const UI = moduleReady();
  const state = UI.reportFailure(UI.createProjectState({ localRevision: 3 }), { code: 'session_expired', status: 401 });
  assert.equal(state.status, 'session-expired');
  assert.equal(state.draftPreserved, true);
  assert.equal(UI.describe(state).label, 'Sign in again · draft preserved');
});

test('account cache cannot leak values after an account switch or sign-out', function () {
  const UI = moduleReady();
  const cache = UI.createAccountCache();
  cache.set('account-a', 'projects', [{ id: 'a' }]);
  cache.set('account-b', 'projects', [{ id: 'b' }]);
  assert.deepEqual(cache.get('account-a', 'projects'), [{ id: 'a' }]);
  cache.clearAccount('account-a');
  assert.equal(cache.get('account-a', 'projects'), null);
  assert.deepEqual(cache.get('account-b', 'projects'), [{ id: 'b' }]);
  cache.clearAll();
  assert.equal(cache.get('account-b', 'projects'), null);
});

test('private asset remains local until finalization returns an owned asset id', function () {
  const UI = moduleReady();
  let asset = UI.createAssetState({ name: 'logo.png' });
  assert.equal(asset.status, 'local-only');
  asset = UI.beginAssetUpload(asset, { requestId: 'asset-1', accountId: 'account-a' });
  assert.throws(function () { UI.confirmAssetUpload(asset, { requestId: 'asset-1', accountId: 'account-a' }, {}); }, /owned asset/i);
  asset = UI.confirmAssetUpload(asset, { requestId: 'asset-1', accountId: 'account-a' }, { assetId: '22222222-2222-4222-8222-222222222222' });
  assert.equal(asset.status, 'available');
  assert.equal(asset.assetId, '22222222-2222-4222-8222-222222222222');
});

test('account statistics are unavailable unless a confirmed contract payload is supplied', function () {
  const UI = moduleReady();
  assert.deepEqual(UI.accountStats(null), { status: 'unavailable', counts: null, serverTime: null });
  assert.deepEqual(UI.accountStats({ contractVersion: 1, requestId: 'req-1', serverTime: '2026-12-13T03:00:00.000Z', counts: { projects: 3, assets: 2 } }), {
    status: 'confirmed', counts: { projects: 3, assets: 2 }, serverTime: '2026-12-13T03:00:00.000Z'
  });
  assert.equal(UI.accountStats({ contractVersion: 1, counts: { projects: 999 } }).status, 'unavailable');
});
