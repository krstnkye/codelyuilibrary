# URC-02 frontend readiness independent acceptance

**CONDITIONALLY ACCEPTED for the scoped frontend repair at `3d67083ed51d33d77a65eb4f96eb1782795f57c0`.** Keep legacy-project public export, offline claims, and release approval open as described below. [Draft PR #14](https://github.com/krstnkye/codelyuilibrary/pull/14) · [Readiness matrix at the tested SHA](https://github.com/krstnkye/codelyuilibrary/blob/3d67083ed51d33d77a65eb4f96eb1782795f57c0/docs/quality/FRONTEND_RELEASE_READINESS.md)

## Identity and exact-head tests

The remote PR head matched the clean detached checkout. Its direct parent is `adf30a8d3421a04548694cc9315dd1eb5c057bab`, whose independent integrated acceptance is preserved. The eight-file delta modifies the Remix routing in `platform/shell.js`, the preview and copy handlers in `lab.js`, the browser suite, a motion sampling tool and four documentation files. Backend, Creator compiler, Agent Pack builder, accepted retry code and component inventory match the parent. GitHub CI reported successful Ubuntu, Windows, and browser jobs for PR head `3d67083`. [Exact PR-head CI](https://github.com/krstnkye/codelyuilibrary/actions/runs/52573737367) · [Parent acceptance](URC02_INTEGRATED_ACCEPTANCE_adf30a8.md)

| Command | Independent result |
| --- | --- |
| `npm ci --offline --ignore-scripts --no-fund --no-audit --logs-max=0` | Locked install succeeded. |
| `npm run verify -- --browser` | Lint, repository checks, local health, **301/301** units, **215/215** maintained browser assertions, and **12/12** Ask Codely retry groups passed. |
| `npm run qa:registry` | Zero errors. 2,186 components, 57 categories, 113 review warnings. The broader factory check retained 937 component review warnings. |
| `node "$QA_EVIDENCE/frontend-probe.cjs" "$LEGACY_FIXTURE_CHECKOUT"` | **22** passing assertions, with separate legacy-export and direct-file observations below. |
| `node "$QA_EVIDENCE/motion-targets.cjs"` | Seven previews tested with normal and reduced preferences. Browser results and classification below. |

Tests used Node 24.22.3 and Chromium 156 on local synthetic storage. Hosted AI was disabled. The maintained suite carried the known Cloud proxy variables for public assets. Independent export and motion fixtures blocked non-loopback network traffic. An initial custom harness inadvertently passed its legacy fixture path to the server as the served source argument. Those browser observations were invalid. The corrected harness removes that argument and hashes the served shell against the verified checkout before asserting behavior. The maintained suite was unaffected.

## Functional and security results

- Direct Remix deep link opened from a cold authenticated context. Free Code edits appeared in the preview and clipboard. Invalid IDs replaced the editor with an empty state. The loaded preview used the shared opaque `allow-scripts` sandbox and CSP with restrictive default, connect, form and base URI directives.
- A synthetic Creator project reopened with its edited heading. The extracted UI ZIP preserved three declared HTML pages, metadata, and one root README. The new private planning marker remained in intended `project.json` metadata and was absent from every public HTML page. Archive CRC and uniqueness checks passed.
- The UI Agent Pack download contained one root README, `PROJECT_SETUP.md`, and `agent-pack.json`. The direct builder fixture independently matched each manifest payload entry with its ZIP checksum and byte size. The pack stayed standalone HTML, and the public HTML excluded the new planning marker.
- **High, legacy export privacy limitation.** Re-exporting a representative project created with the older beta generator retained its planning marker already materialized in `index.html`. This inherited path can publish prior private planning text. Require explicit inspection and cleanup of the public copy before treating these existing projects as publishable. Codex 02 owns safe export/recovery UX, with Codex 01 confirming the release scope. Preserve intentional authored copy and the retained project metadata.

## Export scope

The UI archive rendered the saved heading at the HTTP origin. Its nested page resolved by an explicit URL. The tested generated homepage contained only `#` and `#next` links, with no link to the declared nested route. Classify this as **incomplete multipage navigation** for the generated SaaS fixture. Serving every page over HTTP establishes hosting compatibility for those paths. Working menu navigation needs its own verification and wording.

The format inventory emitted HTML/CSS, React JSX, TSX, Next.js, Tailwind and Systeme.io files for one recipe. Framework entries require their respective build/runtime, Systeme.io requires its embed host, and file presence leaves platform compatibility unverified. Actual UI site downloads and sampled standalone HTML were verified over HTTP. Managed Chromium blocked the disk test with an administrative policy. Confirm any announced direct-file/offline component scope on an authorized browser and matching archive. Multipage direct-file operation remains unsupported. Hosted forms, native integrations, billing and live AI were outside the exercised scope.

## Motion and Knowledge

| Preview | Reduced-mode observation and classification |
| --- | --- |
| `stock-spots-remaining-bar` | 1.2 s width sweep. Static “23 of 100 spots left” carries the status. The sweep is unnecessary in reduced mode. Medium accessibility defect. |
| `skill-bars-on-scroll` | 1.2 s width transition. Labels are text, and values are represented by visual bar lengths with the numbers in data attributes. Medium accessibility defect. Preserve the final value without the sweep and provide a text equivalent. |
| `circular-stat-rings` | 1.4 s stroke-dashoffset animation. Static percentages and labels carry the status. The sweep is unnecessary in reduced mode. Medium accessibility defect. |
| `scrollspy-table-of-contents` | 200 ms foreground and border color transition after navigation state changed. Low-priority state feedback. |
| `delivery-radius-selector` | 200 ms width and color transition while range input text and status remain available. Low-priority optional geometric motion. Use an immediate update under reduced preference. |
| `faq-with-sidebar-navigation` | 200 ms color/background highlight remains active. Low-priority state feedback. This probe verifies the residual highlight only. |
| `table-of-contents-progress-nav` | 200 ms color highlight. Low-priority state feedback. |

All seven remained visible. Essential values, selected states and progress should remain available immediately under reduced preference. The three longer visual sweeps merit priority. This is a bounded interaction and source review. Codex 02 and the component owner retain accessibility follow-up. The beta branch has different motion sources, tested separately.

The three duplicate Knowledge IDs are `ai`, `playground` and `studio`, each shared by a product record and a documentation record. Classify as a metadata collision risk for unqualified IDs. No user-facing lookup defect was established. The Knowledge owner should verify namespacing and consumers before altering IDs. Treat these separately from the 110 motion-review flags.

## Integration dependencies

Codex 01 owns exact candidate selection. Scope accurate wording for placeholder navigation, offline component support, and legacy privacy, then obtain explicit founder approval and the applicable environment verification. Keep the beta export backport, Track B and Render separate. Production and beta activation stay **HOLD**.

[Checksummed evidence](evidence/frontend-3d67083/SHA256SUMS)
