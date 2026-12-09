/* Codely AI: provider registry.
   Picks the model provider from server settings (.env). The rest of Codely only talks to the
   adapter interface below, so the model can be swapped without touching the app:

     adapter.id, adapter.name, adapter.model, adapter.capabilities
     adapter.turn({system, messages, tools, maxTokens, temperature, signal, timeoutMs}, onDelta)
        -> {text, toolCalls:[{id,name,args}], raw, refused, truncated, usage}
     adapter.streamText(req, onDelta)  (turn without tools)
     adapter.generateJSON({system, messages, schema, maxTokens, signal}) -> {refused, text, truncated, usage}

   Settings:
     CODELY_AI_PROVIDER   gemini | anthropic | openai | deepseek | ollama | none
                          (empty = first of gemini, anthropic, openai, deepseek that has a key)
     GEMINI_API_KEY, ANTHROPIC_API_KEY, OPENAI_API_KEY, DEEPSEEK_API_KEY
     CODELY_AI_MODEL      model id (required for openai, deepseek and ollama)
     CODELY_AI_BASE_URL   optional base URL override for openai / deepseek / ollama
     CODELY_AI_THINKING   Gemini thinking level (optional)
     CODELY_AI_TIMEOUT_MS request timeout (default 60000) */
'use strict';
const { createGemini } = require('./providers/gemini.js');
const { createAnthropic } = require('./providers/anthropic.js');
const { createOpenAICompatible } = require('./providers/openai-compatible.js');

const PROVIDERS = {
  gemini: { key: 'GEMINI_API_KEY', label: 'Google Gemini', make: function (o) { return createGemini(o); } },
  anthropic: { key: 'ANTHROPIC_API_KEY', label: 'Anthropic Claude', make: function (o) { return createAnthropic(o); } },
  openai: { key: 'OPENAI_API_KEY', label: 'OpenAI', make: function (o) { return createOpenAICompatible(Object.assign({ id: 'openai', name: 'OpenAI', baseUrl: o.baseUrl || 'https://api.openai.com/v1', strictJson: true }, o)); } },
  deepseek: { key: 'DEEPSEEK_API_KEY', label: 'DeepSeek', make: function (o) { return createOpenAICompatible(Object.assign({ id: 'deepseek', name: 'DeepSeek', baseUrl: o.baseUrl || 'https://api.deepseek.com' }, o)); } },
  ollama: { key: null, label: 'Ollama (local)', make: function (o) { return createOpenAICompatible(Object.assign({ id: 'ollama', name: 'Ollama (local)', baseUrl: o.baseUrl || 'http://127.0.0.1:11434/v1', streamUsage: false }, o)); } }
};
const AUTO_ORDER = ['gemini', 'anthropic', 'openai', 'deepseek'];

/* selectAdapter(env, overrides) -> {adapter} or {adapter:null, reason}
   overrides: {fetch, anthropicClient} for tests. */
function selectAdapter(env, overrides) {
  env = env || {}; overrides = overrides || {};
  const wanted = String(env.CODELY_AI_PROVIDER || '').trim().toLowerCase();
  if (wanted === 'none' || wanted === 'off') return { adapter: null, reason: 'AI is turned off (CODELY_AI_PROVIDER=none).' };
  if (wanted && !PROVIDERS[wanted]) return { adapter: null, reason: 'Unknown CODELY_AI_PROVIDER "' + wanted + '". Use ' + Object.keys(PROVIDERS).join(', ') + ' or none.' };
  const candidates = wanted ? [wanted] : AUTO_ORDER;
  for (const id of candidates) {
    const p = PROVIDERS[id];
    const apiKey = p.key ? env[p.key] : undefined;
    const hasClient = id === 'anthropic' && overrides.anthropicClient;
    if (p.key && !apiKey && !hasClient) continue;
    try {
      return { adapter: p.make({ apiKey: apiKey, model: env.CODELY_AI_MODEL || undefined, baseUrl: env.CODELY_AI_BASE_URL || undefined, thinking: env.CODELY_AI_THINKING || undefined, timeoutMs: +env.CODELY_AI_TIMEOUT_MS || undefined, fetch: overrides.fetch, client: hasClient ? overrides.anthropicClient : undefined }) };
    } catch (e) {
      return { adapter: null, reason: e.message };
    }
  }
  if (wanted) return { adapter: null, reason: 'No ' + PROVIDERS[wanted].key + ' is set on the server.' };
  return { adapter: null, reason: 'No AI key is set on the server (for example GEMINI_API_KEY in .env).' };
}

module.exports = { selectAdapter: selectAdapter, PROVIDERS: PROVIDERS };
