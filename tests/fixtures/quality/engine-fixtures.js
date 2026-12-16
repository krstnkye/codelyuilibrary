/* Self-test fixtures for the Automated Quality Engine (tools/quality/engine.js).
   Not part of the component library: index.html never loads this file.
   `expect.fail` lists the checks each fixture must fail; the control fixture must fail nothing. */
R({c:'qa-fixtures',n:'QF Control Button',d:'Clean control: must pass every check.',l:'Easy',s:'.qf-ok',expect:{fail:[]},
h:`<button type="button" class="qf-ok">Save changes</button>`,
css:`.qf-ok{padding:10px 16px;background:#151719;color:#F5F5F0;border:0;border-radius:8px;font-weight:600}`});
R({c:'qa-fixtures',n:'QF Overflow Panel',d:'Fixed 900px width overflows small screens.',l:'Easy',s:'.qf-wide',expect:{fail:['no-h-overflow']},
h:`<div class="qf-wide">Wide panel</div>`,
css:`.qf-wide{min-width:900px;padding:12px;background:#151719;color:#F5F5F0}`});
R({c:'qa-fixtures',n:'QF Zero Size Box',d:'Renders nothing visible.',l:'Easy',s:'.qf-zero',expect:{fail:['nonzero-size','standalone-export']},
h:`<div class="qf-zero"></div>`,
css:`.qf-zero{width:0;height:0;overflow:hidden}`});
R({c:'qa-fixtures',n:'QF Script Error',d:'Throws at runtime.',l:'Easy',s:'.qf-err',expect:{fail:['js-runtime','standalone-export']},
h:`<p class="qf-err" style="color:#F5F5F0">Hello</p>`,
css:`.qf-err{font-weight:600}`,
js:`undefinedFunctionForQualityFixture();`});
R({c:'qa-fixtures',n:'QF Unnamed Icon Button',d:'Icon-only button without a name.',l:'Easy',s:'.qf-icon',expect:{fail:['accessible-names']},
h:`<button type="button" class="qf-icon"><svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="#F5F5F0"/></svg></button>`,
css:`.qf-icon{padding:10px;background:#151719;border:0;border-radius:8px}`});
R({c:'qa-fixtures',n:'QF Low Contrast Note',d:'Light grey on white.',l:'Easy',s:'.qf-low',expect:{fail:['contrast']},
h:`<p class="qf-low">Faint helper text</p>`,
css:`.qf-low{background:#ffffff;color:#dddddd;padding:8px}`});
R({c:'qa-fixtures',n:'QF Endless Spinner',d:'Infinite animation with no reduced-motion fallback.',l:'Easy',s:'.qf-spin',expect:{fail:['reduced-motion']},
h:`<div class="qf-spin" role="img" aria-label="Loading"></div>`,
css:`.qf-spin{width:40px;height:40px;border:4px solid #F5F5F0;border-top-color:transparent;border-radius:50%;animation:qf-spin 1s linear infinite}
@keyframes qf-spin{to{transform:rotate(360deg)}}`});
R({c:'qa-fixtures',n:'QF Invalid Selector',d:'A rule the browser must drop.',l:'Easy',s:'.qf-bad',expect:{fail:['css-valid']},
h:`<p class="qf-bad">Styled text</p>`,
css:`.qf-bad{color:#F5F5F0}
.qf-bad::not-a-real-pseudo{color:#B9F36B}`});
R({c:'qa-fixtures',n:'QF Missing Asset',d:'Relative image that is not shipped (also missing from the export).',l:'Easy',s:'.qf-img',expect:{fail:['asset-refs','standalone-export']},
h:`<img class="qf-img" src="images/missing-hero.png" alt="Hero" width="120" height="80">`,
css:`.qf-img{display:block;background:#151719}`});
R({c:'qa-fixtures',n:'QF Broken Markup',d:'Unclosed span.',l:'Easy',s:'.qf-html',expect:{fail:['html-valid']},
h:`<div class="qf-html"><span>Open span</div>`,
css:`.qf-html{color:#F5F5F0}`});
R({c:'qa-fixtures',n:'QF Internal Runtime Use',d:'Calls a Codely-only API, so the export breaks outside Codely.',l:'Easy',s:'.qf-int',expect:{fail:['standalone-export']},
h:`<p class="qf-int" style="color:#F5F5F0">Uses internals</p>`,
css:`.qf-int{font-weight:600}`,
js:`if (window.CX) CX.notify('hi');`});
