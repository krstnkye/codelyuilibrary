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
