# Codely AI agent: progress and plan

How it works and why: `docs/CODELY_AI_ARCHITECTURE.md`.

## Phase status (2026-12-09)

| Phase | Status | Evidence |
|---|---|---|
| 1. Audit current helper and hosting | Done | Before: chat was keyword rules only (`chatRespond` in `app.js`); AI Studio was Claude-only; static app + small Node server; no `.env` on the PC. |
| 2. Provider-independent AI infrastructure | Done | `server/ai/index.js` + adapters for Gemini, Claude, OpenAI, DeepSeek, Ollama: streaming, tools, JSON, usage, timeouts, cancellation. Keys server-side. |
| 3. Knowledge Core on the real registry | Done | `server/knowledge/`: 809 published components across 57 categories, lessons, 42 prompts and typed approved resources. Auto-rebuild on file change; committed metadata/content drift fails `--check`. |
| 4. Indexed retrieval and read-only tools | Done | BM25 + filters; 10 validated read-only tools (7 component/doc tools + 3 prompt tools). |
| 5. Chat connected to real AI | Done (simulated model only) | `/api/ai/chat` SSE, tool loop, component cards with working actions, Stop, Try again. Browser-tested with a simulated Gemini; **live model run pending a key**. |
| 5a. Historical retry | Engineering verification | Append a labeled attempt for historical failures. Keep newer exchanges, retain the original mode and page, and include recent completed pairs plus the selected question. The current authenticated tab recovers on refresh. See `npm run e2e:chat-retry`. |
| 6. Specialized modes | Done | `server/ai/modes.js`: Guide, Designer, Developer, Animator, Remix, Architect, Debugger, Tutor, Prompt Engineer, Reviewer. Auto picks one per message (keywords + code detection); "Mode" picker in the chat (shown only when a model is connected). Each answer is labelled with its mode. |
| 7. Memory | Done (guest, this device) | `core/agent-memory.js` + "Memory" panel in the chat: add, edit, delete, forget everything, on/off. Stored in localStorage only; refuses passwords, keys and card numbers; max 20 notes × 240 chars; sent only while on. The chat also knows which component page is open. **Not yet:** per-account memory synced through `server/auth.js`, conversation summaries (history is bounded to the last 12 turns instead). |
| 8. Prompts, Remix, Playground integration | Done (expanded library) | Codely Prompts: `content/prompts.js` (42 original reviewed prompts), `core/prompts.js` (fill-in + validator), `#prompts` page with search, categories, context, Copy and Markdown download. AI tools `searchPrompts`, `getPromptDetails`, `customizePrompt`. Product status remains in-progress. |
| 9. Sync with Component Factory | Done | `npm run components:export` now runs the knowledge sync automatically (skip with `--no-knowledge-sync`). Sync validates components and prompts and diffs both. Drafts in `factory/drafts` are never ingested. |
| 10. Better retrieval, more providers | Done (no paid services) | Typo tolerance (edit distance 1–2 against the index vocabulary), Filipino/Taglish synonyms. About 0.2 ms per search. Embeddings not needed so far; revisit if the live eval shows misses. |
| 11. Evaluation, security, performance | Done offline, live pending | `tests/ai-eval.test.js`, `tests/ai-modes-memory.test.js`, `tests/knowledge.test.js`: prompt tools, typos, read-only proof, hostile tool arguments, drafts/secrets excluded, speed. `npm run ai:eval` runs 7 live scenarios (recommend, not-found honesty, count, debug mode, prompts, prompt injection, Taglish) against the real provider. The script was run against a simulated model and correctly flagged its canned answers; **a real run needs a key**. |
| 12. AI-3 backend interface | Done; frontend pending | Additive versioned Studio readiness/error contract plus chat progress/completion metadata. Existing endpoints and events remain compatible; project modifications stay disabled until explicitly approved. |
| 13. Intelligent project handoff | Done for standalone compiler projects | Bounded Project Context Composer and complete Agent Pack reuse canonical project, Project Brain, compiler, Quality Engine and ZIP infrastructure. Unsupported frameworks/full-stack claims are rejected. |

Also fixed: temporary passwords from the admin approval flow could contain the word "undefined" (alphabet off by one in `server/auth.js`).

## Live check (do this once a key is set)

1. Put `GEMINI_API_KEY=...` in `.env`, restart `npm start`.
2. Run `npm run ai:eval`. All 7 scenarios should pass.
3. In the chat try: a mode from the picker, the Memory panel ("I build on Systeme.io"), and "Adapt with Codely AI" on a prompt page.
4. Check `GET /api/ai/status` usage numbers.
5. Only then mark Codely AI as functional in `data/product-registry.json`.

## Next implementation priorities

1. Live model check (above).
2. Account memory: store memory notes per signed-in user on the server (`server/auth.js` session), with the same panel.
3. Code-aware chat in the Playground: send the editor's current code as context; "Explain this code" action.
4. Save adapted prompts to a project; a review flow for new official prompts (drafts never auto-publish).
5. Mascot reactions to AI events (`ai-thinking` / `ai-done` are already emitted).
6. Validate AI-generated code (HTML parse + accessibility check) before offering "Open in Playground".
