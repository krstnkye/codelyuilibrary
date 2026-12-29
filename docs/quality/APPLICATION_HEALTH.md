# Codely application health and acceptance handoff

## URC-02 retry repair and independent retest

The original PR #9 head `6205fcf34413ac85b8f64fb91ae3a92aeb0b4d7a` was
rejected. The [independent report and probe](https://github.com/krstnkye/codelyuilibrary/blob/53a883c4f8b4eabdabef95faf745a5b0e33ed6a3/docs/quality/urc02/APPLICATION_HEALTH_ACCEPTANCE.md)
remain the source of that decision. The repair branch is
`codex/urc02-chat-retry`. The baseline evidence below is historical.

The retry button previously carried only a string. The retry skipped adding
a user turn and sent the live conversation through `agentHistory()`. After a
newer answer, the server received that assistant turn last. The independent
probe reproduced HTTP 400 on Windows with the original validator and a
synthetic SSE transport. The server requires a final user turn.

The first repair at `4ba8f7b` regenerated the interrupted answer in place.
The follow-up implements [Codex 01's retry contract](https://github.com/krstnkye/codelyuilibrary/blob/142de20/docs/quality/urc02/ASK_CODELY_RETRY_CONTRACT.md).
Latest retries reuse their slot. Historical retries append a visible
“Retrying previous request” turn and mark the original failure “Retried
below”. The selected ID and slot membership guard against stale actions.
Send up to five completed AI exchanges in chronological order, including
newer answers, then the selected original prompt. Preserve the original
page, component, platform and mode. Memory follows current opt-in.
The API, project storage and server validation remain intact. Manual retry
can incur another provider request after an ambiguous interruption.

PR #12 at `a094308` independently appends a new prompt. The two
implementations overlap in app.js. Integrate only one after independent
QA. This branch retains the request guard, tab recovery and preview gate
from PR #11. Keep PR #10 and the separate Track B changes out of this diff.

One active request owns the status lookup and stream. Stop makes the
interrupted turn retryable. New Chat invalidates the request before
aborting. Only completed responses enter model context. HTTP 400 remains
visible. Tab recovery uses sessionStorage with the authenticated owner ID.
Explicit sign-out clears session storage. A pending turn restores as an
interruption. The local helper restores as plain text. Storage failure
leaves the live transcript available and shows a recovery warning. No
cross-device or project-level chat history is implied.

The legacy preview uses IntersectionObserver to assign srcdoc. Holding the
observer callback through the old 900 ms assertion reproduced an empty
document. Releasing it produced an opaque allow-scripts iframe with
restrictive CSP. The browser check now scrolls the first iframe into view,
waits for its srcdoc and checks the live policy. The security boundaries
are unchanged.

Five fresh Chromium contexts per revision measured category navigation
to first iframe, assigned srcdoc and observed CSP meta. On `6205fcf`
the respective ranges were 568–727, 732–883 and 905–1,095 ms. On the
follow-up working tree they were 484–719, 619–871 and 775–1,043 ms.
All ten loaded frames passed. These are readiness observations, including
Playwright polling, and do not measure rendering speed improvements.

### Codex 03 retest

Run `npm ci --ignore-scripts`,
`node --test --test-concurrency=1 tests/ai-agent.test.js tests/ai-provider.test.js tests/ai-modes-memory.test.js tests/server.test.js`,
`npm run verify -- --browser`,
`npm run qa:registry` and
`node --test --test-concurrency=1 tests/beta.test.js qa/agent03/contracts.cjs qa/agent03/http.cjs`
against the exact published head in isolated synthetic mode. The browser
gate includes `npm run e2e:chat-retry`. Run the original QA probes from
`53a883c` using a writable temporary directory. Confirm the request sequence
Retry this request, Different request, Retry this request. Check the
original page and mode, later answer preservation, duplicate prevention,
refresh, project reopening, sign-out, cancellation and late response
isolation. Check the actual iframe CSP with the original browser gates.
No hosted provider was contacted. Review tab retention and any project
scoping requirements with Codex 01 before promotion.

## Revision and scope

GitHub main and the clean OneDrive checkout resolve to
`d9b59e2195649b9cc027289cb2eb7336ae009466`. Codex 03's QA record
`9cd8386e1627cdfbd0187d11d5744b52fa288d6a` retains the URC-01 acceptance
scope. The founder preview and this audit use PR #8 at
`a656a11fac30a2918c6aa59947ee8c3cc9aae4ed`. The isolated
`codex/application-health` branch adds the repairs in this report.

PR #8 contains the PR #7 integration `08e7948`, including Claude 02's
creative work from `17c5579`, the component fixes from `c07daca`, and
the earlier Studio and export repairs in `fdc4415`. It also includes
the date picker, tooltip, Agent Pack and five sample repairs. PR #5
at `9cde614` still carries separate loader and JSX changes. The shared
Studio repair is already present. Compare those changes selectively
when integrating. Claude 02 owns Atlas and Studio design. This batch
adds accessible headings using the existing Studio pattern.

## Checks and findings

- Windows, Node 24, Chromium, synthetic accounts, isolated loopback
  storage and provider disabled. Baseline `npm run verify -- --browser`
  passed 295 units and maintained browser checks. Seven beta tests,
  29 contract and HTTP checks and 12 held-out search cases passed.
- Registry validation found 2,186 IDs, 57 categories, zero errors,
  zero exact HTML/CSS/JS duplicates and 937 missing selector annotations.
  Thirty recipes contain URL strings. Review actual network dependencies
  per export. The registry advertises framework adapters, with runtime
  compatibility still requiring target-specific verification.
- A Chromium sweep used the union of member sidebar destinations and
  registered views, excluding auth, admin and error handlers. At 1440
  and 360px it sampled 53 routes per width. Empty search, invalid share,
  Atlas, Reference, Motion and Director lacked primary headings. After
  repair all 106 checks found content, one heading and no document
  overflow, page errors or failed local requests. This is a route smoke
  test. Interaction coverage comes from the maintained suites.
- The library inherited the 100-item cap intended for short suggestions.
  Full catalog results now support paging and category counts. The
  Systeme.io query reached all 2,186 advertised records. The shared
  ranker caches up to 24 term scores per record. Broad results remain
  a relevance concern. In particular, responsive navigation returned
  1,150 records. Verify the relevance of later pages before changing
  ranking weights.
- Ask Codely now recognizes CRLF event boundaries and interrupted
  streams, reports server progress and distinguishes access errors.
  A new conversation ignores pending results from the previous one.
  Retry uses the original message. The local registry count answer
  showed the actual inventory and disclosed its origin. Live provider
  execution remains unverified. Component links and code copying exist.
  The client sends page, platform and selected component. The server
  can accept an authorized project ID, but the chat UI does not currently
  submit one. Private project context needs a deliberate user choice.

## Performance

Run the following from each checkout with the same Node version.
The first pass warms the registry. Compare the median of the next eight.
The local eight-query batch took 122 ms cold and 73 ms warm before
the repair, then 116 ms cold and 6 ms warm. This measures search
only. Startup still uses eager recipes. Integration of the dormant
loader needs authenticated chunk delivery and asynchronous caller tests.

```js
const R = require('./core/registry');
const reg = R.build(require('./tools/lib/registry').loadRegistry('.').recipes, {});
const queries = ['animated hero', 'responsive navigation', 'gradient pricing card',
  'interactive cursor', 'dark saas dashboard', 'Systeme.io', 'neon glow button', 'button'];
const times = [];
for (let n = 0; n < 9; n++) {
  const start = performance.now();
  for (const q of queries) R.query(reg, { q });
  times.push(performance.now() - start);
}
console.log(times, times.slice(1).sort((a, b) => a - b)[4]);
```

## Codex 01 and Codex 03

Codex 01 should review the PR #8 authenticated Agent Pack endpoint,
the project-context consent boundary and the export runtime declaration.
Complete websites need HTTP for nested navigation. Keep the founder
preview and isolated QA environments separate. No migration is required.

Codex 03 should verify the exact branch SHA with the commands below.
Repeat the member route sweep at both widths. Check the six headings
with assistive technology, confirm search pagination beyond 100 and
test permission denial, cancellation, retry, interrupted streams,
source links and fresh-chat isolation. Verify account switching,
draft recovery, the downloaded Agent Pack and the 360px admin controls.
Record any provider-dependent work separately from local results.

```text
npm ci --ignore-scripts
npm run verify -- --browser
npm run e2e:studio
node --test tests/beta.test.js
node --test qa/agent03/contracts.cjs qa/agent03/http.cjs
node qa/agent03/search-heldout-acceptance.cjs
```

Controlled beta remains inactive. Production remains on hold.
