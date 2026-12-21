/* Lightweight lint: every JS file parses, recipe names are unique, recipe JS is wrapped,
   and no client-side file contains anything that looks like an API key. Run: npm run lint */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const { ROOT, loadRecipes } = require('./helpers.js');
const Registry = require('../core/registry.js');
let problems = 0;
function bad(msg) { problems++; console.error('✗ ' + msg); }
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(function (d) {
    if (d.name.startsWith('.') || d.name === 'node_modules') return [];
    const p = path.join(dir, d.name);
    return d.isDirectory() ? walk(p) : [p];
  });
}
const files = walk(ROOT).filter(function (f) { return /\.(js|html|css|json|md)$/.test(f); });
files.filter(function (f) { return f.endsWith('.js'); }).forEach(function (f) {
  try { new vm.Script(fs.readFileSync(f, 'utf8'), { filename: f }); } catch (e) { bad(path.relative(ROOT, f) + ': ' + e.message); }
});
files.filter(function (f) { return !/[\\/](server|tests)[\\/]/.test(f); }).forEach(function (f) {
  const t = fs.readFileSync(f, 'utf8');
  if (/sk-ant-[A-Za-z0-9_-]{10,}|ANTHROPIC_API_KEY\s*[:=]\s*['"][^'"]+['"]/.test(t)) bad(path.relative(ROOT, f) + ' looks like it contains an API key');
});
const { list } = loadRecipes(), seen = {};
list.forEach(function (r) {
  const id = Registry.rid(r);
  if (seen[id]) bad('duplicate recipe name: ' + r.n); seen[id] = 1;
  if (r.js && r.js.trim()) try { new vm.Script(r.js); } catch (e) { bad('recipe "' + r.n + '" JS does not run at top level: ' + e.message); }
});
console.log(problems ? problems + ' problem(s)' : '✓ ' + files.length + ' files and ' + list.length + ' recipes look good');
process.exit(problems ? 1 : 0);
