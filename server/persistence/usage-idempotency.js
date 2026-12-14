'use strict';

const { requireUuid, unavailable, persistenceError } = require('./contracts.js');
const { withOwner } = require('./postgres.js');

function row(result) { return result && Array.isArray(result.rows) ? result.rows[0] || null : null; }
function positive(value, field, maximum) { if (!Number.isSafeInteger(value) || value < 1 || value > (maximum || 1000000)) throw persistenceError(field + ' is invalid.', 'invalid_' + field, 400); return value; }
function surface(value) { const text = String(value || ''); if (!['ask-codely', 'ai-studio', 'project-tool'].includes(text)) throw persistenceError('AI surface is invalid.', 'invalid_ai_surface', 400); return text; }
function day(value) { const date = value ? new Date(value) : new Date(); if (!Number.isFinite(date.getTime())) throw persistenceError('Usage timestamp is invalid.', 'invalid_usage_timestamp', 400); return date.toISOString().slice(0, 10); }
function timestamp(value, field) { const date = new Date(value); if (!Number.isFinite(date.getTime())) throw persistenceError((field || 'timestamp') + ' is invalid.', 'invalid_' + (field || 'timestamp'), 400); return date.toISOString(); }
function usageView(record) { return record ? { id: record.id, accountId: record.account_id, requestId: record.request_id, surface: record.surface, status: record.status, requestUnits: Number(record.request_units), provider: record.provider || null, model: record.model || null, providerMetadata: record.provider_metadata || {}, reservedAt: new Date(record.reserved_at).toISOString(), finalizedAt: record.finalized_at ? new Date(record.finalized_at).toISOString() : null } : null; }

function createPostgresUsageRepository(pool) {
  if (!pool || typeof pool.connect !== 'function') throw unavailable('A PostgreSQL pool is required.');
  return {
    reserve: async function (accountId, input) {
      input = input || {}; requireUuid(accountId, 'accountId'); const requestId = requireUuid(input.requestId, 'requestId'), units = positive(input.requestUnits || 1, 'request_units', 1000), accountLimit = positive(input.accountDailyLimit, 'account_daily_limit'), serverLimit = positive(input.serverDailyLimit, 'server_daily_limit'), utcDay = day(input.at);
      const client = await pool.connect();
      try {
        await client.query('BEGIN'); await client.query("SELECT set_config('codely.account_id',$1,true)", [accountId]);
        await client.query("SELECT pg_advisory_xact_lock(hashtext('codely-usage-server:' || $1))", [utcDay]);
        await client.query("SELECT pg_advisory_xact_lock(hashtext('codely-usage-account:' || $1 || ':' || $2))", [accountId, utcDay]);
        const existing = row(await client.query('SELECT * FROM codely_ai_usage_ledger WHERE account_id=$1 AND request_id=$2', [accountId, requestId]));
        if (existing) { await client.query('COMMIT'); return { accepted: true, duplicate: true, usage: usageView(existing) }; }
        if (input.abandonBefore) await client.query("UPDATE codely_ai_usage_ledger SET status='released',finalized_at=now(),provider_metadata=provider_metadata || '{\"recovery\":\"abandoned-reservation\"}'::jsonb WHERE account_id=$1 AND status='reserved' AND reserved_at<$2::timestamptz", [accountId, timestamp(input.abandonBefore, 'abandon_before')]);
        const counts = row(await client.query("SELECT coalesce(sum(request_units) FILTER (WHERE account_id=$1),0)::int AS account_units,coalesce(sum(request_units),0)::int AS server_units FROM codely_ai_usage_ledger WHERE reserved_at >= $2::date AND reserved_at < ($2::date + interval '1 day') AND status IN ('reserved','committed','failed')", [accountId, utcDay]));
        if (Number(counts.account_units) + units > accountLimit || Number(counts.server_units) + units > serverLimit) { await client.query('ROLLBACK'); return { accepted: false, duplicate: false, reason: Number(counts.account_units) + units > accountLimit ? 'account_limit' : 'server_limit', accountUsed: Number(counts.account_units), serverUsed: Number(counts.server_units) }; }
        const inserted = row(await client.query('INSERT INTO codely_ai_usage_ledger(account_id,request_id,surface,status,request_units,reserved_at) VALUES($1,$2,$3,\'reserved\',$4,coalesce($5::timestamptz,now())) RETURNING *', [accountId, requestId, surface(input.surface), units, input.at || null]));
        await client.query('COMMIT'); return { accepted: true, duplicate: false, usage: usageView(inserted) };
      } catch (error) { try { await client.query('ROLLBACK'); } catch (ignore) {} throw error; } finally { client.release(); }
    },
    commit: async function (accountId, requestId, input) { requireUuid(requestId, 'requestId'); input = input || {}; return withOwner(pool, accountId, async function (client) { return usageView(row(await client.query("UPDATE codely_ai_usage_ledger SET status='committed',provider=$1,model=$2,provider_metadata=$3::jsonb,finalized_at=now() WHERE account_id=$4 AND request_id=$5 AND status='reserved' RETURNING *", [String(input.provider || '').slice(0, 80) || null, String(input.model || '').slice(0, 160) || null, JSON.stringify(input.providerMetadata || {}), accountId, requestId]))); }); },
    release: async function (accountId, requestId, failed) { requireUuid(requestId, 'requestId'); return withOwner(pool, accountId, async function (client) { return usageView(row(await client.query("UPDATE codely_ai_usage_ledger SET status=$1,finalized_at=now() WHERE account_id=$2 AND request_id=$3 AND status='reserved' RETURNING *", [failed ? 'failed' : 'released', accountId, requestId]))); }); },
    summary: async function (accountId, at) { const utcDay = day(at); return withOwner(pool, accountId, async function (client) { const result = row(await client.query("SELECT coalesce(sum(request_units) FILTER (WHERE status IN ('reserved','committed','failed')),0)::int AS used,coalesce(sum(request_units) FILTER (WHERE status='reserved'),0)::int AS reserved,coalesce(sum(request_units) FILTER (WHERE status='committed'),0)::int AS committed FROM codely_ai_usage_ledger WHERE account_id=$1 AND reserved_at >= $2::date AND reserved_at < ($2::date + interval '1 day')", [accountId, utcDay])); return { day: utcDay, used: Number(result.used), reserved: Number(result.reserved), committed: Number(result.committed) }; }); }
  };
}

function idempotencyInput(operation, key, requestHash, expiresAt) {
  operation = String(operation || '').trim(); key = String(key || '').trim(); requestHash = String(requestHash || '').toLowerCase(); const expires = new Date(expiresAt);
  if (!/^[a-z][a-z0-9:_-]{2,79}$/.test(operation)) throw persistenceError('Idempotent operation is invalid.', 'invalid_operation', 400);
  if (!/^[A-Za-z0-9_-]{16,160}$/.test(key)) throw persistenceError('Idempotency key is invalid.', 'invalid_idempotency_key', 400);
  if (!/^[0-9a-f]{64}$/.test(requestHash)) throw persistenceError('Request hash is invalid.', 'invalid_request_hash', 400);
  if (!Number.isFinite(expires.getTime()) || expires <= new Date()) throw persistenceError('Idempotency expiry is invalid.', 'invalid_idempotency_expiry', 400);
  return { operation: operation, key: key, requestHash: requestHash, expiresAt: expires.toISOString() };
}
function createPostgresIdempotencyRepository(pool) {
  if (!pool || typeof pool.connect !== 'function') throw unavailable('A PostgreSQL pool is required.');
  return {
    claim: async function (accountId, operation, key, requestHash, expiresAt) { const input = idempotencyInput(operation, key, requestHash, expiresAt); return withOwner(pool, accountId, async function (client) { const params = [accountId, input.operation, input.key, input.requestHash, input.expiresAt]; const inserted = row(await client.query("INSERT INTO codely_idempotency(account_id,operation,idempotency_key,request_hash,status,expires_at) VALUES($1,$2,$3,$4,'processing',$5) ON CONFLICT DO NOTHING RETURNING *", params)); if (inserted) return { state: 'claimed', recovered: false }; const recovered = row(await client.query("UPDATE codely_idempotency SET request_hash=$4,status='processing',response_status=null,response_body=null,created_at=now(),expires_at=$5 WHERE account_id=$1 AND operation=$2 AND idempotency_key=$3 AND expires_at<=now() RETURNING *", params)); if (recovered) return { state: 'claimed', recovered: true }; const existing = row(await client.query('SELECT * FROM codely_idempotency WHERE account_id=$1 AND operation=$2 AND idempotency_key=$3', [accountId, input.operation, input.key])); if (!existing) throw unavailable('The idempotency claim could not be resolved.'); if (existing.request_hash !== input.requestHash) throw persistenceError('Idempotency key was already used for different input.', 'idempotency_conflict', 409); return { state: existing.status === 'completed' ? 'replay' : existing.status, responseStatus: existing.response_status || null, responseBody: existing.response_body || null }; }); },
    complete: async function (accountId, operation, key, status, body) { positive(status, 'response_status', 599); return withOwner(pool, accountId, async function (client) { return !!row(await client.query("UPDATE codely_idempotency SET status='completed',response_status=$1,response_body=$2::jsonb WHERE account_id=$3 AND operation=$4 AND idempotency_key=$5 AND status='processing' RETURNING account_id", [status, JSON.stringify(body == null ? null : body), accountId, operation, key])); }); },
    fail: async function (accountId, operation, key, status, body) { positive(status, 'response_status', 599); return withOwner(pool, accountId, async function (client) { return !!row(await client.query("UPDATE codely_idempotency SET status='failed',response_status=$1,response_body=$2::jsonb WHERE account_id=$3 AND operation=$4 AND idempotency_key=$5 AND status='processing' RETURNING account_id", [status, JSON.stringify(body == null ? null : body), accountId, operation, key])); }); }
  };
}

module.exports = { createPostgresUsageRepository, createPostgresIdempotencyRepository, usageView, idempotencyInput, day, timestamp };
