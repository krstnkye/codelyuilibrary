# Ask Codely historical retry contract

Status: release blocker for application-health PR #9 at
`6205fcf34413ac85b8f64fb91ae3a92aeb0b4d7a`. This document records
the integration contract and does not claim a repair or independent acceptance.

## Observed failure

Codex 03's synthetic browser fixture at QA commit
`53a883c4f8b4eabdabef95faf745a5b0e33ed6a3` sends a first prompt whose
stream ends before completion, then sends and completes a different prompt.
Clicking **Try again** on the first failure posts a transcript ending in the
second prompt's assistant answer. `server/ai/agent.js` correctly returns 400:
`The last message must be from the user.` The original prompt is not resent.

PR #9 is one commit after the conditionally accepted creative base
`a656a11fac30a2918c6aa59947ee8c3cc9aae4ed`. The relevant changed code
is in `app.js`: the retry button captures `retryMessage`, but
`chatSend(msg, true)` omits the user turn while `agentSend()` serializes
`agentHistory()`. The backend validator and `/api/ai/chat` route are unchanged.

## Intended behavior for Codex 02

1. **Try again** is an explicit new attempt for the prompt attached to that
   button. The request's final message must be a non-empty `user` turn with
   that exact prompt. Do not infer the prompt from the most recent message or
   from a global variable.
2. If later turns exist, append a visibly identified retry turn to the active
   conversation before dispatch. Preserve the earlier turns and their order;
   never silently rewrite or discard them. The answer must attach to the new
   attempt. A failed retry keeps a usable retry action.
3. A future **Regenerate answer** for a successfully answered historical turn
   is a distinct operation. It needs an explicit conversation-branch rule and
   must not silently alter later turns. This release gate concerns retrying a
   failed prompt only.
4. A new chat invalidates outstanding callbacks and aborts the old request.
   Stopping or navigating away must not attach a late answer to a different
   conversation. An interrupted stream must not enter history as a completed
   assistant answer.
5. Keep account/session authorization, the server's bounded input validation,
   server rate limits, request cancellation and protected content handling.
   A 401/403/429 response must remain visible and must not become an offline
   helper answer or an apparent successful AI response.

## Server and persistence review

`server/ai/agent.js::checkInput` accepts bounded user/assistant turns and
requires a user-final transcript. `serve.js::handleChat` resolves the
authenticated member server-side and passes the request to the AI provider.
The observed 400 is caused by malformed frontend history; relaxing the server
validator would conceal the defect and risk unintended provider dispatch.
No backend repair is warranted for this reproduction.

The current file-store chat UI has no durable conversation revision or
server-side chat-request idempotency key. Concurrent attempts can race in the
browser; existing `agentCtrl` aborts the previous stream, but an upstream
provider may already have processed it. The UI must prevent accidental double
click dispatch and avoid attributing a late answer to the wrong attempt.
Manual retry is a new authorized request, not proof that an ambiguous prior
provider request was never charged. Do not auto-retry an ambiguous provider
failure. Future durable history or replay requires account ownership,
revision checks, request identifiers, bounded retention and a separate
independently tested contract. Do not imply those guarantees exist today.

## Required independent acceptance

- Replay Codex 03's exact interrupted-first-prompt, completed-second-prompt,
  historical-retry sequence from `retry-contract.cjs`. Observe the first
  prompt as the final user turn on the retry POST and a successful response.
- Exercise immediate retry, repeated click while pending, failed retry then
  retry again, new-chat cancellation, Stop, 401/403/429, and account switching
  with synthetic accounts. Verify no cross-conversation answer attachment.
- Run maintained unit, lint, check, repository/Knowledge, browser and focused
  Ask Codely regression gates on the exact reconciled application SHA.
- Confirm the candidate still descends from the accepted creative base,
  contains only reviewed repair changes, and excludes divergent Track B.

Codex 01 will reconcile the published Codex 02 repair in an isolated worktree
and provide the resulting full SHA to Codex 03. Main, beta and production stay
on HOLD until the exact candidate passes independent acceptance.
