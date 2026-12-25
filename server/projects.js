'use strict';
const path = require('path');
const { createProjectStore } = require('./project-store.js');
const Creator = require('../core/creator.js');
const Kits = require('../content/creative-kits.js');
const Project = require('../core/project.js');
const AgentPack = require('./agent-pack.js');

const BODY_LIMIT = 1024 * 1024;

function createProjects(options) {
  const auth = options.auth, json = options.json;
  const store = options.store || createProjectStore(path.join(options.dataDir, 'projects.json'));

  async function body(req, res) {
    if (!auth.csrfValid(req)) { json(res, 403, { error: 'Your security token expired. Reload the page and try again.', code: 'csrf' }); return undefined; }
    if (!/^application\/json\b/.test(req.headers['content-type'] || '')) { json(res, 415, { error: 'Send JSON.' }); return undefined; }
    if (+(req.headers['content-length'] || 0) > BODY_LIMIT) { req.resume(); json(res, 413, { error: 'Project is too large.' }); return undefined; }
    let size = 0; const chunks = [];
    for await (const chunk of req) { size += chunk.length; if (size > BODY_LIMIT) { json(res, 413, { error: 'Project is too large.' }); return undefined; } chunks.push(chunk); }
    try { const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8')); return parsed && typeof parsed === 'object' ? parsed : {}; }
    catch (e) { json(res, 400, { error: 'Invalid JSON.' }); return undefined; }
  }
  function sendError(res, error) {
    const validationCode = error.name === 'ProjectValidationError' ? 'invalid_project' : (error.name === 'ProjectBrainValidationError' ? 'invalid_brain' : null);
    const status = error.status && error.status >= 400 && error.status < 600 ? error.status : (validationCode ? 400 : 500);
    if (status === 500) console.error('[projects]', error);
    const out = { error: status === 500 ? 'Server error.' : error.message, code: error.code || validationCode || 'project_error' };
    if (error.field) out.field = error.field;
    if (error.currentRevision) out.currentRevision = error.currentRevision;
    json(res, status, out);
  }
  function method(req, res, expected) { if (req.method === expected) return true; json(res, 405, { error: 'Use ' + expected + '.' }); return false; }
  function missing(res) { json(res, 404, { error: 'Project not found.' }); }

  async function handle(req, res, url, user) {
    try {
      if (url === '/api/projects/agent-pack') {
        if (!method(req, res, 'POST')) return;
        const input = await body(req, res);
        if (input === undefined) return;
        if (!input.project || Object.keys(input).length !== 1) return json(res, 400, { error: 'Send only the Creator project.' });
        const draft = Project.normalize(input.project);
        const kit = draft.settings.creator && Kits.byId(draft.settings.creator.kitId);
        const kinds = new Set(Object.keys(Creator.blockTypes));
        if (kit) kit.pages.forEach(page => page.blocks.forEach(block => kinds.add(block.kind)));
        if (!kit || kit.projectType !== draft.type || draft.assets.length ||
            draft.pages.some(page => page.blocks.some(block => !kinds.has(block.kind) || block.resourceId))) {
          return json(res, 400, { error: 'Use a Creator website or funnel with supported sections and no private assets.' });
        }
        try {
          const pack = AgentPack.build(Creator.compilerProject(draft), Creator.registry());
          if (pack.zip.length > 8 * 1024 * 1024) return json(res, 413, { error: 'The package exceeds the 8 MB download limit.' });
          return json(res, 200, { files: pack.files.map(file => file.path), zip: Buffer.from(pack.zip).toString('base64') });
        } catch (error) {
          if (error.name === 'AgentPackError') return json(res, 400, { error: error.message });
          throw error;
        }
      }
      if (url === '/api/projects') {
        if (req.method === 'GET') return json(res, 200, { projects: store.list(user.id, /(?:^|[?&])archived=1(?:&|$)/.test(req.url.split('?')[1] || '')) });
        if (!method(req, res, 'POST')) return;
        const input = await body(req, res); if (input === undefined) return;
        return json(res, 201, { project: store.create(user.id, input.project || input) });
      }
      const match = /^\/api\/projects\/([0-9a-f-]{36})(?:\/(save|history|restore|duplicate|archive|unarchive|brain))?$/.exec(url);
      if (!match) return missing(res);
      const id = match[1], action = match[2] || '';
      if (!action) {
        if (!method(req, res, 'GET')) return;
        const project = store.get(user.id, id); return project ? json(res, 200, { project: project }) : missing(res);
      }
      if (action === 'history') {
        if (!method(req, res, 'GET')) return;
        const history = store.history(user.id, id); return history ? json(res, 200, { revisions: history }) : missing(res);
      }
      if (action === 'brain') {
        if (req.method === 'GET') {
          const project = store.get(user.id, id);
          return project ? json(res, 200, { revision: project.revision, brain: project.brain, summary: project.brainSummary }) : missing(res);
        }
        if (req.method !== 'POST' && req.method !== 'DELETE') return json(res, 405, { error: 'Use GET, POST or DELETE.' });
        const input = await body(req, res); if (input === undefined) return;
        const result = req.method === 'DELETE' ? store.clearBrain(user.id, id, input.baseRevision) : store.updateBrain(user.id, id, input.baseRevision, input.brain);
        return result ? json(res, 200, { project: result }) : missing(res);
      }
      if (!method(req, res, 'POST')) return;
      const input = await body(req, res); if (input === undefined) return;
      let result;
      if (action === 'save') result = store.update(user.id, id, input.baseRevision, input.project, input.label);
      else if (action === 'restore') result = store.restoreRevision(user.id, id, input.baseRevision, input.revision);
      else if (action === 'duplicate') result = store.duplicate(user.id, id, input.baseRevision, input.name);
      else result = store.setArchived(user.id, id, input.baseRevision, action === 'archive');
      return result ? json(res, action === 'duplicate' ? 201 : 200, { project: result }) : missing(res);
    } catch (error) { sendError(res, error); }
  }

  return { handle: handle, store: store };
}

module.exports = { createProjects, BODY_LIMIT };
