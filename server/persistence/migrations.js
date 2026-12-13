'use strict';

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { unavailable, persistenceError } = require('./contracts.js');

const CHECKSUM_SENTINEL = '__CODELY_MIGRATION_CHECKSUM__';

function normalizeForChecksum(sql) {
  const normalized = String(sql || '').replace(/\r\n/g, '\n');
  const replaced = normalized.replace(/(VALUES\s*\(\s*\d+\s*,\s*'[^']+'\s*,\s*)'[^']*'(\s*\))/i, "$1'" + CHECKSUM_SENTINEL + "'$2");
  if (replaced === normalized) throw persistenceError('Migration checksum record is missing.', 'invalid_migration_file', 500);
  return replaced;
}

function migrationChecksum(sql) {
  return crypto.createHash('sha256').update(normalizeForChecksum(sql), 'utf8').digest('hex');
}

function loadExpectedMigrations(root) {
  const directory = path.join(root, 'migrations', 'postgres');
  const manifestPath = path.join(directory, 'manifest.json');
  let manifest;
  try { manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')); }
  catch (error) { throw unavailable('The PostgreSQL migration manifest is missing or invalid.'); }
  if (!manifest || manifest.version !== 1 || !Array.isArray(manifest.migrations) || !manifest.migrations.length) throw unavailable('The PostgreSQL migration manifest is incomplete.');
  const seenNames = new Set(), expected = manifest.migrations.map(function (entry, index) {
    if (!entry || entry.version !== index + 1 || !/^[a-z0-9_]{3,80}$/.test(entry.name || '') || !/^\d{3}_[a-z0-9_]+\.sql$/.test(entry.file || '') || !/^[0-9a-f]{64}$/.test(entry.sha256 || '')) throw unavailable('The PostgreSQL migration manifest has an invalid entry.');
    if (seenNames.has(entry.name)) throw unavailable('The PostgreSQL migration manifest contains a duplicate name.');
    seenNames.add(entry.name);
    const filePath = path.join(directory, entry.file);
    const sql = fs.readFileSync(filePath, 'utf8'), actual = migrationChecksum(sql);
    if (actual !== entry.sha256) throw unavailable('A PostgreSQL migration file does not match its approved checksum.');
    return Object.freeze({ version: entry.version, name: entry.name, file: entry.file, sha256: entry.sha256, sql: sql });
  });
  return Object.freeze(expected);
}

async function assertMigrationHistory(pool, expected) {
  if (!pool || typeof pool.query !== 'function') throw unavailable('A PostgreSQL pool is required.');
  const result = await pool.query('SELECT version,name,checksum FROM codely_schema_migrations ORDER BY version');
  const actual = result && Array.isArray(result.rows) ? result.rows : [];
  if (actual.length !== expected.length) throw persistenceError('Database migration history does not match this Codely release.', 'schema_migration_mismatch', 503, { expectedCount: expected.length, actualCount: actual.length });
  for (let index = 0; index < expected.length; index += 1) {
    const wanted = expected[index], found = actual[index] || {};
    if (Number(found.version) !== wanted.version || found.name !== wanted.name || found.checksum !== wanted.sha256) {
      throw persistenceError('Database migration history does not match this Codely release.', 'schema_migration_mismatch', 503, { expectedVersion: wanted.version, actualVersion: Number(found.version) || null });
    }
  }
  return actual.length;
}

module.exports = { CHECKSUM_SENTINEL, normalizeForChecksum, migrationChecksum, loadExpectedMigrations, assertMigrationHistory };
