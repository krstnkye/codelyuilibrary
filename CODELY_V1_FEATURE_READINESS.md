# Codely V1 feature readiness

**Decision baseline:** `36eead418027e473573005b5e1c67e7e112e77a8`
**Launch rule:** quality and truthfulness outrank catalog breadth.

> Historical snapshot. The authoritative current matrix is `CODELY_V1_FEATURE_READINESS_MATRIX.md`. Accessibility is integrated as `7ce1449`/`15debf2` and reduced the component audit from 69 warnings to zero; pre-launch corrections are tracked separately until integrated.

## Include in V1

| Feature / source | Actual readiness | Launch condition | Severity if mislabeled | Backend dependency | Priority |
|---|---|---|---|---|---|
| Member/admin authentication — `platform/account.js`, `server/auth.js` | Fully functional with current repository storage. | Preserve security behavior during Agent 01 persistence migration; add session-expired UX. | Critical | Identity repository | P0 |
| Account profile and manual access administration | Functional. | Describe manual review accurately; do not imply billing automation. | High | Entitlement read model | P0 (F-011) |
| Component discovery/search/filter/detail | Functional with bounded validation. | Replace blanket production-ready claim; gate launch resources by evidence; fix inactive-dialog semantics. | High | Registry readiness fields | P0 (F-002/F-004/F-018) |
| Playground and local draft | Functional/device-local. | Show local save state and backup path. | Medium | None | P1 |
| Portable Prompt Library | Functional. | Keep native-integration disclaimer and provenance/version metadata. | Medium | Prompt registry | P1 |
| Local workspace export/import | Functional/device-local. | Correct Settings account/sync copy; verify import migration/versioning. | High | None for V1 | P0 (F-001) |
| About, Learn, truthful Pricing | Functional/informational. | Ensure feature labels match this readiness table. | Medium | None | P1 |

## Release as Beta

| Feature / source | Current behavior | Beta label must say | Severity | Backend dependency | Priority |
|---|---|---|---|---|---|
| Website/Funnel Creator | Local-first editor, recovery, compiler, quality checks, explicit account project copies and ZIP export. | Forms and some platform adapters are not connected; account copies are explicit, not full sync. | High | Existing project API; future form/adapters | P0 gate |
| AI Studio | Deterministic workflow plus optional server AI; local history. | Provider availability, provenance, usage and persistence scope. | High | AI provider/history contracts | P1 |
| Ask Codely | Local helper or optional hosted provider; browser memory. | Whether response is deterministic or provider-generated; memory is local. | High | Conversation/history API | P1 |
| Remix | Local customization and export. | Supported properties/targets and preview/export validation scope. | Medium | Registry metadata | P1 |
| Brand kits | Device-local reusable design values. | Stored on this device; embedded-logo limit; no Brand Vault sync. | Medium | Brand profile/asset APIs | P1 |
| Accessibility checker / Code Doctor | Deterministic findings, not certification. | Rules covered and manual review required. | High | None | P1 |
| Platform guides | Manual guidance only. | No native connection or one-click publish. | High | Compatibility evidence | P0 label (F-006) |
| Codely Vibe / portable agent instructions | Useful local specifications/prompts. | Portable/manual output; distinguish code, specs and instructions. | High | Agent Pack engine/UI contract | P1 |

## Keep Experimental

| Feature | Reason | User-facing label | Dependency / priority |
|---|---|---|---|
| Codely 2050 | Mix of live demos, concepts and prompts. | Experimental · Demo / Concept / Prompt per item. | Resource status metadata, P1 |
| Immersive/showcase surfaces | Representative creative demos, not all export targets proven. | Experimental preview. | Performance/a11y sampling, P2 |
| Background/gradient/design-system tools outside canonical Creator | Controls are distributed and project integration is inconsistent. | Experimental unless the change updates preview and export. | Canonical project/compiler integration, P1 |

## Hide until fully functional

| Feature / source | Current behavior | Expected behavior | Severity | Backend dependency | Priority |
|---|---|---|---|---|---|
| Full Agent Pack workspace | Engine primitives exist; complete inspect/download UI is not a primary validated workflow. | Valid archive, file inspection, package manifest and accurate tool instructions. | High | Agent Pack generation/export contract | P1 |
| Professional/client workspace | Backend foundation only; frontend workflow incomplete. | Tenant-safe clients, briefs, feedback, approvals, previews and handoff. | Critical | Client workspace authorization/persistence | Post-V1 |
| Team sharing/collaboration | Not implemented. | Role-based shared project state and conflict handling. | Critical | Tenant/role model | Post-V1 |
| Full cloud workspace sync | Only Creator account project copies exist. | Cross-device sync for canonical records with conflicts/recovery. | Critical | Centralized workspace persistence | Post-V1 |
| Native platform integrations/publishing | Manual guidance only. | Verified OAuth/API integration, status and rollback. | Critical | Per-platform authorized adapters | Post-V1 |
| Hosted form submissions/leads | Preview forms intentionally disabled. | Consent-aware submissions, validation, ownership and delivery. | Critical | Form/lead service | Post-V1 |
| Billing/invoices/automated subscription | Manual access duration only. | Verified provider events and entitlement state. | Critical | Billing + entitlement services | Post-V1 unless required |

## Defer after launch

- Centralized notification and activity feeds.
- Durable AI conversation search/rename/delete.
- Multiple client Brand Vault profiles with private assets.
- Public/client previews, feedback and approvals.
- Application starter kits presented as full-stack products.
- Automated third-party deployment.

## Launch gates

1. Resolve F-001 through F-005 and F-011 from `CODELY_FRONTEND_FUNCTIONALITY_AUDIT.md`.
2. Integrate and independently verify the zero-warning accessibility contribution; keep readiness claims scoped to actual evidence.
3. Complete a category/target sampling plan; structural registry validation alone is insufficient.
4. Verify auth and project isolation after the centralized persistence change.
5. Test local recovery, explicit account upload, conflict duplication and ZIP contents from a clean installation.
6. Test desktop, tablet, mobile, keyboard, reduced motion, light/dark themes and inactive overlay semantics.
7. Review every V1 marketing statement against this table.

## Current recommendation

Launch a focused members-only V1 around verified component discovery, local Playground/export, portable prompts and the beta Creator. Keep AI optional and explicit. Do not market global cloud sync, native platform integrations, professional collaboration, hosted forms or billing until their real contracts and failure states are implemented.
