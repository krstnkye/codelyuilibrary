/* Browser self-test for the Automated Quality Engine: runs the engine on
   tests/fixtures/quality/engine-fixtures.js and requires every deliberately
   broken fixture to fail exactly its expected checks, and the control to pass.
     npm run e2e:quality      (uses CHROME_PATH or the installed Chrome) */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const { execFileSync } = require('child_process');
const root = path.join(__dirname, '..');
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-quality-selftest-'));
let failed = 0;
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) failed++; };
try {
  execFileSync(process.execPath, [path.join(root, 'tools/quality/engine.js'), '--fixtures', path.join(root, 'tests/fixtures/quality/engine-fixtures.js'), '--workers', '2', '--out', out], { stdio: 'inherit' });
  const report = JSON.parse(fs.readFileSync(path.join(out, 'report.json'), 'utf8'));
  ok(report.certification === 'automated-only', 'report is marked automated-only');
  ok(report.components.length === 11, 'all 11 fixtures were tested');
  for (const c of report.components) {
    const failedChecks = Object.entries(c.checks).filter(([, v]) => v.status === 'fail').map(([k]) => k).sort();
    const expected = c.expect.fail.slice().sort();
    ok(JSON.stringify(failedChecks) === JSON.stringify(expected), `${c.componentId}: fails exactly [${expected.join(', ')}]` + (JSON.stringify(failedChecks) === JSON.stringify(expected) ? '' : ` (got [${failedChecks.join(', ')}])`));
    ok(!Object.values(c.checks).some((v) => v.status === 'untested'), `${c.componentId}: no check left untested`);
    if (failedChecks.length) ok(c.reproduce.includes('--fixtures') && c.reproduce.includes(c.componentId), `${c.componentId}: failure carries a reproduce command`);
  }
  const csv = fs.readFileSync(path.join(out, 'results.csv'), 'utf8').trim().split('\n');
  ok(csv.length === 1 + 11 * 16, 'CSV has one row per component and check');
  ok(fs.existsSync(path.join(out, 'evidence', 'qf-overflow-panel')), 'overflow failure has screenshot evidence');
} finally {
  fs.rmSync(out, { recursive: true, force: true });
}
console.log(failed ? `\n${failed} failing` : '\nall quality engine self-tests passed');
process.exit(failed ? 1 : 0);
