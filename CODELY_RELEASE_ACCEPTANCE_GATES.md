# Release acceptance gates

- No unresolved P0 or unauthorized-access/data-loss P1 defects.
- Tier A–C green on the exact candidate commit.
- Tier D green before shared-database beta: all repositories wired, two instances, RLS, durable sessions/usage/idempotency, outage and application restore.
- Registry and Knowledge Core have zero errors/warnings; duplicate and provenance review is recorded.
- Founder matrix has evidence for every PASS and explicit scope decisions for PARTIAL/NOT TESTED.
- Physical-device accessibility/responsive/performance and approved visual baseline review complete.
- No credentials, founder data, dumps or private logs in Git/CI artifacts.
- No public deployment without separate founder approval.

## Current isolated rehearsal verdict

| Gate | Status | Evidence / blocker |
|---|---|---|
| Component inventory integrity | PASS | 2,186 loaded and unique; runtime 2,186 across 57 chunks |
| Registry / Knowledge validation | PASS with metadata backlog | Zero errors and zero Knowledge warnings; 937 selector-documentation warnings classified separately |
| Authentication / durable sign-out | AWAITING ACCEPTANCE | Maintained suite plus runtime route navigation pass; final guard commit `e690270` awaits Codex 03 |
| Component repair selection | BLOCKED | Exact 15 Codex 03 / 7 Claude 01 overlap matrix is inaccessible |
| Automated unit/server suite | FAIL | 229/231; two preserved full-suite search-performance assertions |
| PostgreSQL persistence | BLOCKED LOCALLY | No Docker, Podman or `psql`; experimental branch not activated in founder environment |
| Offline / reconnect | NOT TESTED | No exact-candidate end-to-end evidence |
| Windows compatibility | IN PROGRESS | Current Windows paths and browser auth pass; clean-machine/ZIP/OneDrive recovery pending |
| End-to-end interoperability | NOT TESTED | Exact-candidate complete journey pending |
| Release | HOLD | Required independent and founder acceptance is absent |
