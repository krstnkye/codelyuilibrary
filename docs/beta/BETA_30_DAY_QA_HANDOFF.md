# 30-day private beta: independent QA handoff

Candidate: `beta/private-preview-30day`. Source: `codex/beta-30-day-extension-prep` at `75b6effb4ff689816f363c55c7537cdf21f8c007`. Frozen seven-day branch: `adbbfdc7a5b5c47e5dce41cbd477d128757775a8` (unchanged). Record the published candidate SHA from Git before acceptance.

Scope: configurable strict UTC window up to 30 days; exact cutoff without grace; per-tester expiry; invitation revocation without record deletion; session-version invalidation on revocation; verified synthetic store only; accurate tester-facing expiry; updated preflight and Render instructions. This is an inactive source candidate. No Render service, founder account, or production database has been changed.

## Independent checks

1. Confirm branch ancestry and that the frozen seven-day remote SHA is unchanged. Compare the candidate to that branch; review all source and documentation changes.
2. Run `node --test tests/beta.test.js tests/beta-http.test.js`, `npm test`, `npm run lint`, and `npm run check` in a disposable worktree. Keep the existing performance budgets intact and report any concurrent-run variance.
3. In a disposable beta service, run `node tools/beta-preflight.js` with a synthetic invite and explicit UTC dates. Confirm before-start 403, active access, exact global end 410, and individual expiry despite an otherwise active beta. Confirm the tester cannot use admin routes or public registration.
4. Reboot the disposable service with the same verified beta directory. Confirm UUID, hash, profile, projects, and settings survive. Remove an invite, reboot, confirm its old session is invalid and record is disabled rather than deleted. Reinvite only in a synthetic test and confirm old session remains invalid.
5. Try an unmarked directory, a founder-marked directory, invalid date/timezone, and a window or extension beyond 30 days. All must refuse startup without touching existing data. Confirm demo AI and no live provider keys.
6. Inspect the actual Render service only with authorized account access. Verify branch/SHA, auto-deploy, secret scope, runtime, health, storage, restart behavior, logs, rate limits, and rollback. Current Free ephemeral filesystem is a durability blocker. Do not activate beta or publish invitations during acceptance.

Acceptance is limited to what was actually executed. Independent QA and founder approval remain required before activation. Production remains HOLD.
