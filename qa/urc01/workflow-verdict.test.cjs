'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { evaluateWorkflow } = require('./workflow-verdict.cjs');
const sha = 'a'.repeat(40);

function passingEvidence() {
  return {
    sha,
    canonicalRoutes: ['as-featured-in-strip', 'sound-on-vsl-banner', 'or-text-divider']
      .map(id => ({ id, canonical: { preview: 1 } })),
    creator: {
      projectsListed: 1, dashboardListed: 1, objectiveInHome: false, recoveredBanner: false, readme: ['site/README.md'],
      standalone: { status: 200, heading: 'Example site', objectiveRendered: false },
    },
    wordpress: 'For this WordPress page, copy the component or download the ZIP.',
  };
}

test('reports pass only when same-revision evidence supports each workflow gate', () => {
  assert.equal(evaluateWorkflow(passingEvidence(), sha).gates.filter(x => x.status === 'PASS').length, 7);
  assert.throws(() => evaluateWorkflow(passingEvidence(), 'b'.repeat(40)), /different revision/);
});

test('reports missing producer observations as blocked', () => {
  const evidence = passingEvidence();
  evidence.canonicalRoutes.pop();
  evidence.creator = { probeError: 'Creator template missing' };
  evidence.wordpress = { probeError: 'Unable to locate response' };
  assert.ok(evaluateWorkflow(evidence, sha).gates.every(x => x.status === 'BLOCKED'));
});

test('explicit product regressions fail without obscuring valid evidence', () => {
  const evidence = passingEvidence();
  evidence.creator.objectiveInHome = true;
  evidence.creator.readme = [];
  evidence.wordpress = 'WordPress: click "Use" and then download.';
  const failures = evaluateWorkflow(evidence, sha).gates.filter(x => x.status === 'FAIL').map(x => x.id);
  assert.deepEqual(failures, [
    'project-objective-excluded-from-exported-page', 'compiled-project-readme-present',
    'local-wordpress-help-matches-current-component-interface',
  ]);
});
