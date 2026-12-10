'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('Vercel bundles every file served by the authenticated Node handler', function () {
  const config = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'vercel.json'), 'utf8'));

  assert.equal(config.builds, undefined, 'legacy builds omit files that are not explicit build outputs');
  assert.ok(config.functions && config.functions['api/index.js'], 'api/index.js must be configured as a function');

  const include = config.functions['api/index.js'].includeFiles;
  assert.equal(typeof include, 'string');
  [
    '*.html', '*.css', '*.js', '*.webmanifest', '*.svg', '*.png', '*.webp', '*.txt', '*.xml',
    'auth/**', 'codely-brand/**', 'codely2050/**', 'content/**', 'core/**', 'data/**',
    'platform/**', 'server/**'
  ].forEach(function (pattern) {
    assert.ok(include.indexOf(pattern) !== -1, 'missing runtime files: ' + pattern);
  });

  assert.equal(config.rewrites, undefined, 'rewrites allow existing source files to bypass authentication');
  assert.deepEqual(config.routes, [{ src: '/(.*)', dest: '/api/index.js' }]);
});
