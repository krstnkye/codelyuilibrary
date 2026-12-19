# Thirty-day beta extension preparation

Status: isolated source preparation only. Branch `codex/beta-30-day-extension-prep`; the frozen `beta/private-preview-7day` branch and any deployed service are unchanged.

## Configuration

- `CODELY_BETA_START` and `CODELY_BETA_END` define the global window.
- `CODELY_BETA_MAX_DAYS` is an explicit safety ceiling from 1 to 90 days; this preparation defaults to 30.
- `CODELY_BETA_EXTENSIONS` optionally assigns an ISO end to a configured tester, for example `tester01=2027-01-14T00:00:00Z`.
- The service stays available until the latest authorized tester end, while account authorization continues to enforce each tester's own `accessExpiresAt`.

## Preservation behavior

Restart seeding is additive for configured tester identities. Existing UUID, password hash, display/profile fields, session version, timestamps and unrecognized forward-compatible fields are retained. The server updates only the enforced beta identity/access fields. Removing an invitation still removes that tester from the active seeded set; do not change invitations without an authorized revocation decision.

This does not enable billing, subscriptions, production data, public deployment or PostgreSQL migration. Before any deployment, back up the beta data directory, test restoration, confirm the exact global and individual dates, and obtain explicit founder approval.
