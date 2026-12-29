const root = process.cwd();
const Registry = require(root+'/core/registry');
const reg = Registry.build(require(root+'/tools/lib/registry').loadRegistry(root).recipes,{});
const queries = ['animated hero','responsive navigation','gradient pricing card','interactive cursor','dark saas dashboard','Systeme.io','neon glow button','button'];
const times=[];
let counts=[];
for (let n=0;n<9;n++) {
  const start=performance.now();
  counts=queries.map(q=>Registry.query(reg,{q}).length);
  times.push(Math.round((performance.now()-start)*10)/10);
}
console.log(JSON.stringify({counts,cold:times[0],warmMedian:times.slice(1).sort((a,b)=>a-b)[4],times}));
