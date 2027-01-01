/* Versioned app shell only. Personal data stays in LocalStorage/IndexedDB. */
const CACHE='mygarage-dev-shell-1.0.0-dev.45.5-r1';
const files=['fireworks.js?v=45.5','receipt39.js','LICENSES/OCR.txt','vendor/ocr39/eng.traineddata','vendor/ocr39/tesseract-core-lstm.js','vendor/ocr39/tesseract-core-lstm.wasm','vendor/ocr39/tesseract.min.js','vendor/ocr39/tesseract.min.js.LICENSE.txt','vendor/ocr39/worker.min.js','vendor/ocr39/worker.min.js.LICENSE.txt','terms.html','native-licenses.html','reminders.js?v=45.5','touch-19.png','icon.svg?v=19','licenses.html','vendor/supabase.js','vendor/591.supabase.js','account.css?v=45.5','index.html','account-preview.html','account-gate.js?v=45.5','auth.html','auth-page.js?v=45.5','auth-config.js','account-ui.css?v=45.5','onboarding.html','onboarding.js?v=45.5','account-shell.txt?v=45.5','account-store.js','account-garage.js?v=45.5','account-controls.js?v=45.5','account-settings.js?v=45.5','privacy.html','backup-crypto.js','icons.js','LICENSES/LUCIDE.txt','LICENSES/FEATHER-MIT.txt','garage-store.js','garage.js','garage.css?v=1.0.0-dev.45.5','feedback.js?v=1.0.0-dev.12','remote.js?v=45.5','manifest.webmanifest','logo.svg','wordmark-ny.svg','wordmark-ny-light.svg','logo-christmas.svg','icon.svg','icon-christmas.svg','manifest-christmas.webmanifest','icon-halloween.svg','manifest-halloween.webmanifest','icon-newyear.svg','manifest-newyear.webmanifest','icon-easter.svg','manifest-easter.webmanifest'];
const url=p=>new URL(p,self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(files.map(p=>new Request(url(p),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key==='mdb-dev-display-432'||(key.startsWith('mygarage-dev-shell-')&&key!==CACHE))await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url),root=new URL(self.registration.scope);if(r.method!=='GET'||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;const path=u.pathname.slice(root.pathname.length);if(path==='version.json')return;const navigation=r.mode==='navigate'&&(path===''||path==='index.html'),asset=files.some(p=>url(p)===u.href);if(!navigation&&!asset)return;event.respondWith((async()=>{const cache=await caches.open(CACHE),key=navigation?url('index.html'):r;try{const response=await fetch(r,{cache:'no-store'});if(response.ok){if(response.type==='basic')try{if(!navigation||(await response.clone().text()).includes("const BUILD='1.0.0-dev.45.5'"))await cache.put(key,response.clone())}catch{}return response}if(response.status<500)return response;throw Error('network')}catch(e){const saved=await cache.match(key);if(saved)return saved;throw e}})())});
async function detailKey432(endpoint){
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(endpoint));
 return 'details-'+Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
}
async function body432(test){
 if(test)return {title:'🔔 Prova riuscita',body:'Tutto pronto! Riceverai qui gli avvisi di myDriveBase.'};
 const fallback={title:'🔔 myDriveBase',body:'Hai nuovi avvisi. Apri il garage per vedere le scadenze.'};
 try{
  const cache=await caches.open('mdb-dev-display-433');
  const sub=await self.registration.pushManager.getSubscription();
  if(!sub)return fallback;
  const result=await cache.match(new URL(await detailKey432(sub.endpoint),self.registration.scope).href);
  if(!result)return fallback;
  const now=Date.now(),due=(await result.json()).filter(([at])=>at<=now&&now-at<20*60000);
  if(!due.length||due.some(([,n])=>!n?.title||!n.body))return fallback;
  const latest=due.at(-1)[1];
  if(latest.endAt&&latest.endAt<=now&&due.every(([,n])=>n.endAt===latest.endAt))
   return {title:latest.title,body:'La sosta è terminata alle '+new Date(latest.endAt).toTimeString().slice(0,5)+'.'};
  if(due.length!==1||new Date(due[0][0]).toDateString()!==new Date(now).toDateString())return fallback;
  return latest;
 }catch{return fallback}
}
self.addEventListener('push',event=>{
 let test=false;try{test=event.data?.json()?.type==='test'}catch{}
 event.waitUntil(body432(test).then(({title,body})=>self.registration.showNotification(title,{
 body,
 icon:new URL('icon.svg',self.registration.scope).href,
 tag:test?'mygarage-dev-test':undefined
 })));
});
self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil((async()=>{const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});for(const c of windows)if(c.url.startsWith(self.registration.scope)&&['','index.html','account-preview.html'].includes(new URL(c.url).pathname.slice(new URL(self.registration.scope).pathname.length))){await c.focus();c.postMessage({type:'mygarage-open-alerts'});return}await self.clients.openWindow(new URL('?open=alerts',self.registration.scope).href)})())});
