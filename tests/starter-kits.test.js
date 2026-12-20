'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const Blueprint = require('../core/project-blueprint.js');
const KITS = path.join(__dirname, '..', 'starter-kits');

function walk(dir) { return fs.readdirSync(dir, { withFileTypes: true }).flatMap(function (d) { const p = path.join(dir, d.name); return d.isDirectory() ? walk(p) : [p]; }); }

fs.readdirSync(KITS, { withFileTypes: true }).filter(function (d) { return d.isDirectory(); }).forEach(function (d) {
  const dir = path.join(KITS, d.name), files = walk(dir), rel = function (f) { return path.relative(dir, f).split(path.sep).join('/'); };
  test(d.name + ': manifest, README and agent instructions exist', function () {
    const kit = JSON.parse(fs.readFileSync(path.join(dir, 'kit.json'), 'utf8'));
    assert.equal(kit.format, 'codely-starter-kit'); assert.equal(kit.id, d.name);
    ['README.md', 'AGENTS.md'].forEach(function (f) { assert.ok(fs.existsSync(path.join(dir, f)), f); });
    kit.pages.forEach(function (p) { assert.ok(fs.existsSync(path.join(dir, p.file)), p.file); });
    kit.scenarios.forEach(function (s) { assert.ok(Blueprint.SCENARIOS[s], 'scenario ' + s); });
    assert.deepEqual(kit.dependencies, []); assert.deepEqual(kit.externalRequests, []);
  });
  test(d.name + ': no secrets, no external URLs in code', function () {
    files.forEach(function (f) {
      const t = fs.readFileSync(f, 'utf8');
      assert.deepEqual(Blueprint.scanSecrets(t), [], rel(f));
      if (/\.(html|css|js)$/.test(f)) assert.ok(!/(src|href)\s*=\s*["']https?:|url\(\s*["']?https?:|fetch\(\s*["']https?:/i.test(t), rel(f) + ' loads an external resource');
    });
  });
  test(d.name + ': pages are well-formed and local references resolve', function () {
    files.filter(function (f) { return /\.html$/.test(f); }).forEach(function (f) {
      const t = fs.readFileSync(f, 'utf8'), name = rel(f);
      assert.match(t, /^<!DOCTYPE html>/i, name); assert.match(t, /<html lang="[a-z-]+"/, name); assert.match(t, /name="viewport"/, name);
      assert.equal((t.match(/<h1\b/g) || []).length, 1, name + ' h1'); assert.match(t, /<main\b/, name);
      assert.ok(!/\son[a-z]+=/i.test(t), name + ' inline handler');
      (t.match(/(?:src|href)="([^"#:?]+)"/g) || []).forEach(function (m) { const ref = m.replace(/^(src|href)="/, '').replace(/"$/, ''); assert.ok(fs.existsSync(path.join(path.dirname(f), ref)), name + ' -> ' + ref); });
      (t.match(/<(input|select|textarea)\b[^>]*>/g) || []).forEach(function (tag) { if (/type="(hidden|submit|button)"/.test(tag)) return; const id = (tag.match(/id="([^"]+)"/) || [])[1]; assert.ok(/aria-label=/.test(tag) || (id && t.indexOf('for="' + id + '"') >= 0) || /<label class="switch">[^]*?$/.test(t.slice(0, t.indexOf(tag))), name + ' unlabelled ' + tag); });
    });
  });
  test(d.name + ': CSS honours reduced motion and uses tokens', function () {
    const css = files.filter(function (f) { return /\.css$/.test(f); }).map(function (f) { return fs.readFileSync(f, 'utf8'); }).join('\n');
    if (/@keyframes|transition/.test(css)) assert.match(css, /prefers-reduced-motion:\s*reduce/);
    assert.match(css, /--color-accent/);
  });
});
