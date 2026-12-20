'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {execFileSync}=require('node:child_process');
const [mainRoot, candidateRoot, out, mainBrowser, candidateBrowser]=process.argv.slice(2).map(p=>path.resolve(p));
const helpers=require(path.join(candidateRoot,'tools/quality/lib/inventory'));
const vm=require('node:vm');
const convertPath=root=>path.join(root,'core/convert.js');
const {loadRegistry}=require(path.join(candidateRoot,'tools/lib/registry'));
function blameSource(root,file){
 const lines=execFileSync('git',['blame','--line-porcelain','--',file],{cwd:root,encoding:'utf8',maxBuffer:30*1024*1024}).split('\n');
 let commit='', author='';const rows=[];
 for(const line of lines){
  if(/^[a-f0-9]{40} \d+ \d+/.test(line))commit=line.slice(0,40);
  if(line.startsWith('author '))author=line.slice(7);
  if(line.startsWith('\t'))rows.push({commit,author,line:line.slice(1)});
 }
 return rows;
}
function inventory(root,browser){
 const inv=helpers.loadInventory(root);
 const actual=JSON.parse(fs.readFileSync(browser,'utf8')).runtimeInventory;
 const actualIds=new Set(actual.appIds), rawIds=new Set(actual.recipeIds);
 const metadata=new Map(inv.registryJson.components.map(c=>[c.id,c]));
 const blame=new Map(); const sources=new Map();
 for(const file of inv.recipeFiles){
  blame.set(file,blameSource(root,file));
  const content=fs.readFileSync(path.join(root,file),'utf8');
  const fileRows=loadRegistryCache(root,file,content);
  sources.set(file,fileRows);
 }
 const idChecks=helpers.idChecks(inv);
 return {inventory:inv, actualIds, rawIds, duplicateRawCount:actual.recipeIds.length-rawIds.size, idChecks,
  components:new Map(inv.components.map(c=>{
   const sourceRows=sources.get(c.sourceFile);
   const trace=sourceRows[c.sourceIndex-1];
   const sourceLine=trace?.nameLine;
   const hit=sourceLine&&blame.get(c.sourceFile)[sourceLine-1];
   const m=metadata.get(c.id);
   return [c.id,{...c,recipe:undefined,frameworks:m?.frameworks||[],status:m?.status||'',sourceNameLine:sourceLine||null, nameLineCommit:hit?.commit||'', nameLineAuthor:hit?.author||'',missingHtml:!String(c.recipe.h||'').trim(),missingCss:!String(c.recipe.css||'').trim(),browserAvailable:actualIds.has(c.id)}];
  }))}
}
function loadRegistryCache(root,file,content){
 const regLoader=new vm.Script(content,{filename:file});
 const offsets=content.matchAll(/\bn\s*:\s*(["'])/g);
 const positions=[...offsets].map(m=>({offset:m.index,line:content.slice(0,m.index).split('\n').length}));
 const rows=[];
 const context={CL_R:[],console,setTimeout,clearTimeout};
 context.window=context;
 context.R=rec=>{
  const stack=new Error().stack.match(/recipes-\d+\.js:(\d+):\d+/);
  const recipeStart=stack?+stack[1]:0;
  const pick=positions.find(p=>p.line>=recipeStart);
  rows.push({nameLine:pick?.line||null});
 };
 regLoader.runInNewContext(context);
 return rows;
}
function distinct(values){return [...new Set(values)].sort();}
function summary(d){
 const metadata=d.inventory.registryJson;
 const types={};
 for(const {frameworks} of d.components.values())for(const key of frameworks)types[key]=(types[key]||0)+1;
 const duplicateDefinitions=new Map();
 for(const c of d.components.values()){
  const key=[c.fingerprint.html,c.fingerprint.css,c.fingerprint.js].join(':');
  const group=duplicateDefinitions.get(key)||[];
  group.push(c.id);duplicateDefinitions.set(key,group);
 }
 return {sha:d.inventory.git.revision,rawRecipeRecords:d.inventory.components.length,uniqueIds:d.components.size,recipeFiles:d.inventory.recipeFiles.length,loadedRecipeFiles:d.inventory.loadedFiles.length,categories:d.inventory.categories.length,metadataIds:metadata.components.length,browserRawIds:d.rawIds.size,browserRegistryIds:d.actualIds.size,duplicateRawCount:d.duplicateRawCount,orphanMetadataIds:d.idChecks.orphans,issues:[...d.idChecks.perComponent.entries()].filter(([,p])=>p.length),browserMissing:[...d.components.keys()].filter(x=>!d.actualIds.has(x)),extraBrowserIds:[...d.actualIds].filter(x=>!d.components.has(x)),emptyHtml:[...d.components.values()].filter(x=>x.missingHtml).map(x=>x.id),emptyCss:[...d.components.values()].filter(x=>x.missingCss).map(x=>x.id),declaredFrameworkCounts:types,identicalSourceGroups:[...duplicateDefinitions.values()].filter(x=>x.length>1)};
}
const m=inventory(mainRoot,mainBrowser), p=inventory(candidateRoot,candidateBrowser);
const rows=distinct([...m.components.keys(),...p.components.keys()]).map(id=>{
 const a=m.components.get(id),b=p.components.get(id);
 const parts=(a&&b?['html','css','js','meta'].filter(k=>a.fingerprint[k]!==b.fingerprint[k]):[]);
 return {id,disposition:!a?'candidate-only':!b?'main-only':parts.length?'retained-changed':'retained-unchanged',changedParts:parts,category:b?.category||a?.category,main:a||null,provisional:b||null};
});
fs.writeFileSync(path.join(out,'inventory.json'),JSON.stringify({main:summary(m),provisional:summary(p),comparison:rows.reduce((a,r)=>(a[r.disposition]=(a[r.disposition]||0)+1,a),{}),rows},null,2)+'\n');
const headers=['id','disposition','category','changedParts','mainSource','candidateSource','mainBrowser','candidateBrowser','mainFrameworks','candidateFrameworks','mainNameLineAuthor','mainNameLineCommit','candidateNameLineAuthor','candidateNameLineCommit'];
const csv=x=>'"'+String(x??'').replace(/"/g,'""')+'"';
const source=c=>c?c.sourceFile+'#'+c.sourceIndex:'';
const table=rows.map(({id,disposition,category,changedParts,main:a,provisional:b})=>[id,disposition,category,changedParts.join('|'),source(a),source(b),a?.browserAvailable,b?.browserAvailable,a?.frameworks.join('|'),b?.frameworks.join('|'),a?.nameLineAuthor,a?.nameLineCommit,b?.nameLineAuthor,b?.nameLineCommit].map(csv).join(','));
fs.writeFileSync(path.join(out,'inventory.csv'),[headers.join(','),...table].join('\n')+'\n');
