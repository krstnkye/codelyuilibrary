# Beta account and session fault remediation

Source: independent `RENDER_HOSTED_RETENTION_GATES_96d0989.md` on QA branch
`2ab4a31930306058c0674daead7cec82880f0754`.
This branch changes only the isolated beta candidate; it does not deploy or
activate a hosted service.

## Root causes and correction

1. Beta seeding treated an existing `accounts.json` without a `users` array
   as an empty store. A supported version-1 envelope with a `users` array is
   now required before any seed write. The regular JSON account adapter also
   refuses an unsupported envelope instead of silently replacing it.
   Unknown versions and malformed user entries fail closed; the original
   account bytes and marker remain untouched.
2. Reading an authenticated session advances its idle timestamp and writes
   `beta-sessions.json`. A failed atomic rename previously escaped the HTTP
   listener and disconnected the request. Beta session write failures now
   produce HTTP 503 on affected routes. In-memory session changes are rolled
   back when the commit fails. The previous on-disk session remains intact,
   and retries can succeed after storage recovers. The periodic sweeper also
   handles storage errors without terminating the process. Diagnostic output
   contains no token or account values.

## Evidence

- `node --test tests/beta-storage-faults.test.js tests/beta-http.test.js`:
  3/3 passed before the final additional sign-in/session assertions.
- `node --test tests/beta-storage-faults.test.js`: 2/2 passed including those
  assertions. The test injects a synthetic `beta-sessions.json` rename fault
  and verifies authenticated project GET, session lookup, sign-in and logout
  return 503, committed file bytes stay unchanged, the temporary file is
  cleaned, the HTTP server remains alive, and access resumes after recovery.
- `npm run lint`: passed, 407 files and 2,186 recipes.
- `npm run check`: passed, 2,186 components and 57 categories; the existing
  937 registry audit warnings remain visible.
- `npm test`: 177/179 passed under concurrent execution, including an
  otherwise idle rerun. The two existing knowledge-build and registry-search
  timing budgets failed under local CPU contention. No performance limit was
  changed; the release gate remains open.
- `node --test --test-concurrency=1`: 179/179 passed.

Independent Codex 03 acceptance is still required on this exact branch SHA.
Repeat the malformed-envelope and session-file-fault scenarios in a separate
disposable environment. This local result is not hosted restart or Render
retention acceptance.

## Remaining release gates

- The signed-in Render service is a Free Node service on the frozen seven-day
  branch. It has no verified durable mount. Free filesystem reset can remove
  beta records. A supported durable configuration and synthetic hosted
  restart/retention drill are required before beta activation.
- Verify backup, restore and rollback with the intended persistent host.
  Never run the frozen runtime in place against a version-2 beta store.
- Verify external feedback ownership and retention, deployment isolation,
  resource capacity and 30-day service reliability.
- Combine the independently accepted frontend privacy/export corrections
  only after schema and rollback review. The raw beta 403
  `beta_access_ended` correction already exists on this backend lineage.
- Keep the beta inactive and public production on HOLD. No paid storage,
  deployment or promotion is authorized by this checkpoint.
