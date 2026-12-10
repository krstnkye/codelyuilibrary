#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { loadRegistry, slugify } = require('./lib/registry.js');

const root = path.resolve(__dirname, '..');
const indexPath = path.join(root, 'data', 'runtime-index.js');
const chunksDir = path.join(root, 'data', 'chunks');
const registryPath = path.join(root, 'data', 'component-registry.json');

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
const published = loadRegistry(root);
const publishedIds = new Set(published.recipes.map(function (recipe) { return slugify(recipe.n); }));
const publishedCategories = new Set(published.recipes.map(function (recipe) { return recipe.c; }));

for (const record of records) {
  if (!record._id || ids.has(record._id)) errors.push(`Invalid or duplicate runtime id: ${record._id || '(missing)'}`);
  ids.add(record._id);
  categories.add(record.c);
  if (record.h != null || record.css != null || record.js != null) errors.push(`Source leaked into metadata index: ${record._id}`);
  if (!record._chunk) errors.push(`Missing chunk path: ${record._id}`);
}

const missingIds = [...publishedIds].filter(function (id) { return !ids.has(id); });
const extraIds = [...ids].filter(function (id) { return !publishedIds.has(id); });
const missingCategories = [...publishedCategories].filter(function (category) { return !categories.has(category); });
if (records.length !== published.recipes.length) errors.push(`Runtime index has ${records.length} records but the published recipe source has ${published.recipes.length}.`);
if (missingIds.length) errors.push(`Runtime index is missing ${missingIds.length} published ids: ${missingIds.slice(0, 5).join(', ')}${missingIds.length > 5 ? ', ...' : ''}`);
if (extraIds.length) errors.push(`Runtime index has ${extraIds.length} unknown ids: ${extraIds.slice(0, 5).join(', ')}${extraIds.length > 5 ? ', ...' : ''}`);
if (missingCategories.length) errors.push(`Runtime index is missing published categories: ${missingCategories.join(', ')}`);

if (!fs.existsSync(registryPath)) errors.push('Missing data/component-registry.json. Run npm run components:export.');
else {
  const generatedRegistry = JSON.parse(fs.readFileSync(registryPath, 'utf8'));
  const generatedIds = new Set((generatedRegistry.components || []).map(function (component) { return component.id; }));
  const missingRegistryIds = [...publishedIds].filter(function (id) { return !generatedIds.has(id); });
  if (generatedIds.size !== publishedIds.size || missingRegistryIds.length) errors.push(`Component registry has ${generatedIds.size} records but the published recipe source has ${publishedIds.size}.`);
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

const chunkCategories = new Set(fs.readdirSync(chunksDir).filter(function (name) { return /\.json$/.test(name); }).map(function (name) { return name.replace(/\.json$/, ''); }));
const staleChunks = [...chunkCategories].filter(function (category) { return !publishedCategories.has(category); });
if (staleChunks.length) errors.push(`Stale runtime chunks: ${staleChunks.join(', ')}`);

if (sourceCount !== records.length) errors.push(`Runtime source count ${sourceCount} does not match metadata count ${records.length}.`);

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  const bytes = fs.statSync(indexPath).size;
  console.log(`Runtime index: ${records.length} components, ${categories.size} chunks, ${bytes} bytes, no source bodies.`);
}
