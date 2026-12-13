'use strict';

const { DRIVERS, unavailable } = require('./contracts.js');
const { assertSchemaCompatibility } = require('./postgres.js');
const path = require('path');
const { loadExpectedMigrations } = require('./migrations.js');

function createPostgresPool(config, options) {
  options = options || {};
  if (!config || config.driver !== DRIVERS.POSTGRES || !config.databaseUrl) {
    throw unavailable('PostgreSQL persistence is not configured. Codely will not fall back to JSON storage.');
  }
  const pg = options.pg || require('pg');
  if (!pg || typeof pg.Pool !== 'function') throw unavailable('The PostgreSQL driver is unavailable. Run npm ci before starting shared persistence.');
  const pool = new pg.Pool({
    connectionString: config.databaseUrl,
    application_name: 'codely',
    max: config.poolMax,
    connectionTimeoutMillis: config.connectTimeoutMs,
    idleTimeoutMillis: config.idleTimeoutMs,
    statement_timeout: config.statementTimeoutMs,
    query_timeout: config.statementTimeoutMs,
    ssl: config.ssl ? { rejectUnauthorized: true, ca: config.sslCa || undefined } : false
  });
  if (typeof pool.on === 'function') {
    pool.on('error', function (error) {
      if (typeof options.onPoolError === 'function') options.onPoolError({ code: error && error.code || 'postgres_pool_error', message: 'The shared database connection failed.' });
    });
  }
  return pool;
}

async function verifyPostgresPool(pool, expectedSchemaVersion, options) {
  if (!pool || typeof pool.query !== 'function') throw unavailable('A PostgreSQL pool is required.');
  try {
    await pool.query('SELECT 1 AS ready');
    const expected = options && options.expectedMigrations || loadExpectedMigrations(options && options.root || path.join(__dirname, '..', '..'));
    await assertSchemaCompatibility(pool, expectedSchemaVersion, expected);
    return { ready: true, schemaVersion: expectedSchemaVersion };
  } catch (error) {
    if (error && error.code === 'schema_version_mismatch') throw error;
    const wrapped = unavailable('The shared database is unavailable. Codely did not switch to local JSON storage.');
    wrapped.causeCode = error && error.code || 'postgres_unavailable';
    throw wrapped;
  }
}

async function closePostgresPool(pool) {
  if (pool && typeof pool.end === 'function') await pool.end();
}

module.exports = { createPostgresPool, verifyPostgresPool, closePostgresPool };
