# Codely pre-launch frontend functionality audit

**Audit date:** 2026-12-13 (Asia/Manila)
**Audited commit:** `36eead418027e473573005b5e1c67e7e112e77a8`
**Branch:** `codex/agent02-prelaunch-frontend-audit` (read-only product audit)
**Runtime:** `npm start`, port 8080, isolated synthetic data, hosted AI disabled
**Scope:** visible product surfaces, route actions, local persistence, account transport, exports, responsive behavior, and accessibility semantics. This is not a security penetration test or a complete manual review of all 809 component recipes.

> Historical evidence note: the findings below describe the audited `36eead4` master. Accessibility is integrated in master as `7ce1449`/`15debf2` and resolves the 69 component warnings (current audit: 809 components, 0 errors, 0 warnings). The pre-launch correction `7b1f415` corrects F-001, F-002 and manual-platform labeling on its contribution branch; that correction remains pending master integration and independent acceptance.

## Classification key

- **Fully functional:** the visible workflow completed locally and its implementation is present.
- **Partially functional:** a useful workflow exists, but a stated dependency or important state is incomplete.
- **Device-local:** functional but persisted only in the current browser/device unless explicitly exported.
- **Demonstration only:** intentionally illustrative and not an application service.
- **Placeholder:** visible future capability without implementation.
- **Broken:** visible behavior contradicts or prevents the intended workflow.
- **Not implemented:** no user-facing implementation exists.

## Module and action inventory

| Module / visible actions | Classification | Actual source | Verified current behavior | Expected launch behavior |
|---|---|---|---|---|
| Sign-in, admin sign-in, sign-out, session | Fully functional | `platform/account.js`, `server/auth.js` | Real cookie session, CSRF, throttling and account lock handling; invalid credentials fail honestly. | Keep; add a deliberate session-expired state rather than only redirecting. |
| Access request / first password | Partially functional | `platform/account.js`, `server/auth.js` | Creates a pending request; an administrator manually confirms access and supplies a temporary password. No billing verification is connected. | Label as manual approval; never imply automatic payment matching. |
| Account profile, avatar, password | Fully functional | `platform/account.js`, `server/auth.js` | Profile name/avatar and password are API-backed. Email is immutable. | Keep; move binary assets to an asset service before broad launch. |
| Admin user management | Fully functional for current file-backed deployment | `platform/account.js`, `server/auth.js` | Search, create, approve, suspend, reset and access-duration controls use real APIs. | Keep admin-only; migrate storage atomically with Agent 01's persistence plan. |
| Homepage / primary calls to action | Partially functional | `platform/studio.js`, `platform/shell.js` | Routes are real, but the blanket “production-ready” wording exceeds the per-component evidence available for all 809 recipes. | Use verified/readiness labels at resource level. |
| Global navigation, search, command menu | Partially functional | `platform/shell.js`, `index.html`, `app.js` | Routes and search work, but the sidebar exposes 30+ destinations, duplicate classic/current tools and platform names that can imply native integration. | Reduce to task-led groups; label platform pages “installation guides.” |
| Dashboard | Device-local | `platform/workspace.js`, `core/store.js` | Counts and recents are derived from actual local records; empty states are honest. | Show a single storage/sync status and distinguish local workspace from account projects. |
| Components / sections / templates / animations | Partially functional | `platform/library.js`, `platform/shell.js`, `data/component-registry.json` | Search, filters, previews, favorites and open/download actions work from the registry. Registry audit: 809 components, 0 errors, 69 reduced-motion warnings. | Launch only with visible verification and motion/readiness metadata. |
| Component detail / customization drawer | Partially functional | `index.html`, `app.js`, `core/convert.js` | Accent, platform output, copy, remix, share and save exist. The closed legacy dialog remains in the accessibility tree and its controls can be discoverable when inactive. | Add correct hidden/inert semantics and verify generated output per target. |
| Favorites | Device-local | `platform/workspace.js`, `core/store.js` | Real browser-local stars; can create a local collection. | Sync only after a versioned account workspace contract exists. |
| Collections | Device-local | `platform/workspace.js`, `core/store.js` | Local create/rename/delete and registry-ID sharing work. “Shareable” is a local flag; the link does not create a server record. | Rename to “copy link” and state link contents/access requirements. |
| Generic workspace projects | Device-local | `platform/workspace.js`, `core/store.js` | Local components, versions, brand-kit application, self-contained share links and ZIP export work. | Clarify this is a component workspace, not the canonical website/funnel project system. |
| Playground | Device-local | `platform/workspace.js`, `core/store.js`, `core/sandbox.js` | HTML/CSS/JS editing, isolated preview, local draft, copy/download and project save work. | Add explicit save destination and freshness indicator. |
| Remix | Device-local | `lab.js`, `app.js` | Customization and local export work for supported recipes. | Keep beta until preview/export parity is sampled across categories. |
| Accessibility Check / Code Doctor / Checker | Partially functional | `platform/workspace.js`, `app.js`, `core/sandbox.js` | Deterministic checks run in isolation and report findings; they are not a WCAG certification. | Label rules covered and limitations on each report. |
| AI Studio | Partially functional | `platform/studio.js`, `core/ai.js`, `server/ai-provider.js` | Deterministic resource workflow remains useful without AI; optional server provider is reported honestly. History is local. | Keep beta; provide durable project-scoped history only when the API exists. |
| Ask Codely | Partially functional | `app.js`, `core/agent-client.js`, `serve.js` | Local helper is clearly labeled when no provider exists; hosted requests go through the server. Memory is browser-local. | Keep beta; add conversation lifecycle and account-scoped retention controls before claiming persistence. |
| Prompt Library | Fully functional as portable instructions | `platform/prompts.js`, `data/prompts.json` | Fill, copy and Markdown export work and explicitly disclaim native coding-agent connections. | Keep with provenance/version metadata. |
| Website / Funnel Creator | Partially functional | `platform/creator.js`, `core/creator.js`, `core/project-compiler.js` | Project editing, page/section operations, compiler/quality checks, local recovery and ZIP export exist. Preview forms are intentionally disabled. | Keep beta; disclose unsupported forms/adapters and consolidate project terminology. |
| Creator account copy sync | Partially functional | `platform/creator.js`, `core/project-sync.js`, `server/projects.js` | Explicit upload/open/save, revision conflicts, duplication and owner checks exist. It is not background sync for the whole workspace. | Call it “account project copy” until cross-device synchronization is complete. |
| Brand kits | Device-local | `platform/workspace.js`, `core/store.js` | Colors, fonts, radius and a small embedded logo are reusable in local workspace projects. | Add account Brand Vault only through the approved API; introduce asset storage for logos. |
| Design systems / Background Maker / Gradient Maker | Partially functional / not consistently dedicated | `lab.js`, `app.js`, `core/creator.js` | Design controls and presets exist across Creator/lab surfaces; dedicated unified project integration is incomplete. | Include only the controls that update preview and export; hide duplicated/decorative entry points. |
| Platform pages | Fully functional as guidance only | `app.js`, `core/compatibility.js` | Systeme.io, HighLevel, WordPress, Wix, Shopify, Webflow, Squarespace, ClickFunnels and Kartra pages provide copy/paste guidance, not native connections. | Rename the navigation group “Platform guides” and show verified compatibility levels. |
| Codely Vibe / portable agent guidance | Partially functional | `platform/prompts.js`, `core/ai-agent.js`, `core/agent-pack.js` | Structured local instructions exist; backend pack generation exists but the complete inspection/download UI is not a primary finished workflow. | Beta; separate instructions/specifications from implementation files. |
| Agent Packs | Backend capability; frontend not implemented as complete workflow | `core/agent-pack.js`, `server/*` | Package primitives/tests exist, but a complete user-facing selection, inspection and download flow is not launch-ready. | Hide primary promotion until a valid archive can be inspected and downloaded. |
| Codely 2050 / immersive gallery | Demonstration and prompt concepts | `core/c2050.js`, `app.js` | Code distinguishes live demos from concepts/prompts. | Keep as Experimental; never present concepts as export-ready implementations. |
| Professional/client workspace | Backend foundation; frontend not implemented | `server/client-workspaces.js`, `core/client-workspace.js` | Contracts/services exist; complete clients, briefs, approvals and handoff UI is absent. | Hide from V1 navigation until authorization and end-to-end UX are validated. |
| About | Fully functional | `platform/studio.js` | Founder identity, story, mission, values, promise and audiences are present without private account details. | Keep. |
| Pricing | Informational | `platform/studio.js` | Current features are described as free; future paid/cloud features have no invented price. | Keep only if all included feature labels match readiness. |
| Settings / workspace backup | Partially functional; one broken truth state | `platform/workspace.js`, `core/store.js` | Theme, motion, local JSON export/import and clear-data work. “Sign-in, cloud sync and team sharing: Coming Soon” incorrectly includes sign-in and ignores Creator account copies. | Correct copy and show separate Local, Account copy and Cloud sync states. |
| Share links | Partially functional | `platform/workspace.js` | Project links embed a read-only code copy in the URL; collection links contain registry IDs. Nothing is uploaded. Links still require access to the application. | Explain payload/privacy/size/access before copying; do not call them public previews. |
| Recipe examples (checkout, chat, activity, notifications) | Demonstration only | `data/recipes-*.js`, generated `data/component-registry.json` | Fictional names, prices, activity and “payment successful (demo)” live inside isolated component demos, not account data. | Add a consistent “Example data” badge in previews/exports documentation. |

## Prioritized findings

Every finding below records the affected module, source, current and expected behavior, severity, backend dependency and implementation priority.

| ID | Affected module / source | Current behavior | Expected behavior | Severity | Backend dependency | Priority |
|---|---|---|---|---|---|---|
| F-001 | Settings and Dashboard — `platform/workspace.js:1-12,510-541` | Settings says sign-in is “Coming Soon”; Dashboard says all cloud accounts/sync are coming soon, while real sign-in and explicit Creator account copies already exist. | One truthful storage panel: local workspace, explicit account project copies, and unavailable full cloud sync shown separately. | High | Read-only sync-capability/status contract | P0 before V1 copy freeze |
| F-002 | Legacy dialogs — `index.html`, `app.js:844-942`, `style.css:169-173` | Closed component, AI and boot dialogs appear in the accessibility tree; translated-offscreen UI is not consistently `hidden`, `aria-hidden` or `inert`. | Inactive surfaces removed from focus and accessibility trees; opening restores semantics and focus. | High | None | P0 |
| F-003 | Navigation — `platform/shell.js:390-470` | 30+ destinations, duplicate classic/current tools and nine platform names compete in one sidebar. | Task-led navigation with progressive disclosure and a searchable “All tools” surface. | High | Optional capability registry | P0 |
| F-004 | Resource claims — `platform/studio.js`, `platform/library.js`, component registry | “Production-ready” is applied broadly although the registry audit still has 69 motion warnings and only bounded validation evidence. | Per-resource states: validated, beta, demo, conceptual; no blanket claim. | High | Registry validation/readiness fields | P0 |
| F-005 | Project workspace — `platform/workspace.js`, `platform/creator.js`, `core/project-sync.js` | Two project models (“Projects” and Creator projects) have different storage and sync behavior without a clear distinction. | Name the local component workspace explicitly and make Creator the canonical website/funnel project path. | High | Canonical project identity/type mapping | P0 |
| F-006 | Platform compatibility — `app.js`, `core/compatibility.js` | Platform names in primary navigation can be interpreted as integrations, although pages are manual guidance. | Label as installation guides and show verified/manual/unsupported adapters. | Medium | Compatibility registry evidence | P1 |
| F-007 | Collections share — `platform/workspace.js:382-405` | Share sets a local `public` flag and copies an IDs-only URL; it does not publish a collection or explain access requirements. | “Copy collection link” with disclosure; server sharing only after authorization exists. | Medium | None for truthful link; sharing API for durable access | P1 |
| F-008 | Workspace persistence — `core/store.js`, `platform/workspace.js` | Projects, favorites, collections, brand kits, preferences and AI results are browser-local. Backup is manual. | Persistent account workspace with versioned sync, conflict UI and local recovery. | High | Agent 01 centralized workspace persistence | P1 after canonical schema |
| F-009 | AI history/memory — `core/store.js`, `core/agent-memory.js`, `app.js` | Conversations/generations are local and can disappear with browser data. | Explicit local/account retention selector, search/delete/export and project-scoped context. | Medium | AI conversation/history API and retention policy | P1 |
| F-010 | Session/network states — `platform/account.js`, `platform/shell.js` | Authentication errors are clear, but there is no unified offline, reconnecting, expired-session or degraded-service banner. | Global network/session state with recoverable retry and unsaved-work protection. | High | Session freshness and health endpoints | P1 |
| F-011 | Manual subscription/access — `platform/account.js:205-240`, `server/auth.js` | Copy can sound like payment matching; actual process is manual admin approval and access duration. | State “request manual access review”; only show billing status from a verified entitlement source. | High | Entitlement/billing read model; no payment service required for manual V1 | P0 copy, P2 automation |
| F-012 | Preview/export images — `platform/shell.js`, `core/convert.js` | Preview replaces `{{IMG}}` with a data URI, while some exports use placeholders/example URLs requiring replacement. | Export manifest explicitly lists required assets; user-supplied assets preserved consistently. | Medium | Asset manifest/upload contract | P1 |
| F-013 | Mobile first load — `index.html`, `lab.js`, `style.css` | Boot sequence can cover the requested authenticated route after reload; the 390 px layout itself had no horizontal overflow. | Intro is first-run/dismissible only and never blocks returning users or deep links. | Medium | Optional account onboarding flag | P1 |
| F-014 | Reduced motion — `data/recipes-1.js` through `data/recipes-15.js`, factory audit | 69 component-level warnings remain at this master commit. | Remediate each authoritative recipe appropriately; regenerate registry; preserve essential content. | High | None | P0 for affected launch resources |
| F-015 | Demo data distinction — `data/recipes-*.js` | Fictional activity, people, prices and notifications are legitimate examples but can resemble live application data in preview. | Persistent “Example component data” labeling and export notes. | Medium | Registry `dataMode` metadata | P1 |
| F-016 | Global save/sync feedback — `platform/workspace.js`, `platform/creator.js` | Creator has detailed sync states, but local workspace actions rely mostly on toasts and do not show last saved/backup time. | Persistent status per surface: unsaved, saved locally, uploading, synced, conflict, failed. | Medium | Workspace revision/status API for cloud states | P1 |
| F-017 | Login microcopy legibility — `platform.css` / rendered `a.cx-logo > div > small` | Impeccable detected functional “UI LIBRARY” text at 10 px on the mobile login page. | Minimum 11–12 px for functional brand label. | Low | None | P2 |
| F-018 | Registry/runtime scope — generated registry and runtime data | 809 recipes pass structural validation, but this does not prove every interaction, accessibility outcome or export target. | Publish bounded review criteria and sample every launch category/adapter before claiming verification. | High | Validation evidence/provenance schema | P0 launch gate |

## Frontend-state inventory

| State | Present | Gap | Finding |
|---|---|---|---|
| Loading | Account/admin, AI provider and async operations have local loaders. | No consistent skeleton/timeout language across all account-backed surfaces. | F-010 |
| Empty | Dashboard, projects, collections, favorites and AI history have useful empty states. | Canonical “what is local vs account” next step is inconsistent. | F-001/F-005 |
| Error | Auth, storage limits, broken share links and AI failures are handled. | No common error boundary or correlation/help reference. | F-010 |
| Offline | Static/local tools continue where cached. | No global offline/degraded indicator or queue disclosure. | F-010 |
| Saving | Creator exposes detailed states. | Generic workspace has transient toasts only. | F-016 |
| Synchronization | Creator explicit account copy supports conflicts/ownership. | No whole-workspace sync; Settings copy is stale. | F-001/F-008 |
| Session expiration | Protected API returns 401 and auth gate exists. | No user-friendly preservation/re-auth flow demonstrated. | F-010 |
| Permission denied | Admin/member routes are separated. | Client/project-level denial UX needs validation with future DB authorization. | F-010 |
| Mobile | 390 px dashboard had no horizontal overflow; auth/boot sequence reflow. | Sidebar volume and first-load intro obstruct the task; representative complex editors need continued manual coverage. | F-003/F-013 |
| Accessible feedback | Live regions, focus targets and labels exist in modern platform code. | Inactive legacy dialogs remain exposed; component motion warnings remain. | F-002/F-014 |

## Validation evidence

- `npm test`: **124/124 passed** on the audited commit.
- `npm run components:audit`: **809 components, 0 errors, 69 warnings**.
- Browser route/action smoke test: authenticated synthetic member, desktop and 390 × 844 mobile.
- Mobile dashboard: document width **390/390 px**, no horizontal overflow.
- Impeccable rendered login scan: one primary warning (10 px functional text) and one advisory decorative grid finding.
- Accessibility-tree inspection exposed inactive legacy dialogs on ordinary routes.
- No founder accounts, real projects, private data, production services or external AI providers were used.

## Product-quality scorecard (0–4)

| Dimension | Score | Evidence |
|---|---:|---|
| Accessibility | 2.5 | Strong modern labels/focus patterns, but inactive legacy dialogs and 69 recipe motion warnings remain. |
| Performance | 2.5 | Dependency-light runtime, but a large registry/legacy surface is loaded into one application. |
| Theming | 3.5 | Dark/light/midnight and motion preferences are implemented and persistent locally. |
| Responsive | 3.0 | Representative mobile pages fit without overflow; complex tools and navigation still need broader device testing. |
| Implementation integrity | 2.5 | Many real workflows and honest limitations; persistence terminology and blanket readiness claims remain inconsistent. |

No production functionality was changed during this audit.
