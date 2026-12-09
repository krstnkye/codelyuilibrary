/* Codely AI provider adapter: Anthropic Claude (official @anthropic-ai/sdk).
   Pass `client` to use a fake client in tests. */
'use strict';

const DEFAULT_MODEL = 'claude-opus-5-5';

function textOf(message) {
  return (message.content || []).filter(function (b) { return b.type === 'text'; }).map(function (b) { return b.text; }).join('');
}

function createAnthropic(opts) {
  const model = opts.model || DEFAULT_MODEL;
  let client = opts.client || null;
  if (!client) {
    let Anthropic;
    try { Anthropic = require('@anthropic-ai/sdk'); } catch (e) {
      const err = new Error('The @anthropic-ai/sdk package is not installed. Run "npm install" in the Codely folder.');
      err.code = 'SDK_MISSING'; throw err;
    }
    const Ctor = Anthropic.default || Anthropic;
    client = new Ctor({ apiKey: opts.apiKey, maxRetries: 2, timeout: 120000 });
  }
  function params(req, json) {
    const p = { model: model, max_tokens: req.maxTokens || 32000, system: req.system, messages: req.messages.map(function (m) { return { role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.content) }; }) };
    p.output_config = json ? { effort: 'medium', format: { type: 'json_schema', schema: req.schema } } : { effort: 'low' };
    return p;
  }
  return {
    id: 'anthropic',
    name: 'Anthropic Claude',
    model: model,
    generateJSON: async function (req) {
      const stream = client.messages.stream(params(req, true), req.signal ? { signal: req.signal } : undefined);
      const message = await stream.finalMessage();
      return { refused: message.stop_reason === 'refusal', text: textOf(message), truncated: message.stop_reason === 'max_tokens' };
    },
    streamText: async function (req, onDelta) {
      const stream = client.messages.stream(params(req, false), req.signal ? { signal: req.signal } : undefined);
      let sent = false;
      if (stream[Symbol.asyncIterator]) {
        for await (const ev of stream) {
          if (ev.type === 'content_block_delta' && ev.delta && ev.delta.type === 'text_delta') { sent = true; onDelta(ev.delta.text); }
        }
      }
      const message = await stream.finalMessage();
      const text = textOf(message);
      if (!sent && text) onDelta(text);
      return { refused: message.stop_reason === 'refusal', text: text, truncated: message.stop_reason === 'max_tokens' };
    }
  };
}

module.exports = { createAnthropic: createAnthropic, DEFAULT_MODEL: DEFAULT_MODEL };
