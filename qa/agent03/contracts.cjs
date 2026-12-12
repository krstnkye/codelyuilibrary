/* Acceptance gates: deliberately separate from the legacy green suite.
   Run: node --test qa/agent03/contracts.cjs
   Failures are open requirements, never TODO/skip or inverted assertions. */
'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const path = require('path'), fs = require('fs'), vm = require('vm');
const root = path.resolve(__dirname, '../..');
const AI = require('../../core/ai.js');
const Agent = require('../../server/ai/agent.js');
const Tools = require('../../server/ai/tools.js');
const Modes = require('../../server/ai/modes.js');
const Search = require('../../server/knowledge/search.js');
const k = require('../../server/knowledge/core.js').buildKnowledge(root);
const {createProvider} = require('../../server/ai-provider.js');
function good() { const r=AI.emptyResult('Hero'); r.code.html='<section><h1>Hero</h1></section>'; return r; }
function provider(extra={}) { return createProvider({env:Object.assign({CODELY_AI_PROVIDER:'anthropic',CODELY_AI_ACCOUNT_DAILY_REQUESTS:'1',CODELY_AI_DAILY_REQUESTS:'2'},extra),knowledge:{get:()=>k},client:{messages:{stream:()=>({finalMessage:async()=>({stop_reason:'end_turn',content:[{type:'text',text:JSON.stringify(good())}]})})}}}); }
const body={mode:'developer',messages:[{role:'user',content:'Recommend a professional animated hero'}]};
function adapter(calls) { let rounds=0; return {name:'Synthetic',model:'offline',turn:async req=>({text:'',toolCalls:req.tools?calls(++rounds):[],raw:{}})}; }
test('AI-1 per-account budgets and account-only usage',async()=>{ const p=provider(); await p.run('generate',{prompt:'hero'},undefined,'a'); assert.equal(p.status('b').usage.requests,0); assert.equal(p.status('a').usage.scope,'account'); await assert.rejects(p.run('generate',{prompt:'hero'},undefined,'a'),e=>e.status===429); });
test('AI-1 Studio and chat share the account allowance',async()=>{ const p=provider(); await p.run('generate',{prompt:'hero'},undefined,'a'); await assert.rejects(p.chat(body,()=>{},undefined,'a'),e=>e.status===429); });
test('AI-1 configured server cap and free deterministic answers',async()=>{ const p=provider({CODELY_AI_DAILY_REQUESTS:'1'}); await p.run('generate',{prompt:'hero'},undefined,'a'); await assert.rejects(p.run('generate',{prompt:'hero'},undefined,'b'),e=>e.status===429); assert.equal((await p.chat({messages:[{role:'user',content:'How many components?'}]},()=>{},undefined,'a')).instant,true); assert.equal(p.status().usage.requests,1); });
test('AI-1 malformed input does not spend allowance',async()=>{ const p=provider(); await assert.rejects(p.run('generate',{prompt:''},undefined,'a')); assert.equal(p.status().usage.requests,0); await assert.rejects(p.chat({messages:[]},()=>{},undefined,'a')); assert.equal(p.status().usage.requests,0); });
test('AI-1 provider failure is surfaced and counts dispatched attempt',async()=>{ const p=provider(); p.adapter.generateJSON=async()=>{throw new Error('Synthetic upstream unavailable')}; await assert.rejects(p.run('generate',{prompt:'hero'},undefined,'a'),/Synthetic upstream/); assert.equal(p.status().usage.requests,1); });
test('AI-1 cancellation signal reaches provider and rejects cancelled generation',async()=>{ const p=provider(), ac=new AbortController(); p.adapter.generateJSON=async req=>{assert.equal(req.signal,ac.signal); ac.abort(); throw Object.assign(new Error('Aborted'),{name:'AbortError'})}; await assert.rejects(p.run('generate',{prompt:'hero'},ac.signal,'a'),e=>e.name==='AbortError'); });
test('AI-1 at most six executed tools across rounds',async()=>{const events=[]; await Agent.chat(adapter(r=>Array.from({length:3},(_,i)=>({id:r+'-'+i,name:'listCategories',args:{}}))),k,body,e=>events.push(e)); assert.ok(events.filter(e=>e.t==='tool').length<=6);});
test('AI-1 maximum four tool rounds plus final response',async()=>{let rounds=0;await Agent.chat({name:'Fake',model:'fake',turn:async req=>{rounds++;return {text:'',toolCalls:req.tools?[{id:String(rounds),name:'listCategories',args:{}}]:[],raw:{}}}},k,body,()=>{});assert.equal(rounds,5);});
for(const [name,calls] of [['unknown',[{id:'x',name:'saveToProject',args:{}}]],['oversized',Array.from({length:7},(_,i)=>({id:String(i),name:'listCategories',args:{}}))]]) test('AI-1 reject '+name+' tool batch before execution',async()=>{const events=[];await assert.rejects(Agent.chat(adapter(()=>calls),k,body,e=>events.push(e)));assert.equal(events.filter(e=>e.t==='tool').length,0);});
test('AI-1 cancellation stops tool dispatch even if adapter returns late',async()=>{const ac=new AbortController(),events=[];const a=adapter(()=>{ac.abort();return [{id:'x',name:'listCategories',args:{}}]});try{await Agent.chat(a,k,body,e=>events.push(e),ac.signal)}catch(e){assert.ok(ac.signal.aborted)}assert.equal(events.filter(e=>e.t==='tool').length,0);});
test('AI-2 resource tools are available in developer mode',()=>{for(const n of ['searchResources','getResourceDetails']) assert.ok(Modes.BY_ID.developer.tools.includes(n),n);});
test('AI-2 Smart Match anchors obey requested compatibility',()=>{const hits=Search.searchResources(k,'hero',{platform:'react',limit:8});assert.ok(hits.length);for(const h of hits)assert.ok(h.doc.platforms.includes('react'),h.doc.key);});
test('AI-2 invalid property type rejected',()=>{const r=good();r.properties=[{label:'Color',selector:'h1',property:'color',type:'invented',value:'#fff'}];assert.equal(AI.validate(r).ok,false);});
for(const file of ['../x.js','/x.js','C:\\temp\\x.js','\\\\host\\share.js','a\u0000.js'])test('AI-2 rejects unsafe path '+JSON.stringify(file),()=>{const r=good();r.files=[{path:file,content:'x'}];assert.equal(AI.validate(r).ok,false);});
test('AI-2 unsupported framework rejected',()=>{const r=good();r.framework='invented-framework';assert.equal(AI.validate(r).ok,false);});
test('AI-2 claimed registry provenance requires identifiers',()=>{const r=good();r.source={basis:'published-registry',components:[],resources:[]};assert.equal(AI.validate(r).ok,false);});
test('runtime generated IDs exactly match eligible published recipes',()=>{const {loadRegistry,slugify}=require('../../tools/lib/registry.js');const source=loadRegistry(root);const ctx={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,'data/runtime-index.js'),'utf8'),ctx);assert.deepEqual(Array.from(ctx.window.CL_R,r=>r._id).sort(),source.recipes.map(r=>slugify(r.n)).sort());});

for(const operation of ['get','save'])test('Creator discards late '+operation+' result after account switch',async()=>{const Sync=require('../../core/project-sync.js'),Project=require('../../core/project.js');let current='a';const id='00000000-0000-4000-8000-000000000001';const client=Sync.createClient({accountId:'a',fetch:async url=>{let data;if(url==='/api/auth/session')data={user:{id:current},csrfToken:'x'.repeat(43)};else{current='b';data={project:{id,revision:2,project:Project.blank('Private draft')}}}return{ok:true,status:200,json:async()=>data}}});const link={serverId:id,revision:1};await assert.rejects(operation==='get'?client.get(link):client.save(link,Project.blank('Local draft')),e=>e.code==='account_changed');});

test('AI-1 execution enforces active mode allowlist independent of declarations',async()=>{const mode=Modes.BY_ID.developer,original=mode.tools,events=[];mode.tools=['listCategories'];try{await assert.rejects(Agent.chat(adapter(()=>[{id:'x',name:'getLibraryStats',args:{}}]),k,body,e=>events.push(e)));assert.equal(events.filter(e=>e.t==='tool').length,0);}finally{mode.tools=original;}});
