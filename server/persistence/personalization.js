'use strict';

const { requireUuid, requireRevision, revisionConflict, unavailable, persistenceError } = require('./contracts.js');
const { withOwner } = require('./postgres.js');

const MAX_SETTINGS_BYTES = 64 * 1024, MAX_FAVORITES = 1000, MAX_COLLECTION_ITEMS = 500, MAX_RECENT = 100;

function rows(result) { return result && Array.isArray(result.rows) ? result.rows : []; }
function row(result) { return rows(result)[0] || null; }
function resourceId(value) {
  const id = String(value || '').trim();
  if (!/^[a-z0-9][a-z0-9:_-]{0,159}$/i.test(id)) throw persistenceError('A valid canonical resource key is required.', 'invalid_resource_id', 400);
  return id;
}
function resourceIds(values, limit) {
  if (!Array.isArray(values)) throw persistenceError('Resource identifiers must be an array.', 'invalid_resource_ids', 400);
  const unique = Array.from(new Set(values.map(resourceId)));
  if (unique.length > limit) throw persistenceError('Too many resource identifiers were supplied.', 'resource_limit', 400);
  return unique;
}
function safeDocument(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw persistenceError('Account settings must be an object.', 'invalid_settings', 400);
  const seen = new Set();
  function inspect(input) {
    if (!input || typeof input !== 'object') return;
    if (seen.has(input)) throw persistenceError('Account settings must be serializable.', 'invalid_settings', 400);
    seen.add(input);
    Object.keys(input).forEach(function (key) {
      if (/(password|passwd|secret|api.?key|access.?token|refresh.?token|session.?token)/i.test(key)) throw persistenceError('Credentials cannot be stored in account settings.', 'unsafe_settings', 400);
      inspect(input[key]);
    });
  }
  inspect(value);
  let text;
  try { text = JSON.stringify(value); } catch (error) { throw persistenceError('Account settings must be serializable.', 'invalid_settings', 400); }
  if (Buffer.byteLength(text, 'utf8') > MAX_SETTINGS_BYTES) throw persistenceError('Account settings are too large.', 'settings_too_large', 413);
  const copy = JSON.parse(text);
  if (copy.recentlyUsed != null) copy.recentlyUsed = resourceIds(copy.recentlyUsed, MAX_RECENT);
  return copy;
}
function settingsView(record) {
  if (!record) return { revision: 0, settings: {}, preferences: {}, recentlyUsed: [], updatedAt: null };
  const settings = record.settings || {};
  return {
    revision: Number(record.revision),
    settings: JSON.parse(JSON.stringify(settings)),
    preferences: settings.preferences && typeof settings.preferences === 'object' && !Array.isArray(settings.preferences) ? JSON.parse(JSON.stringify(settings.preferences)) : {},
    recentlyUsed: Array.isArray(settings.recentlyUsed) ? settings.recentlyUsed.slice() : [],
    updatedAt: new Date(record.updated_at).toISOString()
  };
}
function collectionView(record, items) {
  return {
    id: record.id,
    name: record.name,
    description: record.description || '',
    revision: Number(record.revision),
    resources: (items || []).map(function (item) { return item.resource_id; }),
    createdAt: new Date(record.created_at).toISOString(),
    updatedAt: new Date(record.updated_at).toISOString()
  };
}

function createPostgresPersonalizationRepository(pool) {
  if (!pool || typeof pool.connect !== 'function') throw unavailable('A PostgreSQL pool is required.');
  return {
    getSettings: async function (accountId) {
      return withOwner(pool, accountId, async function (client) {
        return settingsView(row(await client.query('SELECT settings,revision,updated_at FROM codely_account_settings WHERE account_id=$1', [accountId])));
      });
    },
    saveSettings: async function (accountId, baseRevision, document) {
      const settings = safeDocument(document);
      return withOwner(pool, accountId, async function (client) {
        const current = row(await client.query('SELECT revision FROM codely_account_settings WHERE account_id=$1 FOR UPDATE', [accountId]));
        if (!current) {
          if (baseRevision != null && baseRevision !== 0) throw revisionConflict(0);
          return settingsView(row(await client.query('INSERT INTO codely_account_settings(account_id,settings) VALUES($1,$2::jsonb) RETURNING settings,revision,updated_at', [accountId, JSON.stringify(settings)])));
        }
        requireRevision(baseRevision, 'baseRevision');
        if (Number(current.revision) !== baseRevision) throw revisionConflict(Number(current.revision));
        return settingsView(row(await client.query('UPDATE codely_account_settings SET settings=$1::jsonb,revision=revision+1,updated_at=now() WHERE account_id=$2 AND revision=$3 RETURNING settings,revision,updated_at', [JSON.stringify(settings), accountId, baseRevision])));
      });
    },
    listFavorites: async function (accountId) {
      return withOwner(pool, accountId, async function (client) {
        return rows(await client.query('SELECT resource_id FROM codely_favorites WHERE account_id=$1 ORDER BY created_at,resource_id', [accountId])).map(function (item) { return item.resource_id; });
      });
    },
    replaceFavorites: async function (accountId, values) {
      const ids = resourceIds(values, MAX_FAVORITES);
      return withOwner(pool, accountId, async function (client) {
        await client.query('DELETE FROM codely_favorites WHERE account_id=$1', [accountId]);
        for (const id of ids) await client.query('INSERT INTO codely_favorites(account_id,resource_id) VALUES($1,$2)', [accountId, id]);
        return ids.slice();
      });
    },
    listCollections: async function (accountId) {
      return withOwner(pool, accountId, async function (client) {
        const collections = rows(await client.query('SELECT * FROM codely_collections WHERE account_id=$1 ORDER BY updated_at DESC', [accountId]));
        if (!collections.length) return [];
        const items = rows(await client.query('SELECT collection_id,resource_id,position FROM codely_collection_items WHERE collection_id=ANY($1::uuid[]) ORDER BY collection_id,position,resource_id', [collections.map(function (item) { return item.id; })]));
        return collections.map(function (item) { return collectionView(item, items.filter(function (entry) { return entry.collection_id === item.id; })); });
      });
    },
    saveCollection: async function (accountId, input) {
      input = input || {};
      const id = input.id == null ? null : requireUuid(input.id, 'collectionId');
      const name = String(input.name || '').trim();
      if (!name || name.length > 120) throw persistenceError('Collection name must be between 1 and 120 characters.', 'invalid_collection_name', 400);
      const description = String(input.description || '').trim().slice(0, 1000), ids = resourceIds(input.resources || [], MAX_COLLECTION_ITEMS);
      return withOwner(pool, accountId, async function (client) {
        let record;
        if (!id) record = row(await client.query('INSERT INTO codely_collections(account_id,name,description) VALUES($1,$2,$3) RETURNING *', [accountId, name, description]));
        else {
          const current = row(await client.query('SELECT * FROM codely_collections WHERE id=$1 AND account_id=$2 FOR UPDATE', [id, accountId]));
          if (!current) return null;
          requireRevision(input.baseRevision, 'baseRevision');
          if (Number(current.revision) !== input.baseRevision) throw revisionConflict(Number(current.revision));
          record = row(await client.query('UPDATE codely_collections SET name=$1,description=$2,revision=revision+1,updated_at=now() WHERE id=$3 AND account_id=$4 AND revision=$5 RETURNING *', [name, description, id, accountId, input.baseRevision]));
        }
        await client.query('DELETE FROM codely_collection_items WHERE collection_id=$1', [record.id]);
        for (let position = 0; position < ids.length; position += 1) await client.query('INSERT INTO codely_collection_items(collection_id,resource_id,position) VALUES($1,$2,$3)', [record.id, ids[position], position]);
        return collectionView(record, ids.map(function (value) { return { resource_id: value }; }));
      });
    }
  };
}

module.exports = { createPostgresPersonalizationRepository, safeDocument, resourceId, resourceIds, settingsView, collectionView };
