# Claude Code 02 recovery and four-agent handoff

Updated 2026-12-22. Claude Code 02 is unavailable indefinitely. This is a stewardship change, not a claim that its unfinished work has passed independent acceptance. All source branches remain preserved.

## Published source inventory

| Source | Exact remote head | Contents and disposition |
|---|---|---|
| `claude/claude02-innovation-roadmap` | `8f4fce3c40182c539c5c94f57a11d55c42bcabc3` | Experimental Genome v1 and roadmap; superseded by v2 for implementation. |
| `claude/claude02-innovation-roadmap-v2` | `66651f4d9d23262a751401f6db2bab239556348b` | Genome v2, project/store/Creator integration, Atlas and unified Studio. Source of the reviewed URC-02 rehearsal. |
| `claude/claude02-creative-implementation` | `96a0415a73ac49bb487109ccc02c129bd29bd1e0` | Three 2050 live demos, Studio view, demo checks and handoff. Reviewed as a source in URC-02. |
| `claude/claude02-creative-reconciled` | `17c557991f67b6f5019db2030cc4e67009034438` | Brand Kit/Genome identity handoff into 2050. Its later compatible changes are represented in `codex/claude02-latest-integration`; verify file-level parity before any further import. |
| `claude/claude02-component-quality-remediation` | `c07dacaa9fcc7bcddc992b39e8b6ed34181ff663` | Focused recipe repairs and generated registry/Knowledge artifacts. Later combined candidate includes reviewed portions and follow-up fixes; regenerate from recipe source rather than copying stale generated files. |
| `claude/claude02-professional-workflows` | `c65dc10514e80daa903e1f071bab98dd1711567f` | Project Blueprint prototype and professional workflow strategies. Separate old-base proposal; audit against current Project Core/Agent Pack before import. |
| `claude/claude02-product-experience` | `0c1d0da741bbb1120891b0464f99dc6821acf263` | UX, navigation, homepage, beta and beginner-readiness audits plus a focused runtime fix. Reviewed portions reached URC-01; remaining documents are historical evidence. |
| `claude/claude02-beta-readiness` | `826073a4468ae3c07ec20938e2cf085e8b21b1b1` | Beta/navigation/onboarding plans and screenshots on an older base. Do not substitute these for current server beta safeguards or acceptance. |

Current combined descendants: `codex/genome-2050-integration-rehearsal` `383b1021d38a4c8b1b70f4e53a1ec69be3e7187a` → `codex/track-b-creative-repairs` `fdc441543546bd3b094d34d6aa7edf4c8940df5c` → `codex/claude02-latest-integration` `08e79487d76d65ce4f56cdde5600c095fa9f1114` → `codex/claude02-followup` `a656a11fac30a2918c6aa59947ee8c3cc9aae4ed`. This chain is based on accepted URC-01 main `d9b59e2195649b9cc027289cb2eb7336ae009466`. `codex/track-b-product-expansion` `9cde61494c3c466dbb8ec2b52b38677575c878be` is a separate descendant of main and requires file-level reconciliation. No complete Claude 02 branch should be merged over this chain.

## Four active agents and ownership

| Agent | Inherited responsibility | Shared-file boundary and deliverable |
|---|---|---|
| Codex 01 | Lead integration, backend/security, contracts, migrations, branch reconciliation and release gates | Owns `server/`, persistence/schema contracts and final isolated integration candidate. Reviews `server/projects.js`, `core/project-sync.js` and any source/asset handling before promotion. No main merge without authorized acceptance. |
| Codex 02 | Functional frontend, navigation, Creator/Studio handoff, accessibility and beginner usability | Owns user-facing `platform/`, shared `app.js` navigation and component UX after a fresh batch claim. Inherits Atlas/Brand Kit UI bridge, Creator Agent Pack review/download behavior, `#create/*` navigation and component usability defects. Preserve current routes and storage keys. |
| Claude Code 01 | Design Genome and Codely 2050 implementation stewardship, creative design and rendering | Owns the Genome/2050 creative behavior on a new isolated branch, including hero/fluid typography CSS, 2050 customization/export fidelity, Brand Kit identity and visual continuity. Coordinates changes to `core/project.js`, `core/store.js`, `core/creator.js`, `platform/studio-2050.js`, `codely2050/` and demo visuals with Codex 01/02 before editing. Audio remains excluded. |
| Codex 03 | Independent security, functional, accessibility, archive and integration acceptance | Retests exact candidate heads and the prior URC-02 defects; keeps its ledger independent. No implementation owner may mark its own branch independently accepted. |

These assignments are the repository handoff. The agents have not acknowledged them in this session. Before editing shared files, each available agent fetches the current branches, claims exact files in `CODELY_TASK_OWNERSHIP.md`, and records the tested source head and conflict decisions.

## Outstanding dependencies and overlap decisions

1. Codex 02 and Claude Code 01 must agree on `app.js`, `platform/shell.js`, `platform/studio-unified.js`, `platform/studio-atlas.js`, `platform/studio-2050.js` and `platform/creator.js` ownership per batch. Codex 02 owns navigation and interaction; Claude Code 01 owns Genome/2050 rendering and creative output. Do not replace the other's whole file.
2. Codex 01 reviews schema and persistence changes in `core/project.js`, `core/store.js`, `core/creator.js` and server project routes. The newer `codex/claude02-followup` changes to `server/projects.js` and `core/project-sync.js` need focused authorization, archive inspection and cross-account testing.
3. Codex 03 independently retests `a656a11` against its [URC-02 findings](ACCEPTANCE.md), including client navigation, hero/fluid CSS, rendered downloaded names, dialog handoff and the repaired component sample. Passing GitHub CI and Codex 01 focused checks are supporting evidence only.
4. Generated registry, runtime and Knowledge files follow recipe-generation pipelines. Recompute and compare inventory; preserve 2,186 IDs and 57 categories. The focused component repairs are not blanket certification of the library.
5. Professional workflow documents and `core/project-blueprint.js` on the old-base branch remain proposal/experimental until checked against current Project Core, Agent Pack, export and privacy contracts. Codex 02 owns usability consumption, Codex 01 owns backend/export contracts, Codex 03 owns independent archive acceptance.
6. Prior beta plans are historical. Current inactive beta implementation and release restrictions prevail. No invitations, hosting or paid providers are authorized by a plan document.

## Promotion sequence

Codex 03 exact-head acceptance of `a656a11` → shared-file conflict review with the separate Track B branch → isolated combined candidate and generated-asset regeneration → full automated, authenticated browser, export, accessibility and security regression → Codex 03 integrated acceptance → founder review/authorization for any protected integration. Main, founder data, frozen beta and production remain unchanged during this handoff.
