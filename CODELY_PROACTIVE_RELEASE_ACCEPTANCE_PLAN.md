# Codely proactive release acceptance plan

Base checkpoint: `e23842257e6ee34082d46b3088ca79dc4221e15f`

This is a reusable QA checkpoint only. It does not alter production code and does not grant PostgreSQL activation.

## Database gates

The existing `qa/postgres` harness remains the source of truth for schema, repository, RLS, timeout, outage and backup checks. The new TODO gates cover the gaps that cannot be proven by repository-only tests:

- two independently running application instances;
- authenticated account/session lifecycle through PostgreSQL;
- private binary upload, authorization and retrieval;
- AI reservation recovery and usage reconciliation after restart;
- idempotency recovery from abandoned processing claims;
- live TLS certificate and hostname verification;
- injected transaction rollback;
- outage followed by application restart without JSON substitution.

Each gate must use synthetic accounts, a disposable database, and separate process ports. A passing repository unit test cannot close an application gate.

## Frontend gates

Browser tests must be added only when the corresponding correction checkpoint is available. Required dimensions:

- authenticated login at 320, 360, 768 and desktop widths;
- no sidebar overlay or homepage clipping after login;
- SYNC-001 late/reload acknowledgement behavior;
- Admin Console search/paging overflow;
- Code Check & Fix old and canonical routes;
- About/login mascot identity and reduced-motion behavior;
- registry counts excluding documentation records;
- normal and reduced-motion checks for scroll reveal, cursor, magnetic, hover zoom and controls.

## Acceptance policy

`PASS` requires live evidence. `TODO` means implementation or test is missing. `BLOCKED` means an environment or prerequisite prevents testing. Neither is a release approval. Existing accepted evidence is preserved and should not be rerun without a relevant code or environment change.

Run:

```text
npm ci --ignore-scripts
bash qa/postgres/run-acceptance.sh
node --test qa/proactive/postgres-application-gates.test.cjs qa/proactive/frontend-gates.test.cjs
```