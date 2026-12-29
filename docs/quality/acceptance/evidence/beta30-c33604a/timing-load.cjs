'use strict';
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const { Worker } = require('node:worker_threads');

async function main() {
  const load = Number(process.argv[2] || 0);
  const workers = Array.from({length:load},()=>new Worker(`
    const { parentPort } = require('node:worker_threads');
    const until = Date.now() + 10000;
    parentPort.postMessage('ready');
    while (Date.now() < until) {}
  `,{eval:true}));
  try {
    await Promise.all(workers.map(worker=>once(worker,'message')));
    const args=['--test','--test-concurrency=1','--test-name-pattern','performance budget|shared search remains responsive|performance: knowledge','tests/core.test.js','tests/search-intelligence.test.js','tests/ai-eval.test.js'];
    const child=spawn(process.execPath,args,{stdio:'inherit'});
    const [status,signal]=await once(child,'exit');
    console.log(JSON.stringify({load,status,signal}));
    process.exitCode=status ?? 1;
  } finally {
    await Promise.all(workers.map(worker=>worker.terminate()));
  }
}
main().catch(error=>{console.error(error);process.exitCode=1;});
