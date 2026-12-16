# Release acceptance gates

- No unresolved P0 or unauthorized-access/data-loss P1 defects.
- Tier A–C green on the exact candidate commit.
- Tier D green before shared-database beta: all repositories wired, two instances, RLS, durable sessions/usage/idempotency, outage and application restore.
- Registry and Knowledge Core have zero errors/warnings; duplicate and provenance review is recorded.
- Founder matrix has evidence for every PASS and explicit scope decisions for PARTIAL/NOT TESTED.
- Physical-device accessibility/responsive/performance and approved visual baseline review complete.
- No credentials, founder data, dumps or private logs in Git/CI artifacts.
- No public deployment without separate founder approval.
