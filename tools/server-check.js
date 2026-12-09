#!/usr/bin/env node
'use strict';

const http = require('http');
const path = require('path');
const { createServer } = require('../serve');

const root = path.resolve(__dirname, '..');
const server = createServer(root);

function request(port, pathname, method = 'GET') {
  return new Promise((resolve, reject) => {
    const req = http.request({ host: '127.0.0.1', port, path: pathname, method }, (res) => {
      res.resume();
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers }));
    });
    req.on('error', reject);
    req.end();
  });
}

server.listen(0, '127.0.0.1', async () => {
  const port = server.address().port;
  try {
    const checks = [
      ['home', await request(port, '/'), 200],
      ['head', await request(port, '/', 'HEAD'), 200],
      ['method', await request(port, '/', 'POST'), 405],
      ['malformed URL', await request(port, '/%E0%A4%A'), 400],
      ['repository metadata', await request(port, '/.git/config'), 404],
      ['path traversal', await request(port, '/..%2fpackage.json'), 403]
    ];
    const failed = checks.filter(([, result, expected]) => result.status !== expected);
    if (failed.length) {
      failed.forEach(([name, result, expected]) => console.error(`${name}: expected ${expected}, got ${result.status}`));
      process.exitCode = 1;
    } else {
      console.log('Development server: 6 security and behavior checks passed.');
    }
  } finally {
    server.close();
  }
});
