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
async function send(env,s) {
  const u=endpoint(s),j=JSON.parse(env.VAPID_JWK);
  const key=await crypto.subtle.importKey('jwk',{kty:'EC',crv:'P-256',x:j.x,y:j.y,d:j.d,ext:true},{name:'ECDSA',namedCurve:'P-256'},false,['sign']);
  const input=json({typ:'JWT',alg:'ES256'})+'.'+json({aud:u.origin,exp:Math.floor(Date.now()/1000)+3600,sub:'https://fckfrap.github.io/myGarage/'});
  const sig=await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,enc.encode(input));
  return fetch(u.href,{method:'POST',redirect:'error',headers:{TTL:'3600',Authorization:'vapid t='+input+'.'+b64(sig)+', k='+publicKey(j)}});
}
async function handle(r,e){
  const p=new URL(r.url).pathname,m=r.method;
  if(r.headers.has('Origin')&&r.headers.get('Origin')!==allowedOrigin) return reply({error:'Forbidden origin'},403);
  if(m==='OPTIONS')return new Response(null,{status:204,headers:cors});
  if(m==='GET'&&(p==='/'||p==='/health'))return reply({service:'mygarage-notifications',pushReady:ready(e),revision:'2026-11-29-r3'});
  if(!ready(e))return reply({error:'Service not configured'},503);
  if(!await authorized(r,e))return reply({error:'Unauthorized'},401);
  if(m==='GET'&&p==='/config')return reply({publicKey:publicKey(JSON.parse(e.VAPID_JWK))});
  const kv=e.NOTIFICATIONS,key='schedule:v1';
  if(m==='PUT'&&p==='/schedule'){
    const raw=await r.text();if(raw.length>100000)return reply({error:'Too large'},413);
    let b;try{b=JSON.parse(raw);endpoint(b.subscription)}catch{return reply({error:'Invalid subscription'},400)}
    const now=Date.now();
    if(!Array.isArray(b.times)||b.times.length>1000||b.times.some(t=>!Number.isSafeInteger(t)||t<now-86400000||t>now+5*366*86400000))return reply({error:'Invalid schedule'},400);
    const prev=await kv.get(key,'json'),same=prev?.subscription?.endpoint===b.subscription.endpoint;
    const times=[...new Set(b.times)].sort((a,b)=>a-b),sent=same?(prev.sent||[]).filter(t=>times.includes(t)):[];
    await kv.put(key,JSON.stringify({subscription:{endpoint:b.subscription.endpoint},times,sent}));
    return reply({ok:true,count:times.length});
  }
  if(m==='DELETE'&&p==='/schedule'){await kv.delete(key);return reply({ok:true})}
  if(m==='POST'&&p==='/test'){
    const s=await kv.get(key,'json');if(!s)return reply({error:'No subscription'},409);
    const last=Number(await kv.get('test:last')||0);if(Date.now()-last<30000)return reply({error:'Retry in 30 seconds'},429);
    await kv.put('test:last',String(Date.now()),{expirationTtl:60});
    try{const res=await send(e,s.subscription);return reply({ok:res.ok,providerStatus:res.status},res.ok?200:502)}catch(err){console.error('Push test failed',err?.name||'Error');return reply({error:'Push transport or signing failed'},502)}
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
export default {async fetch(r,e){try{return await handle(r,e)}catch(err){console.error('Request failed',r.method,new URL(r.url).pathname,err?.name||'Error');return reply({error:'Request failed'},500)}},scheduled(c,e,ctx){ctx.waitUntil(tick(e))}};
