'use strict';

const { unavailable, persistenceError } = require('./contracts.js');

function row(result) { return result && Array.isArray(result.rows) ? result.rows[0] || null : null; }
function scopeHash(value) {
  const hash = String(value || '').toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(hash)) throw persistenceError('A SHA-256 throttle scope hash is required.', 'invalid_throttle_scope', 400);
  return hash;
}
function view(record) {
  if (!record) return { failureCount: 0, lockCount: 0, lockedUntil: null, windowStartedAt: null };
  return { failureCount: Number(record.failure_count), lockCount: Number(record.lock_count), lockedUntil: record.locked_until ? new Date(record.locked_until).toISOString() : null, windowStartedAt: new Date(record.window_started_at).toISOString() };
}
function policy(value) {
  value = value || {};
  const required = ['windowMs', 'lockAfter', 'lockMs', 'lockMaxMs'];
  required.forEach(function (name) { if (!Number.isSafeInteger(value[name]) || value[name] < 1) throw persistenceError('Invalid authentication throttle policy.', 'invalid_throttle_policy', 500); });
  return value;
}

function createPostgresAuthThrottleRepository(pool) {
  if (!pool || typeof pool.query !== 'function' || typeof pool.connect !== 'function') throw unavailable('A PostgreSQL pool is required.');
  return {
    get: async function (value) { return view(row(await pool.query('SELECT * FROM codely_auth_throttle WHERE scope_hash=$1', [scopeHash(value)]))); },
    recordFailure: async function (value, at, settings) {
      const hash = scopeHash(value), rules = policy(settings), now = at ? new Date(at) : new Date();
      if (!Number.isFinite(now.getTime())) throw persistenceError('A valid throttle timestamp is required.', 'invalid_throttle_timestamp', 400);
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        let current = row(await client.query('SELECT * FROM codely_auth_throttle WHERE scope_hash=$1 FOR UPDATE', [hash]));
        if (!current) current = row(await client.query('INSERT INTO codely_auth_throttle (scope_hash,window_started_at,updated_at) VALUES ($1,$2,$2) RETURNING *', [hash, now.toISOString()]));
        let count = Number(current.failure_count), locks = Number(current.lock_count), started = new Date(current.window_started_at), lockedUntil = current.locked_until ? new Date(current.locked_until) : null;
        if (now.getTime() - started.getTime() >= rules.windowMs) { count = 0; started = now; }
        count += 1;
        if (count >= rules.lockAfter) { const duration = Math.min(rules.lockMs * Math.pow(2, locks), rules.lockMaxMs); lockedUntil = new Date(now.getTime() + duration); locks += 1; count = 0; }
        const updated = row(await client.query('UPDATE codely_auth_throttle SET failure_count=$1,lock_count=$2,locked_until=$3,window_started_at=$4,updated_at=$5 WHERE scope_hash=$6 RETURNING *', [count, locks, lockedUntil ? lockedUntil.toISOString() : null, started.toISOString(), now.toISOString(), hash]));
        await client.query('COMMIT'); return view(updated);
      } catch (error) { try { await client.query('ROLLBACK'); } catch (ignore) {} throw error; } finally { client.release(); }
    },
    clear: async function (value) { return !!row(await pool.query('DELETE FROM codely_auth_throttle WHERE scope_hash=$1 RETURNING scope_hash', [scopeHash(value)])); }
  };
}

module.exports = { createPostgresAuthThrottleRepository, scopeHash, policy };
