/* myGarage: no third-party scripts, no personal record contents sent. */
(()=>{
'use strict';
const read=(k,d)=>get(k,d), write=(k,v)=>set(k,v), key='pushConfig';
const SERVICE='https://mygarage-notifications.frankcaiazza123.workers.dev';
const defaults={deadline:[30,15,7,1,0],maintenance:[7,0],recurring:[7,1,0],time:'09:00'};
const prefs=()=>{let p=read('pushPrefs',{}),global=garageRead('notificationPolicy33',{});const days=(v,d)=>Array.isArray(v)?[...new Set(v.filter(n=>Number.isInteger(n)&&n>=0&&n<=365))]:d;return {deadline:days(p?.deadline,defaults.deadline),maintenance:days(p?.maintenance,defaults.maintenance),time:/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(p?.time)?p.time:defaults.time,recurring:days(p?.recurring,defaults.recurring),slots:Array.isArray(global?.slots)&&global.slots.length===3&&global.slots.every(t=>/^(?:0[89]|1[0-9]|20):[0-5]\d$/.test(t))?[...global.slots].sort():['09:00','13:00','18:00']}};
const cfg=()=>{const c=read(key,null);return c?.url===SERVICE?c:null};const supported=()=>isSecureContext&&'serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window;
let registration=null, busy=false, disabling=false, queued=false, syncTimer, message='';
let testBusy=false,testTimer=null;const TEST_COOLDOWN=60_000;
function testRemaining(){return Math.max(0,Math.ceil(((Number(read('pushTestUntil',0))||0)-Date.now())/1000))}
function drawTest(){clearTimeout(testTimer);const b=document.getElementById('pushTest14'),d=document.getElementById('pushDelayed401');if(!b)return;const sec=testRemaining();b.disabled=!cfg()?.active||testBusy||sec>0;b.textContent=testBusy?'Operazione in corso…':sec>0?'Riprova tra '+sec+' s':'Invia push di prova';if(d){d.disabled=b.disabled;d.textContent='Test push tra 60 secondi'}if(sec>0)testTimer=setTimeout(drawTest,250)}
function startTestCooldown(){write('pushTestUntil',Date.now()+TEST_COOLDOWN);drawTest()}

function timeout35(promise,ms,label){let timer;return Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error(label)),ms)})]).finally(()=>clearTimeout(timer))}
const reg=async()=>{if(!supported())throw Error('Web Push non disponibile. Apri myGarage dalla Home su iOS 16.4 o successivo.');if(!registration)registration=await timeout35(registerWorker(),12000,'Registrazione del servizio troppo lenta. Riapri l’app e riprova.');const r=await timeout35(navigator.serviceWorker.ready,12000,'Service worker non pronto. Riapri l’app e riprova.');if(r.scope!==new URL('./',location.href).href)throw Error('Ambito notifiche non valido. Riapri la Stable.');return r};
let workerRegistration=null;function registerWorker(){if(!workerRegistration)workerRegistration=navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(e=>{workerRegistration=null;throw e});return workerRegistration}if(isSecureContext&&'serviceWorker'in navigator)registerWorker().catch(()=>{});
function apiBase(v){const u=new URL(v);if(u.origin!==SERVICE||u.protocol!=='https:'||u.username||u.password||u.search||u.hash||u.pathname!=='/')throw Error('Inserisci un indirizzo HTTPS del servizio, senza percorso.');return u.origin}
async function api(c,path,method='GET',body){const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);const r=await fetch(c.url+path,{method,headers:{Authorization:'Bearer '+c.token,...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{}),cache:'no-store',keepalive:method==='PUT'&&JSON.stringify(body).length<60000,redirect:'error',credentials:'omit',signal:controller.signal}).finally(()=>clearTimeout(timer));if(!r.ok){let detail;try{detail=await r.json()}catch{}const e=Error(r.status===429?'Attendi prima di inviare un’altra notifica di prova.':r.status===502?'Invio push non riuscito'+(Number.isInteger(detail?.providerStatus)?' (provider '+detail.providerStatus+')':': '+({'vapid-signature':'firma VAPID','payload-encryption':'cifratura messaggio','subscription-keys-missing':'premi Sincronizza e riprova','provider-connection':'connessione al provider'}[detail?.stage]||'errore di trasporto o firma')):'Servizio notifiche: errore '+r.status);e.status=r.status;throw e}return r.json()}
function b64(s){let v=s.replace(/-/g,'+').replace(/_/g,'/');return Uint8Array.from(atob(v+'='.repeat((4-v.length%4)%4)),c=>c.charCodeAt(0))}
function dailyPolicy442(events,slots,now){
 const base=new Date(now),start=new Date(base.getFullYear(),base.getMonth(),base.getDate()),out=[];
 const serial=d=>Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;
 for(let i=0;i<90;i++){
  const date=new Date(start);date.setDate(start.getDate()+i);const today=serial(date);
  let normal=false,urgent=false;
  for(const event of events){
   const delta=event.day-today;
   if(event.appointment){if(event.days.includes(delta))normal=true;continue}
   if(delta<0&&!event.first)continue;
   normal=true;if(delta>=0&&delta<=7)urgent=true;
  }
  if(normal)for(const slot of (urgent?slots:slots.slice(0,1))){
   const [hh,mm]=slot.split(':').map(Number);out.push(new Date(date.getFullYear(),date.getMonth(),date.getDate(),hh,mm).getTime());
  }
 }
 return out;
}
function schedule(now=Date.now()){
 const {slots}=prefs(),events=[];
 for(const {r} of garageNotificationRecords(defaults)){
  if(!due(r)||!Number.isFinite(day(r.data)))continue;
  events.push({day:day(r.data),first:true,appointment:r.section===8,days:Array.isArray(r.avvisi)?r.avvisi:[]});
  if(r.section===22&&[1,3,6,12].includes(Number(r.ricorrenza))&&Number.isInteger(Number(r.anchor))&&Number(r.anchor)>=1&&Number(r.anchor)<=31){
   for(let i=1;i<Math.min(r.left??1200,1200);i++){const d=recurringNext29(r.data,i*Number(r.ricorrenza),Number(r.anchor));if(r.end&&d>r.end||day(d)>day(localDate())+460)break;events.push({day:day(d),first:false,appointment:false,days:[]})}
  }
 }
 return dailyPolicy442(events,slots,now);
}
function outgoing40(now=Date.now()){const old=read('pushSync',null),previous=new Set(Array.isArray(old?.times)?old.times:[]);return schedule(now).filter(t=>t>=now||previous.has(t)&&t>=now-86400000)}
function statusText(s){message=s;let el=document.getElementById('pushStatus14');if(el)el.textContent=s}
function syncButton35(){const button=document.getElementById('pushSync14');if(button){button.disabled=busy||!cfg()?.active;button.setAttribute('aria-busy',String(busy));button.textContent=busy?'Sincronizzazione…':'Sincronizza'}}
async function synchronize(manual=false){
 if(disabling||!cfg()?.active){if(manual===true)statusText('Attiva prima le notifiche nel pannello Collegamento.');return}
 if(busy){queued=true;return}
 busy=true;syncButton35();statusText('Sincronizzazione in corso…');
 try{const c=cfg();if(Notification.permission!=='granted')throw Error('Autorizza le notifiche nelle impostazioni di iPhone.');
 const r=await reg();let sub=await timeout35(r.pushManager.getSubscription(),10000,'Lettura iscrizione push troppo lenta.');
 if(!sub){if(manual!==true)throw Error('Iscrizione mancante: premi Sincronizza per ripristinarla.');const conf=await api(c,'/config');sub=await timeout35(r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(conf.publicKey)}),15000,'Impossibile rinnovare l’iscrizione. Riapri myGarage dalla Home.')}
 const times=outgoing40();const result=await api(c,'/schedule','PUT',{subscription:sub.toJSON(),times});if(result.ok!==true||result.count!==times.length)throw Error('Conferma del server non valida.');
 if(!write('pushSync',{at:Date.now(),count:times.length,times}))throw Error('Programmazione inviata, ma salvataggio locale non riuscito.');
 statusText('Sincronizzato · '+times.length+' promemoria · '+new Date().toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'}));if(manual===true)notify('Notifiche sincronizzate');
 }catch(e){statusText('Non sincronizzato: '+(e.message||'Errore sconosciuto'));clearTimeout(syncTimer);syncTimer=setTimeout(()=>{if(!document.hidden)synchronize()},30000)}
 finally{busy=false;syncButton35();if(queued){queued=false;synchronize()}}
}

window.mygarageScheduleChanged=()=>{if(disabling||!cfg()?.active)return;statusText('Sincronizzazione in attesa: lascia aperto myGarage fino alla conferma…');clearTimeout(syncTimer);synchronize()};
window.addEventListener('online',synchronize);window.addEventListener('pageshow',()=>{if(cfg()?.active&&Date.now()-(read('pushSync',null)?.at||0)>60000)synchronize()});document.addEventListener('visibilitychange',()=>{if(!document.hidden)synchronize()});
function diagText402(s){const el=document.getElementById('pushDiagResult402');if(el)el.textContent=s}
async function diagnose402(){
 const lines=[];const add=s=>{lines.push(s);diagText402(lines.join('\n'))};const btn=document.getElementById('pushDiag402');if(btn)btn.disabled=true;
 try{add('Versione: '+BUILD);add('App installata: '+(matchMedia('(display-mode: standalone)').matches||navigator.standalone?'sì':'no'));add('Web Push: '+(supported()?'supportato':'non disponibile'));if(!supported())return;
 add('Permesso iOS: '+Notification.permission);if(!cfg()?.active){add('Collegamento non attivo');return}const r=await reg();add('Service worker: '+(r.active?'attivo':'non attivo'));const sub=await timeout35(r.pushManager.getSubscription(),10000,'Lettura iscrizione troppo lenta');add('Iscrizione locale: '+(sub?'presente':'assente'));const conf=await api(cfg(),'/config');add('Server: raggiungibile, codice valido');if(!sub)return;const pub=b64(conf.publicKey),current=new Uint8Array(sub.options.applicationServerKey||[]);add('Chiave VAPID: '+(current.length===pub.length&&current.every((x,i)=>x===pub[i])?'coerente':'diversa'));
 const d=await api(cfg(),'/diagnostics','POST',{subscription:sub.toJSON()});add('Iscrizione server: '+(!d.registered?'assente':d.match?'coincidente':'diversa'));add('Promemoria server: '+d.count);add('Test differito: '+(d.pendingAt?'in programma':'nessuno in attesa'));add('Ultimo test: '+(d.last?new Date(d.last.at).toLocaleString('it-IT')+' · '+(d.last.status?'HTTP '+d.last.status:d.last.stage)+' · '+d.last.type:'nessun esito disponibile'));if(d.last?.status>=200&&d.last.status<300)add('Provider ha accettato il messaggio; visualizzazione su iPhone non confermata.');
 }catch(e){add('Errore: '+e.message)}finally{if(btn)btn.disabled=false}
}
async function repair402(){
 if(busy||disabling||testBusy||!cfg()?.active){diagText402('Operazione non disponibile: attendi la fine della sincronizzazione.');return}
 if(!confirm('Ricreare solo l’iscrizione notifiche? I dati del garage, le spese e le preferenze non saranno modificati.'))return;
 disabling=true;clearTimeout(syncTimer);const btn=document.getElementById('pushRepair402');if(btn)btn.disabled=true;diagText402('Ripristino in corso…');
 try{if(!supported())throw Error('Apri myGarage dalla Home');const permission=await Notification.requestPermission();if(permission!=='granted')throw Error('Autorizza le notifiche su iPhone');const c=cfg(),r=await reg(),conf=await api(c,'/config'),old=await timeout35(r.pushManager.getSubscription(),10000,'Lettura iscrizione troppo lenta');if(old)await timeout35(old.unsubscribe(),10000,'Rimozione iscrizione troppo lenta');const sub=await timeout35(r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(conf.publicKey)}),15000,'Nuova iscrizione non riuscita');const times=outgoing40();const result=await api(c,'/schedule','PUT',{subscription:sub.toJSON(),times});if(result.ok!==true||result.count!==times.length)throw Error('Conferma server non valida');write('pushSync',{at:Date.now(),count:times.length,times});statusText('Iscrizione ripristinata e sincronizzata.');diagText402('Ripristino completato. Esegui la diagnostica e poi una push di prova.');
 }catch(e){diagText402('Ripristino non completato: '+e.message+'. I dati del garage sono intatti. Riprova il ripristino.')}finally{disabling=false;if(btn)btn.disabled=false}
}
function render(){const host=document.getElementById('pushSettings14');if(!host)return;const c=cfg(),p=prefs();host.innerHTML=`
<section class="push-summary34"><div class="push-summary-icon34" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 17h14l-2-3V9a5 5 0 0 0-10 0v5zM10 20h4"/></svg></div><div><b>${c?.active?'Notifiche attivate':'Notifiche non attivate'}</b><small>${c?.active?'Promemoria anche ad app chiusa':'Collega il servizio per ricevere i promemoria'}</small></div><span class="push-state34 ${c?.active?'on':''}">${c?.active?'Attive':'Offline'}</span></section>
<p id="pushStatus14" role="status" aria-live="polite"></p>
<section class="push-block34 push-card36"><h3>Frequenza automatica</h3><div class="push-quiet34"><span>Da 7 giorni alla scadenza inclusa</span><b>3 al giorno</b></div><div class="push-quiet34"><span>Altri giorni con scadenze attive</span><b>1 al giorno</b></div><p class="muted">Un unico promemoria complessivo per fascia oraria, anche con più veicoli. Nessun invio senza scadenze attive. Gli appuntamenti mantengono i giorni di preavviso scelti nel calendario.</p></section>
<section class="push-block34 push-card36"><h3>Orari dei promemoria</h3><div class="push-slots34">${p.slots.map((t,i)=>'<label><span>'+['Mattina','Pranzo','Sera'][i]+'</span><input id="pushSlot33'+i+'" type="time" min="08:00" max="20:59" value="'+t+'"></label>').join('')}</div><div class="push-quiet34"><span>Fascia silenziosa</span><b>21:00 – 08:00</b></div></section>

<button type="button" class="primary push-save34" id="pushSave14">Salva preferenze</button>
<section class="push-block34 push-card36"><h3>Servizio notifiche</h3><div class="push-tools34"><button type="button" class="secondary" id="pushSync14" ${c?.active?'':'disabled'}>Sincronizza</button><button type="button" class="secondary" id="pushTest14" ${c?.active?'':'disabled'}>Invia push di prova</button></div><button type="button" class="secondary" id="pushDelayed401" ${c?.active?'':'disabled'}>Test push tra 60 secondi</button><p class="muted">Il server invia dopo almeno 60 secondi, al controllo successivo (ogni minuto). Puoi chiudere myGarage dopo la conferma.</p><details class="settings-fold1725 push-fold34" ${c?.active?'':'open'}><summary>Collegamento e informazioni</summary><label>Indirizzo servizio<input id="pushUrl14" type="url" autocomplete="off" readonly></label><label>Codice privato<small class="muted mg-field-help">Codice myGarage, non token API Cloudflare.</small><input id="pushToken14" type="password" autocomplete="off" placeholder="${c?.active?'Codice salvato':'Inserisci il codice privato'}" ${c?.active?'disabled':''}></label><button type="button" class="primary" id="pushEnable14" ${c?.active?'disabled':''}>Attiva push</button><p class="muted">Su iPhone apri myGarage dalla Home. Gli orari seguono il fuso del dispositivo. Programmazione di 90 giorni, rinnovata all'apertura. Il servizio controlla ogni 15 minuti; la consegna può variare. Un solo dispositivo collegato. Nessun importo, targa, foto o descrizione viene inviato.</p><button type="button" class="secondary danger" id="pushDisable14" ${c?.active?'':'disabled'}>Disattiva push</button><p class="muted">Disattiva prima di cambiare dispositivo o cancellare i dati.</p></details></section><section class="push-block34 push-card36"><h3>Diagnostica e ripristino</h3><button type="button" class="secondary" id="pushDiag402">Esegui diagnostica</button><button type="button" class="secondary" id="pushLocal402">Test notifica locale</button><button type="button" class="secondary" id="pushRepair402" ${c?.active?'':'disabled'}>Ripristina collegamento push</button><pre id="pushDiagResult402" role="status" aria-live="polite" style="white-space:pre-wrap;overflow-wrap:anywhere;font:inherit"></pre><p class="muted">Il ripristino ricrea solo l’iscrizione push. La diagnostica non mostra codici privati o indirizzi delle sottoscrizioni.</p></section>
`;document.getElementById('pushUrl14').value=SERVICE;let s=read('pushSync',null);statusText(message||(c?.active?(s?'Ultima sincronizzazione: '+new Date(s.at).toLocaleString('it-IT')+' · '+s.count+' promemoria':'Sincronizzazione necessaria'):'Servizio non collegato; nessun invio programmato.'));
document.getElementById('pushDiag402').onclick=diagnose402;document.getElementById('pushRepair402').onclick=repair402;document.getElementById('pushLocal402').onclick=async()=>{try{if(Notification.permission!=='granted')throw Error('Notifiche non autorizzate');const r=await reg();await r.showNotification('myGarage · Test locale',{body:'Test di visualizzazione sul dispositivo.',icon:'icon.svg',tag:'mygarage-local-test'});diagText402('Notifica locale richiesta a iOS. Controlla se compare.')}catch(e){diagText402('Test locale: '+e.message)}};
const save=()=>{let slots=[0,1,2].map(i=>document.getElementById('pushSlot33'+i).value).sort();if(new Set(slots).size!==3||slots.some(t=>!t||t<'08:00'||t>='21:00'))throw Error('Scegli tre orari distinti fra 08:00 e 20:59.');garageWrite('notificationPolicy33',{slots});window.mygarageScheduleChanged()};
 document.getElementById('pushSave14').onclick=()=>{try{save();notify('Preferenze notifiche salvate')}catch(e){statusText(e.message)}};
 document.getElementById('pushEnable14').onclick=async()=>{const button=document.getElementById('pushEnable14');button.disabled=true;try{if(!supported())throw Error('Web Push non disponibile su questo browser.');let url=apiBase(document.getElementById('pushUrl14').value.trim()),token=document.getElementById('pushToken14').value.trim();if(token.length<32)throw Error('Codice di collegamento non valido.');save();let permission=await Notification.requestPermission();if(permission!=='granted')throw Error('Notifiche non autorizzate.');let c={url,token,active:true}, conf=await api(c,'/config'),r=await reg(),pub=b64(conf.publicKey),sub=await r.pushManager.getSubscription();if(sub){let current=new Uint8Array(sub.options.applicationServerKey||[]);if(current.length!==pub.length||current.some((x,i)=>x!==pub[i])){await sub.unsubscribe();sub=null}}if(!sub)sub=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:pub});const times=outgoing40();const result=await api(c,'/schedule','PUT',{subscription:sub.toJSON(),times});if(result.ok!==true||result.count!==times.length)throw Error('Conferma del server non valida.');if(!write(key,c)){await api(c,'/schedule','DELETE');await sub.unsubscribe();throw Error('Salvataggio non riuscito.')}write('pushSync',{at:Date.now(),count:times.length,times});message='Notifiche attivate e sincronizzate.';render()}catch(e){statusText(e.message)}finally{button.disabled=!!cfg()?.active}};
 document.getElementById('pushSync14').onclick=()=>synchronize(true);syncButton35();
 document.getElementById('pushTest14').onclick=async()=>{if(testBusy||testRemaining()||!cfg()?.active)return;testBusy=true;startTestCooldown();statusText('Invio della notifica di prova…');try{await api(cfg(),'/test','POST',{});statusText('Push di prova accettata dal servizio. Verifica il telefono.')}catch(e){if(e.status===429)startTestCooldown();statusText(e.message)}finally{testBusy=false;drawTest()}};document.getElementById('pushDelayed401').onclick=async()=>{if(testBusy||testRemaining()||!cfg()?.active)return;testBusy=true;drawTest();statusText('Programmazione test differito…');try{const result=await api(cfg(),'/test-delayed','POST',{});if(result.ok!==true||!Number.isFinite(result.at))throw Error('Conferma del server non valida.');write('pushTestUntil',result.at+60000);statusText('Test programmato dal server. Puoi chiudere myGarage e bloccare iPhone. Invio previsto tra circa 1–2 minuti.')}catch(e){if(e.status===429)startTestCooldown();statusText(e.status===404?'Server non ancora aggiornato: riprova dopo la distribuzione.':e.message)}finally{testBusy=false;drawTest()}};drawTest();
 document.getElementById('pushDisable14').onclick=async()=>{try{if(busy||disabling)throw Error('Operazione in corso: riprova.');disabling=true;clearTimeout(syncTimer);await api(cfg(),'/schedule','DELETE');if(!write(key,null))throw Error('Impossibile salvare la disattivazione.');write('pushSync',null);try{let r=await reg();await (await r.pushManager.getSubscription())?.unsubscribe()}catch{};message='Notifiche disattivate e invii annullati.';render()}catch(e){statusText('Disattivazione non confermata: '+e.message)}finally{disabling=false}};
}
window.renderPush14=render;window.mygaragePushScheduleForTest=schedule;if(cfg()?.active)synchronize();
})();
