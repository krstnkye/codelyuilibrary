/* Deterministic Code Doctor checks. This module never executes submitted code. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CodelyCodeDoctor = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var CATEGORIES = [
    { id: 'all', label: "I don't know — check everything" },
    { id: 'html', label: 'HTML structure' }, { id: 'css', label: 'CSS styling' },
    { id: 'javascript', label: 'JavaScript behavior' }, { id: 'responsive', label: 'Responsive layout' },
    { id: 'animation', label: 'Animation' }, { id: 'accessibility', label: 'Accessibility' },
    { id: 'performance', label: 'Performance' }, { id: 'framework', label: 'Framework compatibility' },
    { id: 'integration', label: 'Integration problems' }, { id: 'other', label: 'Other' }
  ];
  function finding(kind, message) { return { kind: kind, message: message }; }
  function analyze(source, category, context) {
    var code = String(source || ''), id = category || 'all', details = String(context || '').trim();
    if (!code.trim()) throw new Error('Paste code to inspect.');
    if (!CATEGORIES.some(function (x) { return x.id === id; })) throw new Error('Choose a valid issue category.');
    if (id === 'other' && details.length < 8) throw new Error('Describe the issue so it can be reviewed accurately.');
    var fixed = code, findings = [];
    if (/[“”‘’]/.test(fixed)) { fixed = fixed.replace(/[“”]/g, '"').replace(/[‘’]/g, "'"); findings.push(finding('fixed', 'Replaced smart quotes with code-safe straight quotes.')); }
    var opens = (fixed.match(/\{/g) || []).length, closes = (fixed.match(/\}/g) || []).length;
    if (opens > closes) { fixed += '\n' + '}'.repeat(opens - closes); findings.push(finding('fixed', 'Added ' + (opens - closes) + ' missing closing brace(s).')); }
    if ((id === 'all' || id === 'javascript') && /document\.querySelector/.test(fixed) && !/DOMContentLoaded|readyState/.test(fixed)) findings.push(finding('guidance', 'The script may run before its elements exist. Run it after the markup or on DOMContentLoaded.'));
    if ((id === 'all' || id === 'responsive') && /<img\b/i.test(fixed) && !/max-width\s*:\s*100%/i.test(fixed)) findings.push(finding('guidance', 'Add max-width: 100% and height: auto to responsive images.'));
    if (id === 'animation' && !/@keyframes|\banimation\s*:|\.animate\(/i.test(fixed)) findings.push(finding('guidance', 'No supported animation source was detected. Check the animation property, keyframes, or Web Animations call.'));
    if ((id === 'all' || id === 'accessibility') && /<img\b(?![^>]*\balt=)/i.test(fixed)) findings.push(finding('guidance', 'An image appears to be missing an alt attribute. Add meaningful alt text or alt="" when decorative.'));
    if (id === 'performance' && /<img\b(?![^>]*\bloading=)/i.test(fixed)) findings.push(finding('guidance', 'Consider loading="lazy" for images below the first screen. Confirm this is not the main hero image.'));
    if (id === 'framework' || id === 'integration') findings.push(finding('manual', 'This category requires the target framework or platform version and its error output. No compatibility result was fabricated.'));
    if (id === 'other') findings.push(finding('manual', 'Manual review requested: ' + details));
    if (!findings.length) findings.push(finding('none', 'No deterministic issue was found. This does not prove the code is error-free; reproduce the problem in the isolated preview and inspect its console.'));
    return { category: id, context: details, original: code, fixed: fixed, changed: fixed !== code, findings: findings, automated: true };
  }
  return { CATEGORIES: CATEGORIES, analyze: analyze };
});
