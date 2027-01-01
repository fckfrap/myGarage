import assert from 'node:assert/strict';
import {generateKeyPairSync,webcrypto} from 'node:crypto';
import worker from './index.mjs';
const b64=b=>Buffer.from(b).toString('base64url');
const {privateKey}=generateKeyPairSync('ec',{namedCurve:'prime256v1'});
const pair=await webcrypto.subtle.generateKey({name:'ECDH',namedCurve:'P-256'},true,['deriveBits']);
const client=new Uint8Array(await webcrypto.subtle.exportKey('raw',pair.publicKey));
const secret=webcrypto.getRandomValues(new Uint8Array(16));
const store=new Map();
const env={VAPID_JWK:JSON.stringify(privateKey.export({format:'jwk'})),LINK_TOKEN:'test-only-not-a-real-secret-123456789',NOTIFICATIONS:{get:async(k,t)=>t==='json'?JSON.parse(store.get(k)||'null'):store.get(k),put:async(k,v)=>store.set(k,v),delete:async k=>store.delete(k)}};
const request=(path,method='GET',body)=>worker.fetch(new Request('https://example.test'+path,{method,headers:{Authorization:'Bearer '+env.LINK_TOKEN,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})}),env);
assert.equal((await request('/config')).status,200);
assert.equal((await request('/schedule','PUT',{subscription:{endpoint:'https://web.push.apple.com/test-only',keys:{p256dh:b64(client),auth:b64(secret)}},times:[]})).status,200);
let calls=0;
globalThis.fetch=async(url,init)=>{calls++;assert.equal(url,'https://web.push.apple.com/test-only');assert.equal(init.redirect,'manual');assert.equal(init.method,'POST');assert.equal(init.headers['Content-Encoding'],'aes128gcm');assert.ok(init.body.length>100);assert.match(init.headers.Authorization,/^vapid t=/);return new Response(null,{status:201})};
const result=await request('/test','POST',{});assert.equal(result.status,200);assert.equal(calls,1);
assert.equal((await request('/test','POST',{})).status,429);
console.log('Web Push signing, encryption, transport options and rate limit passed with simulated provider.');

const report={kind:'Bug',title:'Test',description:'Test description',device:'iPhone',version:'1.0.0-testing.4'};
env.NOTIFICATIONS.list=async({prefix})=>({keys:[...store.keys()].filter(k=>k.startsWith(prefix)).map(name=>({name})),list_complete:true});
const submit=(body,origin='https://fckfrap.github.io')=>worker.fetch(new Request('https://example.test/feedback',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json','CF-Connecting-IP':'192.0.2.1'},body:JSON.stringify(body)}),env);
assert.equal((await submit(report,'https://other.example')).status,403);
assert.equal((await submit({...report,title:''})).status,400);
assert.equal((await submit(report)).status,201);
assert.equal((await worker.fetch(new Request('https://example.test/feedback'),env)).status,401);
const reports=await (await request('/feedback')).json();assert.equal(reports.items.length,1);assert.equal(reports.items[0].title,'Test');
for(let i=0;i<4;i++)assert.equal((await submit(report)).status,201);
assert.equal((await submit(report)).status,429);
assert.ok(store.has('schedule:v1'));
console.log('Private feedback validation, authorization and daily quota checks passed.');

const tester=(token,path,method='GET',body)=>worker.fetch(new Request('https://example.test/testing'+path,{method,headers:{Origin:'https://fckfrap.github.io',Authorization:'Bearer '+token,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})}),env);
const a='a'.repeat(64),b='b'.repeat(64),sub=n=>({endpoint:'https://web.push.apple.com/tester-'+n,keys:{p256dh:b64(client),auth:b64(secret)}});
const mainBefore=store.get('schedule:v1');
assert.equal((await tester(a,'/config')).status,200);
assert.equal((await tester('bad','/config')).status,401);
assert.equal((await tester(a,'/schedule','PUT',{subscription:sub('a'),times:[]})).status,200);
assert.equal((await tester(b,'/schedule','PUT',{subscription:sub('b'),times:[]})).status,200);
assert.equal([...store.keys()].filter(k=>k.startsWith('tester-schedule:')).length,2);
assert.equal((await tester(a,'/schedule','DELETE')).status,200);
assert.equal([...store.keys()].filter(k=>k.startsWith('tester-schedule:')).length,1);
assert.equal(store.get('schedule:v1'),mainBefore);
assert.equal((await tester(a,'/test','POST',{})).status,409);
console.log('Tester subscriptions isolated from each other and main.');

const item=reports.items[0],reportPath='/feedback/'+item.createdAt+'/'+item.id;
assert.equal((await worker.fetch(new Request('https://example.test'+reportPath,{method:'DELETE'}),env)).status,401);
assert.equal((await request(reportPath,'PUT',{status:'invalid'})).status,400);
assert.equal((await request(reportPath,'PUT',{status:'working'})).status,200);
assert.equal((await request(reportPath,'PUT',{status:'resolved'})).status,200);
assert.equal((await request(reportPath,'DELETE')).status,200);
assert.equal((await request(reportPath,'DELETE')).status,404);
assert.equal((await (await request('/feedback')).json()).items.length,4);
assert.equal(store.get('schedule:v1'),mainBefore);
console.log('Feedback status changes and authenticated deletion passed.');

const dev=(token,path,method='GET',body)=>worker.fetch(new Request('https://example.test/dev'+path,{method,headers:{Origin:'https://fckfrap.github.io',Authorization:'Bearer '+token,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})}),env);
assert.equal((await dev(b,'/config')).status,200);
assert.equal((await dev(b,'/schedule','PUT',{subscription:sub('dev'),times:[]})).status,200);
assert.equal([...store.keys()].filter(k=>k.startsWith('dev-schedule:')).length,1);
assert.equal([...store.keys()].filter(k=>k.startsWith('tester-schedule:')).length,1);
assert.equal((await dev(b,'/schedule','DELETE')).status,200);
assert.equal([...store.keys()].filter(k=>k.startsWith('tester-schedule:')).length,1);
assert.equal(store.get('schedule:v1'),mainBefore);
console.log('Dev push isolated from Testing and main.');

// Delayed test: authenticated, persisted, independent from regular and tester schedules.
store.delete('test:last');const beforeDelayed=calls;const planned=await request('/test-delayed','POST',{});assert.equal(planned.status,200);const job=await planned.json();assert.ok(job.at>Date.now());assert.equal(calls,beforeDelayed);assert.equal((await request('/test-delayed','POST',{})).status,429);assert.equal((await request('/test','POST',{})).status,429);let jobs=[];worker.scheduled({cron:'* * * * *'},env,{waitUntil:p=>jobs.push(p)});await Promise.all(jobs);assert.equal(calls,beforeDelayed);const pending=JSON.parse(store.get('stable-test:pending'));pending.at=Date.now()-1;store.set('stable-test:pending',JSON.stringify(pending));jobs=[];worker.scheduled({cron:'* * * * *'},env,{waitUntil:p=>jobs.push(p)});await Promise.all(jobs);assert.equal(calls,beforeDelayed+1);assert.equal(store.has('stable-test:pending'),false);assert.equal(store.get('schedule:v1'),mainBefore);console.log('Delayed Stable test scheduling and delivery passed with simulated provider.');

const diagnosticSub=JSON.parse(store.get('schedule:v1')).subscription;const diag=await (await request('/diagnostics','POST',{subscription:diagnosticSub})).json();assert.equal(diag.match,true);assert.equal(diag.last.status,201);assert.equal(diag.last.type,'delayed');assert.equal((await (await request('/diagnostics','POST',{subscription:sub('wrong')})).json()).match,false);assert.equal((await worker.fetch(new Request('https://example.test/diagnostics',{method:'POST',body:'{}'}),env)).status,401);assert.equal('endpoint' in diag.last,false);console.log('Stable diagnostics authorization, subscription match and provider result passed.');

const runTick=async cron=>{
 const tasks=[];worker.scheduled({cron},env,{waitUntil:p=>tasks.push(p)});await Promise.all(tasks);
};
const tokenN=n=>n.toString(16).padStart(64,'0');
const deliveries=[];
globalThis.fetch=async url=>{deliveries.push(String(url));return new Response(null,{status:201})};
for(let i=1;i<=20;i++){
 const times=i===20?[Date.now()-2000]:[Date.now()+3600000];
 assert.equal((await dev(tokenN(i),'/schedule','PUT',{subscription:sub('dev'+i),times})).status,200);
}
assert.equal((await dev(tokenN(21),'/schedule','PUT',{subscription:sub('overflow'),times:[]})).status,429);
await runTick('*/15 * * * *');
assert(!deliveries.includes(sub('dev20').endpoint));
await runTick('* * * * *');await runTick('* * * * *');
assert.equal(deliveries.filter(x=>x===sub('dev20').endpoint).length,1);
assert.equal((await dev(tokenN(7),'/schedule','DELETE')).status,200);
assert.equal((await dev(tokenN(21),'/schedule','PUT',{subscription:sub('replacement'),times:[Date.now()-500]})).status,200);
store.delete('dev-index:v2');
await runTick('* * * * *');
assert.equal(deliveries.filter(x=>x===sub('replacement').endpoint).length,1);
console.log('Dev minute schedule, 20 slots, replacement, cold index and deduplication passed.');
