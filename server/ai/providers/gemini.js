/* Codely AI provider adapter: Google Gemini (REST generateContent / streamGenerateContent).
   No SDK, no extra dependency: it uses the global fetch in Node 20+.
   The API key is sent in the x-goog-api-key header from the server only. */
'use strict';

const BASE = 'https://generativelanguage.googleapis.com/v1beta/models/';
const DEFAULT_MODEL = 'gemini-3.5-flash-lite';
const BLOCKED = ['SAFETY', 'RECITATION', 'BLOCKLIST', 'PROHIBITED_CONTENT', 'SPII', 'LANGUAGE'];

function httpError(message, status) { const e = new Error(message); e.status = status; return e; }

/* Gemini wants role "model" for assistant turns. */
function toContents(messages) {
  return messages.map(function (m) { return { role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: String(m.content) }] }; });
}

function partsText(candidate) {
  const parts = (candidate && candidate.content && candidate.content.parts) || [];
  return parts.filter(function (p) { return typeof p.text === 'string' && !p.thought; }).map(function (p) { return p.text; }).join('');
}

async function readError(res) {
  let detail = '';
  try { const j = await res.json(); detail = (j && j.error && j.error.message) || ''; } catch (e) { /* ignore */ }
  if (res.status === 400 && /API key/i.test(detail)) return httpError('The Gemini API key was rejected. Check GEMINI_API_KEY in .env.', 401);
  if (res.status === 401 || res.status === 403) return httpError('The Gemini API key was rejected. Check GEMINI_API_KEY in .env.', 401);
  if (res.status === 404) return httpError('Gemini model not found. Check CODELY_AI_MODEL in .env.', 502);
  if (res.status === 429) return httpError('The Gemini quota or rate limit was reached. Wait a moment and try again.', 429);
  return httpError('Gemini request failed (' + res.status + ')' + (detail ? ': ' + detail.slice(0, 200) : '') + '.', 502);
}

function checkCandidate(j) {
  if (j && j.promptFeedback && j.promptFeedback.blockReason) return { refused: true };
  const c = j && j.candidates && j.candidates[0];
  if (!c) return { refused: false, text: '', finish: '' };
  return { refused: BLOCKED.indexOf(c.finishReason) !== -1, text: partsText(c), finish: c.finishReason || '' };
}

function createGemini(opts) {
  const apiKey = opts.apiKey;
  const model = opts.model || DEFAULT_MODEL;
  const doFetch = opts.fetch || (typeof fetch === 'function' ? fetch : null);
  function headers() { return { 'content-type': 'application/json', 'x-goog-api-key': apiKey }; }
  function body(req, json) {
    const gen = { maxOutputTokens: req.maxTokens || 8192 };
    if (typeof req.temperature === 'number') gen.temperature = req.temperature;
    if (json) { gen.responseMimeType = 'application/json'; gen.responseJsonSchema = req.schema; }
    if (opts.thinking) gen.thinkingConfig = { thinkingLevel: opts.thinking };
    return JSON.stringify({ systemInstruction: { parts: [{ text: req.system }] }, contents: toContents(req.messages), generationConfig: gen });
  }

  return {
    id: 'gemini',
    name: 'Google Gemini',
    model: model,
    /* One JSON object that follows req.schema. Returns {refused, text, truncated}. */
    generateJSON: async function (req) {
      if (!doFetch) throw httpError('This Node version has no fetch. Use Node 20 or newer.', 503);
      const res = await doFetch(BASE + encodeURIComponent(model) + ':generateContent', { method: 'POST', headers: headers(), body: body(req, true), signal: req.signal });
      if (!res.ok) throw await readError(res);
      const c = checkCandidate(await res.json());
      return { refused: c.refused, text: c.text || '', truncated: c.finish === 'MAX_TOKENS' };
    },
    /* Streams plain text. Calls onDelta(text) per chunk; resolves {refused, text, truncated}. */
    streamText: async function (req, onDelta) {
      if (!doFetch) throw httpError('This Node version has no fetch. Use Node 20 or newer.', 503);
      const res = await doFetch(BASE + encodeURIComponent(model) + ':streamGenerateContent?alt=sse', { method: 'POST', headers: headers(), body: body(req, false), signal: req.signal });
      if (!res.ok) throw await readError(res);
      let buf = '', full = '', refused = false, finish = '';
      const decoder = new TextDecoder();
      function handleEvent(raw) {
        const data = raw.split(/\r?\n/).filter(function (l) { return l.indexOf('data:') === 0; }).map(function (l) { return l.slice(5).trim(); }).join('');
        if (!data) return;
        let j; try { j = JSON.parse(data); } catch (e) { return; }
        const c = checkCandidate(j);
        if (c.refused) refused = true;
        if (c.finish) finish = c.finish;
        if (c.text) { full += c.text; onDelta(c.text); }
      }
      for await (const chunk of res.body) {
        buf += decoder.decode(chunk, { stream: true });
        let i;
        while ((i = buf.search(/\r?\n\r?\n/)) !== -1) {
          const ev = buf.slice(0, i); buf = buf.slice(i).replace(/^\r?\n\r?\n/, '');
          handleEvent(ev);
        }
      }
      if (buf.trim()) handleEvent(buf);
      return { refused: refused, text: full, truncated: finish === 'MAX_TOKENS' };
    }
  };
}

module.exports = { createGemini: createGemini, DEFAULT_MODEL: DEFAULT_MODEL };
