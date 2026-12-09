/* Create an admin account (or reset an existing account's password and make it an admin).
   Admins can only be created here, on the server's own machine: there is no web sign-up for admins.
   Usage: node tools/create-admin.js you@example.com
          (the password is typed at a hidden prompt; it is never taken from arguments or history)
   A running server picks up the change on the next request. */
'use strict';
const path = require('path'), fs = require('fs'), readline = require('readline');
/* read CODELY_DATA_DIR from .env, like serve.js does */
try {
  fs.readFileSync(path.join(__dirname, '..', '.env'), 'utf8').split(/\r?\n/).forEach(function (l) {
    const m = /^\s*(CODELY_DATA_DIR)\s*=\s*(.*?)\s*$/.exec(l);
    if (m && m[2] && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  });
} catch (e) {}
const { createStore, createAccount, passwordProblem, normEmail, validEmail } = require('../server/auth.js');

function ask(question, hidden) {
  return new Promise(function (resolve) {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    if (hidden) rl._writeToOutput = function (s) { if (/\r?\n/.test(s)) rl.output.write('\n'); else if (s.indexOf(question) === 0) rl.output.write(question); };
    rl.question(question, function (a) { rl.close(); resolve(a); });
  });
}

(async function () {
  const email = normEmail(process.argv[2] || await ask('Admin email: '));
  if (!validEmail(email)) { console.error('That is not a valid email address.'); process.exit(1); }
  const pw = await ask('Password (min 12 characters, hidden): ', true);
  const problem = passwordProblem(pw, email);
  if (problem) { console.error(problem); process.exit(1); }
  const again = await ask('Type it again: ', true);
  if (again !== pw) { console.error('The passwords do not match.'); process.exit(1); }
  const dir = path.resolve(process.env.CODELY_DATA_DIR || path.join(__dirname, '..', '.data'));
  const u = await createAccount(createStore(path.join(dir, 'accounts.json')), email, pw, 'admin');
  console.log('Admin ready: ' + u.email + '. Sign in at http://localhost:8080/#admin/login');
  process.exit(0);
})().catch(function (e) { console.error(e.message); process.exit(1); });
