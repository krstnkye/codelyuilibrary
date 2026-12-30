const fs=require('node:fs'), path=require('node:path');
const root=process.cwd(), target=process.argv[2];
const C=require(root+'/core/creator'), P=require(root+'/core/project-compiler');
const p=C.createFromKit('signal-saas',{name:'README HTTP rehearsal', businessName:'Fictional QA Company',objective:'SYNTHETIC_METADATA_ONLY'});
const {files}=P.compile(C.compilerProject(p),C.registry());
for(const f of files){
  const out=path.join(target,f.path);
  fs.mkdirSync(path.dirname(out),{recursive:true});
  fs.writeFileSync(out,f.content);
}
