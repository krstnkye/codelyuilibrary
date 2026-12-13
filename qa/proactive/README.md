# Proactive release acceptance gates

This QA-only package prepares future acceptance; it does not claim unfinished functionality passes.

Run the existing disposable database checks first:

```text
npm ci --ignore-scripts
bash qa/postgres/run-acceptance.sh
```

Run the explicit future gates:

```text
node --test qa/proactive/postgres-application-gates.test.cjs qa/proactive/frontend-gates.test.cjs
```

Tests are intentionally marked `TODO` or `BLOCKED` until the required production wiring or frontend correction exists. A TODO is not a pass and must be replaced by a live synthetic test before release acceptance.

For two-instance testing, use two isolated processes configured with separate ports and the same disposable `DATABASE_URL`, plus synthetic `DATABASE_RUNTIME_URL`. Do not run this against founder data.