'use strict';
/* Read-only launch gate. The supported rollback keeps this command pinned. */
const fs = require('node:fs');
const path = require('node:path');
const Beta = require('../server/beta.js');

try {
  const beta = Beta.configure(process.env, { appRoot: path.resolve(__dirname, '..') });
  if (!beta) throw new Error('Private beta is not explicitly configured.');
  const marker = path.join(beta.dataDir, '.codely-environment.json');
  if (fs.existsSync(marker)) {
    const value = JSON.parse(fs.readFileSync(marker, 'utf8'));
    if (value.version !== 1 || value.environment !== 'synthetic' || value.purpose !== 'codely-private-beta' ||
        (value.betaStoreVersion && value.betaStoreVersion !== 2)) throw new Error('Incompatible beta data store.');
  } else if (fs.existsSync(beta.dataDir) && fs.readdirSync(beta.dataDir).length) {
    throw new Error('Unmarked beta data directory.');
  }
} catch (error) {
  console.error('Beta startup refused: ' + error.message);
  process.exitCode = 1;
}
