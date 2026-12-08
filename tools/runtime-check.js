#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const indexPath = path.join(root, 'data', 'runtime-index.js');
const chunksDir = path.join(root, 'data', 'chunks');

if (!fs.existsSync(indexPath)) {
  throw new Error('Missing data/runtime-index.js. Run npm run components:export.');
}

const context = { window: {} };
vm.runInNewContext(fs.readFileSync(indexPath, 'utf8'), context, { filename: indexPath });

const records = context.window.CL_R;
if (!Array.isArray(records)) throw new Error('Runtime index did not define window.CL_R.');

const ids = new Set();
const categories = new Set();
const errors = [];
let sourceCount = 0;

for (const record of records) {
  if (!record._id || ids.has(record._id)) errors.push(`Invalid or duplicate runtime id: ${record._id || '(missing)'}`);
  ids.add(record._id);
  categories.add(record.c);
  if (record.h != null || record.css != null || record.js != null) errors.push(`Source leaked into metadata index: ${record._id}`);
  if (!record._chunk) errors.push(`Missing chunk path: ${record._id}`);
}

for (const category of categories) {
  const chunkPath = path.join(chunksDir, `${category}.json`);
  if (!fs.existsSync(chunkPath)) {
    errors.push(`Missing chunk: data/chunks/${category}.json`);
    continue;
  }
  const chunk = JSON.parse(fs.readFileSync(chunkPath, 'utf8'));
  if (!Array.isArray(chunk)) {
    errors.push(`Chunk is not an array: ${category}`);
    continue;
  }
  sourceCount += chunk.length;
  for (const source of chunk) {
    if (!ids.has(source.id)) errors.push(`Chunk contains unknown id: ${source.id}`);
    if (!Object.prototype.hasOwnProperty.call(source, 'h')) errors.push(`Chunk source missing HTML: ${source.id}`);
  }
}

if (sourceCount !== records.length) errors.push(`Runtime source count ${sourceCount} does not match metadata count ${records.length}.`);

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  const bytes = fs.statSync(indexPath).size;
  console.log(`Runtime index: ${records.length} components, ${categories.size} chunks, ${bytes} bytes, no source bodies.`);
}
