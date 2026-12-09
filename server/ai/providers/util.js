/* Shared helpers for provider adapters. */
'use strict';

function httpError(message, status) { const e = new Error(message); e.status = status; return e; }

/* Combines the caller's abort signal with a timeout. Call done() when finished. */
function withTimeout(signal, ms) {
  const ac = new AbortController();
  let timedOut = false;
  const timer = setTimeout(function () { timedOut = true; ac.abort(); }, ms);
  function onAbort() { ac.abort(); }
  if (signal) { if (signal.aborted) ac.abort(); else signal.addEventListener('abort', onAbort, { once: true }); }
  return { signal: ac.signal, timedOut: function () { return timedOut; }, done: function () { clearTimeout(timer); if (signal) signal.removeEventListener('abort', onAbort); } };
}
function timeoutAware(e, t, callerSignal) {
  if (t && t.timedOut() && !(callerSignal && callerSignal.aborted)) return httpError('The AI provider took too long to answer. Try again or ask a shorter question.', 504);
  return e;
}

/* Reads a Server-Sent Events body (web ReadableStream or Node async iterable); calls onData(dataString) per event. */
async function readSSE(body, onData) {
  const decoder = new TextDecoder();
  let buf = '';
  function flush(ev) {
    const data = ev.split(/\r?\n/).filter(function (l) { return l.indexOf('data:') === 0; }).map(function (l) { return l.slice(5).replace(/^ /, ''); }).join('\n');
    if (data && data !== '[DONE]') onData(data);
  }
  function feed(text) {
    buf += text;
    let m;
    while ((m = /\r?\n\r?\n/.exec(buf))) { flush(buf.slice(0, m.index)); buf = buf.slice(m.index + m[0].length); }
  }
  if (body && typeof body.getReader === 'function') {
    const reader = body.getReader();
    for (;;) { const x = await reader.read(); if (x.done) break; feed(decoder.decode(x.value, { stream: true })); }
  } else {
    for await (const chunk of body) feed(typeof chunk === 'string' ? chunk : decoder.decode(chunk, { stream: true }));
  }
  if (buf.trim()) flush(buf);
}

module.exports = { httpError: httpError, withTimeout: withTimeout, timeoutAware: timeoutAware, readSSE: readSSE };
