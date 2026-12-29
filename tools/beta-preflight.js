/* Private-beta pre-publication checks against a running Codely beta server.
   Usage:
     node tools/beta-preflight.js https://your-beta.onrender.com
     BETA_TEST_EMAIL=tester01@beta.codely BETA_TEST_CODE=xxxx-xxxx-xxxx-xxxx node tools/beta-preflight.js https://...
   With a tester code it also signs in and checks the member side. Exit code 1 if any check fails.
   Use a tester you will not hand out (or tell that tester their code was used for the check). */
'use strict';
const base = String(process.argv[2] || '').replace(/\/+$/, '');
if (!/^https?:\/\/[^/]+$/.test(base)) { console.error('Usage: node tools/beta-preflight.js <base-url>'); process.exit(1); }
const local = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(base);
const results = [];
function check(name, ok, detail) { results.push({ name: name, ok: !!ok, detail: detail || '' }); console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? '  (' + detail + ')' : '')); }
function warn(name, detail) { console.log('WARN ' + name + (detail ? '  (' + detail + ')' : '')); }

const jar = {};
function cookieHeader() { return Object.keys(jar).map(function (k) { return k + '=' + jar[k]; }).join('; '); }
function keep(res) {
  const list = typeof res.headers.getSetCookie === 'function' ? res.headers.getSetCookie() : [];
  list.forEach(function (c) { const kv = c.split(';')[0], i = kv.indexOf('='); const k = kv.slice(0, i), v = kv.slice(i + 1); if (/Max-Age=0/i.test(c) || v === '') delete jar[k]; else jar[k] = v; });
}
async function req(path, opts) {
  opts = opts || {};
  const headers = Object.assign({ Cookie: cookieHeader() }, opts.headers || {});
  if (opts.body !== undefined) { headers['Content-Type'] = 'application/json'; headers.Origin = base; }
  const res = await fetch(base + path, { method: opts.method || 'GET', headers: headers, body: opts.body === undefined ? undefined : JSON.stringify(opts.body), redirect: 'manual' });
  keep(res);
  const text = await res.text();
  return { status: res.status, headers: res.headers, text: text };
}

async function main() {
  console.log('Codely beta preflight: ' + base + '\n');
  const h = await req('/healthz');
  check('server answers /healthz', h.status === 200 && /"beta":true/.test(h.text), 'HTTP ' + h.status);
  if (!local) {
    check('served over HTTPS', base.indexOf('https://') === 0);
    check('HSTS header present', /max-age=\d+/.test(h.headers.get('strict-transport-security') || ''));
  }
  check('pages are marked noindex', /noindex/.test(h.headers.get('x-robots-tag') || ''));
  const robots = await req('/robots.txt');
  check('robots.txt disallows everything', /Disallow: \//.test(robots.text));

  const cfgRes = await req('/beta/config.json'); let cfg = {};
  try { cfg = JSON.parse(cfgRes.text); } catch (e) {}
  const start = Date.parse(cfg.start), end = Date.parse(cfg.end), gateEnd = Date.parse(cfg.gateEnd || cfg.end);
  check('beta window and extensions are within the configured 30-day ceiling', cfg.beta === true && Number.isInteger(cfg.maxDays) && cfg.maxDays >= 1 && cfg.maxDays <= 30 && end > start && end - start <= cfg.maxDays * 864e5 && gateEnd >= end && gateEnd - start <= cfg.maxDays * 864e5, (cfg.start || '?') + ' to ' + (cfg.gateEnd || cfg.end || '?'));
  check('beta is open now', Date.now() >= start && Date.now() < gateEnd);
  if (cfg.feedbackUrl) check('feedback form is https', /^https:\/\//.test(cfg.feedbackUrl), cfg.feedbackUrl);
  else warn('feedback form not configured', 'set CODELY_BETA_FEEDBACK_URL before inviting testers');

  const home = await req('/');
  check('signed out: / shows the sign-in page', home.status === 200 && /auth\/auth\.js/.test(home.text) && !/platform\/shell\.js/.test(home.text));
  check('signed out: beta notice is on the sign-in page', /\/beta\/beta\.js/.test(home.text));
  for (const p of ['/app.js', '/recipes-1.js', '/platform/shell.js', '/data/runtime-index.js']) {
    const r = await req(p); check('signed out: ' + p + ' is refused', r.status === 401, 'HTTP ' + r.status);
  }
  const ai = await req('/api/ai/status'); check('signed out: AI API is refused', ai.status === 401, 'HTTP ' + ai.status);
  for (const p of ['/.env', '/.data/accounts.json', '/server/auth.js', '/package.json', '/CODELY_SECURITY_REVIEW.md', '/tools/create-admin.js', '/%2e%65nv']) {
    const r = await req(p); check('private file not served: ' + p, r.status === 404 || r.status === 401 || r.status === 400, 'HTTP ' + r.status);
  }

  const s = await req('/api/auth/session'); let csrf = '';
  try { csrf = JSON.parse(s.text).csrfToken; check('sign-up is closed', JSON.parse(s.text).signup === false); } catch (e) { check('session endpoint works', false, s.text.slice(0, 80)); }
  const post = function (p, body) { return req(p, { method: 'POST', body: body, headers: { 'X-CSRF-Token': csrf } }); };
  for (const p of ['/api/auth/admin/login', '/api/auth/register']) { const r = await post(p, { email: 'x@example.com', password: 'x'.repeat(16), name: 'Test' }); check('blocked: POST ' + p, r.status === 404, 'HTTP ' + r.status); }
  for (const p of ['/api/admin/users', '/client-preview/abc', '/api/client-preview/abc']) { const r = await req(p); check('blocked: GET ' + p, r.status === 404, 'HTTP ' + r.status); }
  const bad = await post('/api/auth/login', { email: 'tester00@beta.codely', password: 'wrong-wrong-wrong-1' });
  check('wrong invite code is refused', bad.status === 401 || bad.status === 429, 'HTTP ' + bad.status);

  const email = process.env.BETA_TEST_EMAIL, code = process.env.BETA_TEST_CODE;
  if (email && code) {
    const s2 = await req('/api/auth/session'); csrf = JSON.parse(s2.text).csrfToken;
    const login = await post('/api/auth/login', { email: email, password: code });
    check('tester can sign in with an invite code', login.status === 200, 'HTTP ' + login.status);
    if (login.status === 200) {
      const u = JSON.parse(login.text); csrf = u.csrfToken;
      check('tester access ends within the authorized beta window', u.user && Date.parse(u.user.accessExpiresAt) > start && Date.parse(u.user.accessExpiresAt) <= gateEnd, u.user && u.user.accessExpiresAt);
      check('tester is not an admin', u.user && u.user.role === 'user');
      const app = await req('/'); check('signed in: app loads', app.status === 200 && /platform\/shell\.js|app\.js/.test(app.text) && /\/beta\/beta\.js/.test(app.text));
      const js = await req('/app.js'); check('signed in: app script served', js.status === 200);
      const st = await req('/api/ai/status'); let aiSt = {}; try { aiSt = JSON.parse(st.text); } catch (e) {}
      check('AI runs in demo mode (no provider)', st.status === 200 && !aiSt.configured, st.text.slice(0, 120));
      const chat = await req('/api/ai/chat', { method: 'POST', body: { messages: [{ role: 'user', content: 'find a pricing card' }] }, headers: { 'X-CSRF-Token': csrf } });
      check('demo AI answers without a paid model', (chat.status === 200 && !/"provider":"(Gemini|Claude|OpenAI|DeepSeek)/i.test(chat.text)) || chat.status === 503, 'HTTP ' + chat.status + ' ' + chat.text.slice(0, 100).replace(/\s+/g, ' '));
      const adm = await req('/api/admin/users'); check('signed in: admin API still blocked', adm.status === 404, 'HTTP ' + adm.status);
      const md = await req('/CODELY_SECURITY_REVIEW.md'); check('signed in: internal docs not served', md.status === 404, 'HTTP ' + md.status);
      const tl = await req('/tools/create-admin.js'); check('signed in: internal tools not served', tl.status === 404, 'HTTP ' + tl.status);
      const out = await post('/api/auth/logout', {}); check('tester can sign out', out.status === 200);
    }
  } else warn('tester sign-in not checked', 'set BETA_TEST_EMAIL and BETA_TEST_CODE to include it');

  const failed = results.filter(function (r) { return !r.ok; });
  console.log('\n' + (results.length - failed.length) + ' passed, ' + failed.length + ' failed.');
  if (failed.length) { console.log('Do not invite testers until every check passes.'); process.exit(1); }
}
main().catch(function (e) { console.error('Preflight could not reach the server: ' + e.message); process.exit(1); });
