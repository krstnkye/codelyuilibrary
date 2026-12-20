const L=require('./lib.js');
(async()=>{const o='/home/user/ev/mob';const {b,p,errs,main,ctrls,shot}=await L.start(o,{w:390,h:844});const log=console.log;
await p.goto('http://127.0.0.1:8080/#home');await p.waitForTimeout(1500);await shot('01-home-390');
await p.goto('http://127.0.0.1:8080/#create');await p.waitForTimeout(1200);await p.click('button:visible:has-text("Use this kit") >> nth=0');await p.fill('#cr-project-name','M');await p.fill('#cr-business','M');await p.fill('#cr-objective','x');await p.click('text=Open editable preview');await p.waitForTimeout(2500);await shot('02-creator-390');
log('overflow',await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]));
await p.goto('http://127.0.0.1:8080/#learn/'+'paste-a-component-into-any-page-builder');await p.waitForTimeout(1200);log('LEARN',(await main()).slice(0,400));
log('ERRS',errs);await b.close();})();
