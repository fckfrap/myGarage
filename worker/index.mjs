const enc = new TextEncoder();
const allowedOrigin = 'https://fckfrap.github.io';
const b64 = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const json = obj => b64(enc.encode(JSON.stringify(obj)));
const cors = {'Access-Control-Allow-Origin':allowedOrigin,'Access-Control-Allow-Headers':'Authorization, Content-Type','Access-Control-Allow-Methods':'GET, PUT, POST, DELETE, OPTIONS','Cache-Control':'no-store','Vary':'Origin'};
const reply = (value,status=200) => Response.json(value,{status,headers:cors});
const ready = e => Boolean(e.NOTIFICATIONS && e.VAPID_JWK && e.LINK_TOKEN);
async function authorized(r,e) {
  if (!e.LINK_TOKEN) return false;
  const a=await crypto.subtle.digest('SHA-256',enc.encode(r.headers.get('Authorization')||''));
  const b=await crypto.subtle.digest('SHA-256',enc.encode('Bearer '+e.LINK_TOKEN));
  return new Uint8Array(a).reduce((n,v,i)=>n|(v^new Uint8Array(b)[i]),0)===0;
}
function endpoint(s) {
  if(typeof s?.endpoint!=='string'||s.endpoint.length>4096) throw Error('Invalid endpoint');
  const u=new URL(s.endpoint),h=u.hostname;
  if(u.protocol!=='https:'||u.username||u.password||u.port||u.hash||!(h==='fcm.googleapis.com'||h==='updates.push.services.mozilla.com'||h.endsWith('.push.services.mozilla.com')||h.endsWith('.push.apple.com')||h.endsWith('.notify.windows.com'))) throw Error('Unsupported push provider');
  return u;
}
function publicKey(j){return b64(Uint8Array.from([4,...decode(j.x),...decode(j.y)]));}
function decode(s){return Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-s.length%4)%4)),c=>c.charCodeAt(0))}
const concat=(...parts)=>{const n=parts.reduce((a,b)=>a+b.length,0),out=new Uint8Array(n);let i=0;for(const b of parts){out.set(b,i);i+=b.length}return out};
async function hkdf(salt,ikm,info,len){const key=await crypto.subtle.importKey('raw',ikm,'HKDF',false,['deriveBits']);return new Uint8Array(await crypto.subtle.deriveBits({name:'HKDF',hash:'SHA-256',salt,info},key,len*8))}
function stageError(stage){const e=new Error(stage);e.stage=stage;return e}
async function send(env,s,type='reminder') {
  const u=endpoint(s);let auth,body;
  try{
    const j=JSON.parse(env.VAPID_JWK);
    // RFC 5915 ECPrivateKey wrapped in PKCS#8; avoids runtime-specific JWK import behavior.
    const der=concat(Uint8Array.from([0x30,0x41,0x02,0x01,0x00,0x30,0x13,0x06,0x07,0x2a,0x86,0x48,0xce,0x3d,0x02,0x01,0x06,0x08,0x2a,0x86,0x48,0xce,0x3d,0x03,0x01,0x07,0x04,0x27,0x30,0x25,0x02,0x01,0x01,0x04,0x20]),decode(j.d));
    const key=await crypto.subtle.importKey('pkcs8',der,{name:'ECDSA',namedCurve:'P-256'},false,['sign']);
    const input=json({typ:'JWT',alg:'ES256'})+'.'+json({aud:u.origin,exp:Math.floor(Date.now()/1000)+3600,sub:'https://fckfrap.github.io/myGarage/'});
    const sig=await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,enc.encode(input));
    auth='vapid t='+input+'.'+b64(sig)+', k='+publicKey(j);
  }catch{throw stageError('vapid-signature')}
  if(!s.keys?.p256dh||!s.keys?.auth)throw stageError('subscription-keys-missing');
  try{
    const client=decode(s.keys.p256dh),secret=decode(s.keys.auth);
    const pair=await crypto.subtle.generateKey({name:'ECDH',namedCurve:'P-256'},true,['deriveBits']);
    const server=new Uint8Array(await crypto.subtle.exportKey('raw',pair.publicKey));
    const peer=await crypto.subtle.importKey('raw',client,{name:'ECDH',namedCurve:'P-256'},false,[]);
    const shared=new Uint8Array(await crypto.subtle.deriveBits({name:'ECDH',public:peer},pair.privateKey,256));
    const ikm=await hkdf(secret,shared,concat(enc.encode('WebPush: info\0'),client,server),32);
    const salt=crypto.getRandomValues(new Uint8Array(16));
    const cek=await hkdf(salt,ikm,enc.encode('Content-Encoding: aes128gcm\0'),16);
    const nonce=await hkdf(salt,ikm,enc.encode('Content-Encoding: nonce\0'),12);
    const aes=await crypto.subtle.importKey('raw',cek,'AES-GCM',false,['encrypt']);
    const ciphertext=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:nonce},aes,concat(enc.encode(JSON.stringify({type})),Uint8Array.of(2))));
    body=concat(salt,Uint8Array.of(0,0,16,0,server.length),server,ciphertext);
  }catch{throw stageError('payload-encryption')}
  try{return await fetch(u.href,{method:'POST',redirect:'manual',headers:{TTL:'3600',Urgency:'normal',Authorization:auth,'Content-Encoding':'aes128gcm','Content-Type':'application/octet-stream'},body})}catch{throw stageError('provider-connection')}
}
async function feedback(r,e,p,m){
  const kv=e.NOTIFICATIONS;if(!kv)return reply({error:'Feedback unavailable'},503);
  if(m==='POST'&&p==='/feedback'){
    if(r.headers.get('Origin')!==allowedOrigin)return reply({error:'Forbidden origin'},403);
    if(!r.headers.get('Content-Type')?.startsWith('application/json'))return reply({error:'Invalid content type'},415);
    const reader=r.body?.getReader();if(!reader)return reply({error:'Missing body'},400);
    let size=0,parts=[];while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>16000){await reader.cancel();return reply({error:'Too large'},413)}parts.push(value)}
    let b;try{b=JSON.parse(new TextDecoder().decode(concat(...parts)))}catch{return reply({error:'Invalid JSON'},400)}
    const limits={kind:10,title:100,description:1800,device:80,version:40};
    if(!b||typeof b!=='object'||Object.keys(b).some(k=>!Object.hasOwn(limits,k))||Object.entries(limits).some(([k,n])=>typeof b[k]!=='string'||b[k].length>n)||!['Bug','Miglioria'].includes(b.kind)||!b.title.trim()||!b.description.trim())return reply({error:'Invalid feedback'},400);
    const ip=r.headers.get('CF-Connecting-IP')||'unknown',day=new Date().toISOString().slice(0,10);
    if(!e.LINK_TOKEN)return reply({error:'Feedback unavailable'},503);
    const hash=b64(await crypto.subtle.digest('SHA-256',enc.encode(e.LINK_TOKEN+'|feedback|'+day+'|'+ip)));
    const rate='feedback-rate:'+day+':'+hash,global='feedback-total:'+day;
    const count=Number(await kv.get(rate)||0),total=Number(await kv.get(global)||0);
    if(count>=5||total>=100)return reply({error:'Daily limit reached'},429);
    await kv.put(rate,String(count+1),{expirationTtl:172800});await kv.put(global,String(total+1),{expirationTtl:172800});
    const id=crypto.randomUUID(),createdAt=new Date().toISOString();
    await kv.put('feedback:'+createdAt+':'+id,JSON.stringify({id,createdAt,status:'pending',...Object.fromEntries(Object.keys(limits).map(k=>[k,b[k].trim()]))}),{expirationTtl:7776000});
    return reply({ok:true,id},201);
  }
  if(!await authorized(r,e))return reply({error:'Unauthorized'},401);
  const match=p.match(/^\/feedback\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z)\/([a-f0-9-]{36})$/);
  if(match&&(m==='PUT'||m==='DELETE')){
    const key='feedback:'+match[1]+':'+match[2],item=await kv.get(key,'json');
    if(!item||item.id!==match[2]||item.createdAt!==match[1])return reply({error:'Not found'},404);
    if(m==='DELETE'){await kv.delete(key);return reply({ok:true})}
    const raw=await r.text();if(raw.length>256)return reply({error:'Too large'},413);
    let b;try{b=JSON.parse(raw)}catch{return reply({error:'Invalid JSON'},400)}
    if(!b||!['pending','working','resolved'].includes(b.status)||Object.keys(b).length!==1)return reply({error:'Invalid status'},400);
    const expires=Math.floor(Date.parse(item.createdAt)/1000)+7776000;
    if(expires<=Math.floor(Date.now()/1000)+60)return reply({error:'Report expired'},410);
    item.status=b.status;item.updatedAt=new Date().toISOString();
    await kv.put(key,JSON.stringify(item),{expiration:expires});
    return reply({ok:true,item});
  }
  if(m==='GET'&&p==='/feedback'){const cursor=new URL(r.url).searchParams.get('cursor');const page=await kv.list({prefix:'feedback:',limit:50,...(cursor?{cursor}:{})});const items=(await Promise.all(page.keys.map(k=>kv.get(k.name,'json')))).filter(Boolean);return reply({items,cursor:page.list_complete?null:page.cursor})}
  return reply({error:'Not found'},404);
}
const DEV_LIMIT=20, DEV_INDEX='dev-index:v2';
async function saveDevKeys(kv,keys){
  try{await kv.put(DEV_INDEX,JSON.stringify(keys))}
  catch{console.warn('Dev index update deferred until next scan')}
}
// Store only opaque key names. Always read live schedules before sending.
async function devKeys(kv){
  const cached=await kv.get(DEV_INDEX,'json');
  if(Array.isArray(cached)&&Math.floor(Date.now()/60000)%5!==0)return cached;
  try{
    const page=await kv.list({prefix:'dev-schedule:',limit:DEV_LIMIT+1});
    const names=page.keys.map(k=>k.name);
    if(JSON.stringify(names)!==JSON.stringify(cached))await saveDevKeys(kv,names);
    return names;
  }catch(err){if(Array.isArray(cached))return cached;throw err}
}
async function testerPush(r,e,p,m){
  if(!ready(e))return reply({error:'Service unavailable'},503);
  if(r.headers.get('Origin')!==allowedOrigin)return reply({error:'Forbidden origin'},403);
  const token=r.headers.get('Authorization')?.match(/^Bearer ([a-f0-9]{64})$/)?.[1];
  if(!token)return reply({error:'Unauthorized'},401);
  const hash=b64(await crypto.subtle.digest('SHA-256',enc.encode(token)));
  const channel=p.startsWith('/dev/')?'dev':'testing',prefix=channel==='dev'?'dev-schedule:':'tester-schedule:';
  if(channel==='dev')p='/testing/'+p.slice(5);
  const kv=e.NOTIFICATIONS,key=prefix+hash;
  if(m==='GET'&&p==='/testing/config')return reply({publicKey:publicKey(JSON.parse(e.VAPID_JWK))});
  if(m==='PUT'&&p==='/testing/schedule'){
    const reader=r.body?.getReader();if(!reader)return reply({error:'Missing body'},400);
    let size=0,parts=[];while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>32000){await reader.cancel();return reply({error:'Too large'},413)}parts.push(value)}
    let b;try{b=JSON.parse(new TextDecoder().decode(concat(...parts)));endpoint(b.subscription);if(decode(b.subscription.keys?.p256dh||'').length!==65||decode(b.subscription.keys?.auth||'').length!==16)throw Error()}catch{return reply({error:'Invalid subscription'},400)}
    const now=Date.now();if(!Array.isArray(b.times)||b.times.length>1000||b.times.some(t=>!Number.isSafeInteger(t)||t<now-86400000||t>now+5*366*86400000))return reply({error:'Invalid schedule'},400);
    const prev=await kv.get(key,'json');
    let newIndex;
    if(!prev){
      const limit=channel==='dev'?DEV_LIMIT:30;
      const page=await kv.list({prefix,limit});
      if(page.keys.length>=limit||!page.list_complete)return reply({error:'Testing capacity reached'},429);
      if(channel==='dev')newIndex=[...new Set([...page.keys.map(k=>k.name),key])].sort();
    }
    const owner=await kv.get('schedule:v1','json');if(owner?.subscription?.endpoint===b.subscription.endpoint)return reply({error:'Main subscription reserved'},409);
    if(prev&&prev.subscription.endpoint!==b.subscription.endpoint)return reply({error:'Disable old subscription first'},409);
    const times=[...new Set(b.times)].sort((a,b)=>a-b);
    await kv.put(key,JSON.stringify({subscription:{endpoint:b.subscription.endpoint,keys:b.subscription.keys},times,sent:(prev?.sent||[]).filter(t=>times.includes(t)),lastTest:prev?.lastTest||0}),{expirationTtl:7776000});
    if(newIndex)await saveDevKeys(kv,newIndex);
    return reply({ok:true,count:times.length});
  }
  if(m==='DELETE'&&p==='/testing/schedule'){await kv.delete(key);return reply({ok:true})}
  if(m==='POST'&&p==='/testing/test'){const item=await kv.get(key,'json');if(!item)return reply({error:'No subscription'},409);if(Date.now()-item.lastTest<60000)return reply({error:'Retry later'},429);item.lastTest=Date.now();await kv.put(key,JSON.stringify(item),{expirationTtl:7776000});try{const result=await send(e,item.subscription,'test');return reply({ok:result.ok,providerStatus:result.status},result.ok?200:502)}catch(err){return reply({error:'Push failed',stage:err?.stage||'unknown'},502)}}
  return reply({error:'Not found'},404);
}
async function tickTesters(e,prefix='tester-schedule:'){
  if(!ready(e))return;
  const kv=e.NOTIFICATIONS;
  const keys=prefix==='dev-schedule:'?await devKeys(kv):(await kv.list({prefix,limit:30})).keys.map(k=>k.name);
  async function deliver(key){
    try{
      const s=await kv.get(key,'json');
      if(!s)return;
      const now=Date.now(),due=s.times.filter(t=>t<=now&&t>=now-86400000&&!(s.sent||[]).includes(t));
      if(!due.length)return;
      const res=await send(e,s.subscription);
      const latest=await kv.get(key,'json');
      if(latest?.subscription.endpoint!==s.subscription.endpoint)return;
      if(res.status===404||res.status===410){await kv.delete(key);return}
      if(res.ok){
        latest.sent=[...new Set([...(latest.sent||[]),...due])].filter(t=>latest.times.includes(t));
        await kv.put(key,JSON.stringify(latest),{expirationTtl:7776000});
      }
    }catch{console.error('Tester reminder failed')}
  }
  for(let i=0;i<keys.length;i+=4)await Promise.all(keys.slice(i,i+4).map(deliver));
}
async function handle(r,e){
  const p=new URL(r.url).pathname,m=r.method;
  if(r.headers.has('Origin')&&r.headers.get('Origin')!==allowedOrigin) return reply({error:'Forbidden origin'},403);
  if(m==='OPTIONS')return new Response(null,{status:204,headers:cors});
  if(m==='GET'&&(p==='/'||p==='/health'))return reply({service:'mygarage-notifications',pushReady:ready(e),revision:'2026-12-08-r7'});
  if(p==='/feedback'||p.startsWith('/feedback/'))return feedback(r,e,p,m);
  if(p.startsWith('/testing/')||p.startsWith('/dev/'))return testerPush(r,e,p,m);
  if(!ready(e))return reply({error:'Service not configured'},503);
  if(!await authorized(r,e))return reply({error:'Unauthorized'},401);
  if(m==='GET'&&p==='/config')return reply({publicKey:publicKey(JSON.parse(e.VAPID_JWK))});
  const kv=e.NOTIFICATIONS,key='schedule:v1';
  if(m==='POST'&&p==='/diagnostics'){
    const s=await kv.get(key,'json'), last=await kv.get('stable-test:result','json'),pending=await kv.get('stable-test:pending','json');
    let body;try{const raw=await r.text();if(raw.length>10000)throw Error();body=JSON.parse(raw);endpoint(body.subscription)}catch{return reply({error:'Invalid subscription'},400)}
    const local=body.subscription,remote=s?.subscription;
    const match=!!remote&&local.endpoint===remote.endpoint&&local.keys?.p256dh===remote.keys?.p256dh&&local.keys?.auth===remote.keys?.auth;
    return reply({ok:true,registered:!!remote,match,count:s?.times?.length||0,pendingAt:pending?.at||null,last:last&&last.endpoint===local.endpoint?{at:last.at,status:last.status,stage:last.stage||null,type:last.type}:null});
  }
  if(m==='PUT'&&p==='/schedule'){
    const raw=await r.text();if(raw.length>100000)return reply({error:'Too large'},413);
    let b;try{b=JSON.parse(raw);endpoint(b.subscription);if(decode(b.subscription.keys?.p256dh||'').length!==65||decode(b.subscription.keys?.auth||'').length!==16)throw Error('Invalid keys')}catch{return reply({error:'Invalid subscription'},400)}
    const now=Date.now();
    if(!Array.isArray(b.times)||b.times.length>1000||b.times.some(t=>!Number.isSafeInteger(t)||t<now-86400000||t>now+5*366*86400000))return reply({error:'Invalid schedule'},400);
    const prev=await kv.get(key,'json'),same=prev?.subscription?.endpoint===b.subscription.endpoint;
    const times=[...new Set(b.times)].sort((a,b)=>a-b),sent=same?(prev.sent||[]).filter(t=>times.includes(t)):[];
    await kv.put(key,JSON.stringify({subscription:{endpoint:b.subscription.endpoint,keys:b.subscription.keys},times,sent}));
    return reply({ok:true,count:times.length});
  }
  if(m==='DELETE'&&p==='/schedule'){await kv.delete('stable-test:pending');await kv.delete(key);return reply({ok:true})}
  if(m==='POST'&&p==='/test-delayed'){
    const s=await kv.get(key,'json');if(!s)return reply({error:'No subscription'},409);
    const now=Date.now(),pending=await kv.get('stable-test:pending','json'),last=Number(await kv.get('test:last')||0);
    if(pending&&pending.at+180000>now||now-last<60000)return reply({error:'Retry later'},429);
    const at=now+60000;
    await kv.put('stable-test:pending',JSON.stringify({at,endpoint:s.subscription.endpoint}),{expirationTtl:300});
    await kv.put('test:last',String(now),{expirationTtl:120});
    return reply({ok:true,at});
  }
  if(m==='POST'&&p==='/test'){
    const s=await kv.get(key,'json');if(!s)return reply({error:'No subscription'},409);
    const last=Number(await kv.get('test:last')||0);if(await kv.get('stable-test:pending','json')||Date.now()-last<30000)return reply({error:'Retry in 30 seconds'},429);
    await kv.put('test:last',String(Date.now()),{expirationTtl:60});
    try{const res=await send(e,s.subscription,'test');await saveTestResult402(kv,s,'immediate',res.status);return reply({ok:res.ok,providerStatus:res.status},res.ok?200:502)}catch(err){await saveTestResult402(kv,s,'immediate',null,err?.stage||'unknown');return reply({error:'Push failed',stage:err?.stage||'unknown'},502)}
  }
  return reply({error:'Not found'},404);
}
async function tick(e){
  if(!ready(e))return;
  const kv=e.NOTIFICATIONS,key='schedule:v1',s=await kv.get(key,'json');if(!s)return;
  const now=Date.now(),sent=new Set(s.sent||[]),due=s.times.filter(t=>t<=now&&t>=now-86400000&&!sent.has(t));
  if(!due.length)return;
  const res=await send(e,s.subscription);
  if(res.status===404||res.status===410){const latest=await kv.get(key,'json');if(latest?.subscription.endpoint===s.subscription.endpoint)await kv.delete(key);return}
  if(!res.ok)throw Error('Push provider response '+res.status);
  const latest=await kv.get(key,'json');
  if(latest?.subscription.endpoint!==s.subscription.endpoint)return;
  latest.sent=[...new Set([...(latest.sent||[]),...due])].filter(t=>latest.times.includes(t));
  await kv.put(key,JSON.stringify(latest));
}
async function saveTestResult402(kv,s,type,status,stage=null){await kv.put('stable-test:result',JSON.stringify({at:Date.now(),endpoint:s.subscription.endpoint,type,status,stage}),{expirationTtl:86400})}
async function tickDelayed(e,now=Date.now()){
  if(!ready(e))return;
  const kv=e.NOTIFICATIONS,job=await kv.get('stable-test:pending','json');if(!job||job.at>now)return;
  const s=await kv.get('schedule:v1','json');
  if(now>job.at+180000||!s||s.subscription.endpoint!==job.endpoint){await kv.delete('stable-test:pending');return}
  // Claim before sending to avoid repeated test notifications on subsequent ticks.
  await kv.delete('stable-test:pending');
  try{const res=await send(e,s.subscription,'test');await saveTestResult402(kv,s,'delayed',res.status);if(!res.ok)console.error('Delayed Stable test provider status',res.status)}catch(err){await saveTestResult402(kv,s,'delayed',null,err?.stage||'unknown');console.error('Delayed Stable test failed',err?.stage||'unknown')}
}
export default {async fetch(r,e){try{return await handle(r,e)}catch(err){console.error('Request failed',r.method,new URL(r.url).pathname,err?.name||'Error');return reply({error:'Request failed'},500)}},scheduled(c,e,ctx){if(c.cron==='* * * * *'){ctx.waitUntil(Promise.all([tickDelayed(e),tickTesters(e,'dev-schedule:')]));return}ctx.waitUntil(Promise.allSettled([tick(e),tickTesters(e)]))}};
