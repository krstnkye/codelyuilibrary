/* Generate controlled-beta invitations without putting plaintext codes in source or shell history.
   Usage: npm run beta:invite -- <count 1-200> <private-output-folder> */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { tempPassword, hashPassword } = require('../server/auth.js');

async function main() {
  const count = Number(process.argv[2]);
  if (!Number.isInteger(count) || count < 1 || count > 200 || !process.argv[3]) {
    throw new Error('Usage: npm run beta:invite -- <count 1-200> <private-output-folder>');
  }
  const output = path.resolve(process.argv[3]);
  const csv = path.join(output, 'codely-beta-invites-PRIVATE.csv');
  const environment = path.join(output, 'codely-beta-env-PRIVATE.txt');
  if (output.startsWith(path.resolve(__dirname, '..') + path.sep)) throw new Error('Choose a private folder outside the repository.');
  if (fs.existsSync(csv) || fs.existsSync(environment)) throw new Error('Private invite files already exist. Preserve or move them before generating another set.');
  const width = count > 99 ? 3 : 2;
  const rows = ['tester_email,invite_code'];
  const hashes = [];
  for (let index = 1; index <= count; index++) {
    const id = 'tester' + String(index).padStart(width, '0');
    const code = tempPassword();
    rows.push(id + '@beta.codely,' + code);
    hashes.push(id + '=' + await hashPassword(code));
  }
  fs.mkdirSync(output, { recursive: true, mode: 0o700 });
  fs.writeFileSync(csv, rows.join('\n') + '\n', { mode: 0o600, flag: 'wx' });
  fs.writeFileSync(environment, 'CODELY_BETA_INVITES=' + hashes.join(';') + '\n', { mode: 0o600, flag: 'wx' });
  console.log('Created ' + count + ' invitations in a private folder.');
  console.log('Plaintext codes: ' + csv);
  console.log('Server hashes: ' + environment);
  console.log('Do not commit, paste or automatically synchronize either file.');
}

main().catch(function (error) {
  console.error(error.message);
  process.exitCode = 1;
});
