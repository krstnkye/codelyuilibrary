# Codely UX improvement plan

> Audit-era plan for baseline `36eead4`. Current implementation status is authoritative in `CODELY_FRONTEND_IMPLEMENTATION_BACKLOG.md`; the 69 motion warnings and the audited Settings/dialog defects have since been corrected on separate Agent 02 contributions pending integration.

**Baseline:** `36eead418027e473573005b5e1c67e7e112e77a8`
**Principle:** reduce ambiguity before adding features. This plan does not authorize backend or production changes.

## Highest-value launch sequence

### 1. Make storage and project scope unmistakable

**Affected modules/source:** Settings and Dashboard (`platform/workspace.js`), Creator (`platform/creator.js`), transport (`core/project-sync.js`).
**Current behavior:** a real signed-in account and explicit Creator account copies coexist with browser-only workspace projects, while Settings says sign-in is coming soon.
**Expected behavior:** show three separate states: **Saved on this device**, **Saved as an account project copy**, and **Full workspace sync unavailable**. Give the two project systems distinct names or converge through the canonical schema.
**Severity:** High.
**Backend dependency:** capability/status response for authenticated project transport; canonical project-type mapping.
**Priority:** P0 (F-001, F-005, F-016).

Acceptance criteria:

1. No page describes implemented sign-in as unavailable.
2. Every save action names its destination before and after completion.
3. Account upload remains explicit; conflicts never overwrite silently.
4. Local recovery remains available when the API fails.

### 2. Turn the navigation into a task map

**Affected module/source:** shell navigation and command menu (`platform/shell.js`), legacy routes (`app.js`).
**Current behavior:** discovery, building, workspace, nine platform links and classic tools all compete at the same level.
**Expected behavior:** primary tasks are **Discover**, **Create**, **Projects**, and **Export**; secondary/experimental/classic tools move under “All tools.” Platform names become “Platform guides.”
**Severity:** High.
**Backend dependency:** optional capability/readiness registry only.
**Priority:** P0 (F-003, F-006).

Acceptance criteria:

1. A new user can reach component discovery, Creator and an existing project in one action.
2. No navigation label implies a native integration.
3. Mobile sidebar exposes no inactive page behind the overlay and restores focus on close.

### 3. Publish honest resource readiness

**Affected modules/source:** Homepage/library (`platform/studio.js`, `platform/library.js`), component factory/registry, preview/export surfaces.
**Current behavior:** structural validation is strong, but 69 motion warnings remain and blanket production-ready language is broader than evidence.
**Expected behavior:** each resource shows **Validated**, **Beta**, **Demo** or **Concept**, with framework/export/accessibility evidence.
**Severity:** High.
**Backend dependency:** registry validation/provenance fields, not a new service.
**Priority:** P0 (F-004, F-014, F-018).

Acceptance criteria:

1. Launch resources have a recorded review scope and date.
2. Example data and unavailable service dependencies are visible before export.
3. Preview and exported code match the selected variant/customization.

## Route-level improvements

| Affected module / source | Current behavior | Expected behavior | Severity | Backend dependency | Priority |
|---|---|---|---|---|---|
| Login/onboarding — `platform/account.js`, `index.html`, `lab.js` | Login is clear, but the boot sequence may cover a returning user's deep link; the wordmark label is 10 px. | First-run-only, dismissible intro; preserve the requested route; 11–12 px minimum functional microcopy. | Medium | Optional onboarding preference | P1 (F-013/F-017) |
| Dashboard — `platform/workspace.js` | Honest local metrics and good empty states, but “cloud accounts” copy is stale. | Unified status card with last local save, last account upload and backup action. | High | Sync-capability/status | P0 (F-001/F-016) |
| Projects — `platform/workspace.js`, `platform/creator.js` | Component projects and website/funnel projects use the same noun. | “Component workspaces” versus “Websites & funnels,” or one canonical project list. | High | Canonical project index | P0 (F-005) |
| Components — `platform/library.js`, `app.js` | Strong search/filter/preview; inactive legacy detail dialog leaks into accessibility tree. | One detail experience; inactive dialogs `hidden`/`inert`; readiness and example-data badges. | High | Registry readiness metadata | P0 (F-002/F-004/F-015) |
| AI Studio / Ask Codely — `platform/studio.js`, `app.js` | Deterministic/provider modes are honest; history/memory is local. | Project scope, visible context/provenance, explicit local/account retention, retry/cancel/error recovery. | Medium | AI conversation/history and usage APIs | P1 (F-009/F-010) |
| Creator — `platform/creator.js` | Functional local editing and explicit account copies; forms/adapters are constrained. | Storage badge always visible; unsupported forms/targets shown before export; preserve conflict UX. | High | Existing project API, form/adapter capability registry | P0 beta gate |
| Playground/Remix — workspace/lab code | Useful local workflows; save destination/freshness can be unclear. | “Saved locally at …” plus explicit project/account destination. | Medium | Optional project draft API | P1 (F-016) |
| Platform pages — `app.js` | Manual instructions are useful but grouped under “Platforms.” | “Platform guides” with Manual / Source export / Unsupported labels. | Medium | Compatibility evidence | P1 (F-006) |
| Share — `platform/workspace.js` | Self-contained or IDs-only links copied immediately. | Confirmation discloses embedded content, access and size; durable sharing stays unavailable. | High | Optional signed sharing API | P1 (F-007) |
| Account/admin — `platform/account.js` | Real functionality; access request sounds partially automated. | Call process “manual access review”; introduce billing only with verified entitlement data. | High | Entitlement read model | P0 copy (F-011) |
| Settings — `platform/workspace.js` | Good local import/export and destructive confirmation. | Separate Device data, Account projects, and Future sync; include last backup time. | High | Status/preferences APIs | P0 (F-001/F-008) |
| Experimental tools/C2050 | Concepts and demos are internally distinguished. | Keep under Experimental with explicit Demo/Prompt/Implementation labels. | Medium | Registry status only | P1 |

## State-system improvements

1. **Global connection strip:** online, offline, reconnecting, session expired and service degraded. Preserve local edits.
2. **Persistent save chip:** unsaved, saved locally, uploading, saved to account, conflict and failed.
3. **Capability-aware empty state:** explain what can be done locally when a backend is unavailable.
4. **Recoverable error panel:** concise cause, retry, keep-local-copy and diagnostics reference.
5. **Permission denied:** name the missing permission without exposing another user's data.
6. **Accessible overlays:** use `hidden`/`inert`, trap focus only when open, restore focus on close, and prevent offscreen controls from entering the accessibility tree.

## Deferred until contracts exist

- Cross-device favorites, collections, brand profiles and settings.
- Durable AI conversations and generation history.
- Client feedback, approvals and public previews.
- Team collaboration and shared workspaces.
- Billing, invoices or automated subscription verification.
- Hosted form/lead collection.
- Native third-party publishing integrations.

These items must remain hidden or explicitly unavailable; do not simulate success.
