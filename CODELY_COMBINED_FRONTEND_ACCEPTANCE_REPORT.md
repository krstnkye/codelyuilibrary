# CODELY Combined Frontend Independent Acceptance

## Checkpoint

- Tested commit: `5ecf54f45df7936beaf8b0f3b7698bfa20481be1`
- Branch: `codex/combined-frontend-integration`
- Stated base: `26168025c28d502016a3475324048921d1786c50`
- Synthetic accounts only; no hosted provider or founder data
- Claude's 1,250-component checkpoint was not integrated and is excluded

## Execution results

| Suite | Result |
|---|---|
| `npm ci --ignore-scripts` | BLOCKED: repository has no package-lock/shrinkwrap |
| `npm install --ignore-scripts --no-package-lock` | PASS; used only to execute tests |
| `npm test` | 153 passed, 0 failed, 0 skipped, 0 TODO |
| `npm run lint` | PASS; 320 files and 809 recipes |
| `npm run check` | PASS; registry 809 components, 0 errors/0 warnings; Knowledge Core 953 resources, 0 errors/0 warnings |
| `npm run qa:tier-b` | 29 passed, 0 failed |
| Held-out search acceptance | 12/12 passed |
| Maintained browser suite with `CHROME_PATH=/usr/bin/chromium` | All checks passed |
| Agent 03 browser acceptance | 21/21 passed |
| Focused motion regression | 0/6 passed (see findings) |
| Route audit | BLOCKED by script not honoring installed Chromium path |

## Founder-facing acceptance

PASS with evidence:

- Successful login opens `#home`.
- Sidebar is collapsed before/after initialization; no initialization flash observed.
- Homepage uses full available width.
- Hamburger opens/closes the sidebar and exposes accurate `aria-expanded` state.
- Closed legacy dialogs are hidden from focus and the accessibility tree; focus restoration passes.
- SYNC-001 reload flow remains confirmed (`Saved to account · revision 3`) rather than falsely unsaved.
- Account-copy conflicts preserve the local draft and do not overwrite confirmed state.
- Admin search/pagination fit at 360px; dark, midnight and light themes pass.
- Functional Excellence browser flows pass: fonts, Code Doctor, Mascot Studio, Brand Kit, Playground, projects, exports, AI demo mode and accessibility guidance.
- Search held-out cases pass: exact name, typo, Taglish, synonyms, framework/platform compatibility and honest no-match behavior.
- Authentication, authorization, CSRF and cross-account project checks pass.

PARTIAL or BLOCKED:

- Custom font upload remains dependent on approved private-asset API integration.
- Hosted AI remains provider-dependent; deterministic/demo behavior is labeled.
- Production cross-device database persistence remains Agent 01-owned.
- Claude's claimed 1,250-component expansion is unavailable and not accepted.

## Findings

### FE-MOTION-001 — six representative motion gates fail

- Severity: P1 accessibility/release blocker for affected resources
- Affected IDs: `neon-glow-button`, `hover-zoom-frame`, `clip-reveal-on-scroll`, `magnetic-button`, `smooth-follower-cursor`, `settings-toggle-list`
- Reproduction: `CHROME_PATH=/usr/bin/chromium node qa/agent03/motion-regression.cjs`
- Actual: normal and reduced contexts report identical transition durations; reduced fallback is false. Hover-zoom and scroll-reveal remain invisible in the focused fixture.
- Expected: reduced motion removes or materially minimizes non-essential motion while preserving usable content; reveal content remains visible.
- Owner: Claude Design/frontend implementation; QA retest required.
- Status: confirmed; not fixed in this checkpoint.

### FE-MOTION-002 — registry motion-review metadata incomplete

- Severity: P2 audit/release gap pending classification
- Evidence: `node qa/agent03/registry-gates.cjs` reports 809 components, 953 Knowledge resources, 951 unique Knowledge IDs and 204 `motion review missing` warnings.
- These warnings are not automatically treated as implementation defects; each requires source inspection or an explicit review record. They must not be suppressed by changing counts.
- Owner: Claude Design for visual/motion review; Agent 03 for verification.

### QA-ENV-001 — browser helper path and lockfile portability

- Severity: P2 tooling portability
- `npm ci` cannot run because no lockfile is committed. Playwright helpers default to a missing cached browser and route/motion scripts do not honor `CHROME_PATH` consistently. The maintained e2e and browser suites passed when explicitly launched with the installed `/usr/bin/chromium`.
- Owner: Agent 03 QA infrastructure; add a lockfile or documented install policy and consistent executable-path handling.

## Component inventory

The actual integrated registry contains **809** component recipes across 57 categories. Runtime and Knowledge checks agree on 809 components and 953 approved Knowledge resources. The unavailable 1,250-component Claude checkpoint is not counted.

## Recommendation

**Conditional integration acceptance.** Agent 01 may integrate the frontend contribution for the tested Functional Excellence, synchronization, search, authentication and responsive-layout scope. Do not call the combined checkpoint full release acceptance until FE-MOTION-001 is remediated and the 204 motion-review warnings are classified with evidence. Do not claim Claude's 1,250-component expansion. Production/database readiness remains governed by the separate PostgreSQL acceptance gates.