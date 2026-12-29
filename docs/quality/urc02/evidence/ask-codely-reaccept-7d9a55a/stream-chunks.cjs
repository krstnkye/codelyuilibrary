const assert = require('node:assert/strict');
const { stream } = require(process.cwd() + '/core/agent-client.js');

function response(events, separator) {
  const raw = Buffer.from(events.map(event => 'data: ' + JSON.stringify(event) + separator + separator).join(''));
  return new Response(new ReadableStream({
    start(controller) {
      for (const byte of raw) controller.enqueue(Uint8Array.of(byte));
      controller.close();
    }
  }), {headers:{'Content-Type':'text/event-stream'}});
}

async function main() {
  const request = [{role:'user',content:'Synthetic streaming check'}];
  for (const separator of ['\n','\r\n']) {
    const progress = [];
    global.fetch = async () => response([
      {t:'progress',message:'Working'},
      {t:'delta',text:'café '},
      {t:'delta',text:'🌱'},
      {t:'done'}
    ], separator);
    const result = await stream(request, {}, {onProgress:event=>progress.push(event.message)});
    assert.equal(result.text,'café 🌱');
    assert.deepEqual(progress,['Working']);
    console.log('PASS '+ JSON.stringify(separator) +' one-byte splits preserve events and Unicode');
  }
  global.fetch = async () => response([{t:'delta',text:'partial'}],'\r\n');
  await assert.rejects(stream(request, {}),error=>error.code==='interrupted' && error.partial==='partial');
  console.log('PASS early EOF retains partial details and reports interruption');
  global.fetch = async () => response([{t:'delta',text:'partial'},{t:'error',error:'Synthetic failure'}],'\n');
  await assert.rejects(stream(request, {}),error=>error.message==='Synthetic failure' && error.partial==='partial');
  console.log('PASS structured terminal error does not resolve as success');
}
main().catch(error=>{console.error(error);process.exitCode=1;});
