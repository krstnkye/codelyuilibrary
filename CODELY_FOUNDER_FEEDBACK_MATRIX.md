# Codely Founder Feedback Matrix

This matrix records actual integrated behavior. `PASS` requires source plus automated/browser evidence; `PARTIAL` does not imply production completion.

| ID | Requirement | Status | Source evidence | Acceptance evidence / remaining dependency |
|---|---|---|---|---|
| FDR-001 | Intelligent homepage/component discovery | PASS with curator limitation | `core/search-intelligence.js`, `core/registry.js`, `platform/library.js` | Search tests and independent 12/12 held-out acceptance; ambiguous design judgments still need human curation |
| FDR-002 | Find My Component uses intent and compatibility | PASS for implemented registry targets | `platform/library.js`, `core/search-intelligence.js` | Browser checks verify five-step target selection; registry metadata remains authoritative |
| FDR-003 | Recently Used only after successful copy | PASS | `platform/shell.js`, `app.js` | Browser verifies view-only exclusion and successful-copy inclusion |
| FDR-004 | Shared licensed font catalog | PASS | `core/fonts.js`, `platform/workspace.js`, `platform.css` | 270 families; focused font tests and browser preview/export parity pass |
| FDR-005 | Playground and Brand Kit customization | PARTIAL | `platform/workspace.js`, `core/customize.js` | Implemented controls change preview/export; custom font upload remains blocked on approved private-asset API integration |
| FDR-006 | Honest project synchronization states | PASS for current explicit account-copy flow | `core/persistence-ui.js`, `platform/creator.js` | Browser covers confirmed saves, conflicts, recovery and account isolation |
| FDR-007 | Reload account copy must not become falsely unsaved (SYNC-001) | PASS | `platform/creator.js` | Browser now requires `Saved to account · revision 3` after reload |
| FDR-008 | Code Doctor categories and Other context | PASS deterministic | `lab.js` | Browser verifies 11 categories and required Other description; no fabricated provider result |
| FDR-009 | Accessibility remediation guidance | PASS as automated guidance | `platform/workspace.js`, `core/a11y.js` | Browser verifies impact/remediation and copy-fix prompt; does not claim WCAG conformance |
| FDR-010 | Optional sound preferences | PASS with hardware limitation | `platform/shell.js`, `platform/workspace.js` | Opt-in and volume persistence pass; physical device audio not independently measured |
| FDR-011 | Mascot selected-state synchronization | PASS for representative states | `lab.js` | Browser verifies main pose, description and popup parity; exhaustive state/audio matrix remains open |
| FDR-012 | Member account and admin workflows | PARTIAL | `platform/account.js`, `server/auth.js` | Profile, password, paid-member creation, search and paging work; centralized subscription/payment expansion depends on Agent 01 contracts |
| FDR-013 | Admin search/pagination at narrow widths | PASS | `platform.css` | Browser verifies no overflow at 360px after responsive transition settles |
| FDR-014 | Claude About/component expansion | BLOCKED | No accessible verified source | Need `claude-strict-audit` bundle/patch manifest; do not claim 1,250 components or About changes yet |
| FDR-015 | Genuine hosted AI generation | PARTIAL / provider-dependent | `core/ai.js`, `server/ai-provider.js`, `platform/studio.js` | Deterministic mode is labeled; real generation requires an authorized configured provider |
| FDR-016 | Cross-device database persistence | BLOCKED for production | Agent 01 Project Core/PostgreSQL branches | Frontend state contracts exist; authoritative database integration remains Agent 01-owned |
| FDR-017 | New login opens `#home` with sidebar closed and full-width content | PASS | `auth/auth.js`, `platform/account.js`, `index.html`, `app.js`, `style.css` | Browser verifies home route, pre-paint collapsed state, full-width main, hamburger open/close and ARIA state |
| FDR-018 | Subscription-only business model with equal active-member access | Integrated in founder master; not present in this creative-source branch | Founder master `296e24b`; `CODELY_BUSINESS_MODEL.md`, authentication and account/library/Studio views | 14/14 focused policy/authentication checks and maintained browser suite passed on the founder master; independent founder acceptance remains pending |
| FDR-019 | Interrupted sign-out remains concealed across tabs and ordinary browser restart | Tested on isolated branch | `platform/account.js`, `auth/auth.js`, `tests/e2e-auth.js`, `CODELY_SESSION_SIGNOUT_ARCHITECTURE.md`; isolated commit `45b1230` | Auth regression suite passes cross-tab, new-tab, restart, offline, retry and stale-marker scenarios; Agent 03 and founder-master integration remain pending |
| FDR-020 | Founder-approved homepage is the default post-login destination with compact first-fold spacing | PASS pending independent acceptance | `platform.css`, `app.js`, `tests/e2e-homepage.js` | Member/admin `#home`, closed sidebar, interactive preview, eight widths, three themes, mobile Escape/focus and explicit admin console pass with synthetic accounts |
| FDR-021 | Signed-out visitors see the same full application homepage | BLOCKED by current security contract | `AGENTS.md`, `serve.js`, `tests/e2e-homepage.js` | Full application scripts/recipes are members-only. Requires Codex 01-approved public-shell/auth boundary plus security acceptance; no client-only bypass implemented |
| FDR-022 | Remove premature pricing/free/licensing claims | PASS pending independent acceptance | `platform/library.js`, `platform/studio.js`, `platform/shell.js`, `core/convert.js` | Product pricing links/tier UI/Free badge removed; legacy route redirects; archive licence notice is honest and review-required |

## Current component inventory

- Integrated and validated in this contribution source: 2,186 registry recipes across 57 categories.
- No component ID or category was removed by the homepage/product correction batch.
