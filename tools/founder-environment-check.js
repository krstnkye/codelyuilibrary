'use strict';

const fs = require('node:fs');
const path = require('node:path');
const DataEnvironment = require('../server/data-environment.js');

const dataDir = process.argv[2] ? path.resolve(process.argv[2]) : '';
const appRoot = process.argv[3] ? path.resolve(process.argv[3]) : path.resolve(__dirname, '..');
if (!dataDir) {
  console.error('Usage: node tools/founder-environment-check.js <founder-data-directory> [application-root]');
  process.exit(1);
}
try {
  const value = DataEnvironment.resolveDataEnvironment({
    dataDir: dataDir,
    appRoot: appRoot,
    env: { CODELY_DATA_ENVIRONMENT: 'founder', CODELY_DATA_DIR: dataDir, CODELY_FOUNDER_DATA_DIR: dataDir, CODELY_BETA: '0' }
  });
  const accounts = JSON.parse(fs.readFileSync(path.join(dataDir, 'accounts.json'), 'utf8'));
  console.log(JSON.stringify({ ok: true, environment: value.id, label: value.label, accountCount: accounts.users.length, markerVersion: value.marker.version }));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
