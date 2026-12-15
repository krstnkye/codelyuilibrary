#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const registry = JSON.parse(fs.readFileSync(path.join(root, 'data', 'product-registry.json'), 'utf8'));
const required = ['ui', 'ai', 'prompts', 'remix', 'playground', 'factory', 'studio'];
const statuses = new Set(['not-started', 'in-progress', 'functional', 'validated', 'blocked']);
const errors = [];

if (registry.schemaVersion !== 1) errors.push('Product registry schemaVersion must be 1.');
if (!Array.isArray(registry.products)) errors.push('Product registry products must be an array.');

const products = Array.isArray(registry.products) ? registry.products : [];
const ids = products.map((product) => product.id);
for (const id of required) {
  if (!ids.includes(id)) errors.push(`Missing mandatory product: ${id}`);
}
if (new Set(ids).size !== ids.length) errors.push('Product IDs must be unique.');
if (products.length !== required.length) errors.push(`Expected exactly ${required.length} core products, found ${products.length}.`);

for (const product of products) {
  if (!statuses.has(product.status)) errors.push(`Invalid status for ${product.id}: ${product.status}`);
  if (!product.name || !product.purpose) errors.push(`Missing name or purpose for ${product.id}.`);
  if (!Array.isArray(product.surfaces) || !Array.isArray(product.dependsOn)) errors.push(`Invalid arrays for ${product.id}.`);
  if (product.route && !product.route.startsWith('#')) errors.push(`Route must be a hash route for ${product.id}.`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  const summary = products.map((product) => `${product.name}: ${product.status}`).join('; ');
  console.log(`Codely ecosystem: ${summary}.`);
}
