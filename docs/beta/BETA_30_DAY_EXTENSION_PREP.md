# Thirty-day beta extension preparation

Status: inherited preparation at `75b6effb4ff689816f363c55c7537cdf21f8c007`; the isolated completed candidate is `beta/private-preview-30day`. The frozen `beta/private-preview-7day` branch and any deployed service are unchanged.

## Configuration

- `CODELY_BETA_START` and `CODELY_BETA_END` define the global window.
- `CODELY_BETA_MAX_DAYS` is an explicit safety ceiling from 1 to 30 days; the candidate defaults to 30.
- `CODELY_BETA_EXTENSIONS` optionally assigns an ISO end to a configured tester, for example `tester01=2027-01-14T00:00:00Z`.
- The service stays available until the latest authorized tester end, while account authorization continues to enforce each tester's own `accessExpiresAt`.

## Preservation behavior

Restart seeding preserves configured tester identities. Existing UUID, password hash, display/profile fields, session version, timestamps and unrecognized forward-compatible fields are retained. Removing an invitation disables that tester but retains the record and associated project ownership; do not change invitations without an authorized revocation decision.

This does not enable billing, subscriptions, production data, public deployment or PostgreSQL migration. Before any deployment, back up the beta data directory, test restoration, confirm the exact global and individual dates, and obtain explicit founder approval.
