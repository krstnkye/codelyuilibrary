'use strict';
const path = require('path');
const Project = require('../core/project.js');
const Client = require('../core/client-workspace.js');
const Creator = require('../core/creator.js');
const Handoff = require('./professional-handoff.js');
const { createClientStore } = require('./client-store.js');

const BODY_LIMIT = 256 * 1024;
const PUBLIC_WRITE_LIMIT = 30;
const PUBLIC_WRITE_WINDOW = 5 * 60 * 1000;
function esc(value) { return String(value == null ? '' : value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function createClientWorkspaces(options) {
  const auth = options.auth, json = options.json, send = options.send, projectStore = options.projectStore;
  const store = options.store || createClientStore(path.join(options.dataDir, 'client-workspaces.json'));
  const publicWrites = new Map();
  function publicWriteAllowed(token) {
    const time = Date.now(), current = publicWrites.get(token);
    if (!current || current.resetAt <= time) { publicWrites.set(token, { count: 1, resetAt: time + PUBLIC_WRITE_WINDOW }); return true; }
    if (current.count >= PUBLIC_WRITE_LIMIT) return false;
    current.count++;
    return true;
  }
  function error(res, fault) { const status = fault.status && fault.status >= 400 && fault.status < 600 ? fault.status : (fault.name === 'ClientWorkspaceValidationError' ? 400 : 500); if (status === 500) { if (options.betaMode) require('./beta-operations.js').requestFailure('workspaces'); else console.error('[client-workspaces]', fault); } const out = { error: status === 500 ? 'Server error.' : fault.message, code: fault.code || (fault.name === 'ClientWorkspaceValidationError' ? 'invalid_client_workspace' : 'client_workspace_error') }; if (fault.field) out.field = fault.field; if (fault.currentRevision) out.currentRevision = fault.currentRevision; json(res, status, out); }
  async function body(req, res, publicWrite) {
    if (publicWrite) { const origin = req.headers.origin; if (origin) { try { if (new URL(origin).host !== req.headers.host) { json(res, 403, { error: 'Cross-origin requests are not allowed.', code: 'origin' }); return undefined; } } catch (e) { json(res, 403, { error: 'Cross-origin requests are not allowed.', code: 'origin' }); return undefined; } } }
    else if (!auth.csrfValid(req)) { json(res, 403, { error: 'Your security token expired. Reload and try again.', code: 'csrf' }); return undefined; }
    if (!/^application\/json\b/.test(req.headers['content-type'] || '')) { json(res, 415, { error: 'Send JSON.' }); return undefined; }
    if (+(req.headers['content-length'] || 0) > BODY_LIMIT) { req.resume(); json(res, 413, { error: 'Request is too large.' }); return undefined; }
    let size = 0; const chunks = []; for await (const chunk of req) { size += chunk.length; if (size > BODY_LIMIT) { json(res, 413, { error: 'Request is too large.' }); return undefined; } chunks.push(chunk); }
    try { const value = JSON.parse(Buffer.concat(chunks).toString('utf8')); return value && typeof value === 'object' ? value : {}; } catch (e) { json(res, 400, { error: 'Invalid JSON.' }); return undefined; }
  }
  function previewPage(match, projectEnvelope) {
    const rendered = Creator.render(projectEnvelope.project, match.preview.pageId);
    return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(projectEnvelope.project.name) + ' — client preview</title><style>html{background:#0d0f10}.codely-preview-bar{position:sticky;top:0;z-index:20;display:flex;gap:1rem;justify-content:space-between;padding:.7rem 1rem;background:#151719;color:#f5f5f0;border-bottom:1px solid #34393d;font:600 13px/1.4 system-ui,sans-serif}.codely-preview-bar span{color:#b9f36b}</style><style>' + rendered.css + '</style></head><body><header class="codely-preview-bar"><span>Read-only client preview</span><div>' + esc(match.organizationName) + ' · revision ' + match.preview.projectRevision + '</div></header>' + rendered.html + '</body></html>';
  }
  async function handlePublic(req, res, url) {
    try {
      const page = /^\/client-preview\/([0-9a-f]{64})$/.exec(url);
      if (page) { if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, { error: 'Use GET.' }); const match = store.resolveGrant(page[1]); if (!match) return json(res, 404, { error: 'Preview not found.' }); const project = projectStore.getRevision(match.ownerId, match.preview.projectId, match.preview.projectRevision); if (!project) return json(res, 410, { error: 'That project revision is no longer available.', code: 'preview_revision_unavailable' }); const html = previewPage(match, project); return send(res, 200, req.method === 'HEAD' ? '' : html, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'private, no-store', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; img-src data:; font-src data:; form-action 'none'; frame-ancestors 'none'", 'Referrer-Policy': 'no-referrer', 'X-Content-Type-Options': 'nosniff', 'X-Robots-Tag': 'noindex, nofollow' }); }
      const action = /^\/api\/client-preview\/([0-9a-f]{64})\/(feedback|approval)$/.exec(url);
      if (!action) return false;
      if (req.method !== 'POST') { json(res, 405, { error: 'Use POST.' }); return true; }
      if (!publicWriteAllowed(action[1])) { json(res, 429, { error: 'Too many preview updates. Wait a few minutes and try again.', code: 'rate_limit' }); return true; }
      const input = await body(req, res, true); if (input === undefined) return true;
      const result = action[2] === 'feedback' ? store.addFeedback(action[1], input) : store.addApproval(action[1], input);
      if (!result) json(res, 404, { error: 'Preview not found.' }); else json(res, 201, { event: result });
      return true;
    } catch (fault) { error(res, fault); return true; }
  }
  async function handle(req, res, url, user) {
    try {
      if (url === '/api/client-workspaces') { if (req.method === 'GET') return json(res, 200, { workspaces: store.list(user.id) }); if (req.method !== 'POST') return json(res, 405, { error: 'Use GET or POST.' }); const input = await body(req, res, false); if (input === undefined) return; return json(res, 201, { workspace: store.create(user.id, input.workspace || input) }); }
      const match = /^\/api\/client-workspaces\/([0-9a-f-]{36})(?:\/(brand-profiles|briefs|projects|previews|handoff|feedback))?(?:\/([0-9a-f-]{36})\/(revoke|resolve))?$/.exec(url);
      if (!match) return json(res, 404, { error: 'Client workspace not found.' });
      const workspaceId = match[1], action = match[2] || '', itemId = match[3], itemAction = match[4];
      if (!action) { if (req.method !== 'GET') return json(res, 405, { error: 'Use GET.' }); const found = store.get(user.id, workspaceId); return found ? json(res, 200, { workspace: found }) : json(res, 404, { error: 'Client workspace not found.' }); }
      if (req.method !== 'POST') return json(res, 405, { error: 'Use POST.' });
      const input = await body(req, res, false); if (input === undefined) return;
      let result;
      if (action === 'brand-profiles') result = store.addBrand(user.id, workspaceId, input.baseRevision, input.brandProfile);
      else if (action === 'briefs') result = store.addBrief(user.id, workspaceId, input.baseRevision, input.brief);
      else if (action === 'projects') {
        const workspace = store.get(user.id, workspaceId); if (!workspace) return json(res, 404, { error: 'Client workspace not found.' });
        let project = projectStore.get(user.id, input.projectId); if (!project) return json(res, 404, { error: 'Project not found.' });
        if (project.revision !== input.projectRevision) return json(res, 409, { error: 'The project changed. Reload before linking it.', code: 'revision_conflict', currentRevision: project.revision });
        if (input.brandProfileId) { const brand = workspace.workspace.brandProfiles.find(function (item) { return item.id === input.brandProfileId; }); if (!brand) return json(res, 400, { error: 'Brand profile not found.', code: 'invalid_brand_profile' }); const next = Project.copy(project.project); next.designSystem = Client.brandDesignSystem(brand); project = projectStore.update(user.id, project.id, project.revision, next, 'Applied client brand profile'); }
        result = store.linkProject(user.id, workspaceId, input.baseRevision, { projectId: project.id, projectRevision: project.revision, brandProfileId: input.brandProfileId || null, briefId: input.briefId || null });
      } else if (action === 'previews' && itemAction === 'revoke') result = store.revokeGrant(user.id, workspaceId, input.baseRevision, itemId);
      else if (action === 'previews') {
        const project = projectStore.getRevision(user.id, input.projectId, input.projectRevision); if (!project) return json(res, 404, { error: 'Project revision not found.' });
        if (!project.project.pages.some(function (page) { return page.id === input.pageId; })) return json(res, 400, { error: 'Preview page not found.', code: 'invalid_preview_page' });
        const grant = store.createGrant(user.id, workspaceId, input.baseRevision, input); if (!grant) return json(res, 404, { error: 'Client workspace not found.' }); return json(res, 201, grant);
      } else if (action === 'feedback' && itemAction === 'resolve') result = store.resolveFeedback(user.id, workspaceId, input.baseRevision, itemId, input.resolved);
      else if (action === 'handoff') {
        const workspace = store.get(user.id, workspaceId); if (!workspace) return json(res, 404, { error: 'Client workspace not found.' });
        const project = projectStore.getRevision(user.id, input.projectId, input.projectRevision); if (!project) return json(res, 404, { error: 'Project revision not found.' });
        const output = Handoff.build({ workspace: workspace, project: project, projectFiles: Creator.exportFiles(project.project), generatedAt: new Date().toISOString() });
        const filename = project.project.name.replace(/[^A-Za-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'codely-project';
        return send(res, 200, Buffer.from(output.zip), { 'Content-Type': 'application/zip', 'Content-Disposition': 'attachment; filename="' + filename + '-handoff.zip"', 'Cache-Control': 'private, no-store' });
      } else return json(res, 404, { error: 'Client workspace action not found.' });
      return result ? json(res, 200, { workspace: result }) : json(res, 404, { error: 'Client workspace not found.' });
    } catch (fault) { error(res, fault); }
  }
  return { handle: handle, handlePublic: handlePublic, store: store, previewPage: previewPage };
}
module.exports = { createClientWorkspaces, BODY_LIMIT, PUBLIC_WRITE_LIMIT };
