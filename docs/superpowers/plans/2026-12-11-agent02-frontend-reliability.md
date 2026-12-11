# Agent 02 Frontend Reliability Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver one independently validated frontend checkpoint that corrects misleading product behavior, completes approved About content, records the cross-product audit, and refreshes the recoverable transfer package.

**Architecture:** Preserve the existing vanilla JavaScript routes and Codely visual system. Make only additive or copy-level frontend changes on Agent 02-owned surfaces, prove them through the existing authenticated Playwright suite, and leave Agent 01 engines and contracts untouched.

**Tech Stack:** Vanilla HTML/CSS/JavaScript, Node test runner, Playwright, Git archive.

**Spec:** `docs/superpowers/specs/2026-12-11-agent02-frontend-reliability-design.md`

## Global Constraints

- Preserve existing routes, storage keys, Codely wordmark, mascot, brand colors and approved founder identity.
- Do not edit backend, schemas, persistence, AI gateway, compiler, Quality Engine or resource pipeline files.
- Do not claim Agent 01 or Agent 03 work is integrated.
- Use no new dependencies and no fabricated capabilities or metrics.
- Every changed action must have an automated browser assertion.

## Review Focus

- A Creator user must not be sent to an unrelated tool by a mislabeled action.
- Static public metadata must agree with the validated 809-record registry.
- Founder copy must use only approved identity and product-purpose facts.
- New About content must fit all themes and 360px without dead controls or horizontal overflow.
- Existing Creator, AI Studio, component and export workflows must remain unchanged.

---

### Task 1: Correct misleading frontend truth

**Files:**
- Modify: `tests/e2e.js`
- Modify: `index.html`
- Modify: `platform/creator.js`

**Interfaces:**
- Consumes: existing Creator inspector and static application metadata.
- Produces: accurate 809-record metadata and an inspector that identifies inline gradient controls without linking to Mascot Studio.

- [ ] **Step 1: Add failing browser assertions**

Add assertions that the `claude:search` metadata says 809 components, the Creator inspector contains its real gradient controls, and no Background/Gradient Maker action links to `#studio`.

- [ ] **Step 2: Run the browser suite and verify RED**

Run: `npm run e2e`

Expected: failure on the stale 473 count or misleading `#studio` link.

- [ ] **Step 3: Implement the minimal corrections**

Change only the stale metadata value and Creator inline-tool copy/link. Keep the gradient inputs and Design Systems link unchanged.

- [ ] **Step 4: Run the browser suite and verify GREEN**

Run: `npm run e2e`

Expected: all browser checks pass.

- [ ] **Step 5: Commit**

Commit message: `fix: correct creator tool guidance`

### Task 2: Complete approved About content

**Files:**
- Modify: `tests/e2e.js`
- Modify: `platform/studio.js`
- Modify only if rendered evidence requires it: `platform.css`

**Interfaces:**
- Consumes: approved founder identity and existing About layout.
- Produces: Founder’s Letter, evidence-based development timeline, and honest community/feedback status with no unsupported action.

- [ ] **Step 1: Add failing About assertions**

Assert the exact approved professional role and visible headings `Founder’s Letter`, `Development timeline`, and `Community and feedback`. Assert the community section contains no actionable feedback control while the workflow is unavailable.

- [ ] **Step 2: Run the browser suite and verify RED**

Run: `npm run e2e`

Expected: missing-section assertion fails.

- [ ] **Step 3: Add the three sections in the incumbent About composition**

Use only approved founder/product facts, repository-evidenced milestone language, and explicit in-development wording for feedback. Add no invented dates, metrics, credentials or contact route.

- [ ] **Step 4: Validate themes and 360px in the browser suite**

Run: `npm run e2e`

Expected: all browser checks pass, including existing three-theme and overflow assertions.

- [ ] **Step 5: Commit**

Commit message: `feat: complete truthful founder experience`

### Task 3: Record audit, validate and refresh transfer package

**Files:**
- Create: `docs/AGENT02_FRONTEND_AUDIT.md`
- Modify: `CODELY_FEATURE_MATRIX.md`
- Modify: `CODELY_PROGRESS.md`
- Modify: `CODELY_NEXT_STEPS.md`
- Modify: `CODELY_AGENT02_HANDOFF.md`
- Modify: `CODELY_AGENT02_FRONTEND_CONTRACTS.md` only if validation changes a contract statement.
- Generate outside repository: Agent 02 source ZIP, cumulative patch, manifest and complete transfer package.

**Interfaces:**
- Consumes: executed test evidence and current cross-agent refs.
- Produces: authoritative status classification and independently verifiable transfer artifacts.

- [ ] **Step 1: Write the cross-product audit**

Classify every requested product area as working, partial, planned or blocked. Record the resolved 809/809 source/runtime state, the unavailable Agent 03 source, and Agent 01 branch dependencies without claiming integration.

- [ ] **Step 2: Update authoritative checkpoints**

Record modified files, commits, tests, remaining dependencies and exact continuation order.

- [ ] **Step 3: Run full validation**

Run: `npm test`, `npm run check`, `npm run e2e`, and the Impeccable detector over `index.html`, `platform/creator.js`, `platform/studio.js`, and `platform.css` if changed.

Expected: zero test failures, zero validation errors, no new detector finding requiring correction.

- [ ] **Step 4: Commit documentation**

Commit message: `docs: record frontend reliability checkpoint`

- [ ] **Step 5: Generate and inspect transfer artifacts**

Generate source with `git archive`, patch against `9657a14`, checksummed manifest, handoff copies and complete transfer ZIP. Verify patch application against a clean exported base, reject forbidden archive paths and scan tracked content for credential-like patterns.
