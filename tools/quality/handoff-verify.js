#!/usr/bin/env node
'use strict';
/*
 * Codely handoff verifier (Phase 11.1).
 *
 * Read-only audit of CODELY_HANDOFFS folders:
 *   - SHA256SUMS*.txt manifests and VERIFIED_ARCHIVES/<sha>.txt records
 *   - git bundles: heads, prerequisites, and an isolated clone rehearsal
 *   - ordered patch series: each patch is replayed with `git am` in a
 *     throwaway clone and the resulting tree is compared with the commit
 *     named in the patch's "From <sha>" header
 *   - zip archives: entry listing (via the Windows/bsdtar `tar`)
 *   - requested commits (e.g. a QA candidate) searched across every bundle
 *
 * Nothing under the handoff roots is modified. Rehearsals run in a temp dir
 * that is removed afterwards (pass --keep to keep it).
 *
 * Usage:
 *   node tools/quality/handoff-verify.js [--root DIR ...] [--want SHA ...]
 *        [--out report.json] [--md report.md] [--keep]
 */

const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');

function parseArgs(argv) {
  const a = { roots: [], want: [], expect: [], out: null, md: null, keep: false, host: null };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k === '--root') a.roots.push(argv[++i]);
    else if (k === '--want') a.want.push(argv[++i]);
    else if (k === '--out') a.out = argv[++i];
    else if (k === '--md') a.md = argv[++i];
    else if (k === '--keep') a.keep = true;
    else if (k === '--host') a.host = argv[++i];
    else if (k === '--expect') { const [n, h] = argv[++i].split('='); a.expect.push({ name: n, sha256: (h || '').toLowerCase() }); }
  }
  if (!a.roots.length) {
    const home = os.homedir();
    a.roots = [
      path.join(home, 'OneDrive', 'CODELY_HANDOFFS'),
      path.join(home, 'OneDrive', 'Documents', 'CODELY_HANDOFFS'),
      path.join(home, 'OneDrive', 'Documents', 'Director', 'CODELY_HANDOFFS'),
    ].filter((p) => fs.existsSync(p));
  }
  if (!a.host) a.host = path.resolve(__dirname, '..', '..');
  return a;
}

function sha256(file) {
  const h = crypto.createHash('sha256');
  const fd = fs.openSync(file, 'r');
  const buf = Buffer.alloc(1 << 20);
  let n;
  try {
    while ((n = fs.readSync(fd, buf, 0, buf.length, null)) > 0) h.update(buf.subarray(0, n));
  } finally {
    fs.closeSync(fd);
  }
  return h.digest('hex');
}

function git(args, cwd, opts = {}) {
  const r = spawnSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 64 << 20, ...opts });
  return { ok: r.status === 0, status: r.status, out: (r.stdout || '').trim(), err: (r.stderr || '').trim() };
}

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.toLowerCase() !== 'desktop.ini') out.push(p);
  }
  return out;
}

function verifyManifest(file) {
  const base = path.dirname(file);
  const lines = fs.readFileSync(file, 'utf8').replace(/^﻿/, '').split(/\r?\n/).filter(Boolean);
  const entries = [];
  for (const line of lines) {
    const m = line.match(/^([0-9a-f]{64})\s+\*?(.+)$/i);
    if (!m) continue;
    const rel = m[2].trim();
    const target = path.join(base, rel.replace(/\\/g, '/'));
    const exists = fs.existsSync(target);
    const actual = exists ? sha256(target) : null;
    entries.push({ file: rel, expected: m[1].toLowerCase(), actual, status: !exists ? 'missing' : actual === m[1].toLowerCase() ? 'match' : 'MISMATCH' });
  }
  return { manifest: file, entries };
}

function verifyVerifiedArchive(file, root) {
  const text = fs.readFileSync(file, 'utf8').replace(/^﻿/, '');
  const sha = (text.match(/SHA-256:\s*([0-9a-f]{64})/i) || [])[1];
  const rel = (text.match(/Relative path:\s*(.+)/i) || [])[1];
  if (!sha || !rel) return { record: file, status: 'unparsed' };
  const target = path.join(root, rel.trim().replace(/\\/g, '/'));
  if (!fs.existsSync(target)) return { record: file, file: rel.trim(), expected: sha, status: 'missing' };
  const actual = sha256(target);
  return { record: file, file: rel.trim(), expected: sha, actual, status: actual === sha.toLowerCase() ? 'match' : 'MISMATCH' };
}

function bundleInfo(file, tmp, want, host) {
  const info = { bundle: file, sha256: sha256(file), size: fs.statSync(file).size };
  const head = fs.readFileSync(file).subarray(0, 64 * 1024).toString('latin1');
  info.format = (head.match(/^# v(\d) git bundle/) || [])[1] || 'unknown';
  const header = head.slice(0, head.indexOf('\n\n') >= 0 ? head.indexOf('\n\n') : 0);
  info.prerequisites = header.split('\n').filter((l) => /^-[0-9a-f]{40}/.test(l)).map((l) => l.slice(1, 41));
  const heads = git(['bundle', 'list-heads', file], tmp);
  info.heads = heads.ok ? heads.out.split('\n').filter(Boolean).map((l) => { const [sha, ref] = l.split(' '); return { sha, ref }; }) : [];
  const dir = path.join(tmp, 'b-' + info.sha256.slice(0, 12));
  {
    // Thin bundles need their prerequisites: borrow them read-only from the
    // host repository through alternates (git clone --shared), then fetch.
    const thin = info.prerequisites.length > 0;
    const c = thin
      ? git(['clone', '--quiet', '--no-checkout', '--shared', host, dir], tmp)
      : git(['clone', '--quiet', '--no-checkout', file, dir], tmp);
    if (c.ok) { git(['config', 'core.autocrlf', 'false'], dir); git(['config', 'core.safecrlf', 'false'], dir); }
    if (thin && c.ok) {
      const missing = info.prerequisites.filter((p) => !git(['cat-file', '-e', p + '^{commit}'], dir).ok);
      info.prerequisiteCheck = missing.length ? { status: 'missing', missing } : { status: 'present-in-host', host };
    }
    if (!c.ok) {
      info.rehearsal = { status: 'fail', error: c.err.slice(0, 400) };
    } else {
      git(['fetch', '--quiet', file, '+refs/*:refs/bundle/*'], dir);
      const fsck = git(['fsck', '--no-dangling', '--connectivity-only'], dir);
      const count = git(['rev-list', '--all', '--count'], dir);
      const verify = git(['bundle', 'verify', file], dir);
      const headsOk = info.heads.every((h) => git(['cat-file', '-e', h.sha + '^{commit}'], dir).ok);
      const pass = fsck.ok && verify.ok && headsOk;
      info.rehearsal = { status: pass ? 'pass' : 'fail', dir, thin, commits: Number(count.out) || 0, fsck: fsck.ok ? 'ok' : fsck.err.slice(0, 400), bundleVerify: verify.ok ? 'ok' : verify.err.slice(0, 400) };
      info.wanted = {};
      for (const w of want) {
        const inHeads = info.heads.some((h) => git(['merge-base', '--is-ancestor', w, h.sha], dir).ok);
        info.wanted[w] = inHeads ? 'present' : 'absent';
      }
      info.headTrees = info.heads.map((h) => ({ ref: h.ref, sha: h.sha, tree: git(['rev-parse', h.sha + '^{tree}'], dir).out }));
    }
  }
  return info;
}

function patchSeries(dir, bundles) {
  const files = fs.readdirSync(dir).filter((f) => /^\d{4}-.*\.patch$/.test(f)).sort();
  const series = { dir, patches: [] };
  for (const f of files) {
    const p = path.join(dir, f);
    const head = fs.readFileSync(p, 'utf8').slice(0, 4000);
    const from = (head.match(/^From ([0-9a-f]{40}) /m) || [])[1] || null;
    const subject = (head.match(/^Subject: (?:\[PATCH[^\]]*\] )?(.+)$/m) || [])[1] || '';
    series.patches.push({ file: f, sha256: sha256(p), from, subject });
  }
  // Replay: find a rehearsed bundle that contains the first patch's commit.
  const first = series.patches[0];
  const host = first && bundles.find((b) => b.rehearsal && b.rehearsal.status === 'pass' && git(['cat-file', '-t', first.from], b.rehearsal.dir).ok);
  if (!first) { series.replay = { status: 'skipped', reason: 'no patches' }; return series; }
  if (!host) { series.replay = { status: 'skipped', reason: 'no rehearsed bundle contains ' + first.from }; return series; }
  const repo = host.rehearsal.dir;
  const wt = repo + '-replay-' + path.basename(dir) + '-' + series.patches.length;
  const parent = git(['rev-parse', first.from + '^'], repo).out;
  const add = git(['worktree', 'add', '--quiet', '--detach', wt, parent], repo);
  if (!add.ok) { series.replay = { status: 'fail', error: add.err.slice(0, 400) }; return series; }
  const env = { ...process.env, GIT_COMMITTER_NAME: 'handoff-verify', GIT_COMMITTER_EMAIL: 'handoff-verify@localhost' };
  series.replay = { status: 'pass', base: parent, bundle: host.bundle, results: [] };
  for (const pt of series.patches) {
    const am = git(['-c', 'core.autocrlf=false', 'am', '--quiet', '--keep-cr', path.join(dir, pt.file)], wt, { env });
    if (!am.ok) {
      git(['am', '--abort'], wt);
      series.replay.results.push({ file: pt.file, status: 'fail', error: am.err.slice(0, 300) });
      series.replay.status = 'fail';
      break;
    }
    const got = git(['rev-parse', 'HEAD^{tree}'], wt).out;
    const exp = pt.from ? git(['rev-parse', pt.from + '^{tree}'], repo).out : '';
    const same = !!exp && got === exp;
    series.replay.results.push({ file: pt.file, status: same ? 'tree-match' : 'tree-differs', tree: got, expectedTree: exp });
    if (!same) series.replay.status = 'fail';
  }
  return series;
}

function tarExe() {
  return process.platform === 'win32' && fs.existsSync('C:/Windows/System32/tar.exe') ? 'C:/Windows/System32/tar.exe' : 'tar';
}

function zipListing(file) {
  const r = spawnSync(tarExe(), ['-tf', file], { encoding: 'utf8', maxBuffer: 64 << 20 });
  if (r.status !== 0) return { zip: file, status: 'unreadable', error: (r.stderr || '').slice(0, 300) };
  const entries = r.stdout.split(/\r?\n/).filter(Boolean);
  const top = {};
  for (const e of entries) { const t = e.split('/')[0]; top[t] = (top[t] || 0) + 1; }
  return { zip: file, sha256: sha256(file), status: 'readable', entries: entries.length, top, bundles: entries.filter((e) => /\.bundle$/.test(e)), patches: entries.filter((e) => /\.patch$/.test(e)).length };
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-handoff-'));
  const report = { generatedAt: new Date().toISOString(), roots: args.roots, want: args.want, manifests: [], verifiedArchives: [], bundles: [], patchSeries: [], zips: [], files: [], findings: [] };
  const all = [];
  for (const root of args.roots) for (const f of walk(root)) { all.push({ root, f }); report.files.push({ file: f, size: fs.statSync(f).size }); }

  // Zips first: list them, then extract each distinct archive into the temp
  // dir so its manifests, bundles and patches are verified like loose files.
  const seenZip = new Set();
  for (const { f } of all.slice()) {
    if (!/\.zip$/i.test(f)) continue;
    const z = zipListing(f);
    report.zips.push(z);
    if (z.status !== 'readable' || seenZip.has(z.sha256)) continue;
    seenZip.add(z.sha256);
    const dest = path.join(tmp, 'z-' + z.sha256.slice(0, 12));
    fs.mkdirSync(dest, { recursive: true });
    const x = spawnSync(tarExe(), ['-xf', f, '-C', dest], { encoding: 'utf8' });
    z.extracted = x.status === 0;
    if (z.extracted) for (const g of walk(dest)) all.push({ root: dest, f: g, zip: f });
  }
  const label = (p) => { const hit = all.find((x) => x.zip && (x.f === p || x.f.startsWith(p + path.sep))); return hit ? hit.zip + '!' + path.relative(hit.root, p) : p; };

  for (const e of args.expect) {
    const hits = all.filter(({ f }) => path.basename(f) === e.name).map(({ f }) => ({ file: label(f), size: fs.statSync(f).size, sha256: sha256(f) }));
    const ok = hits.some((h) => h.sha256 === e.sha256);
    report.expected = report.expected || [];
    report.expected.push({ name: e.name, sha256: e.sha256, found: hits, status: !hits.length ? 'not-found' : ok ? 'match' : 'MISMATCH' });
    if (!ok) report.findings.push(`expected file ${e.name} (${e.sha256.slice(0, 12)}) ${hits.length ? 'MISMATCH' : 'not found'}`);
  }

  for (const { root, f } of all) {
    const name = path.basename(f);
    if (/^SHA256SUMS.*\.txt$/i.test(name)) report.manifests.push(verifyManifest(f));
    else if (/VERIFIED_ARCHIVES[\\/][0-9a-f]{64}\.txt$/i.test(f)) report.verifiedArchives.push(verifyVerifiedArchive(f, root));
  }
  for (const { f } of all) if (/\.bundle$/i.test(f)) report.bundles.push(bundleInfo(f, tmp, args.want, args.host));
  const patchDirs = [...new Set(all.filter(({ f }) => /\.patch$/i.test(f)).map(({ f }) => path.dirname(f)))];
  for (const d of patchDirs) report.patchSeries.push(patchSeries(d, report.bundles));

  // Duplicates across roots (same bytes in more than one place).
  const byHash = {};
  for (const b of report.bundles) (byHash[b.sha256] = byHash[b.sha256] || []).push(b.bundle);
  for (const z of report.zips) if (z.sha256) (byHash[z.sha256] = byHash[z.sha256] || []).push(z.zip);
  report.duplicates = Object.entries(byHash).filter(([, v]) => v.length > 1).map(([sha, files]) => ({ sha256: sha, files }));

  for (const m of report.manifests) for (const e of m.entries) if (e.status !== 'match') report.findings.push(`${e.status}: ${e.file} in ${m.manifest}`);
  for (const v of report.verifiedArchives) if (v.status !== 'match') report.findings.push(`${v.status}: ${v.file || v.record}`);
  for (const b of report.bundles) if (!b.rehearsal || b.rehearsal.status === 'fail') report.findings.push(`bundle rehearsal failed: ${b.bundle}`);
  for (const s of report.patchSeries) if (s.replay.status === 'fail') report.findings.push(`patch replay failed: ${s.dir}`);
  for (const w of args.want) {
    const found = report.bundles.some((b) => b.wanted && b.wanted[w] === 'present');
    report[`want_${w.slice(0, 7)}`] = found ? 'present' : 'absent';
    if (!found) report.findings.push(`requested commit ${w} is not in any local handoff bundle`);
  }

  // Strip temp paths before writing.
  for (const m of report.manifests) m.manifest = label(m.manifest);
  for (const b of report.bundles) b.bundle = label(b.bundle);
  for (const sr of report.patchSeries) { sr.dir = label(sr.dir); if (sr.replay.bundle) sr.replay.bundle = label(sr.replay.bundle); }
  for (const b of report.bundles) if (b.rehearsal) delete b.rehearsal.dir;
  if (!args.keep) fs.rmSync(tmp, { recursive: true, force: true });

  /* Report paths relative to the home folder so reports can be shared. */
  const home = os.homedir();
  const scrub = (t) => t.split(home).join('~').split(home.replace(/\\/g, '\\\\')).join('~');
  const json = scrub(JSON.stringify(report, null, 2));
  if (args.out) fs.writeFileSync(args.out, json);
  if (args.md) fs.writeFileSync(args.md, scrub(toMarkdown(report)));
  if (!args.out) process.stdout.write(json + '\n');
  else console.log(`handoff-verify: ${report.manifests.length} manifests, ${report.bundles.length} bundles, ${report.patchSeries.length} patch series, ${report.zips.length} zips, ${report.findings.length} findings`);
  process.exitCode = report.findings.some((f) => /MISMATCH|failed/.test(f)) ? 1 : 0;
}

function toMarkdown(r) {
  const L = [];
  L.push('# Handoff verification report', '', `Generated ${r.generatedAt} by \`tools/quality/handoff-verify.js\`.`, '');
  L.push('## Checksum manifests', '');
  for (const m of r.manifests) { L.push(`**${m.manifest}**`, ''); L.push('| File | Status |', '|---|---|'); for (const e of m.entries) L.push(`| ${e.file} | ${e.status} |`); L.push(''); }
  L.push('## Verified-archive records', '', '| File | Status |', '|---|---|');
  for (const v of r.verifiedArchives) L.push(`| ${v.file || v.record} | ${v.status} |`);
  L.push('', '## Bundles', '', '| Bundle | Heads | Prereqs | Rehearsal | Commits |', '|---|---|---|---|---|');
  for (const b of r.bundles) L.push(`| ${b.bundle} | ${b.heads.map((h) => h.ref + '=' + h.sha.slice(0, 7)).join('<br>')} | ${b.prerequisites.length} | ${b.rehearsal ? b.rehearsal.status : '-'} | ${b.rehearsal && b.rehearsal.commits || '-'} |`);
  L.push('', '## Patch series replay', '');
  for (const s of r.patchSeries) {
    L.push(`**${s.dir}**: ${s.replay.status}${s.replay.reason ? ' (' + s.replay.reason + ')' : ''}`, '');
    L.push('| Patch | From | Result |', '|---|---|---|');
    for (const p of s.patches) { const res = (s.replay.results || []).find((x) => x.file === p.file); L.push(`| ${p.file} | ${p.from ? p.from.slice(0, 10) : '-'} | ${res ? res.status : 'not replayed'} |`); }
    L.push('');
  }
  L.push('## Zip archives', '');
  for (const z of r.zips) L.push(`- ${z.zip}: ${z.status}, ${z.entries || 0} entries, ${z.patches || 0} patches, bundles: ${(z.bundles || []).join(', ') || 'none'}`);
  L.push('', '## Duplicates', '');
  for (const d of r.duplicates) L.push(`- ${d.sha256.slice(0, 16)}: ${d.files.join(' = ')}`);
  L.push('', '## Findings', '');
  if (!r.findings.length) L.push('None.');
  for (const f of r.findings) L.push(`- ${f}`);
  return L.join('\n') + '\n';
}

main();
