# Agent 03 QA Integration Handoff

Active repository: `https://github.com/krstnkye/codelyuilibrary.git`

Base active main: `57a988776a9027488a6d2b6a6ab907df1c02c542`

QA branch checkpoint: `82e720a2b4e804afbbbe454f478c2d48feb1f7f6`

The QA branch is local-only at this time. A fresh `git ls-remote` showed `main` but no `agent03/active-qa` and no `codex/codely-master-recovery` ref. No push was attempted.

## Actual QA source additions

Documentation-only reports:

- `CODELY_ACTIVE_REPOSITORY_QA_REPORT.md`
- `CODELY_ACCEPTANCE_REVALIDATION.md`
- `CODELY_SECURITY_REVIEW.md`
- `CODELY_PERFORMANCE_REPORT.md`
- `CODELY_ACCESSIBILITY_REPORT.md`
- `CODELY_RELEASE_READINESS.md`
- `CODELY_AGENT03_QA_HANDOFF.md`

Executable complementary acceptance suite:

- `qa/agent03/contracts.cjs`
- `qa/agent03/http.cjs`
- `qa/agent03/browser.cjs`
- `qa/agent03/README.md`

The suite does not replace the active 118-test suite. It adds historical security, account, resource, preview, provenance, and export assertions.

## Recreate a transferable patch

From a clone containing the active repository and the QA branch commit:

```bash
git diff --binary 57a988776a9027488a6d2b6a6ab907df1c02c542 82e720a2b4e804afbbbe454f478c2d48feb1f7f6 -- \
  CODELY_ACTIVE_REPOSITORY_QA_REPORT.md \
  CODELY_ACCEPTANCE_REVALIDATION.md \
  CODELY_SECURITY_REVIEW.md \
  CODELY_PERFORMANCE_REPORT.md \
  CODELY_ACCESSIBILITY_REPORT.md \
  CODELY_RELEASE_READINESS.md \
  CODELY_AGENT03_QA_HANDOFF.md \
  qa/agent03 > agent03-active-qa.patch

git apply --check agent03-active-qa.patch
git apply agent03-active-qa.patch
```

## Required validation after applying

```bash
npm test
npm run lint
npm run check
node --test qa/agent03/contracts.cjs qa/agent03/http.cjs
CHROME_PATH=/usr/bin/chromium npm run e2e
CHROME_PATH=/usr/bin/chromium node qa/agent03/browser.cjs
```

Observed active results before this handoff:

- Existing suite: 118/118 passed.
- Lint: passed; 225 JavaScript files and 809 recipes.
- Repository check: passed; 0 errors and 4 warnings.
- Maintained browser suite: passed with no console errors.
- Migrated HTTP suite: 27/29 passed.
- Migrated browser harness: requires selector adaptation to the active Creator/AI Studio UI; do not use its interim score as a product score.

## Agent 01 action items

Review two active HTTP failures before master acceptance:

1. `server/ai/agent.js` — late cancellation emitted four tool events after abort. Add a pre-dispatch abort guard and regression test.
2. `core/ai.js` — claimed registry provenance with no identifiers was accepted. Require valid approved resource/component identifiers and add a fail-closed regression test.

## Agent 02 action items

Adapt the browser suite's Creator and AI Studio selectors to the active frontend while preserving assertions for customization/export parity, resource selection, animation, provenance, strict preview isolation, account sync UX, and Agent Pack inspection.

Do not merge the legacy `culibrary` production tree. Do not modify `main` without the normal master-integration review.
