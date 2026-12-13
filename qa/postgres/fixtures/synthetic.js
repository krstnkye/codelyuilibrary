'use strict';

const ACCOUNTS = Object.freeze({
  alice: '11111111-1111-4111-8111-111111111111',
  bob: '22222222-2222-4222-8222-222222222222'
});

function project(name) {
  return {
    name,
    description: '',
    type: 'website',
    visibility: 'private',
    pages: [{ id: 'home', name: 'Home', slug: '/', blocks: [], settings: {} }],
    designSystem: {}, assets: [], dependencies: [], settings: {}
  };
}

module.exports = { ACCOUNTS, project };
