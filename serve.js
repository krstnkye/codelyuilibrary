/* Codely local server.
   - Serves the static app (no build step).
   - Exposes /api/ai/status, /api/ai (AI Studio) and /api/ai/chat (Ask Codely AI, streamed).
     The AI provider (Gemini or Claude) and its API key are set in .env and stay on the server.
   - Exposes /api/auth/* (user and admin sign-in, see server/auth.js) and /api/admin/*.
     Accounts are stored in .data/accounts.json, which is never served.
   - Never serves dotfiles (.env, .data), server code, tests or node_modules.
   Usage: node serve.js [folder] [port]      (defaults: this folder, 8080)
          npm start */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');

const root = path.resolve(process.argv[2] || __dirname);
loadEnv(path.join(__dirname, '.env'));
const port = +(process.argv[3] || process.env.PORT || 8080);
const host = process.env.HOST || '127.0.0.1';

const { createProvider } = require('./server/ai-provider.js');
const provider = createProvider({ env: process.env });
const AIContract = require('./core/ai-contract.js');
const { loadPersistenceConfig } = require('./server/persistence/config.js');
const { initializePersistence, assertLegacyApplicationDriver } = require('./server/persistence/composition.js');
/* The current HTTP application remains deliberately JSON-backed. Selecting PostgreSQL must fail
   closed until every route has been moved to the centralized async repository composition. */
const persistenceConfig = assertLegacyApplicationDriver(loadPersistenceConfig(process.env));
const { createAuth } = require('./server/auth.js');
const dataDir = path.resolve(process.env.CODELY_DATA_DIR || path.join(__dirname, '.data'));
const { resolveDataEnvironment, publicEnvironment } = require('./server/data-environment.js');
const dataEnvironment = resolveDataEnvironment({ dataDir: dataDir, env: process.env });
const auth = createAuth({ dataDir: dataDir, env: process.env, json: json, dataEnvironment: publicEnvironment(dataEnvironment) });
const { createProjects } = require('./server/projects.js');
const projects = createProjects({ dataDir: dataDir, auth: auth, json: json });
const { createClientWorkspaces } = require('./server/client-workspaces.js');
const { createPersonalizationRoutes } = require('./server/personalization-routes.js');
const { createBrandRoutes } = require('./server/brand-routes.js');
const { createAssetRoutes } = require('./server/asset-routes.js');
const { createLocalPrivateStorage } = require('./server/storage/local-private.js');
const clientWorkspaces = createClientWorkspaces({ dataDir: dataDir, auth: auth, json: json, send: send, projectStore: projects.store });
const application = Object.freeze({ auth: auth, projects: projects, personalization: null, brands: null, assets: null, clientWorkspaces: clientWorkspaces, provider: provider, persistence: null, aiEnabled: true });
const BODY_LIMIT = 200 * 1024;
const RATE = { windowMs: 60000, max: +(process.env.CODELY_AI_RATE_LIMIT || 20) };
const hits = new Map();

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.md': 'text/markdown; charset=utf-8' };
/* Without a signed-in session only these files are served: the sign-in page and the pictures it shows.
   Everything else (the app, components, data, AI) needs a member or admin session. */
const PUBLIC = /^\/(auth\/(index\.html|auth\.js|auth\.css)|favicon\.(svg|ico)|mascot\.webp|codely-brand\/mascot-covering-eyes\.svg|robots\.txt)$/;
const SIGN_IN_PAGE = path.join(__dirname, 'auth', 'index.html');
const BLOCKED = /(^|\/)(\.[^/]*|server|tests|node_modules|package(-lock)?\.json|api)(\/|$)/;
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https:",
  "media-src 'self' data: blob: https:",
  "frame-src 'self' https://www.youtube-nocookie.com https://player.vimeo.com",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'"
].join('; ');
const SECURITY_HEADERS = {
  'Content-Security-Policy': CSP,
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'Cross-Origin-Opener-Policy': 'same-origin'
};

function loadEnv(file) {
  let txt; try { txt = fs.readFileSync(file, 'utf8'); } catch (e) { return; }
  txt.split(/\r?\n/).forEach(function (line) {
    const m = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/.exec(line);
    if (!m || line.trim().startsWith('#')) return;
    let v = m[2]; if (/^(['"]).*\1$/.test(v)) v = v.slice(1, -1);
    if (process.env[m[1]] === undefined) process.env[m[1]] = v;
  });
}
function send(res, code, body, headers) {
  res.writeHead(code, Object.assign({}, SECURITY_HEADERS, headers || {}));
  res.end(body);
}
function json(res, code, obj) { send(res, code, JSON.stringify(obj), { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); }
function limited(ip) {
  const now = Date.now(), list = (hits.get(ip) || []).filter(function (t) { return now - t < RATE.windowMs; });
  list.push(now); hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > RATE.max;
}
function sameOrigin(req) {
  const o = req.headers.origin;
  if (!o) return true;
  try { return new URL(o).host === req.headers.host; } catch (e) { return false; }
}

/* Shared checks for AI requests. Resolves the parsed body, or undefined after sending an error. */
async function readAIBody(req, res) {
  if (!sameOrigin(req)) { json(res, 403, { error: 'Cross-origin requests are not allowed.' }); return undefined; }
  if (limited(req.socket.remoteAddress || 'local')) { json(res, 429, { error: 'Too many AI requests. Wait a minute and try again.' }); return undefined; }
  if (!/application\/json/.test(req.headers['content-type'] || '')) { json(res, 415, { error: 'Send JSON.' }); return undefined; }
  if (+(req.headers['content-length'] || 0) > BODY_LIMIT) { req.resume(); json(res, 413, { error: 'Request is too large.' }); return undefined; }
  let size = 0; const chunks = [];
  for await (const c of req) { size += c.length; if (size > BODY_LIMIT) { json(res, 413, { error: 'Request is too large.' }); return undefined; } chunks.push(c); }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch (e) { json(res, 400, { error: 'Invalid JSON.' }); return undefined; }
}
function aiStatusCode(e) {
  return e.status && e.status >= 400 && e.status < 600 ? e.status : (/^(Describe|Send|Choose|Unknown|Type|Each|The last)/.test(e.message) ? 400 : 502);
}
function aiErrorText(status, e) {
  return status === 401 ? 'The AI provider rejected the server API key. Check the key in .env.' : e.message;
}
function aiRequestId(req) {
  const supplied = req.headers['x-codely-request-id'];
  if (supplied == null || supplied === '') return crypto.randomUUID();
  if (Array.isArray(supplied) || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(supplied))) {
    const error = new Error('X-Codely-Request-Id must be a UUID.'); error.status = 400; error.code = 'invalid_ai_request_id'; throw error;
  }
  return String(supplied).toLowerCase();
}
async function providerStatus(app, accountId) {
  return app.provider.statusAsync ? app.provider.statusAsync(accountId) : app.provider.status(accountId);
}

async function handleAI(req, res, member, app) {
  const body = await readAIBody(req, res);
  if (body === undefined) return;
  if (!body || typeof body.mode !== 'string' || !body.input || typeof body.input !== 'object') return json(res, 400, { error: 'Expected {mode, input}.' });
  const ac = new AbortController();
  res.on('close', function () { if (!res.writableEnded) ac.abort(); });
  try {
    const requestId = aiRequestId(req);
    const result = await app.provider.run(body.mode, body.input, ac.signal, member.id, requestId);
    const status = await providerStatus(app, member.id);
    json(res, 200, { result: result, provider: status.provider || 'server', contract: AIContract.studio(result, status) });
  } catch (e) {
    if (ac.signal.aborted) return;
    const status = aiStatusCode(e);
    if ((status >= 500 && status !== 503) || status === 401) console.error('[ai]', e.message);
    json(res, status === 401 ? 502 : status, { error: aiErrorText(status, e), contract: AIContract.failure(e, status) });
  }
}

/* Ask Codely AI chat. Streams Server-Sent Events: {"t":"delta","text"} ... then {"t":"done"} or {"t":"error","error"}.
   Errors found before streaming starts are sent as normal JSON with an HTTP error status. */
async function handleChat(req, res, member, app) {
  const body = await readAIBody(req, res);
  if (body === undefined) return;
  if (!body || typeof body !== 'object') return json(res, 400, { error: 'Expected {messages, context}.' });
  delete body.projectBrain;
  if (body.projectId != null) {
    if (typeof body.projectId !== 'string' || !/^[0-9a-f-]{36}$/.test(body.projectId)) return json(res, 400, { error: 'projectId must be a project UUID.' });
    const projectContext = await app.projects.store.projectContext(member.id, body.projectId);
    if (!projectContext) return json(res, 404, { error: 'Project not found.' });
    body.projectBrain = projectContext;
  }
  const ac = new AbortController();
  res.on('close', function () { if (!res.writableEnded) ac.abort(); });
  let started = false;
  function event(obj) {
    if (!started) { started = true; res.writeHead(200, Object.assign({}, SECURITY_HEADERS, { 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-store', 'X-Accel-Buffering': 'no' })); }
    res.write('data: ' + JSON.stringify(obj) + '\n\n');
  }
  try {
    const requestId = aiRequestId(req);
    const out = await app.provider.chat(body, function (ev) { event(typeof ev === 'string' ? { t: 'delta', text: ev } : ev); }, ac.signal, member.id, requestId);
    if (ac.signal.aborted) return;
    const status = await providerStatus(app, member.id);
    event({ t: 'done', refused: !!out.refused, truncated: !!out.truncated, instant: !!out.instant, usage: out.usage || null, tools: out.toolsUsed || [], mode: out.mode || null, provider: out.instant ? 'Codely registry' : status.provider, contract: AIContract.chat(out, status) });
    res.end();
  } catch (e) {
    if (ac.signal.aborted) return;
    const status = aiStatusCode(e);
    if ((status >= 500 && status !== 503) || status === 401) console.error('[ai-chat]', e.message);
    if (!started) return json(res, status === 401 ? 502 : status, { error: aiErrorText(status, e), contract: AIContract.failure(e, status) });
    event({ t: 'error', error: aiErrorText(status, e), contract: AIContract.failure(e, status) }); res.end();
  }
}

async function serveStatic(req, res, base, app) {
  base = base || root;
  let p;
  try { p = decodeURIComponent(req.url.split('?')[0]).replace(/\\/g, '/'); } catch (e) { return send(res, 400, 'Bad request'); }
  if (p === '/favicon.ico') p = '/favicon.svg';
  if (p.endsWith('/')) p += 'index.html';
  if (p.indexOf('\0') !== -1) return send(res, 404, 'Not found');
  const f = path.join(base, p);
  if (f !== base && !f.startsWith(base + path.sep)) return send(res, 403, 'Forbidden');
  if (BLOCKED.test(p)) return send(res, 404, 'Not found');
  const signedIn = !!await app.auth.member(req);
  if (!signedIn && !PUBLIC.test(p)) {
    if (p === '/index.html') return fs.readFile(SIGN_IN_PAGE, function (err, data) {
      if (err) return send(res, 500, 'Sign-in page missing', { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
      send(res, 200, data, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', Vary: 'Cookie' });
    });
    return send(res, 401, 'Sign in required', { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', Vary: 'Cookie' });
  }
  fs.readFile(f, function (err, data) {
    if (err) return send(res, 404, 'Not found', { 'Content-Type': 'text/plain; charset=utf-8' });
    const ext = path.extname(f).toLowerCase();
    send(res, 200, data, { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': signedIn ? (ext === '.html' ? 'private, no-store' : 'private, no-cache') : 'no-cache', Vary: 'Cookie' });
  });
}

async function handle(req, res, base, app) {
  app = app || application;
  const url = req.url.split('?')[0];
  if (url.indexOf('/api/auth/') === 0 || url.indexOf('/api/admin/') === 0) { app.auth.handle(req, res, url); return; }
  if (url.indexOf('/client-preview/') === 0 || url.indexOf('/api/client-preview/') === 0) {
    if (!app.clientWorkspaces) return json(res, 503, { error: 'Client workspaces are not available in this persistence test build.', code: 'persistence_route_unavailable' });
    app.clientWorkspaces.handlePublic(req, res, url).then(function (handled) { if (handled === false && !res.headersSent) json(res, 404, { error: 'Preview not found.' }); }).catch(function (error) { if (!res.headersSent) json(res, 500, { error: 'Server error.' }); else res.end(); console.error(error); }); return;
  }
  const member = url.indexOf('/api/') === 0 ? await app.auth.member(req) : null;
  if (url.indexOf('/api/') === 0 && !member) return json(res, 401, { error: 'Sign in first.' });
  if (url.indexOf('/api/account/') === 0) {
    if (app.personalization) { const handled = await app.personalization.handle(req, res, url, member); if (handled !== false) return; }
    if (app.brands) { const handled = await app.brands.handle(req, res, url, member); if (handled !== false) return; }
    if (app.assets) { const handled = await app.assets.handle(req, res, url, member); if (handled !== false) return; }
    return json(res, 503, { error: 'Account persistence is not available for this route in the current application environment.', code: 'persistence_route_unavailable' });
  }
  if (url === '/api/projects' || url.indexOf('/api/projects/') === 0) { app.projects.handle(req, res, url, member); return; }
  if (url === '/api/client-workspaces' || url.indexOf('/api/client-workspaces/') === 0) { if (!app.clientWorkspaces) return json(res, 503, { error: 'Client workspaces are not available in this persistence test build.', code: 'persistence_route_unavailable' }); app.clientWorkspaces.handle(req, res, url, member); return; }
  if (url === '/api/ai/status' || url === '/api/ai/chat' || url === '/api/ai') {
    if (app.aiEnabled === false) return json(res, 503, { error: 'AI usage persistence is not yet wired in this test build.', code: 'persistence_route_unavailable' });
  }
  if (url === '/api/ai/status') { if (req.method !== 'GET') return json(res, 405, { error: 'Use GET.' }); return json(res, 200, await providerStatus(app, member.id)); }
  if (url === '/api/ai/chat') { if (req.method !== 'POST') return json(res, 405, { error: 'Use POST.' }); return handleChat(req, res, member, app).catch(function (e) { if (!res.headersSent) json(res, 500, { error: 'Server error.' }); else res.end(); console.error(e); }); }
  if (url === '/api/ai') { if (req.method !== 'POST') return json(res, 405, { error: 'Use POST.' }); return handleAI(req, res, member, app).catch(function (e) { json(res, 500, { error: 'Server error.' }); console.error(e); }); }
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed');
  await serveStatic(req, res, base, app);
}
/* createServer(folder) serves any folder with the same rules; tools/server-check.js uses it. */
function createServer(rootDirectory, app) {
  const base = path.resolve(rootDirectory || root);
  const active = app || application;
  return http.createServer(function (req, res) { handle(req, res, base, active).catch(function (error) { console.error('[server]', error); if (!res.headersSent) json(res, 500, { error: 'Server error.' }); else res.end(); }); });
}
const server = createServer(root);

/* Explicit synthetic-only PostgreSQL application factory. It creates no JSON stores and returns only
   after schema readiness succeeds. Routes whose repositories are not wired fail closed with 503. */
async function createPostgresTestApplication(options) {
  options = options || {};
  const env = options.env || {};
  if (String(env.CODELY_ENVIRONMENT || '').toLowerCase() !== 'test' || String(env.CODELY_ALLOW_TEST_DATABASE || '').toLowerCase() !== 'true' || env.CODELY_ENABLE_POSTGRES_HTTP_ACCEPTANCE !== '1') {
    const error = new Error('PostgreSQL HTTP activation is restricted to an explicitly authorized synthetic test environment.');
    error.code = 'postgres_http_test_not_authorized'; error.status = 503; throw error;
  }
  const initialize = options.initializePersistence || initializePersistence;
  const persistence = await initialize({ env: env, dataDir: options.dataDir || dataDir, config: options.config });
  if (persistence.driver !== 'postgres' || !persistence.repositories) { await persistence.close(); throw new Error('PostgreSQL repositories were not initialized.'); }
  const testEnvironment = options.dataEnvironment || { id: 'postgres-test', label: 'Synthetic PostgreSQL acceptance', founderData: false, synthetic: true, shared: true };
  const testAuth = createAuth({ dataDir: options.dataDir || dataDir, env: env, json: json, dataEnvironment: testEnvironment, repositories: persistence.repositories });
  const testProjects = createProjects({ dataDir: options.dataDir || dataDir, auth: testAuth, json: json, store: persistence.repositories.projects });
  const testPersonalization = createPersonalizationRoutes({ repository: persistence.repositories.personalization, auth: testAuth, json: json });
  const testBrands = createBrandRoutes({ repository: persistence.repositories.brands, auth: testAuth, json: json });
  const storage = options.storage || (options.storageRoot ? createLocalPrivateStorage({ root: path.resolve(options.storageRoot) }) : null);
  const testAssets = storage ? createAssetRoutes({ repository: persistence.repositories.assets, storage: storage, auth: testAuth, json: json, send: send }) : null;
  const testProvider = options.providerFactory ? options.providerFactory(persistence.repositories) : (options.provider || createProvider({ env: env, usageRepository: persistence.repositories.usage, idempotencyRepository: persistence.repositories.idempotency }));
  const testApplication = Object.freeze({ auth: testAuth, projects: testProjects, personalization: testPersonalization, brands: testBrands, assets: testAssets, clientWorkspaces: null, provider: testProvider, persistence: persistence, aiEnabled: env.CODELY_ENABLE_POSTGRES_AI_ACCEPTANCE === '1' });
  const testServer = createServer(options.root || root, testApplication);
  let closed = false;
  async function close() {
    if (closed) return; closed = true;
    if (testServer.listening) await new Promise(function (resolve, reject) { testServer.close(function (error) { if (error) reject(error); else resolve(); }); });
    await persistence.close();
  }
  return Object.freeze({ server: testServer, application: testApplication, persistence: persistence, close: close });
}

if (require.main === module) {
  /* Codely always runs locally at http://localhost:8080 (npm start passes 8080). If the port is busy,
     stop with a clear message instead of moving to another port: sign-in cookies and bookmarks
     belong to localhost:8080. */
  server.on('error', function (e) {
    if (e.code === 'EADDRINUSE') {
      console.error('Port ' + port + ' is already in use, so Codely did not start.');
      console.error('Codely runs at http://localhost:' + port + '. Close the other program or terminal using that port (often an earlier "npm start"), then run npm start again.');
      process.exit(1);
    }
    throw e;
  });
  server.listen(port, host, function () {
    const s = provider.status();
    const shown = host === '0.0.0.0' || host === '127.0.0.1' || host === '::1' ? 'localhost' : host;
    console.log('Codely is running at http://' + shown + ':' + port);
    console.log('Data environment: ' + dataEnvironment.label + ' (' + dataEnvironment.id + ')');
    if (port !== 8080) console.log('Note: Codely normally runs on port 8080. This run uses port ' + port + ' because it was asked for.');
    console.log(s.configured ? 'AI Studio: connected to ' + s.provider + ' (' + s.model + ')' : 'AI Studio: demo mode (' + s.reason + ')');
  });
}
module.exports = { server: server, createServer: createServer, createPostgresTestApplication: createPostgresTestApplication, loadEnv: loadEnv, auth: auth, projects: projects, clientWorkspaces: clientWorkspaces, dataEnvironment: publicEnvironment(dataEnvironment), persistenceConfig: persistenceConfig, handle: handle };
