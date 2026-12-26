import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import worker from '../worker.js';
import './consent-test.mjs';
const errorHTML=readFileSync('dist/404.html','utf8');
const env={ASSETS:{fetch:async request=>new Response(request.method==='HEAD'?null:errorHTML,{status:new URL(request.url).pathname==='/404'?200:404})}};
for(const path of ['/404','/404/','/404.html','/404.html/','/missing'])for(const method of ['GET','HEAD']){const r=await worker.fetch(new Request('https://amswaterpark.com'+path+'?q=a%2Fb&q=2',{method}),env);assert.equal(r.status,404);assert.match(r.headers.get('X-Robots-Tag'),/noindex/);assert.equal(r.headers.get('Location'),null);assert.equal(method==='HEAD'?await r.text()==='':(await r.text()).includes('noindex'),true);}
for(const u of ['http://amswaterpark.com/404.html?q=1','https://www.amswaterpark.com/404.html?q=1']){const r=await worker.fetch(new Request(u),env);assert.equal(r.status,301);assert.equal(r.headers.get('location'),'https://amswaterpark.com/404.html?q=1');}
let r=await worker.fetch(new Request('https://amswaterpark.com/cookies?q=1'),env);assert.equal(r.headers.get('location'),'https://amswaterpark.com/cookies/?q=1');
console.log('PASS Worker aliases GET/HEAD/query, unknown404/noindex, canonical priority and slash301.');
for (const [method, status] of [['GET', 410], ['HEAD', 410], ['POST', 405]]) {
  const result = await worker.fetch(new Request('https://amswaterpark.com/api/weather', { method }), env);
  assert.equal(result.status, status);
}
console.log('PASS retired weather endpoint and method restrictions.');
