'use strict';

const { DRIVERS, validateRepositorySet, persistenceError } = require('./contracts.js');
const { loadPersistenceConfig } = require('./config.js');
const { createLegacyJsonSources } = require('./legacy-json.js');
const { createPostgresPool, verifyPostgresPool, closePostgresPool } = require('./pool.js');
const { createPostgresAccountRepository } = require('./accounts.js');
const { createPostgresSessionRepository } = require('./sessions.js');
const { createPostgresAuthThrottleRepository } = require('./auth-throttle.js');
const { createPostgresProjectRepository } = require('./postgres.js');
const { createPostgresPersonalizationRepository } = require('./personalization.js');
const { createPostgresBrandRepository, createPostgresAssetRepository } = require('./brands-assets.js');
const { createPostgresUsageRepository, createPostgresIdempotencyRepository } = require('./usage-idempotency.js');

function postgresRepositories(pool) {
  return Object.freeze({
    accounts: createPostgresAccountRepository(pool),
    sessions: createPostgresSessionRepository(pool),
    authThrottle: createPostgresAuthThrottleRepository(pool),
    projects: createPostgresProjectRepository(pool),
    personalization: createPostgresPersonalizationRepository(pool),
    brands: createPostgresBrandRepository(pool),
    assets: createPostgresAssetRepository(pool),
    usage: createPostgresUsageRepository(pool),
    idempotency: createPostgresIdempotencyRepository(pool)
  });
}

function assertLegacyApplicationDriver(config) {
  if (!config || config.driver !== DRIVERS.POSTGRES) return config;
  throw persistenceError(
    'PostgreSQL is configured, but this application build does not yet have every required repository wired. Codely stopped instead of using local JSON.',
    'postgres_application_wiring_incomplete',
    503
  );
}

async function initializePersistence(options) {
  options = options || {};
  const config = options.config || loadPersistenceConfig(options.env);
  if (config.driver === DRIVERS.JSON) {
    return Object.freeze({
      driver: DRIVERS.JSON,
      shared: false,
      config: config,
      legacy: createLegacyJsonSources(options.dataDir, options.legacyOptions),
      close: async function () {}
    });
  }

  const makePool = options.createPool || createPostgresPool;
  const pool = makePool(config, options.poolOptions);
  try {
    await (options.verifyPool || verifyPostgresPool)(pool, config.expectedSchemaVersion, options.verifyOptions);
    const repositories = (options.createRepositories || postgresRepositories)(pool);
    if (!options.allowPartial) validateRepositorySet(repositories);
    return Object.freeze({
      driver: DRIVERS.POSTGRES,
      shared: true,
      config: config,
      pool: pool,
      repositories: repositories,
      complete: !options.allowPartial,
      close: async function () { await (options.closePool || closePostgresPool)(pool); }
    });
  } catch (error) {
    await (options.closePool || closePostgresPool)(pool);
    throw error;
  }
}

module.exports = { initializePersistence, postgresRepositories, assertLegacyApplicationDriver };
