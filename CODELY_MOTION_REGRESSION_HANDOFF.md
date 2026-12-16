# Reduced-motion regression handoff

Run `CHROME_PATH=/usr/bin/chromium node qa/agent03/motion-regression.cjs`. The test covers normal and reduced contexts for scroll reveal, cursor motion, magnetic interaction, hover zoom and interactive controls, and requires visible content plus a reduced-motion fallback.

Current result on the preserved master: **0/6 passed, 6/6 failed** because transition durations remain non-zero under reduced motion and no fallback is present in these records. This is an acceptance test, not a production fix. Claude owns the visual implementation changes; rerun this test against the corrected checkpoint and verify exported CSS where the component is advertised for export.
