/* Read-only acceptance checks for a deliberately activated controlled-beta server.
   Usage: npm run beta:preflight -- http://localhost:8080
   Optional: BETA_TEST_EMAIL and BETA_TEST_SECRET exercise a tester login without printing the secret. */
'use strict';

const base = String(process.argv[2] || '').replace(/\/+$/, '');
if (!/^https?:\/\/[^/]+$/.test(base)) {
  console.error('Usage: npm run beta:preflight -- <base-url>');
  process.exit(1);
}

const local = /^http:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?$/.test(base);
const results = [];
const jar = {};

function check(name, ok, detail) {
  results.push({ name: name, ok: !!ok });
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? ' (' + detail + ')' : ''));
}
function warn(name, detail) { console.log('WARN ' + name + (detail ? ' (' + detail + ')' : '')); }
function cookieHeader() { return Object.keys(jar).map(function (name) { return name + '=' + jar[name]; }).join('; '); }
function keep(response) {
  const values = typeof response.headers.getSetCookie === 'function' ? response.headers.getSetCookie() : [];
  values.forEach(function (cookie) {
    const pair = cookie.split(';')[0], split = pair.indexOf('='), name = pair.slice(0, split), value = pair.slice(split + 1);
    if (/Max-Age=0/i.test(cookie) || !value) delete jar[name]; else jar[name] = value;
  });
}
async function request(route, options) {
  options = options || {};
  const headers = Object.assign({}, options.headers || {}, { Cookie: cookieHeader() });
  if (options.body !== undefined) { headers['Content-Type'] = 'application/json'; headers.Origin = base; headers['Sec-Fetch-Site'] = 'same-origin'; }
  const response = await fetch(base + route, { method: options.method || 'GET', headers: headers, body: options.body === undefined ? undefined : JSON.stringify(options.body), redirect: 'manual' });
  keep(response);
  return { status: response.status, headers: response.headers, text: await response.text() };
}

async function main() {
  console.log('Codely controlled-beta preflight: ' + base + '\n');
  const health = await request('/healthz');
  check('beta health endpoint', health.status === 200 && /"beta":true/.test(health.text), 'HTTP ' + health.status);
  if (!local) {
    check('remote beta uses HTTPS', base.startsWith('https://'));
    check('remote beta sends HSTS', /max-age=\d+/.test(health.headers.get('strict-transport-security') || ''));
  }
  check('responses are noindex', /noindex/.test(health.headers.get('x-robots-tag') || ''));
  const robots = await request('/robots.txt');
  check('robots exclude the beta', /Disallow: \/$/.test(robots.text));

  const configResponse = await request('/beta/config.json');
  let config = {};
  try { config = JSON.parse(configResponse.text); } catch (_) {}
  const start = Date.parse(config.start), end = Date.parse(config.end), inviteEnd = Date.parse(config.inviteEnd);
  check('configured beta window is valid', config.beta === true && end > start && end - start <= Number(config.maxDays) * 864e5 + 36e5, (config.start || '?') + ' to ' + (config.end || '?'));
  check('invitation expiration is bounded', inviteEnd > start && inviteEnd <= end, config.inviteEnd || '?');
  check('beta is currently active', Date.now() >= start && Date.now() < Date.parse(config.gateEnd || config.end));
  if (config.feedbackUrl) check('feedback URL uses HTTPS', /^https:\/\//.test(config.feedbackUrl));
  else warn('feedback URL not configured', 'use the private feedback method in tester invitations');

  const home = await request('/');
  check('signed-out home is only the authentication page', home.status === 200 && /auth\/auth\.js/.test(home.text) && !/platform\/shell\.js/.test(home.text));
  check('beta notice is injected', /\/beta\/beta\.js/.test(home.text));
  for (const file of ['/app.js', '/recipes-1.js', '/platform/shell.js']) {
    const response = await request(file); check('signed-out private source refused: ' + file, response.status === 401, 'HTTP ' + response.status);
  }
  for (const file of ['/.env', '/.data/accounts.json', '/server/auth.js', '/package.json', '/tools/create-admin.js']) {
    const response = await request(file); check('private file not served: ' + file, [400, 401, 404].includes(response.status), 'HTTP ' + response.status);
  }

  const session = await request('/api/auth/session');
  let sessionBody = {};
  try { sessionBody = JSON.parse(session.text); } catch (_) {}
  check('public registration is closed', sessionBody.signup === false);
  const post = function (route, body) { return request(route, { method: 'POST', body: body, headers: { 'X-CSRF-Token': sessionBody.csrfToken || '' } }); };
  const register = await post('/api/auth/register', { email: 'public@example.test', name: 'Public request' });
  check('public registration route is unavailable', register.status === 404, 'HTTP ' + register.status);
  const adminList = await request('/api/admin/users');
  check('tester management requires administrator authentication', adminList.status === 401, 'HTTP ' + adminList.status);
  const create = await post('/api/admin/users/create', { email: 'x@example.test', name: 'X', durationDays: 7 });
  check('commercial member creation is unavailable in beta', create.status === 404, 'HTTP ' + create.status);
  const preview = await request('/client-preview/example');
  check('public client previews are unavailable', preview.status === 404, 'HTTP ' + preview.status);

  const email = process.env.BETA_TEST_EMAIL, secret = process.env.BETA_TEST_SECRET;
  if (email && secret) {
    const login = await post('/api/auth/login', { email: email, password: secret });
    check('tester credential is accepted', login.status === 200, 'HTTP ' + login.status);
    if (login.status === 200) {
      const body = JSON.parse(login.text);
      check('tester has member role', body.user && body.user.role === 'user');
      check('tester access is time-boxed', body.user && Number.isFinite(Date.parse(body.user.accessExpiresAt)));
      if (body.user && body.user.mustChangePassword) warn('invitation accepted', 'complete the required password change manually; preflight does not mutate it');
      else {
        const app = await request('/'); check('activated tester can load the app', app.status === 200 && /app\.js/.test(app.text));
        const ai = await request('/api/ai/status'); check('AI remains demo-only', ai.status === 200 && !/"configured":true/.test(ai.text));
      }
    }
  } else warn('tester login not exercised', 'set BETA_TEST_EMAIL and BETA_TEST_SECRET privately');

  const failed = results.filter(function (result) { return !result.ok; });
  console.log('\n' + (results.length - failed.length) + ' passed, ' + failed.length + ' failed.');
  if (failed.length) process.exitCode = 1;
}

main().catch(function (error) {
  console.error('Preflight failed: ' + error.message);
  process.exitCode = 1;
});
