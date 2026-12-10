# Codely Creative Workspace Implementation Plan

> **For Codex:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Deliver a complete local-first website and funnel creation workflow that edits Agent 01's canonical project configuration and exports only formats with an honest supported contract.

**Architecture:** Add a pure UMD creator domain module over `CodelyProject`, a data-only kit catalog, and one platform view that persists canonical documents through the existing workspace settings adapter. Render previews through `CX.stage` and the existing opaque-origin sandbox. Do not edit Agent 01's server, schema, persistence, or export boundaries.

**Tech Stack:** Vanilla JavaScript UMD modules, existing Codely platform shell, local workspace adapter, Node test runner, Playwright browser suite.

---

### Task 1: Canonical kits and editing operations

**Files:**
- Create: `content/creative-kits.js`
- Create: `core/creator.js`
- Create: `tests/creator.test.js`

- [ ] Write failing tests for five distinct kits, canonical normalization, content-preserving design changes, block insert/reorder/duplicate/remove, deterministic rendering, and supported export files.
- [ ] Run `node --test tests/creator.test.js` and confirm RED because the creator module is absent.
- [ ] Implement the smallest kit catalog and creator domain API that makes the tests pass.
- [ ] Run `node --test tests/creator.test.js` and `npm test`.
- [ ] Commit: `feat: add canonical creative project kits`

### Task 2: Unified create flow and editor

**Files:**
- Create: `platform/creator.js`
- Modify: `index.html`
- Modify: `platform.css`
- Modify: `platform/shell.js`

- [ ] Add a failing browser assertion for the creator route and kit selection.
- [ ] Load `core/project.js`, kit data, creator domain, and creator view in the shared entry point.
- [ ] Implement Create, Website/Funnel kit selection, business inputs, and early editable preview.
- [ ] Implement page selection, section selection, content edits, design direction, gradient, motion, responsive preview, block insert/reorder/duplicate/remove, undo, local save, and reopen.
- [ ] Implement actual project JSON, token JSON, DESIGN.md, and funnel specification downloads; label source and Blueprint unavailable.
- [ ] Extend command palette/top navigation without replacing incumbent product navigation.
- [ ] Run targeted browser checks and the full unit suite.
- [ ] Commit: `feat: build unified website and funnel editor`

### Task 3: End-to-end proof and coordination handoff

**Files:**
- Modify: `tests/e2e.js`
- Modify: `CODELY_FEATURE_MATRIX.md`
- Modify: `CODELY_PROGRESS.md`
- Modify: `CODELY_INTEGRATION_CONTRACTS.md`
- Modify: `CODELY_HANDOFF.md`

- [ ] Complete website workflow coverage: create, edit, apply design, insert section, gradient, motion, mobile preview, save, export, reopen.
- [ ] Complete comparable funnel workflow coverage including flow map and confirmation page.
- [ ] Test all themes, keyboard focus, 360px layout, and sandbox isolation.
- [ ] Run `npm run lint`, `npm test`, `npm run check`, and `npm run e2e`.
- [ ] Record implemented status, exact export limits, and Agent 01 dependencies.
- [ ] Commit: `test: verify creative project workflows`

## Global constraints

- Never edit Agent 01-owned server, schema, auth, project API, or canonical project module files.
- Never claim hosted AI, cloud sync, form submission, website source export, or Blueprint export without their contracts.
- Preserve existing local projects and all incumbent routes.
- Every preview runs through the existing sandbox and supports reduced motion.
- Keep the editor familiar and restrained; visual ambition belongs in the rendered kits, not editor chrome.

## Review focus

- Canonical schema compliance and no competing persistence.
- Honest unsupported-state copy.
- Complete beginner workflow at 1366px and 360px.
- Content survives visual-direction changes and undo.
- No regression to existing Codely routes, auth, exports, or local data.
