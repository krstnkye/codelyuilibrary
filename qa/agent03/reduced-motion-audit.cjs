'use strict';

/* Inventory only: never rewrites registry metadata. */
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const registry = JSON.parse(fs.readFileSync(path.join(root, 'data/component-registry.json'), 'utf8'));
const affected = registry.components.filter(c => c.animation && c.animation.present && c.animation.reducedMotionReviewed === false);
const records = affected.map(c => {
  const css = String(c.source && c.source.css || ''), js = String(c.source && c.source.javascript || '');
  const hasTransition = /transition\s*:/.test(css);
  const hasJsMotion = /requestAnimationFrame|setInterval|setTimeout|IntersectionObserver/.test(js);
  const hasFallback = /prefers-reduced-motion|data-motion\s*=\s*["']?reduce|motion-reduce/.test(css + js);
  let classification = hasFallback ? 'stale metadata only' : (hasTransition || hasJsMotion ? 'missing reduced-motion review' : 'requires manual review');
  return { id: c.id, name: c.name, category: c.category, source: c.provenance && c.provenance.sourceFile, classification, hasTransition, hasJsMotion, hasFallback, recommendation: hasFallback ? 'Reconcile metadata after human review.' : 'Add a component-level reduced-motion fallback or document why motion is essential; then test normal and reduced contexts.' };
});
const summary = records.reduce((out, r) => { out[r.classification] = (out[r.classification] || 0) + 1; return out; }, {});
console.log(JSON.stringify({ total: records.length, summary, records }, null, 2));
