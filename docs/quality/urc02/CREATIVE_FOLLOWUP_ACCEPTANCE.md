# Codely independent acceptance follow-up

**HOLD for major creative integration.** URC-01 technical acceptance still applies to main. Controlled beta and production remain on hold pending the separate operational decision gates.

The subsequent PR #9 application-health candidate has a separate [exact-head acceptance decision](APPLICATION_HEALTH_ACCEPTANCE.md).

## Repository and candidate decisions

GitHub main and the URC-01 integration branch both resolve to `d9b59e2195649b9cc027289cb2eb7336ae009466`. The detached PR #5–#8 and recovery checkouts were clean and shared that exact merge base with main. The tested application revisions came from the published Git objects. The follow-up candidates used locked dependencies, copied into clean checkouts only after comparing lockfiles byte for byte. The Cloud browser was Chromium 156.0.8078.79 on Linux with Node 24.22.3 and disposable loopback storage.

| Candidate | Decision and scope |
| --- | --- |
| URC-01 main `d9b59e2195649b9cc027289cb2eb7336ae009466` | **ACCEPTED** for the prior technical matrix and exact-SHA CI. Founder session, intended-host preflight, multipage export scope and founder approval remain separate gates. |
| Synthetic file recovery `2f4df72854858b0dbd02a9be4e6fc245d6016a8f` | **ACCEPTED** for quiescent file-backed Linux storage and a fresh restore directory. Four maintained tests and ten independent assertions passed again at the same published SHA. |
| Rehearsal `383b1021d38a4c8b1b70f4e53a1ec69be3e7187a` | **REJECTED** for promotion. The preserved independent decision applies to this unchanged revision. |
| Design Genome v2 `66651f4d9d23262a751401f6db2bab239556348b` | **REJECTED** for complete creative scope at this unchanged revision. Earlier schema and storage acceptance stays scoped. |
| 2050 feature branch `96a0415a73ac49bb487109ccc02c129bd29bd1e0` | **REJECTED** for complete demo/export scope at this unchanged revision. Earlier maintained browser results stay scoped. |
| Historical QA `8220c8e52a4a23429fdbaecd64ad069794b44fd1` | Prior evidence checkpoint for URC-01. See the exact candidate report. |
| Historical creative repair `0c75144df15aa3c6aec54202c658b9efab96e2fd` | **NOT TESTED** in this integration pass. This is a Phase 11.1 handoff on the gallery-engine line. |

The [earlier acceptance](ACCEPTANCE.md) preserves the original fallbacks, SHA-specific findings and scope. The [operational decision gates](../urc01/CONTROLLED_BETA_GATES.md) keep Windows synthetic localhost, Cloud and intended-host evidence distinct. GitHub CI on the exact PR #8 SHA passed Ubuntu, Windows and Chromium. Local browser and package checks were exercised independently.

## Recovery and defensive validation

The recovery rerun confirmed a known digest, portable-copy verification, a fresh restore and normal project-store reopen, owner-bound reads, restrictive Unix mode, existing-target refusal, incomplete checkpoint refusal, malformed manifest rejection and same-length corruption rejection. The candidate's store is file-backed. Database outages, founder stores, Windows ACLs and power-loss durability remain outside the verified contract.

On PR #8, the complete auth suite passed 12/12 after rerunning the fixture in its required sequence. The defensive checks confirmed signed-out gating, private project access boundaries, secret-file protection, session expiry and renewal, sign-in and access-request throttles, Agent Pack session and CSRF requirements, and error handling for mocked Gemini and invalid provider responses. Both data-environment guard tests passed. The focused browser retry read the loaded legacy preview's CSP and verified its opaque sandbox, including denied connect and form targets. Coverage is limited to the exercised defensive contracts and runtime configuration.

## Current interoperability decisions

| Candidate | Decision and evidence |
| --- | --- |
| [PR #5](https://github.com/krstnkye/codelyuilibrary/pull/5) `9cde61494c3c466dbb8ec2b52b38677575c878be` | **CONDITIONALLY ACCEPTED** for source parity, the sampled exports and Studio handoffs. The runtime-loader fixture matched all 2,186 eager recipe bodies, CSS and JavaScript across 57 chunks. All 61 Studio browser assertions passed, including mobile handoffs. Both targeted UI ZIPs passed strict TSX after increasing only the compiler timeout, and both React and Tailwind exports compiled and rendered. Next.js and Systeme were checked for archive structure. |
| [PR #6](https://github.com/krstnkye/codelyuilibrary/pull/6) `fdc441543546bd3b094d34d6aa7edf4c8940df5c` | **ACCEPTED** for the targeted creative repairs. Ten Studio destinations kept their active navigation and rendered without an error boundary. Three customized downloadable demos preserved their names and handed off to Playground without the export dialog. Atlas passed with the longer browser readiness window. Genome inheritance, owner-scoped persistence, rendered gradient and fluid versus fixed typography passed. |
| [PR #7](https://github.com/krstnkye/codelyuilibrary/pull/7) `08e79487d76d65ce4f56cdde5600c095fa9f1114` | **ACCEPTED** for the exact-revision creative scope. The readiness retry passed all 16 maintained independent probes, including Atlas, the three standalone downloads and Playground. The Genome persistence and CSS fixture passed. This scope covers the tested Brand Kit and design configuration journeys. |
| [PR #8](https://github.com/krstnkye/codelyuilibrary/pull/8) `a656a11fac30a2918c6aa59947ee8c3cc9aae4ed` | **CONDITIONALLY ACCEPTED** for the independently tested combined creative scope. Exact-revision results include 210/210 maintained browser assertions on repeat, 44/44 focused units, 37 dedicated 2050 browser assertions, 16/16 independent creative checks on readiness retry, 6 keyboard checks, 12 component ZIPs across the pilot and retry, five targeted layout/contrast checks, and one A4 invoice print check. The controlled-beta release decision is separate. |

PR #6 is an ancestor of PR #7, and PR #7 is an ancestor of PR #8. PR #5 is a separate branch. A reconciled candidate containing the relevant work from both lines will require a new exact SHA and new acceptance. Codex 01’s reconciliation report at `cd6af1b98a91a0455a99e43beda9201fac1752e8` was published on top of PR #8. Its current branch head `3026102cf044212b58a3c01e854c230b4c888320` adds the verified documentation-only ownership handoff. Acceptance here is bound to application head `a656a11fac30a2918c6aa59947ee8c3cc9aae4ed`. [Lead reconciliation](https://github.com/krstnkye/codelyuilibrary/blob/3026102cf044212b58a3c01e854c230b4c888320/docs/quality/urc02/LEAD_INTEGRATION_RECONCILIATION.md) · [Ownership](https://github.com/krstnkye/codelyuilibrary/blob/3026102cf044212b58a3c01e854c230b4c888320/docs/quality/urc02/CLAUDE02_RECOVERY_AND_OWNERSHIP.md)

## Findings and ownership

- **Medium, maintained browser reliability.** PR #8's first full run produced 209 passing assertions and one failure in the fixed-delay legacy preview test. The independent probe initially timed out during navigation, then passed all four focused checks with a 30-second readiness window and the same CSP assertions. The loaded iframe used `sandbox="allow-scripts"` and denied connections and form submission. The unmodified maintained browser suite then passed all 210 assertions. The initial failure remains recorded as a timing-sensitive observation. Codex 02 and independent QA should keep the maintained assertion and resolve its timing sensitivity using observed readiness.
- **Medium, search benchmark on this Cloud worker.** The maintained 750 ms threshold for 50 searches failed on PR #5 at 3,339 ms under load and 1,615 ms on retry. The URC-01 control was 1,579 ms. Registry source was byte-identical. This establishes a local budget miss shared with main. It does not establish a PR #5 regression. Codex 02 owns any performance change.
- **Low, stale QA expectation.** The old Genome probe expected a literal `18px/1.55` on the fluid setting. The diagnostic verified `clamp(..., 18px)/1.55` when enabled, `18px/1.55` when disabled, the project gradient and the motion value at each exact tested SHA. The original assertion and diagnostic rationale are retained in the evidence. Claude Code 01 owns subsequent design behavior and independent QA owns the harness.
- **Open environment gates.** Codex 01 owns the two-instance database/rollback gate and intended-host validation. The file-backed application fixtures do not cover PostgreSQL unavailability, real founder storage, or real hosted AI providers. The advertised multipage export scope and founder approval are pending. No public deployment, beta activation or migration is authorized by this review.

## Reproduction

Run in clean detached checkouts of the listed SHAs with the matching locked dependencies and a short writable temporary directory. Use synthetic loopback storage and Chromium. The [original harness commands](ACCEPTANCE.md#reproduce) remain applicable. For the expanded runs use `node tests/e2e.js`, `node tests/e2e-c2050.js`, `node tests/e2e-recipe-accessibility.js`, and `node --test --test-concurrency=1 tests/server.test.js tests/ai-provider.test.js tests/ai-agent.test.js`. Run `node --test tests/auth.test.js` unfiltered because the auth fixture shares state. For PR #5 run `node --test tests/runtime-loader.test.js tests/core.test.js` and `node tests/e2e-studio.js`. The pilot ID list, framework toolchain and commands are in the [component pilot](../urc01/component-certification/README.md) and [expansion report](../urc01/component-certification/EXPANSION.md). The five targeted IDs were `boxed-countdown-to-date,morphing-blob-duo,centered-simple-footer,click-to-open-modal,printable-invoice`. Use the existing quality engine at 320, 390, 1024 and 1440 px with the nine scoped checks shown in PR #8's progress record.

Retries changed only readiness or compiler time budgets in temporary QA scripts. Creative reloads waited for DOM readiness and then asserted the same feature states. The component retry allowed 25 seconds for readiness and the strict compiler retry allowed 60 seconds. The invoice used the emitted recipe markup and CSS under Chromium print media with A4 output, then checked page count and extracted header and total text. The archive pilot recorded 48 in-app profiles and 24 standalone HTTP profiles across the selected 12 components. Direct-file behavior, full per-component certification and platform-native export runtimes remain outside those results.

[Evidence files and SHA-256 manifest](evidence/creative-followup/SHA256SUMS)
