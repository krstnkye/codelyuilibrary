# Codely Architecture

## Current architecture

Codely is a dependency-free browser application served by a small Node static server. `index.html` provides the application shell, `app.js` owns shared state and routing, and `lab.js` adds the current Home, Explorer, Finder, Playground, and mascot tools. Hash routes keep the app deployable on static hosting.

The editable component source remains in `recipes-*.js`. The Component Factory validates those files and generates:

```text
recipes-*.js
  -> tools/component-factory.js
  -> data/component-registry.json (complete tooling record)
  -> data/runtime-index.js (metadata-only browser index)
  -> data/chunks/<category>.json (source loaded on demand)
```

Component previews run in sandboxed `srcdoc` iframes with scripts allowed but without same-origin access.

## Shared ecosystem contracts

- `data/product-registry.json` is the status and dependency record for the six mandatory products.
- `schemas/product.schema.json` defines the product record shape.
- `schemas/component.schema.json` defines the normalized component record.
- Component IDs are the shared key used by Codely UI, Remix, Playground, favorites, recent history, and future AI retrieval.
- Official components, local remixes, prompts, and generated drafts must remain separate record types.

## Six product boundaries

| Product | Owns | Current boundary |
|---|---|---|
| Codely UI | Discovery, previews, component detail, collections | Browser runtime and generated component index |
| Codely AI | Retrieval, explanation, generation, adaptation | Local rule-based helper only; remote AI requires a server boundary |
| Codely Prompts | Prompt records, builder, exports, collections | Registry and UI not started |
| Codely Remix | Component variations and saved user-owned versions | Local component remix workspace using real generated output |
| Codely Playground | Isolated experimentation and code execution | Sandboxed component and free-code workspaces |
| Component Factory | Drafting, validation, review, publication | Internal CLI and generated reports; not a public admin system |

## Implemented cross-product workflow

```text
Codely UI component
  -> shareable #component/<id>
  -> #remix/<id>
  -> saved local remix or #playground/<id>
  -> copied implementation code
```

The Remix workspace changes the actual exported HTML/CSS, stores up to 50 local remixes, and reuses the same sandboxed renderer as Playground.

## Security boundaries

- Preview code runs in sandboxed iframes without `allow-same-origin`.
- The local server accepts only `GET` and `HEAD`, rejects malformed paths and traversal, hides repository metadata, and returns `nosniff` and no-referrer headers.
- The browser contains no provider secrets.
- A real Codely AI integration requires a server-side API proxy with authentication or rate limits, schema validation, timeouts, and retrieval of only relevant registry records.
- User or AI-generated code remains a draft and must never enter the official registry without Factory review.

## Persistence

The current product UI remains local-first: favorites, recent history, brand settings, Explorer filters, preferences, remixes, and the existing workspace stay in browser storage.

The platform-core branch adds a server-side project foundation without silently migrating that local data: `core/project.js` defines schema version 1, `server/project-store.js` persists tenant-isolated records with fail-closed atomic writes and bounded revision history, and `server/projects.js` exposes authenticated project APIs with CSRF validation and optimistic concurrency. `core/project-sync.js` is an explicit transport only: it owns no storage, confirms the same account around requests, never retries unconfirmed writes and preserves caller-owned local drafts. Archived projects are retained; stale clients cannot overwrite a newer revision. See `docs/PLATFORM_CORE_CHECKPOINT.md` and `CODELY_AGENT01_API_CONTRACTS.md`.

Cross-device sync is not a user-facing capability until the local workspace is explicitly connected to these APIs. Collaboration, shared editing, protected remote Factory access, and durable AI history still require approved retention policies and, before horizontal deployment, a transactional database adapter.

## Scale path

Keep the current stack while the application remains a public read-only library with local tools. Add static thumbnails, indexed search, and virtualized or paginated browsing before substantially increasing the registry. Introduce a backend only for capabilities that genuinely need trust or shared state: AI credentials, accounts, cloud projects, moderation, analytics, or protected administration.

Do not migrate to React, Next.js, or a database solely because the roadmap is large. Migrate only when measured UI complexity, collaboration requirements, or server rendering justify the operational cost.

## Universal platform engines

Milestone 2 adds pure shared engines on `codex/codely-platform-core`: canonical project migration/validation, Smart Block definitions and approved renderers, actionable compatibility auditing, scoped project state edits with recovery, and a deterministic project compiler. These modules are browser/Node UMD code and do not create a second application runtime.

Preview and export use the same Smart Block renderers. Preview output still belongs in the existing opaque-origin sandbox; standalone compilation produces multipage HTML/CSS/JavaScript plus project/design/Blueprint artifacts. The detailed versioned contract and supported limits are in `docs/PLATFORM_ENGINE_CONTRACTS.md`.

`core/quality.js` is the deterministic pre-export gate for canonical projects. It combines compatibility results with checks against the compiled package for internal links, required files, one page-level heading, form labels, reduced-motion handling, declared design-token contrast and likely mobile overflow. Every finding identifies its certainty as `measured` or `heuristic`; consumers must not present a source heuristic as a browser measurement.
