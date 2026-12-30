'use strict';
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const root = process.cwd();
const Creator = require(root + '/core/creator');
const Compiler = require(root + '/core/project-compiler');
const [expected, legacyRoot] = process.argv.slice(2);
assert.equal(execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(), expected);
const OldCreator = require(legacyRoot+'/core/creator');
const legacyNote = 'SYNTHETIC_OUTDATED_PLANNING_NOTE';
const old = OldCreator.createFromKit('signal-saas',{name:'Private legacy fixture', businessName:'Synthetic North', objective:legacyNote});
const compile = project => Compiler.compile(Creator.compilerProject(project), Creator.registry()).files;
const prompts = [
  ['legacy objective still recorded', old],
  ['legacy objective replaced in metadata', {...old, settings: {...old.settings, creator: {...old.settings.creator, objective:'Revised plan unrelated to the original public copy'}}}],
  ['short objective matches ordinary Home navigation', Creator.createFromKit('signal-saas',{name:'Public test fixture', businessName:'Synthetic North', objective:'Home'})]
];
for (const [label, project] of prompts) {
  const files = compile(project);
  const markerIn = files.filter(f=>/\.(html|css|js)$/.test(f.path)&&f.content.includes(legacyNote)).map(f=>f.path);
  const risks = Creator.publicCopyRisks(project,files);
  console.log(JSON.stringify({label, legacyMarkerIn:markerIn, scannerFlags:risks}));
}
const safeProject = Creator.createFromKit('signal-saas',{name:'Synthetic text example',objective:'Internal objective marker'});
for (const [path, content] of [
  ['index.html', 'Internal objective marker'],
  ['assets/style.css', '/* password: DEMO_NOT_REAL_9802 */'],
  ['assets/script.js', '// Bearer SYNTHETIC_DEMO_ONLY_1234'],
  ['assets/app.mjs', '// password: DEMO_NOT_REAL_9802'],
  ['project.json', 'Internal objective marker'],
  ['index.html', 'This draft is for an internal rehearsal only']
]) console.log(JSON.stringify({path, flagged:Creator.publicCopyRisks(safeProject,[{path, content}]).length===1}));
