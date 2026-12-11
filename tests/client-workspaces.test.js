'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const fs = require('fs'), os = require('os'), path = require('path'), http = require('http');
const Client = require('../core/client-workspace.js');
const Creator = require('../core/creator.js');
const Handoff = require('../server/professional-handoff.js');
const { createClientStore } = require('../server/client-store.js');
const { createClientWorkspaces, PUBLIC_WRITE_LIMIT } = require('../server/client-workspaces.js');
const { createProjectStore } = require('../server/project-store.js');

function ids() { let value = 0; return function () { value++; return '00000000-0000-4000-8000-' + String(value).padStart(12, '0'); }; }
function brand() { return { id: 'northstar', name: 'Northstar', colors: { primary: '#165DFF', background: '#F5F5F0', text: '#151719' }, typography: { heading: 'Space Grotesk', body: 'Inter', code: 'JetBrains Mono' }, personality: ['clear', 'confident'], tone: 'Direct and calm.', layoutPreferences: ['spacious'], motionGuidelines: 'Subtle and reduced-motion safe.', instructions: 'Keep calls to action specific.' }; }
function brief() { return { id: 'freelancer-site', name: 'Freelancer website', businessObjectives: ['Generate qualified inquiries'], targetAudiences: ['Independent founders'], projectRequirements: ['Responsive portfolio'], requiredPages: ['Home', 'Work', 'Contact'], functionalRequirements: ['Accessible navigation'], creativeDirection: 'Editorial and confident.', technicalPreferences: ['Standalone source when available'], deliverables: ['Website package'], acceptanceCriteria: ['Client approves revision'] }; }
function workspace() { return { name: 'Northstar client workspace', organizationName: 'Northstar Studio', notes: 'Synthetic test client only.', brandProfiles: [], briefs: [], projectRefs: [], approvedAssets: [] }; }
function json(res, status, value) { const body = Buffer.from(JSON.stringify(value)); res.writeHead(status, { 'content-type': 'application/json', 'content-length': body.length }); res.end(body); }
function send(res, status, body, headers) { res.writeHead(status, headers || {}); res.end(body); }
async function request(base, route, options) { const response = await fetch(base + route, options); const type = response.headers.get('content-type') || ''; return { status: response.status, headers: response.headers, body: type.includes('application/json') ? await response.json() : Buffer.from(await response.arrayBuffer()) }; }

test('client workspace contracts validate brands, briefs, relationships and secrets', function () {
  const normalized = Client.normalize(Object.assign(workspace(), { brandProfiles: [brand()], briefs: [brief()] }));
  assert.equal(normalized.schemaVersion, 1);
  assert.equal(Client.brandDesignSystem(normalized.brandProfiles[0]).colors.primary, '#165DFF');
  assert.throws(function () { Client.normalize(Object.assign(workspace(), { notes: 'api_key=do-not-store-this-value' })); }, /credentials and secrets/);
  assert.throws(function () { Client.normalize(Object.assign(workspace(), { projectRefs: [{ projectId: '00000000-0000-4000-8000-000000000001', projectRevision: 1, brandProfileId: 'missing' }] })); }, /does not exist/);
});

test('professional client workflow is revision-bound, tenant-isolated and produces a truthful handoff', async function () {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-clients-'));
  const projectStore = createProjectStore(path.join(dir, 'projects.json'), { uid: ids() });
  const clientFile = path.join(dir, 'client-workspaces.json');
  const clientStore = createClientStore(clientFile, { uid: ids(), token: function () { return 'a'.repeat(64); } });
  const service = createClientWorkspaces({
    auth: { csrfValid: function (req) { return req.headers['x-csrf-token'] === 'test-csrf'; } },
    json: json,
    send: send,
    dataDir: dir,
    projectStore: projectStore,
    store: clientStore
  });
  const server = http.createServer(async function (req, res) {
    const handled = await service.handlePublic(req, res, req.url);
    if (handled !== false) return;
    const ownerId = req.headers['x-test-user'];
    if (!ownerId) return json(res, 401, { error: 'Sign in required.' });
    await service.handle(req, res, req.url, { id: ownerId });
  });
  await new Promise(function (resolve) { server.listen(0, '127.0.0.1', resolve); });
  const base = 'http://127.0.0.1:' + server.address().port;
  const ownerHeaders = { 'content-type': 'application/json', 'x-csrf-token': 'test-csrf', 'x-test-user': 'owner-a', origin: base };
  let project = projectStore.create('owner-a', Creator.createFromKit('canvas-portfolio', { businessName: 'Northstar Studio' }));
  try {
    let result = await request(base, '/api/client-workspaces', { method: 'POST', headers: ownerHeaders, body: JSON.stringify({ workspace: workspace() }) });
    assert.equal(result.status, 201);
    const workspaceId = result.body.workspace.id;

    result = await request(base, '/api/client-workspaces/' + workspaceId + '/brand-profiles', { method: 'POST', headers: ownerHeaders, body: JSON.stringify({ baseRevision: 1, brandProfile: brand() }) });
    assert.equal(result.status, 200); assert.equal(result.body.workspace.revision, 2);
    result = await request(base, '/api/client-workspaces/' + workspaceId + '/briefs', { method: 'POST', headers: ownerHeaders, body: JSON.stringify({ baseRevision: 2, brief: brief() }) });
    assert.equal(result.status, 200); assert.equal(result.body.workspace.revision, 3);

    result = await request(base, '/api/client-workspaces/' + workspaceId + '/projects', { method: 'POST', headers: ownerHeaders, body: JSON.stringify({ baseRevision: 3, projectId: project.id, projectRevision: 1, brandProfileId: 'northstar', briefId: 'freelancer-site' }) });
    assert.equal(result.status, 200); assert.equal(result.body.workspace.revision, 4);
    project = projectStore.get('owner-a', project.id);
    assert.equal(project.revision, 2); assert.equal(project.project.designSystem.colors.primary, '#165DFF');
    assert.equal(projectStore.get('owner-b', project.id), null);

    result = await request(base, '/api/client-workspaces/' + workspaceId + '/previews', { method: 'POST', headers: ownerHeaders, body: JSON.stringify({ baseRevision: 4, projectId: project.id, projectRevision: 2, pageId: project.project.pages[0].id, reviewerName: 'Synthetic Reviewer', permissions: { feedback: true, approval: true }, expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() }) });
    assert.equal(result.status, 201); assert.equal(result.body.workspace.revision, 5);
    const token = result.body.token, grantId = result.body.preview.id;
    assert.equal(token, 'a'.repeat(64));
    const disk = fs.readFileSync(clientFile, 'utf8');
    assert.equal(disk.includes(token), false, 'raw preview tokens are never stored');
    assert.equal(JSON.parse(disk).workspaces[0].grants[0].tokenHash.length, 64);

    result = await request(base, '/client-preview/' + token);
    assert.equal(result.status, 200); assert.match(result.body.toString(), /Read-only client preview/); assert.match(result.body.toString(), /Northstar Studio/);
    assert.equal(result.headers.get('referrer-policy'), 'no-referrer'); assert.match(result.headers.get('content-security-policy'), /default-src 'none'/);
    assert.doesNotMatch(result.body.toString(), /client-workspaces\.json|tokenHash|Project Brain/);

    const publicHeaders = { 'content-type': 'application/json', origin: base };
    result = await request(base, '/api/client-preview/' + token + '/feedback', { method: 'POST', headers: publicHeaders, body: JSON.stringify({ comment: 'Please strengthen the main call to action.', target: { blockId: project.project.pages[0].blocks[0].id } }) });
    assert.equal(result.status, 201); const feedbackId = result.body.event.id;
    result = await request(base, '/api/client-preview/' + token + '/approval', { method: 'POST', headers: publicHeaders, body: JSON.stringify({ status: 'approved', note: 'Approved for handoff.' }) });
    assert.equal(result.status, 201);

    result = await request(base, '/api/client-workspaces/' + workspaceId, { headers: { 'x-test-user': 'owner-a' } });
    assert.equal(result.status, 200); assert.equal(result.body.workspace.feedback.length, 1); assert.equal(result.body.workspace.approvals[0].status, 'approved');
    const otherTenant = await request(base, '/api/client-workspaces/' + workspaceId, { headers: { 'x-test-user': 'owner-b' } });
    assert.equal(otherTenant.status, 404);

    result = await request(base, '/api/client-workspaces/' + workspaceId + '/feedback/' + feedbackId + '/resolve', { method: 'POST', headers: ownerHeaders, body: JSON.stringify({ baseRevision: 5, resolved: true }) });
    assert.equal(result.status, 200); assert.equal(result.body.workspace.revision, 6); assert.equal(result.body.workspace.feedback[0].resolved, true);

    const handoff = Handoff.build({ workspace: clientStore.get('owner-a', workspaceId), project: project, projectFiles: Creator.exportFiles(project.project), generatedAt: '2026-12-11T00:00:00.000Z' });
    assert.equal(handoff.manifest.projectRevision, 2); assert.equal(handoff.manifest.sourceIncluded, false); assert.equal(Buffer.from(handoff.zip).readUInt32LE(0), 0x04034b50);
    ['HANDOFF.json', 'CLIENT.md', 'BRAND.md', 'CREATIVE_BRIEF.md', 'APPROVALS.md', 'QUALITY.json', 'SETUP.md', 'LIMITATIONS.md'].forEach(function (name) { assert.ok(handoff.files.some(function (file) { return file.path === name; }), name); });
    result = await request(base, '/api/client-workspaces/' + workspaceId + '/handoff', { method: 'POST', headers: ownerHeaders, body: JSON.stringify({ projectId: project.id, projectRevision: 2 }) });
    assert.equal(result.status, 200); assert.equal(result.headers.get('content-type'), 'application/zip'); assert.equal(result.body.readUInt32LE(0), 0x04034b50);

    result = await request(base, '/api/client-workspaces/' + workspaceId + '/brand-profiles', { method: 'POST', headers: ownerHeaders, body: JSON.stringify({ baseRevision: 1, brandProfile: Object.assign(brand(), { id: 'stale' }) }) });
    assert.equal(result.status, 409); assert.equal(result.body.code, 'revision_conflict');

    for (let count = 2; count < PUBLIC_WRITE_LIMIT; count++) {
      result = await request(base, '/api/client-preview/' + token + '/feedback', { method: 'POST', headers: publicHeaders, body: JSON.stringify({ comment: 'Bounded synthetic feedback ' + count }) });
      assert.equal(result.status, 201);
    }
    result = await request(base, '/api/client-preview/' + token + '/feedback', { method: 'POST', headers: publicHeaders, body: JSON.stringify({ comment: 'This request must be rate limited.' }) });
    assert.equal(result.status, 429); assert.equal(result.body.code, 'rate_limit');

    result = await request(base, '/api/client-workspaces/' + workspaceId + '/previews/' + grantId + '/revoke', { method: 'POST', headers: ownerHeaders, body: JSON.stringify({ baseRevision: 6 }) });
    assert.equal(result.status, 200); assert.equal(result.body.workspace.revision, 7);
    result = await request(base, '/client-preview/' + token); assert.equal(result.status, 410);
  } finally {
    await new Promise(function (resolve) { server.close(resolve); });
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
