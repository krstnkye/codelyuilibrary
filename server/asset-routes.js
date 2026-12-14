'use strict';

const crypto = require('node:crypto');

function cleanHeader(value) { try { return decodeURIComponent(String(value || '')).normalize('NFKC').trim(); } catch (error) { return ''; } }
function maximum(kind) { return kind === 'profile-photo' ? 5 * 1024 * 1024 : (kind === 'font' ? 10 * 1024 * 1024 : 25 * 1024 * 1024); }
function publicAsset(asset) { if (!asset) return null; const value = Object.assign({}, asset); delete value.storageKey; return value; }
function createAssetRoutes(options) {
  options = options || {};
  const repository = options.repository, storage = options.storage, auth = options.auth, json = options.json, send = options.send;
  if (!repository || !storage || !auth || typeof json !== 'function' || typeof send !== 'function') throw new Error('Asset routes require repository, storage, auth, json and send.');
  function failure(res, error) { const status = error.status && error.status >= 400 && error.status < 600 ? error.status : 500; if (status === 500) console.error('[assets]', error); json(res, status, { error: status === 500 ? 'Server error.' : error.message, code: error.code || 'asset_error' }); }
  async function handle(req, res, url, member) {
    try {
      if (url === '/api/account/assets') {
        if (req.method === 'GET') { const projectId = new URL(req.url, 'http://localhost').searchParams.get('projectId'); return json(res, 200, { assets: (await repository.list(member.id, projectId || null)).map(publicAsset) }); }
        if (req.method !== 'POST') return json(res, 405, { error: 'Use GET or POST.', code: 'method_not_allowed' });
        if (!auth.csrfValid(req)) return json(res, 403, { error: 'Your security token expired. Reload and try again.', code: 'csrf' });
        const kind = String(req.headers['x-codely-asset-kind'] || 'project').toLowerCase(), mediaType = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
        const name = cleanHeader(req.headers['x-codely-file-name']), projectId = String(req.headers['x-codely-project-id'] || '').trim() || null;
        const key = 'accounts/' + member.id + '/' + kind + '/' + crypto.randomUUID();
        const written = await storage.put(key, req, mediaType, maximum(kind));
        let asset;
        try { asset = await repository.create(member.id, { projectId: projectId, storageKey: written.storageKey, originalName: name, mediaType: mediaType, byteSize: written.byteSize, sha256: written.sha256, metadata: { kind: kind, licenseAcknowledged: req.headers['x-codely-font-license-acknowledged'] === 'true' } }); }
        catch (error) { try { await storage.trash(written.storageKey); } catch (ignore) {} throw error; }
        return json(res, 201, { asset: publicAsset(asset) });
      }
      const match = /^\/api\/account\/assets\/([0-9a-f-]{36})(?:\/(content))?$/.exec(url);
      if (!match) return false;
      const asset = await repository.get(member.id, match[1]);
      if (!asset) return json(res, 404, { error: 'Asset not found.', code: 'asset_not_found' });
      if (match[2]) {
        if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, { error: 'Use GET.', code: 'method_not_allowed' });
        const bytes = await storage.readVerified(asset.storageKey, asset);
        const filename = asset.originalName.replace(/[^A-Za-z0-9._-]+/g, '_') || 'asset';
        return send(res, 200, req.method === 'HEAD' ? '' : bytes, { 'Content-Type': asset.mediaType, 'Content-Length': String(bytes.length), 'Content-Disposition': 'inline; filename="' + filename + '"', 'Cache-Control': 'private, no-store', Vary: 'Cookie' });
      }
      if (req.method === 'GET') return json(res, 200, { asset: publicAsset(asset) });
      if (req.method !== 'DELETE') return json(res, 405, { error: 'Use GET or DELETE.', code: 'method_not_allowed' });
      if (!auth.csrfValid(req)) return json(res, 403, { error: 'Your security token expired. Reload and try again.', code: 'csrf' });
      const receipt = await storage.trash(asset.storageKey); let deleted;
      try { deleted = await repository.markDeleted(member.id, asset.id); if (!deleted) throw Object.assign(new Error('Asset not found.'), { status: 404, code: 'asset_not_found' }); }
      catch (error) { try { await storage.restore(receipt); } catch (restoreError) { console.error('[assets] restore failed', restoreError); } throw error; }
      return json(res, 200, { asset: publicAsset(deleted), recoverable: true });
    } catch (error) { failure(res, error); }
  }
  return Object.freeze({ handle: handle });
}

module.exports = { createAssetRoutes, publicAsset, cleanHeader, maximum };
