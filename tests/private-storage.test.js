'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { Readable } = require('node:stream');
const { createLocalPrivateStorage, safeKey, signature } = require('../server/storage/local-private.js');

const accountId = '11111111-1111-4111-8111-111111111111';
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=', 'base64');

test('local private storage verifies signatures, digests and recoverable deletion', async function (t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-private-storage-')); t.after(function () { fs.rmSync(root, { recursive: true, force: true }); });
  const storage = createLocalPrivateStorage({ root: root }), key = 'accounts/' + accountId + '/profile-photo/photo-1';
  const written = await storage.put(key, Readable.from([PNG]), 'image/png', 5 * 1024 * 1024);
  assert.equal(written.byteSize, PNG.length); assert.match(written.sha256, /^[0-9a-f]{64}$/);
  assert.deepEqual(await storage.readVerified(key, { byteSize: PNG.length, sha256: written.sha256, mediaType: 'image/png' }), PNG);
  await assert.rejects(storage.readVerified(key, { byteSize: PNG.length, sha256: '0'.repeat(64), mediaType: 'image/png' }), function (error) { return error.code === 'asset_integrity_error'; });
  const receipt = await storage.trash(key); await assert.rejects(storage.readVerified(key), function (error) { return error.code === 'asset_bytes_missing'; });
  await storage.restore(receipt); assert.deepEqual(await storage.readVerified(key), PNG);
  const finalReceipt = await storage.trash(key); assert.ok(finalReceipt.target.includes('.trash'));
  assert.equal((await storage.cleanupTrash(0)).length, 1);
});

test('private storage rejects traversal, mismatched media and oversized files', async function (t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-private-storage-')); t.after(function () { fs.rmSync(root, { recursive: true, force: true }); });
  const storage = createLocalPrivateStorage({ root: root });
  assert.throws(function () { safeKey('accounts/' + accountId + '/../secret'); }, function (error) { return error.code === 'invalid_storage_key'; });
  assert.equal(signature(PNG, 'image/jpeg'), false); assert.equal(signature(PNG, 'image/png'), true);
  await assert.rejects(storage.put('accounts/' + accountId + '/project/bad', Readable.from([PNG]), 'image/jpeg', 1024), function (error) { return error.code === 'invalid_asset_signature'; });
  await assert.rejects(storage.put('accounts/' + accountId + '/project/large', Readable.from([PNG]), 'image/png', 8), function (error) { return error.code === 'invalid_asset_size' && error.status === 413; });
});

module.exports = { PNG };
