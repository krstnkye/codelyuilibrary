'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createPostgresAccountRepository } = require('../server/persistence/accounts.js');
const { createPostgresSessionRepository } = require('../server/persistence/sessions.js');
const { createPostgresAuthThrottleRepository } = require('../server/persistence/auth-throttle.js');

const accountId = '11111111-1111-4111-8111-111111111111';
const now = '2026-12-13T10:00:00.000Z';
const hash = 'scrypt$32768$8$1$YWJjZGVmZ2hpamtsbW5vcA==$YWJjZGVmZ2hpamtsbW5vcHFyc3R1dnd4eXo=';
const token = 'a'.repeat(64);

function accountRow(overrides) {
  return Object.assign({ id: accountId, email: 'member@example.com', name: '', avatar: '', role: 'user', status: 'pending', password_hash: null, session_version: 1, disabled: false, must_change_password: false, payment_confirmed: false, approved_at: null, approved_by: null, temp_expires_at: null, access_expires_at: null, created_at: new Date(now), updated_at: new Date(now), last_login_at: null }, overrides || {});
}

test('account repository preserves pending accounts, scrypt hashes and session versions', async function () {
  const calls = [], pool = { query: async function (sql, values) {
    calls.push({ sql: sql, values: values });
    if (/INSERT INTO codely_accounts/.test(sql)) return { rows: [accountRow({ id: values[0] || accountId, email: values[1], password_hash: values[6] })] };
    if (/UPDATE codely_accounts/.test(sql)) return { rows: [accountRow({ password_hash: hash, session_version: 2 })] };
    if (/email=\$1/.test(sql)) return { rows: [accountRow()] };
    return { rows: [accountRow()] };
  } };
  const repository = createPostgresAccountRepository(pool);
  const listed = await repository.list();
  assert.equal(listed.length, 1); assert.equal(listed[0].id, accountId);
  assert.match(calls[0].sql, /ORDER BY created_at DESC/);
  const pending = await repository.create({ id: accountId, email: ' MEMBER@example.com ', role: 'user', status: 'pending', hash: null });
  assert.equal(pending.email, 'member@example.com'); assert.equal(pending.hash, null); assert.equal(pending.sessionVersion, 1);
  const updated = await repository.update(accountId, { hash: hash, sessionVersion: 2, mustChangePassword: true });
  assert.equal(updated.hash, hash); assert.equal(updated.sessionVersion, 2);
  assert.ok(calls.some(function (call) { return /password_hash=\$1/.test(call.sql) && /session_version=\$2/.test(call.sql); }));
  await repository.findByEmail('MEMBER@EXAMPLE.COM');
  assert.equal(calls[calls.length - 1].values[0], 'member@example.com');
  await assert.rejects(repository.create({ email: 'invalid', hash: null }), function (error) { return error.code === 'invalid_email'; });
  await assert.rejects(repository.create({ email: 'member@example.com', role: 'owner', hash: null }), function (error) { return error.code === 'invalid_role'; });
});

function sessionRow(overrides) {
  return Object.assign({ id: '22222222-2222-4222-8222-222222222222', account_id: accountId, token_hash: token, csrf_hash: null, role: 'user', session_version: 2, created_at: new Date(now), last_seen_at: new Date(now), expires_at: new Date('2026-12-20T10:00:00.000Z'), revoked_at: null, device_label: 'Laptop' }, overrides || {});
}

test('session repository stores only hashes and supports durable revocation', async function () {
  const calls = [], pool = { query: async function (sql, values) { calls.push({ sql: sql, values: values }); if (/RETURNING id/.test(sql)) return { rows: [{ id: sessionRow().id }] }; return { rows: [sessionRow()] }; } };
  const repository = createPostgresSessionRepository(pool);
  const created = await repository.create({ accountId: accountId, tokenHash: token, role: 'user', sessionVersion: 2, expiresAt: '2026-12-20T10:00:00.000Z', deviceLabel: 'Laptop' });
  assert.equal(created.tokenHash, token); assert.equal(created.accountId, accountId);
  assert.equal(calls[0].values.includes(token), true); assert.equal(calls[0].values.some(function (value) { return typeof value === 'string' && value.includes('raw-session'); }), false);
  assert.equal(await repository.revoke(token), true);
  assert.equal(await repository.revokeForAccount(accountId), 1);
  await assert.rejects(repository.findByTokenHash('raw-session-token'), function (error) { return error.code === 'invalid_session_token'; });
  await assert.rejects(repository.create({ accountId: accountId, tokenHash: token, role: 'owner', sessionVersion: 2, expiresAt: '2026-12-20T10:00:00.000Z' }), function (error) { return error.code === 'invalid_role'; });
});

test('authentication throttle locks atomically without revealing account identity', async function () {
  const state = { scope_hash: token, failure_count: 4, lock_count: 0, locked_until: null, window_started_at: new Date(now), updated_at: new Date(now) }, calls = [];
  const client = { query: async function (sql, values) {
    calls.push(sql);
    if (/SELECT \*/.test(sql)) return { rows: [Object.assign({}, state)] };
    if (/UPDATE codely_auth_throttle/.test(sql)) { state.failure_count = values[0]; state.lock_count = values[1]; state.locked_until = values[2] ? new Date(values[2]) : null; state.window_started_at = new Date(values[3]); return { rows: [Object.assign({}, state)] }; }
    return { rows: [] };
  }, release: function () { calls.push('RELEASE'); } };
  const pool = { query: async function () { return { rows: [Object.assign({}, state)] }; }, connect: async function () { return client; } };
  const repository = createPostgresAuthThrottleRepository(pool);
  const result = await repository.recordFailure(token, now, { windowMs: 900000, lockAfter: 5, lockMs: 900000, lockMaxMs: 86400000 });
  assert.equal(result.failureCount, 0); assert.equal(result.lockCount, 1); assert.equal(result.lockedUntil, '2026-12-13T10:15:00.000Z');
  assert.deepEqual(calls.slice(0, 2), ['BEGIN', 'SELECT * FROM codely_auth_throttle WHERE scope_hash=$1 FOR UPDATE']);
  assert.ok(calls.includes('COMMIT')); assert.ok(calls.includes('RELEASE'));
});
