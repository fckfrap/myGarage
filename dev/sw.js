/* Versioned app shell only. Personal data stays in LocalStorage/IndexedDB. */
const CACHE='mygarage-dev-shell-1.0.0-dev.24-r1';
const files=['reminders.js?v=24.1','touch-19.png','icon.svg?v=19','licenses.html','vendor/supabase.js','vendor/591.supabase.js','account.css?v=24.1','index.html','account-preview.html','account-gate.js?v=24.1','auth.html','auth-page.js?v=24.1','auth-config.js','account-ui.css?v=24.1','onboarding.html','onboarding.js?v=24.1','account-shell.txt?v=24.1','account-store.js','account-garage.js?v=24.1','account-controls.js?v=24.1','account-settings.js?v=24.1','privacy.html','backup-crypto.js','icons.js','LICENSES/LUCIDE.txt','LICENSES/FEATHER-MIT.txt','garage-store.js','garage.js','garage.css?v=1.0.0-dev.24','feedback.js?v=1.0.0-dev.12','push.js?v=1.0.0-dev.12','manifest.webmanifest','logo.svg','logo-christmas.svg','icon.svg','icon-christmas.svg','manifest-christmas.webmanifest','icon-halloween.svg','manifest-halloween.webmanifest','icon-newyear.svg','manifest-newyear.webmanifest','icon-easter.svg','manifest-easter.webmanifest'];
const url=p=>new URL(p,self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(files.map(p=>new Request(url(p),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('mygarage-dev-shell-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url),root=new URL(self.registration.scope);if(r.method!=='GET'||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;const path=u.pathname.slice(root.pathname.length);if(path==='version.json')return;const navigation=r.mode==='navigate'&&(path===''||path==='index.html'),asset=files.some(p=>url(p)===u.href);if(!navigation&&!asset)return;event.respondWith((async()=>{const cache=await caches.open(CACHE),key=navigation?url('index.html'):r;try{const response=await fetch(r,{cache:'no-store'});if(response.ok){if(response.type==='basic')try{if(!navigation||(await response.clone().text()).includes("const BUILD='1.0.0-dev.24'"))await cache.put(key,response.clone())}catch{}return response}if(response.status<500)return response;throw Error('network')}catch(e){const saved=await cache.match(key);if(saved)return saved;throw e}})())});
self.addEventListener('push',event=>{
 let test=false;try{test=event.data?.json()?.type==='test'}catch{}
 event.waitUntil(self.registration.showNotification('myDriveBase Dev',{
 body:test?'Notifica di prova ricevuta.':'Hai un promemoria del tuo garage. Apri myDriveBase per consultarlo.',
 icon:new URL('icon.svg',self.registration.scope).href,
 tag:test?'mygarage-dev-test':undefined
 }));
});
self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil((async()=>{const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});for(const c of windows)if(c.url.startsWith(self.registration.scope)){await c.focus();return}await self.clients.openWindow(self.registration.scope)})())});
