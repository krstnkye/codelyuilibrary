'use strict';
// Every recipe file on disk must be loaded by the app shell; otherwise its components are
// validated and exported but never shown to members (recipes-37..53 were missed once).
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

test('index.html loads every recipes-N.js file in numeric order', () => {
  const root = path.join(__dirname, '..');
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const files = fs.readdirSync(root).filter((f) => /^recipes-\d+\.js$/.test(f))
    .sort((a, b) => parseInt(a.slice(8), 10) - parseInt(b.slice(8), 10));
  const loaded = (html.match(/<script src="recipes-\d+\.js"><\/script>/g) || []).map((t) => t.match(/recipes-\d+\.js/)[0]);
  assert.deepStrictEqual(loaded, files);
});
