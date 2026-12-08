import {writeFileSync} from 'node:fs';
import {generateKeyPairSync} from 'node:crypto';
import {spawnSync} from 'node:child_process';
const {CLOUDFLARE_ACCOUNT_ID:id,CLOUDFLARE_API_TOKEN:token,MYGARAGE_LINK_TOKEN:link}=process.env;
if(!id||!token||!link||link.length<32)throw Error('Missing deployment secrets or link code shorter than 32 characters');
const api='https://api.cloudflare.com/client/v4/accounts/'+encodeURIComponent(id);
async function request(path,method='GET',body){const r=await fetch(api+path,{method,headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})});const j=await r.json();if(!r.ok||!j.success)throw Error('Cloudflare API failure: '+r.status+' '+path);return j}
const title='mygarage-notifications-store';let matches=[];let page=1;
while(true){const j=await request('/storage/kv/namespaces?per_page=100&page='+page);matches.push(...j.result.filter(x=>x.title===title));if(page>=(j.result_info?.total_pages||1))break;page++}
if(matches.length>1)throw Error('Ambiguous namespace');
const ns=matches[0]|| (await request('/storage/kv/namespaces','POST',{title})).result;
if(!/^[a-f0-9]{32}$/i.test(ns.id))throw Error('Unexpected namespace ID');
writeFileSync('wrangler.generated.toml','name = "mygarage-notifications"\nmain = "index.mjs"\ncompatibility_date = "2026-11-01"\nworkers_dev = true\n[triggers]\ncrons = ["*/15 * * * *", "* * * * *"]\n[[kv_namespaces]]\nbinding = "NOTIFICATIONS"\nid = "'+ns.id+'"\n');
const secrets=(await request('/workers/scripts/mygarage-notifications/secrets')).result;
const names=new Set(secrets.map(x=>x.name));
const put=async(name,text)=>request('/workers/scripts/mygarage-notifications/secrets','PUT',{name,text,type:'secret_text'});
if(!names.has('VAPID_JWK')){const {privateKey}=generateKeyPairSync('ec',{namedCurve:'prime256v1'});await put('VAPID_JWK',JSON.stringify(privateKey.export({format:'jwk'})))}
await put('LINK_TOKEN',link);
const res=spawnSync('npx',['--yes','wrangler@4','deploy','--config','wrangler.generated.toml','--name','mygarage-notifications'],{stdio:'inherit'});
if(res.status!==0)process.exit(1);
