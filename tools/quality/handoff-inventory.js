#!/usr/bin/env node
'use strict';
/*
 * Central handoff library inventory (read-only apart from the two output files).
 *
 *   node tools/quality/handoff-inventory.js [--root DIR] [--extra DIR ...] [--out DIR]
 *
 * Walks the CODELY_HANDOFFS library, hashes every file, and records owner
 * (top-level folder), kind, size, sha256, a revision when the name carries one,
 * and a status:
 *   VERIFIED        sha256 matches a VERIFIED_ARCHIVES record or a SHA256SUMS line
 *   MISMATCH        a record exists for the path but the bytes differ
 *   RECORD          the file is itself a checksum record / manifest
 *   UNVERIFIED      no independent checksum available
 * --extra folders (e.g. ~/Downloads) are scanned for Codely archives that are not
 * yet in the library, so nothing is silently missed. Writes INVENTORY.json and
 * INVENTORY.md into --out (default: the root). Home paths are written as ~.
 */
const fs = require('fs'), path = require('path'), crypto = require('crypto'), os = require('os');

function args(argv) {
  const a = { root: path.join(os.homedir(), 'OneDrive', 'CODELY_HANDOFFS'), extra: [], out: null, expected: [] };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i], v = argv[i + 1];
    if (k === '--root') { a.root = path.resolve(v); i++; }
    else if (k === '--extra') { a.extra.push(path.resolve(v)); i++; }
    else if (k === '--out') { a.out = path.resolve(v); i++; }
    else if (k === '--expect') { a.expected.push(v); i++; } /* name=description of an item that should exist */
  }
  a.out = a.out || a.root;
  return a;
}
const home = os.homedir();
const tilde = (p) => p.split(home).join('~');
const sha = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.isFile() && !/^desktop\.ini$/i.test(e.name) && !/^INVENTORY\.(json|md)$/.test(e.name)) out.push(p);
  }
  return out;
}
function kindOf(name) {
  if (/\.bundle$/i.test(name)) return 'git-bundle';
  if (/\.patch$/i.test(name)) return 'patch';
  if (/\.zip$/i.test(name)) return 'archive';
  if (/SHA256SUMS|^[0-9a-f]{64}\.txt$/i.test(name)) return 'checksum-record';
  if (/\.(md|txt)$/i.test(name)) return 'document';
  if (/\.(png|pdf|svg|jpe?g)$/i.test(name)) return 'brand-asset';
  return 'other';
}
const revisionOf = (name) => { const m = name.match(/(?:^|[_-])([0-9a-f]{7,40})(?=[._-]|$)/i); return m ? m[1] : null; };

function main() {
  const a = args(process.argv.slice(2));
  const files = walk(a.root);
  /* Independent checksum sources */
  const records = new Map(); /* relpath (posix, lower) -> sha */
  const sums = new Map();    /* absolute path -> sha */
  for (const f of files) {
    const name = path.basename(f), text = () => fs.readFileSync(f, 'utf8').replace(/^﻿/, '');
    if (/^[0-9a-f]{64}\.txt$/i.test(name)) {
      const t = text(), s = (t.match(/SHA-256:\s*([0-9a-f]{64})/i) || [])[1], rel = (t.match(/Relative path:\s*(.+)/i) || [])[1];
      if (s && rel) records.set(rel.trim().replace(/\\/g, '/').toLowerCase(), s.toLowerCase());
    } else if (/SHA256SUMS/i.test(name)) {
      for (const line of text().split(/\r?\n/)) { const m = line.match(/^([0-9a-f]{64})\s+\*?(.+)$/i); if (m) sums.set(path.resolve(path.dirname(f), m[2].trim()), m[1].toLowerCase()); }
    }
  }
  const items = files.map((f) => {
    const rel = path.relative(a.root, f).replace(/\\/g, '/'), name = path.basename(f), h = sha(f);
    const kind = kindOf(name);
    const rec = records.get(rel.toLowerCase()), sum = sums.get(path.resolve(f));
    let status = 'UNVERIFIED', basis = null;
    if (kind === 'checksum-record') status = 'RECORD';
    else if (rec || sum) { const want = rec || sum; status = want === h ? 'VERIFIED' : 'MISMATCH'; basis = rec ? 'VERIFIED_ARCHIVES record' : 'SHA256SUMS'; }
    return { path: rel, owner: rel.split('/')[0], kind, bytes: fs.statSync(f).size, sha256: h, revision: revisionOf(name), status, basis, modified: fs.statSync(f).mtime.toISOString() };
  });
  /* Duplicates inside the library */
  const byHash = new Map();
  for (const it of items) (byHash.get(it.sha256) || byHash.set(it.sha256, []).get(it.sha256)).push(it.path);
  const duplicates = [...byHash.values()].filter((l) => l.length > 1);
  /* Codely archives outside the library */
  const libHashes = new Set(items.map((i) => i.sha256));
  const outside = [];
  for (const dir of a.extra) {
    if (!fs.existsSync(dir)) continue;
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      const cand = e.isFile() ? [p] : e.isDirectory() && /codely/i.test(e.name) ? walk(p).filter((x) => /\.(zip|bundle|patch)$/i.test(x)) : [];
      for (const f of cand) {
        if (!/codely/i.test(f) || !/\.(zip|bundle|patch)$/i.test(f)) continue;
        const h = sha(f);
        outside.push({ path: tilde(f), bytes: fs.statSync(f).size, sha256: h, inLibrary: libHashes.has(h), kind: kindOf(path.basename(f)) });
      }
    }
  }
  const doc = { schema: 'codely-handoff-inventory/1', generatedAt: new Date().toISOString(), root: tilde(a.root), counts: { files: items.length, verified: items.filter((i) => i.status === 'VERIFIED').length, mismatch: items.filter((i) => i.status === 'MISMATCH').length, unverified: items.filter((i) => i.status === 'UNVERIFIED').length }, items, duplicates, outside, expected: a.expected.map((e) => { const [n, ...d] = e.split('='); return { name: n, description: d.join('='), present: items.some((i) => i.path.includes(n)) || outside.some((o) => o.path.includes(n)) }; }) };
  fs.writeFileSync(path.join(a.out, 'INVENTORY.json'), JSON.stringify(doc, null, 1));
  const md = [];
  md.push('# CODELY_HANDOFFS inventory', '', `Generated ${doc.generatedAt} by \`tools/quality/handoff-inventory.js\` (read-only scan). Root: \`${doc.root}\`.`, '');
  md.push(`${doc.counts.files} files: ${doc.counts.verified} verified against an independent checksum, ${doc.counts.mismatch} mismatched, ${doc.counts.unverified} with no independent checksum. A checksum match proves the bytes are intact; it does not imply source acceptance or a privacy review.`, '');
  md.push('| Owner | Path | Kind | Revision | Bytes | SHA-256 | Status |', '|---|---|---|---|---:|---|---|');
  for (const i of items) md.push(`| ${i.owner} | \`${i.path}\` | ${i.kind} | ${i.revision || ''} | ${i.bytes} | \`${i.sha256.slice(0, 16)}…\` | ${i.status}${i.basis ? ' (' + i.basis + ')' : ''} |`);
  if (duplicates.length) { md.push('', '## Identical copies inside the library', ''); for (const d of duplicates) md.push('- ' + d.map((p) => '`' + p + '`').join(' = ')); }
  if (outside.length) { md.push('', '## Codely archives outside the library', '', '| Path | Bytes | SHA-256 | Already in library |', '|---|---:|---|---|'); for (const o of outside) md.push(`| \`${o.path}\` | ${o.bytes} | \`${o.sha256.slice(0, 16)}…\` | ${o.inLibrary ? 'yes (same bytes)' : 'no'} |`); }
  if (doc.expected.length) { md.push('', '## Expected items', '', '| Item | Description | Found |', '|---|---|---|'); for (const e of doc.expected) md.push(`| \`${e.name}\` | ${e.description} | ${e.present ? 'yes' : '**not found**'} |`); }
  fs.writeFileSync(path.join(a.out, 'INVENTORY.md'), md.join('\n') + '\n');
  console.log(`handoff-inventory: ${doc.counts.files} files (${doc.counts.verified} verified, ${doc.counts.mismatch} mismatch), ${duplicates.length} duplicate sets, ${outside.filter((o) => !o.inLibrary).length} archives outside the library, ${doc.expected.filter((e) => !e.present).length} expected items missing`);
  if (doc.counts.mismatch) process.exitCode = 2;
}
main();
