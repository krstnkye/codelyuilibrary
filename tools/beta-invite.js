/* Creates private-beta invitations.
   Usage: node tools/beta-invite.js <count> [output-folder]
   Writes two PRIVATE files (never commit them, never paste them in chats or issues):
     codely-beta-invites-PRIVATE.csv   tester email + invite code, one per tester (send each tester only their own row)
     codely-beta-env-PRIVATE.txt       the CODELY_BETA_INVITES value for the host (hashes only, no codes)
   Each invite code is a 16-character random code. Only its scrypt hash goes to the server. */
'use strict';
const fs = require('fs'), path = require('path');
const { tempPassword, hashPassword } = require('../server/auth.js');

async function main() {
  const count = Number(process.argv[2]);
  if (!Number.isInteger(count) || count < 1 || count > 200) { console.error('Usage: node tools/beta-invite.js <count 1-200> [output-folder]'); process.exit(1); }
  const out = path.resolve(process.argv[3] || process.cwd());
  const csv = path.join(out, 'codely-beta-invites-PRIVATE.csv'), envFile = path.join(out, 'codely-beta-env-PRIVATE.txt');
  if (fs.existsSync(csv) || fs.existsSync(envFile)) { console.error('Invite files already exist in ' + out + '. Move or delete them first so old codes are not mixed up.'); process.exit(1); }
  const width = count > 99 ? 3 : 2, rows = ['tester_email,invite_code'], entries = [];
  for (let i = 1; i <= count; i++) {
    const id = 'tester' + String(i).padStart(width, '0'), code = tempPassword();
    rows.push(id + '@beta.codely,' + code);
    entries.push(id + '=' + await hashPassword(code));
  }
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(csv, rows.join('\n') + '\n', { mode: 0o600 });
  fs.writeFileSync(envFile, 'CODELY_BETA_INVITES=' + entries.join(';') + '\n', { mode: 0o600 });
  console.log('Created ' + count + ' invitations.');
  console.log('  Codes for testers (keep private): ' + csv);
  console.log('  Value for the host setting CODELY_BETA_INVITES (hashes only): ' + envFile);
}
main().catch(function (e) { console.error(e.message); process.exit(1); });
