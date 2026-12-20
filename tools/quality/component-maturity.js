#!/usr/bin/env node
/* Codely component maturity scorer (read-only).
   Usage: node tools/quality/component-maturity.js [checkoutDir] [--json out.json] [--md out.md]
   Scores every entry of data/component-registry.json against the Component Quality
   Maturity Framework (docs/professional-workflows/COMPONENT_QUALITY_MATURITY_FRAMEWORK.md).
   Automated checks can only award M0-M2. M3 and M4 require recorded human review flags
   in the registry (quality.*Reviewed) and are never inferred from static analysis. */
'use strict';
var fs = require('fs'), path = require('path'), crypto = require('crypto');

function args(argv) {
  var out = { dir: process.cwd(), json: null, md: null };
  for (var i = 2; i < argv.length; i++) {
    if (argv[i] === '--json') out.json = argv[++i];
    else if (argv[i] === '--md') out.md = argv[++i];
    else out.dir = path.resolve(argv[i]);
  }
  return out;
}

function text(v) { return String(v == null ? '' : v); }
function norm(css) { return text(css).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\.[a-z0-9_-]+/gi, '.x').replace(/\s+/g, '').toLowerCase(); }

/* Each check returns null when passing, or a finding code. */
function staticFindings(c) {
  var s = c.source || {}, html = text(s.html), css = text(s.css), js = text(s.javascript), all = html + css + js, f = [];
  if (!html.trim() && !js.trim()) f.push('no-markup');
  var animated = /@keyframes|animation\s*:/i.test(css) || /requestAnimationFrame|\.animate\(/.test(js);
  if (animated && !/prefers-reduced-motion/i.test(all)) f.push('motion-without-reduced-motion');
  var imgs = html.match(/<img\b[^>]*>/gi) || [];
  if (imgs.some(function (t) { return !/\balt\s*=/.test(t); })) f.push('img-without-alt');
  var inputs = html.match(/<(input|select|textarea)\b[^>]*>/gi) || [];
  var labelled = /<label\b/i.test(html);
  if (inputs.some(function (t) { return !/type\s*=\s*["']?(hidden|submit|button)/i.test(t) && !/aria-label|aria-labelledby|\bid\s*=/.test(t) && !labelled; })) f.push('field-without-label');
  var buttons = html.match(/<button\b[^>]*>([\s\S]*?)<\/button>/gi) || [];
  if (buttons.some(function (b) { return !/aria-label/i.test(b) && !b.replace(/<[^>]+>/g, '').trim(); })) f.push('button-without-name');
  if (/\son[a-z]+\s*=\s*["']/i.test(html)) f.push('inline-event-handler');
  if (/https?:\/\/(?!www\.w3\.org)/i.test(all)) f.push('external-url');
  if (/:focus/i.test(css) === false && /<(button|a|input|select|textarea)\b/i.test(html) && /outline\s*:\s*(none|0)/i.test(css)) f.push('focus-removed');
  var fixed = css.match(/(?:^|[;{\s])(?:width|min-width)\s*:\s*(\d{3,})px/gi) || [];
  if (fixed.some(function (m) { return parseInt(m.replace(/\D+/g, ''), 10) > 420; }) && !/@media|clamp\(|min\(|max\(/i.test(css)) f.push('fixed-width-no-responsive');
  if (js && /document\.(querySelector|getElementById|getElementsBy)/.test(js) && !/\bthis\b|currentScript|closest\(|root\b|scope/.test(js)) f.push('unscoped-js');
  return f;
}

function metadataFindings(c) {
  var f = [];
  if (text(c.description).length < 40) f.push('thin-description');
  if ((c.tags || []).length < 4) f.push('few-tags');
  if (!c.selector) f.push('no-selector');
  if ((c.designStyles || []).join() === 'unclassified' || !(c.designStyles || []).length) f.push('style-unclassified');
  if (!c.customization || c.customization.schemaStatus !== 'defined') f.push('no-customization-schema');
  if (!(c.relatedComponents || []).length) f.push('no-related');
  return f;
}

var BLOCKING = ['no-markup', 'motion-without-reduced-motion', 'img-without-alt', 'field-without-label', 'button-without-name', 'focus-removed'];

function level(c, stat, meta) {
  if (stat.indexOf('no-markup') >= 0 || !c.id || !c.category) return 0;
  var blocking = stat.filter(function (x) { return BLOCKING.indexOf(x) >= 0; });
  var metaOk = meta.indexOf('thin-description') < 0 && meta.indexOf('few-tags') < 0 && meta.indexOf('no-selector') < 0;
  if (blocking.length || !metaOk) return 1;
  var q = c.quality || {};
  var reviewed = q.responsiveReviewed && q.accessibilityReviewed && q.visualReviewed && q.duplicateReviewed;
  if (!reviewed || meta.indexOf('no-customization-schema') >= 0) return 2;
  if (!(q.independentlyAccepted && q.exportVerified)) return 3;
  return 4;
}

function score(c, stat, meta) {
  var s = 100;
  stat.forEach(function (x) { s -= BLOCKING.indexOf(x) >= 0 ? 18 : 6; });
  meta.forEach(function (x) { s -= x === 'no-related' || x === 'no-customization-schema' ? 2 : 5; });
  var src = c.source || {};
  if (text(src.javascript).trim()) s += 4;
  if (/var\(--/.test(text(src.css))) s += 4;
  if (/@media|clamp\(/.test(text(src.css))) s += 3;
  return Math.max(0, Math.min(100, s));
}

function run(dir) {
  var reg = JSON.parse(fs.readFileSync(path.join(dir, 'data/component-registry.json'), 'utf8'));
  var list = reg.components || reg, byHash = {}, byName = {}, rows = [];
  list.forEach(function (c) {
    var h = crypto.createHash('sha1').update(norm(c.source && c.source.html) + '|' + norm(c.source && c.source.css)).digest('hex');
    (byHash[h] = byHash[h] || []).push(c.id);
    var base = text(c.name).toLowerCase().replace(/\b(ii|iii|iv|v2|v3|2|3|alt|variant)\b/g, '').replace(/[^a-z]+/g, ' ').trim();
    (byName[base] = byName[base] || []).push(c.id);
    c.__hash = h; c.__base = base;
  });
  list.forEach(function (c) {
    var stat = staticFindings(c), meta = metadataFindings(c);
    if (byHash[c.__hash].length > 1) stat.push('duplicate-source');
    if (byName[c.__base].length > 1) meta.push('near-duplicate-name');
    rows.push({ id: c.id, name: c.name, category: c.category, level: level(c, stat, meta), score: score(c, stat, meta), interactive: !!text(c.source && c.source.javascript).trim(), findings: stat.concat(meta) });
  });
  var cats = {}, findings = {}, levels = [0, 0, 0, 0, 0];
  rows.forEach(function (r) {
    levels[r.level]++;
    var k = cats[r.category] = cats[r.category] || { category: r.category, count: 0, m2: 0, scoreSum: 0, blocking: 0, interactive: 0 };
    k.count++; k.scoreSum += r.score; if (r.level >= 2) k.m2++; if (r.interactive) k.interactive++;
    if (r.findings.some(function (x) { return BLOCKING.indexOf(x) >= 0; })) k.blocking++;
    r.findings.forEach(function (x) { findings[x] = (findings[x] || 0) + 1; });
  });
  var categories = Object.keys(cats).map(function (k) { var c = cats[k]; c.avgScore = Math.round(c.scoreSum / c.count); c.m2Rate = Math.round(100 * c.m2 / c.count); delete c.scoreSum; return c; })
    .sort(function (a, b) { return a.avgScore - b.avgScore || a.count - b.count; });
  var flagship = {};
  rows.filter(function (r) { return r.level >= 2; }).sort(function (a, b) { return b.score - a.score || (b.interactive - a.interactive); })
    .forEach(function (r) { if (!flagship[r.category]) flagship[r.category] = { id: r.id, name: r.name, score: r.score }; });
  var dupGroups = Object.keys(byHash).map(function (h) { return byHash[h]; }).filter(function (g) { return g.length > 1; });
  return {
    tool: 'tools/quality/component-maturity.js', framework: 'COMPONENT_QUALITY_MATURITY_FRAMEWORK v1',
    totals: { components: rows.length, categories: categories.length, levels: { M0: levels[0], M1: levels[1], M2: levels[2], M3: levels[3], M4: levels[4] } },
    findings: findings, duplicateSourceGroups: dupGroups, categories: categories, flagshipCandidates: flagship,
    underdeveloped: categories.slice(0, 10).map(function (c) { return c.category; }),
    note: 'Automated static analysis. M3/M4 need recorded human review flags; no accessibility, usability or performance result is implied.',
    components: rows
  };
}

function md(r, label) {
  var o = ['# Component maturity report' + (label ? ' — ' + label : ''), '', r.note, '',
    '| Level | Components |', '| --- | --- |'];
  Object.keys(r.totals.levels).forEach(function (k) { o.push('| ' + k + ' | ' + r.totals.levels[k] + ' |'); });
  o.push('', 'Total: ' + r.totals.components + ' components in ' + r.totals.categories + ' categories. Duplicate-source groups: ' + r.duplicateSourceGroups.length + '.', '', '## Findings', '', '| Finding | Components |', '| --- | --- |');
  Object.keys(r.findings).sort(function (a, b) { return r.findings[b] - r.findings[a]; }).forEach(function (k) { o.push('| ' + k + ' | ' + r.findings[k] + ' |'); });
  o.push('', '## Ten weakest categories (lowest average score)', '', '| Category | Count | Avg score | M2 rate | With blocking finding |', '| --- | --- | --- | --- | --- |');
  r.categories.slice(0, 10).forEach(function (c) { o.push('| ' + c.category + ' | ' + c.count + ' | ' + c.avgScore + ' | ' + c.m2Rate + '% | ' + c.blocking + ' |'); });
  o.push('', '## Flagship candidates (highest automated score per category, needs human review)', '', '| Category | Component | Score |', '| --- | --- | --- |');
  Object.keys(r.flagshipCandidates).sort().forEach(function (k) { var f = r.flagshipCandidates[k]; o.push('| ' + k + ' | `' + f.id + '` ' + f.name + ' | ' + f.score + ' |'); });
  return o.join('\n') + '\n';
}

if (require.main === module) {
  var a = args(process.argv), r = run(a.dir);
  if (a.json) fs.writeFileSync(a.json, JSON.stringify(r, null, 1) + '\n');
  if (a.md) fs.writeFileSync(a.md, md(r, path.basename(a.dir)));
  var t = r.totals; console.log('Components ' + t.components + ' / categories ' + t.categories + ' / levels ' + JSON.stringify(t.levels) + ' / duplicate groups ' + r.duplicateSourceGroups.length);
}
module.exports = { run: run, markdown: md, staticFindings: staticFindings, metadataFindings: metadataFindings, level: level };
