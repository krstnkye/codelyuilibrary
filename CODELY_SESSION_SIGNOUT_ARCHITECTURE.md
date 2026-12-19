# Codely pending sign-out architecture

Status: isolated implementation candidate on `codex/p0-durable-signout-closure-audit`. It is not integrated into the founder master.

## Security boundary

The server session remains the authorization boundary. The browser marker never proves authentication or revocation and contains no cookie, token, email, account identifier, password, or CSRF value. Every protected request still requires `server/auth.js` to resolve a valid HttpOnly session.

## Pending-state protocol

1. Before requesting `/api/auth/logout`, the initiating tab conceals protected content and records `codely-signout-pending` in both `sessionStorage` and `localStorage`.
2. The `localStorage` record contains only a timestamp. Its storage event causes other same-origin tabs to conceal protected content.
3. New tabs and ordinary browser restarts read the durable marker during application initialization, render only the retry state, and revalidate with the server.
4. The shared `CX.tryRoute` dispatcher invokes `auth.guardPendingSignOut()` before resolving platform or legacy routes. This keeps already initialized tabs concealed during internal links, programmatic routing, Back/Forward, offline retries, and direct route-dispatch calls.
5. A successful logout response, or a successful session check that returns no user, is the only condition that clears the marker and reports sign-out as complete.
6. Network errors keep the application concealed. Retry is bounded with exponential backoff, reacts to the `online` event, and remains manually available.
7. A newly authenticated session clears a stale marker only after the server has accepted normal credential authentication.

## Stale-state recovery

- If no server session exists, the public sign-in shell clears the marker after `/api/auth/session` confirms that fact.
- If a valid server session still exists, the client continues the requested revocation instead of silently reopening protected content.
- A normal successful sign-in supersedes a stale marker. This prevents a marker from permanently blocking an account after the server has already returned to the public sign-in state.

## Explicit limitations

- While completely offline, the browser cannot revoke or confirm a server session. It can only conceal locally cached content and retry later.
- Clearing site data, using a browser profile that never received the marker, disabling storage, or using another device removes the client concealment signal. The still-valid server cookie/session remains governed by server expiry and revocation.
- `localStorage` coordination is limited to the same origin and browser profile. It is defense in depth, not an authorization mechanism and not a substitute for server-side session revocation.
- The current design does not create a server-side “logout requested” record. PostgreSQL session storage may later support one, but that must preserve the same fail-closed client behavior and cannot be required for the JSON founder environment.

## Permanent regression coverage

`tests/e2e-auth.js` covers:

- no refresh loop while signed out;
- protected static assets returning 401;
- same-tab concealment, Back/Forward/direct-route persistence, and retry;
- no Force Leave bypass;
- cross-tab concealment;
- internal-link, programmatic, Back, Forward and direct-dispatch concealment after application initialization;
- a newly opened tab during interrupted sign-out;
- ordinary browser restart with cookie and durable marker preserved;
- offline ambiguity without a false success message;
- successful server revocation after connectivity returns;
- stale marker removal only after the server confirms no session;
- fresh normal sign-in superseding a stale marker.

Independent Agent 03 acceptance is required before integration.
