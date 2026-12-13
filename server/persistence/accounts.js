'use strict';

const { requireUuid, unavailable, persistenceError } = require('./contracts.js');

function row(result) { return result && Array.isArray(result.rows) ? result.rows[0] || null : null; }
function iso(value) { return value == null ? null : new Date(value).toISOString(); }
function email(value) {
  const normalized = String(value || '').trim().toLowerCase();
  if (!normalized || normalized.length > 254 || !normalized.includes('@')) throw persistenceError('A valid normalized email is required.', 'invalid_email', 400);
  return normalized;
}
function passwordHash(value) {
  if (value == null) return null;
  const hash = String(value);
  if (!/^scrypt\$\d+\$\d+\$\d+\$[A-Za-z0-9+/=]+\$[A-Za-z0-9+/=]+$/.test(hash)) throw persistenceError('The password hash format is unsupported.', 'invalid_password_hash', 400);
  return hash;
}
function oneOf(value, allowed, field) {
  const text = String(value || '');
  if (!allowed.includes(text)) throw persistenceError(field + ' is invalid.', 'invalid_' + field, 400);
  return text;
}
function positive(value, field) {
  if (!Number.isSafeInteger(value) || value < 1) throw persistenceError(field + ' must be a positive integer.', 'invalid_' + field, 400);
  return value;
}
function dateOrNull(value, field) {
  if (value == null || value === '') return null;
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) throw persistenceError(field + ' must be a valid timestamp.', 'invalid_' + field, 400);
  return date.toISOString();
}
function accountView(record) {
  if (!record) return null;
  return {
    id: record.id,
    email: record.email,
    name: record.name || '',
    avatar: record.avatar || '',
    role: record.role,
    status: record.status,
    hash: record.password_hash || null,
    sessionVersion: Number(record.session_version),
    disabled: !!record.disabled,
    mustChangePassword: !!record.must_change_password,
    paymentConfirmed: !!record.payment_confirmed,
    approvedAt: iso(record.approved_at),
    approvedBy: record.approved_by || null,
    tempExpiresAt: iso(record.temp_expires_at),
    accessExpiresAt: iso(record.access_expires_at),
    createdAt: iso(record.created_at),
    updatedAt: iso(record.updated_at),
    lastLoginAt: iso(record.last_login_at)
  };
}

const UPDATE_COLUMNS = Object.freeze({
  name: 'name', avatar: 'avatar', role: 'role', status: 'status', hash: 'password_hash',
  sessionVersion: 'session_version', disabled: 'disabled', mustChangePassword: 'must_change_password',
  paymentConfirmed: 'payment_confirmed', approvedAt: 'approved_at', approvedBy: 'approved_by',
  tempExpiresAt: 'temp_expires_at', accessExpiresAt: 'access_expires_at', lastLoginAt: 'last_login_at'
});

function normalizePatch(patch) {
  const keys = Object.keys(patch || {}).filter(function (key) { return UPDATE_COLUMNS[key]; });
  if (!keys.length) throw persistenceError('No supported account fields were supplied.', 'invalid_account_update', 400);
  return keys.map(function (key) {
    let value = patch[key];
    if (key === 'hash') value = passwordHash(value);
    if (key === 'name') value = String(value || '').trim().slice(0, 80);
    if (key === 'avatar') value = String(value || '').slice(0, 65536);
    if (key === 'sessionVersion') value = positive(value, 'session_version');
    if (key === 'role') value = oneOf(value, ['user', 'admin'], 'role');
    if (key === 'status') value = oneOf(value, ['pending', 'active', 'rejected'], 'status');
    if (['approvedAt', 'tempExpiresAt', 'accessExpiresAt', 'lastLoginAt'].includes(key)) value = dateOrNull(value, key);
    return { column: UPDATE_COLUMNS[key], value: value };
  });
}

function createPostgresAccountRepository(pool) {
  if (!pool || typeof pool.query !== 'function') throw unavailable('A PostgreSQL pool is required.');
  return {
    list: async function () {
      const result = await pool.query('SELECT * FROM codely_accounts ORDER BY created_at DESC');
      return result && Array.isArray(result.rows) ? result.rows.map(accountView) : [];
    },
    findById: async function (id) {
      requireUuid(id, 'accountId');
      return accountView(row(await pool.query('SELECT * FROM codely_accounts WHERE id=$1', [id])));
    },
    findByEmail: async function (value) {
      const normalized = email(value);
      return accountView(row(await pool.query('SELECT * FROM codely_accounts WHERE email=$1', [normalized])));
    },
    create: async function (record) {
      record = record || {};
      const id = record.id == null ? null : requireUuid(record.id, 'accountId');
      const normalizedEmail = email(record.email);
      const hash = passwordHash(record.hash), role = oneOf(record.role || 'user', ['user', 'admin'], 'role'), status = oneOf(record.status || 'pending', ['pending', 'active', 'rejected'], 'status'), sessionVersion = positive(record.sessionVersion || 1, 'session_version');
      const result = await pool.query(
        'INSERT INTO codely_accounts (id,email,name,avatar,role,status,password_hash,session_version,disabled,must_change_password,payment_confirmed,approved_at,approved_by,temp_expires_at,access_expires_at,created_at,last_login_at) VALUES (coalesce($1,gen_random_uuid()),$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,coalesce($16,now()),$17) RETURNING *',
        [id, normalizedEmail, String(record.name || '').trim().slice(0, 80), String(record.avatar || '').slice(0, 65536), role, status, hash, sessionVersion, !!record.disabled, !!record.mustChangePassword, !!record.paymentConfirmed, dateOrNull(record.approvedAt, 'approvedAt'), record.approvedBy || null, dateOrNull(record.tempExpiresAt, 'tempExpiresAt'), dateOrNull(record.accessExpiresAt, 'accessExpiresAt'), dateOrNull(record.createdAt, 'createdAt'), dateOrNull(record.lastLoginAt, 'lastLoginAt')]
      );
      return accountView(row(result));
    },
    update: async function (id, patch) {
      requireUuid(id, 'accountId');
      const fields = normalizePatch(patch), values = fields.map(function (field) { return field.value; });
      const sets = fields.map(function (field, index) { return field.column + '=$' + (index + 1); });
      values.push(id);
      return accountView(row(await pool.query('UPDATE codely_accounts SET ' + sets.join(',') + ',updated_at=now() WHERE id=$' + values.length + ' RETURNING *', values)));
    }
  };
}

module.exports = { createPostgresAccountRepository, accountView, normalizePatch, passwordHash, dateOrNull };
