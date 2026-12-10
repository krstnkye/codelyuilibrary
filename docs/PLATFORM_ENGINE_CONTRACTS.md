# Codely universal platform engine contracts

Version: Milestone 2 / project schema 1
Implementation commit: `1c96a36`
Owner: Development Agent 01

These are reusable internal modules. They add no public page and do not replace Agent 02's product UI.

## Browser module order

When Agent 02 integrates these engines, load them in the core-module section in this order:

1. `core/project.js`
2. `core/smart-block.js`
3. `core/compatibility.js`
4. `core/project-state.js`
5. Existing `core/brand.js` and `core/zip.js`
6. `core/project-compiler.js`
7. `core/quality.js`

The modules expose `CodelyProject`, `CodelySmartBlock`, `CodelyCompatibility`, `CodelyProjectState`, `CodelyProjectCompiler`, and `CodelyQuality`. Node tests use the same files through `require()`.

## Universal Project Engine

Authority: `core/project.js` and `schemas/project.schema.json`.

Schema version 1 supports pages, page layouts, Smart Block instances, content, design/layout/responsive/motion properties, editable paths, design systems, assets, dependencies, forms, funnel steps and product settings. Server ownership and revision metadata remain outside the public configuration.

- `normalize(project)` returns a bounded canonical copy or throws `ProjectValidationError`.
- `validate(project)` returns `{ok, value, errors}`.
- `migrate(localProject)` converts the existing local project/item shape additively. Custom code is preserved as a `codely/code-bundle` asset; callers must keep the local record until remote creation succeeds.
- `blank(name, pageId)` creates a minimal website configuration.

Do not reinterpret schema version 1 fields. Add a migration before changing stored meaning.

## Smart Block Engine

Authority: `core/smart-block.js` and `schemas/smart-block.schema.json`.

A definition declares content, design, layout, responsive and motion property specifications; editable paths; variants; dependencies; compatibility; renderers; export adapters; and validation requirements. The serializable metadata excludes runtime functions; use `CodelySmartBlock.metadata(definition)` before schema validation or registry publication.

`createRegistry(definitions)` returns:

- `get(id)` / `all()`
- `instantiate(resourceId, blockId, values)` — validates supported properties and supplies defaults.
- `validate(block)` — refuses unknown or unsupported properties.
- `render(block, context)` — invokes approved renderer code only. Project strings are data and are never evaluated as JavaScript.

Four working definitions and complete website/funnel fixtures live in `examples/platform-engine-example.js`. They cover navigation, gradient hero, call-to-action and forms.

## Compatibility Engine

Authority: `core/compatibility.js`.

`audit(project, registry, options)` returns `{ok, project, findings}`. Findings have `severity`, `code`, `path`, `message`, and compatible `alternatives` when available.

Current checks cover canonical validation, approved Smart Blocks, supported project types, duplicate/invalid page slugs, missing assets/forms/pages/steps, internal navigation, dependency versions, fixed-layout risk, funnel cycles and reachability, confirmation pages, and authorized form endpoint IDs. A result guarantees only these supported checks; it does not promise arbitrary third-party code is compatible.

## Structured Editing and Time Machine

Authority: `core/project-state.js`.

`create(project, {revision, validate})` returns a bounded local state engine:

- `propose(changes, expectedRevision)` creates a non-mutating before/after proposal.
- `accept(proposal, label)` accepts only an untampered pending proposal at the current revision.
- `reject(proposal)` discards it.
- `undo()` / `redo()` create new monotonic local revisions.
- `snapshot(label)`, `project()`, `revision()`, `history()` expose safe copies.

Changes are scoped `set` operations targeting a project, page or block. Block edits are limited to that definition's `editable` paths. Server saves still send the current `baseRevision`; a `409 revision_conflict` must be shown to the user, never force-overwritten.

## Universal Design Compiler

Authority: `core/project-compiler.js`.

- `compile(project, registry, options)` validates compatibility and returns `{project, files, manifest, findings, zip}`.
- `preview(project, pageId, registry, options)` uses the same block renderers and returns `{html, css, js}` for the existing sandbox.
- `verify(files)` checks the supported export package.

The Blueprint package contains standalone multipage HTML, shared CSS/JavaScript, canonical `project.json`, `design-tokens.json`, `design-tokens.css`, `DESIGN.md`, `DEPENDENCIES.md`, `blueprint.json`, and ZIP bytes. ZIP time defaults to a fixed value for deterministic output.

Only the HTML adapter is implemented for canonical projects. React/Next.js component converters remain separate and must not be advertised as complete-project adapters.

## Funnel and form contract

`project.funnel` contains an `entryStepId` and ordered step records `{id, pageId, nextStepId}`. Every reference is validated, and the primary path must not cycle.

Forms define typed fields, browser validation, privacy metadata and submission mode:

- `mode: "none"` is display-only. Exported JavaScript prevents submission and explicitly states that no information was sent.
- `mode: "endpoint"` stores only an authorized `endpointId`, never a URL, key or secret. Compilation fails unless that ID is supplied in `authorizedEndpoints`. The standalone package still discloses that hosted handling is required; no lead storage service is implemented in this milestone.

## Persistence API addition

The existing authenticated project API now also supports:

`POST /api/projects/:id/duplicate` with `{baseRevision, name?}` → `201 {project}`.

The copy receives a new server ID and revision 1. Cross-tenant IDs still return 404, and writes still require same-origin CSRF validation.

## Verified workflow

`tests/platform-engines.test.js` and the browser suite prove the requested offline path: create a website, attach a design system, compose Smart Blocks, patch text/colour/gradient/motion, accept and undo/redo edits, save/reopen/restore/duplicate revisions, preview through the sandbox contract, export standalone source and Blueprint ZIP, serve the output independently, and validate a three-page funnel.

The exported form browser test confirms no POST occurs and no success is simulated without hosted infrastructure.

## Project Quality Engine

Authority: `core/quality.js`.

`audit(project, registry, options)` returns `{ok, project, findings, counts}`. It validates the canonical project, runs the Compatibility Engine, compiles when no compiled package is supplied, and checks the complete export. Findings contain `severity`, `code`, `certainty`, `scope`, `message`, and `recommendation`.

- `certainty: "measured"` means the engine found the issue directly in configuration or generated source.
- `certainty: "heuristic"` means source suggests a risk that needs a rendered browser check.
- `ok` is false only when at least one error exists; informational disclosures such as display-only forms remain visible without blocking export.

Current deterministic checks cover supported project adapters, compatibility, required export files, compiler verification, internal and JavaScript links, exactly one `h1` per exported page, heading-level skips, accessible form labels, declared token contrast, reduced-motion CSS and likely 360px overflow. Complete-project adapters other than standalone HTML are rejected until implemented and verified.

Agent 02 should run this contract before exposing the final download action. The UI may group or filter findings, but must preserve codes, severity and certainty.
