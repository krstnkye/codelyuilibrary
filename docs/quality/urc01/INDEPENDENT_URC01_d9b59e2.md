# URC-01 independent acceptance at d9b59e2

Candidate `d9b59e2195649b9cc027289cb2eb7336ae009466` on `codex/urc-01-integration`. Codex 02 validated application parent `55b821e246340e97e2b2281317a7a50521d85c01`. Git confirms the three intervening changed files are documentation. Codex 03 evaluated the exact published tip in a clean detached Cloud worktree, with generated accounts, loopback listeners, isolated storage and external browser requests blocked in the targeted probes.

**Controlled beta NOT READY. Production HOLD.** All eight previously reproduced workflow and UI failures passed their independent checks. Founder-localhost synchronization and approval remain outstanding. See the [preserved matrix](README.md), [beta baseline](BETA_INFRASTRUCTURE_ACCEPTANCE.md) and [candidate handoff](https://github.com/krstnkye/codelyuilibrary/blob/d9b59e2195649b9cc027289cb2eb7336ae009466/docs/quality/urc01/CODELY_URC01_INTEGRATION_STATUS.md).

| Gate | Independent result |
| --- | --- |
| Focused browser | **4/4 PASS.** Real admin pagination at 320/360/390px, document width equals viewport, search and pager overflow are zero. Loaded preview has opaque sandbox and expected restrictive CSP. Pricing goes to Account, with no sampled Free badge or pricing links. Selected accent retained in the clipboard, HTML/CSS ZIP and Tailwind ZIP. |
| Workflow | **7/7 PASS.** Canonical detail URLs, newly saved Create project visibility, objective isolation, recovery state, README presence, standalone HTTP render and contextual WordPress guidance. README presence is an automated scope check. |
| Beta | **7/7 PASS.** Invite, registration, password replacement, role boundaries and session revocation, synthetic storage, extension and expiry, feedback and shutdown behavior. The previous paid-renewal copy was absent in the exercised expiry case. |
| Units/lint/registry | **PASS.** 250/250 units, 522 linted files, zero registry and Knowledge errors. 937 review warnings remain visible. |
| Supplemental suites | **PASS** for homepage (22 assertions), auth (33), Studio (59). Additional local harness details appear below. |
| GitHub Actions | **PASS** on Ubuntu, Windows and Chromium. [Exact-SHA workflow dispatch](https://github.com/krstnkye/codelyuilibrary/actions/runs/50751667487) |
| Inventory | **PASS** for identity and loading. The generated and Chromium app registries contain 2,186 unique IDs across 57 generated categories. Comparing the checked-in registry with main `b5ad3e8aa39175e673e88fc6126be33a44b7a572` confirmed all 809 canonical IDs are retained. Full per-component functional acceptance remains open. [Canonical comparison](evidence/d9b59e2/canonical-809.json) |
| Claude 02 UX | **4/4 PASS** at the scoped product-behavior level across 21 viewport/theme profiles. The 48×48 mobile launcher is icon-only at 320/360/390px. Enter opened it and focus returned after closing in all nine mobile profiles. Its current accessible name is “Ask Codely,” shortened from the original “Ask Codely AI.” Visible text contrast was at least 14.49:1 when composited over white. AI Studio icons measured 22px and Dashboard icons 20px. [Browser measurements](evidence/d9b59e2/claude02-ux.json) |
| Founder synchronization | **BLOCKED.** No redacted Codex 01 founder evidence was available. Clean Cloud main and fetched GitHub main matched `b5ad3e8aa39175e673e88fc6126be33a44b7a572`. Cloud loopback data does not verify founder localhost. |
| Hosted activation and approval | **BLOCKED.** The isolated beta fixture is not hosted acceptance. The published audio variant is separate and remains pending owner listening approval and integration if required. |

See the [controlled-beta decision gates](CONTROLLED_BETA_GATES.md) for the remaining environment and standalone export evidence, plus the component quality follow-up.

## Small serial performance comparison

Same Cloud machine, Chromium and authenticated loopback procedure, synthetic data and external requests blocked. Compared `d9b59e2` against `dbb15f6` in serial. Each revision supplied two warm Home measurements and two samples per viewport. Values are local medians, not stable production estimates.

| Measurement | Provisional | URC-01 |
| --- | ---: | ---: |
| Warm Home readiness | 1,345 ms | 1,117 ms |
| Decoded JavaScript | 4,830,453 B | 4,831,190 B |
| Mobile search | 427 ms | 385 ms |
| Desktop search | 527 ms | 511 ms |

Zero browser page errors in both probes. The eager payload remains about 4.83 MB. Treat the warm timing differences as sample observations rather than a general speedup. See the [raw comparison](evidence/d9b59e2/performance-comparison.json).

## Reproduction

Use the pinned clean candidate, `npm ci --ignore-scripts`, Chromium through `CHROME_PATH`, and a short temporary path for Chromium sockets. Run `npm run verify -- --browser`, `npm run e2e:home`, `npm run e2e:auth`, and `npm run e2e:studio`. Use the targeted commands in the [QA handoff](README.md), `qa/urc01/beta-runtime.cjs` from the [beta matrix](BETA_INFRASTRUCTURE_ACCEPTANCE.md), and `docs/quality/recovery-inventory/browser-benchmark.cjs` with `CODELY_QA_PERF_ONLY=1` for the serial comparison. The evidence directory contains exact-SHA JSON and a validated [SHA-256 manifest](evidence/d9b59e2/SHA256SUMS).

The scoped Claude 02 retest uses the independently maintained harness on the same candidate:

```bash
CHROME_PATH=/usr/bin/chromium node qa/urc01/creative-ux.cjs "$candidate" \
  d9b59e2195649b9cc027289cb2eb7336ae009466 "$evidence_dir/claude02-ux.json"
```

Reproduce the canonical comparison by reading `data/component-registry.json` from both full Git revisions with `git show <revision>:data/component-registry.json` and checking every baseline `components[].id` for exact membership in the candidate set.

## Cloud browser limits

The first local full browser run reached 250/250 unit passes and then stopped before browser assertions. Chromium reported a Unix socket path exceeding its limit. The same exact SHA was run on GitHub Actions and passed 208 browser assertions. The repeat of the local maintained suite used a shorter temporary path, passed all 208 browser assertions, and exercised the same clean source.

The separate `npm run e2e:quality` self-test measured all 11 fixtures and reported seven expectation mismatches, each adding only the `standalone-export` gate. Chromium recorded `ERR_BLOCKED_BY_ADMINISTRATOR` for local `file://` exports, including the control fixture. Treat local-file coverage as blocked in this environment and preserve the separate standalone HTTP pass. The 159-component stabilization browser sweep was outside the completed scope and remains separate from per-component static and registry checks.
