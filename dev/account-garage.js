(()=>{
'use strict';
const select=(items,value)=>items.map(x=>'<option '+(x===value?'selected':'')+'>'+esc(x)+'</option>').join('');
const types=['Auto','Moto','Furgone','Altro'], fuels=['Benzina','Diesel','GPL','Metano','Benzina / mild hybrid','Full hybrid','Plug-in hybrid','Elettrico','Altro'];
/* Lucide 0.468.0, ISC and MIT. See licenses.html. */
const icons45={
 car:['Auto','<path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8" /><path d="M7 14h.01" /><path d="M17 14h.01" /><rect width="18" height="8" x="3" y="10" rx="2" /><path d="M5 18v2" /><path d="M19 18v2" />'],
 sport:['Sportiva','<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" /><circle cx="7" cy="17" r="2" /><path d="M9 17h6" /><circle cx="17" cy="17" r="2" />'],
 moto:['Moto','<circle cx="18.5" cy="17.5" r="3.5" /><circle cx="5.5" cy="17.5" r="3.5" /><circle cx="15" cy="5" r="1" /><path d="M12 17.5V14l-3-3 4-3 2 3h2" />'],
 van:['Furgone','<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M15 18H9" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" /><circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" />'],
 bolt:['Elettrico','<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />'],
 wheel:['Volante','<circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="1" />'],
 person:['Persona','<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />'],
 star:['Stella','<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />'],
 shield:['Scudo','<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />'],
 heart:['Cuore','<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />']
};
const colors45={auto:'Automatico',blue:'Blu',teal:'Verde acqua',green:'Verde',amber:'Ambra',rose:'Rosa',purple:'Viola',slate:'Grigio'};
const profileIcons45=['initials','person','star','shield','heart','wheel','bolt','car','sport','moto'];
const vehicleIcons45=['auto','car','sport','moto','van','bolt','wheel','star'];
function validIdentity45(value,profile=false){
 const allowed=profile?profileIcons45:vehicleIcons45;
 return {icon:allowed.includes(value?.icon)?value.icon:allowed[0],color:Object.hasOwn(colors45,value?.color)?value.color:'auto'}
}
function vehicleIcon45(a){const v=validIdentity45(a?.identity45);return v.icon==='auto'?(a?.kind==='Moto'?'moto':a?.kind==='Furgone'?'van':a?.alimentazione==='Elettrico'?'bolt':'car'):v.icon}
function iconSvg45(key){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(icons45[key]||icons45.car)[1]+'</svg>'}
function initials45(name){return String(name||'').trim().split(/\s+/).filter(Boolean).slice(0,2).map(n=>Array.from(n)[0]).join('').toUpperCase()||'—'}
function paintVehicleIdentity45(host,a){if(!host)return;host.dataset.color45=validIdentity45(a?.identity45).color;host.innerHTML=iconSvg45(vehicleIcon45(a))}
// Local profile schema; old {name, identity45} profiles remain valid.
function profileText4526(value,max=60){return typeof value==='string'?value.trim().slice(0,max):''}
function profilePhoto4526(value){return typeof value==='string'&&value.length<=180000&&value.slice(23).length%4===0&&/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]*={0,2}$/.test(value)?value:null}
function normalizeProfile4526(value){
 const p=value&&typeof value==='object'?value:{};
 return {name:profileText4526(p.name),surname:profileText4526(p.surname),nickname:profileText4526(p.nickname,40),identity45:validIdentity45(p.identity45,true),photo:profilePhoto4526(p.photo),greeting:['name','nickname','full','none'].includes(p.greeting)?p.greeting:'name',homeAvatar:p.homeAvatar===true};
}
function profileFromBackup27(b){
 if(b?.version!==1)return null;
 if(b.format==='myGarage-privacy-export')return profilePatch27(b.local?.profile);
 if(b.format==='myGarage-fleet'&&Array.isArray(b.vehicles))return profilePatch27(b.profile);
 return null;
}
function profilePatch27(raw){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return null;
 const normalized=normalizeProfile4526(raw),patch={};
 for(const k of ['name','surname','nickname','photo'])if(normalized[k])patch[k]=normalized[k];
 if(raw.identity45&&typeof raw.identity45==='object'&&!Array.isArray(raw.identity45)&&
    (profileIcons45.includes(raw.identity45.icon)||Object.hasOwn(colors45,raw.identity45.color)))patch.identity45=normalized.identity45;
 if(raw.greeting===normalized.greeting)patch.greeting=normalized.greeting;
 if(typeof raw.homeAvatar==='boolean')patch.homeAvatar=raw.homeAvatar;
 return Object.keys(patch).length?patch:null;
}
function confirmProfile27(patch){
 const preview=[patch.name,patch.surname,patch.nickname].filter(Boolean).join(' · ');
 return confirm(['Importare il profilo in questo account?',preview||'Personalizzazioni del profilo','I dati recuperati sostituiranno i campi corrispondenti del profilo locale. I campi mancanti resteranno invariati.'].join('\n\n'));
}
function saveProfile27(patch){
 const next={...garageRead('profile',{}),...patch};
 garageWrite('profile',next);
 if(JSON.stringify(garageRead('profile',null))!==JSON.stringify(next))throw Error('Salvataggio del profilo non verificato.');
}
function profileFullName4526(p){return [p.name,p.surname].filter(Boolean).join(' ')||p.nickname||'Il tuo profilo'}
function profileGreeting4526(p,hour=new Date().getHours()){
 const label=hour>=6&&hour<12?'Buongiorno':hour>=12&&hour<18?'Buon pomeriggio':'Buonasera';
 const name=p.greeting==='none'?'':p.greeting==='nickname'?p.nickname||p.name:p.greeting==='full'?[p.name,p.surname].filter(Boolean).join(' ')||p.nickname:p.name||p.nickname;
 return label+(name?', '+name:'');
}
function paintProfileIdentity45(host,value){
 if(!host)return;const p=normalizeProfile4526(value),v=p.identity45;host.dataset.color45=v.color;
 host.classList.toggle('has-profile-photo4526',!!p.photo);
 if(p.photo){const img=document.createElement('img');img.src=p.photo;img.alt='';host.replaceChildren(img)}
 else if(v.icon==='initials')host.textContent=initials45([p.name,p.surname].filter(Boolean).join(' ')||p.nickname);
 else host.innerHTML=iconSvg45(v.icon);
}
function identityFields45(value,profile=false){
 const v=validIdentity45(value,profile),allowed=profile?profileIcons45:vehicleIcons45;
 return '<fieldset class="identity45"><legend>Icona e colore</legend><div class="identity-preview45" aria-hidden="true"></div><label>Icona<select name="identityIcon45">'+allowed.map(k=>'<option value="'+k+'" '+(k===v.icon?'selected':'')+'>'+(k==='auto'?'Automatica':k==='initials'?'Iniziali':icons45[k][0])+'</option>').join('')+'</select></label><label>Colore<select name="identityColor45">'+Object.entries(colors45).map(([k,n])=>'<option value="'+k+'" '+(k===v.color?'selected':'')+'>'+n+'</option>').join('')+'</select></label></fieldset>'
}
function bindIdentity45(d,profile=false,a={}){
 const f=d.querySelector('form'),host=f.querySelector('.identity-preview45');if(!host)return;
 const draw=()=>{const identity45={icon:f.elements.identityIcon45.value,color:f.elements.identityColor45.value};if(profile)paintProfileIdentity45(host,{name:f.elements.name?.value,identity45});else paintVehicleIdentity45(host,{...a,kind:f.elements.kind?.value||a.kind,alimentazione:f.elements.alimentazione?.value||a.alimentazione,identity45})};
 f.addEventListener('input',draw);draw()
}
const nameOf=id=>garageVehicleRead(id,'auto',{})?.modello||'Nessun veicolo';
function switchTo(id){
 if(!garageConfiguredVehicles().some(v=>v.id===id))return false;
 try{garageWrite('active',id);if(garageRead('active','')!==id)throw Error('Selezione non salvata')}catch{alert('Impossibile selezionare il veicolo. I dati restano salvati.');return false}
 location.reload();return true;
}
function registerVehicles4518(ids){
 const next=[...garageVehicles,...ids.map(id=>({id}))];
 garageWrite('vehicles',next);garageVehicles=next;
}
function addVehicle4518(auto){
 const id=garageId(),key=garageKey('auto',id);
 try{localStorage.setItem(key,JSON.stringify(auto));registerVehicles4518([id])}catch(e){localStorage.removeItem(key);throw e}
 return id;
}
function dialog(title,html,action){const d=document.createElement('dialog');d.innerHTML='<h2>'+esc(title)+'</h2><form>'+html+'<div class="actions"><button class="primary" type="submit">Salva</button><button class="secondary" type="button" data-close>Annulla</button></div></form>';document.body.append(d);d.querySelector('[data-close]').onclick=()=>d.close();d.addEventListener('close',()=>d.remove());d.querySelector('form').onsubmit=async e=>{e.preventDefault();try{await action(Object.fromEntries(new FormData(e.target)));d.close()}catch(err){alert(err.message||'Salvataggio non riuscito')}};d.showModal();return d}
function setup(add=false){const a=add?{}:get('auto',{}),p=garageRead('profile',{}),first=!add&&!a.modello;const editor=dialog(add?'Aggiungi veicolo':a.modello?'Modifica veicolo':'Configurazione iniziale · 1 di 2',(first?'<label>Nome utente (facoltativo)<input name="user" maxlength="60" value="'+esc(p.name||'')+'"></label>':'')+'<label>Marca e modello<input name="modello" required maxlength="100" value="'+esc(a.modello||'')+'"></label><label>Tipologia<select name="kind">'+select(types,a.kind||'Auto')+'</select></label><label>Anno<input name="anno" type="number" min="1886" max="2100" value="'+esc(a.anno||'')+'"></label><label>Alimentazione<select name="alimentazione">'+select(fuels,a.alimentazione||'Benzina')+'</select></label>'+identityFields45(a.identity45),async v=>{const {user,identityIcon45,identityColor45,...auto}=v;auto.identity45=validIdentity45({icon:identityIcon45,color:identityColor45});auto.modello=auto.modello.trim();if(!auto.modello)throw Error('Inserisci marca e modello');if(add||first)await window.checkCapacity33(garageConfiguredVehicles().length,1,window.myDriveBasePlan);if(first&&typeof user==='string')garageWrite('profile',{...p,name:user.trim()});if(add){const id=addVehicle4518(auto);if(!switchTo(id)){draw();notify('Veicolo salvato. Selezionalo dal garage.');}}else{if(!set('auto',{...a,...auto}))throw Error('Salvataggio non riuscito');refresh();draw();if(!a.modello)setTimeout(()=>plateEditor(true),0)}});bindIdentity45(editor,false,a)}
const bar=document.createElement('section');bar.className='mg-switch';bar.innerHTML='<button type="button" class="mg-vehicle-trigger" aria-haspopup="dialog"><span class="mg-vicon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8" /><path d="M7 14h.01" /><path d="M17 14h.01" /><rect width="18" height="8" x="3" y="10" rx="2" /><path d="M5 18v2" /><path d="M19 18v2" /></svg></span><span class="mg-vcopy"><small>Veicolo attivo</small><b class="mg-vname"></b></span><svg class="mg-vchevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></button><div class="actions"><button type="button" class="secondary" id="mgAdd"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg><span>Aggiungi</span></button><button type="button" class="secondary" id="mgEdit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /><path d="m15 5 4 4" /></svg><span>Configura</span></button><button type="button" class="secondary" id="mgFavorite" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" /></svg><span>Preferito</span></button></div>';garageIntro172.after(bar);
const garageCount4614=document.createElement('small');garageCount4614.className='garage-count4614';garageIntro172.append(garageCount4614);
const garageMenuTitle4614=document.createElement('h2');garageMenuTitle4614.className='garage-menu-title4614';garageMenuTitle4614.textContent='Gestione veicolo';$('menu').before(garageMenuTitle4614);
const dataTools4614=garageView172.querySelector('.data-tools');if(dataTools4614){const fold=document.createElement('details');fold.className='garage-data4614';const summary=document.createElement('summary');summary.textContent='Backup e ripristino';dataTools4614.before(fold);fold.append(summary,dataTools4614)}
const compact=document.createElement('div');compact.className='mg-home-switch';compact.innerHTML='<button type="button" class="mg-vehicle-trigger" aria-haspopup="dialog"><span class="mg-vicon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8" /><path d="M7 14h.01" /><path d="M17 14h.01" /><rect width="18" height="8" x="3" y="10" rx="2" /><path d="M5 18v2" /><path d="M19 18v2" /></svg></span><span class="mg-vcopy"><small>Veicolo attivo</small><b class="mg-vname"></b></span><svg class="mg-vchevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></button>';
document.querySelector('#greeting1731').after(compact);
const welcome=document.createElement('section');welcome.className='mg-welcome';welcome.innerHTML='<h2>Benvenuto in myDriveBase</h2><p class="muted">Configura il tuo primo veicolo oppure importa un backup.</p><div class="actions"><button type="button" class="primary" id="mgStart">Configura veicolo</button><button type="button" class="secondary" id="mgImport">Importa backup</button></div>';
compact.after(welcome);
compact.querySelector('.mg-vehicle-trigger').onclick=()=>vehiclePicker();
// Keep the existing selector, photo editor and vehicle data in one card.
function arrangeHome4521(){
 const hero=document.querySelector('#home .hero'),row=hero.querySelector('.vehicle-top421');
 hero.classList.add('homeVehicle4521');row.querySelector('.tag').hidden=true;
 // Retain legacy refresh targets, but render identity only once in the selector.
 hero.querySelector('h1').hidden=true;hero.querySelector('.muted').hidden=true;
 row.prepend(compact);welcome.after(hero);
 const quick=document.createElement('div');quick.className='home-quick4521';
 hero.after(quick);quick.append($('topNotice179'),$('parkingHome1610'));
}
arrangeHome4521();

welcome.querySelector('#mgStart').onclick=()=>garageConfiguredVehicles().length?vehiclePicker():setup();
welcome.querySelector('#mgImport').onclick=()=>$('backupFile').click();
function vehiclePicker(){
 const d=document.createElement('dialog');d.className='mg-vehicle-sheet';d.setAttribute('aria-labelledby','mgPickerTitle');
 d.innerHTML='<div class="mg-sheet-head"><h2 id="mgPickerTitle">Scegli veicolo</h2><button type="button" class="secondary mg-sheet-close" aria-label="Chiudi">×</button></div><div class="mg-vehicle-list"></div><button type="button" class="primary mg-sheet-add">+ Aggiungi veicolo</button>';
 const list=d.querySelector('.mg-vehicle-list'),favorite=garageRead('favorite','');
 for(const v of [...garageConfiguredVehicles()].sort((a,b)=>Number(b.id===garageActive)-Number(a.id===garageActive)||Number(b.id===favorite)-Number(a.id===favorite))){const a=garageVehicleRead(v.id,'auto',{})||{},active=v.id===garageActive,b=document.createElement('button');b.type='button';b.className='mg-vehicle-option';b.setAttribute('aria-pressed',String(active));b.innerHTML='<span class="mg-vicon" aria-hidden="true">'+iconSvg45(vehicleIcon45(a))+'</span><span class="mg-vcopy"><b>'+esc(nameOf(v.id))+'</b><small>'+esc([a.anno,a.alimentazione,v.id===favorite?'Preferito':''].filter(Boolean).join(' · ')||'Da configurare')+'</small></span><span class="mg-vcheck" aria-hidden="true">'+(active?'✓':'›')+'</span>';paintVehicleIdentity45(b.querySelector('.mg-vicon'),a);if(v.id===favorite){const star=document.createElement('span');star.className='favorite45';star.textContent='★';star.setAttribute('aria-label','Preferito');b.querySelector('.mg-vcopy b').append(star)}b.onclick=()=>{d.close();if(!active)switchTo(v.id)};list.append(b)}
 if(!list.children.length){const empty=document.createElement('p');empty.className='muted';empty.textContent='Nessun veicolo configurato.';list.append(empty)}d.querySelector('.mg-sheet-close').onclick=()=>d.close();d.querySelector('.mg-sheet-add').onclick=()=>{d.close();setup(garageConfiguredVehicles().length>0)};d.addEventListener('close',()=>d.remove(),{once:true});d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});document.body.append(d);d.showModal();
}
function draw(){
 const cars=garageConfiguredVehicles(),count=cars.length;
 const configured=cars.some(v=>v.id===garageActive);
 $('home').classList.toggle('no-vehicle4532',!configured);
 welcome.querySelector('h2').textContent=count?'Seleziona un veicolo':'Benvenuto in myDriveBase';
 welcome.querySelector('p').textContent=count?'Scegli un veicolo già registrato nel garage.':'Configura il tuo primo veicolo oppure importa un backup.';
 welcome.querySelector('#mgStart').textContent=count?'Scegli veicolo':'Configura veicolo';
 garageCount4614.textContent=count===1?'1 veicolo registrato':count+' veicoli registrati';garageMenuTitle4614.hidden=!configured;for(const host of [bar,compact]){const button=host.querySelector('.mg-vehicle-trigger');const name=button.querySelector('.mg-vname');name.textContent=nameOf(garageActive);const auto=get('auto',{}),fav=garageRead('favorite','')===garageActive;if(fav){const star=document.createElement('span');star.className='favorite45';star.setAttribute('aria-label','Preferito');star.textContent='★';name.append(star)}let meta=button.querySelector('.mg-vmeta4614');if(!meta){meta=document.createElement('small');meta.className='mg-vmeta4614';name.after(meta)}meta.textContent=[auto.anno,auto.alimentazione].filter(Boolean).join(' · ');meta.hidden=!meta.textContent;paintVehicleIdentity45(button.querySelector('.mg-vicon'),get('auto',{}));button.setAttribute('aria-label','Veicolo attivo: '+nameOf(garageActive)+'. Cambia veicolo')}bar.querySelector('.mg-vehicle-trigger').hidden=!configured;compact.hidden=!configured;welcome.hidden=configured;document.querySelector('#home .hero').hidden=!configured;bar.querySelector('#mgEdit span').textContent=configured?'Modifica':count?'Scegli veicolo':'Configura';$('menu').hidden=!configured;const fav=garageRead('favorite','')===garageActive;bar.querySelector('#mgFavorite').setAttribute('aria-pressed',String(fav));bar.querySelector('#mgFavorite span').textContent=fav?'Preferito':'Imposta preferito';bar.querySelector('#mgFavorite').disabled=false;bar.querySelector('#mgAdd').hidden=!configured;bar.querySelector('#mgFavorite').hidden=!configured;updateGreeting1731();renderPlate()}
bar.querySelector('.mg-vehicle-trigger').onclick=()=>vehiclePicker();bar.querySelector('#mgAdd').onclick=()=>setup(true);bar.querySelector('#mgEdit').onclick=()=>{const cars=garageConfiguredVehicles();if(cars.length&&!cars.some(v=>v.id===garageActive))vehiclePicker();else setup()};bar.querySelector('#mgFavorite').onclick=()=>{const selected=garageRead('favorite','')===garageActive;try{garageWrite('favorite',selected?'':garageActive)}catch{notify('Preferenza non salvata. Verifica lo spazio disponibile.');return}draw();notify(selected?'Veicolo rimosso dai preferiti':'Veicolo preferito salvato')};
function plateSvg(p){const w=p.style==='USA'||p.style==='Due righe'?300:520,h=w===300?160:110,eu=['Italia','Europa'].includes(p.style),bg=p.style==='Regno Unito'?'#f5ce35':'#fafafa';return '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="Targa digitale" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="'+(w-4)+'" height="'+(h-4)+'" rx="8" fill="'+bg+'" stroke="#888" stroke-width="3"/>'+(eu?'<rect x="4" y="4" width="45" height="'+(h-8)+'" rx="3" fill="#1748a0"/><text x="26" y="30" fill="#ffdf46" text-anchor="middle" font-size="18">✦</text><text x="26" y="85" fill="white" text-anchor="middle" font-size="22">'+esc(p.country||'I')+'</text>':'')+(p.style==='Italia'?'<rect x="471" y="4" width="45" height="102" rx="3" fill="#1748a0"/><text x="494" y="30" fill="#ffdf46" text-anchor="middle" font-size="15">'+esc(p.year||'')+'</text><text x="494" y="85" fill="white" text-anchor="middle" font-size="15">'+esc(p.province||'')+'</text>':'')+(p.style==='USA'?'<text x="150" y="32" text-anchor="middle" fill="#24416c" font-size="21">'+esc(p.country||'USA')+'</text>':'')+'<text x="'+(w/2+(p.style==='Europa'?20:0))+'" y="'+(w===300?100:74)+'" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="'+Math.min(w===300?42:56,(w-(eu?100:25))/(Math.max(p.number.length,1)*.65))+'" fill="#111">'+esc(p.number)+'</text></svg>'}
function renderPlate(){
 const old=$('plateBox');if(!old)return;
 let b=$('mgPlate');if(!b){b=document.createElement('div');b.id='mgPlate';old.after(b)}
 const raw=get('auto',{})?.digitalPlate,p=raw&&typeof raw.number==='string'&&raw.number.trim()?raw:null,photo=get('plate',null);
 old.hidden=true; // The legacy file input remains available, but its duplicate controls are not displayed.
 b.innerHTML=p?plateSvg(p)+'<small>Rappresentazione digitale</small>':'';b.classList.toggle('has-plate4521',!!(p||photo));
 if(!p&&photo){const img=document.createElement('img');img.src=photo;img.alt='Foto della targa';img.className='mgPlatePhoto438';b.append(img)}
 const button=document.createElement('button');button.type='button';button.className='secondary plate-edit4521';button.setAttribute('aria-label',p||photo?'Gestisci targa':'Aggiungi targa');
 if(p||photo)button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /><path d="m15 5 4 4" /></svg>';else button.textContent='Aggiungi targa';
 button.onclick=()=>managePlate438();b.append(button);
}
function managePlate438(){
 const a=get('auto',{}),digital=!!a.digitalPlate?.number,photo=!!get('plate',null),d=document.createElement('dialog');d.className='plateManage438';
 d.innerHTML='<h2>Gestisci targa</h2><p class="muted">Scegli come rappresentare la targa del tuo veicolo.</p><div class="photo-options"><button type="button" class="primary" data-digital>'+ (digital?'Modifica targa digitale':'Crea targa digitale')+'</button><button type="button" class="secondary" data-photo>'+(photo?'Cambia foto della targa':'Aggiungi foto della targa')+'</button>'+(digital?'<button type="button" class="secondary" data-remove-digital>Rimuovi targa digitale</button>':'')+(photo?'<button type="button" class="secondary danger" data-remove-photo>Rimuovi foto</button>':'')+'<button type="button" class="secondary" data-close>Chiudi</button></div>';
 document.body.append(d);d.addEventListener('close',()=>d.remove(),{once:true});
 d.querySelector('[data-digital]').onclick=()=>{d.close();plateEditor(false)};
 d.querySelector('[data-photo]').onclick=()=>{d.close();$('plate').click()};
 const removeDigital=d.querySelector('[data-remove-digital]');if(removeDigital)removeDigital.onclick=()=>{if(confirm('Rimuovere la rappresentazione digitale? La foto eventualmente salvata resterà disponibile.')){const next={...get('auto',{})};delete next.digitalPlate;if(set('auto',next)){d.close();renderPlate();notify('Targa digitale rimossa')}}};
 const removePhoto=d.querySelector('[data-remove-photo]');if(removePhoto)removePhoto.onclick=()=>{if(confirm('Rimuovere la foto della targa?')&&set('plate',null)){d.close();showPhoto('plate');renderPlate();notify('Foto rimossa')}};
 d.querySelector('[data-close]').onclick=()=>d.close();d.showModal();
}
function plateEditor(first=false){const a=get('auto',{}),p=a.digitalPlate||{};const editor=dialog(first?'Configurazione iniziale · 2 di 2':'Targa digitale','<label>Formato<select name="style">'+select(['Italia','Europa','USA','Regno Unito','Due righe','Personalizzata'],p.style||'Italia')+'</select></label><label>Numero<input name="number" maxlength="14" required value="'+esc(p.number||'')+'"></label><label>Paese / Stato<input name="country" maxlength="20" value="'+esc(p.country||'I')+'"></label><label>Anno (facoltativo)<input name="year" maxlength="2" value="'+esc(p.year||'')+'"></label><label>Provincia (facoltativa)<input name="province" maxlength="3" value="'+esc(p.province||'')+'"></label><div id="mgPreview"></div>',v=>{v.number=v.number.trim().toUpperCase();if(!v.number||!set('auto',{...a,digitalPlate:v}))throw Error('Targa non salvata');renderPlate()});if(first)editor.querySelector('[data-close]').textContent='Salta per ora';const f=editor.querySelector('form');if(f){const preview=()=>{const v=Object.fromEntries(new FormData(f));v.number=v.number.toUpperCase();f.querySelector('#mgPreview').innerHTML=plateSvg(v)};f.addEventListener('input',preview);preview()}}
const greetingBase4526=updateGreeting1731;
updateGreeting1731=function(){
 const g=$('greeting1731');if(!g)return;
 const p=normalizeProfile4526(garageRead('profile',{})),text=profileGreeting4526(p);
 // Reset only when changing avatar mode; let the original time icon keep its behavior.
 if(g.dataset.profileAvatar4526!==String(p.homeAvatar))g.dataset.label='';
 greetingBase4526();g.dataset.profileAvatar4526=String(p.homeAvatar);
 let icon=g.querySelector('.greeting-icon1733');const label=g.querySelector('span:last-child');
 if(label)label.textContent=text;
 if(p.homeAvatar&&icon){
  icon.classList.add('mg-profile-avatar','home-profile-avatar4526');paintProfileIdentity45(icon,p);
 }
};
const originalRefresh=refresh;refresh=function(){originalRefresh();draw();const electric=get('auto',{})?.alimentazione==='Elettrico';if(electric)document.querySelector('#dashboard .range1712')?.setAttribute('hidden','')};
function decorateSettings4519(){const shell=$('content').querySelector('.settings-shell');if(!shell||shell.dataset.layout34)return;const intro=shell.querySelector('.settings-intro');const profile=document.createElement('section');profile.className='setting-group mg-profile21';
 profile.innerHTML='<h2>Profilo</h2><button type="button" class="mg-profile-row profile-entry4526" aria-label="Apri il tuo profilo"><span class="mg-profile-avatar" aria-hidden="true"></span><span class="mg-profile-copy"><b></b><small></small></span><span class="settings-arrow34" aria-hidden="true">›</span></button>';
 const paint=()=>paintProfileEntry4526(profile);paint();shell.prepend(profile);const garageGroup=[...shell.children].find(g=>g.querySelector('h2')?.textContent==='Ordine del garage'||g.querySelector('h2')?.textContent==='Garage'||g.querySelector('h2')?.textContent==='Il mio garage');const dataGroup=[...shell.children].find(g=>g.querySelector('h2')?.textContent==='Dati e sicurezza');const add=document.createElement('button');add.type='button';add.className='setting-row setting-action';add.innerHTML='<span>Aggiungi veicolo<small>Configura un nuovo veicolo</small></span><span>›</span>';add.onclick=()=>setup(garageConfiguredVehicles().length>0);if(garageGroup)garageGroup.append(add);else profile.after(add);const backup=document.createElement('button');backup.type='button';backup.className='setting-row setting-action';backup.innerHTML='<span>Backup garage completo<small>Esporta tutti i veicoli e i relativi dati</small></span><span>›</span>';backup.onclick=chooseBackup12;const dataOnly=document.createElement('button');dataOnly.type='button';dataOnly.className='setting-row setting-action';dataOnly.innerHTML='<span>Backup soli dati del veicolo<small>Esclude i file allegati; utile per archivi grandi</small></span><span>›</span>';dataOnly.onclick=()=>{try{saveDataOnly451()}catch(e){alert(e.message)}};if(dataGroup)dataGroup.append(backup,dataOnly);else shell.append(backup,dataOnly);if(intro)intro.remove();settingsLayout34(shell);
 window.mountAccount15(shell.querySelector('.profile-page4526'));
 privacyCenter(dataGroup);shell.querySelector('#privacyBackup11')?.remove();
 window.renderPush14();window.renderTestingFeedback?.();return shell;}
let openingSettings4519=false;
const originalOpen=openSection;openSection=function(i,h=false){const entering=currentSection!==i;openingSettings4519=i===6;try{originalOpen(i,h)}finally{openingSettings4519=false}const c=$('content');if(i===6)decorateSettings4519();if(i===11){const rows=garageVehicles.map(v=>{const {total,costKm}=vehicleComparison4531(garageVehicleRead(v.id,'records',[]));return '<p>'+esc(nameOf(v.id))+' · '+euro14(total)+' · '+(costKm!==null?euro14(costKm)+'/km indicativi':'km insufficienti')+'</p>'});c.append(card178('Confronto veicoli',rows.join('')+'<small>Totali registrati; costo/km indicativo sul periodo delle letture.</small>'));const a=get('auto',{}),b=card178('Svalutazione stimata','<label>Prezzo acquisto (€)<input type="number" min="0" step="0.01" value="'+esc(a.purchase??'')+'"></label><label>Valore attuale stimato (€)<input type="number" min="0" step="0.01" value="'+esc(a.currentValue??'')+'"></label><button class="secondary">Salva stima</button><p></p>');const [x,y]=b.querySelectorAll('input');const calc=()=>b.querySelector('p').textContent=x.value!==''&&y.value!==''?'Variazione di valore: '+euro14(+y.value-+x.value):'Inserisci entrambi i valori';b.querySelector('button').onclick=()=>{if(x.validity.valid&&y.validity.valid&&x.value!==''&&y.value!==''){if(set('auto',{...get('auto',{}),purchase:+x.value,currentValue:+y.value})){calc();notify('Stima salvata')}}};calc();c.append(b)}if(i===3&&get('auto',{})?.alimentazione==='Elettrico'){c.querySelectorAll('label').forEach(l=>{if(l.firstChild?.nodeType===3&&l.firstChild.textContent.trim()==='Litri')l.firstChild.textContent='Energia (kWh)'});c.querySelectorAll('option').forEach(o=>{if(o.value==='fuel')o.textContent='Ricarica'});c.querySelectorAll('.metric b,.recordcard p,.metric small').forEach(n=>{n.textContent=n.textContent.replace(/L\/100 km/g,'kWh/100 km').replace(/ L(?= ·|$)/g,' kWh').replace(/carburante/gi,'energia').replace(/rifornimenti/gi,'ricariche')})}};
const garageOpen451=openSection;openSection=function(i,h=false){if(!Number.isInteger(i)||(i!==20&&!Array.isArray(sections[i])))return;const entering=currentSection!==i;if(entering&&!h&&!returningMenu4531)rememberOrigin4531(i,currentSection,menuOrigins4531);const result=garageOpen451(i,h);
 if(entering&&!h&&[14,15].includes(i)&&history.state?.mygarage===i){
  history.replaceState({...history.state,origin4532:backTarget4531(i,menuOrigins4531)},'');
 }
 applyScreen451(currentSection);if([14,15].includes(currentSection))$('back').textContent=menuBackLabel4531(currentSection);if(entering){const main=document.querySelector('main');main.scrollTop=0;window.scrollTo(0,0)}if(currentSection===i)animateScreen(i===20?garageView172:entering?$('detail'):$('content'),entering?'screen-in':'content-in');return result};
const garageHome451=showHome;showHome=function(){const result=garageHome451();applyScreen451(null);animateScreen($('home'),'screen-back');return result};
async function readDocs(id){return new Promise((resolve,reject)=>{const req=indexedDB.open(GARAGE_DOC_PREFIX+id,1);req.onupgradeneeded=()=>req.result.createObjectStore('docs',{keyPath:'id'});req.onerror=()=>reject(req.error);req.onsuccess=()=>{const db=req.result,tx=db.transaction('docs','readonly'),q=tx.objectStore('docs').getAll();q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error);tx.oncomplete=()=>db.close()}})}
function passwordDialog12(create){return new Promise(resolve=>{const d=document.createElement('dialog');d.innerHTML='<form method="dialog"><h2>'+(create?'Proteggi il file da esportare':'Sblocca il backup')+'</h2><p class="muted">'+(create?'Questa password serve solo per aprire il file esportato. Usa almeno 12 caratteri e conservala. Per salvare nel cloud puoi annullare.':'Inserisci la password del file.')+'</p><label>Password<input type="password" id="backupPassword12" required maxlength="1024" autocomplete="'+(create?'new-password':'off')+'"></label>'+(create?'<label>Conferma password<input type="password" id="backupConfirm12" required maxlength="1024" autocomplete="new-password"></label>':'')+'<p role="status" id="backupError12"></p><div class="actions"><button type="button" class="secondary">Annulla</button><button type="submit" class="primary">Continua</button></div></form>';document.body.append(d);let result=null;d.querySelector('button[type=button]').onclick=()=>d.close();d.querySelector('form').onsubmit=e=>{e.preventDefault();const p=d.querySelector('#backupPassword12').value;if(create&&(Array.from(p).length<12||p!==d.querySelector('#backupConfirm12').value)){d.querySelector('#backupError12').textContent='Usa almeno 12 caratteri e conferma la stessa password.';return}result=p;d.close()};d.addEventListener('close',()=>{d.remove();resolve(result)},{once:true});d.showModal()})}
let backupBusy12=false;
async function chooseBackup12(){if(backupBusy12)return;backupBusy12=true;try{const d=document.createElement('dialog');d.innerHTML='<h2>Backup garage</h2><p class="muted">Scegli come salvare tutti i veicoli e i documenti.</p><div class="actions"><button class="primary" data-mode="protected">Protetto con password</button><button class="secondary" data-mode="plain">Standard (in chiaro)</button><button class="secondary" data-mode="cancel">Annulla</button></div>';document.body.append(d);const mode=await new Promise(resolve=>{d.querySelectorAll('button').forEach(b=>b.onclick=()=>d.close(b.dataset.mode));d.addEventListener('close',()=>{const v=d.returnValue;d.remove();resolve(v)},{once:true});d.showModal()});if(mode==='protected'){if(!MG_BACKUP_CRYPTO.available())throw Error('Cifratura non disponibile');const p=await passwordDialog12(true);if(p!==null)await exportAll(p)}else if(mode==='plain'&&confirm('Il file sarà leggibile senza password. Continuare?'))await exportAll()}catch(e){alert(e.message)}finally{backupBusy12=false}}

/* Dev 11: privacy tools scoped exclusively to the Dev installation. */
const privacyPrefix=GARAGE_PREFIX, privacyDbPrefix=GARAGE_DOC_PREFIX;
let privacyBusy=false;
function privacyLocalKeys(){return Object.keys(localStorage).filter(k=>k.startsWith(privacyPrefix))}
async function privacyDbIds(){
 const ids=new Set(garageVehicles.map(v=>v.id));
 for(const k of privacyLocalKeys()){const m=k.slice(privacyPrefix.length).match(/^vehicle:([a-zA-Z0-9-]+):/);if(m)ids.add(m[1])}
 if(typeof indexedDB.databases==='function'){for(const d of await indexedDB.databases()){if(d.name?.startsWith(privacyDbPrefix))ids.add(d.name.slice(privacyDbPrefix.length))}}
 return [...ids];
}
async function privacyExport(){
 if(privacyBusy)return;privacyBusy=true;
 try{
  const local={};for(const k of privacyLocalKeys()){if(!['pushConfig','pushSync','pushTestUntil'].includes(k.slice(privacyPrefix.length))){try{local[k.slice(privacyPrefix.length)]=JSON.parse(localStorage.getItem(k))}catch{local[k.slice(privacyPrefix.length)]=localStorage.getItem(k)}}}
  const documents=[];for(const id of await privacyDbIds())documents.push({vehicleId:id,docs:await Promise.all((await readDocs(id)).map(encodeDoc16))});
  const payload=JSON.stringify({format:'myGarage-privacy-export',version:1,exportedAt:new Date().toISOString(),local,documents});
  if(new Blob([payload]).size>backupMax16)throw Error('Esportazione superiore a 100 MB. Esporta i documenti separatamente.');
  download14(payload,'myDriveBase-dati-personali-'+localDate()+'.json','application/json');notify('Esportazione preparata');
 }catch(e){alert('Esportazione non riuscita: '+(e.message||''))}finally{privacyBusy=false}
}
function privacyDeleteDb(id){return new Promise((ok,no)=>{const req=indexedDB.deleteDatabase(privacyDbPrefix+id);req.onsuccess=()=>ok();req.onerror=()=>no(req.error||Error('Archivio non eliminato'));req.onblocked=()=>no(Error('Chiudi le altre schede di myDriveBase Dev e riprova.'))})}
async function privacyErase(){
 if(privacyBusy)return;
 if(!confirm('Eliminare tutti i veicoli, il profilo, le registrazioni e i documenti locali di questo account? Le push di questa versione saranno disattivate. L’account online resterà invariato. Questa operazione è irreversibile.'))return;
 if(prompt('Per confermare, digita ELIMINA')!=='ELIMINA')return;
 if(busy35){alert("Attendi la fine del salvataggio cloud.");return}
 session35=null;
 privacyBusy=true;
 try{
  if(typeof window.mygarageDisablePushForPrivacy!=='function')throw Error('Servizio push non pronto. Riapri l’app.');

  await window.stopAlerts24?.();
  await device36(null);
  await clear34();
  const ids=await privacyDbIds();
  if(db16){try{(await db16).close()}catch{}db16=undefined}
  for(const id of ids)await privacyDeleteDb(id);
  for(const k of privacyLocalKeys())localStorage.removeItem(k);
  pause37();
  alert('Dati locali di questo account rimossi. Eventuali vecchie iscrizioni push restano invariate. I file esportati e i dati eventualmente condivisi con servizi esterni non vengono cancellati da questa operazione.');
  location.reload();
 }catch(e){alert('Cancellazione non completata: '+(e.message||'errore')+'. Alcune operazioni potrebbero essere già state eseguite. Riprova.')}finally{privacyBusy=false}
}
function privacyCenter(host){if(!host)return;
 const shell=$('content').querySelector('.settings-shell')||$('content');
 if(shell.querySelector('#privacyCenter11'))return;
 const box=document.createElement('section');box.id='privacyCenter11';box.className='setting-group';
 box.innerHTML='<h2>Privacy e dati personali</h2><p class="muted">Plus salva automaticamente il garage nel cloud. Gestisci la copia dal profilo. Alcune funzioni facoltative comunicano con servizi esterni.</p><div class="actions"><a class="secondary" href="privacy.html" target="_blank" rel="noopener noreferrer">Informativa privacy (bozza)</a><button type="button" class="secondary" id="privacyPermissions11">Stato autorizzazioni</button><button type="button" class="secondary" id="privacyMaps11">Revoca mappe per tutti i veicoli</button><button type="button" class="secondary" id="privacyPush11">Disattiva notifiche push</button><button type="button" class="secondary" id="privacyExport11">Esporta dati personali</button><button type="button" class="secondary" id="privacyBackup11">Backup ripristinabile del garage</button><button type="button" class="secondary danger" id="privacyErase11">Elimina il garage da questo dispositivo</button><a class="secondary" href="privacy.html#cancellazione">Dati locali e account online</a></div><p class="muted" id="privacyStatus11" role="status"></p><p class="muted">Le autorizzazioni del sistema operativo si revocano dalle impostazioni di iOS, Android o del browser. L’esportazione dei dati personali è in chiaro; per il backup puoi scegliere la protezione con password.</p>';
 host.append(box);const status=box.querySelector('#privacyStatus11');
 box.querySelector('#privacyPermissions11').onclick=async()=>{let geo='Controlla nelle impostazioni del dispositivo';try{geo=(await navigator.permissions.query({name:'geolocation'})).state}catch{}const labels={granted:'consentita',denied:'negata',prompt:'da richiedere',default:'da richiedere'};status.textContent='Geolocalizzazione: '+(labels[geo]||geo)+' · Notifiche: '+('Notification'in window?(labels[Notification.permission]||Notification.permission):'non disponibili')};
 box.querySelector('#privacyMaps11').onclick=()=>{try{for(const k of privacyLocalKeys())if(k.endsWith(':parkingMapConsent168'))localStorage.setItem(k,'false');for(const v of garageVehicles)localStorage.setItem(garageKey('parkingMapConsent168',v.id),'false');status.textContent='Mappe interattive disattivate per tutti i veicoli. La posizione salvata resta sul dispositivo.'}catch(e){status.textContent='Revoca non completata.'}};
 box.querySelector('#privacyPush11').onclick=async()=>{
  try{await window.mygarageDisablePushForPrivacy();window.renderPush14();window.refreshAlerts24();alert('Push disattivate su questo dispositivo.')}
  catch{alert('Revoca non confermata. Riprova con una connessione attiva.')}
 };
 box.querySelector('#privacyExport11').onclick=privacyExport;
 box.querySelector('#privacyBackup11').onclick=chooseBackup12;
 box.querySelector('#privacyErase11').onclick=privacyErase;
}
function size25(bytes){
 const unit=bytes>=1048576?'MiB':bytes>=1024?'KiB':'B';
 return (bytes/(unit==='MiB'?1048576:unit==='KiB'?1024:1)).toLocaleString('it-IT',{maximumFractionDigits:2})+' '+unit;
}
function inventory25(rows){
 const bytes=rows.reduce((sum,r)=>sum+r.blob.size,0);
 return rows.length+' allegati · '+size25(bytes);
}
function capacity25(content){
 const box=document.createElement('section');box.className='settings-block36';
 const title=document.createElement('h3');title.textContent='Allegati del garage';
 const list=document.createElement('div');list.setAttribute('role','status');
 const button=document.createElement('button');button.type='button';button.className='secondary';button.textContent='Calcola spazio allegati';
 box.append(title,list,button);content.prepend(box);
 button.onclick=async()=>{
  button.disabled=true;list.textContent='Calcolo in corso…';
  try{
   const detail=document.createDocumentFragment();let count=0,total=0;
   for(const [index,v] of garageVehicles.entries()){
    const docs=await readDocs(v.id);
    if(!docs.length)continue;
    count+=docs.length;
    for(const doc of docs)total+=doc.blob.size;
    const line=document.createElement('p');line.className='muted';
    line.textContent=(garageVehicleRead(v.id,'auto',{})?.modello||'Veicolo '+(index+1))+' · '+inventory25(docs);
    detail.append(line);
   }
   const summary=document.createElement('strong');
   summary.textContent=count?count+' allegati in totale · '+size25(total):'Nessun allegato nel garage';
   list.replaceChildren(summary,detail);button.textContent='Ricalcola spazio';
  }catch{list.textContent='Calcolo non riuscito. Riprova.'}
  finally{button.disabled=false}
 };
}
async function loadBackup25(file){
 if(file.size>MG_BACKUP_CRYPTO.maxFile)throw Error('File oltre il limite di importazione');
 const value=JSON.parse(await file.text());
 if(value?.format!==MG_BACKUP_CRYPTO.FORMAT){
  if(file.size>backupMax16)throw Error('Backup non cifrato oltre 100 MiB');
  return value;
 }
 MG_BACKUP_CRYPTO.validate(value);
 const pw=await passwordDialog12(false);
 if(pw===null)return null;
 const plain=await MG_BACKUP_CRYPTO.decrypt(value,pw);
 if(new Blob([plain]).size>backupMax16)throw Error('Dati del backup oltre 100 MiB');
 return JSON.parse(plain);
}
async function exportAll(password=null){try{
 const payload=await buildFleet34();
download14(password?await MG_BACKUP_CRYPTO.encrypt(payload,password):payload,'myDriveBase-garage-'+localDate()+'.json','application/json');set('lastBackup',localDate());notify('Backup garage preparato')}catch(e){alert(e.message||'Backup non riuscito')}}
const vault34=GARAGE_PREFIX+'snapshots';
let job34=null,stop34=false;
function snapshots34(action,item){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open(vault34,1);
  req.onupgradeneeded=()=>req.result.createObjectStore('copies');
  req.onerror=()=>reject(req.error);
  req.onsuccess=()=>{
   const db=req.result;
   try{
    const tx=db.transaction('copies',action==='save'?'readwrite':'readonly'),store=tx.objectStore('copies');
    const q=action==='save'?store.put(item,item.time):action==='list'?store.getAllKeys():store.get(item);
    if(action==='save'){
     const list=store.getAllKeys();
     list.onsuccess=()=>{for(const key of list.result.slice(0,-2))store.delete(key)};
    }
    tx.oncomplete=()=>resolve(q.result);
    tx.onabort=()=>reject(tx.error||Error('Archivio non disponibile'));
   }catch(e){reject(e)}finally{db.close()}
  };
 });
}
async function clear34(){
 stop34=true;
 try{
  if(job34)await job34.catch(()=>{});
  await new Promise((resolve,reject)=>{
   const q=indexedDB.deleteDatabase(vault34);
   q.onerror=()=>reject(q.error);q.onsuccess=()=>resolve();
  });
  localStorage.removeItem(GARAGE_PREFIX+'auto34');
 }finally{stop34=false}
}
function run34(force=false){
 if(job34)return job34;
 if(stop34||privacyBusy||!garageRead('auto34',false))return Promise.resolve();
 job34=(async()=>{
  if(!garageConfiguredVehicles().length)throw Error('Configura prima un veicolo.');
  const latest=(await snapshots34('list')).at(-1);
  if(!force&&latest&&Date.now()-latest<86400000)return;
  const plan=await window.myDriveBasePlan();
  if(!plan.plus)throw Error('Backup automatico sospeso. È necessario Plus.');
  const payload=await buildFleet34();
  if(!stop34&&!privacyBusy&&garageRead('auto34',false))await snapshots34('save',{time:Date.now(),payload});
 })().finally(()=>{job34=null});
 return job34;
}
function auto34(){
 if(!document.hidden&&garageRead('auto34',false)&&garageConfiguredVehicles().length)
  run34().catch(()=>notify('Copia automatica non aggiornata. Controlla Backup locali nel profilo.'));
}
document.addEventListener('visibilitychange',auto34);
setTimeout(auto34,5000);
window.openBackups34=async function(m,plus){
 const button=(label,fn)=>{
  const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent=label;
  b.onclick=async()=>{
   if(m.body.inert)return;
   m.body.inert=true;m.status.textContent='Operazione in corso…';
   try{await fn();await draw()}
   catch(e){m.status.textContent=e.name==='QuotaExceededError'?'Spazio insufficiente. Le copie precedenti restano disponibili.':e.message||'Operazione non riuscita.'}
   finally{m.body.inert=false}
  };m.body.append(b);
 };
 const draw=async()=>{
  const times=await snapshots34('list'),on=garageRead('auto34',false);
  m.body.replaceChildren();
  const note=document.createElement('p');
  note.textContent='Con Plus, una copia ogni 24 ore all’apertura o al rientro nell’app. Conserviamo le ultime due, senza cifratura, solo qui. Includono garage, profilo e allegati. Per evitare perdite se elimini l’app, esporta una copia esterna.';
  m.body.append(note);
  m.status.textContent=times.length?'Per recuperare i dati usa il file esportato in Importa backup. I veicoli vengono aggiunti a quelli esistenti.':'Nessuna copia locale.';
  if(on)button('Disattiva copie automatiche',()=>garageWrite('auto34',false));
  else if(plus)button('Attiva copie automatiche',async()=>{
   garageWrite('auto34',true);
   try{await run34(true)}catch(e){garageWrite('auto34',false);throw e}
  });
  if(plus&&on)button('Crea copia ora',()=>run34(true));
  if(!plus)note.append(' Creazione non disponibile senza verifica Plus.');
  for(const time of times.reverse())button('Esporta file con password · '+new Date(time).toLocaleString('it-IT'),async()=>{
   const copy=await snapshots34('get',time);
   if(!copy)throw Error('Copia non più disponibile. Riapri il menu.');
   const pw=await passwordDialog12(true);
   if(!pw)return;
   const encrypted=await MG_BACKUP_CRYPTO.encrypt(copy.payload,pw);
   await download14(encrypted,'myDriveBase-copia-'+time+'.json','application/json');
  });
  if(times.length)button('Elimina copie locali',async()=>{if(confirm('Eliminare le copie automatiche e disattivarle? Il garage rimarrà invariato.'))await clear34()});
 };
 try{await draw()}catch{m.status.textContent='Archivio locale non disponibile.'}
};
async function buildFleet34(includeDocs=true){
 // Keep fleet exports within the same limits enforced by the importer.
 if(garageVehicles.length>50)throw Error('Il backup completo supporta fino a 50 veicoli. Esporta i veicoli singolarmente.');
 const vehicles=[];let estimate=0;for(const v of garageVehicles){const data=Object.fromEntries(keys.map(k=>[k,garageVehicleRead(v.id,k,k==='records'?[]:null)]));const rows=includeDocs?await readDocs(v.id):[];
 if(rows.length>1000)throw Error('Più di 1.000 allegati per veicolo. Esporta i dati e i volumi dei documenti separatamente per ogni veicolo.');
 estimate+=rows.reduce((n,r)=>n+4*Math.ceil(r.blob.size/3)+1024,0)+new Blob([JSON.stringify(data)]).size;if(estimate>80*1024*1024)throw Error('Garage grande: salva i dati e i volumi documenti separatamente per ogni veicolo.');const docs=[];for(const r of rows)docs.push(await encodeDoc16(r));vehicles.push({data,docs})}const payload=JSON.stringify({format:'myGarage-fleet',version:1,vehicles,profile:garageRead('profile',{})});if(new Blob([payload]).size>backupMax16)throw Error('Backup troppo grande');return payload;
}
async function writeDocs(id,docs){return new Promise((resolve,reject)=>{const req=indexedDB.open(GARAGE_DOC_PREFIX+id,1);req.onupgradeneeded=()=>req.result.createObjectStore('docs',{keyPath:'id'});req.onerror=()=>reject(req.error);req.onsuccess=()=>{const db=req.result,tx=db.transaction('docs','readwrite');for(const d of docs)tx.objectStore('docs').put(d);tx.oncomplete=()=>{db.close();resolve()};tx.onabort=tx.onerror=()=>{db.close();reject(tx.error)}}})}
let notice37='',session35=null,busy35=false,status35=null;
function message35(text){
 if(status35?.isConnected)status35.textContent=text;
 else notify(text);
}
let usage372=null;
async function cloudRead35(full=false){
 const result=await window.MG_AUTH_CLIENT.from('mdb_cloud35').select(full?'revision,modified,payload':'revision,modified').eq('user_id',MG_ACCOUNT_ID).maybeSingle();
 if(result.error)throw Error('Cloud non raggiungibile. Verifica la connessione e riprova.');
 if(full&&result.data)usage372={revision:result.data.revision,bytes:new Blob([result.data.payload]).size};
 return result.data;
}
async function cloudSave35(expected,body,erase=false){
 if(!erase&&new Blob([body]).size>12582912)throw Error('Copia cifrata oltre 12 MiB. La copia precedente è invariata.');
 const {data,error}=await window.MG_AUTH_CLIENT.rpc('mdb_save35',{owner_id:MG_ACCOUNT_ID,expected,body,erase});
 if(error?.message?.includes('cloud_conflict')){
  session35=null;
  throw Error('Copia modificata da un altro dispositivo. Salvataggio sospeso. Riapri Cloud e verifica le copie.');
 }
 if(error||!data)throw Error('Operazione cloud non confermata. Riapri Cloud e controlla la data.');
 usage372=erase?null:{revision:data,bytes:new Blob([body]).size};
 return data;
}
async function cloudPayload35(docs){
 const fleet=JSON.parse(await buildFleet34(docs));
 const favorite=fleet.vehicles[garageVehicles.findIndex(v=>v.id===garageRead('favorite',''))];
 for(const v of fleet.vehicles)v.data.parking165=null;
 const meaningful=fleet.vehicles.filter(v=>v.data.auto?.modello||v.data.records?.length||v.docs.length||v.data.smart170?.length||v.data.car||v.data.plate);
 if(meaningful.length)fleet.vehicles=meaningful;
 return JSON.stringify({...fleet,includeDocs:docs,favoriteIndex:fleet.vehicles.indexOf(favorite)});
}
async function upload35(session,force){
 const plain=await cloudPayload35(session.docs);
 if(!force&&plain===session.previous)return;
 if(!force&&empty37()&&JSON.parse(session.previous).vehicles.some(v=>v.data.auto?.modello))throw Error('Garage vuoto. Copia precedente conservata.');
 const encrypted=await MG_BACKUP_CRYPTO.encrypt(plain,session.password);
 if(privacyBusy||(!force&&session!==session35))return;
 session.revision=await cloudSave35(session.revision,session.managed?JSON.stringify({...JSON.parse(encrypted),account37:true}):encrypted);
 session.previous=plain;
 await remember37(session);
 notice37='';session35=session;
 message35('Copia aggiornata · '+new Date().toLocaleString('it-IT'));
}
function device36(value){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open(GARAGE_PREFIX+'trusted36',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('local');
  req.onerror=()=>reject(req.error);
  req.onsuccess=()=>{
   const db=req.result;
   try{
    const tx=db.transaction('local',value===undefined?'readonly':'readwrite'),store=tx.objectStore('local');
    const q=value===undefined?store.get('unlock'):value===null?store.clear():store.put(value,'unlock');
    tx.oncomplete=()=>resolve(q.result);
    tx.onabort=()=>reject(tx.error||Error('Sblocco automatico non disponibile.'));
   }catch(e){reject(e)}finally{db.close()}
  };
 });
}
async function key37(){
 const {data,error}=await window.MG_AUTH_CLIENT.rpc('mdb_key36',{owner_id:MG_ACCOUNT_ID});
 if(error||!data)throw Error('Impossibile collegare il cloud a questo account.');
 return data;
}
function state37(){return garageRead('cloud37',{})||{}}
function pause37(){
 session35=null;
 garageWrite('cloud37',{paused:true});
}
async function remember37(s){
 garageWrite('cloud37',{revision:s.revision});
 session35=s;
 await device36(null);
}
function empty37(){
 return !garageConfiguredVehicles().length&&!profilePatch27(garageRead('profile',{}))&&!records().length;
}
async function readSession37(row,manual){
 const envelope=JSON.parse(row.payload);
 const managed=envelope.account37===true;
 if(!managed&&!manual)return null;
 if(!managed&&!confirm('Convertire la vecchia copia al cloud dell’account? Dopo la conversione basterà il login e la chiave sarà gestita da Supabase.'))return null;
 const password=managed?await key37():await passwordDialog12(false);
 if(!password)return null;
 const previous=await MG_BACKUP_CRYPTO.decrypt(envelope,password);
 const fleet=JSON.parse(previous);
 if(fleet.format!=='myGarage-fleet'||fleet.version!==1||!Array.isArray(fleet.vehicles))throw Error('Copia non riconosciuta.');
 const s={managed:true,password:managed?password:await key37(),previous,revision:row.revision,docs:!!fleet.includeDocs};
 if(!managed){
  const encrypted=JSON.parse(await MG_BACKUP_CRYPTO.encrypt(previous,s.password));
  s.revision=await cloudSave35(s.revision,JSON.stringify({...encrypted,account37:true}));
 }
 return s;
}

async function sync37(){
 if(busy35||privacyBusy||document.hidden||!navigator.onLine||state37().paused)return;
 busy35=true;
 try{
  const plan=await window.myDriveBasePlan();
  if(!plan.plus){session35=null;return}
  const known=state37();
  const row=await cloudRead35(!session35);
  if(!row){
   if(known.revision){pause37();return}
   if(empty37())return;
   await upload35({managed:true,password:await key37(),revision:null,docs:false},true);
   return;
  }
  if(session35?.revision===row.revision){
   await upload35(session35,false);return;
  }
  session35=null;
  const s=await readSession37(row.payload?row:await cloudRead35(true),false);
  if(!s){notice37='Sblocca una volta la vecchia copia dal profilo.';return}
  const local=await cloudPayload35(s.docs);
  if(local===s.previous){await remember37(s);return}
  if(!known.revision&&empty37()){
   const fleet=JSON.parse(s.previous);
   if(!fleet.vehicles.some(v=>v.data.auto?.modello||v.data.records?.length)&&!profilePatch27(fleet.profile))return;
   s.before37=local;
   await importFleet35(new Blob([s.previous]),true,s);
   return;
  }
  if(known.revision===row.revision&&!empty37()){
   session35=s;await upload35(s,false);return;
  }
  notice37='Dati diversi su due dispositivi. Controlla Cloud nel profilo.';
 }catch(e){notice37=e.message||'Riproveremo quando torni online.'}
 finally{
  busy35=false;
  if(session35&&notice37==='Sblocca una volta la vecchia copia dal profilo.')notice37='';
  if(notice37&&notice37!==sync37.shown){message35(notice37);sync37.shown=notice37}
 }
}
let delay37;
document.addEventListener('change',()=>{clearTimeout(delay37);delay37=setTimeout(sync37,3500)});
setInterval(sync37,60000);
window.addEventListener('online',sync37);
document.addEventListener('visibilitychange',sync37);
setTimeout(sync37,1200);
window.openCloud35=async m=>{
 status35=m.status;
 const node=(tag,text,host=m.body)=>{
  const el=document.createElement(tag);el.textContent=text;host.append(el);return el;
 };
 m.body.style.cssText='display:grid;gap:12px';
 m.status.setAttribute('aria-live','polite');
 m.body.before(m.status);
 const draw=async()=>{
  m.body.replaceChildren();
  m.status.textContent='Collegamento…';
  let row;
  try{row=await cloudRead35();if(row&&usage372?.revision!==row.revision)row=await cloudRead35(true)}
  catch{m.status.textContent='Offline · dati salvati sul dispositivo';node('button','Riprova').onclick=draw;return}
  if(!m.d.isConnected)return;
  const active=row&&session35?.revision===row.revision?session35:null;
  const when=row?new Date(row.modified).toLocaleString('it-IT',{dateStyle:'short',timeStyle:'short'}):'';
  const plus=await window.myDriveBasePlan().then(p=>p.plus).catch(()=>null);
  const paused=state37().paused;
  m.status.textContent=paused?'Sospeso su questo dispositivo':plus===null?'Verifica del piano non disponibile':plus?'Cloud automatico · Plus':'Cloud manuale · Free';
  node('p',row?'Ultima copia · '+when:plus&&!paused?'La prima copia verrà creata quando aggiungi i dati.':'Nessuna copia cloud.');
  const bytes=row?usage372.bytes:0;
  node('strong','Spazio cloud · '+size25(bytes)+' di 12 MiB');
  const bar=node('progress','');bar.max=12582912;bar.value=bytes;bar.style.cssText='width:100%;accent-color:var(--accent)';bar.setAttribute('aria-label','Spazio cloud utilizzato');
  if(notice37)node('p',notice37);
  const action=(title,fn,host=m.body,primary=false)=>{
   const b=node('button',title,host);b.type='button';b.className=primary?'primary':'secondary';
   b.onclick=async()=>{
    if(busy35||privacyBusy){message35('Attendi il completamento del salvataggio.');return}
    busy35=true;m.body.inert=true;m.close.disabled=true;m.d.oncancel=e=>e.preventDefault();
    try{await fn()}
    catch(e){message35(e.message||'Operazione non riuscita.')}
    finally{busy35=false;m.body.inert=false;m.close.disabled=false;m.d.oncancel=null}
   };
  };
  const open=async()=>{
   if(!row)return {managed:true,password:await key37(),revision:null,docs:false};
   if(active)return {...session35};
   const full=await cloudRead35(true);
   if(!full||full.revision!==row.revision)throw Error('Copia cambiata. Riapri Cloud.');
   return readSession37(full,true);
  };
  if(row&&!active)action('Recupera copia',async()=>{
   const s=await open();if(!s)return;
   if(await cloudPayload35(s.docs)===s.previous){await remember37(s);notice37='';await draw();return}
   if(!empty37()&&!confirm('Aggiungere i dati cloud senza cancellare quelli locali? I veicoli potrebbero essere duplicati.'))return;
   pause37();
   await importFleet35(new Blob([s.previous]),true,s);
  },m.body,true);
  const save=async(changeDocs=false)=>{
   if(row&&!active&&!confirm('Sostituire la copia cloud con il garage di questo dispositivo?'))return;
   const s=await open();if(!s)return;
   if(changeDocs)s.docs=!active?.docs;
   await upload35(s,true);notice37='';await draw();
  };
  if(plus===false)action('Salva ora',()=>save(),m.body,true);
  else if(row&&!active&&!paused)action('Usa i dati locali',()=>save(),m.body);
  if(active||!row){
   const included=!!active?.docs;
   node('strong',included?'Allegati inclusi nel cloud':'Allegati solo su questo dispositivo');
   action(included?'Escludi allegati dal cloud':'Includi allegati nel cloud',async()=>{
    if(included&&!confirm('Rimuovere gli allegati dalla prossima copia cloud? I file locali resteranno disponibili.'))return;
    await save(true);
   },m.body,!included);
  }
  if(plus)action(paused?'Riattiva automatico':'Sospendi su questo dispositivo',async()=>{
   if(paused){garageWrite('cloud37',{});setTimeout(sync37,100)}else pause37();
   notice37='';await draw();
  },m.body);
 };
 await draw();
};
$('backupFile').onchange=async()=>{
 const file=$('backupFile').files[0];$('backupFile').value='';if(!file)return;
 return importFleet35(file,false);
};
async function importFleet35(file,cloud,trusted=null){
 const created=[];let b,profilePatch=null;
 try{
  b=await loadBackup25(file);if(b===null)return;
  const incoming=b.format==='myGarage-fleet'&&b.version===1?b.vehicles:[b];
  if(!Array.isArray(incoming)||!incoming.length||incoming.length>50)throw Error('Backup non valido');
  await window.checkCapacity33(garageConfiguredVehicles().length,incoming.length,window.myDriveBasePlan);
  const parsed=[];
  for(const v of incoming){const x=b.format==='myGarage-fleet'?{...v,format:'myGarage-backup',version:2}:v;parsed.push({data:validateCopy16(x),docs:x.version===2?await decodeDocs16(x.docs):[]})}
  const attachments=parsed.flatMap(v=>v.docs);
  const entries=parsed.reduce((n,v)=>n+(v.data.records?.length||0),0);
  const fresh=trusted&&empty37();
  if(trusted?.before37&&(!fresh||await cloudPayload35(trusted.docs)!==trusted.before37))throw Error('Dati locali cambiati. Riprova.');
  if(!fresh&&!(trusted&&garageConfiguredVehicles().length)&&!confirm(['Riepilogo del backup','Veicoli: '+parsed.length,'Registrazioni: '+entries,inventory25(attachments),'','Aggiungere come nuovi veicoli? Quelli presenti rimarranno invariati.'].join('\n')))return;
  const candidate=profileFromBackup27(b);
  if(candidate&&(fresh||confirmProfile27(candidate)))profilePatch=candidate;
  if(!trusted&&!candidate&&b.format==='myGarage-fleet')alert('Nessun profilo recuperabile nel file. Il profilo attuale resterà invariato.');
  for(const v of parsed){const id=garageId();created.push(id);for(const k of keys)localStorage.setItem(garageKey(k,id),JSON.stringify(v.data[k]??(k==='records'?[]:null)));await writeDocs(id,v.docs)}
  registerVehicles4518(created);
 }catch(e){
  for(const id of created){for(const k of keys)localStorage.removeItem(garageKey(k,id));indexedDB.deleteDatabase(GARAGE_DOC_PREFIX+id)}
  alert('Importazione non riuscita: '+(e.message||''));return;
 }
 // Optional profile and vehicle selection must never roll back a committed import.
 if(profilePatch){
  try{saveProfile27(profilePatch)}catch{alert('Veicoli importati. Per riprovare vai in Profilo → Recupera solo il profilo.')}
 }
 if(cloud&&Number.isInteger(b.favoriteIndex)&&created[b.favoriteIndex]&&!garageRead('favorite',''))garageWrite('favorite',created[b.favoriteIndex]);
 try{if(trusted&&await cloudPayload35(trusted.docs)===trusted.previous){
  await remember37(trusted);session35=trusted;
 }}catch{alert("Dati recuperati. Sblocco automatico non disponibile.")}
 const first=garageConfiguredVehicles().find(v=>created.includes(v.id));
 if(first&&switchTo(first.id))return;
 draw();refresh();window.mygarageScheduleChanged?.();notify('Backup importato. I dati non configurati restano conservati.');
};
async function exportCloud372(){
 if(busy35||privacyBusy)return alert('Salvataggio in corso. Riprova tra poco.');
 busy35=true;
 try{
  const row=await cloudRead35(true);
  if(!row)throw Error('Nessuna copia cloud disponibile.');
  let file=row.payload;
  if(JSON.parse(file).account37){
   const s=await readSession37(row,false);
   const pass=await passwordDialog12(true);
   if(!pass)return;
   file=await MG_BACKUP_CRYPTO.encrypt(s.previous,pass);
  }else if(!confirm('Questo file mantiene la password della copia originale. Scaricarlo?'))return;
  await download14(file,'myDriveBase-cloud-'+row.modified.slice(0,10)+'.json','application/json');
 }catch(e){alert(e.message||'Esportazione non riuscita.')}
 finally{busy35=false}
}
function advanced372(content,backup){
 const section=document.createElement('details');
 section.className='settings-block36';
 section.innerHTML='<summary style="cursor:pointer;padding:12px 0;font-weight:700">Backup avanzato</summary><div style="display:grid;gap:12px"><p class="muted">Salva un file personale. La password del file è separata dall’accesso all’app.</p><button type="button" class="secondary" data-local372>Backup garage completo</button><button type="button" class="secondary" data-cloud372>Esporta copia cloud con password</button><button type="button" class="secondary" data-delete372>Elimina copia cloud</button></div>';
 const local=section.querySelector('[data-local372]');
 if(backup)local.replaceWith(backup);
 else local.onclick=chooseBackup12;
 section.querySelector('[data-cloud372]').onclick=exportCloud372;
 section.querySelector('[data-delete372]').onclick=async()=>{
  if(busy35||privacyBusy)return alert('Salvataggio in corso. Riprova tra poco.');
  busy35=true;
  try{
   const row=await cloudRead35();
   if(!row)throw Error('Nessuna copia cloud disponibile.');
   if(!confirm('Eliminare la copia cloud e sospendere i salvataggi su questo dispositivo? I dati locali restano disponibili.'))return;
   await cloudSave35(row.revision,null,true);pause37();await device36(null);notice37='';notify('Copia cloud eliminata');
  }catch(e){alert(e.message||'Cancellazione non riuscita.')}
  finally{busy35=false}
 };
 content.append(section);
}
function polishSettings36(group,name,back,top){
 const descriptions={'Aspetto e temi':'Personalizza l’aspetto dell’app e i temi automatici.','Personalizza Home':'Scegli cosa visualizzare e in quale ordine.','Il mio garage':'Gestisci i veicoli e le sezioni del garage.','Interazioni':'Personalizza il feedback dei comandi.','Dati e sicurezza':'Gestisci copie di sicurezza e memoria locale.','Informazioni':'Versione installata e aggiornamenti.','Notifiche':'Organizza i promemoria e il servizio push.'};
 group.dataset.settingsPage36=name;back.remove();top.remove();
 const content=document.createElement('div');content.className='settings-page-body36';for(const el of [...group.children])content.append(el);group.append(content);
 const block=(title,nodes)=>{nodes=nodes.filter(n=>n&&n.parentNode===content);if(!nodes.length)return;const box=document.createElement('section');box.className='settings-block36';const titleEl=document.createElement('h3');titleEl.textContent=title;box.append(titleEl);nodes[0].before(box);nodes.forEach(n=>box.append(n));return box};
 const children=()=>[...content.children];const findText=t=>children().find(n=>n.textContent.trim()===t);
 const split=()=>{let bucket=[],title='Preferenze';for(const n of children()){if(n.matches('h3.settings-sub1725')){block(title,bucket);bucket=[];title=n.textContent;n.remove()}else bucket.push(n)}block(title,bucket)};
 if(name==='Aspetto e temi'){split()}
 else if(name==='Personalizza Home'){
 const order=content.querySelector('#order1724'),reset=children().find(n=>n.textContent.trim()==='Ripristina ordine Home');const head=findText('Ordine delle schede');if(head)head.remove();
 block('Schede visibili',children().filter(n=>n!==order&&n!==reset));block('Ordine delle schede',[order,reset]);
 }else if(name==='Il mio garage'){
 const add=children().find(n=>n.textContent.includes('Aggiungi veicolo'));if(add)block('Veicoli',[add]);block('Organizzazione',children().filter(n=>!n.classList.contains('settings-block36')));
 }else if(name==='Dati e sicurezza'){
 const head=findText('Archiviazione locale');const nodes=children();const index=nodes.indexOf(head);const backup=nodes.filter(n=>n.matches('button')&&n.textContent.includes('Backup garage completo'));if(head)head.remove();
 block('Backup e ripristino',[...nodes.slice(0,index<0?nodes.length:index).filter(n=>!backup.includes(n)),...backup]);block('Archiviazione e integrità',children().filter(n=>!n.classList.contains('settings-block36')));
  capacity25(content);
  advanced372(content,backup[0]);
 }else if(name==='Notifiche'){const duplicate=children().find(n=>n.classList.contains('setting-row')&&n.textContent.includes('Promemoria e calendario'));if(duplicate)duplicate.remove();}
 else if(name==='Informazioni'){
 const brand=document.createElement('div');brand.className='settings-brand36';brand.innerHTML='<img src="icon.svg" alt=""><div><b>myDriveBase</b><small>Versione '+esc(BUILD)+'</small></div>';brand.querySelector('img').src=settingsAppIcon4519(document.documentElement.dataset);content.prepend(brand);block('Applicazione',children().filter(n=>n!==brand));
 const rights=document.createElement('section');rights.className='settings-block36';
 rights.innerHTML='<h3>Licenze e attribuzioni</h3><p class="muted">© 2026 Francesco Pio Giuseppe Caiazza</p><a class="secondary" href="licenses.html">Licenza d’uso e componenti di terzi</a><a class="secondary" href="terms.html">Condizioni di utilizzo</a>';
 content.append(rights);
 }else block('Feedback',children());
 content.querySelectorAll('input[type=checkbox]').forEach(n=>n.classList.add('switch'));
}
function settingsAppIcon4519(data){
 return brandAssets4523(data).icon;
}
function settingsHeading4519(title,description,icon){
 $('sectionTitle').textContent=title;$('sectionSubtitle').textContent=description;
 const box=$('sectionIcon');box.setAttribute('aria-hidden','true');
 if(icon)box.replaceChildren(icon.cloneNode(true));
}
function paintProfileEntry4526(root){
 const p=normalizeProfile4526(garageRead('profile',{}));
 root.querySelector('.mg-profile-copy b').textContent=profileFullName4526(p);
 root.querySelector('.mg-profile-copy small').textContent=p.nickname&&p.nickname!==profileFullName4526(p)?p.nickname+' · Profilo locale':'Profilo locale';
 paintProfileIdentity45(root.querySelector('.mg-profile-avatar'),p);
}
async function resizeProfilePhoto4526(file){
 if(!file||!/^image\/(jpeg|png|webp|heic|heif|avif)$/i.test(file.type)||file.size>12*1024*1024)throw Error('Scegli una foto supportata fino a 12 MB.');
 const url=URL.createObjectURL(file);
 try{
  const img=await new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>reject(Error('Immagine non leggibile. Prova con JPEG o PNG.'));i.src=url});
  if(!img.naturalWidth||!img.naturalHeight||img.naturalWidth*img.naturalHeight>50000000)throw Error('Immagine troppo grande.');
  const size=Math.min(img.naturalWidth,img.naturalHeight),canvas=document.createElement('canvas');canvas.width=canvas.height=256;
  const ctx=canvas.getContext('2d');if(!ctx)throw Error('Impossibile elaborare la foto.');
  ctx.fillStyle='#ffffff';ctx.fillRect(0,0,256,256);ctx.drawImage(img,(img.naturalWidth-size)/2,(img.naturalHeight-size)/2,size,size,0,0,256,256);
  const photo=profilePhoto4526(canvas.toDataURL('image/jpeg',.8));if(!photo)throw Error('Impossibile comprimere la foto.');
  return photo;
 }finally{URL.revokeObjectURL(url)}
}
function buildProfilePage4526(shell,root,openers,rootIcon){
 const page=document.createElement('section');page.className='setting-group settings-page35 profile-page4526';page.hidden=true;
 const userIcon=document.createElement('span');userIcon.innerHTML=iconSvg45('person');const navIcon=userIcon.querySelector('svg');
 page.innerHTML='<div class="settings-page-body36"><form class="profile-form4526"><section class="settings-block36 profile-hero4526"><span class="mg-profile-avatar profile-preview4526" aria-hidden="true"></span><div class="profile-preview-copy4526"><b></b><small>Profilo locale · myDriveBase</small></div><div class="profile-photo-actions4526"><button type="button" class="secondary" data-photo-select>Carica foto</button><button type="button" class="secondary" data-photo-remove hidden>Rimuovi foto</button></div><input type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif,image/avif" data-profile-file hidden><p class="muted profile-photo-note4526">La foto viene ritagliata al centro e salvata solo sul dispositivo.</p></section>'+
 '<section class="settings-block36"><h3>Dati personali</h3><div class="profile-name-grid4526"><label>Nome<input name="name" maxlength="60" autocomplete="given-name" placeholder="Nome"></label><label>Cognome<input name="surname" maxlength="60" autocomplete="family-name" placeholder="Cognome"></label></div><label>Soprannome (facoltativo)<input name="nickname" maxlength="40" autocomplete="nickname" placeholder="Come vuoi essere chiamato"></label></section>'+
 '<section class="settings-block36"><h3>Avatar</h3><p class="muted" data-avatar-note>Seleziona un’icona e un colore.</p><div class="profile-icons4526" role="group" aria-label="Icona profilo"></div><div class="profile-colors4526" role="group" aria-label="Colore profilo"></div></section>'+
 '<section class="settings-block36"><h3>Personalizza il saluto</h3><label>Nome mostrato nella Home<select name="greeting"><option value="name">Nome</option><option value="nickname">Soprannome</option><option value="full">Nome e cognome</option><option value="none">Solo saluto</option></select></label><label class="setting-row"><span>Mostra avatar nella Home</span><input type="checkbox" class="switch" name="homeAvatar"></label><p class="muted">Il saluto segue la visibilità scelta in Personalizza Home.</p><div class="profile-greet-preview4526"><span class="mg-profile-avatar" aria-hidden="true"></span><b></b></div></section>'+
 '<button type="submit" class="primary profile-save4526">Salva profilo</button><p class="muted" role="status" data-profile-status></p></form>'+
 '<section class="settings-block36 profile-garage4526"><h3>Il tuo garage</h3><div class="profile-garage-stats4526"><div><small>Veicoli registrati</small><b data-count></b></div><div><small>Preferito</small><b data-favorite></b></div></div></section>'+
 '<button type="button" class="secondary" data-restore-profile>Recupera solo il profilo</button><input type="file" accept=".json,application/json" hidden data-profile-backup><p class="muted">Scegli myGarage-garage-…json oppure una copia dei dati personali. I veicoli restano invariati.</p><button type="button" class="secondary" data-local-profile>Cerca il profilo di myGarage</button><p class="muted">Funziona solo se le due app condividono lo stesso archivio locale.</p><p class="muted profile-local-note4527">Profilo salvato sul dispositivo e incluso nel backup completo.</p></div>';
 shell.append(page);
 const form=page.querySelector('form'),file=form.querySelector('[data-profile-file]'),save=form.querySelector('[type=submit]'),status=form.querySelector('[data-profile-status]');
 const icons=form.querySelector('.profile-icons4526'),colors=form.querySelector('.profile-colors4526');
 let photo=null,identity=validIdentity45(null,true),loadId=0,loading=false;
 const readDraft=()=>normalizeProfile4526({name:form.elements.name.value,surname:form.elements.surname.value,nickname:form.elements.nickname.value,greeting:form.elements.greeting.value,homeAvatar:form.elements.homeAvatar.checked,identity45:identity,photo});
 const renderPreview=()=>{
  const p=readDraft();paintProfileIdentity45(form.querySelector('.profile-preview4526'),p);
  form.querySelector('.profile-preview-copy4526 b').textContent=profileFullName4526(p);
  const greet=form.querySelector('.profile-greet-preview4526');greet.querySelector('b').textContent=profileGreeting4526(p);const av=greet.querySelector('.mg-profile-avatar');av.hidden=!p.homeAvatar;if(p.homeAvatar)paintProfileIdentity45(av,p);
  form.querySelector('[data-photo-remove]').hidden=!p.photo;form.querySelector('[data-photo-select]').textContent=p.photo?'Cambia foto':'Carica foto';
  form.querySelector('[data-avatar-note]').textContent=p.photo?'Selezionare un’icona sostituisce la foto. Il colore resta salvato.':'Seleziona un’icona e un colore.';
  for(const button of icons.children)button.setAttribute('aria-pressed',String(button.dataset.icon===identity.icon));
  for(const button of colors.children)button.setAttribute('aria-pressed',String(button.dataset.color===identity.color));
 };
 for(const key of profileIcons45){
  const button=document.createElement('button');button.type='button';button.className='secondary profile-icon4526';button.dataset.icon=key;
  const label=key==='initials'?'Iniziali':icons45[key][0];button.innerHTML='<span aria-hidden="true">'+(key==='initials'?'Aa':iconSvg45(key))+'</span><small>'+esc(label)+'</small>';
  button.onclick=()=>{loadId++;loading=false;save.disabled=false;identity={...identity,icon:key};photo=null;status.textContent='';renderPreview()};icons.append(button);
 }
 for(const [key,label] of Object.entries(colors45)){
  const button=document.createElement('button');button.type='button';button.className='secondary profile-color4526';button.dataset.color=key;button.innerHTML='<span data-color45="'+key+'" aria-hidden="true"></span><small>'+esc(label)+'</small>';
  button.onclick=()=>{identity={...identity,color:key};renderPreview()};colors.append(button);
 }
 form.addEventListener('input',renderPreview);
 form.querySelector('[data-photo-select]').onclick=()=>file.click();
 form.querySelector('[data-photo-remove]').onclick=()=>{loadId++;loading=false;save.disabled=false;photo=null;status.textContent='Foto rimossa dall’anteprima. Salva per confermare.';renderPreview()};
 file.onchange=async()=>{const f=file.files[0];file.value='';if(!f)return;const id=++loadId;loading=true;save.disabled=true;status.textContent='Elaborazione foto…';try{const next=await resizeProfilePhoto4526(f);if(id!==loadId)return;photo=next;status.textContent='Foto pronta. Salva per confermare.';renderPreview()}catch(e){if(id===loadId)status.textContent=e.message||'Foto non valida.'}finally{if(id===loadId){loading=false;save.disabled=false}}};
 form.onsubmit=e=>{e.preventDefault();if(loading)return;try{saveProfile27(readDraft())}catch{status.textContent='Profilo non salvato: spazio di archiviazione insufficiente.';return}paintProfileEntry4526(root);updateGreeting1731();status.textContent='Profilo salvato sul dispositivo.';notify('Profilo aggiornato')};
 const populate=()=>{
  loadId++;loading=false;save.disabled=false;status.textContent='';
  const p=normalizeProfile4526(garageRead('profile',{}));for(const key of ['name','surname','nickname','greeting'])form.elements[key].value=p[key];form.elements.homeAvatar.checked=p.homeAvatar;photo=p.photo;identity=p.identity45;renderPreview();
  const cars=garageConfiguredVehicles(),fav=garageRead('favorite','');page.querySelector('[data-count]').textContent=String(cars.length);page.querySelector('[data-favorite]').textContent=cars.some(v=>v.id===fav)?nameOf(fav):'Non impostato';
 };
 const restore=page.querySelector('[data-restore-profile]'),picker=page.querySelector('[data-profile-backup]');
 const applyProfile=patch=>{
   if(!confirmProfile27(patch))return;
   saveProfile27(patch);
   populate();paintProfileEntry4526(root);updateGreeting1731();
   status.textContent='Profilo recuperato e salvato su questo dispositivo.';
   notify('Profilo recuperato');
 };
 page.querySelector('[data-local-profile]').onclick=()=>{
  if(loading||restore.disabled||!confirm('Cercare il profilo personale di myGarage in questo browser? Continua solo se è il tuo dispositivo. Potrai confermare prima di salvare.'))return;
  try{
   const patch=profilePatch27(JSON.parse(localStorage.getItem('mygarage:profile')));
   if(!patch){alert('Profilo non trovato in questo browser. Apri la versione originale di myGarage e crea un “Backup garage completo” (myGarage-garage-…json).');return}
   applyProfile(patch);
  }catch{alert('Impossibile leggere o salvare il profilo locale. Controlla lo spazio disponibile o prova con il file JSON.')}
 };
 restore.onclick=()=>picker.click();
 picker.onchange=async()=>{
  const backup=picker.files[0];picker.value='';if(!backup||loading)return;
  const token=++loadId;
  restore.disabled=true;
  try{
   const source=await loadBackup25(backup);
   if(!source||token!==loadId||!page.isConnected)return;
   const patch=profileFromBackup27(source);
   if(!patch){
    const reason=source.format==='myGarage-backup'?'Il backup del singolo veicolo non contiene il profilo.':
     source.version===1&&['myGarage-fleet','myGarage-privacy-export'].includes(source.format)?'In questa copia il profilo è vuoto o non leggibile.':'Formato del file non riconosciuto.';
    alert(reason+' In myGarage controlla il profilo, salvalo e scegli “Backup garage completo” (myGarage-garage-…json).');return
   }
   applyProfile(patch);
  }catch(e){alert('Recupero profilo: '+(e.message||'verifica il file e lo spazio disponibile.'))}
  finally{restore.disabled=false}
 };
 const show=(open,focus=true)=>{
  if(open){populate();window.showPlan27(page)}else{loadId++;loading=false;save.disabled=false}
  shell.dataset.detail36=open?'true':'false';shell.dataset.settingsPage4519=open?'Profilo':'';$('back').textContent=open?'← Impostazioni':'';
  for(const n of shell.children)n.hidden=open?n!==page:n.classList.contains('settings-page35');
  settingsHeading4519(open?'Profilo':'Impostazioni',open?'Identità e personalizzazioni':'Preferenze e sicurezza',open?navIcon:rootIcon);
  shell.returnSettings37=open?()=>show(false,true):null;
  document.querySelector('main').scrollTop=0;window.scrollTo(0,0);
  if(focus){if(open){$('sectionTitle').tabIndex=-1;$('sectionTitle').focus({preventScroll:true})}else root.querySelector('button').focus({preventScroll:true})}
 };
 openers.set('Profilo',show);root.querySelector('button').onclick=()=>show(true);
}

function settingsLayout34(shell){
 if(!shell||shell.dataset.layout34)return;shell.dataset.layout34='true';const rootIcon=$('settingsTop').querySelector('svg');const openers=new Map();shell.openSettings4519=(name,focus=true)=>openers.get(name)?.(true,focus);settingsHeading4519('Impostazioni','Preferenze e sicurezza',rootIcon);
 const categories=[['Personalizzazione',['Aspetto e temi','Personalizza Home','Interazioni']],['Garage',['Il mio garage','Notifiche']],['Supporto e sicurezza',['Dati e sicurezza','Informazioni']]];
 const descriptions={'Notifiche':'Promemoria e push','Aspetto e temi':'Tema e colori','Personalizza Home':'Schede e riepiloghi','Il mio garage':'Veicoli e sezioni','Interazioni':'Feedback aptico','Dati e sicurezza':'Backup e archiviazione','Informazioni':'Versione e aggiornamenti'};
 const groups=[...shell.children].filter(x=>x.classList.contains('setting-group')),byName=new Map(groups.map(x=>[x.querySelector(':scope > h2')?.textContent.trim(),x]));
 const profile=byName.get('Profilo');if(profile){shell.prepend(profile);profile.classList.add('settings-profile36')}
 for(const [category,names] of categories){
  const block=document.createElement('section');block.className='settings-cluster35';const caption=document.createElement('h3');caption.className='settings-caption35';caption.textContent=category;const list=document.createElement('div');list.className='settings-list35';block.append(caption,list);shell.append(block);
  for(const name of names){const group=byName.get(name);if(!group)continue;const heading=group.querySelector(':scope > h2'),icon=heading.querySelector('.settings-icon1725');
   const button=document.createElement('button');button.type='button';button.className='settings-link35';if(icon)button.append(icon);
   const copy=document.createElement('span');copy.className='settings-copy34';const title=document.createElement('b');title.textContent=name;const sub=document.createElement('small');sub.textContent=descriptions[name];copy.append(title,sub);button.append(copy);const arrow=document.createElement('span');arrow.textContent='›';arrow.className='settings-arrow34';arrow.setAttribute('aria-hidden','true');button.append(arrow);list.append(button);
   group.classList.add('settings-page35');group.hidden=true;heading.remove();const back=document.createElement('button');back.type='button';back.className='settings-back35 secondary';back.textContent='‹ Tutte le impostazioni';const top=document.createElement('h2');top.textContent=name;group.prepend(back,top);polishSettings36(group,name,back,top);shell.append(group);
   const show=(open,focus=true)=>{
    shell.dataset.detail36=open?'true':'false';shell.dataset.settingsPage4519=open?name:'';
    $('back').textContent=open?'← Impostazioni':'';
    for(const n of shell.children)n.hidden=open?n!==group:n.classList.contains('settings-page35');
    settingsHeading4519(open?name:'Impostazioni',open?descriptions[name]:'Preferenze e sicurezza',open?icon?.querySelector('svg'):rootIcon);
    if(open){syncSeasonIcon22();shell.returnSettings37=()=>show(false,true)}else shell.returnSettings37=null;
    document.querySelector('main').scrollTop=0;window.scrollTo(0,0);
    if(focus){if(open){$('sectionTitle').tabIndex=-1;$('sectionTitle').focus({preventScroll:true})}else button.focus({preventScroll:true})}
   };
   openers.set(name,show);button.onclick=()=>show(true);
  }
 }
 for(const group of groups){if(!group.classList.contains('settings-page35')&&group!==profile)shell.append(group)}
 if(profile)buildProfilePage4526(shell,profile,openers,rootIcon);
}

const renderSettings4519=renderSettings;
renderSettings=function(){
 const page=$('content').querySelector('.settings-shell')?.dataset.settingsPage4519||'';
 const result=renderSettings4519();
 if(currentSection===6&&!openingSettings4519){
  const shell=decorateSettings4519();
  if(page)shell?.openSettings4519?.(page,false);
  applyScreen451(6);
 }
 return result;
};
draw();applyScreen451(currentSection);
})();
window.finishSplash7?.();
