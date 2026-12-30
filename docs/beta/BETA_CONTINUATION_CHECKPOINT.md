# Beta persistence continuation checkpoint

Status: **HOLD**. This is a source handoff, not beta activation or release acceptance. Resume from the commits below; do not redo their completed implementation.

## Exact Git state at handoff

- Worktree: `C:/Users/kianj/.codex/worktrees/beta-render-readiness/CULibrary`.
- This handoff branch: `codex/beta-persistence-continuation-handoff`, based on `b0c07e974957c0b9ce8bcbba435761aeee4209d0` before this document's commit.
- Published beta repair head: `codex/beta-workspace-integrity` at `b0c07e974957c0b9ce8bcbba435761aeee4209d0`, Draft PR #19. Earlier published repair checkpoints: `codex/beta-recovery-operations` at `3a5e0ddfa9bc186906547c4ba2560cc21d6d26a2` (PR #18), `codex/beta-expiry-message` at `b6b681e00859ffac9a2a360bc0ae15e67f8aaa09` (PR #17), and `codex/beta-persistence-rollback-remediation` at `dedea573ca74edd502331fc54e67dba6af115d8e` (PR #16).
- Unchanged protected refs verified by `git ls-remote`: `main` at `d9b59e2195649b9cc027289cb2eb7336ae009466`; frozen `beta/private-preview-7day` at `adbbfdc7a5b5c47e5dce41cbd477d128757775a8`; rejected 30-day source candidate `beta/private-preview-30day` at `c33604a6ccd0025806b481eef6cc2f1472ff31a0`.
- No uncommitted changes or unpublished implementation commits were present when this handoff branch was created. Other listed worktrees belong to separate workstreams and were not edited.

## Completed and verified scope

- URC-02 retry reconciliation is complete on `codex/urc02-reconciled-retry` at `adf30a8d3421a04548694cc9315dd1eb5c057bab`. It designates Codex 02's independently accepted `7d9a55a9a02171b610c9ff0ed0038c5a6176b60a` retry repair as canonical over earlier `4ba8f7b`; closed PR #12 is excluded. URC-02, Track B and beta remain separate. Do not alter that candidate during Codex 03 review.
- The beta repair chain adds hashed sessions that survive a process restart on a surviving store; a hosted startup refusal for temporary data paths; a versioned beta marker; beta-specific expiry text; checked synthetic backup and restore; a conservative rollback comparison that refuses changed records; and workspace loader/write fail-closed repairs. See `docs/beta/BETA_PERSISTENCE_REMEDIATION.md` and `docs/beta/RENDER_READINESS.md`.
- On `b0c07e9`, focused workspace/recovery tests passed 6/6; `npm test -- --test-concurrency=1` passed 177/177; `npm run lint` and `npm run check` passed, with 2,186 components, 57 categories, zero registry errors and zero Knowledge warnings. Existing 937 component-review warnings remain. The preceding branch's default concurrent `npm test` passed 173/175; Knowledge/search timing budgets failed under load, matching Codex 03's contention findings on both frozen and 30-day controls. Thresholds were not changed. No live Render or full independent beta acceptance is claimed.

## Open defects and dependencies

- Render service configuration is **unverified**. The dashboard is at its sign-in page; the founder must complete secure sign-in directly. No Render service was inspected, changed, restarted or deployed. Source `render.yaml` still proposes a Free service with `/tmp/codely-beta`; the repaired startup gate rejects that ephemeral path. Determine the actual plan, branch, deployed SHA, start command, disk, database, backups, restart behavior and quota only after authorization. Never print secret values.
- A durable beta store and encrypted off-service backup destination are not approved or provisioned. The compatible near-term option is a single-instance paid Render service with a persistent disk and verified backup/restore; get the workspace quote and explicit spending approval first. The experimental PostgreSQL app is not an activation-ready substitute. No live storage retention, hosted restart, rollback, external feedback retention or Render CPU-capacity drill has passed.
- Direct launch of the frozen seven-day runtime against newer 30-day data remains unsafe. The pinned new start gate blocks old checkouts, but cannot protect a manually bypassed launch. Keep storage directories separate; never perform in-place frozen rollback. `beta:rollback-check` rejects data divergence rather than silently dropping newer profile, project or revocation changes. Any older recovery point requires explicit loss assessment and reconciliation.
- Codex 02 owns the separate browser-side recovery work (`codex/beta-frontend-recovery`); its source-only export backport was conditionally accepted in isolation and is not in this storage candidate. Review dependency and independently validate before integration.
- Codex 03 must independently test the combined `b0c07e9` application repair, including HTTP/restart/failure behavior, rollback refusal, and any future hosted synthetic retention drill. Earlier acceptance of separate scopes is not combined acceptance.

## Exact next implementation and operational steps

1. Fetch and confirm current remote heads and Draft PR #19; preserve this branch and protected refs.
2. Add a disposable HTTP-level workspace/project/profile/revocation restart and write-failure regression against the combined beta candidate. Verify fail-closed behavior and no committed-record loss; publish a focused checkpoint for Codex 03. Do not alter search budgets or quota rules.
3. After the founder securely signs in to Render, inspect the existing service read-only and record redacted settings and the actual storage quote. Propose a synthetic-only durable-storage and off-service encrypted backup drill. Do not buy, restart, deploy or activate without the applicable approval.
4. Coordinate Codex 02 frontend recovery and Codex 03 integrated reacceptance. Validate external feedback retention with a synthetic submission/export only after the provider is identified and authorized.

Pending founder decisions: paid durable storage and backup costs; any live service configuration or controlled restart; beta activation; retention policy and any explicit choice to restore an older recovery point. Production and beta activation remain **HOLD**.
