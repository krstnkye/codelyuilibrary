# Targeted frontend defect closure candidate

Base: conditionally accepted `7420106bc8e7c48c67ca532fa1db8747fbb0bb57`.
This is an isolated frontend candidate, not an integration, beta activation or
production release. Codex 03 must test its exact published head.

## Root causes and repair

| Finding | Cause | Candidate change |
| --- | --- | --- |
| Arbitrary private prose in public HTML | The old guard only compared exported text with the current private objective and credential-shaped strings. It could not recognize an unrelated note or an old objective left in authored copy. | Creator now records explicit approval for each authored surface field. Changed, added and legacy fields are pending until reviewed. Public website downloads contain only reviewed site HTML/CSS/JS and generic launch instructions. |
| `Home` false positive | The objective matcher searched substrings without distinguishing private context from intentional website copy. | An objective is private project context, not a public-copy keyword. Approval is tied to actual field values. A benign objective no longer blocks reviewed Home text. Credential-pattern inspection remains a separate blocking check. |
| Unreviewed source archive | The previous sole ZIP mixed public HTML with private `project.json`, planning context and configuration. | Before copy review, the private backup contains source data but no compiled HTML. After review, the full private project archive remains available and is clearly labelled. The public website ZIP never includes project.json or blueprint.json. |
| Legacy preview assertion at 900 ms | A fixed delay sampled the gallery iframe before its chosen `srcdoc` finished loading. | The maintained browser test waits for the selected iframe's actual CSP meta, checks its opaque sandbox, then asserts `connect-src 'none'` and `form-action 'none'`. No timeout or security rule was weakened. |
| Skill-bar percentages | `Skill Bars on Scroll` encoded 95/80/70 only in data attributes and bar widths. | Visible percentage text and named `progressbar` elements now expose `aria-valuenow`, min and max. Generated component and Knowledge records were refreshed. |

The publication approval record lives in private Creator project settings,
not in the public ZIP. Initial kit text and user-supplied names require
explicit review, as do later edits and newly inserted blocks. Pre-existing
projects have no approval record and require explicit review.
Review is per visible field; the editor preserves the original draft and lets
the user edit a private note before approving the replacement. An approval is
an edit-sensitive local review marker, not an authentication or cryptographic
authorization control. Private planning context stays in project settings and
the private archive. The public export action refuses pending review or a
credential-pattern finding. It cannot detect every possible secret, so a
human must still inspect the public site and assets before publication.

## Separate workstreams and backend dependency

`9c5a25bbd8643b21f017707802c4087f1ddf99f0` descends from
`1cbc8eb7a5d502a9c3780ddf90ef709c6654e172`, not the beta line used
here. Its Delivery Radius reduced-motion repair is not repeated or imported;
it remains under independent review. Its expanded whitespace matcher is
superseded for this candidate by the explicit review boundary. The original
`1cbc8eb` and `7420106` candidates remain unchanged.

Raw individual beta expiry is a **backend integration dependency**. In this
base, `POST /api/auth/login` enters `server/auth.js` `login()` and, for an
expired member, returns HTTP 403 with `code: renewal_required` and paid
subscription renewal text. The beta UI rewrites that message, but direct API
consumers still see it. Codex 01's separate beta backend checkpoint
`b6b681e00859ffac9a2a360bc0ae15e67f8aaa09` adds a beta-only
`beta_access_ended` 403 response while retaining the regular paid-member
contract. That change is **not** copied into this frontend branch. Combine
only through the authorized beta integration, then retest beta and non-beta
login, invitation expiry, session denial and rate limits. No authorization
logic was changed here.

## Validation and independent handoff

Local Windows execution on the isolated branch:

- `node --test tests/creator.test.js`: 14/14 passed after the final private
  source export change.
- `npm run lint`: passed, 396 source files and 2,186 recipes.
- `npm test -- --test-concurrency=1`: 173/173 passed after the final
  private-source export change.
- `npm run check`: passed, 2,186 component IDs, 57 categories, zero registry
  errors, zero Knowledge warnings. The existing 937 factory review warnings
  were not suppressed.
- `npm run e2e` using installed Windows Chrome and a disposable account
  store: 181 browser assertions passed on the final UI path, including the
  source-only unreviewed backup, reviewed public ZIP, original private ZIP,
  loaded iframe CSP and accessible skill values. No production or founder
  account was used.

Run with a disposable account store and `CODELY_AI_PROVIDER=none`:

1. `node --test tests/creator.test.js`: public-only files, private-source
   backup, legacy review, arbitrary private prose, Home false positive,
   credential rejection and preservation of the original project.
2. `npm run e2e`: use installed Chrome or Chromium via `CHROME_PATH`.
   Reproduce the export review/downloads, actual loaded legacy iframe/CSP,
   and Skill Bars accessibility in the component drawer. Keep the original
   opaque-origin and network/form restrictions.
3. `npm run lint`, `npm test -- --test-concurrency=1`, `npm run check`:
   verify all 2,186 component IDs and 57 categories and generated source.
4. Independently inspect the two ZIPs. The public ZIP should include only
   page HTML, required CSS/JS and generic README. The private ZIP must retain
   complete project data. Before public review, it must contain no HTML.
5. In a separate beta composition, confirm that the backend expiry response
   matches the beta-specific UI without changing normal paid access.

The candidate does not claim hosted retention, direct-file multipage support,
general secret detection, independent acceptance or final release readiness.
Beta activation and production remain HOLD.
