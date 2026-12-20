# Codely AI reliability report

Candidate: `9cc93dc39f4a90b2b9398845d816ee56ddb7eea2`.

## Evidence classes

| Class | Current evidence | Status |
|---|---|---|
| Deterministic local | Structured modes, provenance, safe paths, cancellation contracts, bounded context, Agent Pack hashes | PASS in automated suite |
| Synthetic provider | Malformed output, refusal, tool caps, provider failure, cancellation and allowance behavior | PASS in automated suite |
| Authorized live provider | Real relevance, latency, billing/usage and outage behavior | NOT RUN; no owner-approved key used |

Reliability controls present: credentials remain server-side; same-origin/CSRF/body/rate controls remain enabled; tools are read-only; provenance must resolve to approved resources; cancellation blocks late results; sandbox preview remains opaque; demo mode is labelled.

Open release gates: live-provider acceptance, persistent account usage/quota storage, operational monitoring, production outage behavior, and exact project-result persistence. Deterministic and simulated passes must not be represented as hosted-model acceptance.

Reproduce:

```powershell
npm test
npm run ai:eval
node --test tests/ai*.test.js tests/knowledge.test.js tests/agent-pack.test.js
```

Raw sources: `core/ai.js`, `core/ai-contract.js`, `server/ai/`, `server/knowledge/`, `server/agent-pack.js`, `CODELY_AI_ACCEPTANCE_FRAMEWORK.md`, `docs/CODELY_AI_ARCHITECTURE.md`.
