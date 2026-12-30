# Frontend release readiness

**Scope approved under CODELY-BETA-SCOPE-001. Hold for independent QA.** Codex 01 owns
candidate selection and beta operations. Codex 03 owns acceptance. These
are engineering results from isolated Windows loopback, synthetic stores,
local Chromium and disposable downloads. No operator service, founder data
or live provider was used.

## Candidate boundaries

- 30-day control `c33604a6ccd0025806b481eef6cc2f1472ff31a0` and
  URC-02 `adf30a8d3421a04548694cc9315dd1eb5c057bab` diverge at
  `544b6fa`. The former is missing newer Studio modules, the Agent Pack
  endpoint and the accepted retry work. Do not transfer results between them.
- `codex/beta-export-repairs` is the minimal beta backport. It applies the
  existing URC-02 public-copy and README hunks, the narrow Remix fix and
  regression checks. The compiler README is mapped to PROJECT_SETUP.md inside Agent Packs, preserving the dedicated pack README. It contains no authentication changes.
- `codex/frontend-export-readiness` adds the same Remix fix to URC-02.
  The accepted retry implementation is unchanged. Pick the branch matching
  the intended integration base. Do not merge the divergent histories.
- [Export decision gate](https://github.com/krstnkye/codelyuilibrary/blob/b78c1b6cf8b3503b249921e6b71286bc913cf761/docs/quality/urc01/CONTROLLED_BETA_GATES.md)
  requires verification on the intended release SHA. Serve websites over
  local HTTP. Only independently verified templates qualify for multipage
  support. Direct-file use is best effort. See the [follow-up](FRONTEND_SCOPE_FOLLOWUP.md).

## Export readiness matrix

| Surface | Observed support | Limits and next check |
| --- | --- | --- |
| Codely UI | Customized Neon Glow Button, preview and selected CSS clipboard matched #ff3366. Extracted HTML rendered Join Now in offline Chromium at 360px with rgb(255, 51, 102). ZIP included README, HTML/CSS, React, TSX, Next and Systeme.io. URC-02 also included Tailwind and preserved accent. | File-level copy is distinct from the full ZIP. Framework file presence and styling are verified. Framework builds, platform deployment and all-component coverage remain open. |
| Playground | Neon Glow Button ZIP included HTML, CSS, React, TSX, Next, Systeme.io and README. Maintained tests covered font selection, live preview and saved revisions. | This fixture has no script. No claim of standalone fonts or offline support for external assets. |
| Remix | Both original revisions returned 404 for the legacy deep link. Once routed, an undefined rid prevented copying and the preview lacked CSP. Both repairs now route component IDs, use the shared sandbox and copy the edited implementation using the original ID. Invalid IDs show an empty state. | Local Save remix, Copy and Playground handoff. Direct ZIP is through Playground. AI Studio Remix is a separate mode. |
| Component Factory | Registry validation and Knowledge consistency passed. The CLI export writes registry artifacts and refreshes Knowledge. | Authoring pipeline only. No production registry export was run. |
| AI Studio | Demo generation of Chat Style FAQ produced a ZIP with HTML, CSS, JS, React, TSX, Next and Systeme.io. Extracted JS passed Node syntax checks. | Demo scope. No live AI or native framework runtime tested. |
| Studio and Atlas | URC-02 Studio passed 65 checks including PNG and WebP downloads, CSS output and tool handoff. Atlas → Brand Kits → Export Genome JSON downloaded parseable identity, motion and type data. | Genome JSON is configuration. No general video or application export claim. These newer modules are absent from the beta tree. |
| Codely 2050 | URC-02 passed 37 checks, including three standalone HTML demos and customization. | Concept cards provide prompt, configuration or blueprint only. |
| Builder | Signal SaaS ZIP had three pages, CSS, JS, tokens, dependencies, blueprint and project configuration. Customized headline rendered over HTTP and from disk at 360px. Beta original exposed the private planning marker in index.html and lacked README. Both repair trees keep it in project.json only and include README. | Never publish the whole working archive. Inspect configuration and remove private material before sharing. Generated navigation uses # placeholders and #next. Opening the entry file does not establish multipage navigation. Forms require integration. Existing saved projects may already contain public-facing objective text. Review them manually. |
| Professional workflows | URC-02 Agent Pack review and ZIP contents matched the manifest and included implementation and setup. Client workflow tests cover authorization and revision boundaries. | No hosted client deployment, database integration or native coding-agent connection was tested. |

The synthetic ZIP scan searched for fixture login values, token markers and
credential patterns. It is limited to the sampled archives. Checksums below
identify those downloads. ZIP metadata may vary on subsequent downloads.

## Beta findings and disposition

- **P0 — Codex 01.** Individual expiry returns a paid renewal message
  from `server/auth.js` on the 30-day branch. At global cutoff the browser
  correctly displays the end page with HTTP 410. Preserve the restriction
  and use beta-specific wording. Recheck exact cutoff, revoked sessions and
  extended invitations. Keep real invitations disabled.
- **P0 — Codex 01 and Codex 03.** Resolve export scope and confirm the
  intended combined SHA. The generated SaaS navigation currently uses
  placeholder anchors in `core/creator.js`. Coordinate page mapping with
  creative ownership before adding navigation behavior. Do not advertise
  working multipage navigation based on a home-page render.
- **P0 — Codex 01.** Beta login, notice, restricted admin access, project
  creation and reopening passed with a synthetic tester. Feedback opened
  the configured URL in an isolated tab with noopener and noreferrer.
  The test intercepted the external destination. Actual submission and
  delivery require a separately authorized owner check.
- **P1 — Codex 02.** The offline component sample, desktop and mobile
  controls, keyboard focus, discovery, search, preview, local recovery and
  explicit account-copy flows have browser evidence. The maintained browser
  suite uses synthetic ordinary sessions. Do not infer hosted beta persistence
  from these checks. Preserve the 28-item backlog in PR #10. Defer cosmetic
  changes, onboarding expansion and experiments.
- **P1 — Claude Code 01 and Codex 03.** Review reduced-motion evidence
  before changing recipes. [Motion review by component](FRONTEND_MOTION_REVIEW.md). No component metadata was marked reviewed.

## Engineering evidence

| Revision | Automated checks | Browser checks |
| --- | --- | --- |
| 30-day original | 165/165 unit, 11/11 beta subset, lint and check passed | 172/172 maintained, plus the separate 404, planning exposure and renewal findings |
| Beta backport | 166/166 unit, 11/11 beta subset, lint and check passed | 176/176 maintained, isolated Remix and actual ZIP inspection |
| URC-02 repair | 301/301 unit, lint and check passed | 215/215 maintained plus 12/12 retry groups, 65/65 Studio and 37/37 Codely 2050 |

Both inventories retain 2,186 IDs in 57 categories. The beta registry
reports two duplicate Knowledge IDs. URC-02 reports 113 warnings, including
three duplicate Knowledge IDs and 110 motion-review entries. No registry
errors were reported.

### Reproduction

Use a disposable checkout with a fresh synthetic store and an installed
Chromium browser. Keep the founder server and real configuration separate.
Use `npm ci --ignore-scripts`, `npm run lint`, `npm run check`,
`npm run qa:registry`, `node --test --test-concurrency=1` and
`npm run e2e`. On beta run
`node --test --test-concurrency=1 tests/beta.test.js tests/beta-http.test.js`.
On URC-02 use `npm run verify -- --browser`, `npm run e2e:studio`,
`node tests/e2e-c2050.js`, `npm run qa:motion` and
`node tools/frontend-motion-review.cjs`. The latter emits one JSON record
per motion-review flag. For Windows set CHROME_PATH to the installed Chrome
executable and use Git for Windows unzip to inspect the downloaded files.
The synthetic browser probes use an ephemeral port, no provider and
intercepted feedback. See the founder walkthrough below for the UI steps.

### Sample artifact hashes

- Beta original website ZIP `83793b3631cba50effbe1e9cc713a2e7bb0bfd3e4c71bff250992fb2918d101a`
- Beta repair website ZIP `ed8b6717b43ce9feab13563acb58bfc965dde6c4281cf66f4544728e0ffa7ba6`
- URC-02 website ZIP `ec08429c6240ed21d1bb4dcacda980cfcc910c686f7be83604f5d0a68db0e98b`
- URC-02 component ZIP `16696ac10cfe5a880fbc322ec20415e0551ec81a72b72c8fa873d07cff059925`
- Genome JSON `fe869820f8befcdec4e45f45f3395c12e26f91627d52892f41345418712bf727`

## Founder localhost walkthrough

Ask Codex 01 to confirm the revision and provide an isolated test profile.
Use only sample text. Capture a screenshot of each result without passwords,
invite codes, personal information or customer content. Mark each row Pass
only if the stated outcome occurs. Otherwise record the step and what appeared.
If the feature is unavailable, record Blocked.

| Page | Action | Expected result and evidence |
| --- | --- | --- |
| http://localhost:8080/#home | Sign in with an authorized test account. Open and close the menu. | Homepage and account controls appear. Screenshot the closed menu and home. |
| #components | Search Neon Glow Button. Open the match with the keyboard. | The named preview appears. Capture the search result and focus outline. |
| #component/neon-glow-button | Set the accent to pink, select style.css and copy it into a blank text document. Download ZIP. | The preview and pasted CSS show the same color. Save the archive name and a screenshot. |
| #remix/neon-glow-button | Select Free Code, change “Join Now” to “View demo”, apply and copy. | The preview and pasted code both show “View demo”. Capture the editor. |
| #create | Choose Signal SaaS. Enter a sample business and an objective called “Planning only”. Edit the headline and save. | Reopening the project shows the edited headline. Capture the save label and reopened page. |
| #creator/… | Choose Export and Download compiled package. Ask Codex 01 to serve the extracted site from its root. | The public page shows the headline without “Planning only”. Capture the homepage and whether each menu link works. Keep the ZIP private. |
| #create/atlas and #create/2050 | On URC-02 export Genome JSON from Brand Kits and download a live demo. | Record the two filenames and the visible demo. Record unavailable tools on beta. |
| #home | In an authorized beta session open About this beta and Give feedback. | The notice shows your access end date and the form opens separately. Capture the notice. Do not send personal data. |
| #account | Sign out, then reload a protected route. | The sign-in experience appears and the project is hidden. Capture the sign-in page. |

## Independent handoff

Codex 03 should rerun the same checks against the exact selected candidate,
retain original failed evidence, compare the downloaded files with preview
and clipboard, and inspect the actual asset requests and navigation.
Verify access expiry and feedback in an approved environment. Codex 01
should review the server-side wording, project scope, storage durability,
host readiness and rollback before seeking founder approval. No release
decision is implied by this report.
