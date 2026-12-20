'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');

function evaluateWorkflow(evidence, expectedSha) {
  assert.match(expectedSha || '', /^[0-9a-f]{40}$/, 'A full candidate SHA is required');
  assert.equal(evidence.sha, expectedSha, 'Workflow evidence is from a different revision');

  const creator = evidence.creator;
  const gate = (id, inputs, passes) => ({
    id,
    status: evidence.fatal || inputs.some(value => value === undefined || value === null)
      ? 'BLOCKED' : passes ? 'PASS' : 'FAIL',
  });
  const links = evidence.canonicalRoutes;
  const requiredIds = ['as-featured-in-strip', 'sound-on-vsl-banner', 'or-text-divider'];
  const previews = requiredIds.map(id => links?.find(row => row.id === id)?.canonical?.preview);
  const standalone = creator?.standalone;
  const wordpress = typeof evidence.wordpress === 'string' ? evidence.wordpress : undefined;

  return {
    revision: evidence.sha,
    gates: [
      gate('canonical-component-detail', previews, previews.every(count => count > 0)),
      gate('create-projects-and-dashboard-discovery', [creator?.projectsListed, creator?.dashboardListed],
        creator?.projectsListed > 0 && creator?.dashboardListed > 0),
      gate('project-objective-excluded-from-exported-page', [creator?.objectiveInHome, standalone?.objectiveRendered],
        creator?.objectiveInHome === false && standalone?.objectiveRendered === false),
      gate('new-create-project-no-spurious-recovery', [creator?.recoveredBanner], creator?.recoveredBanner === false),
      gate('compiled-project-readme-present', [creator?.readme],
        Array.isArray(creator?.readme) && creator.readme.some(file => /(?:^|\/)README(?:\.md|\.txt)?$/i.test(file))),
      gate('standalone-compiled-home', [standalone?.status, standalone?.heading],
        standalone?.status === 200 && Boolean(standalone?.heading?.trim())),
      gate('local-wordpress-help-matches-current-component-interface', [wordpress],
        /wordpress/i.test(wordpress || '') && /\b(copy|download|export)\b/i.test(wordpress || '')
          && !/click\s+["“']use["”']|(?:choose|select).*in the drawer/i.test(wordpress || '')),
    ],
  };
}

module.exports = { evaluateWorkflow };
if (require.main === module) {
  try {
    const [, , file, sha] = process.argv;
    const result = evaluateWorkflow(JSON.parse(fs.readFileSync(file, 'utf8')), sha);
    console.log(JSON.stringify(result, null, 2));
    if (result.gates.some(gate => gate.status !== 'PASS')) process.exitCode = 1;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
