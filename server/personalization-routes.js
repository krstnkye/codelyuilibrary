'use strict';

const BODY_LIMIT = 128 * 1024;

function createPersonalizationRoutes(options) {
  options = options || {};
  const repository = options.repository, auth = options.auth, json = options.json;
  if (!repository || !auth || typeof json !== 'function') throw new Error('Personalization routes require repository, auth and json.');

  async function body(req, res) {
    if (!auth.csrfValid(req)) { json(res, 403, { error: 'Your security token expired. Reload and try again.', code: 'csrf' }); return undefined; }
    if (!/^application\/json\b/.test(req.headers['content-type'] || '')) { json(res, 415, { error: 'Send JSON.', code: 'content_type' }); return undefined; }
    if (+(req.headers['content-length'] || 0) > BODY_LIMIT) { req.resume(); json(res, 413, { error: 'Account data is too large.', code: 'payload_too_large' }); return undefined; }
    let size = 0; const chunks = [];
    for await (const chunk of req) { size += chunk.length; if (size > BODY_LIMIT) { json(res, 413, { error: 'Account data is too large.', code: 'payload_too_large' }); return undefined; } chunks.push(chunk); }
    try { const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8')); return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}; }
    catch (error) { json(res, 400, { error: 'Invalid JSON.', code: 'invalid_json' }); return undefined; }
  }
  function failure(res, error) {
    const status = error.status && error.status >= 400 && error.status < 600 ? error.status : 500;
    if (status === 500) console.error('[personalization]', error);
    const result = { error: status === 500 ? 'Server error.' : error.message, code: error.code || 'personalization_error' };
    if (error.details && error.details.currentRevision) result.currentRevision = error.details.currentRevision;
    if (error.currentRevision) result.currentRevision = error.currentRevision;
    json(res, status, result);
  }
  function method(req, res, expected) { if (req.method === expected) return true; json(res, 405, { error: 'Use ' + expected + '.', code: 'method_not_allowed' }); return false; }

  async function handle(req, res, url, member) {
    try {
      if (url === '/api/account/settings') {
        if (req.method === 'GET') return json(res, 200, { accountSettings: await repository.getSettings(member.id) });
        if (!method(req, res, 'PUT')) return;
        const input = await body(req, res); if (input === undefined) return;
        if (!Object.prototype.hasOwnProperty.call(input, 'document')) return json(res, 400, { error: 'document is required.', code: 'invalid_settings' });
        return json(res, 200, { accountSettings: await repository.saveSettings(member.id, input.baseRevision, input.document) });
      }
      if (url === '/api/account/favorites') {
        if (req.method === 'GET') return json(res, 200, { favorites: await repository.listFavorites(member.id) });
        if (!method(req, res, 'PUT')) return;
        const input = await body(req, res); if (input === undefined) return;
        return json(res, 200, { favorites: await repository.replaceFavorites(member.id, input.favorites) });
      }
      if (url === '/api/account/collections') {
        if (req.method === 'GET') return json(res, 200, { collections: await repository.listCollections(member.id) });
        if (!method(req, res, 'PUT')) return;
        const input = await body(req, res); if (input === undefined) return;
        const saved = await repository.saveCollection(member.id, input.collection || input);
        return saved ? json(res, input.collection && input.collection.id ? 200 : 201, { collection: saved }) : json(res, 404, { error: 'Collection not found.', code: 'collection_not_found' });
      }
      return false;
    } catch (error) { failure(res, error); }
  }

  return Object.freeze({ handle: handle });
}

module.exports = { createPersonalizationRoutes, BODY_LIMIT };
