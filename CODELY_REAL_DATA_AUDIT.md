# Codely real-data audit

Date: 2026-12-12
Inspected commit: `36eead418027e473573005b5e1c67e7e112e77a8`

## Classification

| User-facing area | Current data source | Truth status | Persistence gap | Priority remediation |
|---|---|---|---|---|
| Sign-in, paid access and profile | Protected `accounts.json` selected by `CODELY_DATA_DIR` | Real server-confirmed account state | Single filesystem; sessions disappear at restart | PostgreSQL identity/session adapter while retaining current auth/API behavior |
| Admin account list, statuses and access periods | Live account store queries | Real; no fabricated user totals | No durable admin audit beyond fields/log output; no multi-instance consistency | Database queries plus immutable admin audit events and durable sessions |
| Account avatar | Bounded data URL inside account record | Real when uploaded | Bloats JSON and has no shared object lifecycle | Private asset object plus profile reference |
| Dashboard project/collection/favorite counts | `codely-ws-v1` and `codely-fav` in this browser | Real for the current browser only | Can be mistaken for account-wide totals; not cross-device | Label as local until synchronized, then query account repositories |
| Component catalog and Knowledge counts | Version-controlled generated registries | Real product inventory | Not user data; no database migration required | Keep generated and validated in Git/release artifacts |
| Legacy projects and component versions | `codely-ws-v1` | Real local work | Device/browser-only; local owner is not an account identity | Explicit per-account import with legacy normalization and conflict report |
| Creator projects/recovery | `codely-ws-v1.settings`; optional explicit account copy in `projects.json` | Real drafts and confirmed server copies are clearly distinguished | Unsynced local drafts remain device-specific | Keep local recovery, make confirmed database copy authoritative only after explicit user action |
| Favorites and collections | Browser localStorage | Real personalization | No account isolation or cross-device synchronization | Account-scoped favorites/collections tables; additive import |
| Brand Kits and logos | Browser localStorage; logo embedded as data URL | Real local configuration | Not shared; no private asset storage | Brand-profile tables plus private object storage |
| Theme, motion, sound and layout preferences | Browser localStorage | Real local preferences | Device-specific by design | Keep as cache initially; optionally synchronize selected settings |
| Playground draft | `codely-pg-draft` | Real recoverable local draft | One browser only | Preserve offline/local behavior; offer explicit attach/import |
| AI Studio results/history | Results generated in demo or provider mode; up to 40 local history records | Demo results are clearly labelled; provider results are real responses | History is local; no durable per-account conversation store | Add consented private conversation/generation records with retention/deletion controls |
| Ask Codely conversation | Current page state; optional local AI memory notes | Conversation is not presented as durable | Lost when page/session ends; memory is browser-local | Durable conversation feature only after privacy/retention design |
| AI usage numbers | Process-memory counters | Accurate only for the current process/day; explicitly marked non-durable | Restart and multi-instance bypass | Transactional usage ledger and allowance reservation |
| Client workspace/Brand Vault backend | `client-workspaces.json` contract | Real if API-created; no product UI currently exposes full workflow | Single file and mostly unused | Migrate contract to database before enabling professional UI |
| Forms/leads | Display-only forms; compiler states that no data was sent | Honest unavailable state | No submission/lead storage | Remain disabled until consent, retention, spam and authorization contracts exist |
| Pricing | Free available; Pro/Team disabled as “Coming Soon” | Honest product positioning, not transactions | No billing/subscription backend | Do not enable until payment and entitlement service is approved |
| AI Studio without provider | Deterministic library-backed demo engine | Clearly labelled demo | No hosted model | Keep honest degraded mode |
| Component/demo content | Original design examples and explicit placeholders | Legitimate example content | Must never be aggregated as business/customer activity | Keep examples separate from user/business records |
| Share links | Encoded read-only code in URL | Real portable copy, not hosted persistence | Link can expose whatever user embeds | Keep non-sensitive; future private share uses scoped server grants |
| Notifications/activity/analytics | No durable general-purpose system | Mostly absent rather than fabricated | No cross-device activity or real product analytics | Add only measured events with privacy policy and retention |

## Confirmed strengths

- Authentication, admin actions and account profiles use real server records.
- Optimistic project revisions reject stale account writes.
- Failed or unconfirmed network writes do not claim successful synchronization.
- Demo AI, unavailable forms, unsupported project adapters and Coming Soon plans are labelled honestly.
- Component/resource counts come from registries rather than invented marketing numbers.
- New browser workspaces start from empty arrays unless the user chooses a kit or creates content.

## Confirmed risks

1. Browser-local data is not namespaced by signed-in account. Signing out does not make a separate `codely-ws-v1` store.
2. “Dashboard” values describe one browser but are not explicitly an account-wide database view.
3. Profile images and Brand Kit logos are embedded in JSON/localStorage instead of private object storage.
4. Account/session/AI state has mixed durability: accounts persist, sessions/limits do not.
5. The three JSON stores cannot guarantee one transaction across account, project and professional records.
6. No general backup/restore automation exists for real user records.

## Prioritized remediation matrix

| Priority | Remediation | Acceptance evidence |
|---|---|---|
| P0 | Confirm and privately back up founder account plus per-browser workspace exports | Encrypted checksummed backups; no secrets in Git; founder identity decision recorded privately |
| P0 | Add provider-independent PostgreSQL persistence interfaces and isolated migration tests | Current API/security tests run against JSON and PostgreSQL adapters; no frontend fork |
| P0 | Durable sessions, tenant isolation and optimistic project transaction | Two application instances share identity/project state; stale update returns conflict |
| P1 | Account-scoped favorites, collections, settings and Brand profiles | Device A writes; Device B reads; account B denied |
| P1 | Private asset storage and metadata | Valid upload survives restart/device change; unauthorized access denied; deletion/backup tested |
| P1 | Durable AI usage reservation and ledger | Concurrent requests across two instances cannot exceed allowance |
| P2 | Explicit browser-local import/reconciliation UX | Dry run reports adds/conflicts/skips; import is idempotent and never silently overwrites |
| P2 | Real admin health/usage/audit queries | Every displayed value traces to a query or measured runtime health signal |
| P3 | General activity/notifications only after policy approval | Consent, retention, deletion and authorization tests exist before UI activation |
