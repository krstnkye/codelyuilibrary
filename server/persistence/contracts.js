'use strict';

const DRIVERS = Object.freeze({ JSON: 'json', POSTGRES: 'postgres' });
const SCHEMA_VERSION = 3;

function persistenceError(message, code, status, details) {
  const error = new Error(message);
  error.code = code || 'persistence_error';
  error.status = status || 500;
  if (details) error.details = details;
  return error;
}

function requireUuid(value, field) {
  const text = String(value || '');
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(text)) {
    throw persistenceError((field || 'id') + ' must be a UUID.', 'invalid_identifier', 400);
  }
  return text.toLowerCase();
}

function requireRevision(value, field) {
  if (!Number.isSafeInteger(value) || value < 1) {
    throw persistenceError((field || 'revision') + ' must be a positive integer.', 'invalid_revision', 400);
  }
  return value;
}

function revisionConflict(currentRevision) {
  return persistenceError('This record changed on another device. Reload it before saving again.', 'revision_conflict', 409, { currentRevision: currentRevision });
}

function unavailable(message) {
  return persistenceError(message || 'Shared persistence is unavailable. Your changes were not synchronized.', 'persistence_unavailable', 503);
}

function assertRepository(name, repository, methods) {
  if (!repository || typeof repository !== 'object') throw persistenceError(name + ' repository is required.', 'invalid_repository', 500);
  methods.forEach(function (method) {
    if (typeof repository[method] !== 'function') throw persistenceError(name + ' repository must implement ' + method + '().', 'invalid_repository', 500);
  });
  return repository;
}

const REQUIRED = Object.freeze({
  accounts: ['list', 'findById', 'findByEmail', 'create', 'update'],
  sessions: ['create', 'findByTokenHash', 'touch', 'revoke', 'revokeForAccount'],
  authThrottle: ['get', 'recordFailure', 'clear'],
  projects: ['create', 'list', 'get', 'save', 'update', 'history', 'getRevision', 'restoreRevision', 'duplicate', 'updateBrain', 'clearBrain', 'projectContext', 'setArchived'],
  personalization: ['getSettings', 'saveSettings', 'listFavorites', 'replaceFavorites', 'listCollections', 'saveCollection'],
  brands: ['list', 'get', 'save'],
  assets: ['list', 'get', 'create', 'markDeleted'],
  usage: ['reserve', 'commit', 'release', 'summary', 'cleanupAbandoned', 'adminSummary'],
  idempotency: ['claim', 'markDispatched', 'complete', 'fail', 'cleanupExpired']
});

function validateRepositorySet(repositories) {
  Object.keys(REQUIRED).forEach(function (name) { assertRepository(name, repositories[name], REQUIRED[name]); });
  return repositories;
}

module.exports = {
  DRIVERS,
  SCHEMA_VERSION,
  REQUIRED,
  persistenceError,
  requireUuid,
  requireRevision,
  revisionConflict,
  unavailable,
  assertRepository,
  validateRepositorySet
};
