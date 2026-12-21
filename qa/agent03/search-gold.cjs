'use strict';

/* Derives objective expectations only from current registry metadata. It never
 * invents component IDs; ambiguous cases remain curator-required. */
const fs = require('node:fs');
const path = require('node:path');
const fixture = require('./search-benchmark.json');
const { buildKnowledge } = require('../../server/knowledge/core.js');
const root = path.resolve(__dirname, '../..');
const k = buildKnowledge(root);
const FRAMEWORKS = { react: 'react', typescript: 'tsx', next: 'next', tailwind: 'tailwind', systeme: 'systeme', html: 'html' };
const SEMANTIC = {
  hero: ['hero', 'header', 'landing'], navigation: ['navigation', 'nav', 'menu'], pricing: ['pricing', 'price', 'plan'],
  accordion: ['accordion', 'faq'], modal: ['modal', 'dialog', 'popup'], testimonials: ['testimonial', 'review', 'quote'],
  carousel: ['carousel', 'slider'], loading: ['loading', 'loader', 'spinner'], form: ['form', 'input', 'field'],
  dashboard: ['dashboard', 'stats', 'analytics'], images: ['image', 'gallery'], video: ['video'], search: ['search'],
  table: ['table'], cards: ['card'], chat: ['chat'], calendar: ['calendar'], footer: ['footer'], text: ['text', 'typography'],
  button: ['button', 'cta'], background: ['background'], cursor: ['cursor'], hover: ['hover'], animation: ['animated', 'animation', 'motion'],
  reduced: ['reduced-motion', 'motion'], accessibility: ['accessible', 'accessibility'], brand: ['brand'], variant: ['variant']
};
function text(c) { return [c.name, c.description, c.category, c.categoryName, ...(c.tags || []), ...(c.frameworks || [])].join(' ').toLowerCase(); }
function terms(item) { return [...new Set((item.constraints || []).flatMap(x => SEMANTIC[x] || [x]).map(x => x.toLowerCase()))]; }
function framework(item) { return Object.keys(FRAMEWORKS).find(x => item.q.toLowerCase().includes(x)) ? FRAMEWORKS[Object.keys(FRAMEWORKS).find(x => item.q.toLowerCase().includes(x))] : null; }
const rows = fixture.queries.map((item, i) => {
  const requiredFramework = framework(item), semantic = terms(item), noMatch = item.kind === 'no-match';
  const candidates = k.components.filter(c => !requiredFramework || c.frameworks.includes(requiredFramework));
  const scored = candidates.map(c => ({ c, score: semantic.reduce((n, t) => n + (text(c).includes(t) ? 1 : 0), 0) })).sort((a, b) => b.score - a.score || a.c.name.localeCompare(b.c.name));
  const objective = noMatch || requiredFramework || item.kind === 'exact-name';
  const acceptable = noMatch ? [] : (objective ? scored.filter(x => x.score > 0).map(x => x.c.id) : []);
  const highly = noMatch ? [] : (objective ? scored.filter(x => x.score >= Math.max(1, Math.min(2, semantic.length))).slice(0, 10).map(x => x.c.id) : []);
  return { id: `q-${String(i + 1).padStart(3, '0')}`, query: item.q, kind: item.kind, requiredFunctionality: item.constraints, requiredFramework, requiredPlatform: item.constraints.includes('systeme') ? 'systeme' : null, acceptableResourceIds: acceptable, highlyRelevantResourceIds: highly, unacceptableRules: noMatch ? ['any returned component is unacceptable until a curator approves a match'] : (requiredFramework ? [`result.frameworks must include ${requiredFramework}`] : []), expectedNoMatch: noMatch, humanJudgmentRequired: !objective, derivation: 'IDs are selected from current component-registry.json metadata; no IDs are authored as expectations.' , heldOut: i % 5 === 0 };
});
const split = { train: rows.filter(x => !x.heldOut), heldOut: rows.filter(x => x.heldOut) };
console.log(JSON.stringify({ version: 1, source: 'current component registry', total: rows.length, split, rows }, null, 2));
