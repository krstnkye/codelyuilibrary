/* Codely Knowledge Core retrieval: weighted BM25 keyword search with metadata filters.
   Fields and weights: name 4, tags 2.5, category 2.5, description 1.5, class/element names in the
   source 0.4. Small synonym map for common UI words. No network, no extra cost; scales to many
   thousands of records (inverted index, built once per knowledge rebuild). */
'use strict';
const Intent = require('../../core/search-intelligence.js');

const STOP = new Set('a an and are as at be but by can do for from get give have how i in is it me my need of on or please show some that the this to use want what which with you your yung ang mga para gusto ako ko mo naman lang po ba na sa ng codely component components'.split(' '));
const SYN = {
  btn: ['button'], buttons: ['button'], cta: ['button', 'call'], nav: ['navigation', 'navbar', 'menu'], navbar: ['navigation', 'nav'], menu: ['navigation', 'dropdown'],
  modal: ['dialog', 'popup'], popup: ['modal', 'dialog'], dialog: ['modal'], hero: ['header', 'landing'], footer: ['footer'],
  pricing: ['price', 'plan', 'pricing'], price: ['pricing'], plans: ['pricing'], testimonial: ['review', 'quote'], testimonials: ['testimonial'],
  review: ['testimonial'], faq: ['accordion', 'question'], accordion: ['faq', 'collapse'], tabs: ['tab'], carousel: ['slider'], slider: ['carousel'],
  loader: ['loading', 'spinner'], spinner: ['loading', 'loader'], loading: ['loader', 'spinner'], form: ['input', 'field'], login: ['sign', 'auth', 'form'],
  signup: ['sign', 'register', 'form'], newsletter: ['subscribe', 'email'], countdown: ['timer'], timer: ['countdown'], toast: ['notification', 'alert'],
  notification: ['toast', 'alert'], card: ['cards'], cards: ['card'], gallery: ['image', 'grid'], animated: ['animation'], animation: ['animated', 'motion'],
  glow: ['neon'], neon: ['glow'], futuristic: ['neon', 'glow', 'cyber', 'gradient'], minimal: ['clean', 'simple'], dark: ['dark'],
  portfolio: ['showcase', 'gallery', 'project'], ecommerce: ['product', 'cart', 'shop'], shop: ['product', 'cart'], cart: ['product', 'shop'],
  /* Filipino / Taglish words users type */
  pindutan: ['button'], presyo: ['pricing', 'price'], tanong: ['faq', 'question'], larawan: ['image', 'gallery'], kulay: ['color'],
  gumagalaw: ['animation', 'animated'], galaw: ['animation'], listahan: ['list'], talaan: ['table'], pahina: ['page', 'landing'], tindahan: ['shop', 'product']
};

/* Typo tolerance: a query word that is not in the index matches index words one edit away
   (two for long words) that start with the same letter. Cheap, local, no embeddings. */
function editDistance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = [], prev2 = null; for (let j = 0; j <= b.length; j++) prev[j] = j;
  for (let i = 1; i <= a.length; i++) {
    const cur = [i]; let best = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (prev2 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cur[j] = Math.min(cur[j], prev2[j - 2] + 1);
      if (cur[j] < best) best = cur[j];
    }
    if (best > max) return max + 1;
    prev2 = prev; prev = cur;
  }
  return prev[b.length];
}
function nearWords(index, term) {
  if (term.length < 4 || /\d/.test(term)) return [];
  if (!index.byFirst) { index.byFirst = {}; index.postings.forEach(function (p, w) { (index.byFirst[w[0]] = index.byFirst[w[0]] || []).push(w); }); }
  const max = term.length >= 7 ? 2 : 1;
  return (index.byFirst[term[0]] || []).filter(function (w) { return w.length >= 3 && editDistance(term, w, max) <= max; }).slice(0, 4);
}

function tokenize(s) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').split(' ').filter(function (w) { return w.length > 1; });
}
function stem(w) { return w.length > 4 && /s$/.test(w) && !/ss$/.test(w) ? w.slice(0, -1) : w; }
function queryTerms(q) {
  const base = tokenize(q).filter(function (w) { return !STOP.has(w); });
  const out = new Map();
  base.forEach(function (w) { out.set(stem(w), 1); (SYN[w] || []).forEach(function (s) { if (!out.has(stem(s))) out.set(stem(s), 0.5); }); });
  return out;
}

function buildIndex(docs, fields) {
  const postings = new Map(); let totalLen = 0;
  const lens = docs.map(function (doc, i) {
    let len = 0;
    fields.forEach(function (f) {
      tokenize(f.get(doc)).forEach(function (w) {
        w = stem(w); len++;
        let p = postings.get(w); if (!p) { p = new Map(); postings.set(w, p); }
        p.set(i, (p.get(i) || 0) + f.w);
      });
    });
    totalLen += len; return len;
  });
  return { docs: docs, postings: postings, lens: lens, avg: totalLen / Math.max(1, docs.length) };
}

function search(index, q, opts) {
  opts = opts || {};
  const terms = queryTerms(q), N = index.docs.length, k1 = 1.2, b = 0.6;
  const scores = new Map();
  /* add close spellings for words the index does not know */
  Array.from(terms.keys()).forEach(function (term) {
    if (index.postings.has(term)) return;
    nearWords(index, term).forEach(function (w) { if (!terms.has(w)) terms.set(w, terms.get(term) * 0.7); });
  });
  terms.forEach(function (boost, term) {
    const p = index.postings.get(term); if (!p) return;
    const idf = Math.log(1 + (N - p.size + 0.5) / (p.size + 0.5));
    p.forEach(function (tf, i) {
      const s = idf * (tf * (k1 + 1)) / (tf + k1 * (1 - b + b * index.lens[i] / index.avg));
      scores.set(i, (scores.get(i) || 0) + s * boost);
    });
  });
  let hits;
  if (!terms.size) hits = index.docs.map(function (d, i) { return { i: i, s: 0 }; });
  else hits = Array.from(scores, function (e) { return { i: e[0], s: e[1] }; });
  hits = hits.filter(function (h) { return !opts.filter || opts.filter(index.docs[h.i]); });
  hits.sort(function (a, b2) { return b2.s - a.s || a.i - b2.i; });
  return hits.map(function (h) { return { doc: index.docs[h.i], score: Math.round(h.s * 100) / 100 }; });
}

function indexComponents(components, sources) {
  return buildIndex(components, [
    { w: 4, get: function (c) { return c.name; } },
    { w: 2.5, get: function (c) { return c.tags.join(' ') + ' ' + c.categoryName + ' ' + c.category + ' ' + c.groupName; } },
    { w: 1.5, get: function (c) { return c.description; } },
    { w: 0.4, get: function (c) { const s = sources[c.id] || {}; return ((s.html || '').match(/class="[^"]*"|<[a-z][a-z0-9-]*/g) || []).join(' ').replace(/class=|"/g, ' ').replace(/[-_]/g, ' '); } }
  ]);
}
function indexDocs(docs) {
  return buildIndex(docs, [
    { w: 4, get: function (d) { return d.title; } },
    { w: 2, get: function (d) { return d.summary; } },
    { w: 1, get: function (d) { return d.body; } }
  ]);
}
function indexResources(resources) {
  return buildIndex(resources, [
    { w: 4, get: function (r) { return r.name; } },
    { w: 2.5, get: function (r) { return r.type + ' ' + r.tags.join(' '); } },
    { w: 2, get: function (r) { return r.summary; } },
    { w: 1.5, get: function (r) { return r.capabilities.join(' ') + ' ' + r.platforms.join(' '); } },
    { w: 0.5, get: function (r) { return r.limitations.join(' '); } }
  ]);
}

/* Component search with filters: {category, group, framework, tag, difficulty, animated, section, limit}. */
function searchComponents(k, q, f) {
  f = f || {};
  const analyzed = Intent.analyze(q);
  /* The inverted index narrows ordinary queries before the richer shared reranker.
     This keeps server retrieval comfortably below the 5 ms budget at 2,000+ records.
     Empty-term constraint queries still inspect the full approved registry. */
  const candidates = analyzed.terms.length ? search(k.componentIndex, q).slice(0, 160).map(function (hit) { return hit.doc; }) : k.components;
  const ranked = Intent.rank(candidates, analyzed, {
    category: f.category ? String(f.category).toLowerCase() : '', group: f.group,
    framework: f.framework, tag: f.tag ? String(f.tag).toLowerCase() : '',
    difficulty: f.difficulty, animated: f.animated, section: f.section,
    limit: Math.min(f.limit || 6, 20)
  });
  return ranked.map(function (item) { return { doc: item.record, score: item.score, matchedTerms: item.matchedTerms, intent: item.intent }; });
}
function searchDocs(k, q, f) {
  f = f || {};
  return search(k.docIndex, q, { filter: f.kind ? function (d) { return d.kind === f.kind; } : null }).filter(function (h) { return h.score > 0; }).slice(0, Math.min(f.limit || 4, 10));
}
function searchResources(k, q, f) {
  f = f || {};
  return search(k.resourceIndex, q, { filter: function (resource) {
    if (f.type && resource.type !== f.type) return false;
    if (f.status && resource.status !== f.status) return false;
    if (f.platform && resource.platforms.indexOf(f.platform) === -1) return false;
    return true;
  } }).filter(function (hit) { return hit.score > 0 || !q; }).slice(0, Math.min(f.limit || 8, 20));
}

module.exports = { editDistance: editDistance, tokenize: tokenize, queryTerms: queryTerms, indexComponents: indexComponents, indexDocs: indexDocs, indexResources: indexResources, searchComponents: searchComponents, searchDocs: searchDocs, searchResources: searchResources };
