'use strict';

const ClientWorkspace = require('../../core/client-workspace.js');
const { requireUuid, requireRevision, revisionConflict, unavailable, persistenceError } = require('./contracts.js');
const { withOwner } = require('./postgres.js');

const MEDIA = Object.freeze(['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'font/woff', 'font/woff2', 'font/ttf', 'font/otf', 'application/pdf', 'text/plain']);
const KINDS = Object.freeze(['brand', 'project', 'font', 'profile-photo', 'reference']);

function rows(result) { return result && Array.isArray(result.rows) ? result.rows : []; }
function row(result) { return rows(result)[0] || null; }
function iso(value) { return value == null ? null : new Date(value).toISOString(); }
function brandView(record) { return record ? { id: record.id, revision: Number(record.revision), profile: ClientWorkspace.normalizeBrand(record.profile), createdAt: iso(record.created_at), updatedAt: iso(record.updated_at) } : null; }
function assetView(record) { return record ? { id: record.id, projectId: record.project_id || null, storageKey: record.storage_key, originalName: record.original_name, mediaType: record.media_type, byteSize: Number(record.byte_size), sha256: record.sha256, metadata: JSON.parse(JSON.stringify(record.metadata || {})), createdAt: iso(record.created_at), deletedAt: iso(record.deleted_at) } : null; }
function cleanName(value) {
  const name = String(value || '').normalize('NFKC').trim();
  if (!name || name.length > 255 || /[\x00-\x1f\/\\]/.test(name) || name === '.' || name === '..') throw persistenceError('Asset name is invalid.', 'invalid_asset_name', 400);
  return name;
}
function metadata(value, mediaType, byteSize) {
  const input = value && typeof value === 'object' && !Array.isArray(value) ? JSON.parse(JSON.stringify(value)) : {};
  const kind = String(input.kind || 'project');
  if (!KINDS.includes(kind)) throw persistenceError('Asset kind is invalid.', 'invalid_asset_kind', 400);
  if (kind === 'font' && !/^font\//.test(mediaType)) throw persistenceError('Font assets require a supported font media type.', 'invalid_asset_media_type', 400);
  if (kind === 'profile-photo' && !/^image\/(png|jpeg|webp)$/.test(mediaType)) throw persistenceError('Profile photos require PNG, JPEG or WebP.', 'invalid_asset_media_type', 400);
  if (kind === 'font' && input.licenseAcknowledged !== true) throw persistenceError('Font license acknowledgment is required.', 'font_license_required', 400);
  const maximum = kind === 'profile-photo' ? 5 * 1024 * 1024 : (kind === 'font' ? 10 * 1024 * 1024 : 25 * 1024 * 1024);
  if (!Number.isSafeInteger(byteSize) || byteSize < 1 || byteSize > maximum) throw persistenceError('Asset size is outside the allowed range.', 'invalid_asset_size', 400);
  const text = JSON.stringify(input);
  if (Buffer.byteLength(text, 'utf8') > 16 * 1024) throw persistenceError('Asset metadata is too large.', 'asset_metadata_too_large', 413);
  return input;
}
function storageKey(accountId, value) {
  const key = String(value || '');
  const prefix = 'accounts/' + accountId + '/';
  if (!key.startsWith(prefix) || key.length > 500 || key.includes('..') || key.includes('\\') || !/^[a-zA-Z0-9/_-]+$/.test(key)) throw persistenceError('Storage key is outside the account namespace.', 'invalid_storage_key', 400);
  return key;
}

function createPostgresBrandRepository(pool) {
  if (!pool || typeof pool.connect !== 'function') throw unavailable('A PostgreSQL pool is required.');
  return {
    list: async function (accountId) { return withOwner(pool, accountId, async function (client) { return rows(await client.query('SELECT * FROM codely_brand_profiles WHERE account_id=$1 ORDER BY updated_at DESC', [accountId])).map(brandView); }); },
    get: async function (accountId, id) { requireUuid(id, 'brandProfileId'); return withOwner(pool, accountId, async function (client) { return brandView(row(await client.query('SELECT * FROM codely_brand_profiles WHERE id=$1 AND account_id=$2', [id, accountId]))); }); },
    save: async function (accountId, input) {
      input = input || {}; const id = input.id == null ? null : requireUuid(input.id, 'brandProfileId');
      const profile = ClientWorkspace.normalizeBrand(input.profile || input);
      return withOwner(pool, accountId, async function (client) {
        if (!id) return brandView(row(await client.query('INSERT INTO codely_brand_profiles(account_id,profile) VALUES($1,$2::jsonb) RETURNING *', [accountId, JSON.stringify(profile)])));
        const current = row(await client.query('SELECT revision FROM codely_brand_profiles WHERE id=$1 AND account_id=$2 FOR UPDATE', [id, accountId]));
        if (!current) return null;
        requireRevision(input.baseRevision, 'baseRevision');
        if (Number(current.revision) !== input.baseRevision) throw revisionConflict(Number(current.revision));
        return brandView(row(await client.query('UPDATE codely_brand_profiles SET profile=$1::jsonb,revision=revision+1,updated_at=now() WHERE id=$2 AND account_id=$3 AND revision=$4 RETURNING *', [JSON.stringify(profile), id, accountId, input.baseRevision])));
      });
    }
  };
}

function createPostgresAssetRepository(pool) {
  if (!pool || typeof pool.connect !== 'function') throw unavailable('A PostgreSQL pool is required.');
  return {
    list: async function (accountId, projectId) {
      if (projectId != null) requireUuid(projectId, 'projectId');
      return withOwner(pool, accountId, async function (client) { return rows(await client.query('SELECT * FROM codely_assets WHERE account_id=$1 AND deleted_at IS NULL AND ($2::uuid IS NULL OR project_id=$2) ORDER BY created_at DESC', [accountId, projectId || null])).map(assetView); });
    },
    get: async function (accountId, id) { requireUuid(id, 'assetId'); return withOwner(pool, accountId, async function (client) { return assetView(row(await client.query('SELECT * FROM codely_assets WHERE id=$1 AND account_id=$2 AND deleted_at IS NULL', [id, accountId]))); }); },
    create: async function (accountId, input) {
      input = input || {}; const projectId = input.projectId == null ? null : requireUuid(input.projectId, 'projectId');
      const mediaType = String(input.mediaType || '').toLowerCase();
      if (!MEDIA.includes(mediaType)) throw persistenceError('Asset media type is unsupported.', 'invalid_asset_media_type', 400);
      const size = Number(input.byteSize), details = metadata(input.metadata, mediaType, size), key = storageKey(accountId, input.storageKey), name = cleanName(input.originalName);
      const digest = String(input.sha256 || '').toLowerCase(); if (!/^[0-9a-f]{64}$/.test(digest)) throw persistenceError('Asset SHA-256 is invalid.', 'invalid_asset_sha256', 400);
      return withOwner(pool, accountId, async function (client) {
        if (projectId) { const owned = row(await client.query('SELECT id FROM codely_projects WHERE id=$1 AND owner_id=$2', [projectId, accountId])); if (!owned) throw persistenceError('Project not found.', 'project_not_found', 404); }
        return assetView(row(await client.query('INSERT INTO codely_assets(account_id,project_id,storage_key,original_name,media_type,byte_size,sha256,metadata) VALUES($1,$2,$3,$4,$5,$6,$7,$8::jsonb) RETURNING *', [accountId, projectId, key, name, mediaType, size, digest, JSON.stringify(details)])));
      });
    },
    markDeleted: async function (accountId, id) { requireUuid(id, 'assetId'); return withOwner(pool, accountId, async function (client) { return assetView(row(await client.query('UPDATE codely_assets SET deleted_at=coalesce(deleted_at,now()) WHERE id=$1 AND account_id=$2 RETURNING *', [id, accountId]))); }); }
  };
}

module.exports = { createPostgresBrandRepository, createPostgresAssetRepository, brandView, assetView, cleanName, metadata, storageKey, MEDIA, KINDS };
