/* Initialize an empty, purpose-marked beta data directory.
   Usage: npm run beta:init -- <outside-repository-codely-beta-folder> */
'use strict';

const fs = require('node:fs');
const path = require('node:path');

function fail(message) { throw new Error(message); }

const root = path.resolve(__dirname, '..');
const target = path.resolve(process.argv[2] || '');
if (!process.argv[2]) fail('Usage: npm run beta:init -- <outside-repository-codely-beta-folder>');
if (!/^codely-beta(?:-|$)/i.test(path.basename(target))) fail('The final folder name must start with codely-beta.');
if (target === root || target.startsWith(root + path.sep)) fail('The beta data directory must be outside the repository.');
const marker = path.join(target, '.codely-environment.json');
const accounts = path.join(target, 'accounts.json');
if (fs.existsSync(accounts)) fail('accounts.json already exists. Do not mark or convert an existing account store. Use a new empty beta directory.');
if (fs.existsSync(marker)) fail('A data marker already exists. Inspect the directory instead of overwriting it.');
fs.mkdirSync(target, { recursive: true, mode: 0o700 });
const unexpected = fs.readdirSync(target).filter(function (name) { return name !== path.basename(marker); });
if (unexpected.length) fail('The target directory is not empty. Use a new empty beta directory.');
fs.writeFileSync(marker, JSON.stringify({ version: 1, environment: 'synthetic', purpose: 'codely-private-beta' }, null, 2), { mode: 0o600, flag: 'wx' });
console.log('Initialized an empty controlled-beta data environment: ' + target);
console.log('Next: set CODELY_DATA_DIR to this exact path and run node tools/create-admin.js.');
