# Intelligent Project Blueprint Architecture

Implemented in `core/project-blueprint.js` (UMD, ES5, browser and Node, no dependencies). Not yet wired into the UI (PW-03).

## Flow

```
Idea form or Client Workspace brief
        │  normalizeBrief / fromClientBrief   (validates, refuses credentials and card numbers)
        ▼
Blueprint.create(brief, { components, maturity })
        │  scenario template + registry + maturity scores
        ▼
blueprint (kind: planning-document)
   ├── toMarkdown / checklist           → human documents
   ├── creatorAnswers(bp, publicSummary) → Creator.createFromKit → compiler → site files
   └── agentPackage(bp, siteFiles)       → planning package (secret-scanned);
                                            siteFiles = existing Agent Pack output (server/agent-pack.js)
```

## Blueprint sections

Objectives, target audience, sitemap, page hierarchy, features with delivery status, user journeys, component recommendations per section, design direction, responsive behaviour, data requirements, integrations, accessibility, framework guidance, Codely coverage, constraints, implementation sequence with acceptance criteria, testing, export and continuation.

## Separating plan from implementation

- Every feature carries one status: `creator` (built today), `library` (components exist), `agent` (needs code), `integration` (needs a service). Requested features that match nothing are marked `agent`, never claimed.
- `codelyCoverage` states how many planned sections Creator can build, e.g. "9 of 17" for a SaaS app.
- The blueprint is `kind: planning-document` with a notice at the top of every document.
- **Planning text cannot reach the site through this route.** Creator receives only `publicSummary` (or a neutral placeholder). A test plants a marker in the objectives and asserts it is absent from every generated page and present in BLUEPRINT.md.

## Grounding in real capabilities

- Scenarios reference Creator kits by id; a test fails if a kit is removed.
- Section → registry category map is checked against the registry's real categories.
- Recommended component IDs are drawn from the registry passed in, ranked by keyword match and maturity level, and tested to exist.

## Integration plan (after URC-01, Codex 02)

1. Create route: "Plan first" option → scenario picker → brief form (name, idea, audience, goals, must-haves, one public line).
2. Show the blueprint with status colours and the coverage line; "Build with Creator" uses `creatorAnswers`.
3. Export dialog: "Continuation package" = Agent Pack (Codex 01) + `agentPackage(bp, agentPackFiles)` planning layer.
4. Store the blueprint beside the project as planning data (Project Brain already keeps private context out of exports).
5. Ask Codely can read the blueprint as context (see Advanced Vibe Coding Workflow).
