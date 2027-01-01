// One opt-in per browser scope. The account ID never leaves this device.
(()=>{
 if(window.push431)return;
 const key='mygarage-dev:remote431',scope=new URL('./',location.href).href;
 const service='https://mygarage-notifications.frankcaiazza123.workers.dev/dev';
 const read=()=>{try{return JSON.parse(localStorage.getItem(key)||'null')}catch{return null}};
 const save=v=>localStorage.setItem(key,JSON.stringify(v));
 const owner=()=>window.MG_VERIFIED_ACCOUNT;
 const supported=()=>location.origin==='https://fckfrap.github.io'&&isSecureContext&&navigator.locks&&navigator.serviceWorker&&window.PushManager&&window.Notification;
 const lock=fn=>navigator.locks.request('mygarage-dev-push',fn);
 const random=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('');
 let lastSchedule='',message='',busy=false,timer,plan,closed=false;
 const active=()=>{const c=read();return !!(c&&c.owner===owner()&&c.active)};
 async function api(c,path,method='GET',body){
  const abort=new AbortController(),timeout=setTimeout(()=>abort.abort(),12000);
  try{
   const r=await fetch(service+path,{method,signal:abort.signal,cache:'no-store',credentials:'omit',redirect:'error',
    headers:{Authorization:'Bearer '+c.token,...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined});
   if(!r.ok)throw Error(r.status===429?(path==='/test'?'Attendi un minuto prima di riprovare.':'Limite di installazioni Dev raggiunto.'):
    r.status===409?'Iscrizione da rinnovare. Disattiva e riattiva le push.':'Servizio push non disponibile ('+r.status+').');
   return await r.json();
  }finally{clearTimeout(timeout)}
 }
 async function registration(){
  const reg=await navigator.serviceWorker.register('./sw.js',{scope,updateViaCache:'none'});
  if(reg.scope!==scope)throw Error('Ambito notifiche non valido.');
  if(!reg.active)await new Promise((resolve,reject)=>{
   const w=reg.installing||reg.waiting;
   const timeout=setTimeout(()=>reject(Error('Installazione in corso. Riprova.')),12000);
   const check=()=>{if(w?.state==='activated'){clearTimeout(timeout);resolve()}};
   w?.addEventListener('statechange',check);check();
  });
  return reg;
 }
 async function detailKey432(endpoint){
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(endpoint));
 return 'details-'+Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
}
 async function details(c,slots){
  if(!window.caches)return;
  const name='mdb-dev-display-432';
  if(!slots.some(s=>s.detail)){await caches.delete(name);return}
  const cache=await caches.open(name);
  const items=slots.filter(s=>s.detail).map(s=>[+s.at,s.label]);
  await cache.put(new URL(await detailKey432(c.endpoint),scope).href,new Response(JSON.stringify(items)));
 }
 async function remove(c){
  if(!c)return;
  save({...c,active:false});
  await details(c,[]).catch(()=>{});
  let deleted=false,detached=false;
  try{
   const reg=await navigator.serviceWorker.getRegistration(scope);
   if(reg?.scope===scope){
    const sub=await reg.pushManager.getSubscription();
    detached=!sub||sub.endpoint!==c.endpoint||await sub.unsubscribe();
    for(const n of await reg.getNotifications?.()||[])n.close();
   }
  }catch{}
  try{deleted=(await api(c,'/schedule','DELETE')).ok===true}catch{}
  if(!deleted&&!detached)throw Error('Revoca non riuscita. Riconnettiti e riprova.');
  if(deleted)localStorage.removeItem(key);
  else message='Push disabilitate sul dispositivo. Rimozione sul server da riprovare.';
 }
 async function reconcile(id){
  if(!navigator.locks||!read())return;
  await lock(async()=>{const v=read();if(v&&(v.owner!==id||!v.active))await remove(v)});
 }
 async function write(c,sub,force=false){
  const slots=plan().filter(s=>+s.at<=Date.now()+5*366*86400000);
  const times=slots.map(s=>+s.at);
  if(closed||owner()!==c.owner||sub.endpoint!==c.endpoint)throw Error('Iscrizione cambiata. Riapri l’app.');
  try{await details(c,slots)}catch{await details(c,[]).catch(()=>{})}
  if(!force&&c.active&&lastSchedule===JSON.stringify([c.token,c.at,times])&&Date.now()-c.at<86400000){message='Orari già sincronizzati.';return}
  if(times.length>1000)throw Error('Oltre 1000 orari. Riduci i preavvisi.');
  if(closed||owner()!==c.owner||sub.endpoint!==c.endpoint)throw Error('Iscrizione cambiata. Riapri l’app.');
  const result=await api(c,'/schedule','PUT',{subscription:sub.toJSON(),times});
  if(!result.ok||result.count!==times.length)throw Error('Sincronizzazione non confermata.');
  const at=Date.now();save({...c,active:true,at,count:times.length});lastSchedule=JSON.stringify([c.token,at,times]);
  message='Sincronizzazione completata. Orari programmati: '+times.length+'.';
 }
 async function enable(){
  if(!confirm('Attivare le push per questo account su questo dispositivo? Cloudflare riceverà la sottoscrizione e gli orari, senza targa, importi o descrizioni. Uscendo dall’account le push verranno disattivate.'))return;
  if(await Notification.requestPermission()!=='granted')throw Error('Consenti le notifiche nelle impostazioni del dispositivo.');
  await lock(async()=>{
   if(closed||!owner()||active())return;
   if(read()?.active&&read().owner!==owner())throw Error('Account cambiato. Riapri l’app prima di attivare le push.');
   await remove(read());
   if(read())throw Error('Completa prima la revoca della vecchia iscrizione.');
   const c={owner:owner(),token:random(),active:false};
   const config=await api(c,'/config'),reg=await registration();
   const old=await reg.pushManager.getSubscription();
   if(old&&!(await old.unsubscribe()))throw Error('Impossibile rinnovare la sottoscrizione.');
   const raw=config.publicKey.replace(/-/g,'+').replace(/_/g,'/');
   const sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:Uint8Array.from(atob(raw.padEnd(Math.ceil(raw.length/4)*4,'=')),x=>x.charCodeAt(0))});
   c.endpoint=sub.endpoint;
   try{save(c);await write(c,sub)}catch(e){try{await remove(c)}catch{}throw e}
  });
 }
 async function sync(test=false,manual=false){
  if(!active()||closed)return;
  await lock(async()=>{
   const c=read();if(!active()||closed)return;
   const reg=await registration(),sub=await reg.pushManager.getSubscription();
   if(!sub||sub.endpoint!==c.endpoint||Notification.permission!=='granted'){
    await remove(c);throw Error('Iscrizione scaduta. Riattiva le push.');
   }
   if(test){
    const r=await api(c,'/test','POST',{});
    message=r.ok?'Prova accettata. Controlla se arriva sul telefono.':'Invio di prova non confermato.';
   }else await write(c,sub,manual);
  });
 }
 async function disable(){
  clearTimeout(timer);
  if(navigator.locks)await lock(async()=>{const c=read();if(c?.owner===owner())await remove(c)});
  if(!read())message='Push disattivate.';
 }
 function display(){
  const status=document.getElementById('remoteStatus431');if(status)status.textContent=message;
 }
 async function run(fn){
  if(busy)return;
  busy=true;message='Operazione in corso…';display();
  const before=active();
  try{await fn()}catch(e){message=e.name==='Error'?e.message:'Operazione non riuscita. Verifica rete e autorizzazioni.'}
  finally{busy=false;display();if(before!==active()){window.renderPush14?.();window.refreshAlerts24?.()}}
 }
 function render(host,note){
  if(!supported()){note('Push web non disponibili qui. Su iPhone apri la versione Dev dalla schermata Home.');return}
  note('Push ad app chiusa · Free e Plus. Controllo ogni 15 minuti, possibili ritardi. Riapri entro 90 giorni per rinnovare.');
  function button(label,fn){
   const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent=label;
   b.onclick=()=>run(fn);host.append(b);
  }
  if(active()){
   button('Invia push di prova',()=>sync(true));button('Sincronizza orari',()=>sync(false,true));button('Disattiva push',disable);
  }else button('Attiva push ad app chiusa',enable);
  const el=document.createElement('p');el.id='remoteStatus431';el.className='muted';el.setAttribute('role','status');
  el.textContent=message||(active()?'Push attive su questo dispositivo.':'Push non attive.');host.append(el);
 }
 function refresh(){
  clearTimeout(timer);
  if(!closed&&active()&&supported()&&!window.nativeAlerts24)timer=setTimeout(()=>busy?refresh():run(()=>sync()),1200);
 }
 window.push431={reconcile,active,render,refresh,disable,init(fn){plan=fn;refresh();window.addEventListener('online',refresh)},
  async stop(){closed=true;await disable()},resume(){closed=false;refresh()}};
})();