# Codely AI agent: audit and build plan

Goal: turn Codely AI from a rule-based helper into a real AI agent, without losing what already works, without hard-wiring one model vendor, and with every key kept on the server.

## Phase 1: audit (done, 2026-12-09)

What existed before this work:

| Piece | Where | What it did |
|---|---|---|
| Ask Codely AI chat | `app.js` (`chatSend`, `chatRespond`), `#chat` in `index.html` | Keyword rules (where/fix/build...) that answer with canned HTML. Opened from the floating "Ask AI" button and the command menu. No model. |
| AI Studio (7 modes) | `platform/studio.js`, `core/ai.js` | Generate, Remix, Repair, Explain, Convert, Brand, Page. Structured `RESULT_SCHEMA` output, strict `validate()`, deterministic demo engine built from the library. |
| Server endpoint | `serve.js` `/api/ai`, `/api/ai/status` | Same-origin check, rate limit, 200 KB body limit, key from `.env`. |
| Provider | `server/ai-provider.js` | Anthropic only, hard-wired. |
| Mascot | `platform/shell.js` `CX.mascot`, `CX.mascotEvent` | States (thinking, celebrating, confused...) already driven by `Codely.emit('ai-thinking' / 'ai-done' / 'error')`. |

Findings:
- The chat, which users meet first, had no AI at all and told users "Generative AI is not connected yet".
- The AI Studio pipeline was solid (schema + validation + sandboxed preview) but tied to one vendor.
- No `.env` on this PC, so everything ran in demo mode.
- Security basics were right (no keys in the browser, `.env`/`server/` never served, CSP `connect-src 'self'`). The new work keeps all of that.

## Phase 2: provider-independent architecture (done)

- `server/ai/index.js` picks the provider from `.env` (`CODELY_AI_PROVIDER`, else the first key found, Gemini first).
- Every provider implements one small interface: `generateJSON()` for AI Studio and `streamText()` for chat.
- `server/ai/providers/gemini.js`: Google Gemini over REST (`generateContent`, `streamGenerateContent?alt=sse`), no SDK, key in the `x-goog-api-key` header. Default model `gemini-3.5-flash-lite`; set `CODELY_AI_MODEL` for Flash.
- `server/ai/providers/anthropic.js`: the existing Claude path, moved behind the same interface.
- Adding a provider = one new file in `server/ai/providers/` + one line in `PROVIDERS`.

## First vertical slice: the chat is now an agent (done)

- `POST /api/ai/chat` streams the answer as Server-Sent Events (same security checks as `/api/ai`).
- `server/ai/agent.js`: Codely's persona and rules (beginner-friendly, answers in the user's language incl. Taglish, accessible code, no invented facts, no other brands), a map of Codely pages, and the components that match the question.
- Grounding: the browser searches the real component registry (`CodelyRegistry.query`) and sends the top matches; the model may only link components from that list, as `#component/<id>`. This is the first step of RAG.
- `core/agent-client.js`: status, context, streaming reader and a safe markdown renderer (everything escaped; links only to `#routes` and `https`).
- Without a key the chat falls back to the original rule-based helper, unchanged, and says so honestly.
- Tests: `tests/ai-agent.test.js` (provider choice, Gemini request shape, errors, SSE streaming, grounding, input limits, markdown safety) plus server endpoint checks.

## Next phases (proposed order)

Each phase ships as a working slice, tested, committed and pushed.

3. **Knowledge core**: a server-side index of all components (name, category, tags, description, a11y notes) plus Codely docs and lessons, built from the recipe files, so the agent can search without the browser.
4. **RAG retrieval**: keyword + tag scoring first (no extra cost); optional embeddings later only with approval, since they add API calls.
5. **Agent tools**: the model calls Codely functions (search components, get component code, open in Playground, run Repair/Convert, check accessibility), shown to the user as clear action buttons that really work.
6. **Code-aware chat**: send the open Playground or component code with the question; answers that change code open in the sandboxed preview first.
7. **Specialized modes**: Builder, Debugger, Teacher, Platform guide (Systeme.io, WordPress, Webflow, Shopify), each a system prompt and tool set on the same agent.
8. **Memory**: per-browser conversation history and preferences (platform, brand kit, language) in localStorage, with a clear "forget" control. No server-side storage of user data without a decision.
9. **Mascot integration**: map agent states (thinking, using a tool, success, error) to the mascot's existing states in the chat header and AI Studio.
10. **AI Studio on the agent**: reuse the same knowledge and tools in the 7 modes.
11. **Safety and quality**: output checks, prompt-injection guards for pasted code, rate limits per feature, evaluation prompts with expected answers.
12. **Usage and cost controls**: token counts per request, a daily cap setting, and a visible usage panel.

## Running it

1. Copy `.env.example` to `.env` and set `GEMINI_API_KEY`.
2. `npm start` and open http://localhost:8080. The chat header shows "AI agent · Google Gemini".
