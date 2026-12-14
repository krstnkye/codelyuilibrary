'use strict';

const BODY_LIMIT = 128 * 1024;

function createBrandRoutes(options) {
  options = options || {};
  const repository = options.repository, auth = options.auth, json = options.json;
  if (!repository || !auth || typeof json !== 'function') throw new Error('Brand routes require repository, auth and json.');
  async function body(req, res) {
    if (!auth.csrfValid(req)) { json(res, 403, { error: 'Your security token expired. Reload and try again.', code: 'csrf' }); return undefined; }
    if (!/^application\/json\b/.test(req.headers['content-type'] || '')) { json(res, 415, { error: 'Send JSON.', code: 'content_type' }); return undefined; }
    if (+(req.headers['content-length'] || 0) > BODY_LIMIT) { req.resume(); json(res, 413, { error: 'Brand data is too large.', code: 'payload_too_large' }); return undefined; }
    let size = 0; const chunks = [];
    for await (const chunk of req) { size += chunk.length; if (size > BODY_LIMIT) { json(res, 413, { error: 'Brand data is too large.', code: 'payload_too_large' }); return undefined; } chunks.push(chunk); }
    try { const value = JSON.parse(Buffer.concat(chunks).toString('utf8')); return value && typeof value === 'object' && !Array.isArray(value) ? value : {}; }
    catch (error) { json(res, 400, { error: 'Invalid JSON.', code: 'invalid_json' }); return undefined; }
  }
  function failure(res, error) {
    const status = error.status && error.status >= 400 && error.status < 600 ? error.status : 500;
    if (status === 500) console.error('[brands]', error);
    const value = { error: status === 500 ? 'Server error.' : error.message, code: error.code || 'brand_error' };
    if (error.details && error.details.currentRevision) value.currentRevision = error.details.currentRevision;
    json(res, status, value);
  }
  async function handle(req, res, url, member) {
    try {
      if (url === '/api/account/brands') {
        if (req.method === 'GET') return json(res, 200, { brandProfiles: await repository.list(member.id) });
        if (req.method !== 'PUT') return json(res, 405, { error: 'Use GET or PUT.', code: 'method_not_allowed' });
        const input = await body(req, res); if (input === undefined) return;
        const saved = await repository.save(member.id, input.brandProfile || input);
        return saved ? json(res, input.brandProfile && input.brandProfile.id ? 200 : 201, { brandProfile: saved }) : json(res, 404, { error: 'Brand profile not found.', code: 'brand_not_found' });
      }
      const match = /^\/api\/account\/brands\/([0-9a-f-]{36})$/.exec(url);
      if (!match) return false;
      if (req.method !== 'GET') return json(res, 405, { error: 'Use GET.', code: 'method_not_allowed' });
      const found = await repository.get(member.id, match[1]);
      return found ? json(res, 200, { brandProfile: found }) : json(res, 404, { error: 'Brand profile not found.', code: 'brand_not_found' });
    } catch (error) { failure(res, error); }
  }
  return Object.freeze({ handle: handle });
}

module.exports = { createBrandRoutes, BODY_LIMIT };
