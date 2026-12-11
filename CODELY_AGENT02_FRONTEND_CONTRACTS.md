# Codely Agent 02 frontend contracts

Updated: 2026-12-11
Authority: frontend consumer contract; backend authority remains with Agent 01.

## Truthful capability states

Every visible action must use one of these states:

- **Available:** the action performs its stated function and the resulting artifact can be inspected.
- **Local:** deterministic browser functionality whose data stays on this device.
- **Provider required:** enabled only after `/api/ai/status` confirms a server-side provider.
- **Integration required:** disabled and names the missing contract.
- **Unsupported:** absent from actionable controls and listed only as a limitation.

Success copy is shown only after the corresponding local file, server response or saved revision exists.

## Preview and export consistency

- Component and Creator previews run through `CodelySandbox` or `CX.stage()` without `allow-same-origin`.
- The previewed configuration is the configuration passed to export. No separate decorative preview state may be substituted.
- Component formats are advertised only when `core/convert.js` produces actual output.
- Complete-project source is advertised only when `CodelyProjectCompiler` returns a valid manifest and `CodelyQuality.audit()` has no blocking error.
- Heuristic Quality findings remain labelled as risks; they are not presented as measured browser failures.
- Missing dependencies and unsupported platform targets remain visible before download.

## Creator local and account state

- Existing local projects remain under `codely-ws-v1` and are never deleted or silently migrated.
- Account sync is explicit. Creation stores only `{serverId, revision, syncedAt}` beside the local record.
- Remote saves send `baseRevision`.
- `409 revision_conflict` presents **Reload account copy** and **Duplicate my local draft**. Neither path destroys the unselected complete project.
- Imports and conflict duplication are additive.
- Recovery snapshots stay bounded and are cleared only by explicit save or discard.
- The implemented two-browser acceptance lives in `tests/e2e.js` at Agent 02 checkpoint `7df56f5`; expected HTTP `409` resource-console messages are scoped out only for the tested save endpoint while unexpected console errors still fail the suite.

## AI Studio and Vibe

- Deterministic results are labelled **Demo mode** or **Local**.
- Provider-generated results display the provider identity returned by the server; the browser never invents it.
- Cancellation aborts the current request and does not save a successful history item.
- Retry reuses reviewed input and shows a recoverable error if the provider remains unavailable.
- Tool/resource provenance comes only from approved registry IDs.
- Hosted-AI controls stay unavailable when `/api/ai/status` reports no provider.
- Portable Markdown is an implementation brief, not an Agent Pack.

## Agent Pack readiness

The frontend may enable package generation only when the backend returns a versioned manifest containing:

- project reference and revision;
- selected approved resource IDs;
- generated path, type, byte size and content hash for every file;
- dependency and compatibility disclosures;
- unsupported capabilities;
- a real downloadable archive reference.

The package review separates **implementation**, **specification**, **instruction**, **configuration** and **asset** files. Download remains disabled if the archive or manifest is absent, stale or invalid.

## Client workspace

Consume `docs/CLIENT_WORKSPACE_CONTRACTS.md`. Preview tokens are private capabilities, shown once, and never stored in browser project content. Feedback and approval display their exact project revision. Revoked or expired links never fall back to a public project view.

## Accessibility and responsive behavior

- One `<h1>` per routed page; controls have visible labels or accessible names.
- Toggle state uses `aria-pressed`; tabs use the established tab contract.
- Keyboard navigation, focus visibility, 360px layout and all three themes are required browser gates.
- Motion respects `prefers-reduced-motion` and `html[data-motion=reduce]`.
- Color and type continue to use the existing Codely tokens and approved brand identity.
