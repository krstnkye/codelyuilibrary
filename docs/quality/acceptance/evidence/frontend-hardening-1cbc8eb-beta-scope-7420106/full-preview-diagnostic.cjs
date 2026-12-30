'use strict';
const fs=require('node:fs');
const path=require('node:path');
const Module=require('node:module');
const filename=path.join(process.cwd(),'tests/e2e.js');
const source=fs.readFileSync(filename,'utf8');
const line="  ok(/Buttons/.test(await p.title()),'legacy page title follows its heading');";
if (!source.includes(line)) throw Error('Expected maintained checkpoint missing');
const diagnostic=String.raw`
  const previewState=()=>p.evaluate(()=>{
    const frames=[...document.querySelectorAll('.rprev iframe')];
    return {route:location.hash, viewport:[innerWidth,innerHeight],scrollY,mainScroll:document.querySelector('main')?.scrollTop,
      frames:frames.slice(0,4).map(f=>({top:Math.round(f.getBoundingClientRect().top),height:Math.round(f.getBoundingClientRect().height),
        loading:f.getAttribute('loading'),pending:f.hasAttribute('data-src'),busy:f.getAttribute('aria-busy'),title:f.title,
        csp:f.srcdoc.includes('Content-Security-Policy'),sandbox:f.getAttribute('sandbox')})),
      loaded:frames.filter(f=>f.srcdoc.includes('Content-Security-Policy')).length};
  });
  console.log('PREVIEW CHECKPOINT '+JSON.stringify(await previewState()));
  const first=p.locator('.rprev iframe').first();
  let waited=await first.contentFrame().locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content',{timeout:4500}).catch(()=>null);
  console.log('PREVIEW PASSIVE WAIT '+JSON.stringify(await previewState()));
  if(!waited){
    await first.scrollIntoViewIfNeeded({timeout:5000});
    waited=await first.contentFrame().locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content',{timeout:10000}).catch(()=>null);
  }
  console.log('PREVIEW LOADED '+JSON.stringify({found:!!waited,restrictive:!!waited&&["connect-src 'none'","default-src 'none'","form-action 'none'","base-uri 'none'"].every(x=>waited.includes(x)),...await previewState()}));
`;
const runner=new Module(filename,module);
runner.filename=filename;
runner.paths=Module._nodeModulePaths(path.dirname(filename));
runner._compile(source.replace(line,line+diagnostic),filename);
