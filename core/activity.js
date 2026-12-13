/* Codely local activity contract.
   A recipe becomes Recently Used only after its code reaches the clipboard. */
(function (root, factory) {
  var value = factory();
  if (typeof module === 'object' && module.exports) module.exports = value;
  else root.CodelyActivity = value;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function recordCopy(existing, id, confirmed, limit) {
    var list = Array.isArray(existing) ? existing.slice() : [];
    id = String(id || '').trim();
    if (!confirmed || !id) return list;
    list = list.filter(function (value) { return value !== id; });
    list.unshift(id);
    list.length = Math.min(list.length, Math.max(1, Math.min(100, +limit || 20)));
    return list;
  }

  return { recordCopy: recordCopy };
});
