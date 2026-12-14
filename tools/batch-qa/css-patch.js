// Append CSS to recipe source literals in place, so previews, copy and export all carry the fix.
// Usage: node tools/batch-qa/css-patch.js patches.json
//   patches.json: [{ "file": "recipes-5.js", "index": 3, "name": "Glass Login Panel", "append": "@media(...){...}" }]
//   index = __sourceIndex from tools/lib/registry (1-based R() call order within the file).
// Refuses (and reports) records whose css value is not a single string literal.
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '../..');

function scanCalls(src) {
  // Returns [{start, end}] of each top-level R({...}) object literal, skipping strings and comments.
  const calls = [];
  let i = 0;
  const n = src.length;
  function skipString(q, k) { k++; while (k < n) { const c = src[k]; if (c === '\\') { k += 2; continue; } if (c === q) return k + 1; k++; } return k; }
  while (i < n) {
    const c = src[i];
    if (c === '/' && src[i + 1] === '/') { i = src.indexOf('\n', i); if (i < 0) break; continue; }
    if (c === '/' && src[i + 1] === '*') { i = src.indexOf('*/', i) + 2; continue; }
    if (c === "'" || c === '"' || c === '`') { i = skipString(c, i); continue; }
    if (c === 'R' && src[i + 1] === '(' && src[i + 2] === '{' && !/[\w$.]/.test(src[i - 1] || '')) {
      const start = i + 2; let depth = 0; let k = start;
      while (k < n) {
        const d = src[k];
        if (d === "'" || d === '"' || d === '`') { k = skipString(d, k); continue; }
        if (d === '{') depth++;
        else if (d === '}') { depth--; if (depth === 0) break; }
        k++;
      }
      calls.push({ start, end: k });
      i = k + 1; continue;
    }
    i++;
  }
  return { calls, skipString };
}

function cssLiteralEnd(src, call, skipString) {
  // Find key css: at depth 1 of the object and return index of its closing quote.
  let k = call.start + 1; let depth = 1;
  while (k < call.end) {
    const d = src[k];
    if (d === "'" || d === '"' || d === '`') { k = skipString(d, k); continue; }
    if (d === '{' || d === '[' || d === '(') depth++;
    else if (d === '}' || d === ']' || d === ')') depth--;
    else if (depth === 1 && src.startsWith('css:', k) && /[{,\s]/.test(src[k - 1])) {
      let j = k + 4; while (/\s/.test(src[j])) j++;
      const q = src[j];
      if (q !== "'" && q !== '"' && q !== '`') return { err: 'css is not a literal' };
      const close = skipString(q, j) - 1;
      let t = close + 1; while (/\s/.test(src[t])) t++;
      if (src[t] !== ',' && src[t] !== '}') return { err: 'css is concatenated' };
      return { close, q };
    }
    k++;
  }
  return { err: 'no css key' };
}

function escapeFor(q, s) {
  s = s.replace(/\\/g, '\\\\');
  if (q === '`') return s.replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
  return s.replace(new RegExp(q, 'g'), '\\' + q).replace(/\n/g, '\\n');
}

const patches = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const byFile = {};
patches.forEach((p) => { (byFile[p.file] = byFile[p.file] || []).push(p); });
const failed = [];
let applied = 0;
for (const file of Object.keys(byFile)) {
  const fp = path.join(root, file);
  let src = fs.readFileSync(fp, 'utf8');
  const { calls, skipString } = scanCalls(src);
  // Apply from the end so earlier offsets stay valid.
  const list = byFile[file].slice().sort((a, b) => b.index - a.index);
  for (const p of list) {
    const call = calls[p.index - 1];
    if (!call) { failed.push({ ...p, err: 'index out of range' }); continue; }
    if (p.name && !src.slice(call.start, call.end).includes(p.name.replace(/'/g, "\\'")) && !src.slice(call.start, call.end).includes(p.name)) { failed.push({ ...p, err: 'name mismatch' }); continue; }
    const r = cssLiteralEnd(src, call, skipString);
    if (r.err) { failed.push({ ...p, err: r.err }); continue; }
    src = src.slice(0, r.close) + escapeFor(r.q, p.append) + src.slice(r.close);
    applied++;
  }
  fs.writeFileSync(fp, src);
}
console.log('applied', applied, 'failed', failed.length);
if (failed.length) console.log(JSON.stringify(failed, null, 1));
