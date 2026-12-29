# Codely application health and acceptance handoff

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
