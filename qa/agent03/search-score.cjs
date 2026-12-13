'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { buildKnowledge } = require('../../server/knowledge/core.js');
const Search = require('../../server/knowledge/search.js');
const gold = require('./search-gold.json');
const k = buildKnowledge(path.resolve(__dirname, '../..'));
function score(rows) {
  let precision = 0, ranked = 0, compatibility = 0, noMatch = 0, judged = 0;
  for (const row of rows) {
    const hits = Search.searchComponents(k, row.query, { limit: 5 });
    const ids = hits.map(h => h.doc.id);
    if (!row.humanJudgmentRequired) {
      judged++;
      if (row.expectedNoMatch) noMatch += ids.length === 0 ? 1 : 0;
      else {
        precision += ids.length ? ids.filter(id => row.acceptableResourceIds.includes(id)).length / ids.length : 0;
        ranked += ids.length && row.highlyRelevantResourceIds.includes(ids[0]) ? 1 : 0;
        compatibility += row.requiredFramework ? ids.every(id => (k.byId[id].frameworks || []).includes(row.requiredFramework)) : 1;
      }
    }
  }
  return { judgedQueries: judged, precisionAt5: judged ? Number((precision / judged).toFixed(3)) : null, topResultHighlyRelevant: judged ? Number((ranked / judged).toFixed(3)) : null, compatibility: judged ? Number((compatibility / judged).toFixed(3)) : null, noMatchHandling: judged ? Number((noMatch / rows.filter(x => !x.humanJudgmentRequired && x.expectedNoMatch).length).toFixed(3)) : null };
}
console.log(JSON.stringify({ train: score(gold.split.train), heldOut: score(gold.split.heldOut) }, null, 2));
