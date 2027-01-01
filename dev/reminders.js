// All plans share this device-only scheduler. Group coincident alerts across vehicles.
function reminderPlan24(vehicles,now=new Date(),prefs={}){
 const slots=new Map();
 function add(at,section,name,notice){
  if(!(at>now))return;
  const key=+at;
  if(!slots.has(key))slots.set(key,{at,section,names:new Set(),notices:[]});
  const slot=slots.get(key);
  if(slot.section!==section)slot.section=13;
  slot.names.add(name);slot.notices.push(notice);
 }
 for(const v of vehicles){
  for(const r of Array.isArray(v.rows)?v.rows:[]){
   if(!r||typeof r.data!=='string'||!due(r)||!/^\d{4}-\d{2}-\d{2}$/.test(r.data))continue;
   const [y,m,d]=r.data.split('-').map(Number);
   const date=new Date(y,m-1,d);
   if(date.getMonth()!==m-1||date.getDate()!==d)continue;
   const custom=r.section===8,maint=r.section===4;
   const name=({1:['Assicurazione','Bollo','Revisione'].find(x=>new RegExp('\\b'+x+'\\b','i').test([r.categoria,r.descrizione,r.tipo].join(' ')))||'Scadenze',4:'Manutenzione',8:'Promemoria',22:r.categoria==='Finanziamento'?'Rate':'Spese ricorrenti'})[r.section];
   if(!name)continue;
   const time=custom?r.ora:prefs.time??v.pref?.time??'09:00';
   if(typeof time!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))continue;
   const [hour,min]=time.split(':').map(Number);
   const days=custom?r.avvisi:prefs.days??v.pref?.[maint?'maintenance':'deadline']??[30,15,7,1,0];
   for(const n of new Set(Array.isArray(days)?days:[])){
    if(!Number.isInteger(n)||n<0||n>365)continue;
    const when=n===0?'oggi':n===1?'domani':'tra '+n+' giorni';
    const dateText=r.data.slice(8)+'/'+r.data.slice(5,7);
    const auto=['card','account'].includes(r.paymentMethod);
    const [title,body]=({
     Assicurazione:['🛡️ Assicurazione','La polizza scade '+when+'. Hai già organizzato il rinnovo?'],
     Bollo:['📅 Bollo auto','Il termine per il pagamento è '+when+'. Controlla se hai già pagato.'],
     Revisione:['🔍 Revisione','La revisione scade '+when+'. '+(n>1?'Hai già prenotato il controllo?':'Controlla la prenotazione.')],
     Scadenze:['📅 Scadenza del veicolo','Hai una scadenza '+when+'. Apri il garage per i dettagli.'],
     Manutenzione:['🔧 Manutenzione','Intervento previsto '+when+'. Controlla i lavori in programma.'],
     Rate:['💳 Rata del finanziamento',auto?'Addebito previsto '+when+'. Controlla il saldo disponibile.':'La rata scade '+when+'. Verifica il pagamento.'],
     'Spese ricorrenti':['🧾 Spesa ricorrente','Pagamento previsto '+when+'. Controlla i dettagli nel garage.'],
     Promemoria:['🔔 Promemoria del garage',n?'Hai un impegno '+when+', il '+dateText+'.':'È il momento del tuo promemoria. Tocca per vedere i dettagli.']
    })[name];
    add(new Date(y,m-1,d-n,hour,min),v.active?r.section:13,name,{title,body});
   }
  }
  if(v.park?.time&&Number.isFinite(v.park.end43)){
   const end=new Date(v.park.end43).toTimeString().slice(0,5);
   for(const n of [10,0])add(new Date(v.park.end43-n*60000),v.active?15:13,n?'Sosta in scadenza':'Fine sosta',
    {title:'🅿️ Parcheggio',body:n?'La sosta termina alle '+end+'. Controlla se devi prolungarla.':'La sosta è terminata alle '+end+'.',endAt:v.park.end43});
  }
 }
 return [...slots.values()].sort((a,b)=>a.at-b.at).map(s=>{
  const label=[...s.names].join(' · ');
  const notice=s.notices.length===1?s.notices[0]:{title:'🔔 '+s.notices.length+' avvisi dal garage',body:label+'. Tocca per vedere i dettagli.'};
  return {...s,label,notice};
 });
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
  open.textContent=slot.notice.title+' · '+slot.notice.body+' ›';close.textContent='Chiudi';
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
   if(slots.length)await api.schedule({notifications:slots.map(({at,notice,section},i)=>({
    id:240000+i,title:notice.title,body:notice.body,extra:{section43:section},schedule:{at}
   }))});
   garageWrite('localAlerts24',true);
   message=slots.length?'Prossimo avviso previsto il '+slots[0].at.toLocaleString('it-IT',{dateStyle:'short',timeStyle:'short'}):'Nessuna scadenza futura da notificare.';
  }).catch(e=>{message='Programmazione non riuscita. Riprova.';throw e}).finally(()=>window.renderPush14());
  return queue;
 }
 window.renderPush14=()=>{
  const host=document.getElementById('pushSettings14');if(!host)return;
  host.replaceChildren();
  const note=text=>{const p=document.createElement('p');p.className='muted';p.textContent=text;host.append(p)};
  const native=!!window.nativeAlerts24;
  note(native?'Promemoria locali per tutti i veicoli, anche ad app chiusa.':'Gli avvisi in app funzionano a schermo aperto. Attiva le push per riceverli anche ad app chiusa.');
  note('Tutte le categorie sono incluse. Gli avvisi mostrano il tipo di impegno e la scadenza anche a schermo bloccato, senza targa, importi o note.');
  const edit=document.createElement('details'),summary=document.createElement('summary');
  summary.textContent='Orario e anticipo per tutti i veicoli';edit.append(summary);
  const fields=document.createElement('div');
  fields.innerHTML='<label>Orario<input type="time" required></label><label>Giorni di anticipo, separati da virgola (0 = giorno stesso)<input type="text"></label><button type="button" class="secondary">Salva preavvisi</button>';
  const [time,days]=fields.querySelectorAll('input');
  time.value=options().time||'09:00';days.value=(options().days||[30,15,7,1,0]).join(', ');
  fields.querySelector('button').onclick=()=>{
   const list=days.value.split(',').map(x=>x.trim());
   if(!time.value||list.some(x=>!/^\d{1,3}$/.test(x)||Number(x)>365))return notify('Inserisci un orario e giorni da 0 a 365.');
   garageWrite('alertPrefs43',{time:time.value,days:[...new Set(list.map(Number))]});
   window.renderPush14();sync().catch(()=>{});window.push431?.refresh();notify('Preavvisi salvati');
  };
  edit.append(fields);host.append(edit);
  const upcoming=plan().slice(0,3);
  if(!upcoming.length)note('Nessun promemoria futuro.');
  else{
   note('Prossimi orari previsti');
   for(const slot of upcoming){
    const row=document.createElement('button');row.type='button';row.className='secondary';
    row.textContent=slot.at.toLocaleString('it-IT',{dateStyle:'short',timeStyle:'short'})+' · '+slot.notice.title+' — '+slot.notice.body;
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
