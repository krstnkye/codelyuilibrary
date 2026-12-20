#!/usr/bin/env node
/* Idea -> blueprint -> (Creator site, when a kit covers the scenario) -> agent continuation package.
   Usage: node tools/professional-workflows/build-package.js <brief.json> <outDir> [--registry <checkout>] [--zip <file.zip>]
   Uses only the real Codely modules: core/project-blueprint.js, core/creator.js, server/agent-pack.js (which compiles with core/project-compiler.js), core/zip.js.
   Blueprint = planning before build; Agent Pack = continuation docs for the compiled project. They are combined, not duplicated.
   The brief's internal objectives are never passed to the site; Creator receives brief.publicSummary only. */
'use strict';
var fs = require('fs'), path = require('path');
var ROOT = path.resolve(__dirname, '../..');
var Blueprint = require(path.join(ROOT, 'core/project-blueprint.js'));
var Creator = require(path.join(ROOT, 'core/creator.js'));
var AgentPack = require(path.join(ROOT, 'server/agent-pack.js'));
var Zip = require(path.join(ROOT, 'core/zip.js'));
var Maturity = require(path.join(ROOT, 'tools/quality/component-maturity.js'));

function opt(name) { var i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : null; }

function build(brief, registryDir) {
  var dir = registryDir || ROOT, reg = JSON.parse(fs.readFileSync(path.join(dir, 'data/component-registry.json'), 'utf8'));
  var mat = {}; Maturity.run(dir).components.forEach(function (c) { mat[c.id] = { level: c.level, score: c.score }; });
  var bp = Blueprint.create(brief, { components: reg.components || reg, maturity: mat });
  var site = [];
  if (bp.codelyCoverage.creatorKit) {
    var project = Creator.createFromKit(bp.codelyCoverage.creatorKit, Blueprint.creatorAnswers(bp, brief.publicSummary));
    /* Reuse the existing Agent Pack (server/agent-pack.js): compiled source + its continuation docs + manifest. */
    site = AgentPack.build(Creator.compilerProject(project), Creator.registry(), { when: new Date(2026, 0, 1) }).files;
  }
  return { blueprint: bp, files: Blueprint.agentPackage(bp, site) };
}

if (require.main === module) {
  var briefPath = process.argv[2], out = process.argv[3];
  if (!briefPath || !out) { console.error('Usage: build-package.js <brief.json> <outDir> [--registry dir] [--zip file]'); process.exit(2); }
  var brief = JSON.parse(fs.readFileSync(briefPath, 'utf8'));
  var r = build(brief, opt('--registry') && path.resolve(opt('--registry')));
  r.files.forEach(function (f) { var p = path.join(out, f.path); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, f.content); });
  if (opt('--zip')) fs.writeFileSync(opt('--zip'), Buffer.from(Zip.create(r.files, new Date(2026, 0, 1))));
  console.log(r.blueprint.project.name + ': ' + r.files.length + ' files, ' + r.blueprint.codelyCoverage.summary);
}
module.exports = { build: build };
