// All plans share this device-only scheduler. Group coincident alerts across vehicles.
function reminderPlan24(vehicles,now=new Date(),prefs={}){
 const slots=new Map();
 const muted=new Set(Array.isArray(prefs.muted)?prefs.muted:[]);
 const minutes=[0,5,10,15,20,30,60].includes(prefs.parking)?prefs.parking:10;
 function add(at,section,name){
  if(!(at>now))return;
  const key=+at;
  if(!slots.has(key))slots.set(key,{at,section,names:new Set()});
  const slot=slots.get(key);
  if(slot.section!==section)slot.section=13;
  slot.names.add(name);
 }
 for(const v of vehicles){
  for(const r of Array.isArray(v.rows)?v.rows:[]){
   if(!r||typeof r.data!=='string'||!due(r)||!/^\d{4}-\d{2}-\d{2}$/.test(r.data))continue;
   const [y,m,d]=r.data.split('-').map(Number);
   const date=new Date(y,m-1,d);
   if(date.getMonth()!==m-1||date.getDate()!==d)continue;
   const custom=r.section===8,maint=r.section===4;
   const name=({1:[ 'Assicurazione','Bollo','Revisione' ].find(x=>new RegExp('\\b'+x+'\\b','i').test([r.categoria,r.descrizione,r.tipo].join(' ')))||'Scadenze',4:'Manutenzione',8:'Promemoria',22:r.categoria==='Finanziamento'?'Rate':'Spese ricorrenti'})[r.section];
   if(!name||muted.has(name))continue;
   const time=custom?r.ora:prefs.hours?.[name]??prefs.time??v.pref?.time??'09:00';
   if(typeof time!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))continue;
   const [hour,min]=time.split(':').map(Number);
   const days=custom?r.avvisi:prefs.days??v.pref?.[maint?'maintenance':'deadline']??[30,15,7,1,0];
   if(Array.isArray(days))for(const n of days)
    if(Number.isInteger(n)&&n>=0&&n<=365)add(new Date(y,m-1,d-n,hour,min),v.active?r.section:13,name);
  }
  if(!muted.has("Parcheggio")&&v.park?.time&&Number.isFinite(v.park.end43)){
   for(const n of minutes?[minutes,0]:[0])add(new Date(v.park.end43-n*60000),v.active?15:13,n?'Fine sosta alle '+new Date(v.park.end43).toTimeString().slice(0,5):'Fine sosta');
  }
 }
 return [...slots.values()].sort((a,b)=>a.at-b.at).map(s=>({...s,label:[...s.names].join(' · '),detail:prefs.detail===true}));
}
if(typeof window!=='undefined')(()=>{
 const enabled=()=>garageRead('localAlerts24',false)===true;
 const options=()=>garageRead('alertPrefs43',{})||{};
 const plan=()=>reminderPlan24(garageConfiguredVehicles().map(v=>({
  rows:garageVehicleRead(v.id,'records',[]),pref:garageVehicleRead(v.id,'pushPrefs',{}),
  park:garageVehicleRead(v.id,'parking165',null),active:v.id===garageActive
 })),new Date(),options());
 let alarm,stopped=false,queue=Promise.resolve(),timer,message='';
 function showAlert(slot){
  document.getElementById('inAppAlert43')?.remove();
  const box=document.createElement('div');
  box.id='inAppAlert43';box.setAttribute('role','status');
  box.style.cssText='position:fixed;left:5%;right:5%;top:calc(env(safe-area-inset-top,0px) + 10px);z-index:99999;background:var(--card);border:1px solid var(--accent);border-radius:16px;padding:8px;display:flex;gap:6px';
  const open=document.createElement('button'),close=document.createElement('button');
  open.type=close.type='button';open.className='primary';close.className='secondary';
  open.style.flex='1';close.style.width='auto';
  open.textContent=slot.label+' ›';close.textContent='Chiudi';
  open.onclick=()=>{box.remove();go(slot.section)};
  close.onclick=()=>box.remove();box.append(open,close);document.body.append(box);
  setTimeout(()=>box.remove(),15000);
 }
 function sync(action='refresh'){
  clearTimeout(alarm);
  if(action==='exit')document.getElementById('inAppAlert43')?.remove();
  if(!window.nativeAlerts24&&action!=='exit'&&!stopped&&garageRead('foreground43',false)===true&&!document.hidden){
   const slot=plan()[0];
   if(slot)alarm=setTimeout(()=>{
    if(stopped||document.hidden||window.push431?.active())return;
    const delay=Date.now()-slot.at;
    if(delay>=0&&delay<60000)showAlert(slot);
    sync();
   },Math.min(2147483000,slot.at-Date.now()+30));
  }
  const api=window.nativeAlerts24;
  if(!api){if(action==='exit'){clearTimeout(timer);stopped=true;}return Promise.resolve()}
  if(action==='exit')stopped=true;
  const permission=action==='enable'?api.requestPermissions():null;
  queue=queue.catch(()=>{}).then(async()=>{
   if(stopped&&action!=='exit')return;
   const granted=permission?(await permission).display==='granted':null;
   if(action==='enable'&&!granted){message='Consenti le notifiche nelle impostazioni del telefono.';return}
   const active=!stopped&&action!=='disable'&&(granted||enabled());
   const slots=active?plan().slice(0,60):[];
   const pending=(await api.getPending()).notifications.filter(n=>n.id>=240000&&n.id<240060);
   if(pending.length)await api.cancel({notifications:pending.map(({id})=>({id}))});
   if(action==='disable')garageWrite('localAlerts24',false);
   if(!active){message='';return}
   if((await api.checkPermissions()).display!=='granted'){
    garageWrite('localAlerts24',false);message='Notifiche non consentite dal dispositivo.';return
   }
   if(slots.length)await api.schedule({notifications:slots.map(({at,label,section,detail},i)=>({
    id:240000+i,title:'myDriveBase',body:detail?label:'Hai un promemoria del garage.',extra:{section43:section},schedule:{at}
   }))});
   garageWrite('localAlerts24',true);
   message=slots.length?'Prossimo avviso previsto il '+slots[0].at.toLocaleString('it-IT',{dateStyle:'short',timeStyle:'short'}):'Nessuna scadenza futura da notificare.';
  }).catch(e=>{message='Programmazione non riuscita. Riprova.';throw e}).finally(()=>window.renderPush14());
  return queue;
 }
 window.renderPush14=()=>{
  const host=document.getElementById('pushSettings14');if(!host)return;
  if(host.querySelector?.('details[open]'))return;
  host.replaceChildren();
  const note=text=>{const p=document.createElement('p');p.className='muted';p.textContent=text;host.append(p)};
  const native=!!window.nativeAlerts24;
  note(native?'Promemoria locali per tutti i veicoli, anche ad app chiusa.':'Gli avvisi in app funzionano a schermo aperto. Attiva le push per riceverli anche ad app chiusa.');
  note('Scadenze, manutenzioni, rate e spese ricorrenti. I promemoria personali mantengono gli orari scelti. Per la sosta imposta la fine in Parcheggio.');
  const edit=document.createElement('details'),summary=document.createElement('summary');
  summary.textContent='Personalizza notifiche';edit.append(summary);
  const fields=document.createElement('div');
  fields.innerHTML='<label>Orario<input type="time" required></label><label>Giorni di anticipo, separati da virgola (0 = giorno stesso)<input type="text"></label><button type="button" class="secondary">Salva preavvisi</button>';
  const [time,days]=fields.querySelectorAll('input');
  time.value=options().time||'09:00';days.value=(options().days||[30,15,7,1,0]).join(', ');
  const config=options(),save=fields.querySelector('button');
  save.textContent='Salva notifiche';
  const kinds=['Assicurazione','Bollo','Revisione','Scadenze','Manutenzione','Rate','Spese ricorrenti','Promemoria','Parcheggio'];
  const controls=document.createElement('div');
  controls.innerHTML='<p class="muted">Tutti i veicoli · Lascia vuoto l’orario di una categoria per usare quello generale. I promemoria personali mantengono il proprio orario.</p>'+
   kinds.map((name,i)=>'<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 0;border-bottom:1px solid var(--line)"><label style="display:flex;align-items:center;gap:8px;margin:0"><input type="checkbox" style="width:20px;height:20px;accent-color:var(--accent)" data-kind="'+i+'">'+(i===3?'Altre scadenze':i===7?'Promemoria personali':name)+'</label>'+(i<7?'<input type="time" style="width:110px;min-width:0;margin:0" aria-label="Orario '+name+'" data-hour="'+i+'">':'')+'</div>').join('')+
   '<label>Preavviso fine sosta<select>'+[0,5,10,15,20,30,60].map(n=>'<option value="'+n+'">'+(n?n+' minuti prima e a fine sosta':'Solo a fine sosta')+'</option>').join('')+'</select></label>'+
   '<p class="muted">Le push web vengono controllate ogni 15 minuti. Per la sosta scegli almeno 20 minuti di anticipo.</p>'+
   '<label style="display:flex;align-items:center;gap:8px"><input type="checkbox" data-detail style="width:20px;height:20px;accent-color:var(--accent)">Mostra la categoria sul blocco schermo</label>'+
   '<p class="muted">Anteprima · myDriveBase</p><p data-preview aria-live="polite"></p>';
  const checks=Array.from(controls.querySelectorAll('[data-kind]'));
  const clocks=Array.from(controls.querySelectorAll('[data-hour]'));
  const parking=controls.querySelector('select'),detail=controls.querySelector('[data-detail]');
  parking.value=String(config.parking??10);detail.checked=config.detail===true;
  checks.forEach((b,i)=>{b.checked=!config.muted?.includes(kinds[i])});
  clocks.forEach((b,i)=>{b.value=config.hours?.[kinds[i]]||''});
  const preview=()=>{
   clocks.forEach((b,i)=>b.disabled=!checks[i].checked);
   parking.disabled=!checks[8].checked;
   const i=checks.findIndex(b=>b.checked);
   controls.querySelector('[data-preview]').textContent=i<0?'Tutte le categorie disattivate':!detail.checked?'Hai un promemoria del garage.':i===8?'Fine sosta':kinds[i];
  };
  controls.onchange=preview;preview();save.before(controls);
  save.onclick=()=>{
   const list=days.value.split(',').map(x=>x.trim());
   if(!time.value||list.some(x=>!/^\d{1,3}$/.test(x)||Number(x)>365))return notify('Inserisci un orario e giorni da 0 a 365.');
   const hours={};clocks.forEach((b,i)=>{if(b.value)hours[kinds[i]]=b.value});
   garageWrite('alertPrefs43',{time:time.value,days:[...new Set(list.map(Number))],hours,
    muted:kinds.filter((_,i)=>!checks[i].checked),parking:Number(parking.value),detail:detail.checked});
   edit.open=false;
   if(!detail.checked&&window.caches&&window.push431?.active())caches.delete('mdb-dev-display-432').catch(()=>{});
   window.renderPush14();sync().catch(()=>{});window.push431?.refresh();notify('Preferenze notifiche salvate');
  };
  edit.append(fields);host.append(edit);
  const upcoming=plan().slice(0,3);
  if(!upcoming.length)note('Nessun promemoria futuro.');
  else{
   note('Prossimi orari previsti');
   for(const slot of upcoming){
    const row=document.createElement('button');row.type='button';row.className='secondary';
    row.textContent=slot.at.toLocaleString('it-IT',{dateStyle:'short',timeStyle:'short'})+' · '+slot.label;
    row.onclick=()=>go(slot.section);host.append(row);
   }
  }
  if(!native){
   window.push431?.render(host,note);
   if(!window.push431?.active()){
   const toggle=document.createElement('button');toggle.type='button';toggle.className='primary';
   const on=garageRead('foreground43',false)===true;
   toggle.textContent=on?'Disattiva avvisi in app':'Attiva avvisi in app';
   toggle.onclick=()=>{garageWrite('foreground43',!on);sync();window.renderPush14()};
   host.append(toggle);}
  }
  if(native){
   const b=document.createElement('button');b.type='button';b.className='primary';
   b.textContent=enabled()?'Disattiva promemoria':'Attiva promemoria';
   b.onclick=()=>{b.disabled=true;sync(enabled()?'disable':'enable').catch(()=>{})};host.append(b);
   if(message)note(message);
   note('Fino a 60 avvisi programmati. Riapri l’app periodicamente per aggiornare il calendario.');
  }
 };
 window.refreshAlerts24=()=>{if(!stopped)window.push431?.refresh();if(!stopped&&(window.nativeAlerts24?enabled():garageRead("foreground43",false))){clearTimeout(timer);timer=setTimeout(()=>sync().catch(()=>{}),350)}};
 window.stopAlerts24=async()=>{await Promise.all([sync('exit'),window.push431?.stop()])};
 window.resumeAlerts24=()=>{stopped=false;window.push431?.resume();window.refreshAlerts24()};
 window.addEventListener('deviceReady24',()=>{window.renderPush14();sync().catch(()=>{})});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)window.refreshAlerts24()});
 window.push431?.init(plan);
 window.renderPush14();
 let attached=false;
 function attach(){
  const api=window.nativeAlerts24;
  if(!attached&&api?.addListener){
   attached=true;
   Promise.resolve(api.addListener('localNotificationActionPerformed',event=>{
    const i=event.notification?.extra?.section43;
    if(!stopped&&[1,4,8,13,15,22].includes(i))go(i);
   })).catch(()=>{attached=false});
  }
 }
 window.addEventListener('deviceReady24',attach);attach();
 sync().catch(()=>{});
})();
