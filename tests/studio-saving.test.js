/* Studio vault storage rules (platform/studio-tools.js) against a localStorage with a real size limit.
   Browser proof of save, reload and reopen is in tests/e2e-studio-saving.js. */
'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const vm = require('vm'), fs = require('fs'), path = require('path');
const { ROOT, core } = require('./helpers.js');
const KEY = 'codely-studio-v1';

function disk(limit) { return { map: new Map(), limit: limit || Infinity }; }
/* One browser tab: its own copy of the Studio code, sharing `d` with other tabs. */
function tab(d) {
  const on = {}, notices = [], listen = (n, f) => { (on[n] = on[n] || []).push(f); };
  const win = {
    addEventListener: listen, location: { hash: '' }, setTimeout, clearTimeout, console,
    localStorage: {
      getItem: k => d.map.has(k) ? d.map.get(k) : null,
      setItem: (k, v) => { let n = String(v).length; d.map.forEach((x, y) => { if (y !== k) n += x.length; }); if (n > d.limit) throw new Error('QuotaExceededError'); d.map.set(k, String(v)); },
      removeItem: k => d.map.delete(k)
    },
    document: { addEventListener: listen, visibilityState: 'visible', body: { contains: () => true } },
    CodelyColor: core('color'), CodelyGradient: core('gradient'), CodelyBackground: core('background'), CodelyMotion: core('motion'), CodelyBrand: core('brand'), CodelyGenome: core('design-genome'),
    CX: { views: {}, util: { esc: String, debounce: f => f }, icon: () => '', mascotEvent() {}, notify: (m, t) => notices.push([m, t]) }
  };
  win.window = win; vm.createContext(win);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'platform', 'studio-tools.js'), 'utf8'), win);
  return { ST: win.CX.studio, M: win.CodelyMotion, G: win.CodelyGradient, notices, fire: (n, e) => (on[n] || []).forEach(f => f(e || {})) };
}
const names = ST => ST.designs().map(d => d.name).sort().join();

test('a design that does not fit is refused, reported and never listed as saved', () => {
  const d = disk(), t = tab(d);
  const kept = t.ST.saveDesign('motion', t.M.DEFAULT || t.M.presetToConfig('stagger-hero'), 'Kept');
  const before = d.map.get(KEY); d.limit = before.length + 10;
  assert.equal(t.ST.saveDesign('motion', kept.config, 'Too much'), null);
  assert.equal(t.notices.at(-1)[1], 'error');
  assert.equal(t.ST.saveDesign('motion', kept.config, 'A much longer replacement name', kept.id), null, 'a failed update is refused too');
  assert.equal(names(t.ST), 'Kept');
  assert.equal(d.map.get(KEY), before);
});
test('tabs that are open together keep each other\'s saves and deletions', () => {
  const d = disk(), a = tab(d), b = tab(d);
  a.ST.saveDesign('gradient', a.G.DEFAULT, 'A'); b.ST.saveDesign('gradient', b.G.DEFAULT, 'B');
  assert.equal(names(tab(d).ST), 'A,B');
  a.ST.deleteDesign(a.ST.designs().find(x => x.name === 'A').id);
  b.ST.saveDesign('gradient', b.G.DEFAULT, 'C');
  assert.equal(names(tab(d).ST), 'B,C');
});
test('the stored design does not change when the editor keeps editing its config', () => {
  const t = tab(disk()), cfg = t.M.presetToConfig('stagger-hero'), saved = t.ST.saveDesign('motion', cfg, 'X'), dur = saved.config.tracks[0].dur;
  cfg.tracks[0].dur = dur + 100;
  assert.equal(t.ST.design(saved.id).config.tracks[0].dur, dur);
});
test('a name made only of removed characters falls back instead of saving a blank name', () => {
  const t = tab(disk());
  assert.ok(t.ST.saveDesign('motion', t.M.presetToConfig('stagger-hero'), '<>').name.length > 0);
});
test('drafts: one per tool, written when the page closes, kept when storage is full', () => {
  const d = disk(), t = tab(d);
  t.ST.saveDraft('motion', Object.assign(t.M.presetToConfig('stagger-hero'), { name: 'M' }));
  t.ST.saveDraft('director', Object.assign(t.M.normalizeDirector({}), { name: 'D' }));
  t.fire('pagehide');
  const next = tab(d);
  assert.equal(next.ST.draft('motion').name, 'M'); assert.equal(next.ST.draft('director').name, 'D');
  d.limit = 1;
  next.ST.saveDraft('motion', Object.assign(next.ST.draft('motion'), { name: 'Newer' })); next.fire('pagehide');
  assert.equal(next.ST.draft('motion').name, 'Newer', 'still available in this tab');
  d.limit = Infinity; next.fire('pagehide');
  assert.equal(tab(d).ST.draft('motion').name, 'Newer');
});

/* ---------- Design Atlas ---------- */
const ATLAS = {
  name: 'Mine', packId: 'p-1', packName: 'Pack',
  tokens: { primary: '#aB12cd', secondary: '#112233', accent: '#445566', background: '#000000', surface: '#101010', text: '#ffffff', muted: '#999999', fontHeading: 'Poppins', fontBody: 'Roboto', fontMono: 'Fira Code', radius: 19, spacingUnit: 6 },
  motion: { duration: 900, easing: 'snappy', distance: 33, stagger: 120, reduced: 'static' }, type: { base: 18, ratio: 1.333, lineHeight: 1.7 }
};
const plain = x => JSON.parse(JSON.stringify(x));
test('atlas: every value survives save, reload, export and import unchanged', () => {
  const d = disk(); tab(d).ST.saveDesign('atlas', ATLAS, 'Mine');
  const t = tab(d), saved = t.ST.designs('atlas')[0];
  ['tokens', 'motion', 'type', 'packId', 'packName', 'name'].forEach(k => assert.deepEqual(plain(saved.config[k]), ATLAS[k], k));
  const back = t.ST.parseImport(t.ST.wrapConfig('atlas', saved.config));
  assert.equal(back.kind, 'atlas'); assert.deepEqual(plain(back.cfg), plain(saved.config));
  assert.ok(t.ST.renameDesign(saved.id, 'New name') !== null && tab(d).ST.design(saved.id).config.tokens.primary === '#aB12cd');
});
test('atlas: every workflow pack keeps its own tokens', () => {
  const ctx = { window: {} }; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'content', 'workflow-packs.js'), 'utf8'), ctx);
  const packs = ctx.window.CODELY_WORKFLOW_PACKS || ctx.CODELY_WORKFLOW_PACKS; assert.ok(packs.length >= 8);
  packs.forEach(p => assert.deepEqual(core('design-genome').cleanAtlas({ tokens: p.tokens }).tokens, plain(p.tokens), p.id));
});
test('atlas: missing tokens and bad colours are refused out loud, never replaced with a default design', () => {
  const d = disk(), t = tab(d);
  [{}, null, { tokens: {} }, { tokens: [] }, { layers: [], name: 'Untitled background' }, { tokens: { primary: 'red;}' } }, { tokens: { primary: 7 } }].forEach(bad => {
    assert.equal(t.ST.saveDesign('atlas', bad, 'Bad'), null); assert.equal(t.notices.at(-1)[1], 'error');
  });
  t.ST.open('atlas', { layers: [] }); assert.equal(t.ST.handoff, null); assert.match(t.notices.at(-1)[0], /no design tokens/);
  assert.throws(() => t.ST.parseImport(JSON.stringify({ tokens: { primary: 'nope' } })), /6-digit hex/);
  assert.equal(d.map.has(KEY), false);
  const c = core('design-genome').cleanAtlas({ name: '<b>x', tokens: { primary: '#123456', fontBody: 'A";}<i>', radius: 1e9, spacingUnit: 'x' }, motion: { duration: -5, easing: 'x' } });
  assert.ok(!/[<>";}]/.test(c.name + c.tokens.fontBody)); assert.equal(c.tokens.radius, 64); assert.equal(c.tokens.spacingUnit, 4); assert.equal(c.motion.duration, 0);
});
test('a design type the vault cannot load again is refused instead of reported as saved', () => {
  const d = disk(), t = tab(d);
  assert.equal(t.ST.saveDesign('Design Atlas', ATLAS), null);
  assert.equal(t.notices.at(-1)[1], 'error'); assert.equal(d.map.has(KEY), false);
});
