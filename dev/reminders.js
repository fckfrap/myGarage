function reminderPlan24(dates,now=new Date()){
 const today=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());
 const days=dates.filter(d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d))
  .map(d=>Date.parse(d+'T00:00:00Z')).filter(t=>t>=today).sort((a,b)=>a-b);
 const slots=[];
 for(let i=0;i<=60&&slots.length<60;i++){
  const day=today+i*86400000,next=days.find(t=>t>=day);
  if(!next)break;
  for(const hour of next-day<=7*86400000?[9,14,19]:[9]){
   const at=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i,hour);
   if(at>now&&slots.length<60)slots.push(at);
  }
 }
 return slots;
}
if(typeof window!=='undefined')(()=>{
 const enabled=()=>garageRead('localAlerts24',false)===true;
 const dates=()=>garageConfiguredVehicles().flatMap(v=>{
  const rows=garageVehicleRead(v.id,'records',[]);
  return Array.isArray(rows)?rows.filter(r=>r&&due(r)).map(r=>r.data):[];
 });
 let stopped=false,queue=Promise.resolve(),timer,message='';
 function sync(action='refresh'){
  const api=window.nativeAlerts24;
  if(!api)return Promise.resolve();
  if(action==='exit')stopped=true;
  const permission=action==='enable'?api.requestPermissions():null;
  queue=queue.catch(()=>{}).then(async()=>{
   if(stopped&&action!=='exit')return;
   const granted=permission?(await permission).display==='granted':null;
   if(action==='enable'&&!granted){message='Consenti le notifiche nelle impostazioni del telefono.';return}
   const active=!stopped&&action!=='disable'&&(granted||enabled());
   const slots=active?reminderPlan24(dates()):[];
   const pending=(await api.getPending()).notifications.filter(n=>n.id>=240000&&n.id<240060);
   if(pending.length)await api.cancel({notifications:pending.map(({id})=>({id}))});
   if(action==='disable')garageWrite('localAlerts24',false);
   if(!active){message='';return}
   if((await api.checkPermissions()).display!=='granted'){
    garageWrite('localAlerts24',false);message='Notifiche non consentite dal dispositivo.';return
   }
   if(slots.length)await api.schedule({notifications:slots.map((at,i)=>({
    id:240000+i,title:'myDriveBase',body:'Controlla le prossime scadenze del garage.',schedule:{at}
   }))});
   garageWrite('localAlerts24',true);
   message=slots.length?'Prossimo avviso previsto il '+slots[0].toLocaleString('it-IT',{dateStyle:'short',timeStyle:'short'}):'Nessuna scadenza futura da notificare.';
  }).catch(e=>{message='Programmazione non riuscita. Riprova.';throw e}).finally(()=>window.renderPush14());
  return queue;
 }
 window.renderPush14=()=>{
  const host=document.getElementById('pushSettings14');if(!host)return;
  host.replaceChildren();
  const note=text=>{const p=document.createElement('p');p.className='muted';p.textContent=text;host.append(p)};
  const native=!!window.nativeAlerts24;
  note(native?'Un avviso alle 9. Negli ultimi 7 giorni anche alle 14 e alle 19. Gli orari sono indicativi.':'Su questa versione web i promemoria sono nel Centro avvisi. Le notifiche di sistema della Dev sono disponibili solo nella build nativa.');
  if(native){
   const b=document.createElement('button');b.type='button';b.className='primary';
   b.textContent=enabled()?'Disattiva promemoria':'Attiva promemoria';
   b.onclick=()=>{b.disabled=true;sync(enabled()?'disable':'enable').catch(()=>{})};host.append(b);
   if(message)note(message);
   note('Fino a 60 avvisi programmati. Riapri l’app periodicamente per aggiornare il calendario.');
  }
 };
 window.refreshAlerts24=()=>{if(!stopped&&window.nativeAlerts24&&enabled()){clearTimeout(timer);timer=setTimeout(()=>sync().catch(()=>{}),350)}};
 window.stopAlerts24=()=>sync('exit');
 window.resumeAlerts24=()=>{stopped=false;window.refreshAlerts24()};
 window.addEventListener('deviceReady24',()=>{window.renderPush14();sync().catch(()=>{})});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)window.refreshAlerts24()});
 window.renderPush14();
 if(window.nativeAlerts24)sync().catch(()=>{});
})();
