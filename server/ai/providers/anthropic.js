/* Codely AI provider adapter: Anthropic Claude (official @anthropic-ai/sdk).
   Pass `client` to use a fake client in tests. */
'use strict';
const util = require('./util.js');

const DEFAULT_MODEL = 'claude-opus-5-5';

function textOf(message) {
  return (message.content || []).filter(function (b) { return b.type === 'text'; }).map(function (b) { return b.text; }).join('');
}
/* Neutral messages -> Anthropic messages. */
function toMessages(messages) {
  return messages.map(function (m) {
    if (m.role === 'tool') return { role: 'user', content: m.results.map(function (r) { return { type: 'tool_result', tool_use_id: r.id, content: JSON.stringify(r.content) }; }) };
    if (m.role === 'assistant') return { role: 'assistant', content: m.raw && m.raw.anthropic ? m.raw.anthropic : String(m.content || '') };
    return { role: 'user', content: String(m.content) };
  });
}

function createAnthropic(opts) {
  const model = opts.model || DEFAULT_MODEL;
  const timeoutMs = opts.timeoutMs || 120000;
  let client = opts.client || null;
  if (!client) {
    let Anthropic;
    try { Anthropic = require('@anthropic-ai/sdk'); } catch (e) {
      const err = new Error('The @anthropic-ai/sdk package is not installed. Run "npm install" in the Codely folder.');
      err.code = 'SDK_MISSING'; throw err;
    }
    const Ctor = Anthropic.default || Anthropic;
    client = new Ctor({ apiKey: opts.apiKey, maxRetries: 2, timeout: timeoutMs });
  }
  function params(req, json) {
    const p = { model: model, max_tokens: req.maxTokens || 32000, system: req.system, messages: toMessages(req.messages) };
    p.output_config = json ? { effort: 'medium', format: { type: 'json_schema', schema: req.schema } } : { effort: 'low' };
    if (req.tools && req.tools.length) p.tools = req.tools.map(function (t) { return { name: t.name, description: t.description, input_schema: t.parameters }; });
    return p;
  }
  function usageOf(m) { return m.usage ? { inputTokens: m.usage.input_tokens || 0, outputTokens: m.usage.output_tokens || 0 } : null; }
  async function turn(req, onDelta) {
    const t = util.withTimeout(req.signal, req.timeoutMs || timeoutMs);
    try {
      const stream = client.messages.stream(params(req, false), { signal: t.signal });
      let sent = false;
      if (stream[Symbol.asyncIterator]) {
        for await (const ev of stream) {
          if (ev.type === 'content_block_delta' && ev.delta && ev.delta.type === 'text_delta') { sent = true; if (onDelta) onDelta(ev.delta.text); }
        }
      }
      const message = await stream.finalMessage();
      const text = textOf(message);
      if (!sent && text && onDelta) onDelta(text);
      const toolCalls = (message.content || []).filter(function (b) { return b.type === 'tool_use'; }).map(function (b) { return { id: b.id, name: b.name, args: b.input || {} }; });
      return { text: text, toolCalls: toolCalls, raw: { anthropic: message.content }, refused: message.stop_reason === 'refusal', truncated: message.stop_reason === 'max_tokens', usage: usageOf(message) };
    } catch (e) { throw util.timeoutAware(e, t, req.signal); } finally { t.done(); }
  }
  return {
    id: 'anthropic', name: 'Anthropic Claude', model: model,
    capabilities: { stream: true, tools: true, json: true },
    turn: turn,
    streamText: function (req, onDelta) { return turn(Object.assign({}, req, { tools: null }), onDelta); },
    generateJSON: async function (req) {
      const stream = client.messages.stream(params(req, true), req.signal ? { signal: req.signal } : undefined);
      const message = await stream.finalMessage();
      return { refused: message.stop_reason === 'refusal', text: textOf(message), truncated: message.stop_reason === 'max_tokens', usage: usageOf(message) };
    }
  };
}

module.exports = { createAnthropic: createAnthropic, DEFAULT_MODEL: DEFAULT_MODEL };
