# Codely V1 acceptance checklist

**Use:** Agent 03 records commit, environment, result and evidence for each item. “Not applicable” requires a readiness decision that hides the feature; it cannot be used for a visible broken control.

## Accounts, data and security

| ID | Affected module | Current status | Required improvement / check | Priority | Dependencies | Responsible agent | Acceptance criteria |
|---|---|---|---|---|---|---|---|
| ACC-001 | Account migration | Pending production persistence | Verify founder/member identity preservation without exposing real data in test artifacts. | P0 | LCH-001 | Agent 03 | [ ] Reconciliation counts/hashes approved; founder login validated privately; rollback tested. |
| ACC-002 | Tenant isolation | Backend tests exist | Test two synthetic users across projects, AI history, assets, brands and previews. | P0 | Production DB/APIs | Agent 03 | [ ] List/get/save/export/share paths deny cross-account access. |
| ACC-003 | Auth/session | Functional current store | Test login, logout, expiry, forced password change, rate limit, CSRF and re-auth draft preservation. | P0 | LCH-002/LCH-025 | Agent 03 | [ ] All outcomes pass with accessible messages and no lost work. |
| ACC-004 | Admin | Functional current store | Verify role gate, auditability, pagination, mobile actions and backup recovery. | P0 | Production identity repository | Agent 03 | [ ] Member cannot reach admin data/actions; authorized changes persist. |
| ACC-005 | Storage truth | Copy inconsistent | Verify every save/share/sync state matches the confirmed backend/local transition. | P0 | LCH-003 | Agent 03 | [ ] No false success; destination and timestamp visible. |
| ACC-006 | Cross-device projects | Candidate validated locally | Create on device A, retrieve/edit on B, conflict on A, duplicate safely. | P0 | LCH-011 | Agent 03 | [ ] Confirmed revisions converge only through explicit user choices. |
| ACC-007 | Offline/recovery | Local Creator recovery exists | Interrupt write/session/restart and recover local draft. | P0 | LCH-025 | Agent 03 | [ ] No empty project or silent overwrite; clear retry/conflict choices. |

## Core product journeys

| ID | Affected module | Current status | Required improvement / check | Priority | Dependencies | Responsible agent | Acceptance criteria |
|---|---|---|---|---|---|---|---|
| ACC-008 | Discover/customize/export | Partially validated | Run JRN-001 through JRN-005 for static and animated resources. | P0 | LCH-005/LCH-008 | Agent 03 | [ ] Preview, attribution, customization and archive source match. |
| ACC-009 | Website Builder | Beta workflow | Create kit, edit, design, block, gradient, motion, mobile preview, save, reopen and export. | P0 | LCH-010 | Agent 03 | [ ] Independent archive serves; Quality has no blocking finding. |
| ACC-010 | Funnel Builder | Beta workflow | Create connected funnel, edit pages, save/reopen/export; exercise disabled form. | P0 | LCH-010/LCH-021 | Agent 03 | [ ] Navigation works; form never simulates submission; limitations present. |
| ACC-011 | Project list | Confusing dual models | Verify type/scope/revision and local recovery distinctions. | P0 | LCH-009 | Agent 03 | [ ] User can identify where each project lives before opening/saving. |
| ACC-012 | AI Studio | Partial | Test deterministic mode, configured provider, unavailable provider, cancel, retry, sources and export. | P1 | LCH-014 | Agent 03 | [ ] Origin/provenance/usage/errors truthful; no late cancelled write. |
| ACC-013 | Ask Codely | Partial | Test local helper, hosted provider, project context, memory disabled and owner isolation. | P1 | LCH-014 | Agent 03 | [ ] No fabricated capability; memory/history scope visible. |
| ACC-014 | Vibe/Prompts | Portable flow validated | Generate concise/comprehensive/focused/continuation outputs from a real project. | P1 | LCH-015 | Agent 03 | [ ] Context bounded, secret-free and accurately identifies manual integrations. |
| ACC-015 | Agent Pack | UI pending | Inspect eligible package, download, extract, hash and run implementation. | P1 | LCH-016 | Agent 03 | [ ] Manifest/file types/limits accurate; unsupported project cannot download. |
| ACC-016 | Brand Vault | UI pending | Create/apply/restore profile across devices and accounts. | P1 | LCH-013 | Agent 03 | [ ] Tenant isolation, private assets and reversible application pass. |

## Accessibility, responsive and visual integrity

| ID | Affected module | Current status | Required improvement / check | Priority | Dependencies | Responsible agent | Acceptance criteria |
|---|---|---|---|---|---|---|---|
| ACC-017 | Navigation/overlays | Known defects | Keyboard through shell, palette, sidebar and every launch dialog. | P0 | LCH-004/LCH-006 | Agent 03 | [ ] Visible focus; correct focus trap/restore; inactive UI absent from accessibility tree. |
| ACC-018 | Reduced motion | Integrated master reports 809 components, 0 errors, 0 warnings | Audit launch inventory and representative Creator/AI/export output under reduced motion. | P0 | LCH-007 | Agent 03 | [x] Essential content remains; nonessential motion stops/reduces; no unjustified launch warning. |
| ACC-019 | Responsive layouts | Representative checks pass | Test 360, 390, tablet and desktop across public/auth/app/admin/editor routes. | P0 | Final route list | Agent 03 | [ ] No page overflow, clipped action or inaccessible navigation. |
| ACC-020 | Themes/contrast | Three themes implemented | Test launch routes and states in dark, midnight and light. | P0 | Final styles | Agent 03 | [ ] Text/actions/status/focus meet approved contrast; no invisible state. |
| ACC-021 | Forms/errors | Labels generally present | Test labels, instructions, inline/server errors, loading, empty, permission and offline states. | P0 | LCH-002/LCH-025 | Agent 03 | [ ] Errors announced and associated; retry does not duplicate writes. |

## Public launch and operations

| ID | Affected module | Current status | Required improvement / check | Priority | Dependencies | Responsible agent | Acceptance criteria |
|---|---|---|---|---|---|---|---|
| ACC-022 | Public routes | Not finalized | Test Home, Features, About, Help, Privacy, Terms and auth entry signed out. | P0 | LCH-022/LCH-024 | Agent 03 | [ ] Public pages load; private app/data remain protected; metadata/canonical URLs correct. |
| ACC-023 | Claims/readiness | Known drift risk | Compare every visible count/status/integration claim with registry/readiness matrix. | P0 | BLK-015 | Agent 03 | [ ] No unsupported native/full-stack/cloud/production-ready claim. |
| ACC-024 | Support/feedback | Incomplete | Test real support destination, privacy disclosure, error and confirmation. | P1 | LCH-023 | Agent 03 | [ ] Message has a real destination/reference; no fake live-chat promise. |
| ACC-025 | Security headers/secrets | Local server checks pass | Verify production origin, cookies, headers, origin/CSRF, private files and logs. | P0 | LCH-027 | Agent 03 | [ ] No secrets/server data exposed; secure cookies/CSP/origin policy approved. |
| ACC-026 | Backups/rollback | Production evidence pending | Restore account/project data into isolated environment and rehearse rollback. | P0 | LCH-027 | Agent 03 + Agent 01 | [ ] Recovery point/objective recorded; restored records authenticate and compile. |
| ACC-027 | Performance | Not launch-profiled comprehensively | Measure public first load, authenticated shell, catalog search, preview and export on target hosting. | P1 | Production-like environment | Agent 03 | [ ] Budgets documented and met or explicitly accepted; no 809-preview eager rendering. |
| ACC-028 | Final regression | Current baseline 124 tests and maintained E2E pass at audit base | Run all prescribed suites on exact release SHA with isolated synthetic data. | P0 | Consolidated candidate | Agent 03 | [ ] `npm test`, lint, check, HTTP/contracts, maintained E2E, adapted browser and archive inspection pass; results attached. |

## Release decision

- [ ] Exact release commit and branch recorded.
- [ ] All P0 checklist entries have evidence.
- [ ] No open Critical/High security or data-loss defect.
- [ ] Every visible incomplete feature is hidden or accurately labeled Beta/Experimental/Unavailable.
- [ ] Founder approves public claims, legal content, support path and production data migration.
- [ ] Agent 01 confirms backup and rollback readiness.
- [ ] Agent 03 signs the independent acceptance report.

The release is **not ready** while any P0 box remains unchecked.
