'use strict';

const Convert = require('../core/convert.js');
const Compiler = require('../core/project-compiler.js');
const Example = require('../examples/platform-engine-example.js');

const sample = {
  name: 'Export compatibility sample',
  html: '<button class="export-sample">Ready</button>',
  css: '.export-sample{color:#151719}',
  js: 'document.querySelector(".export-sample").setAttribute("data-ready","true");',
  tailwind: '<button class="text-zinc-900">Ready</button>'
};

let failed = 0;
function check(ok, message) {
  console.log((ok ? 'PASS ' : 'FAIL ') + message);
  if (!ok) failed++;
}

['html', 'react', 'tsx', 'next', 'systeme', 'tailwind'].forEach(function (format) {
  const result = Convert.build(format, sample);
  const validation = Convert.validateRuntime(result);
  check(validation.ok, format + ' runtime declaration' + (validation.ok ? '' : ': ' + validation.findings.join('; ')));
  console.log('  direct-file=' + result.runtime.directFile + ' http=' + result.runtime.http + ' environment=' + result.runtime.environment);
});

const compiled = Compiler.compile(Example.websiteProject(), Example.registry());
check(Compiler.verify(compiled.files).ok, 'compiled project file integrity');
check(compiled.manifest.runtime.directFile === false, 'compiled multi-page project refuses a misleading direct-file claim');
check(compiled.manifest.runtime.http === true, 'compiled multi-page project declares static HTTP support');
check(compiled.manifest.pages.length === 3, 'compiled project preserves all pages');

if (failed) {
  console.error(failed + ' export compatibility check(s) failed.');
  process.exit(1);
}
console.log('Export compatibility validation passed.');
