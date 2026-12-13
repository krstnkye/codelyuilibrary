'use strict';

const { DRIVERS, SCHEMA_VERSION, persistenceError } = require('./contracts.js');

function bool(value, fallback) {
  if (value == null || value === '') return fallback;
  if (/^(1|true|yes)$/i.test(String(value))) return true;
  if (/^(0|false|no)$/i.test(String(value))) return false;
  throw persistenceError('Invalid boolean persistence setting.', 'invalid_persistence_config', 500);
}

function integer(value, fallback, minimum, maximum, name) {
  if (value == null || value === '') return fallback;
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed < minimum || parsed > maximum) {
    throw persistenceError((name || 'Persistence integer') + ' must be between ' + minimum + ' and ' + maximum + '.', 'invalid_persistence_config', 500);
  }
  return parsed;
}

function loadPersistenceConfig(env) {
  env = env || process.env;
  const driver = String(env.CODELY_PERSISTENCE_DRIVER || DRIVERS.JSON).trim().toLowerCase();
  if (driver !== DRIVERS.JSON && driver !== DRIVERS.POSTGRES) {
    throw persistenceError('CODELY_PERSISTENCE_DRIVER must be json or postgres.', 'invalid_persistence_driver', 500);
  }
  const databaseUrl = String(env.DATABASE_URL || '').trim();
  if (driver === DRIVERS.POSTGRES && !databaseUrl) {
    throw persistenceError('DATABASE_URL is required when PostgreSQL persistence is selected. Codely will not silently fall back to device-local storage.', 'database_url_required', 503);
  }
  if (databaseUrl && !/^postgres(?:ql)?:\/\//i.test(databaseUrl)) {
    throw persistenceError('DATABASE_URL must use the postgres:// or postgresql:// scheme.', 'invalid_database_url', 500);
  }
  const environment = String(env.CODELY_ENVIRONMENT || 'development').trim().toLowerCase();
  if (!/^(development|test|staging|production)$/.test(environment)) {
    throw persistenceError('CODELY_ENVIRONMENT must be development, test, staging or production.', 'invalid_environment', 500);
  }
  if (environment === 'test' && databaseUrl && !bool(env.CODELY_ALLOW_TEST_DATABASE, false)) {
    throw persistenceError('Database-backed tests require CODELY_ALLOW_TEST_DATABASE=true and an isolated synthetic database.', 'test_database_not_authorized', 500);
  }
  return Object.freeze({
    driver: driver,
    environment: environment,
    databaseUrl: databaseUrl || null,
    ssl: bool(env.CODELY_DATABASE_SSL, environment === 'production' || environment === 'staging'),
    sslCa: String(env.CODELY_DATABASE_CA || '').replace(/\\n/g, '\n').trim() || null,
    poolMax: integer(env.CODELY_DATABASE_POOL_MAX, 10, 1, 30, 'CODELY_DATABASE_POOL_MAX'),
    connectTimeoutMs: integer(env.CODELY_DATABASE_CONNECT_TIMEOUT_MS, 5000, 500, 30000, 'CODELY_DATABASE_CONNECT_TIMEOUT_MS'),
    idleTimeoutMs: integer(env.CODELY_DATABASE_IDLE_TIMEOUT_MS, 30000, 1000, 300000, 'CODELY_DATABASE_IDLE_TIMEOUT_MS'),
    statementTimeoutMs: integer(env.CODELY_DATABASE_STATEMENT_TIMEOUT_MS, 15000, 1000, 120000, 'CODELY_DATABASE_STATEMENT_TIMEOUT_MS'),
    expectedSchemaVersion: SCHEMA_VERSION,
    shared: driver === DRIVERS.POSTGRES
  });
}

module.exports = { loadPersistenceConfig, integer };
