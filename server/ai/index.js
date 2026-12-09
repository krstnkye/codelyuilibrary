/* Codely AI: provider registry.
   Picks the model provider from server settings (.env). The rest of Codely only talks to the
   small adapter interface below, so the model can be swapped without touching the app:

     adapter.id, adapter.name, adapter.model
     adapter.generateJSON({system, messages, schema, maxTokens, signal}) -> {refused, text, truncated}
     adapter.streamText({system, messages, maxTokens, signal}, onDelta)  -> {refused, text, truncated}

   Settings:
     CODELY_AI_PROVIDER  gemini | anthropic | none   (empty = first one that has a key, Gemini first)
     GEMINI_API_KEY      Google AI Studio key
     ANTHROPIC_API_KEY   Anthropic key
     CODELY_AI_MODEL     model id for the chosen provider (optional)
     CODELY_AI_THINKING  Gemini thinking level: minimal | low | medium | high (optional) */
'use strict';
const { createGemini } = require('./providers/gemini.js');
const { createAnthropic } = require('./providers/anthropic.js');

const PROVIDERS = {
  gemini: { key: 'GEMINI_API_KEY', label: 'Google Gemini', make: function (o) { return createGemini(o); } },
  anthropic: { key: 'ANTHROPIC_API_KEY', label: 'Anthropic Claude', make: function (o) { return createAnthropic(o); } }
};
const ORDER = ['gemini', 'anthropic'];

/* selectAdapter(env, overrides) -> {adapter} or {adapter:null, reason}
   overrides: {fetch, anthropicClient} for tests. */
function selectAdapter(env, overrides) {
  env = env || {}; overrides = overrides || {};
  const wanted = String(env.CODELY_AI_PROVIDER || '').trim().toLowerCase();
  if (wanted === 'none' || wanted === 'off') return { adapter: null, reason: 'AI is turned off (CODELY_AI_PROVIDER=none).' };
  if (wanted && !PROVIDERS[wanted]) return { adapter: null, reason: 'Unknown CODELY_AI_PROVIDER "' + wanted + '". Use gemini or anthropic.' };
  const candidates = wanted ? [wanted] : ORDER;
  for (const id of candidates) {
    const p = PROVIDERS[id];
    const apiKey = env[p.key];
    const hasClient = id === 'anthropic' && overrides.anthropicClient;
    if (!apiKey && !hasClient) continue;
    try {
      return { adapter: p.make({ apiKey: apiKey, model: env.CODELY_AI_MODEL || undefined, thinking: env.CODELY_AI_THINKING || undefined, fetch: overrides.fetch, client: hasClient ? overrides.anthropicClient : undefined }) };
    } catch (e) {
      return { adapter: null, reason: e.message };
    }
  }
  if (wanted) return { adapter: null, reason: 'No ' + PROVIDERS[wanted].key + ' is set on the server.' };
  return { adapter: null, reason: 'No AI key is set on the server (GEMINI_API_KEY or ANTHROPIC_API_KEY in .env).' };
}

module.exports = { selectAdapter: selectAdapter, PROVIDERS: PROVIDERS };
