# Agent 02 Frontend Reliability Batch Design

## Intent

Make the current Codely frontend more truthful and dependable without beginning another milestone, recreating Agent 01 infrastructure, or depending on unavailable Agent 03 source. The batch reduces misleading UI, completes approved About content, and records the exact gates for later Quality, compiler, sync, AI-3 and Agent Pack integration.

## Goals

- Correct visible claims and navigation that do not match current behavior.
- Preserve all existing Creator, component, prompt, AI Studio, brand and mascot functionality.
- Complete missing About sections using only approved founder and repository facts.
- Add focused regression coverage for every changed user-visible behavior.
- Maintain dark, midnight, light, 360px, keyboard and reduced-motion compatibility.
- Refresh the sanitized transfer package after validation.

## Non-goals

- No backend, schema, API, persistence or compiler changes.
- No account-sync UI until the reconciliation baseline and project-client boundary are approved.
- No Agent Pack generation until Agent 01 publishes a versioned manifest and archive contract.
- No application starter-kit inventory in this batch.
- No redesign of Codely's established visual identity.

## Approaches considered

1. **Reliability first — selected.** Correct known frontend truth defects and finish approved About content. This is independently testable and does not collide with active Agent 01 work.
2. **AI-3 first.** Deferred because Agent 01's AI stabilization branch is active and not integrated; building against the old status contract risks duplicate or stale UI.
3. **Vibe/Agent Pack first.** Deferred because the Agent Pack manifest/archive contract and Agent 03 reconciliation source are unavailable.

## Changes

### Product truth corrections

- Replace the obsolete 473-component metadata statement with the verified 809-record count.
- Remove or relabel the Creator link that claims to open Background & Gradient Maker but currently opens Mascot Studio. Inline Creator gradient controls remain available and unchanged.
- Preserve unsupported source, Blueprint, hosted-form, account-sync and Agent Pack states as explicit limitations; do not add decorative success states.

### About completion

Extend the existing About page in its current design language with:

- **Founder's Letter:** first-person product-purpose copy limited to the approved Kristine Danan / Socials by Tine identity and established creator struggles. It does not add credentials, biography or private information.
- **Development timeline:** product milestones derived from repository evidence—component library foundation, connected creative tools, Creator workflows, AI-era/Vibe context, and current professional infrastructure work. It avoids invented dates, user counts or success claims.
- **Community and feedback:** an honest invitation to use existing support/feedback channels only if an actual route exists. Otherwise it states that a dedicated community feedback workflow is still in development and provides no dead control.

### Integration readiness

- Keep Quality and compiler frontend controls unavailable in this batch because Creator sections still use `resourceId: null` and the engine modules are not loaded in the application entry point.
- Record the required future sequence: approve Smart Block mappings, load engine modules in documented order, use compiler preview for the displayed output, audit the exact compiled package, then enable download only when the report has no blocking error.
- Keep AI-3 usage/tool-progress additions out of this batch until Agent 01's current status/usage contract is integrated and inspected.

## Interaction and visual rules

- Refinement only: inherit existing About and Creator composition, typography, spacing, tokens and mascot usage.
- Operate-mode controls prioritize clarity over decoration.
- New copy wraps at 360px and 200% zoom without fixed text widths.
- Existing lime, violet, charcoal, off-white, Space Grotesk, Inter and JetBrains Mono usage remains unchanged.
- No new motion; all existing reduced-motion behavior remains intact.

## Validation

- Unit regression for any pure behavior added.
- Browser assertions for current component count metadata, corrected Creator navigation, all new About headings/copy, link validity, three themes and 360px overflow.
- Full `npm test`, `npm run check` and `npm run e2e`.
- Impeccable mechanical detector on modified frontend files after the UI is complete.
- Git checkpoint, changed-file record, refreshed source ZIP, patch, manifest, handoff and complete transfer package.

## Continuation after this batch

Reconcile Agent 03 source first. Then consume Agent 01's integrated AI status/usage contract for AI-3 frontend hardening, followed by approved Smart Block/compiler/Quality integration and explicit project-sync conflict UX.
