// Compares two contexts.js runs (before/after). For every ID and context (gallery, playground, customised, export)
// it reports overflow before -> after per width, and whether the geometry fingerprint changed at each width.
// usage: node compare-contexts.js before.json after.json out.json [--narrow 319]
const fs = require('fs');
const [, , A, B, OUT] = process.argv;
const NARROW = +(process.argv.includes('--narrow') ? process.argv[process.argv.indexOf('--narrow') + 1] : 319);
const a = JSON.parse(fs.readFileSync(A, 'utf8')), b = JSON.parse(fs.readFileSync(B, 'utf8'));
const rows = [], totals = { ids: 0, schemaChanged: 0, geomChangedWide: [], overflowNewWide: [], galleryFixed: 0, galleryStill: 0, exportHasTier: 0 };
for (const y of b.results) {
  const x = a.results.find((r) => r.id === y.id); if (!x || x.error || y.error) continue; totals.ids++;
  const row = { id: y.id, schemaSame: JSON.stringify(x.schema) === JSON.stringify(y.schema), customisedControl: y.customisedControl, customisedChanged: y.customisedChanged, exportHasNarrowTier: y.exportHasNarrowTier,
    gallery: { before: x.gallery.overflow, after: y.gallery.overflow, geomChanged: x.gallery.geom !== y.gallery.geom } };
  if (!row.schemaSame) totals.schemaChanged++;
  if (y.exportHasNarrowTier) totals.exportHasTier++;
  if (x.gallery.overflow > 1 && y.gallery.overflow <= 1) totals.galleryFixed++; if (y.gallery.overflow > 1) totals.galleryStill++;
  for (const c of ['playground', 'customised', 'export']) {
    row[c] = {};
    for (const w of Object.keys(y[c])) {
      const before = x[c][w], after = y[c][w];
      row[c][w] = { before: before.overflow, after: after.overflow, geomChanged: before.geom !== after.geom };
      if (+w > NARROW && before.geom !== after.geom) totals.geomChangedWide.push(y.id + ' ' + c + ' ' + w);
      if (+w > NARROW && after.overflow > 1 && after.overflow > before.overflow) totals.overflowNewWide.push(y.id + ' ' + c + ' ' + w + ' ' + before.overflow + '->' + after.overflow);
    }
  }
  rows.push(row);
}
fs.writeFileSync(OUT, JSON.stringify({ before: a.head, after: b.head, narrowBreakpoint: NARROW, totals, rows }, null, 1));
console.log(JSON.stringify({ before: a.head, after: b.head, ids: totals.ids, schemaChanged: totals.schemaChanged, exportHasTier: totals.exportHasTier, galleryFixed: totals.galleryFixed, galleryStill: totals.galleryStill, geomChangedWide: totals.geomChangedWide.length, overflowNewWide: totals.overflowNewWide }));
console.log('geometry changed above breakpoint:', totals.geomChangedWide.join(' | '));
