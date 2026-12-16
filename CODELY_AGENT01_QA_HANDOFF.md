# Agent 01 QA handoff

Use the preserved PostgreSQL remediation in `CODELY_POSTGRESQL_REMEDIATION_HANDOFF.md`. The latest QA branch contains the original infrastructure plus search/motion acceptance additions. PostgreSQL remains foundation-only until `pg` is pinned, repositories are wired, two-instance isolation/concurrency, durable sessions/usage/idempotency, outage behavior and application restore pass.

Latest QA commits: `1c03c04` (foundation) followed by `6890cf0` (investigation) and the current uncommitted search/motion extension. Do not merge directly into authoritative branches; cherry-pick only after review.
