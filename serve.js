/* Codely local server.
   - Serves the static app (no build step).
   - Exposes /api/ai/status and /api/ai for AI Studio. The API key stays here, read from .env.
   - Never serves dotfiles (.env), server code, tests or node_modules.
   Usage: node serve.js [folder] [port]      (defaults: this folder, 8080)
          npm start */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');

const root = path.resolve(process.argv[2] || __dirname);
loadEnv(path.join(__dirname, '.env'));
const port = +(process.argv[3] || process.env.PORT || 8080);
const host = process.env.HOST || '127.0.0.1';

const { createProvider } = require('./server/ai-provider.js');
const provider = createProvider({ apiKey: process.env.ANTHROPIC_API_KEY, model: process.env.CODELY_AI_MODEL });
const BODY_LIMIT = 200 * 1024;
const RATE = { windowMs: 60000, max: +(process.env.CODELY_AI_RATE_LIMIT || 20) };
const hits = new Map();

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.md': 'text/markdown; charset=utf-8' };
const BLOCKED = /(^|\/)(\.[^/]*|server|tests|node_modules|package(-lock)?\.json)(\/|$)/;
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

async function handleAI(req, res) {
  if (!sameOrigin(req)) return json(res, 403, { error: 'Cross-origin requests are not allowed.' });
  if (limited(req.socket.remoteAddress || 'local')) return json(res, 429, { error: 'Too many AI requests. Wait a minute and try again.' });
  if (!/application\/json/.test(req.headers['content-type'] || '')) return json(res, 415, { error: 'Send JSON.' });
  if (+(req.headers['content-length'] || 0) > BODY_LIMIT) { req.resume(); return json(res, 413, { error: 'Request is too large.' }); }
  let size = 0; const chunks = [];
  for await (const c of req) { size += c.length; if (size > BODY_LIMIT) return json(res, 413, { error: 'Request is too large.' }); chunks.push(c); }
  let body; try { body = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch (e) { return json(res, 400, { error: 'Invalid JSON.' }); }
  if (!body || typeof body.mode !== 'string' || !body.input || typeof body.input !== 'object') return json(res, 400, { error: 'Expected {mode, input}.' });
  const ac = new AbortController();
  res.on('close', function () { if (!res.writableEnded) ac.abort(); });
  try {
    const result = await provider.run(body.mode, body.input, ac.signal);
    json(res, 200, { result: result, provider: provider.status().provider || 'server' });
  } catch (e) {
    if (ac.signal.aborted) return;
    const status = e.status && e.status >= 400 && e.status < 600 ? e.status : (/^(Describe|Send|Choose|Unknown)/.test(e.message) ? 400 : 502);
    if (status >= 500) console.error('[ai]', e.message);
    json(res, status === 401 ? 502 : status, { error: status === 401 ? 'The AI provider rejected the server API key. Check ANTHROPIC_API_KEY in .env.' : e.message });
  }
}

function serveStatic(req, res, base) {
  base = base || root;
  let p;
  try { p = decodeURIComponent(req.url.split('?')[0]).replace(/\\/g, '/'); } catch (e) { return send(res, 400, 'Bad request'); }
  if (p.endsWith('/')) p += 'index.html';
  if (p.indexOf('\0') !== -1) return send(res, 404, 'Not found');
  const f = path.join(base, p);
  if (f !== base && !f.startsWith(base + path.sep)) return send(res, 403, 'Forbidden');
  if (BLOCKED.test(p)) return send(res, 404, 'Not found');
  fs.readFile(f, function (err, data) {
    if (err) return send(res, 404, 'Not found', { 'Content-Type': 'text/plain; charset=utf-8' });
    send(res, 200, data, { 'Content-Type': TYPES[path.extname(f).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
  });
}

function handle(req, res, base) {
  const url = req.url.split('?')[0];
  if (url === '/api/ai/status') { if (req.method !== 'GET') return json(res, 405, { error: 'Use GET.' }); return json(res, 200, provider.status()); }
  if (url === '/api/ai') { if (req.method !== 'POST') return json(res, 405, { error: 'Use POST.' }); return handleAI(req, res).catch(function (e) { json(res, 500, { error: 'Server error.' }); console.error(e); }); }
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed');
  serveStatic(req, res, base);
}
/* createServer(folder) serves any folder with the same rules; tools/server-check.js uses it. */
function createServer(rootDirectory) {
  const base = path.resolve(rootDirectory || root);
  return http.createServer(function (req, res) { handle(req, res, base); });
}
const server = createServer(root);

if (require.main === module) {
  server.listen(port, host, function () {
    const s = provider.status();
    console.log('Codely is running at http://' + (host === '0.0.0.0' ? 'localhost' : host) + ':' + port);
    console.log(s.configured ? 'AI Studio: connected to ' + s.provider + ' (' + s.model + ')' : 'AI Studio: demo mode (' + s.reason + ')');
  });
}
module.exports = { server: server, createServer: createServer, loadEnv: loadEnv };
