# URC-02 independent acceptance

## Decisions

| Workstream and exact revision | Decision |
| --- | --- |
| URC-01 main integration `d9b59e2195649b9cc027289cb2eb7336ae009466` | **ACCEPTED WITHIN TESTED SCOPE.** Fetched GitHub main equals the independently tested commit. No additional application changes require a repeat of its complete suite. |
| Design Genome v2 `66651f4d9d23262a751401f6db2bab239556348b` | **NOT ACCEPTED** for complete creative scope. Schema and persistence passed. Studio navigation and Creator rendering obligations remain open. |
| Codely 2050 `96a0415a73ac49bb487109ccc02c129bd29bd1e0` | **NOT ACCEPTED** for complete live-demo/export scope. Maintained browser assertions passed. Independent artifact rendering found a customization regression. |
| Combined creative rehearsal `383b1021d38a4c8b1b70f4e53a1ec69be3e7187a` | **NOT ACCEPTED** for promotion. Independent checks reproduced the full maintained suite and exposed regressions outside it. |
| File-backed recovery `2f4df72854858b0dbd02a9be4e6fc245d6016a8f` | **ACCEPTED WITHIN TESTED SCOPE** for offline synthetic Linux file-store backup and restore. Recovery use on founder or PostgreSQL stores requires its own acceptance. |
| Standalone runtime compatibility | **READY WITH CONDITIONS** for the passing HTTP scope at the exact revisions listed below. Codely 2050 customized site-name export and direct-file Cloud verification remain open. |
| Component certification | **ACCEPTED WITHIN TESTED SCOPE** for the published URC-01 inventory and 57-category batch. Four named components were retested on the rehearsal. Full individual certification remains open. |

Controlled beta remains **NOT READY**. Public production remains **HOLD**. Cloud fixtures used synthetic accounts and isolated directories. The founder’s machine and the intended host require separate evidence. No founder authentication, private project compatibility, private recovery or listening approval was established.

## URC-01 integration and preflight

Published main and candidate resolve to the same full commit. [Post-integration exact-SHA CI](https://github.com/krstnkye/codelyuilibrary/actions/runs/50862555324) passed Ubuntu, Windows and Chromium. The earlier [independent remediation matrix](../urc01/INDEPENDENT_URC01_d9b59e2.md) therefore applies to main, including accepted beta infrastructure and the eight previously failing workflows. That evidence retains its original scope.

Codex 01’s preflight `26f962e99bc66af8259a3f452feb0b7e60b12d75` was verified separately. Four local preflight tests passed. The tool validated the historical base `b5ad3e8aa39175e673e88fc6126be33a44b7a572` against actual published main. It reported 2,186 unique component IDs, 57 categories, all 809 canonical IDs preserved, clean worktree, no excluded audio ancestor and no errors. The preflight adds documentation and preflight tooling beyond the deployed-source baseline. [Preflight JSON](evidence/integration-preflight.json)

[Codex 01’s signed-out evidence](https://github.com/krstnkye/codelyuilibrary/blob/26f962e99bc66af8259a3f452feb0b7e60b12d75/docs/quality/urc01/CODEX01_SIGNED_OUT_EVIDENCE.md) covers synthetic Windows localhost, including a revision-bound listener and expected signed-out/private-route responses. Founder-localhost verification, the intended-host preflight and explicit founder approval remain pending. Direct-file access is still required if advertised in beta. The founder could explicitly approve and communicate an HTTP-only scope before invitations.

## Relationship between feature branches

The two original tips diverge after `d9fcbcf1aef7f010bd344c42959e8e69b5af5844` by one Genome-side commit and three 2050-side commits. The rehearsal descends from URC-01 and replays the relevant patches rather than making the original tips ancestors. Direct file comparison confirmed that the Genome engine, project, Creator, store, Atlas and Unified Studio files match the relevant A files. Demo code, demo templates, 2050 Studio and dedicated browser tests match relevant B files. The shared registry, Knowledge index and package lock remain byte-identical to URC-01. The founder fixture conflict was resolved using the Genome-side fallback.

## Design Genome and Unified Studio

Candidate A passed **33/33** maintained Genome checks. These exercise upgrades, schema and input validation, supported layer bounds, Brand Kit conversions, inheritance, override/reset/sync/resolve/detach, stored shape compatibility, and Creator type/motion output. Independent probes on A and the rehearsal verified a synthetic Brand Kit remained unchanged when an override was set and resolved, persisted layers survived a file-backed project restart, the separate owner listing omitted the project, and configurations normalized across all five supported project types. Creator applied the overridden duration and body type. However, the stored project-level hero gradient failed to appear in a real hero block’s CSS, and toggling fluid type produced identical CSS. [Combined persistence probe](evidence/genome-383b102.json)

Atlas loaded, copied and reloaded a synthetic Brand Kit using the UI, exported parseable v2 JSON retaining motion and typography, and disclosed unsupported properties. The engine’s JSON parser/import path has unit coverage. No general Atlas JSON-import control was established. One primary Studio sidebar entry and keyboard entry at 1440px Light and 390px Dark passed. Source inspection found clickable Atlas kit cards implemented as pointer-only elements. Further keyboard and assistive-technology review is open. Route activation, deep links and remaining focus findings are detailed below.

**Navigation blockers.** The primary Studio sidebar item lost its active state on creative child routes on A and the rehearsal. On hash navigation from Home, Gradient Maker and Background Maker reached the app’s error boundary. The combined detail exposed `ST.takeHandoff is not a function`. The same Creative Maker client-navigation errors reproduced on URC-01 main under this probe. They are baseline defects that the combined branch carries. The supplemental maintained Studio suite reported **58 passes and one failure** for sidebar highlighting. Direct tool reloads and client navigation exercise different states, so both need regression coverage. [Exact combined browser findings](evidence/probe-genome-final-c.json) · [Supplemental Studio suite](evidence/combined-studio.txt)

## Codely 2050

Candidate B passed **7/7** focused demo/data-environment tests and **28/28** maintained 2050 browser assertions. The rehearsal independently reproduced **288/288** full serial tests, **208/208** maintained browser assertions and **28/28** dedicated 2050 browser assertions. The maintained demo gates each scored **100/100** for Echo, Monolith and Chronos. Those percentages represent eight or nine gates per experience. The prompt-only Aether fixture remained a labelled concept and was excluded from live acceptance.

**Standalone and handoff findings.** All three real downloaded HTML files loaded over isolated HTTP and initialized the demo kit. Each contained the selected site name, but the rendered pages showed their default names on both B and the rehearsal. The exporter applies the kit configuration in the head before the name nodes exist. The existing suite checks file bytes, which explains how it passed despite the rendering defect. Playground loaded all three edited demos with the chosen names after I dismissed the export dialog. The user action left that dialog open over the newly opened Playground on both revisions. The combined probe also passed real keyboard-driven play/stop, volume, mute, Monolith and Chronos controls, 390/1440px preview geometry, OS motion preference, reload persistence and frame detachment. The B supplemental probe observed two readiness/state mismatches on the keyboard/motion checks despite B’s maintained suite pass. Keep those cases open until rerun with a state-specific readiness assertion. [Candidate B raw probe](evidence/probe-live-b.json) · [Combined raw probe](evidence/probe-live-c.json)

The tests used Chromium and synthetic accounts. They establish browser-observable playback state and cleanup only within the executed scope. Audible output, screen-reader behavior, other browser engines and long-running memory behavior remain open. The maintained demo runner’s permissive autoplay setting is a stress fixture. The independent browser probe also used default Chromium behavior.

## Temporary-directory coverage

Candidate B skips the positive founder-path test when launched from a guarded temporary checkout. I reproduced **one skip and one pass** from a guarded fixture path, then got both tests passing in its clean non-guarded checkout. The rehearsal retains the fallback selection and the full run reported **zero skips**, including the positive synthetic marker/account test. The guarded-path rejection remained tested. A guarded checkout plus guarded home can still skip the positive case, so CI should retain a non-guarded test job. This exercises the application guard with disposable records. It does not verify the founder’s environment.

## Recovery infrastructure

The exact candidate passed **254/254** maintained tests with zero skips. Its four recovery tests exercised integrity, corruption and unrecorded-file refusal, conservative overwrite refusal and private data destination checks. An independent two-file check verified the SHA-256 manifest against known bytes, verified a portable copy, restored it to a new location, reopened a normal server project store, checked owner-scoped listing and verified existing-target refusal, incomplete-checkpoint refusal, malformed JSON refusal and same-length corruption rejection. Unix file permissions were checked. [Independent recovery evidence](evidence/recovery-independent.json)

Recovery scope is a quiescent, local file-backed source and a fresh isolated destination. Interrupted-copy evidence covers rejection of an incomplete checkpoint. Power-loss and restart recovery were not simulated. Windows ACLs, cross-OS transfer, concurrent writes, encrypted storage operation and PostgreSQL remain unverified. Retain the source requirement for owner-controlled backup storage and a trusted manifest. No founder data was read.

## Export compatibility

| Runtime | Tested status |
| --- | --- |
| Self-contained basic HTML over HTTP | URC-01 main maintained browser pass. |
| HTML/CSS/JS component ZIP over HTTP | URC-01 expansion scope retained, including settings covered by its distinct workflow checks. |
| Tailwind and React/TSX | URC-01 retained. Four Tailwind and nine React fixtures passed. Seven TSX fixtures passed and two numeric-property conversions remain open. |
| Next.js and Systeme | Archive structure at URC-01. Native runtime and installation acceptance remain open. |
| API-dependent projects | URC-01 compiler scope includes the offline form behavior. Live API/host compatibility remains environment-specific. |
| Codely 2050 advanced HTML | Combined standalone page loads and kit execution were sampled. See findings above for customization fidelity. |
| Direct file with default Cloud Chromium security | Echo, Monolith and Chronos synthetic standalone files hit administrator policy. Direct-file compatibility is unverified. Use the supported HTTP workflow when approved. |

The converter and the URC-01 application bytes on published main stayed unchanged. The [prior exact-SHA framework and export records](../urc01/component-certification/EXPANSION.md) remain applicable to main.

## Component rechecks on the rehearsal

At a 390px outer viewport, Definition Tooltip still overflowed its 340px iframe by 17px. Dot Grid Background still had zero visible area in each sampled detail preview. Social Share Row’s active control contrast remained 2.83:1. Inline Date Picker’s sampled 1.89:1 values came from disabled dates, consistent with the previous inactive-control assessment. Complete keyboard and assistive-technology review remains open. The four opened as standalone HTTP downloads within the sampled scope. No new full certification was awarded. [Individual records](evidence/component-recheck.json)

## Performance

A sequential same-browser series ran three warm measurements per route after synthetic sign-in, with external requests blocked and desktop viewport held constant.

| Metric | URC-01 main | Combined rehearsal |
| --- | ---: | ---: |
| Home ready median | 1,111 ms | 1,067 ms |
| Decoded JavaScript | 4,831,190 B | 4,888,465 B |
| Studio route ready median | 121 ms | 117 ms |
| Atlas route ready median | 100 ms | 105 ms |
| Director route ready median | 102 ms | 78 ms |
| Codely 2050 route shell median | 92 ms | 112 ms |

This series recorded a 57,275-byte JS increase, about 1.19%. The small timing sample supports no strong speedup or regression claim. Real 2050 iframe readiness measured 364–409 ms in a separate desktop pass. Median sampled frame interval was about 16.7 ms and all three frames detached on exit. The Echo quiet/play/stop and maintained pagehide gates passed on the combined SHA. A single Chromium heap snapshot per demo is descriptive and does not establish memory leaks or long-session stability. Genome normalization and file-store timings are in the linked JSON. URC-01 has no v2 or live-demo implementation for an equivalent per-feature speed comparison. [URC-01 measurements](evidence/perf-main.json) · [URC-02 measurements](evidence/perf-c.json)

## Reproduce

Use the published revisions as separate clean checkouts with dependencies verified against their identical lockfiles. Use Chromium and a short writable scratch root outside the checkout for synthetic test data. Run the tools from the QA branch. Set `CHROME_PATH=/usr/bin/chromium`, and set `CODELY_BETA=0`, `CODELY_AI_PROVIDER=none` for built-in suites.

- Preparation revision: `node --test tests/integration-preflight.test.js` and `node tools/integration-preflight.js --base b5ad3e8aa39175e673e88fc6126be33a44b7a572 --candidate origin/main --expected d9b59e2195649b9cc027289cb2eb7336ae009466 --canonical b5ad3e8aa39175e673e88fc6126be33a44b7a572 --expected-components 2186 --expected-categories 57 --exclude 61dc65111d76bb1da8dfb76980aaa862c3b10af2`.
- A: `node --test tests/design-genome.test.js`. B: `node --test tests/c2050-demos.test.js tests/data-environment.test.js` and `node tests/e2e-c2050.js`.
- Combined: `npm run verify -- --browser`, `node tests/e2e-c2050.js` and `node tools/c2050-demo-check.js --json /absolute/evidence/demo-check.json`.
- Independent creative evidence: `node qa/urc02/creative-browser.cjs <checkout> <full-sha> <report.json>`. Optional scopes are `--genome-only`, `--live-only` and `--perf-only`. Independently verify storage using `node qa/urc02/genome-persistence.cjs <checkout> <full-sha>`.
- Recovery: `npm run verify` and `node qa/urc02/recovery-acceptance.cjs <checkout> <full-sha>`.
- Component recheck: `node qa/urc01/component-browser-sample.cjs <checkout> <full-sha> <fresh-output-dir> definition-tooltip,dot-grid-pattern-background,social-share-row,inline-date-picker --narrow`.

Verify the [record checksum manifest](evidence/SHA256SUMS) from the evidence directory. Application implementations and protected branches were outside the QA edits.
