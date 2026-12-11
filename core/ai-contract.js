/* Codely AI UI integration contract, version 1. */
(function (root, factory) {
  var isNode = typeof module === 'object' && module.exports;
  var m = factory(isNode ? require('./ai.js') : root.CodelyAI);
  if (isNode) module.exports = m; else root.CodelyAIContract = m;
})(typeof self !== 'undefined' ? self : this, function (AI) {
  'use strict';
  var VERSION = 1, STAGES = ['accepted', 'retrieving', 'tools', 'validating', 'complete'];
  function progress(stage, percent, message) {
    if (STAGES.indexOf(stage) === -1) throw new Error('Unknown AI progress stage.');
    var value = Math.max(0, Math.min(100, Math.round(Number(percent) || 0)));
    return { t: 'progress', version: VERSION, stage: stage, percent: value, message: String(message || '').slice(0, 160) };
  }
  function studio(result, status) {
    var check = AI.validate(result); if (!check.ok) throw new Error('Cannot expose an invalid AI result.');
    var hasPreview = !!(result.code.html || result.code.css || result.code.js || result.files.length);
    var actions = [];
    if (hasPreview) actions.push('preview', 'export');
    if (result.properties.length) actions.push('customize');
    if (result.variants.length) actions.push('select-variant');
    return {
      version: VERSION, state: 'ready', progress: progress('complete', 100, 'Validated result ready.'),
      usage: status && status.usage || null, validation: { ok: true, findings: result.accessibility.concat(result.warnings) }, provenance: result.source || null,
      preview: { ready: hasPreview, isolation: 'sandboxed-opaque-origin' }, actions: actions,
      modification: { allowed: false, requiresExplicitApproval: true }
    };
  }
  function failure(error, status) {
    var cancelled = error && (error.name === 'AbortError' || status === 499), retryable = !cancelled && (status === 429 || status >= 500);
    return { version: VERSION, state: cancelled ? 'cancelled' : 'failed', error: { code: error && error.code || (cancelled ? 'cancelled' : 'request_failed'), message: String(error && error.message || 'AI request failed.').slice(0, 500), recoverable: retryable } };
  }
  function chat(result, status) {
    return { version: VERSION, state: 'complete', progress: progress('complete', 100, 'Answer complete.'), usage: status && status.usage || null, mode: result.mode || null, tools: result.toolsUsed || [], modification: { allowed: false, requiresExplicitApproval: true } };
  }
  return { VERSION: VERSION, STAGES: STAGES, progress: progress, studio: studio, chat: chat, failure: failure };
});
