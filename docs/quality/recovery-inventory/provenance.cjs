'use strict';
const fs=require('node:fs');
const path=require('node:path');
const [loaderRoot,auditRoot]=process.argv.slice(2);
const {loadRegistry}=require(path.join(loaderRoot,'tools/lib/registry'));
const {fingerprint,slug}=require(path.join(loaderRoot,'tools/quality/lib/inventory'));
const refs=['1f5f364','a1abbac','f423842','529eb9c','0c75144'];
const evidence=JSON.parse(fs.readFileSync(path.join(auditRoot,'evidence/inventory.json')));
const tracks={};
for(const ref of refs){
 const {recipes}=loadRegistry(path.join(auditRoot,'snapshots',ref));
 const records=new Map(recipes.map(r=>[r.id||slug(r.n),fingerprint(r)]));
 const matches=evidence.rows.filter(x=>x.provisional&&records.has(x.id));
 const added=matches.filter(x=>x.disposition==='candidate-only');
 tracks[ref]={ids:records.size,sharedIds:matches.length,candidateOnlyIdsPresent:added.length,candidateOnlyExact:added.filter(x=>x.provisional.fingerprint.sha256===records.get(x.id).sha256).length};
}
console.log(JSON.stringify(tracks,null,2));
