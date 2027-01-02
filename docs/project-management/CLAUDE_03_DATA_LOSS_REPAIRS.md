# Claude 03 creative data-loss repairs

Branch: `claude/claude03-creative-data-loss-repairs`
Status: submitted for independent QA. Not merged, not deployed. The author does not approve this work.

## Baseline

All three repairs are based on `codex/frontend-motion-privacy` at `9c5a25bbd8643b21f017707802c4087f1ddf99f0` (24 commits ahead of `main`, 0 behind). That branch was read only: it was not merged into, rebased, reset or pushed to.

`main` (`d9b59e2`) is not a usable baseline. There, opening Motion Studio or Motion Director and leaving again sets `ST.takeHandoff` to `null`, so reopening a saved design fails. The unmerged branch replaces that code, and it also contains the newer Atlas (motion, type scale, Brand Kit loading, Design Genome).

**Dependency:** these repairs can reach `main` only together with, or after, `codex/frontend-motion-privacy`.

No branch on GitHub contains an earlier fix. Every version of these files on every branch has the same faulty calls. `c4020bb`, which reportedly contained Studio save fixes, is still on no GitHub ref. If Claude 01 recovers it, compare it with this branch before merging either.

## Repair 1: Motion Studio

Commit `efeb672a8a47c72239d6c054c0481e3c44224515`

**Root cause.** Save and Rename in `platform/studio-motion.js` passed a callback as the third argument of `CX.prompt`. That argument is the input's initial value, and the function returns a promise. The dialog therefore showed program source and the callback never ran.

**Also found in the shared storage code** (`platform/studio-tools.js`), and fixed because it could lose a saved motion:

- When the browser store was full, the design stayed in memory and looked saved until the next reload.
- Each tab wrote its own old copy of all designs, so a save in one tab erased a save made in another.
- All tools shared one draft timer, so switching tools quickly dropped a draft. A reload within 600 ms dropped it too.
- Importing a config reported success even when storing it failed.

**Fix.** A shared `ST.saveDialog` uses the promise. Keeping the name updates the open design, and a new name saves a copy. Success is shown only after the write. A failed write is rolled back and the work stays in the editor.

**Files.** `platform/studio-motion.js`, `platform/studio-tools.js`, `tests/e2e-studio-saving.js` (new), `tests/studio-saving.test.js` (new), `package.json` (new `e2e:studio-saving` script).

| Check | Result |
| --- | --- |
| `npm run verify` (lint, generated data, unit, HTTP) | Pass, 309 of 309 unit tests |
| `tests/e2e-studio-saving.js motion` | Pass, 24 of 24 |
| `tests/e2e-studio.js` | Pass, 65 of 65 |
| New unit tests on the unrepaired baseline | 4 of 5 fail, as they should |
| New browser test on the unrepaired baseline | Fails: nothing is stored and there is no design to reopen |

## Repair 2: Motion Director

Commit `f7e9559366d55413c9045a33fb821c6934d37ca6`

**Root cause.** The same mistake as Motion Studio, in `platform/studio-director.js`: Save and Rename passed a callback where `CX.prompt` expects the initial text.

**Fix.** Both use the promise, and Save uses the shared `ST.saveDialog` from repair 1. Choosing another profile starts a new design, so it cannot replace the one that was open.

**Files.** `platform/studio-director.js`, `tests/e2e-studio-saving.js`.

| Check | Result |
| --- | --- |
| `npm run verify` | Pass, 309 of 309 unit tests |
| `tests/e2e-studio-saving.js director` | Pass, 25 of 25, including every setting after reload |
| `tests/e2e-studio-saving.js motion` | Pass, 24 of 24 |
| `tests/e2e-studio.js` | Pass, 65 of 65 |
| New browser test on the unrepaired baseline | Fails: nothing is stored and there is no design to reopen |
