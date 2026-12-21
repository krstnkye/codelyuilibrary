# URC-01 integration preparation

Status: prepared, not integrated. Controlled beta remains inactive and production remains on HOLD.

## Exact revisions

- Protected base: `b5ad3e8aa39175e673e88fc6126be33a44b7a572` (`origin/main` when this checkpoint began).
- Independently tested candidate: `d9b59e2195649b9cc027289cb2eb7336ae009466` (`origin/codex/urc-01-integration`).
- Independent QA source: `origin/qa/agent03-urc01-acceptance`; latest observed head is recorded in the generated handoff, not merged into the application candidate.
- Deferred audio source: `61dc65111d76bb1da8dfb76980aaa862c3b10af2`; it is intentionally excluded.

Git proves the protected base is an ancestor of the candidate. The candidate is therefore eligible for a fast-forward integration after explicit authorization and branch-protection review. No protected branch is changed by this preparation branch.

## Reproducible preflight

Fetch the official remote, then run from a clean checkout of the candidate:

```powershell
git fetch origin --prune
npm run integration:preflight -- --base origin/main --candidate HEAD `
  --expected d9b59e2195649b9cc027289cb2eb7336ae009466 `
  --canonical origin/main --expected-components 2186 --expected-categories 57 `
  --exclude 61dc65111d76bb1da8dfb76980aaa862c3b10af2
```

The preflight fails closed when the expected SHA differs, the integration is not a fast-forward, inventory counts drift, IDs are duplicated, any ID in the canonical reference is missing, or an explicitly excluded revision is already present. It emits no credentials or user data and performs no merge, push, migration, deployment, or data access.

## Independent acceptance and open gates

Agent 03 evaluated the exact candidate with synthetic data. The published evidence records 250/250 units, 208 maintained Chromium assertions, focused workflow/beta checks, 2,186 unique IDs across 57 categories, preservation of the 809 original canonical IDs, and exact-SHA GitHub Actions success on Ubuntu, Windows, and Chromium.

The latest certification expansion has browser evidence for 141 distinct components. It does not claim full certification. Open findings include selector metadata review, narrow overflow, accessible-name/state defects, standalone interaction defects, and two strict TSX conversion failures. These remain visible QA work and must not be suppressed.

Preparation-branch validation passed lint (525 files / 2,186 recipes), repository/runtime/server/Knowledge checks, four focused preflight tests, and all 254 automated tests in the maintained serial mode. A parallel `npm test` run reproduced the two known search-performance budget failures; the same unchanged assertions passed serially. The budgets and assertions were not weakened, and the parallel-environment variance remains an explicit performance investigation item.

Remaining release decisions:

1. Explicit authorization to update protected `main`.
2. A final clean preflight immediately before integration, proving the remote base has not moved.
3. CI on the final integrated SHA. A fast-forward to the exact candidate does not change tested application bytes; any additional application change requires impacted retesting.
4. Founder-local verification when the authorized computer is available. Cloud or disposable localhost evidence cannot replace it.
5. Founder decision on the supported standalone export workflow. HTTP rendering passed; direct-file multipage navigation is not established as supported.
6. Separate authorization for controlled-beta activation. Production remains on HOLD.

## Rollback and recovery

Record the exact pre-integration `origin/main` SHA. If post-integration verification discovers a blocker, do not force-push or reset protected history. Disable beta, stop promotion, preserve evidence, and prepare a reviewed revert through the normal protected-branch workflow. Application data remains outside source checkouts and must never be replaced by test fixtures during source rollback.

## Subsequent feature branches

Design Genome v2 (`66651f4`) is a four-commit descendant of the URC-01 candidate. Codely 2050 (`96a0415`) shares the first three Genome commits through `d9fcbcf`, then diverges: Genome adds final integration commit `66651f4`, while Codely 2050 adds `3750392`, `2862c03` and documentation commit `96a0415`. Neither tip is an ancestor of the other. Their post-divergence overlap is limited to `docs/product-experience/INNOVATION_ROADMAP.md` and `tests/data-environment.test.js`, but the full combined application still needs browser acceptance.

The safe technical order is: integrate and validate Genome through `66651f4`; apply the three Codely 2050 post-`d9fcbcf` commits onto that result; resolve the two overlapping files semantically; then run Genome, Codely 2050, data-environment, Studio, inventory and export tests on the combined exact SHA. Do not merge both branch histories wholesale or replay their three common commits twice.

The audio checkpoint has divergent ancestry and overlaps Genome in `app.js`, `index.html`, `platform/studio-atlas.js` and `platform/studio-unified.js`, plus other shared Studio files. It requires selective reconciliation, listening/accessibility acceptance and explicit owner approval. Component-remediation and QA evidence branches remain separate until their exact findings and owners are reconciled.
