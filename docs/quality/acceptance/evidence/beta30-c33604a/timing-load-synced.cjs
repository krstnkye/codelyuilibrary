'use strict';
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const { Worker } = require('node:worker_threads');

async function main() {
  const load = Number(process.argv[2] || 0);
  const latch = new Int32Array(new SharedArrayBuffer(4));
  const workers = Array.from({length:load},()=>new Worker(`
    const { parentPort, workerData } = require('node:worker_threads');
    const latch = new Int32Array(workerData);
    parentPort.postMessage('ready');
    Atomics.wait(latch,0,0);
    const until = Date.now() + 30000;
    while (Date.now() < until) {}
  `,{eval:true,workerData:latch.buffer}));
  try {
    await Promise.all(workers.map(worker=>once(worker,'message')));
    Atomics.store(latch,0,1);
    Atomics.notify(latch,0);
    const targets = process.argv.slice(3);
    const args=['--test','--test-concurrency=1','--test-name-pattern','performance budget|shared search remains responsive|performance: knowledge',...(targets.length ? targets : ['tests/core.test.js','tests/search-intelligence.test.js','tests/ai-eval.test.js'])];
    const child=spawn(process.execPath,args,{stdio:'inherit'});
    const [status,signal]=await once(child,'exit');
    console.log(JSON.stringify({load,status,signal}));
    process.exitCode=status ?? 1;
  } finally {
    await Promise.all(workers.map(worker=>worker.terminate()));
  }
}
main().catch(error=>{console.error(error);process.exitCode=1;});
