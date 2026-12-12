'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const path = require('path'), fs = require('fs'), os = require('os');
delete process.env.ANTHROPIC_API_KEY;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-server-'));
process.env.CODELY_DATA_DIR = tmp;
process.env.CODELY_AI_PROVIDER = 'none';
const { server } = require(path.join(__dirname, '../..', 'serve.js'));
const { createStore, createAccount } = require(path.join(__dirname, '../..', 'server', 'auth.js'));
let base, cookie = '', csrf = '', savedProjectId = '';
const rawFetch = global.fetch;
/* Every request below is made as a signed-in member, except anon() requests. */
global.fetch = function (url, opts) {
  opts = Object.assign({}, opts || {}); opts.headers = Object.assign({}, opts.headers || {});
  if (cookie && !opts.anon) opts.headers.cookie = cookie;
  return rawFetch(url, opts);
};
function anon(url, opts) { return global.fetch(url, Object.assign({ anon: true }, opts || {})); }
test.before(async function () {
  await new Promise(function (res) { server.listen(0, '127.0.0.1', function () { base = 'http://127.0.0.1:' + server.address().port; res(); }); });
  await createAccount(createStore(path.join(tmp, 'accounts.json')), 'member@example.com', 'correct horse battery staple', 'user');
  const s = await rawFetch(base + '/api/auth/session');
  csrf = (await s.json()).csrfToken; const csrfCookie = s.headers.getSetCookie()[0].split(';')[0];
  const l = await rawFetch(base + '/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json', origin: base, cookie: csrfCookie, 'x-csrf-token': csrf }, body: JSON.stringify({ email: 'member@example.com', password: 'correct horse battery staple' }) });
  assert.equal(l.status, 200);
  csrf = (await l.clone().json()).csrfToken;
  cookie = l.headers.getSetCookie().map(function (c) { return c.split(';')[0]; }).join('; ');
});
test.after(function () { server.close(); global.fetch = rawFetch; fs.rmSync(tmp, { recursive: true, force: true }); });

test('account sync client preserves both drafts across two sessions and rejects cross-account access', async function () {
  const Sync = require('../../core/project-sync.js');
  const Project = require('../../core/project.js');
  async function login(email, password) {
    const s = await rawFetch(base + '/api/auth/session');
    const token = (await s.json()).csrfToken;
    const c = s.headers.getSetCookie()[0].split(';')[0];
    const l = await rawFetch(base + '/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json', origin: base, cookie: c, 'x-csrf-token': token }, body: JSON.stringify({ email: email, password: password }) });
    assert.equal(l.status, 200);
    const data = await l.json();
    const cookies = l.headers.getSetCookie().map(c => c.split(';')[0]).join('; ');
    return { id: data.user.id, fetch: (url, opts) => rawFetch(base + url, Object.assign({}, opts, { headers: Object.assign({}, opts.headers, { cookie: cookies, origin: base }) })) };
  }
  const first = await login('member@example.com', 'correct horse battery staple');
  const second = await login('member@example.com', 'correct horse battery staple');
  await createAccount(createStore(path.join(tmp, 'accounts.json')), 'other@example.com', 'different strong test password', 'user');
  const other = await login('other@example.com', 'different strong test password');
  const a = Sync.createClient({ accountId: first.id, fetch: first.fetch });
  const b = Sync.createClient({ accountId: second.id, fetch: second.fetch });
  const outsider = Sync.createClient({ accountId: other.id, fetch: other.fetch });
  const draft = Project.blank('Original website');
  const created = await a.create(draft);
  assert.equal(created.link.revision, 1);
  assert.ok((await b.list()).some(item => item.serverId === created.link.serverId));
  assert.equal((await outsider.list()).length, 0);
  const originalLink = JSON.stringify(created.link);
  const snapshot = await b.get(created.link);
  const left = Object.assign({}, draft, { name: 'First session edit' });
  const right = Object.assign({}, draft, { name: 'Second session edit' });
  const saved = await a.save(created.link, left);
  assert.equal(saved.link.revision, 2);
  await assert.rejects(b.save(snapshot.link, right), e => e.status === 409 && e.code === 'revision_conflict' && e.currentRevision === 2);
  assert.equal(JSON.stringify(created.link), originalLink, 'original link is not silently advanced');
  const accountCopy = await b.get(snapshot.link);
  assert.equal(accountCopy.project.name, left.name);
  assert.equal(right.name, 'Second session edit', 'local draft remains unchanged');
  const duplicated = await b.duplicateDraft(right);
  assert.equal(duplicated.project.name, 'Second session edit copy');
  assert.notEqual(duplicated.link.serverId, created.link.serverId);
  assert.equal(duplicated.link.revision, 1);
  assert.equal((await a.get(created.link)).project.name, left.name);
  await assert.rejects(outsider.get(created.link), e => e.status === 404);
  await assert.rejects(outsider.save(created.link, right), e => e.status === 404);
  const wrongSession = Sync.createClient({ accountId: first.id, fetch: other.fetch });
  await assert.rejects(wrongSession.create(right), e => e.code === 'account_changed');
  // Server must report validation errors as 400, not 500, and leave revisions untouched.
  const session = await first.fetch('/api/auth/session', { method: 'GET', headers: {} });
  const token = (await session.json()).csrfToken;
  const options = { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': token }, body: JSON.stringify({ baseRevision: 2, brain: { selectedResources: [{ key: '../../invalid' }] } }) };
  const rejected = await first.fetch('/api/projects/' + created.link.serverId + '/brain', options);
  assert.equal(rejected.status, 400);
  assert.equal((await rejected.json()).code, 'invalid_brain');
  assert.equal((await a.get(created.link)).link.revision, 2);
});

test('AI status is account scoped over authenticated HTTP', async()=>{const r=await fetch(base+'/api/ai/status');assert.equal(r.status,200);assert.equal((await r.json()).usage.scope,'account');});
test('unauthenticated AI routes reject requests', async()=>{for(const p of ['/api/ai','/api/ai/chat'])assert.equal((await anon(base+p,{method:'POST',headers:{'content-type':'application/json'},body:'{}'})).status,401);});
test('unknown or cross-account project context is rejected before provider use', async()=>{const r=await fetch(base+'/api/ai/chat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({projectId:'00000000-0000-4000-8000-999999999999',messages:[{role:'user',content:'Explain this project'}]})});assert.equal(r.status,404);});
