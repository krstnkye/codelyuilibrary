# Codely AI agent: progress and plan

How it works and why: `docs/CODELY_AI_ARCHITECTURE.md`.

## Phase status (2026-12-09)

| Phase | Status | Evidence |
|---|---|---|
| 1. Audit current helper and hosting | Done | Before: chat was keyword rules only (`chatRespond` in `app.js`); AI Studio was Claude-only; static app + small Node server; no `.env` on the PC. |
| 2. Provider-independent AI infrastructure | Done | `server/ai/index.js` + adapters for Gemini, Claude, OpenAI, DeepSeek, Ollama: streaming, tools, JSON, usage, timeouts, cancellation. Keys server-side. |
| 3. Knowledge Core on the real registry | Done | `server/knowledge/`: 473 components, 46 categories, 11 lessons, 6 products, page map. Auto-rebuild on file change. |
| 4. Indexed retrieval and read-only tools | Done | BM25 + filters; 7 validated read-only tools. |
| 5. Chat connected to real AI | Done (simulated model only) | `/api/ai/chat` SSE, tool loop, component cards with working actions, Stop, Try again. Browser-tested with a simulated Gemini (tool call + answer); **live model run pending a key**. |
| 6. Specialized modes | Next | Guide, Designer, Developer, Animator, Remix, Architect, Debugger, Tutor, Prompt Engineer, Reviewer as instruction + tool sets on the same orchestrator, auto-selected with a manual picker. |
| 7. Conversation, project and preference memory | Planned | Guest: localStorage with view/edit/delete. Signed-in: per-account files in `.data/` via `server/auth.js`. Conversation summaries to bound context. |
| 8. Prompts, Remix, Playground integration | Partly | Remix and Playground buttons work from chat. Codely Prompts does not exist yet (needs a prompt registry first). |
| 9. Sync with Component Factory | Done (first version) | `npm run knowledge:sync` with diff + validation report; `npm run check` includes it; drafts excluded. |
| 10. Semantic search, more providers | Providers done; semantic later | Add embeddings only if keyword retrieval misses; options: local embeddings, or pgvector if hosting moves to Supabase. |
| 11. Evaluation, security, performance | Started | `tests/knowledge.test.js` covers counts, category/style search, missing components, real source, invalid tool args, unauthorized tools, bounded loops, daily cap. Still needed: live-model eval set, latency/cost measurements, prompt-injection cases with a live model, cross-user memory tests (after Phase 7). |

## Live check (do this once a key is set)

1. Put `GEMINI_API_KEY=...` in `.env`, restart `npm start`.
2. In the chat, ask: "how many components?" (instant), "neon pricing card for Systeme.io" (expect a tool call and real cards), "do you have a 3D globe component?" (expect an honest "not yet" if none exists), "show me the code of <a real component>", "what AI are you?" (expect Codely AI powered by Gemini).
3. Check `GET /api/ai/status` usage numbers.
4. Only then mark Codely AI as functional in `data/product-registry.json`.

## Next implementation priorities

1. Live model check (above).
2. Phase 6 modes with a mode picker in the chat header.
3. Phase 7 guest memory (localStorage) with a "What Codely remembers" panel; then account memory using `server/auth.js`.
4. Code-aware chat: send the open Playground/component code as context; "Explain this code" action.
5. Codely Prompts registry (schema, validator, first prompts) so the agent can retrieve real prompts.
