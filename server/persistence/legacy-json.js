'use strict';

const path = require('path');
const { createStore } = require('../auth.js');
const { createProjectStore } = require('../project-store.js');
const { createClientStore } = require('../client-store.js');

function createLegacyJsonSources(dataDir, options) {
  if (!dataDir || !path.isAbsolute(dataDir)) throw new Error('Legacy JSON dataDir must be an explicit absolute path.');
  options = options || {};
  return Object.freeze({
    kind: 'legacy-json',
    authoritativeForSharedMode: false,
    migrationSource: true,
    dataDir: dataDir,
    accounts: createStore(path.join(dataDir, 'accounts.json')),
    projects: createProjectStore(path.join(dataDir, 'projects.json'), options.projects),
    clientWorkspaces: createClientStore(path.join(dataDir, 'client-workspaces.json'), options.clients)
  });
}

module.exports = { createLegacyJsonSources };
