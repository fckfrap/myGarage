/* myGarage: no third-party scripts, no personal record contents sent. */
(()=>{
'use strict';
const read=(k,d)=>get(k,d), write=(k,v)=>set(k,v), key='pushConfig';
const SERVICE='https://mygarage-notifications.frankcaiazza123.workers.dev';
const defaults={deadline:[30,15,7,1,0],maintenance:[7,0],recurring:[7,1,0],time:'09:00'};
const prefs=()=>{let p=read('pushPrefs',{}),global=garageRead('notificationPolicy33',{});const days=(v,d)=>Array.isArray(v)?[...new Set(v.filter(n=>Number.isInteger(n)&&n>=0&&n<=365))]:d;return {deadline:days(p?.deadline,defaults.deadline),maintenance:days(p?.maintenance,defaults.maintenance),time:/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(p?.time)?p.time:defaults.time,recurring:days(p?.recurring,defaults.recurring),mode:['essential','balanced','frequent'].includes(global?.mode)?global.mode:'balanced',slots:Array.isArray(global?.slots)&&global.slots.length===3&&global.slots.every(t=>/^(?:0[89]|1[0-9]|20):[0-5]\d$/.test(t))?[...global.slots].sort():['09:00','13:00','18:00']}};
const cfg=()=>{const c=read(key,null);return c?.url===SERVICE?c:null};const supported=()=>isSecureContext&&'serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window;
let registration=null, busy=false, disabling=false, queued=false, syncTimer, message='';
let testBusy=false,testTimer=null;const TEST_COOLDOWN=60_000;
function testRemaining(){return Math.max(0,Math.ceil(((Number(read('pushTestUntil',0))||0)-Date.now())/1000))}
function drawTest(){clearTimeout(testTimer);const b=document.getElementById('pushTest14');if(!b)return;const sec=testRemaining();b.disabled=!cfg()?.active||testBusy||sec>0;b.textContent=testBusy?'Invio in corso…':sec>0?'Riprova tra '+sec+' s':'Invia push di prova';if(sec>0)testTimer=setTimeout(drawTest,250)}
function startTestCooldown(){write('pushTestUntil',Date.now()+TEST_COOLDOWN);drawTest()}

function timeout35(promise,ms,label){let timer;return Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error(label)),ms)})]).finally(()=>clearTimeout(timer))}
const reg=async()=>{if(!supported())throw Error('Web Push non disponibile. Apri myGarage dalla Home su iOS 16.4 o successivo.');if(!registration)registration=await timeout35(registerWorker(),12000,'Registrazione del servizio troppo lenta. Riapri l’app e riprova.');const r=await timeout35(navigator.serviceWorker.ready,12000,'Service worker non pronto. Riapri l’app e riprova.');if(r.scope!==new URL('./',location.href).href)throw Error('Ambito notifiche non valido. Riapri la Stable.');return r};
let workerRegistration=null;function registerWorker(){if(!workerRegistration)workerRegistration=navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(e=>{workerRegistration=null;throw e});return workerRegistration}if(isSecureContext&&'serviceWorker'in navigator)registerWorker().catch(()=>{});
function apiBase(v){const u=new URL(v);if(u.origin!==SERVICE||u.protocol!=='https:'||u.username||u.password||u.search||u.hash||u.pathname!=='/')throw Error('Inserisci un indirizzo HTTPS del servizio, senza percorso.');return u.origin}
async function api(c,path,method='GET',body){const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);const r=await fetch(c.url+path,{method,headers:{Authorization:'Bearer '+c.token,...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{}),cache:'no-store',keepalive:method==='PUT'&&JSON.stringify(body).length<60000,redirect:'error',credentials:'omit',signal:controller.signal}).finally(()=>clearTimeout(timer));if(!r.ok){let detail;try{detail=await r.json()}catch{}const e=Error(r.status===429?'Attendi prima di inviare un’altra notifica di prova.':r.status===502?'Invio push non riuscito'+(Number.isInteger(detail?.providerStatus)?' (provider '+detail.providerStatus+')':': '+({'vapid-signature':'firma VAPID','payload-encryption':'cifratura messaggio','subscription-keys-missing':'premi Sincronizza e riprova','provider-connection':'connessione al provider'}[detail?.stage]||'errore di trasporto o firma')):'Servizio notifiche: errore '+r.status);e.status=r.status;throw e}return r.json()}
function b64(s){let v=s.replace(/-/g,'+').replace(/_/g,'/');return Uint8Array.from(atob(v+'='.repeat((4-v.length%4)%4)),c=>c.charCodeAt(0))}
function schedule(now=Date.now()){
 const settings=prefs(), mode=settings.mode, slots=settings.slots, max=mode==='essential'?1:mode==='frequent'?3:2;
 const base=new Date(now), start=new Date(base.getFullYear(),base.getMonth(),base.getDate()), horizon=new Date(start);horizon.setDate(horizon.getDate()+90);
 const byDay=new Map(), quiet=t=>typeof t==='string'&&/^(?:0[89]|1[0-9]|20):[0-5]\d$/.test(t);
 function add(date,time,priority){
  if(!quiet(time))return;const [hh,mm]=time.split(':').map(Number),t=new Date(date.getFullYear(),date.getMonth(),date.getDate(),hh,mm).getTime();
  if(t<start.getTime()||t>=horizon.getTime())return;
  const k=date.getFullYear()+'-'+date.getMonth()+'-'+date.getDate(), list=byDay.get(k)||[];list.push({t,priority});byDay.set(k,list);
 }
 for(const {r,p:vehiclePrefs} of garageNotificationRecords(defaults)){
  if(!due(r)||!Number.isFinite(day(r.data)))continue;
  const dates=[r.data];
  if(r.section===22&&[1,3,6,12].includes(Number(r.ricorrenza))&&Number.isInteger(Number(r.anchor))&&Number(r.anchor)>=1&&Number(r.anchor)<=31){
   for(let i=1;i<Math.min(r.left??1200,1200);i++){const d=recurringNext29(r.data,i*Number(r.ricorrenza),Number(r.anchor));if(r.end&&d>r.end||day(d)>day(localDate())+460)break;dates.push(d)}
  }
  for(const date of dates){
   const [y,m,d]=date.split('-').map(Number), target=new Date(y,m-1,d);
   const days=r.section===22?(vehiclePrefs.recurring||[7,1,0]):r.section===8?r.avvisi:r.section===4?vehiclePrefs.maintenance:vehiclePrefs.deadline;
   if(!Array.isArray(days))continue;
   for(const n of days.filter(n=>Number.isInteger(n)&&n>=0&&n<=365)){
    const when=new Date(y,m-1,d-n);add(when,r.section===8&&quiet(r.ora)?r.ora:slots[0],n===0?4:n===1?3:1);
    if(n===0&&mode!=='essential'&&r.section!==8)for(const t of (max===2?[slots[2]]:slots.slice(1)))add(when,t,4);
   }
   if(date===r.data&&target<start&&r.section!==8&&days.length){for(let i=0;i<90;i++){const when=new Date(start);when.setDate(start.getDate()+i);add(when,slots[0],3);if(mode==='frequent')add(when,slots[1],3);if(mode!=='essential')add(when,slots[2],3)}}
  }
 }
 const out=[];for(const list of byDay.values()){const unique=new Map();for(const x of list)unique.set(x.t,Math.max(x.priority,unique.get(x.t)||0));for(const [t] of [...unique].sort((a,b)=>b[1]-a[1]||a[0]-b[0]).slice(0,max))out.push(t)}
 return out.sort((a,b)=>a-b).slice(0,1000);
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
function render(){const host=document.getElementById('pushSettings14');if(!host)return;const c=cfg(),p=prefs();host.innerHTML=`
<section class="push-summary34"><div class="push-summary-icon34" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 17h14l-2-3V9a5 5 0 0 0-10 0v5zM10 20h4"/></svg></div><div><b>${c?.active?'Notifiche attivate':'Notifiche non attivate'}</b><small>${c?.active?'Promemoria anche ad app chiusa':'Collega il servizio per ricevere i promemoria'}</small></div><span class="push-state34 ${c?.active?'on':''}">${c?.active?'Attive':'Offline'}</span></section>
<p id="pushStatus14" role="status" aria-live="polite"></p>
<section class="push-block34 push-card36"><h3>Frequenza</h3><div class="push-modes34" role="group" aria-label="Frequenza notifiche">${[['essential','Essenziale','1 al giorno'],['balanced','Bilanciata','2 al giorno'],['frequent','Frequente','3 al giorno']].map(([v,n,s])=>'<button type="button" class="push-mode34" data-mode34="'+v+'" aria-pressed="'+(p.mode===v)+'"><b>'+n+'</b><small>'+s+' max</small></button>').join('')}</div><select id="pushMode33" hidden aria-label="Frequenza"><option value="essential" ${p.mode==='essential'?'selected':''}>Essenziale</option><option value="balanced" ${p.mode==='balanced'?'selected':''}>Bilanciata</option><option value="frequent" ${p.mode==='frequent'?'selected':''}>Frequente</option></select><p class="muted">Solo quando ci sono scadenze rilevanti.</p></section>
<section class="push-block34 push-card36"><h3>Orari dei promemoria</h3><div class="push-slots34">${p.slots.map((t,i)=>'<label><span>'+['Mattina','Pranzo','Sera'][i]+'</span><input id="pushSlot33'+i+'" type="time" min="08:00" max="20:59" value="'+t+'"></label>').join('')}</div><div class="push-quiet34"><span>Fascia silenziosa</span><b>21:00 – 08:00</b></div></section>
<details class="settings-fold1725 push-fold34"><summary>Preavvisi per tipologia</summary><p class="muted">Giorni prima della scadenza, separati da virgola. 0 = giorno stesso. Vuoto = nessun preavviso.</p><label>Scadenze<input id="pushDue14" inputmode="numeric" value="${p.deadline.join(', ')}"></label><label>Manutenzione<input id="pushMaint14" inputmode="numeric" value="${p.maintenance.join(', ')}"></label><label>Pagamenti ricorrenti<input id="pushRecurring33" inputmode="numeric" value="${p.recurring.join(', ')}"></label></details>
<button type="button" class="primary push-save34" id="pushSave14">Salva preferenze</button>
<section class="push-block34 push-card36"><h3>Servizio notifiche</h3><div class="push-tools34"><button type="button" class="secondary" id="pushSync14" ${c?.active?'':'disabled'}>Sincronizza</button><button type="button" class="secondary" id="pushTest14" ${c?.active?'':'disabled'}>Invia push di prova</button></div><details class="settings-fold1725 push-fold34" ${c?.active?'':'open'}><summary>Collegamento e informazioni</summary><label>Indirizzo servizio<input id="pushUrl14" type="url" autocomplete="off" readonly></label><label>Codice privato<small class="muted mg-field-help">Codice myGarage, non token API Cloudflare.</small><input id="pushToken14" type="password" autocomplete="off" placeholder="${c?.active?'Codice salvato':'Inserisci il codice privato'}" ${c?.active?'disabled':''}></label><button type="button" class="primary" id="pushEnable14" ${c?.active?'disabled':''}>Attiva push</button><p class="muted">Su iPhone apri myGarage dalla Home. Gli orari seguono il fuso del dispositivo. Programmazione di 90 giorni, rinnovata all'apertura. Il servizio controlla ogni 15 minuti; la consegna può variare. Un solo dispositivo collegato. Nessun importo, targa, foto o descrizione viene inviato.</p><button type="button" class="secondary danger" id="pushDisable14" ${c?.active?'':'disabled'}>Disattiva push</button><p class="muted">Disattiva prima di cambiare dispositivo o cancellare i dati.</p></details></section>
`;document.getElementById('pushUrl14').value=SERVICE;host.querySelectorAll('[data-mode34]').forEach(b=>b.onclick=()=>{document.getElementById('pushMode33').value=b.dataset.mode34;host.querySelectorAll('[data-mode34]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});let s=read('pushSync',null);statusText(message||(c?.active?(s?'Ultima sincronizzazione: '+new Date(s.at).toLocaleString('it-IT')+' · '+s.count+' promemoria':'Sincronizzazione necessaria'):'Servizio non collegato; nessun invio programmato.'));
const save=()=>{const parse=id=>{let v=document.getElementById(id).value.trim();if(!v)return [];let a=v.split(',').map(x=>x.trim());if(a.some(x=>!/^\d{1,3}$/.test(x)||+x>365))throw Error('Usa giorni interi da 0 a 365.');return [...new Set(a.map(Number))]};let slots=[0,1,2].map(i=>document.getElementById('pushSlot33'+i).value).sort();if(new Set(slots).size!==3||slots.some(t=>!t||t<'08:00'||t>='21:00'))throw Error('Scegli tre orari distinti fra 08:00 e 20:59.');let mode=document.getElementById('pushMode33').value;if(!write('pushPrefs',{deadline:parse('pushDue14'),maintenance:parse('pushMaint14'),recurring:parse('pushRecurring33'),time:slots[0]}))throw Error('Salvataggio non riuscito.');garageWrite('notificationPolicy33',{mode,slots});window.mygarageScheduleChanged()};
 document.getElementById('pushSave14').onclick=()=>{try{save();notify('Preferenze notifiche salvate')}catch(e){statusText(e.message)}};
 document.getElementById('pushEnable14').onclick=async()=>{const button=document.getElementById('pushEnable14');button.disabled=true;try{if(!supported())throw Error('Web Push non disponibile su questo browser.');let url=apiBase(document.getElementById('pushUrl14').value.trim()),token=document.getElementById('pushToken14').value.trim();if(token.length<32)throw Error('Codice di collegamento non valido.');save();let permission=await Notification.requestPermission();if(permission!=='granted')throw Error('Notifiche non autorizzate.');let c={url,token,active:true}, conf=await api(c,'/config'),r=await reg(),pub=b64(conf.publicKey),sub=await r.pushManager.getSubscription();if(sub){let current=new Uint8Array(sub.options.applicationServerKey||[]);if(current.length!==pub.length||current.some((x,i)=>x!==pub[i])){await sub.unsubscribe();sub=null}}if(!sub)sub=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:pub});const times=outgoing40();const result=await api(c,'/schedule','PUT',{subscription:sub.toJSON(),times});if(result.ok!==true||result.count!==times.length)throw Error('Conferma del server non valida.');if(!write(key,c)){await api(c,'/schedule','DELETE');await sub.unsubscribe();throw Error('Salvataggio non riuscito.')}write('pushSync',{at:Date.now(),count:times.length,times});message='Notifiche attivate e sincronizzate.';render()}catch(e){statusText(e.message)}finally{button.disabled=!!cfg()?.active}};
 document.getElementById('pushSync14').onclick=()=>synchronize(true);syncButton35();
 document.getElementById('pushTest14').onclick=async()=>{if(testBusy||testRemaining()||!cfg()?.active)return;testBusy=true;startTestCooldown();statusText('Invio della notifica di prova…');try{await api(cfg(),'/test','POST',{});statusText('Push di prova accettata dal servizio. Verifica il telefono.')}catch(e){if(e.status===429)startTestCooldown();statusText(e.message)}finally{testBusy=false;drawTest()}};drawTest();
 document.getElementById('pushDisable14').onclick=async()=>{try{if(busy||disabling)throw Error('Operazione in corso: riprova.');disabling=true;clearTimeout(syncTimer);await api(cfg(),'/schedule','DELETE');if(!write(key,null))throw Error('Impossibile salvare la disattivazione.');write('pushSync',null);try{let r=await reg();await (await r.pushManager.getSubscription())?.unsubscribe()}catch{};message='Notifiche disattivate e invii annullati.';render()}catch(e){statusText('Disattivazione non confermata: '+e.message)}finally{disabling=false}};
}
window.renderPush14=render;window.mygaragePushScheduleForTest=schedule;if(cfg()?.active)synchronize();
})();
