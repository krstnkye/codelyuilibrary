# Frontend hardening independent acceptance

**CONDITIONALLY ACCEPTED** at `1cbc8eb7a5d502a9c3780ddf90ef709c6654e172` for the exercised Chromium and local HTTP scope of CODELY-BETA-SCOPE-001. Publish only manually reviewed public output. [Candidate](https://github.com/krstnkye/codelyuilibrary/commit/1cbc8eb7a5d502a9c3780ddf90ef709c6654e172) · [Scope record](https://github.com/krstnkye/codelyuilibrary/blob/1cbc8eb7a5d502a9c3780ddf90ef709c6654e172/docs/quality/FRONTEND_SCOPE_FOLLOWUP.md)

## Revision and independence

The published branch and clean detached checkout matched. The direct parent is PR #14 at `3d67083ed51d33d77a65eb4f96eb1782795f57c0`. The 24-file delta extends that repair with Creator rendering and export review, link auditing, shared download and route behavior, three recipe changes and generated catalogs, the Studio 2050 Experimental label, tests and documentation. The branch descends from `adf30a8d3421a04548694cc9315dd1eb5c057bab`, whose separate URC-02 acceptance stands. All 2,186 component IDs are retained. Package metadata, lockfile, server, auth and beta modules match the immediate parent. GitHub Actions listed no runs for this exact SHA. [Previous URC-02 acceptance](URC02_INTEGRATED_ACCEPTANCE_adf30a8.md) · [Ancestry and changed files](evidence/frontend-hardening-1cbc8eb-beta-scope-7420106/a-identity.txt)

## Commands and results

Run from the exact detached source. Set `CHROME_PATH=/usr/bin/chromium`, `CODELY_AI_PROVIDER=none` and a short disposable `TMPDIR`. QA used Node 24.22.3, Chromium 156.0.8078.79, synthetic accounts, loopback listeners and isolated storage. The custom probes intercepted external traffic. `QA` is the absolute path to the linked evidence directory. Set `OLD` to a readable checkout of `c33604a6ccd0025806b481eef6cc2f1472ff31a0` for the legacy model fixture. The initial browser export probe used the earlier backport checkout to check metadata preservation. The separate privacy matrix used the pre-backport revision to reproduce already-materialized copy.

| Command | Independent result |
| --- | --- |
| `npm ci --offline --ignore-scripts --no-audit --no-fund --logs-max=0` | Locked install passed. |
| `npm run verify -- --browser` | Lint, generated and repository checks, isolated health, 303 units, 216 browser assertions and 12 Ask Codely retry groups passed. |
| `node tests/e2e-c2050.js` | 38 browser assertions passed, including Experimental labeling and the sampled handoff. |
| `npm run qa:registry` | Zero errors. 110 metadata warnings, including three duplicate Knowledge IDs. Broader factory review retained 937 warnings. |
| `node "$QA/scope-probe.cjs" "$(git rev-parse HEAD)" "$OLD"` | 78 passing assertions from the recorded run. Actual Creator and Agent Pack UI downloads, separate builder checks, live Remix, preview CSP and HTTP navigation. |
| `node "$QA/component.cjs" "$(git rev-parse HEAD)" "$OLD"` | Six checks passed. Preview, copied CSS and the downloaded Neon Glow Button all used the selected pink accent. HTML/CSS from the ZIP rendered at 360 px. |
| `node "$QA/privacy-matrix.cjs" "$(git rev-parse HEAD)" "$OLD"` | Confirmed the known heuristic limitation and reproduced the false positive described below. |
| `node "$QA/motion-detail.cjs"` | All seven recipes sampled in normal and reduced modes. See the classification below. |
| `node "$QA/readme-runtime.cjs" "$EXTRACTED"` then `python -m http.server 8173 --bind 127.0.0.1 --directory "$EXTRACTED"` | The README command served Home, Method, Contact, CSS and JavaScript. This command rehearsal used a synthetic compiler output. The actual UI archive was separately exercised in the browser over loopback HTTP. |

## Export and privacy

- The authenticated UI restored the edited Signal SaaS heading from its saved project. The ZIP passed CRC and case-insensitive uniqueness checks. It contained Home, Method, Contact, shared assets, tokens, configuration, blueprint, dependency guidance and exactly one root README. The real UI Agent Pack contained one README, setup and a manifest. The builder verified the manifest hashes and byte lengths.
- At 320, 360, 768 and 1440 CSS px, keyboard activation reached Method, Pricing, Contact and Home. Same-page and cross-page Pricing links resolved to a real section. Focus stayed visible, sampled document and navigation widths fit, and no local page or asset errors occurred. The Contact form was display-only and no submission was made.
- The exact stored objective stayed in private project metadata in the clean export. Putting it in the editable heading or entering a conventional synthetic credential assignment visibly blocked both offered download actions. The editor kept the entered text. The extension fixture verified recognized patterns in HTML, CSS and JavaScript.
- **High, publication review required.** A private rehearsal note typed as page copy was downloadable and appeared in public HTML. The pre-backport fixture's materialized objective was detected while the matching objective remained in metadata. After the objective was updated, the old public copy remained and the guard missed it. Keep the complete archive, metadata and planning documents private. Review all intended public files before sharing. The authenticated Agent Pack API does not call this client-side review function. Code inspection alone does not establish an API-wide privacy guarantee.
- **Medium, false positive.** A stored objective of `Home` flagged normal Home text across all three pages. The current guard compares substrings without context. Codex 02 should address benign collisions and support review without removing intentional copy. Codex 01 owns release scope and any server-side guarantees.
- Direct-file execution is **NOT TESTED** in QA. Managed Chromium blocked the attempt. Independently resolving the actual root-relative Method link from the file URI placed it outside the extracted site, consistent with the Windows report that Home opened and Method failed. Use root-served HTTP for multipage operation. Other templates, framework builds, hosted forms, browser engines and direct-file compatibility retain their individual verification requirements.

## Accessibility and integration

All three status repairs suppressed active motion in reduced mode and preserved visible text. Stock availability remained 23 of 100, skill bars exposed 95%, 80% and 70% in visible text, and rings retained 86% and 64%. Scrollspy, the FAQ and ToC progress retained 200 ms color or border feedback. Delivery radius retained a 200 ms width change as well as color, although the radius, coverage and fee text updated without requiring the animation. The geometric motion is a remaining low-priority reduced-motion defect. Keyboard focus and visible focus indicators passed the sampled export links and format-tab controls. Firefox, WebKit and assistive technology are unverified.

Bind any further acceptance to the selected integrated SHA and its CI. Include only the verified HTTP template workflow and sampled component HTML/CSS in release claims. Studio 2050 remains experimental. Production and beta activation remain **HOLD**. [Raw evidence and checksums](evidence/frontend-hardening-1cbc8eb-beta-scope-7420106/SHA256SUMS)
