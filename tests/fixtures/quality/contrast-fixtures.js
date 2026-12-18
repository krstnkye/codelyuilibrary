/* Contrast fixtures for tests/quality-contrast.test.js (Phase 11.1): expect is pass, fail or indeterminate. */
'use strict';
const PILL = (labelColor, layer) => `<div style="position:relative;display:inline-grid;padding:5px;border-radius:999px;background:#22272B">
  <span aria-hidden="true" style="position:absolute;inset:5px;border-radius:999px;pointer-events:none;background:${layer}"></span>
  <button style="position:relative;padding:11px 22px;border:0;background:none;color:${labelColor};font:600 14px sans-serif">Weekly</button></div>`;

const FIXTURES = {
  /* false positives of the ancestor-only walk (the four Phase 11 harness defects had these shapes) */
  'sibling-indicator-ink-on-lime': { html: PILL('#151719', '#B9F36B'), expect: 'pass' },
  'label-outside-coloured-dot': { html: `<div style="position:relative;width:200px;height:60px;background:#22272B">
      <i style="position:absolute;left:20px;top:8px;width:16px;height:16px;border-radius:50%;background:#B9F36B">
      <b style="position:absolute;top:24px;left:-10px;white-space:nowrap;color:#F5F5F0;font:600 13px sans-serif">Launch</b></i></div>`, expect: 'pass' },
  'badge-layer-under-label': { html: `<div style="position:relative;width:80px;height:80px;background:#22272B">
      <span style="position:absolute;inset:16px;border-radius:12px;background:#5EE7F5"></span>
      <em style="position:absolute;left:24px;top:30px;font:800 13px sans-serif;font-style:normal;color:#151719">PDF</em></div>`, expect: 'pass' },
  'solid-gradient-indicator-all-stops-pass': { html: PILL('#151719', 'linear-gradient(90deg,#B9F36B,#A78BFA)'), expect: 'pass' },
  'pseudo-badge-under-label': { html: '<style>.fi{position:relative;isolation:isolate;display:flex;align-items:flex-end;justify-content:center;width:56px;height:70px;padding-bottom:10px;background:#22272B;font:700 11px monospace;font-style:normal;color:#151719}.fi::after{content:"";position:absolute;left:6px;right:6px;bottom:8px;height:16px;border-radius:4px;background:#FF7777;z-index:-1}</style><i class="fi">PDF</i>', expect: 'pass' },
  'pale-label-on-pseudo-badge': { html: '<style>.fj{position:relative;isolation:isolate;display:flex;align-items:flex-end;justify-content:center;width:56px;height:70px;padding-bottom:10px;background:#22272B;font:700 11px monospace;font-style:normal;color:#FFE0E0}.fj::after{content:"";position:absolute;left:6px;right:6px;bottom:8px;height:16px;border-radius:4px;background:#FF7777;z-index:-1}</style><i class="fj">PDF</i>', expect: 'fail' },
  /* true positives that must keep failing */
  'grey-on-white-ancestor': { html: '<p style="background:#fff;color:#d0d0d0;padding:8px;font:14px sans-serif">Low contrast copy</p>', expect: 'fail' },
  'pale-label-on-lime-indicator': { html: PILL('#E9FBD0', '#B9F36B'), expect: 'fail' },
  'gradient-with-a-failing-stop': { html: PILL('#FFFFFF', 'linear-gradient(90deg,#000000,#F0F0F0)'), expect: 'fail' },
  'grey-on-translucent-layer': { html: '<div style="background:#22272B;padding:10px"><p style="background:rgba(255,255,255,.08);color:#555B60;padding:8px;font:14px sans-serif">Muted label</p></div>', expect: 'fail' },
  /* images cannot be resolved: reported as indeterminate, never as a pass */
  'text-over-image': { html: `<p style="padding:20px;color:#fff;font:14px sans-serif;background:url('data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="4" height="4"><rect width="4" height="4" fill="#eee"/></svg>')}')">Caption</p>`, expect: 'indeterminate' }
};
module.exports = { FIXTURES };
