# CODELY-BETA-SCOPE-001 — frontend follow-up

Scope approved December 30, 2026. Engineering evidence only. Production,
beta activation and integration remain on hold. Use the exact Git revision
containing this document. The two follow-ups have different bases and
must be evaluated separately.

## Motion and privacy follow-up

The separate `codex/frontend-motion-privacy` branch starts from
`1cbc8eb7a5d502a9c3780ddf90ef709c6654e172`. The original engineering
evidence below belongs to its earlier checkpoint. Keep the two published
candidates pinned. Codex 01 can review this diff independently after
Codex 03 retests it.

- The delivery radius used a 200 ms width transition in both motion
  modes. Under reduced motion the circle now resizes immediately. The
  color feedback remains, as do the three color-only navigation effects.
  Run `node tests/e2e-radius.js` with CHROME_PATH set to Chrome and then
  Edge. Both passed at 390 CSS pixels in Windows. Pressing End reached
  15 km, six neighborhoods and $7.50 in both modes. The final circle
  width was 374.39 px. Only normal motion fired the width transition.
- `node --test tests/creator.test.js` passed 15 tests. A planning
  phrase with extra spaces or line breaks could be visible in public
  HTML while escaping review. Review now compares collapsed whitespace
  and escaped characters. This remains a heuristic. Case changes,
  split markup and unrelated confidential information require review.
- In Edge, the synthetic export probe passed 29 checks including HTTP
  navigation at 360, 768 and 1440 CSS pixels. Both download options
  were blocked when a heading contained the planning phrase with
  extra spaces. Closing review preserved the heading. The first probe
  used a mismatched input and expected string. The corrected run used
  three spaces in both the heading and the expected value. Direct-file
  Method navigation still failed.
- `npm run qa:registry` reported 2,186 components, 57 categories,
  zero errors and 109 warnings. The remaining 106 motion flags and
  three Knowledge ID pairs need separate review. Chrome and Edge share
  Chromium. Firefox, WebKit and screen-reader operation remain unverified.

For the founder walkthrough, use a disposable project only. Before
step 4, enter the same fictional objective in the heading with three
spaces between the words. Open Export. Pass if review identifies the
public file and both downloads are unavailable. Close review and verify
the heading remains intact. Replace the heading with public copy, then
continue to step 4. Keep the screenshot private.

## Export and recovery checks

- Creator resolves page names and section IDs, including cross-page
  fragments. Unresolved menu labels are text. The quality gate checks
  internal destinations. The preview and compiler use the same renderer.
- Export review blocks downloads if public HTML, CSS or JavaScript
  contains the stored objective or recognizable credential patterns.
  It preserves authored copy and project metadata for review. This
  heuristic cannot detect arbitrary private notes, personal details or
  every secret. Inspect all assets before publication. Keep project.json,
  blueprints, configuration and the full ZIP private.
- Archive errors remain visible. A browser download request cannot confirm
  the file reached disk. Leaving a search page cancels the effect of a
  pending query on the next page.
- With synthetic data, reopen Signal SaaS, export the ZIP and inspect all
  three HTML pages, JS, CSS, tokens, README, dependency notes and private
  files. The planning marker was confined to project.json. Adding the
  marker to an existing heading blocked both download options without
  changing the heading. The sampled component, Playground and Studio
  bundles passed fixture privacy checks.
- Chromium over loopback HTTP at 360, 768 and 1440 CSS pixels reached
  Method, Pricing, Contact and Home without horizontal overflow. The form
  remained display-only. Direct-file Home rendered, but Method resolved
  to file:///C:/method/ and failed. Use the README server command. Direct
  file execution is best effort.
- Only independently verified templates may be advertised for multipage
  use. This sample is pending independent acceptance. Framework files in
  a ZIP do not establish framework compatibility. Limit claims to tested
  formats. Unverified templates and creative experiences stay experimental,
  isolated or excluded. Ask Codely is demo-only in beta.

## Founder walkthrough

Ask Codex 01 for a disposable localhost build with a synthetic tester and
the exact revision. Use no real client data. For each step, record pass or
fail and a screenshot with personal details hidden. Stop on an unexpected
result. Keep the ZIP, invitation, password and account information private.

1. At http://localhost:8080/#home sign in with the supplied tester.
   Open Components. Search for Neon Glow Button and open it using Enter.
   Pass if the named live preview appears and focus is visible.
2. At #component/neon-glow-button change the accent to pink. Copy the
   CSS into a blank text document and download the ZIP. Pass if the
   accent agrees in the preview, pasted text and extracted style.css.
3. In Create choose Signal SaaS. Use a fictional business and enter
   “Planning only” as the objective. Save, reopen the project and
   check the edits. Pass if the saved version returns. A local draft
   alone is insufficient evidence of server storage.
4. Export the compiled package. Extract it into an empty folder and
   ask Codex 01 to run the README command there. Visit
   http://127.0.0.1:8173/ and follow Method, Pricing, Join the beta
   and Home. Pass if each destination works, the heading is intact
   and “Planning only” never appears on the public site. Check a
   narrow window too. Stop the test server with Ctrl+C.
5. With the test operator present, reopen the project after a service
   restart. If asked, sign in again. Check the same project, workspace
   and profile. Record any missing data or incorrect save notice.
   For feedback, verify delivery with the authorized test destination.
   Opening a form alone does not establish delivery.

## Integration and acceptance

Codex 01 should select the matching base, inspect the diff and preserve
the accepted retry and security contracts. Confirm demo-only AI and
exclude unverified 2050 experiences. Validate durable storage, backup,
restore and incompatible rollback isolation, feedback retention, revocation
and the intended host separately. A restart using the same files cannot
prove filesystem reset recovery.

Codex 03 should repeat the checks on the exact integrated SHA using
[export standards](https://github.com/krstnkye/codelyuilibrary/blob/7ec615749de7fc895ad3ed397d9de1470a8e36ac/docs/quality/acceptance/EXPORT_SCOPE_VERIFICATION.md),
[environment checks](https://github.com/krstnkye/codelyuilibrary/blob/7ec615749de7fc895ad3ed397d9de1470a8e36ac/docs/quality/acceptance/RELEASE_ENVIRONMENT_VERIFICATION.md)
and [beta reacceptance](https://github.com/krstnkye/codelyuilibrary/blob/d6aea4e6c155ac0bbd43c13a5873741589cfe6cc/docs/quality/acceptance/BETA_30_DAY_TARGETED_REACCEPTANCE.md).
Keep separate verdicts for application, beta lifecycle, infrastructure
and founder validation. Final activation requires explicit approval.

## URC-02 engineering evidence

Branch `codex/frontend-hardening` from `3d67083ed51d33d77a65eb4f96eb1782795f57c0`.
Keep PR #14 and accepted URC-02 intact. Run on Windows with the project
dependencies, CHROME_PATH pointing to Chrome, an isolated test store
and CODELY_AI_PROVIDER=none.

- `npm run verify -- --browser` passed lint, checks, 303 unit tests,
  216 Chromium checks and 12 retry checks. The forced archive failure
  test verifies that no success message appears.
- `node tests/e2e-c2050.js` passed 38 checks including the Experimental
  label. This branch is separate from the 30-day runtime. A label alone
  cannot qualify an experience for beta access.
- `npm run qa:registry` reported 2,186 IDs, 57 categories, zero errors
  and 110 warnings, down from 113. Of these, 107 require motion review.
  The other three are product/documentation pairs sharing ai, playground
  and studio IDs. Their typed keys differ. Codex 01 should confirm the
  identifier contract before any renaming. The separate 937 selector
  review flags remain open. Static checks are insufficient to certify
  every component at every viewport.
- `node tools/quality/engine.js --ids stock-spots-remaining-bar,skill-bars-on-scroll,circular-stat-rings --workers 2 --retries 0 --out <fresh-folder>`
  passed 3/3. In sampled isolated previews the normal 1200 ms width,
  1200 ms width and 1400 ms ring transitions remained. Under reduced
  motion all three went from active to zero while values stayed visible.
  The other four previews retained 200 ms state feedback. Review the
  delivery-radius-selector width change separately from color feedback
  in scrollspy-table-of-contents, faq-with-sidebar-navigation and
  table-of-contents-progress-nav.
- The Neon Glow Button preview, copied CSS and downloaded component
  preserved the sampled pink accent. Sample ZIP SHA-256 values for this
  run only, since generated IDs and timestamps can differ.
  - Component `a6030e34c4f8bca31ab6c1cd24287c00b8e2b04dae64b4749b7fd451dcacd10b`
  - Project `a82fba3967b90cbdbd7315f130eaf1597aa35bbe3edcb2229cae5bdf7e950870`

Next, review the remaining feedback transitions and run the independent
template and component matrix on the selected integration revision.
Firefox, WebKit, assistive technology and founder localhost remain unverified.
