/* Account profile and settings — authenticated Dev preview. */
(()=>{'use strict';
const client=window.MG_AUTH_CLIENT;const icons=window.MG_ICON13;
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e};
const check=r=>{if(r.error)throw r.error;return r.data};
const style=make('style');style.textContent='.mg-settings13{display:grid!important;grid-template-columns:1fr!important;gap:14px!important}.mg-settings13>.setting-group{width:100%;box-sizing:border-box}.mg-settings13 .mg-profile21{display:grid;gap:14px}.mg-account-fields{display:grid;gap:0;min-width:0}.mg-account-fields .setting-row{align-items:flex-start}.mg-account-fields b{overflow-wrap:anywhere;max-width:65%;text-align:right;font-size:13px}.mg-settings13 .mg-setting-button{width:100%;display:flex;align-items:center;text-align:left;justify-content:space-between;gap:12px;min-height:48px;padding:12px 0;background:none;color:var(--text);border:0;border-top:1px solid var(--line);font:inherit}.mg-setting-button.danger{color:#ff8585}.mg-setting-button small{display:block;color:var(--muted);font-size:12px;margin-top:3px}.mg-settings13 .mg-settings-category{font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:var(--muted);margin:8px 4px 0;font-weight:700}.mg-settings13 details>summary{cursor:pointer;min-height:44px;padding:10px 0}.mg-auth-dialog{border:1px solid var(--line);border-radius:20px;background:var(--card);color:var(--text);max-width:420px;width:calc(100% - 32px);padding:22px;max-height:85dvh;overflow:auto}.mg-auth-dialog::backdrop{background:#0009}.mg-auth-dialog h2{margin-top:0}.mg-auth-dialog .actions{display:flex;gap:8px;flex-wrap:wrap}.mg-auth-dialog img{display:block;width:180px;height:180px;margin:12px auto;background:#fff}.mg-auth-dialog code{display:block;overflow-wrap:anywhere;user-select:all;padding:10px;background:var(--input)}.mg-auth-dialog [role=status]{overflow-wrap:anywhere}.mg-settings13 .setting-row input[type=checkbox]{flex-shrink:0}@media(min-width:650px){.mg-settings13{max-width:720px;margin:auto}}';style.textContent+='.mg-settings13 .setting-group{padding:18px!important;border-radius:20px!important}.mg-settings13 .setting-group h2{font-size:17px!important;margin-bottom:12px!important}.mg-settings13 .mg-profile-row{display:flex;align-items:center;gap:12px;min-width:0}.mg-settings13 .mg-profile-copy{min-width:0;overflow-wrap:anywhere}.mg-settings13 .mg-profile-copy b{font-size:18px}.mg-settings13 .mg-profile-copy small{display:block;color:var(--muted);font-size:12px}.mg-settings13 .mg-profile-avatar{flex:0 0 52px;width:52px;height:52px;border-radius:18px;display:grid;place-items:center;background:var(--input);color:var(--accent);font-weight:700}.mg-settings13 .mg-setting-button>span:last-child{font-size:20px;color:var(--accent)}.mg-settings13 .mg-setting-button.danger>span:last-child{color:inherit}.mg-settings13 .actions{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:8px}.mg-settings13 .actions>*{min-height:44px;text-align:center;white-space:normal;display:grid;place-items:center;font-size:13px}.mg-auth-dialog label{display:grid;gap:8px;margin:12px 0}.mg-auth-dialog input{width:100%;min-height:46px;box-sizing:border-box;font-size:16px}.mg-auth-dialog .actions>button{flex:1;min-height:46px}.mg-settings13 .mg-setting-button:focus-visible{outline:2px solid var(--accent);outline-offset:3px}.mg-settings13 .setting-group p{font-size:13px}.mg-settings13 .mg-account-fields b{max-width:62%}.mg-settings13 .mg-setting-button{border-radius:0}.mg-settings13 .mg-setting-button:last-child{padding-bottom:4px}';style.textContent+='.mg-icon-preview{display:grid;place-items:center;width:60px;height:60px;border-radius:16px;background:var(--input);color:var(--accent);margin:10px auto;font-weight:700}.mg-icon-preview svg,.mg-profile-avatar svg{width:28px;height:28px}.mg-auth-dialog select{width:100%;min-height:46px;font-size:16px}.mg-privacy-inner{border-top:1px solid var(--line);margin-top:20px;padding-top:16px}.mg-privacy-inner h3{margin:0 0 12px}.mg-privacy-inner .actions{margin-top:12px}';document.head.append(style);
function row(host,title,subtitle,fn,danger=false){const b=make('button','mg-setting-button'+(danger?' danger':''));b.type='button';const label=make('span','',title);if(subtitle)label.append(make('small','',subtitle));const arrow=make('span','mg-chevron','›');arrow.setAttribute('aria-hidden','true');b.append(label,arrow);b.onclick=fn;if(danger)b.dataset.mgLogout='';host.append(b);return b}
function modal(title){const d=make('dialog','mg-auth-dialog');d.append(make('h2','',title));const body=make('div'),status=make('p','');status.setAttribute('role','status');const actions=make('div','actions'),close=make('button','secondary','Chiudi');close.type='button';close.onclick=()=>d.close();actions.append(close);d.append(body,status,actions);document.body.append(d);d.addEventListener('close',()=>d.remove(),{once:true});d.showModal();return {d,body,status,actions,close}}
function field(host,title,type='password'){const l=make('label','',title),i=make('input');i.type=type;i.required=true;i.autocomplete=type==='password'?'new-password':'one-time-code';if(type==='password'){i.minLength=12;i.maxLength=128}else{i.inputMode='numeric';i.pattern='[0-9]{6}';i.maxLength=6}l.append(i);host.append(l);return i}
function action(m,title,fn){const b=make('button','primary',title);b.type='button';b.onclick=async()=>{b.disabled=true;m.close.disabled=true;m.status.textContent='Operazione in corso…';try{await fn()}catch{m.status.textContent='Operazione non riuscita. Controlla il codice, la connessione o le impostazioni del servizio.'}finally{b.disabled=false;m.close.disabled=false}};m.actions.prepend(b);return b}
function password(){const m=modal('Modifica password');m.body.append(make('p','muted','Scegli una nuova password di almeno 12 caratteri. Il servizio può richiedere una nuova autenticazione.'));const p=field(m.body,'Nuova password'),q=field(m.body,'Conferma password');action(m,'Salva password',async()=>{if(!p.reportValidity()||!q.reportValidity()||p.value!==q.value){m.status.textContent='Le password devono coincidere e avere almeno 12 caratteri.';return}const r=await client.auth.updateUser({password:p.value});if(r.error){m.status.textContent='Modifica non riuscita. Esci e accedi di nuovo, oppure usa il recupero password.';return}p.value=q.value='';m.status.textContent='Password aggiornata.'})}
async function factors(){return check(await client.auth.mfa.listFactors()).totp.filter(f=>f.status==='verified')}
async function mfa(){const m=modal('Autenticazione a due fattori');m.status.textContent='Verifica configurazione…';try{const list=await factors();m.status.textContent='';if(list.length){m.body.append(make('p','','2FA attiva. Per rimuoverla devi avere una sessione verificata con il secondo fattore.'));for(const factor of list){row(m.body,'Rimuovi autenticatore',factor.friendly_name||'App autenticatore',async()=>{if(!confirm('Disattivare questo autenticatore?'))return;try{check(await client.auth.mfa.unenroll({factorId:factor.id}));check(await client.auth.refreshSession());m.d.close();renderSettings()}catch{m.status.textContent='Rimozione non riuscita. Accedi nuovamente con il codice 2FA.'}},true)}return}
m.body.append(make('p','muted','Usa un’app autenticatore compatibile TOTP. Conserva l’accesso all’autenticatore: questa anteprima non offre codici di recupero.'));const start=action(m,'Configura 2FA',async()=>{const all=check(await client.auth.mfa.listFactors()).all||[];for(const f of all.filter(x=>x.factor_type==='totp'&&x.status==='unverified'))check(await client.auth.mfa.unenroll({factorId:f.id}));const data=check(await client.auth.mfa.enroll({factorType:'totp',friendlyName:'myDriveBase'}));start.remove();m.body.append(make('p','','Scansiona il QR oppure inserisci la chiave nell’app autenticatore.'));const qr=make('img');qr.alt='QR di configurazione autenticatore';if(typeof data.totp.qr_code==='string'&&data.totp.qr_code.startsWith('data:image/')){qr.src=data.totp.qr_code;m.body.append(qr)}m.body.append(make('code','',data.totp.secret));const code=field(m.body,'Codice a 6 cifre','text');m.status.textContent='';action(m,'Conferma 2FA',async()=>{if(!code.reportValidity()){m.status.textContent='Inserisci sei cifre.';return}const ch=check(await client.auth.mfa.challenge({factorId:data.id}));check(await client.auth.mfa.verify({factorId:data.id,challengeId:ch.id,code:code.value}));code.value='';m.d.close();renderSettings()})})}catch{m.status.textContent='Impossibile leggere lo stato 2FA. Riprova online.'}}
// Display only. Privileged queries must remain protected by server policies.
function fleetRows28(cars,read){
 return cars.flatMap(({id})=>{
  const auto=read(id,'auto',{}),records=read(id,'records',[]);
  const vehicle=[auto.marca,auto.modello,auto.targa].filter(Boolean).join(' ');
  return (Array.isArray(records)?records:[]).filter(r=>isRecordedCost4518(r)&&/^\d{4}-\d{2}-\d{2}$/.test(r.data)&&Number.isFinite(Number(r.importo))&&r.importo!=null&&r.importo!=='')
   .map(r=>({vehicle,date:r.data,category:({2:'Spese',3:'Carburante',4:'Manutenzione',9:'Pneumatici'})[r.section],cents:Math.round(Number(r.importo)*100)}));
 }).sort((a,b)=>b.date.localeCompare(a.date));
}
function fleetCsv28(rows){
 const quote=x=>'"'+String(x).replace(/^[\s]*[=+@-]/,"'$&").replaceAll('"','""')+'"';
 return '\ufeffData;Veicolo;Categoria;Euro\r\n'+rows.map(r=>[quote(r.date),quote(r.vehicle),quote(r.category),(r.cents/100).toFixed(2).replace('.',',')].join(';')).join('\r\n');
}
function fleetForecast29(cars,read,month){
 const totals=Array.from({length:12},(_,i)=>({month:monthShift42(month,i+1),fixed:0,variable:0}));
 let covered=0;
 for(const {id} of cars){
  const records=read(id,'records',[]);
  if(!Array.isArray(records))continue;
  const forecast=forecast42(records,month);
  if(forecast.months)covered++;
  forecast.rows.forEach((row,i)=>{
   totals[i].fixed+=Math.round(row.recurring*100);
   totals[i].variable+=Math.round(row.variable*100);
  });
 }
 return {totals,covered};
}
function showForecast29(host,month){
 const cars=garageConfiguredVehicles();
 if(!cars.length)return;
 const {totals,covered}=fleetForecast29(cars,garageVehicleRead,month);
 const annual=totals.reduce((sum,r)=>sum+r.fixed+r.variable,0);
 const details=make('details');
 details.append(make('summary','','Prossimi 12 mesi · '+euro14(annual/100)),
  make('p','muted','Dal mese prossimo. Stima basata sulle scadenze ricorrenti ancora da pagare e sulla media mensile delle altre spese dalla prima registrazione negli ultimi 6 mesi conclusi.'),
  make('p','muted','Veicoli con storico utile per la media · '+covered+' su '+cars.length+'. Per gli altri sono incluse solo le ricorrenze note.'));
 for(const row of totals){
  const title=new Date(row.month+'-01T12:00:00').toLocaleDateString('it-IT',{month:'long',year:'numeric'});
  details.append(make('strong','',title+' · '+euro14((row.fixed+row.variable)/100)),
   make('p','muted','Ricorrenti '+euro14(row.fixed/100)+' · Variabili '+euro14(row.variable/100)));
 }
 host.append(details);
}
function report28(plus){
 const m=modal('Spese del garage'),month=localDate().slice(0,7);
 const rows=fleetRows28(garageConfiguredVehicles(),garageVehicleRead);
 const periods=new Set([month]);
 if(plus)for(const r of rows)periods.add(r.date.slice(0,7));
 const select=make('select'),list=make('div'),csv=make('button','secondary','Esporta CSV');
 select.setAttribute('aria-label','Periodo del riepilogo');
 for(const key of periods)select.add(new Option(new Date(key+'-01T12:00:00').toLocaleDateString('it-IT',{month:'long',year:'numeric'}),key));
 if(plus){select.add(new Option('Tutto lo storico',''));csv.type='button';m.actions.prepend(csv)}
 else select.disabled=true;
 m.body.append(select,list);
 const draw=()=>{
  const visible=rows.filter(r=>r.date.startsWith(select.value)),totals=new Map();
  let total=0;
  for(const r of visible){total+=r.cents;totals.set(r.vehicle,(totals.get(r.vehicle)||0)+r.cents)}
  list.replaceChildren(make('h3','',euro14(total/100)),make('p','muted',visible.length?'Spese registrate per veicolo':'Nessuna spesa registrata nel periodo.'));
  for(const [name,value] of totals)list.append(make('p','',name+' · '+euro14(value/100)));
  if(plus&&visible.length){
   const categories=new Map();
   for(const r of visible)categories.set(r.category,(categories.get(r.category)||0)+r.cents);
   list.append(make('h3','','Ripartizione delle spese'));
   for(const [category,value] of categories)list.append(make('p','',category+' · '+euro14(value/100)));
  }
  csv.disabled=!visible.length;
  csv.onclick=()=>download14(fleetCsv28(visible),'garage-'+(select.value||'storico')+'.csv','text/csv;charset=utf-8');
 };
 select.onchange=draw;draw();
 if(plus){showSavings33(m.body,rows,month);insights33(m.body);showForecast29(m.body,month)}
}
async function checkCapacity33(count,added,getPlan){
 if(count+added<=2)return;
 let plan;
 try{plan=await getPlan()}catch{throw Error('Verifica del piano non disponibile. Riprova quando sei online.')}
 if(!plan.unlimitedVehicles)throw Error('Free include 2 veicoli. Per aggiungerne altri serve myDriveBase+. I veicoli già presenti restano disponibili.');
}
window.checkCapacity33=checkCapacity33;
function ownership33(records,rows){
 const first=rows[0],last=rows.at(-1);
 if(!first||!last||last.data<=first.data||Number(last.km)<=Number(first.km)||rows.some((r,i)=>i&&Number(r.km)<Number(rows[i-1].km)))return null;
 const km=Number(last.km)-Number(first.km);
 const costs=records.filter(r=>isRecordedCost4518(r)&&r.data>=first.data&&r.data<=last.data&&r.categoria!=='Finanziamento');
 const cents=costs.reduce((sum,r)=>sum+Math.round((Number(r.importo)||0)*100),0);
 return {start:first.data,end:last.data,km,cents,count:costs.length};
}
function scenario33(stats,startValue,endValue,alternative,annualKm){
 const loss=startValue-endValue;
 const unit=(stats.cents/100+loss)/stats.km;
 return {loss,unit,delta:(unit-alternative)*annualKm};
}
function savings33(rows,month){
 const recent=monthShift42(month,-1),previous=monthShift42(month,-2);
 const sums=[previous,recent].map(m=>{
  const selected=rows.filter(r=>r.date.startsWith(m));
  if(!selected.length)return null;
  const totals=new Map();
  for(const r of selected)totals.set(r.category,(totals.get(r.category)||0)+r.cents);
  return totals;
 });
 if(sums.includes(null))return null;
 const keys=new Set([...sums[0].keys(),...sums[1].keys()]);
 return [...keys].map(category=>({category,delta:(sums[1].get(category)||0)-(sums[0].get(category)||0)})).sort((a,b)=>b.delta-a.delta);
}
function showSavings33(host,rows,month){
 const details=make('details'),changes=savings33(rows,month);
 details.append(make('summary','','Assistente risparmio'));
 if(!changes)details.append(make('p','muted','Servono spese registrate in entrambi gli ultimi due mesi conclusi.'));
 else{
  const title=n=>new Date(monthShift42(month,n)+'-01T12:00:00').toLocaleDateString('it-IT',{month:'long',year:'numeric'});
  details.append(make('p','muted',title(-1)+' rispetto a '+title(-2)+' · tutto il garage'));
  for(const {category,delta} of changes)details.append(make('p','',category+' · '+(delta>0?'+':'')+euro14(delta/100)));
  const top=changes[0];
  if(top.delta>0)details.append(make('p','muted',top.category==='Carburante'?'La spesa per carburante è quella cresciuta di più. Confronta i chilometri percorsi e il prezzo al litro prima di attribuire la differenza ai consumi.':'Controlla le voci in “'+top.category+'” per distinguere una spesa occasionale da un aumento ricorrente.'));
 }
 host.append(details);
}
function insights33(host){
 const cars=garageConfiguredVehicles();
 if(!cars.length)return;
 const section=make('details');
 section.append(make('summary','','Confronto veicoli e cambio auto'),make('p','muted','Costi registrati tra la prima e l’ultima lettura, giorni inclusi. Rate classificate come Finanziamento escluse per evitare di sommare il capitale alla svalutazione. Interessi non stimati.'));
 const entries=cars.map(({id})=>{
  const records=garageVehicleRead(id,'records',[]);
  const auto=garageVehicleRead(id,'auto',{});
  return {name:[auto.modello,auto.digitalPlate?.number].filter(Boolean).join(' · '),stats:Array.isArray(records)?ownership33(records,driveRows(records)):null};
 });
 for(const {name,stats} of entries){
  section.append(make('strong','',name));
  if(!stats){section.append(make('p','muted','Servono letture crescenti in due giorni diversi.'));continue}
  section.append(make('p','muted',dateFmt(stats.start)+' – '+dateFmt(stats.end)+' · '+stats.km.toLocaleString('it-IT')+' km'));
  if(!stats.count){section.append(make('p','','Nessuna spesa nel periodo.'));continue}
  section.append(make('p','',euro14(stats.cents/100)+' · '+(stats.cents/100/stats.km).toLocaleString('it-IT',{minimumFractionDigits:3})+' €/km'));
  const sim=make('details');
  sim.append(make('summary','','Simula svalutazione e cambio auto'),make('p','muted','Inserisci i valori stimati alle due date indicate. La simulazione non salva i dati.'));
  const output=make('p');output.setAttribute('aria-live','polite');
  const inputs=['Valore iniziale (€)','Valore finale (€)','Costo totale alternativa (€/km, inclusa svalutazione)','Km annui previsti'].map((title,i)=>{
   const label=make('label','',title),input=make('input');
   input.type='number';input.min=i===3?'1':'0';input.step=i===3?'1':i===2?'0.001':'0.01';input.required=true;
   input.inputMode=i===3?'numeric':'decimal';label.append(input);sim.append(label);return input;
  });
  sim.oninput=()=>{
   const [a,b,c,d]=inputs.map(i=>i.valueAsNumber);
   output.textContent='';
   if(inputs.slice(0,2).some(i=>!i.validity.valid))return;
   const result=scenario33(stats,a,b,c,d);
   output.textContent=(result.loss<0?'Aumento di valore ':'Svalutazione ')+euro14(Math.abs(result.loss))+' · '+result.unit.toLocaleString('it-IT',{minimumFractionDigits:3})+' €/km inclusa variazione di valore.';
   if(inputs.every(i=>i.validity.valid))output.textContent+=' Con l’alternativa '+(result.delta>=0?'risparmieresti ':'spenderesti in più ')+euro14(Math.abs(result.delta))+' all’anno a parità di percorrenza.';
  };
  sim.append(output);section.append(sim);
 }
 host.append(section);
}
function intervals38(rows){
 const trips=[];
 let base=null,quantity=0,cost=0,previous=-1;
 for(const r of rows){
  if(r.tipo!=='fuel')continue;
  const km=Number(r.km),amount=Number(r.importo),units=Number(r.litri);
  if(!Number.isFinite(km)||km<previous||!(units>0&&amount>0)||!Number.isFinite(units+amount)){
   return {error:true,trips:[]};
  }
  previous=km;
  if(base){quantity+=units;cost+=amount}
  if(r.pieno!==true)continue;
  if(base&&km>Number(base.km)){
   const distance=km-Number(base.km);
   trips.push({start:base.data,end:r.data,distance,quantity,cost,rate:quantity*100/distance,price:cost/quantity});
  }
  base=r;quantity=0;cost=0;
 }
 const current=trips.at(-1),prior=trips.slice(-4,-1);
 if(!prior.length)return {trips,current};
 const sum=key=>prior.reduce((n,t)=>n+t[key],0);
 const rate=100*sum('quantity')/sum('distance'),price=sum('cost')/sum('quantity');
 const usage=(current.rate-rate)*price,pricing=(current.price-price)*current.rate;
 return {trips,current,reference:{rate,price,count:prior.length,usage,pricing,delta:usage+pricing}};
}
function fuelInsights38(host,rows,electric){
 const {error,trips,current,reference}=intervals38(rows);
 const unit=electric?'kWh':'L',full=electric?'ricariche complete':'pieni completi';
 const details=make('details','fuel-insights38');
 details.append(make('summary','','Analisi dei consumi · Plus'));
 host.append(details);
 if(!current){
  details.append(make('p','muted',error?'Verifica le letture del contachilometri, le quantità e gli importi.':'Registra due '+full+' a chilometraggi diversi per iniziare.'));
  return;
 }
 const n=value=>value.toLocaleString('it-IT',{maximumFractionDigits:2});
 const signed=value=>(value>=0.005?'+':'')+euro14(Math.abs(value)<0.005?0:value);
 details.append(make('p','muted',dateFmt(current.start)+' – '+dateFmt(current.end)+' · '+n(current.distance)+' km'),
  make('strong','',n(current.rate)+' '+unit+'/100 km · '+euro14(current.price*current.rate)+'/100 km'));
 if(reference){
  const r=reference;
  details.append(make('p','',r.count===1?'Confronto con l’intervallo precedente':'Confronto con i '+r.count+' intervalli precedenti'),
   make('p','muted','Media precedente · '+n(r.rate)+' '+unit+'/100 km'),
   make('strong','','Variazione su 100 km · '+signed(r.delta)),
   make('p','','Consumi '+signed(r.usage)+' · Prezzo '+signed(r.pricing)),
   make('p','muted','Se la differenza resta costante su 1.000 km · '+signed(r.delta*10)));
  if(r.count===3&&current.rate>=r.rate*1.15)details.append(make('p','','Consumo superiore di almeno il 15% alla media precedente. Controlla se hai registrato tutti i rifornimenti e se hai percorso tragitti simili.'));
 }else details.append(make('p','muted','Completa un altro intervallo per confrontare prezzo e consumi.'));
 details.append(make('p','muted','Calcolo tra '+full+', inclusi i parziali intermedi. La variazione dei consumi è valutata al prezzo precedente, quella del prezzo sui consumi attuali.'));
 if(trips.length>1){
  const history=make('details');
  history.append(make('summary','','Storico · ultimi '+Math.min(6,trips.length)+' intervalli'));
  for(const t of trips.slice(-6).reverse())history.append(make('p','',dateFmt(t.end)+' · '+n(t.distance)+' km · '+n(t.rate)+' '+unit+'/100 km'));
  details.append(history);
 }
}
window.attachFuel38=async(host,electric)=>{
 const rows=driveRows(records());
 try{
  const plan=await window.myDriveBasePlan();
  if(host.isConnected&&plan.plus)fuelInsights38(host,rows,electric);
 }catch{ /* Base statistics remain available offline. */ }
};
async function readGrant(table,columns){
 const result=await client.from(table).select(columns).eq('user_id',window.MG_VERIFIED_ACCOUNT).maybeSingle();
 if(result.error)throw result.error;
 return result.data;
}
window.myDriveBasePlan=async()=>{
 const founder=!!await readGrant('mdb_founder','granted_at');
 const subscriptions=founder?[]:check(await client.rpc('mdb_plan32'));
 const plus=founder||subscriptions.some(s=>s.state==='active');
 return {founder,plus,subscriptions,earlyAccess:founder,adFree:plus,unlimitedVehicles:plus};
};
window.showPlan27=async page=>{
 page.querySelector('.founder27')?.remove();
 const box=make('section','settings-block36 founder27');
 box.hidden=true;
 page.querySelector('.profile-hero4526').after(box);
 const [plan,panel]=await Promise.allSettled([window.myDriveBasePlan(),readGrant('mdb_private_panel','granted_at')]);
 if(!box.isConnected)return;
 if(plan.value?.founder){
  box.append(make('strong','founder-badge27','Founder'),make('h3','','myDriveBase+'),make('p','muted','A vita · 0 € · Nessun rinnovo'),make('p','','Veicoli illimitati, accesso anticipato e nessuna pubblicità.'));
 }
 if(plan.status==='fulfilled'&&!plan.value.plus){
  box.append(make('h3','','Free'),make('p','muted','Riepilogo del mese corrente. Con myDriveBase+ puoi vedere storico, categorie e previsioni annuali del garage ed esportare le spese in CSV. Abbonamenti non ancora disponibili.'));
 }
 if(plan.value?.plus&&!plan.value.founder)box.append(make('h3','','myDriveBase+'));
 const manage=make('button','secondary','Piano e abbonamenti');
 manage.type='button';
 manage.onclick=()=>{
  const m=modal('Piano e abbonamenti'),p=plan.value;
  m.body.append(make('h3','',!p?'Verifica non disponibile':p.founder?'Founder · Plus a vita':p.plus?'myDriveBase+':'Free'));
  if(p?.founder)m.body.append(make('p','','Accesso gratuito a vita. Nessun rinnovo.'));
  for(const s of p?.subscriptions||[]){
   const apple=s.store==='apple',store=apple?'App Store':'Google Play';
   const label=s.state==='revoked'?'Revocato':s.state==='expired'?'Scaduto il ':s.auto_renew?'Rinnovo previsto il ':'Attivo fino al ';
   m.body.append(make('strong','',store+' · '+(s.period==='annual'?'Annuale':'Mensile')),
    make('p','',label+(s.state==='revoked'?'':new Date(s.expires_at).toLocaleString('it-IT'))));
   const link=make('a','secondary','Gestisci su '+store);
   link.target='_blank';link.rel='noopener noreferrer';
   link.href=apple?'https://apps.apple.com/account/subscriptions':'https://play.google.com/store/account/subscriptions';
   m.body.append(link);
  }
  m.body.append(make('h3','','Free'),make('p','','Fino a 2 veicoli, riepilogo del mese corrente, manutenzione intelligente e report PDF del veicolo.'),
   make('h3','','myDriveBase+'),make('p','','Cloud automatico, veicoli illimitati, backup automatici locali, analisi dei consumi, confronto costi, simulatore cambio auto, storico del garage, spese per categoria, previsioni a 12 mesi ed esportazione CSV del garage.'),
   make('p','muted','Prezzi previsti · 2,49 € al mese oppure 24,99 € all’anno. Acquisti non disponibili in questa versione.'));
  const refresh=make('button','secondary','Aggiorna stato');
  refresh.type='button';
  refresh.onclick=()=>{m.d.close();window.showPlan27(page)};
  m.actions.prepend(refresh);
 };
 const backups=make('button','secondary','Backup locali');
 backups.type='button';
 backups.onclick=()=>window.openBackups34(modal('Backup locali'),!!plan.value?.plus);
 const cloud=make('button','secondary','Cloud e recupero');
 cloud.type='button';
 cloud.onclick=()=>window.openCloud35(modal('Cloud e recupero'));
 box.append(cloud,manage,backups);
 const report=make('button','secondary','Spese del garage');
 report.type='button';
 report.onclick=async()=>{
  if(!plan.value?.plus||plan.value.founder)return report28(!!plan.value?.plus);
  report.disabled=true;
  try{
   const current=await window.myDriveBasePlan();
   if(box.isConnected&&current.plus)report28(true);
   else if(box.isConnected)window.showPlan27(page);
  }catch{if(box.isConnected)report28(false)}
  finally{report.disabled=false}
 };
 box.append(report);
 if(panel.value){
  const button=make('button','secondary','Pannello privato');
  button.type='button';
  button.onclick=async()=>{
   const m=modal('Pannello privato');
   m.status.textContent='Verifica accesso…';
   try{
    const data=await readGrant('mdb_private_panel','channel,store_status,granted_at');
    if(!data)throw Error();
    m.status.textContent='';
    m.body.append(make('p','','Canale '+data.channel+' · '+BUILD),make('p','',data.store_status),make('p','muted','Accesso in sola lettura dal '+new Date(data.granted_at).toLocaleDateString('it-IT')));
   }catch{m.status.textContent='Accesso al pannello non disponibile.'}
  };
  box.append(button);
 }
 if(plan.status==='rejected')box.append(make('p','muted','Verifica del piano non disponibile. Riapri il profilo per riprovare.'));
 box.hidden=!box.childElementCount;
};
window.mountAccount15=function(p){if(!p)return;if(!p.querySelector('.mg-account-fields')){const fields=make('div','mg-account-fields');function datum(label){const r=make('div','setting-row');const b=make('b','','Caricamento…');r.append(make('span','',label),b);fields.append(r);return b}const email=datum('Email account'),verified=datum('Verifica email'),created=datum('Account creato'),two=datum('2FA');const panel=make('section','mg-profile-account');panel.setAttribute('aria-label','Account e sicurezza');panel.append(make('h2','','Account e sicurezza'),fields);p.append(panel);row(panel,'Modifica password','Sicurezza account',password);row(panel,'Rivedi introduzione','Scopri le funzioni di myDriveBase',()=>location.replace('onboarding.html?replay=1&v=38.0'));row(panel,'Autenticazione a due fattori','App autenticatore',mfa);row(panel,'Esci dall’account','I dati restano su questo dispositivo',()=>window.MG_LOGOUT13(),true);client.auth.getUser().then(r=>{const u=check(r).user;email.textContent=u.email||'—';verified.textContent=u.email_confirmed_at?'Verificata':'Non verificata';created.textContent=u.created_at?new Date(u.created_at).toLocaleDateString('it-IT'):'—'}).catch(()=>{email.textContent=verified.textContent=created.textContent='Non disponibile'});factors().then(f=>two.textContent=f.length?'Attiva':'Disattivata').catch(()=>two.textContent='Non disponibile')}};})();