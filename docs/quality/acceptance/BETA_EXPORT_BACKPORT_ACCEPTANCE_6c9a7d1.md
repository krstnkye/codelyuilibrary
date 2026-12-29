# 30-day beta export backport independent acceptance

**CONDITIONALLY ACCEPTED for the isolated export backport at `6c9a7d1753bed0c882c51796904bbca982f880e8`.** The full 30-day lifecycle remains **REJECTED** and Render remains **BLOCKED**. Production and beta activation stay **HOLD**. [Exact backport commit](https://github.com/krstnkye/codelyuilibrary/commit/6c9a7d1753bed0c882c51796904bbca982f880e8) · [Lifecycle verdict](BETA_30_DAY_APPLICATION_ACCEPTANCE_c33604a.md)

## Identity and commands

The checkout matched `codex/beta-export-repairs`, with sole parent `c33604a6ccd0025806b481eef6cc2f1472ff31a0`. The beta ancestry retains the frozen seven-day revision `adbbfdc7a5b5c47e5dce41cbd477d128757775a8`. Beta and URC-02 diverge at `544b6fa98cf4e2d2eee00a4c539b6021ab1db5fd`. The ten-file delta is Creator interpolation/README, Agent Pack packaging, Remix routing/preview/copy, regression tests and tracking documentation. Beta activation, authentication, session, expiry, isolation and provider files match the parent. The frozen and original beta remote refs remain intact. No exact-head GitHub Actions run was listed for the backport.

Runs used a clean detached checkout, locked dependencies, Chromium and disposable synthetic storage. Hosted AI was disabled. The beta-specific probe intercepted all feedback navigation locally.

| Command | Independent result |
| --- | --- |
| `npm ci --offline --ignore-scripts --no-fund --no-audit --logs-max=0` | Passed. |
| `npm test -- --test-concurrency=1` | **166/166** in an isolated repeat. The first run overlapped other browser work and passed 164/166. The inherited Knowledge search mean budget and registry search budget failed. The registry took 875 ms against 750 ms. The unchanged budgets and initial failure log are preserved. |
| `npm run lint`, `npm run check`, `npm run qa:registry` | Passed. Zero registry errors, 2,186 components, 57 categories, two duplicate Knowledge warnings. The broader factory check retained 937 review warnings. |
| `npm run e2e` | **176/176** maintained assertions passed, including loaded Remix, CSP, copy and invalid-ID checks. |
| `node --test --test-concurrency=1 tests/beta.test.js tests/beta-http.test.js` | **11/11** beta contracts passed. |
| `node "$FRONTEND_QA/frontend-probe.cjs" "$LEGACY_FIXTURE_CHECKOUT"` | **19** passing export and Remix checks. Legacy-copy and disk limitations recorded below. The shared harness uses a served-source checksum to bind browser requests to this checkout. |
| `node "$QA_EVIDENCE/beta-edge-probe.cjs"` | **12 passed, 1 failed**. Individual expiry correctly refused access but displayed paid-renewal wording. |
| `node "$FRONTEND_QA/motion-targets.cjs"` | All seven sampled previews were visible. Reduced-mode transitions were absent or measured at 0.01 ms. |

## Findings and scope

- **Remix and HTML export.** The deep link opened cold, copied edits matched the sandboxed preview, and invalid IDs cleared the editor. The loaded CSP preserved restricted connectivity, forms, default source and base URI. The UI archive preserved the customized heading, three HTML pages, one README and intended metadata. New private planning text stayed out of public HTML.
- **Agent Pack.** Verified the local builder ZIP's unique entries, one root README, separate `PROJECT_SETUP.md`, and manifest payload hashes and sizes. This beta line lacks the URC-02 Agent Pack endpoint and UI. The full Ask Codely retry and authenticated-tab recovery are also outside the beta backport and were not credited here. [URC-02 frontend report](FRONTEND_READINESS_ACCEPTANCE_3d67083.md)
- **High, inherited legacy export privacy limitation.** A representative project created with the older generator had planning text already present in public page copy. Re-export still included that text in `index.html`. Codex 02 owns safe legacy-project review and cleanup UX. Verify existing public-facing copy before offering unrestricted publication. Preserve the intended project metadata.
- **Incomplete navigation and formats.** The real UI archive rendered over loopback HTTP and a nested page returned 200 at its explicit route. Homepage links were `#` and `#next` placeholders. Working nested menu navigation remains open. Managed Chromium blocked disk execution by policy. HTML, React, TSX, Next.js, Tailwind and Systeme.io files were enumerated for a sample. Framework builds and hosted integration claims require separate verification.
- **Beta access and feedback.** Synthetic invite sign-in, closed registration/admin, demo AI, synthetic mode, individual and exact global cutoff, and revoked record/session handling passed. At the individual cutoff, HTTP 403 still contained `renewal_required` and paid subscription copy. This is a release-facing UX defect despite correct enforcement. Codex 01 owns beta-specific copy. Feedback opened the configured synthetic destination in a separate tab with `noopener noreferrer`. The destination was intercepted. Actual feedback submission, delivery and retention remain **NOT TESTED**.
- **Motion and Knowledge.** On this distinct beta source, the same seven previews suppressed the observed reduced-preference transitions while preserving visible content. This supports the measured cases. The two duplicate IDs are `ai` and `playground`, distinct product/documentation records that share an unqualified ID. Treat as metadata warnings. No user-facing lookup defect was established.

Codex 01 owns selection of a combined beta release SHA, persistence and safe rollback remediation, and intended-host verification. Codex 02 owns recovery UI and export scope. The same-SHA restore evidence, rejected lifecycle verdict, and blocked Render gate are preserved separately. No release or founder approval is implied by this scoped determination. [Render readiness](RENDER_READINESS_c33604a.md) · [Durability and rollback requirements](BETA_30_DAY_TARGETED_REACCEPTANCE.md)

[Checksummed evidence](evidence/beta-export-6c9a7d1/SHA256SUMS)
