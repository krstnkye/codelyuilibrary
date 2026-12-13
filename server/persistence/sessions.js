'use strict';

const { requireUuid, unavailable, persistenceError } = require('./contracts.js');

function row(result) { return result && Array.isArray(result.rows) ? result.rows[0] || null : null; }
function tokenHash(value) {
  const hash = String(value || '').toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(hash)) throw persistenceError('A SHA-256 session token hash is required.', 'invalid_session_token', 400);
  return hash;
}
function sessionView(record) {
  if (!record) return null;
  return {
    id: record.id,
    accountId: record.account_id,
    tokenHash: record.token_hash,
    csrfHash: record.csrf_hash || null,
    role: record.role,
    sessionVersion: Number(record.session_version),
    createdAt: new Date(record.created_at).toISOString(),
    lastSeenAt: new Date(record.last_seen_at).toISOString(),
    expiresAt: new Date(record.expires_at).toISOString(),
    revokedAt: record.revoked_at ? new Date(record.revoked_at).toISOString() : null,
    deviceLabel: record.device_label || ''
  };
}

function createPostgresSessionRepository(pool) {
  if (!pool || typeof pool.query !== 'function') throw unavailable('A PostgreSQL pool is required.');
  return {
    create: async function (record) {
      record = record || {}; requireUuid(record.accountId, 'accountId'); tokenHash(record.tokenHash);
      if (!Number.isSafeInteger(record.sessionVersion) || record.sessionVersion < 1) throw persistenceError('sessionVersion must be a positive integer.', 'invalid_session_version', 400);
      if (!['user', 'admin'].includes(record.role)) throw persistenceError('Session role is invalid.', 'invalid_role', 400);
      if (record.csrfHash != null) tokenHash(record.csrfHash);
      const expires = new Date(record.expiresAt); if (!Number.isFinite(expires.getTime())) throw persistenceError('A valid session expiry is required.', 'invalid_session_expiry', 400);
      return sessionView(row(await pool.query(
        'INSERT INTO codely_sessions (account_id,token_hash,csrf_hash,role,session_version,expires_at,device_label) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *',
        [record.accountId, record.tokenHash.toLowerCase(), record.csrfHash ? record.csrfHash.toLowerCase() : null, record.role, record.sessionVersion, expires.toISOString(), String(record.deviceLabel || '').replace(/[\u0000-\u001f<>]/g, '').slice(0, 120)]
      )));
    },
    findByTokenHash: async function (value) {
      return sessionView(row(await pool.query('SELECT * FROM codely_sessions WHERE token_hash=$1 AND revoked_at IS NULL AND expires_at>now()', [tokenHash(value)])));
    },
    touch: async function (value, at) {
      const when = at ? new Date(at) : new Date(); if (!Number.isFinite(when.getTime())) throw persistenceError('A valid session timestamp is required.', 'invalid_session_timestamp', 400);
      return sessionView(row(await pool.query('UPDATE codely_sessions SET last_seen_at=$1 WHERE token_hash=$2 AND revoked_at IS NULL AND expires_at>$1 RETURNING *', [when.toISOString(), tokenHash(value)])));
    },
    revoke: async function (value) {
      return !!row(await pool.query('UPDATE codely_sessions SET revoked_at=coalesce(revoked_at,now()) WHERE token_hash=$1 RETURNING id', [tokenHash(value)]));
    },
    revokeForAccount: async function (accountId) {
      requireUuid(accountId, 'accountId');
      const result = await pool.query('UPDATE codely_sessions SET revoked_at=coalesce(revoked_at,now()) WHERE account_id=$1 AND revoked_at IS NULL RETURNING id', [accountId]);
      return result && Array.isArray(result.rows) ? result.rows.length : 0;
    }
  };
}

module.exports = { createPostgresSessionRepository, sessionView, tokenHash };
