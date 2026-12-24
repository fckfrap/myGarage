import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
const map=new Map(),localStorage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};
const ctx=vm.createContext({localStorage,crypto:{randomUUID:()=> 'vehicle-a'}});
vm.runInContext(fs.readFileSync('garage-store.js','utf8'),ctx);
const run=s=>vm.runInContext(s,ctx);
assert.equal(run("garageKey('pushTestUntil','a')"),run("garageKey('pushTestUntil','b')"));
assert.notEqual(run("garageKey('records','a')"),run("garageKey('records','b')"));
run("garageVehicles=[{id:'a'},{id:'b'}];localStorage.setItem(garageKey('records','a'),JSON.stringify([{id:'one'}]));localStorage.setItem(garageKey('records','b'),JSON.stringify([{id:'two'}]));localStorage.setItem(garageKey('pushPrefs','a'),JSON.stringify({time:'10:00'}))");
assert.equal(run("garageNotificationRecords({time:'09:00'})[0].p.time"),'10:00');
assert.equal(run("garageNotificationRecords({time:'09:00'})[1].p.time"),'09:00');
assert.equal(run("garageNotificationRecords({time:'09:00'}).length"),2);
const html=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8'),v=JSON.parse(fs.readFileSync('version.json')).version;
assert.ok(html.includes("const BUILD='"+v+"'"));assert.ok(html.includes('splash-version7">v'+v));assert.ok(sw.includes('mygarage-shell-'+v));assert.ok(html.includes('push.js?v='+v));assert.ok(sw.includes('push.js?v='+v));
console.log('Vehicle isolation, notification defaults, shared cooldown and version consistency passed.');

run("localStorage.setItem(garageKey('auto','a'),JSON.stringify({modello:'Fiat Panda'}));localStorage.setItem(garageKey('auto','b'),JSON.stringify({modello:'  '}))");assert.equal(run("garageConfiguredVehicles().map(v=>v.id).join(',')"),'a');assert.equal(run("garageVehicles.length"),2);

// Easter is movable; no generic spring or summer theme.
const seasonSource24=html.slice(html.indexOf('function easter178(y)'),html.indexOf('}',html.indexOf('function season178('))+1);
const season24=vm.runInNewContext(seasonSource24+';season178');
for(const month of [6,7,8])assert.equal(season24(month,15,2027),'');
assert.equal(season24(4,15,2027),'');
assert.equal(season24(3,21,2027),'easter');
assert.equal(season24(3,28,2027),'easter');
assert.equal(season24(3,29,2027),'easter');
assert.equal(season24(3,30,2027),'');
assert.equal(season24(4,5,2026),'easter');
assert.equal(season24(10,31,2027),'halloween');
assert.equal(season24(12,31,2027),'newyear');
assert.equal(season24(1,1,2027),'newyear');

assert.equal(season24(10,23,2027),'');
assert.equal(season24(10,24,2027),'halloween');
assert.equal(season24(10,31,2027),'halloween');
assert.equal(season24(11,1,2027),'');

const christmasSource26=html.match(/function christmasSeason166\(d\)\{[^}]+\}/)[0];
const christmas26=vm.runInNewContext(christmasSource26+';christmasSeason166');
for(const [m,d,expected] of [[10,27,false],[10,28,true],[11,30,true],[11,31,false],[0,1,false],[0,2,false],[0,3,false],[0,6,false]])assert.equal(christmas26(new Date(2027,m,d)),expected);
assert.equal(season24(1,2,2027),'newyear');
assert.equal(season24(1,3,2027),'');

/* Regression checks: extract the same pure functions used in the app. */
const extract436=(start,end)=>html.slice(html.indexOf(start),html.indexOf(end,html.indexOf(start)));
const context436=vm.createContext({});
const domain436=extract436("function tyreExpense453(","function tyreValid452(")+extract436("function recurringAmount29(","const calEvents=")+extract436("function recurringNext29(","function recurringEdit29(")+extract436("function finance41(","function financePlans41(")+extract436("function monthShift42(","function forecastCard42(")+extract436("function validMaintenance43(","function maintenanceEditor43(");
vm.runInContext("const day=d=>Date.parse(d)/86400000,today=()=>day('2026-12-09');"+domain436,context436);
const run436=s=>vm.runInContext(s,context436);
const sample436={id:'p1',section:4,stato:'planned',descrizione:'Tagliando',data:'2027-02-28',kmTarget:90000,officina:'Officina',note:'Conservare',importo:'150',calendarExported:true,maintenance43:{id:'plan',months:1,km:10000}};
context436.sample=sample436;
const edited436=run436("updateMaintenance436(sample,'Tagliando',sample.data,sample.kmTarget,2,15000)");
assert.equal(edited436.data,sample436.data);assert.equal(edited436.note,sample436.note);assert.equal(edited436.importo,sample436.importo);assert.equal(edited436.calendarExported,true);assert.equal(edited436.maintenance43.km,15000);
assert.equal(run436("validMaintenance43({section:4,serviceKm43:-1})"),false);
assert.equal(run436("validMaintenance43({section:4,serviceKm43:100})"),true);
assert.equal(run436("nextMaintenance43(sample,'2026-01-31',80000,'next').data"),'2026-02-28');
const rollover436=run436("completeMaintenance43([sample],'p1','2026-12-09',88000,100,'','', 'next')");
assert.equal(rollover436.length,2);assert.equal(rollover436[0].serviceKm43,88000);assert.equal(rollover436[1].kmTarget,98000);assert.equal(rollover436[1].data,'2027-01-09');
context436.recurring={id:'r',section:22,stato:'planned',data:'2026-12-15',ricorrenza:1,anchor:15,left:2,importo:200};
assert.equal(run436("finance41([recurring],'2026-12').upcoming"),200);
assert.equal(run436("finance41([{...recurring,firstAmount:250}],'2026-12').upcoming"),250);
assert.equal(run436("forecast42([recurring],'2026-12').total"),200);
assert.equal(run436("recurringDates31(recurring,'2027-02').length"),0);
console.log('Maintenance edit preservation, rollover, backup mileage validation and finite recurring forecast passed.');

/* Central navigation and refresh dispatch regression. */
const flowSource437=html.slice(html.indexOf('function createUIFlow437('),html.indexOf('const uiFlow437='));
const makeFlow437=vm.runInNewContext(flowSource437+';createUIFlow437');
const trace437=[],flow437=makeFlow437((i,h)=>{trace437.push(['base',i,h]);return 'base'},()=>trace437.push('refresh'));
flow437.addRoute('inner',(next,i,h)=>{trace437.push(['inner',i,h]);return next(i,h)});
flow437.addRoute('outer',(next,i,h)=>{trace437.push(['outer',i,h]);return i===22?next(2,true):i===99?'handled':next(i,h)});
flow437.addRefresh('a',()=>trace437.push('a'));flow437.addRefresh('b',()=>trace437.push('b'));
assert.equal(flow437.navigate(22),'base');flow437.refresh();
assert.deepEqual(trace437,[['outer',22,false],['inner',2,true],['base',2,true],'refresh','a','b']);
assert.equal(flow437.navigate(99),'handled');assert.deepEqual(trace437.at(-1),['outer',99,false]);
assert.throws(()=>flow437.addRefresh('a',()=>{}));assert.throws(()=>flow437.addRoute('outer',()=>{}));
assert.equal((html.match(/uiFlow437\.addRoute\(/g)||[]).length,22);assert.equal((html.match(/uiFlow437\.addRefresh\(/g)||[]).length,18);
assert.ok(!/\b(?:openSection|refresh)\s*=\s*function/.test(html));
console.log('Central UI flow: route ordering, redirects, short circuit and refresh registration passed.');

const attachmentSource44=html.slice(html.indexOf('function attachmentRef44('),html.indexOf('async function compressDoc44('));
const attachment44=vm.runInNewContext(extract436('function tyreExpense453(', 'function tyreValid452(')+attachmentSource44+';({attachmentRef44,attachmentEligible44,attachmentRows44,archiveFilter44})');
assert.equal(attachment44.attachmentRef44({recordId:'r'}).recordId,'r');assert.equal(Object.keys(attachment44.attachmentRef44({})).length,0);assert.throws(()=>attachment44.attachmentRef44({recordId:42}));assert.equal(attachment44.attachmentEligible44({section:3,tipo:'odo'}),false);assert.equal(attachment44.attachmentEligible44({section:3,tipo:'fuel'}),true);
const docs44=[{name:'Ricevuta',category:'Rifornimenti',recordId:'r'},{name:'Fattura',category:'Manutenzione',recordId:'gone'},{name:'Libretto',category:'Libretto'}];assert.equal(attachment44.attachmentRows44(docs44,'r').length,1);assert.equal(attachment44.archiveFilter44(docs44,'','', 'orphan',new Set(['r'])).length,1);assert.equal(attachment44.archiveFilter44(docs44,'ricev','', '',new Set()).length,1);console.log('Attachment links and archive filters passed.');

const volumeSource441=html.slice(html.indexOf('function documentVolumes441('),html.indexOf('async function documentExport441('));
const volume441=vm.runInNewContext(volumeSource441+';documentVolumes441');
assert.equal(volume441(Array.from({length:5},(_,i)=>({id:String(i),blob:{size:50*1024*1024}}))).length,5);
assert.equal(volume441([]).length,1);assert.equal(volume441([{blob:{size:1024}},{blob:{size:1024}}]).length,1);
assert.throws(()=>volume441([{blob:{size:100*1024*1024}}]));console.log('Bounded archive volume grouping passed.');

const push442=fs.readFileSync('push.js','utf8');const policy442=vm.runInNewContext(push442.slice(push442.indexOf('function dailyPolicy442('),push442.indexOf('function schedule('))+';dailyPolicy442');const now442=new Date(2026,11,9).getTime(),day442=Date.UTC(2026,11,9)/86400000,slots442=['09:00','13:00','18:00'];const count442=events=>policy442(events,slots442,now442).filter(x=>new Date(x).getMonth()===11&&new Date(x).getDate()===9).length;for(const [delta,n] of [[-1,1],[0,3],[6,3],[7,3],[8,1],[30,1]])assert.equal(count442([{day:day442+delta,first:true}]),n);assert.equal(count442([]),0);assert.equal(count442([{day:day442+6,first:true},{day:day442+1,first:true}]),3);console.log('Automatic daily reminder boundaries and deduplication passed.');

const garage45=fs.readFileSync('garage.js','utf8');const identity45=vm.runInNewContext(garage45.slice(garage45.indexOf('const icons45='),garage45.indexOf('function paintVehicleIdentity45'))+';({validIdentity45,vehicleIcon45,initials45,iconSvg45})');assert.equal(identity45.validIdentity45({icon:'invalid',color:'__proto__'}).color,'auto');assert.equal(identity45.validIdentity45({icon:'invalid'}).icon,'auto');assert.equal(identity45.vehicleIcon45({kind:'Moto'}),'moto');assert.equal(identity45.vehicleIcon45({alimentazione:'Elettrico'}),'bolt');assert.equal(identity45.initials45('Francesco Pio'),'FP');assert.equal(identity45.validIdentity45({icon:'star',color:'purple'},true).icon,'star');console.log('Local visual identity validation and fallback passed.');

assert.ok(html.includes('function saveDataOnly451()'));assert.ok(html.includes('function polishUI451(root)'));assert.ok(html.includes('id="ui451"'));assert.ok(html.includes("driveEdit=null;refresh();openSection(3,true)"));assert.ok(html.includes("bindAttachments44(c);c.querySelectorAll('[data-toll-edit]')"));assert.ok(fs.readFileSync('garage.js','utf8').includes('Backup soli dati del veicolo'));for(const m of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))if(m[1].trim())new vm.Script(m[1]);console.log('Shared UI hooks, transaction navigation and data-only backup presence passed.');

const tyreSource452=html.slice(html.indexOf('const tyrePositions452='),html.indexOf('function tyreDialog452('));const tyres452=vm.runInNewContext('const day=s=>Date.parse(s)/86400000,today=()=>30000;'+tyreSource452+';({tyreValid452,tyreDistance452,tyreActive452,tyreLatest452})');const set452={id:'a',section:9,tyreKind452:'set',descrizione:'Gomme',data:'2026-12-11',tyreType452:'Estivi',quantity452:4,size452:'185/65 R15',dot452:'4826',brand452:'Test',km:20000};assert.equal(tyres452.tyreValid452(set452),true);assert.equal(tyres452.tyreValid452({...set452,dot452:'5426'}),false);assert.equal(tyres452.tyreDistance452(20000,21000),1000);assert.equal(tyres452.tyreDistance452('',21000),null);assert.equal(tyres452.tyreActive452([set452],''),null);assert.equal(tyres452.tyreLatest452([{id:'b',posizione:'Tutte',pressione:2.2,data:'2026-12-11',setId452:'a'}],'a')['Anteriore sinistra'].pressure.value,2.2);console.log('Tyre set validation, selection, mileage and latest readings passed.');

const expense453=vm.runInNewContext(html.slice(html.indexOf('function tyreExpense453('),html.indexOf('function tyreValid452('))+';tyreExpense453');assert.equal(expense453({section:9,tyreExpense453:true,importo:'250'}),true);assert.equal(expense453({section:9,importo:250}),true);assert.equal(expense453({section:9,tyreExpense453:true,importo:0}),false);assert.equal(expense453({section:9,tyreExpense453:false,importo:250}),true);console.log('Automatic tyre expense accounting passed.');

assert.equal(run436("finance41([{section:9,importo:250,data:'2026-12-11'}],'2026-12').spent"),250);assert.equal(expense453({section:9,importo:''}),false);

assert.ok(!html.includes('document.body.append(quick)'));assert.ok(!/\bquick\.(?:onclick|hidden|classList)/.test(html));console.log('Floating quick action removed.');

/* Derived financing summary: no duplicated contract fields. */
const totals4610=vm.runInNewContext(html.slice(html.indexOf('function recurringNext29('),html.indexOf('function recurringEdit29('))+html.slice(html.indexOf('function financeTotals4610('),html.indexOf('function financeExtras459('))+';financeTotals4610');
const t4610=totals4610({data:'2026-12-15',ricorrenza:1,anchor:15},{paid:1,left:2,amount:250,remaining:400},[]);assert.equal(t4610.count,3);assert.equal(t4610.total,650);assert.equal(t4610.last,'2027-01-15');assert.equal(totals4610({data:'2027-02-28',ricorrenza:1,anchor:31},{paid:0,left:1,amount:0,remaining:200},[]).last,'2027-02-28');assert.equal(totals4610(null,{paid:1,amount:200},[]).total,null);console.log('Derived finance totals passed.');

// Beta 45.18: one cost predicate covers imported legacy maintenance and forecasts.
assert.equal(run436("finance41([{section:4,data:'2026-12-10',importo:'125'},{section:4,stato:'planned',data:'2026-12-20',importo:500},{section:9,importo:50,data:'2026-12-11'}],'2026-12').spent"),175);
assert.equal(run436("forecast42([{section:4,data:'2026-11-10',importo:125},{section:4,stato:'planned',data:'2026-11-20',importo:500}],'2026-12').base"),125);
assert.equal(run436("isRecordedCost4518({section:3,tipo:'odo',importo:50})"),false);
assert.equal(run436("isRecordedCost4518({section:4,stato:'done',importo:0})"),true);
console.log('Legacy maintenance costs agree across budget, history and forecast.');

// Real garage store and production vehicle helpers in a simulated browser.
const storeSource4518=fs.readFileSync('garage-store.js','utf8');
const garageSource4518=fs.readFileSync('garage.js','utf8');
const helper4518=garageSource4518.slice(garageSource4518.indexOf('function switchTo('),garageSource4518.indexOf('function dialog('));
const import4518=garageSource4518.slice(garageSource4518.indexOf("$('backupFile').onchange=async()=>"),garageSource4518.indexOf('function polishSettings36'));
function fixture4518({failRegistry=false,failProfile=false,failActive=false,failDocs=false}={}){
 const data=new Map(),deleted=[],alerts=[],notices=[],docs=new Map(),fileInput={files:[],value:''};
 let seq=0,reloads=0,armed=false;
 const storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>{if(armed&&(failRegistry&&k==='mygarage:vehicles'||failProfile&&k==='mygarage:profile'||failActive&&k==='mygarage:active'))throw Error('QuotaExceeded');data.set(k,v)},removeItem:k=>data.delete(k)};
 const context=vm.createContext({localStorage:storage,crypto:{randomUUID:()=> 'v-'+(++seq)},location:{reload:()=>reloads++},alert:m=>alerts.push(m),notify:m=>notices.push(m),confirm:()=>true,$:()=>fileInput,keys:['auto','records'],backupMax16:10000,writeDocs:async(id,rows)=>{if(failDocs)throw Error('IndexedDB error');docs.set(id,rows)},validateCopy16:x=>x.data,decodeDocs16:async d=>d,validIdentity45:()=>({}),indexedDB:{deleteDatabase:name=>{deleted.push(name);docs.delete(name.split(':').at(-1))}},draw:()=>{},refresh:()=>{},window:{}});
 const profileHelpers4526=garageSource4518.slice(garageSource4518.indexOf("function profileText4526("),garageSource4518.indexOf("function paintProfileIdentity45("));
 vm.runInContext(storeSource4518+helper4518+profileHelpers4526+import4518,context);armed=true;
 return {data,docs,deleted,alerts,notices,run:s=>vm.runInContext(s,context),reloads:()=>reloads,async import(payload){fileInput.files=[{size:100,text:async()=>JSON.stringify(payload)}];await fileInput.onchange()}};
}
const add4518=fixture4518();
assert.equal(add4518.run("const newId=addVehicle4518({modello:'Panda'});switchTo(newId)"),true);
assert.equal(add4518.reloads(),1);
assert.equal(add4518.run("garageConfiguredVehicles()[0].id"),'v-2');
assert.equal(add4518.data.get('mygarage:active'),'"v-2"');
const failedAdd4518=fixture4518({failRegistry:true});
assert.throws(()=>failedAdd4518.run("addVehicle4518({modello:'Panda'})"));
assert.equal(failedAdd4518.data.has('mygarage:vehicle:v-2:auto'),false);
const fleet4518={format:'myGarage-fleet',version:1,profile:{name:'Test'},vehicles:[{data:{auto:{modello:'Auto test'},records:[{id:'one'}]},docs:[]}]};
for(const option of ['failProfile','failActive']){
 const f=fixture4518({[option]:true});await f.import(fleet4518);
 assert.equal(f.run("garageConfiguredVehicles()[0].id"),'v-2');
 assert.equal(f.data.has('mygarage:vehicle:v-2:records'),true);
 assert.equal(f.deleted.length,0);
 assert.ok(f.alerts.length);
}
for(const option of ['failRegistry','failDocs']){
 const f=fixture4518({[option]:true});await f.import(fleet4518);
 assert.equal(f.run("garageVehicles.length"),1);
 assert.equal(f.data.has('mygarage:vehicle:v-2:auto'),false);
 assert.equal(f.deleted.length,1);
}
const emptyImport4518=fixture4518();
await emptyImport4518.import({format:'myGarage-fleet',version:1,vehicles:[{data:{auto:null,records:[]},docs:[]},{data:{auto:{modello:'Auto test'},records:[]},docs:[]}]});
assert.equal(emptyImport4518.data.get('mygarage:active'),'"v-3"');
assert.equal(emptyImport4518.reloads(),1);
console.log('Vehicle creation, switching, import rollback and profile/selection failure isolation passed.');

// Beta 45.19: global destination, seasonal palette, and settings detail consistency.
const dockSource4519=html.slice(html.indexOf('function dockSection4519('),html.indexOf('const navPrev172='));
const dock4519=vm.runInNewContext(dockSource4519+';dockSection4519');
for(const [section,expected] of [[null,-1],[13,-1],[8,8],[6,null],[7,null],[14,null],[20,20],[0,20],[2,20],[4,20],[22,20]])assert.equal(dock4519(section),expected);
const seasonalSource4519=html.slice(html.indexOf('function seasonalActive4519('),html.indexOf('function paletteLocked1726('));
const activeSeason4519=vm.runInNewContext(christmasSource26+seasonSource24+seasonalSource4519+';seasonalActive4519');
for(const [date,enabled,expected] of [[new Date(2026,11,24),true,true],[new Date(2026,11,24),false,false],[new Date(2027,0,3),true,false],[new Date(2027,6,1),true,false],[new Date(2027,9,25),true,true],[new Date(2027,2,28),true,true]])assert.equal(activeSeason4519(date,enabled),expected);
const source4519=fs.readFileSync('garage.js','utf8');
const settingsHelpers4519=source4519.slice(source4519.indexOf('function settingsAppIcon4519('),source4519.indexOf('function settingsLayout34('));
const headingNodes4519={sectionTitle:{},sectionSubtitle:{},sectionIcon:{setAttribute(k,v){this[k]=v},replaceChildren(v){this.icon=v}}};
const settingsContext4519=vm.createContext({$:id=>headingNodes4519[id]});
const branding4523=html.slice(html.indexOf("function themeColor4528("),html.indexOf("function resolveTheme4528("));
vm.runInContext(branding4523+settingsHelpers4519,settingsContext4519);
assert.equal(vm.runInContext("settingsAppIcon4519({christmas:'true'})",settingsContext4519),'icon-christmas.svg');
assert.equal(vm.runInContext("settingsAppIcon4519({season:'easter'})",settingsContext4519),'icon-easter.svg');
assert.equal(vm.runInContext("settingsAppIcon4519({season:'invalid'})",settingsContext4519),'icon.svg');
vm.runInContext("settingsHeading4519('Informazioni','Versione e aggiornamenti',{cloneNode:()=> 'info-icon'})",settingsContext4519);
assert.equal(headingNodes4519.sectionTitle.textContent,'Informazioni');assert.equal(headingNodes4519.sectionIcon.icon,'info-icon');assert.equal(headingNodes4519.sectionIcon['aria-hidden'],'true');
// Exercise the same settings-render wrapper with a simulated page rebuild.
const wrap4519=source4519.slice(source4519.indexOf('const renderSettings4519=renderSettings;'),source4519.indexOf('draw();applyScreen451(currentSection);',source4519.indexOf('const renderSettings4519=renderSettings;')));
let page4519='Personalizza Home',layoutCount4519=0,applied4519=0;
const rerenderCtx4519=vm.createContext({currentSection:6,openingSettings4519:false,$:()=>({querySelector:()=>({dataset:{settingsPage4519:page4519}})}),renderSettings:()=>{page4519=''},decorateSettings4519:()=>{layoutCount4519++;return {openSettings4519:(page,focus)=>{assert.equal(focus,false);page4519=page}}},applyScreen451:i=>{assert.equal(i,6);applied4519++}});
vm.runInContext(wrap4519+';renderSettings()',rerenderCtx4519);
assert.equal(page4519,'Personalizza Home');assert.equal(layoutCount4519,1);assert.equal(applied4519,1);
vm.runInContext("openingSettings4519=true;renderSettings()",rerenderCtx4519);
assert.equal(layoutCount4519,1);
console.log('Dock destinations, seasonal palette boundaries, matching settings icons and settings-page preservation passed.');

// Beta 45.20: remove only the redundant Home card; retain Garage controls and legacy data.
assert.ok(!html.includes('statusHome1728'));assert.ok(!html.includes('status1730'));assert.ok(html.includes('function vehicle178()'));assert.ok(html.includes("sections[21]=['Stato veicolo'"));assert.ok(!fs.readFileSync('garage.css','utf8').includes('status-home1728'));
console.log('Home registration summary removed without removing Garage controls.');

// Beta 45.21: reuse the existing Home controls and compact the range safely.
const homeCode4521=fs.readFileSync('garage.js','utf8');
const arrangement4521=homeCode4521.slice(homeCode4521.indexOf('function arrangeHome4521(){'),homeCode4521.indexOf('arrangeHome4521();'));
const node4521=()=>{
 const flags=new Set();
 return {children:[],style:{},classList:{add:k=>flags.add(k),contains:k=>flags.has(k)},append(...n){this.children.push(...n)},prepend(...n){this.children.unshift(...n)},after(n){this.next=n},replaceChildren(...n){this.children=n},setAttribute(k,v){this[k]=v}};
};
const compact4521=node4521(),welcome4521=node4521(),hero4521=node4521(),header4521=node4521(),tag4521=node4521(),title4521=node4521(),meta4521=node4521(),notice4521=node4521(),park4521=node4521();
header4521.querySelector=()=>tag4521;hero4521.querySelector=s=>({'.vehicle-top421':header4521,'h1':title4521,'.muted':meta4521})[s];
notice4521.onclick=()=>13;park4521.onclick=()=>15;
const ctx4521=vm.createContext({document:{querySelector:()=>hero4521,createElement:node4521},compact:compact4521,welcome:welcome4521,$:id=>({topNotice179:notice4521,parkingHome1610:park4521})[id]});
vm.runInContext(arrangement4521+';arrangeHome4521()',ctx4521);
assert.equal(header4521.children[0],compact4521);assert.equal(welcome4521.next,hero4521);
assert.ok(title4521.hidden&&meta4521.hidden&&tag4521.hidden);
assert.deepEqual(hero4521.next.children,[notice4521,park4521]);
assert.equal(notice4521.onclick(),13);assert.equal(park4521.onclick(),15);
const rangeCode4521=html.slice(html.indexOf('function rangeLevel4521('),html.indexOf('function polishHome4612('));
vm.runInContext(rangeCode4521,ctx4521);
for(const [v,expected] of [['100% carburante',100],['0% carburante',0],['120% carburante',100],['Livello non impostato',null]])assert.equal(vm.runInContext('rangeLevel4521',ctx4521)(v),expected);
for(const [v,expected] of [[null,'none'],[0,'late'],[7,'soon'],[8,'future'],[38,'future']])assert.equal(vm.runInContext('homeDeadlineLevel4521',ctx4521)(v),expected);
for(const label of ['100% carburante','Livello non impostato']){
 const card=node4521(),stats=node4521(),hint=node4521();
 card.querySelector=s=>({'.gaugeValue1715 b':{textContent:'566 km'},'.gaugeValue1715 span':{textContent:label},'.gaugeStats1715':stats,'.range-hint1712':hint})[s];card.onclick=()=>7;
 vm.runInContext('compactRange4521',ctx4521)(card);
 assert.ok(card.classList.contains('range-compact4521'));assert.equal(card.children[3],stats);assert.equal(card.children[4],hint);assert.equal(card.onclick(),7);
 if(label.startsWith('100'))assert.equal(card.children[2].children[0].style.width,'100%');else assert.ok(card.children[2].classList.contains('unknown4521'));
 vm.runInContext('compactRange4521',ctx4521)(card);assert.equal(card.children.length,5);
}
console.log('Compact Home uses the existing controls; range, unknown fuel and deadline colors passed.');

// Beta 45.22: festive greeting before the vehicle header; equal quick-action affordances.
const christmasHome4522=html.slice(html.indexOf('<section id="home">'),html.indexOf('<div id="dashboard"'));
assert.ok(christmasHome4522.indexOf('class="christmas-lights166"')<christmasHome4522.indexOf('class="christmas-greeting166"'));
assert.ok(christmasHome4522.indexOf('class="christmas-greeting166"')<christmasHome4522.indexOf('class="vehicle-top421"'));
assert.ok(html.includes('class="notice-arrow4522" aria-hidden="true"'));
const css4522=fs.readFileSync('garage.css','utf8');
assert.ok(css4522.includes('.count179{grid-column:2;grid-row:1;display:grid;place-items:center'));
assert.ok(css4522.includes(':is(.notice-arrow4522,.park-arrow1610){display:grid;place-items:center;grid-column:3'));
assert.ok(!css4522.includes('#topNotice179>span:last-child{display:none}'));
console.log('Festive greeting order and consistent centered badge and quick-action arrows passed.');

// Beta 45.23: one theme for every logo and install asset, including prebuilt settings.
const attrs4523=()=>({attrs:{},getAttribute(k){return this.attrs[k]},setAttribute(k,v){this.attrs[k]=v}});
const links4523=Object.fromEntries(['apple-touch-icon','icon','manifest'].map(x=>[x,attrs4523()]));
const header4523=attrs4523(),splash4523=attrs4523(),info4523=attrs4523(),dataset4523={};
const doc4523={documentElement:{dataset:dataset4523},querySelector:s=>links4523[s.split('"')[1]],querySelectorAll:s=>s==='.christmas-logo166 img'?[header4523,splash4523]:[info4523]};
const ctx4523=vm.createContext({document:doc4523});
vm.runInContext(branding4523,ctx4523);
const sync4523=vm.runInContext('syncSeasonIcon22',ctx4523),assets4523=vm.runInContext('brandAssets4523',ctx4523);
for(const [data,key] of [[{christmas:'true',palette:'sport'},'christmas'],[{christmas:'false',season:'',palette:'',theme:'dark'},''],[{season:'halloween',palette:'purple'},'halloween'],[{season:'easter'},'easter'],[{season:'newyear'},'newyear'],[{theme:'light'},'light'],...['midnight','sport','amoled','graphite','purple'].map(p=>[{palette:p},p])]){
 for(const k of Object.keys(dataset4523))delete dataset4523[k];Object.assign(dataset4523,data);
 sync4523();const assets=assets4523(dataset4523);
 const suffix=key?'-'+key:'';
 assert.equal(assets.icon,'icon'+suffix+'.svg');
 assert.equal(links4523['apple-touch-icon'].attrs.href,assets.icon);assert.equal(links4523.icon.attrs.href,assets.icon);
 assert.equal(links4523.manifest.attrs.href,assets.manifest);assert.equal(header4523.attrs.src,assets.logo);assert.equal(splash4523.attrs.src,assets.logo);assert.equal(info4523.attrs.src,assets.icon);
 const manifest=JSON.parse(fs.readFileSync(assets.manifest,'utf8'));assert.equal(manifest.id,'./');assert.equal(manifest.start_url,'./');assert.equal(manifest.icons[0].src,assets.icon);
 for(const file of Object.values(assets)){assert.ok(fs.existsSync(file));assert.ok(fs.readFileSync('sw.js','utf8').includes("'"+file+"'"))}
}
const badge4523=vm.runInNewContext(html.slice(html.indexOf('function noticeBadge4523('),html.indexOf('const top179=document'))+';noticeBadge4523');
assert.equal(badge4523(0,false),'');assert.equal(badge4523(0,true),'');assert.ok(badge4523(2,false).includes('>2</span>'));assert.ok(badge4523(2,true).includes('late179'));
console.log('All theme transitions update prebuilt settings, header, splash and installation metadata; zero unread badge omitted.');

// Beta 45.24: each palette and seasonal theme has an independent light variant.
const lightKeys4524=['light','midnight-light','sport-light','amoled-light','graphite-light','purple-light','christmas-light','halloween-light','newyear-light','easter-light'];
const css4524=fs.readFileSync('garage.css','utf8');
const rgb4524=hex=>hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255);
const lum4524=hex=>rgb4524(hex).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((s,x,i)=>s+x*[.2126,.7152,.0722][i],0);
const contrast4524=(x,y)=>(Math.max(lum4524(x),lum4524(y))+.05)/(Math.min(lum4524(x),lum4524(y))+.05);
for(const key of lightKeys4524){
 const active=key==='light'?'':key.replace(/-light$/,'');
 const seasonal=['christmas','halloween','newyear','easter'].includes(active);
 const data={theme:'light',...(seasonal?{season:active,christmas:String(active==='christmas'),palette:'sport'}:{palette:active})};
 for(const k of Object.keys(dataset4523))delete dataset4523[k];Object.assign(dataset4523,data);
 sync4523();assert.equal(dataset4523.brandTheme,key);
 const assets=assets4523(dataset4523);
 assert.equal(assets.icon,'icon-'+key+'.svg');assert.equal(header4523.attrs.src,assets.logo);assert.equal(info4523.attrs.src,assets.icon);
 const manifest=JSON.parse(fs.readFileSync(assets.manifest,'utf8'));assert.equal(manifest.icons[0].src,assets.icon);assert.equal(manifest.id,'./');
 const rule=css4524.split('html[data-theme=light][data-brand-theme="'+key+'"]{')[1].split('}')[0];
 const get=n=>rule.match(new RegExp('--'+n+':(#[0-9a-f]{6})'))[1];
 assert.equal(get('card'),'#ffffff');assert.equal(manifest.background_color,get('bg'));assert.ok(lum4524(get('bg'))>.8);
 for(const bg of ['bg','card','input','surface'])for(const fg of ['text','muted','accent'])assert.ok(contrast4524(get(bg),get(fg))>=4.5,key+': '+bg+'/'+fg);
 for(const asset of Object.values(assets)){assert.ok(fs.existsSync(asset));assert.ok(fs.readFileSync('sw.js','utf8').includes("'"+asset+"'"))}
 assert.ok(rule.includes('color-scheme:light'));
}
assert.ok(css4524.includes('main>header .christmas-logo166 img{background:transparent!important'));
assert.ok(html.includes('b.dataset.palettePreview=v'));
console.log('All ten light themes use light surfaces, readable contrast, matching preview and install icons.');

// Beta 45.25: light splash credits and explicit seasonal palette lock.
const statusCode4525=html.slice(html.indexOf('function paletteStatus4525('),html.indexOf('function seasonalActive4519('));
const helpers4525=vm.runInNewContext(statusCode4525+';({paletteStatus4525,seasonStatus4525})');
assert.equal(helpers4525.paletteStatus4525(false,'Royal Purple'),'Palette selezionata: Royal Purple');
assert.ok(helpers4525.paletteStatus4525(true,'Royal Purple').includes('Disattiva i temi stagionali'));
assert.ok(helpers4525.paletteStatus4525(true,'Royal Purple').includes('Palette salvata: Royal Purple'));
for(const [data,expected] of [[{christmas:'true'},'Christmas Edition'],[{season:'halloween'},'Halloween'],[{season:'newyear'},'Capodanno'],[{season:'easter'},'Pasqua']])assert.equal(helpers4525.seasonStatus4525(true,data),expected+' · Tema attivo');
assert.equal(helpers4525.seasonStatus4525(false,{christmas:'true'}),'Temi stagionali disattivati.');
assert.ok(html.includes('appearance.insertBefore(status,palette)'));
assert.ok(html.includes('appearance.insertBefore(node,paletteHeading4525)'));
assert.ok(html.includes('b.disabled=paletteLocked1726()'));
const css4525=fs.readFileSync('garage.css','utf8');
assert.ok(css4525.includes('#splash7 .splash-credit7{color:var(--text);font-weight:600}'));
assert.ok(css4525.includes('#splash7 .splash-partners7 span{color:var(--muted);font-weight:500}'));
assert.ok(css4525.includes('#detail .palette-choice1725:disabled{opacity:1!important;cursor:not-allowed;border-style:dashed!important}'));
console.log('Light splash credits, readable disabled previews, and explicit seasonal lock passed.');

// Beta 45.26: profile schema, greeting, asset bounds, local fleet restore.
const profileSource4526=fs.readFileSync('garage.js','utf8');
const identitySource4526=profileSource4526.slice(profileSource4526.indexOf('const icons45='),profileSource4526.indexOf('function paintVehicleIdentity45('));
const helpersSource4526=profileSource4526.slice(profileSource4526.indexOf('function profileText4526('),profileSource4526.indexOf('function paintProfileIdentity45('));
const profile4526=vm.runInNewContext(identitySource4526+helpersSource4526+';({normalizeProfile4526,profileFullName4526,profileGreeting4526,profilePhoto4526})');
const old4526=profile4526.normalizeProfile4526({name:' Francesco ',identity45:{icon:'initials',color:'blue'}});
assert.equal(old4526.name,'Francesco');assert.equal(old4526.surname,'');assert.equal(old4526.homeAvatar,false);assert.equal(profile4526.profileGreeting4526(old4526,9),'Buongiorno, Francesco');
const photo4526='data:image/jpeg;base64,/9j/AAAA';
const updated4526=profile4526.normalizeProfile4526({name:'Francesco',surname:'Rossi',nickname:'Frank',greeting:'nickname',homeAvatar:true,identity45:{icon:'car',color:'purple'},photo:photo4526});
assert.equal(profile4526.profileFullName4526(updated4526),'Francesco Rossi');
assert.equal(profile4526.profileGreeting4526(updated4526,14),'Buon pomeriggio, Frank');
assert.equal(profile4526.profileGreeting4526({...updated4526,greeting:'full'},20),'Buonasera, Francesco Rossi');
assert.equal(profile4526.profileGreeting4526({...updated4526,greeting:'none'},9),'Buongiorno');
assert.equal(profile4526.profilePhoto4526(photo4526),photo4526);
for(const invalid of ['https://example.com/image.jpg','data:image/svg+xml;base64,aaaa','data:image/jpeg;base64,aaaa','data:image/jpeg;base64,/9j/'+('A'.repeat(180000))])assert.equal(profile4526.profilePhoto4526(invalid),null);
assert.equal(profile4526.normalizeProfile4526({nickname:'a'.repeat(100),homeAvatar:'true',greeting:'invalid'}).nickname.length,40);
assert.equal(profile4526.normalizeProfile4526({homeAvatar:'true'}).homeAvatar,false);
const restoredProfile4526=fixture4518();
await restoredProfile4526.import({...fleet4518,profile:updated4526});
const stored4526=JSON.parse(restoredProfile4526.data.get('mygarage:profile'));
for(const key of ['name','surname','nickname','photo','greeting','homeAvatar'])assert.equal(stored4526[key],updated4526[key]);
assert.ok(profileSource4526.includes("openers.set('Profilo',show)"));
assert.ok(profileSource4526.includes("if(first&&typeof user==='string')garageWrite('profile'"));
assert.ok(!profileSource4526.includes("data-profile-links"));
assert.ok(profileSource4526.includes("updateGreeting1731=function()"));
assert.ok(profileSource4526.includes("canvas.width=canvas.height=256"));
console.log('Legacy profiles, local photo bounds, personalized greetings, full backup restore and integrated profile navigation passed.');

// Beta 45.27: profile owns identity; general settings and garage navigation stay in their original menus.
const profilePage4527=profileSource4526.slice(profileSource4526.indexOf('function buildProfilePage4526('),profileSource4526.indexOf('function settingsLayout34('));
for(const duplicate of ['Preferenze e dati','Aspetto e temi','Notifiche','Dati e sicurezza','data-garage','Apri il mio garage'])assert.ok(!profilePage4527.includes(duplicate),duplicate);
assert.ok(profilePage4527.includes('Dati personali'));assert.ok(profilePage4527.includes('Personalizza il saluto'));assert.ok(profilePage4527.includes('data-count'));assert.ok(profilePage4527.includes('data-favorite'));
assert.ok(profileSource4526.includes("['Personalizzazione',['Aspetto e temi','Personalizza Home','Interazioni']]"));assert.ok(profileSource4526.includes("['Garage',['Il mio garage','Notifiche']]"));assert.ok(profileSource4526.includes("['Supporto e sicurezza',['Dati e sicurezza','Informazioni']]"));
console.log('Profile shortcuts removed, original settings and garage summary retained.');

// Beta 45.28: all theme state is resolved before any splash or app paint.
const bootSource4528=html.slice(html.indexOf('function christmasSeason166('),html.indexOf('applyBootTheme4528();\ndocument.documentElement.dataset.booting4529'));
const resolve4528=vm.runInNewContext(bootSource4528+';resolveTheme4528');
const cases4528=[
 [{theme:'dark'},{palette:'purple'},new Date(2026,11,24),false,'christmas'],
 [{theme:'light'},{palette:'purple'},new Date(2026,11,24),false,'christmas-light'],
 [{theme:'auto'},{palette:'purple'},new Date(2026,11,24),true,'christmas-light'],
 [{theme:'auto'},{palette:'purple'},new Date(2026,11,24),false,'christmas'],
 [{theme:'light'},{season:false,palette:'purple'},new Date(2026,11,24),true,'purple-light'],
 [{theme:'dark'},{season:false,palette:'sport'},new Date(2026,11,24),false,'sport'],
 [{theme:'dark'},{palette:'sport'},new Date(2026,9,31),false,'halloween'],
 [{theme:'light'},{palette:'sport'},new Date(2026,11,31),false,'newyear-light'],
 [{theme:'light'},{palette:'midnight'},new Date(2027,2,28),false,'easter-light'],
 [{},{},new Date(2027,6,1),false,'']
];
for(const [prefs,smart,date,system,key] of cases4528){
 const state=resolve4528(prefs,smart,date,system);
 assert.equal(assets4523(state).logo,'logo'+(key?'-'+key:'')+'.svg');
 assert.equal(state.christmas==='true',key.startsWith('christmas'));
}
assert.ok(html.indexOf('applyBootTheme4528();\ndocument.documentElement.dataset.booting4529')<html.indexOf('<body>'));
assert.ok(html.includes('window.finishSplash7=finish;applyBootTheme4528();splash.hidden=false;'));
assert.ok(!html.includes('window.finishSplash7?.()'));
assert.ok(!html.includes('<img src="logo.svg" alt="myGarage"'));
assert.ok(html.includes("document.addEventListener('DOMContentLoaded',()=>finish(),{once:true})"));
console.log('First-paint theme resolution, seasonal precedence, splash branding and readiness passed.');

// Beta 45.29: initial visual state has no dependency on store.js, CSS or an image request.
const boot4529=vm.runInNewContext(bootSource4528+';({bootPrefs4529,splashLogo4529})');
const ownStorage4529={getItem:k=>({'mygarage:vehicles':'[{"id":"a"},{"id":"b"}]','mygarage:active':'"b"','mygarage:vehicle:b:prefs':'{"theme":"light"}','mygarage:vehicle:b:smartPrefs178':'{"palette":"purple","season":false}'})[k]??null};
const p4529=boot4529.bootPrefs4529(ownStorage4529);assert.equal(p4529.prefs.theme,'light');assert.equal(p4529.smart.palette,'purple');assert.equal(p4529.smart.season,false);
for(const file of fs.readdirSync('.').filter(f=>/^logo.*\.svg$/.test(f)))assert.equal(decodeURIComponent(boot4529.splashLogo4529(file).split(',')[1]),fs.readFileSync(file,'utf8'));
assert.ok(html.indexOf("applyBootTheme4528();\ndocument.documentElement.dataset.booting4529")<html.indexOf('src="garage-store.js"'));
assert.ok(html.indexOf('id="splash7"')<html.indexOf('src="garage-store.js"'));
assert.ok(!html.includes('rel="manifest" href="manifest.webmanifest"'));
assert.ok(html.includes('html[data-booting4529=true] main{visibility:hidden}'));
assert.ok(html.includes('id="splashLogo4529"'));
assert.ok(html.includes("window.addEventListener('pagehide',snapshot);window.addEventListener('pageshow',resume)"));
// Simulate the full splash controller, including an iOS background/return after the first launch.
const events4529={},docEvents4529={},timers4529=new Map(),frames4529=[],cls4529=new Set();let timerId4529=0;
const splashNode4529={hidden:false,classList:{add:x=>cls4529.add(x),remove:x=>cls4529.delete(x)},setAttribute(){},removeAttribute(){}};
const doc4529={documentElement:{dataset:{booting4529:'true'}},getElementById:()=>splashNode4529,addEventListener:(name,fn)=>docEvents4529[name]=fn,hidden:false};
const context4529={document:doc4529,navigator:{standalone:true},window:{matchMedia:()=>({matches:false}),addEventListener:(name,fn)=>events4529[name]=fn},applyBootTheme4528(){},requestAnimationFrame:fn=>frames4529.push(fn),performance:{now:()=>0},setTimeout:(fn,delay)=>{const id=++timerId4529;timers4529.set(id,{fn,delay});return id},clearTimeout:id=>timers4529.delete(id)};
vm.runInNewContext(html.slice(html.indexOf('(function(){\n const splash=document.getElementById'),html.indexOf('</script><script src="garage-store.js">')),context4529);
assert.equal(splashNode4529.hidden,false);
while(frames4529.length)frames4529.shift()();docEvents4529.DOMContentLoaded();
assert.equal(doc4529.documentElement.dataset.booting4529,'true');
[...timers4529.values()].find(x=>x.delay===4000).fn();
assert.equal(doc4529.documentElement.dataset.booting4529,undefined);assert.ok(cls4529.has('splash-done7'));
[...timers4529.values()].find(x=>x.delay===650).fn();assert.equal(splashNode4529.hidden,true);
doc4529.hidden=true;docEvents4529.visibilitychange();assert.equal(splashNode4529.hidden,false);assert.ok(cls4529.has('splash-snapshot4529'));
doc4529.hidden=false;docEvents4529.visibilitychange();assert.equal(splashNode4529.hidden,true);assert.ok(!cls4529.has('splash-snapshot4529'));
console.log('Inline splash assets, independent initial theme and instant standalone resume passed.');

// Beta 45.30: legacy date, odometer and reminder outputs are preserved on large ledgers.
const dateCode4530=html.slice(html.indexOf('const dateCache4530='),html.indexOf('const remaining=r=>'));
const driveCode4530=html.slice(html.indexOf('function validDriveRow4530('),html.indexOf('function driveValid('));
const domain4530=vm.runInNewContext(dateCode4530+driveCode4530+';({day,parseDay4530,driveRows,driveStats,latestOdometer4530,dateCache4530})');
for(const [d,valid] of [['2024-02-29',true],['2025-02-29',false],['2026-04-31',false],['1000-01-01',true],['0999-01-01',false],['2026-12-24',true],['2026-1-01',false]]){
 assert.equal(Number.isFinite(domain4530.day(d)),valid);assert.equal(domain4530.day(d),domain4530.parseDay4530(d));
}
const sample4530=[{section:3,data:'2025-01-01',km:100},{section:3,data:'2025-01-01',km:110},{section:3,data:'2025-02-01',km:120},{section:3,data:'2025-02-30',km:999999},{section:3,data:'9999-12-31',km:999999},{section:2,data:'2025-12-31',km:999999},{section:3,data:'2025-03-01',km:''}];
assert.equal(domain4530.latestOdometer4530(sample4530,80),domain4530.driveStats(sample4530,80).km);
assert.equal(domain4530.latestOdometer4530([],80),80);assert.equal(domain4530.latestOdometer4530([],null),null);
const large4530=Array.from({length:20000},(_,i)=>({id:String(i),section:i%3===0?3:4,data:'2025-01-'+String(i%28+1).padStart(2,'0'),km:i,kmTarget:i+1000,stato:'planned'}));
const unchanged4530=JSON.stringify(large4530);
assert.equal(domain4530.latestOdometer4530(large4530,0),domain4530.driveStats(large4530,0).km);
assert.equal(JSON.stringify(large4530),unchanged4530);
for(let y=2000;y<2400;y++)for(let m=1;m<=12;m++)domain4530.day(y+'-'+String(m).padStart(2,'0')+'-01');
assert.ok(domain4530.dateCache4530.size<=4096);
const alertSource4530=html.slice(html.indexOf('const alerts178='),html.indexOf('function ',html.indexOf('const unread178=')));
let reads4530=0,kmCalls4530=0;
const alertsCtx4530={records:()=>{reads4530++;return large4530},get:()=>({km:0}),latestOdometer4530:()=>{kmCalls4530++;return 19000},due:r=>r.section===4,remaining:r=>45,kmDue:(r,k)=>r.kmTarget-k,prefs178:()=>({read:['1|2025-01-02']})};
const alertFns4530=vm.runInNewContext(alertSource4530+';({alerts178,unread178})',alertsCtx4530);
const found4530=alertFns4530.alerts178();
assert.equal(found4530.length,large4530.filter(r=>r.section===4&&r.kmTarget-19000<=1000).length);
assert.equal(reads4530,1);assert.equal(kmCalls4530,1);
assert.equal(alertFns4530.unread178(found4530),found4530.length-1);assert.equal(reads4530,1);
const homeScan4530=vm.runInNewContext(html.slice(html.indexOf('function nextHome4530('),html.indexOf("uiFlow437.addRefresh('refreshOld'"))+';nextHome4530',{due:r=>r.stato==='planned',remaining:r=>Number(r.data.slice(-2))-10});
const result4530=homeScan4530([{id:'late',section:1,data:'2025-01-01',stato:'planned'},{id:'first',section:1,data:'2025-01-11',stato:'planned'},{id:'second',section:1,data:'2025-01-12',stato:'planned'},{id:'service',section:4,data:'2025-01-15',stato:'planned'}]);
assert.equal(result4530.deadline.id,'first');assert.equal(result4530.maintenance.id,'service');
const wake4530=vm.runInNewContext(html.slice(html.indexOf('function coalesceWake4530('),html.indexOf('const wakeRefresh4530='))+';coalesceWake4530');let renders4530=0,visible4530=true;const queue4530=[];const schedule4530=wake4530(()=>renders4530++,f=>queue4530.push(f),()=>visible4530);
schedule4530();schedule4530();schedule4530();assert.equal(queue4530.length,1);queue4530.shift()();assert.equal(renders4530,1);
schedule4530();visible4530=false;queue4530.shift()();assert.equal(renders4530,1);schedule4530();assert.equal(queue4530.length,0);
assert.ok(!html.includes('void el.offsetWidth'));assert.ok(!html.includes('void root.offsetWidth'));
const js4530=fs.readFileSync('garage.js','utf8');assert.ok(js4530.includes("animateScreen(i===20?garageView172:entering?$('detail'):$('content')"));
console.log('Large-ledger parity, bounded date cache, single-pass alerts, coalesced wake and unified motion passed.');

// Beta 45.31: context-aware utility navigation, cross-field search, calendar focus and cost periods.
const menu4531=vm.runInNewContext(html.slice(html.indexOf('function backTarget4531('),html.indexOf('const menuOrigins4531='))+';({backTarget4531,rememberOrigin4531})');
const origins4531=new Map();
menu4531.rememberOrigin4531(15,null,origins4531);assert.equal(menu4531.backTarget4531(15,origins4531),-1);
menu4531.rememberOrigin4531(14,15,origins4531);assert.equal(menu4531.backTarget4531(14,origins4531),-1);
menu4531.rememberOrigin4531(14,4,origins4531);assert.equal(menu4531.backTarget4531(14,origins4531),4);
menu4531.rememberOrigin4531(15,20,origins4531);assert.equal(menu4531.backTarget4531(15,origins4531),20);assert.equal(menu4531.backTarget4531(13,origins4531),-1);
const sections4531=Array.from({length:23},(_,i)=>['Sezione '+i]);sections4531[4]=['Manutenzione'];sections4531[8]=['Calendario'];sections4531[16]=['Viaggi'];
const searches4531=vm.runInNewContext(html.slice(html.indexOf('function searchKey4531('),html.indexOf('function search16()'))+';({searchableRows4531,openSearchResult4531})',{sections:sections4531,label:r=>r.descrizione,dateFmt:d=>d.split('-').reverse().join('/'),focusCalendar4531:d=>{selected4531=d},go:i=>{destination4531=i}});
let selected4531,destination4531;
const records4531=[{section:4,descrizione:'Cambio olio',note:'Qualità premium',data:'2025-01-03'},{section:4,descrizione:'Cambio olio',note:'Qualità premium',data:'2025-02-02'},{section:8,descrizione:'Visita officina',data:'2025-02-15'},{section:99,descrizione:'Cambio olio',data:'2025-01-01'}];
const smart4531=[{kind:'trip',title:'Gita a Roma',note:'Autostrada',date:'2025-02-09'}];
assert.equal(searches4531.searchableRows4531(records4531,smart4531,'qualita cambio').length,2);
assert.equal(searches4531.searchableRows4531(records4531,smart4531,'qualita cambio')[0].date,'2025-02-02');
assert.equal(searches4531.searchableRows4531(records4531,smart4531,'roma autostrada')[0].section,16);
assert.equal(searches4531.searchableRows4531(records4531,smart4531,'15/02/2025')[0].section,8);
assert.equal(searches4531.searchableRows4531(records4531,smart4531,'   ').length,0);
searches4531.openSearchResult4531({section:8,date:'2025-02-15'});assert.equal(destination4531,8);assert.equal(selected4531,'2025-02-15');
searches4531.openSearchResult4531({section:99});assert.equal(destination4531,8);
const calendar4531=vm.runInNewContext("let calSelected='2025-01-01',calMonth='2025-01';"+html.slice(html.indexOf('function focusCalendar4531('),html.indexOf('function editRecord('))+';({focusCalendar4531,read:()=>[calSelected,calMonth]})',{day:domain4530.day});assert.equal(calendar4531.focusCalendar4531('2025-03-15'),true);assert.equal(calendar4531.read().join('/'),'2025-03-15/2025-03');assert.equal(calendar4531.focusCalendar4531('2025-02-30'),false);
const compare4531=vm.runInNewContext(html.slice(html.indexOf('function vehicleComparison4531('),html.indexOf('function tyreValid452('))+';vehicleComparison4531',{driveRows:domain4530.driveRows,sum14:a=>a.reduce((n,r)=>n+(Number(r.importo)||0),0),tyreExpense453:r=>r.section===9&&r.tyreExpense453});
const cost4531=compare4531([{section:3,km:100,data:'2025-01-01'},{section:3,km:200,data:'2025-02-01'},{section:2,importo:80,data:'2024-12-01'},{section:2,importo:30,data:'2025-01-15'},{section:4,stato:'planned',importo:100,data:'2025-01-15'},{section:9,tyreExpense453:true,importo:20,data:'2025-02-01'}]);
assert.equal(cost4531.total,130);assert.equal(cost4531.costKm,.5);assert.equal(compare4531([]).costKm,null);
assert.ok(html.includes("if(mode==='edit')return maintenanceEditor43(r,i===8?8:4)"));
assert.ok(html.includes("if(returnTo===8&&next.data!==existing?.data)focusCalendar4531(next.data);openSection(returnTo)"));
assert.ok(html.includes("['#178fa1','Pagamenti effettuati']"));
assert.ok(js4530.includes("esc(a.currentValue??'')"));
console.log('Contextual utility back, normalized search, calendar focus, and period-aligned vehicle costs passed.');

// Beta 45.32: exercise Home recovery and repeated history entries.
{
 const elements=new Map(),vehicles=[];
 const el=k=>{
  if(!elements.has(k))elements.set(k,{querySelector:s=>el(k+s),classList:{toggle:(key,v)=>el(k)[key]=v},setAttribute(){},append(){}});
  return elements.get(k);
 };
 let action;
 const ctx={garageConfiguredVehicles:()=>vehicles,garageActive:'empty',garageRead:()=>'',get:()=>({}),nameOf:()=>'',paintVehicleIdentity45(){},renderPlate(){},updateGreeting1731(){},bar:el('bar'),compact:el('compact'),welcome:el('welcome'),garageCount4614:el('count'),garageMenuTitle4614:el('title'),$:el,document:{querySelector:el},vehiclePicker:()=>action='pick',setup:()=>action='setup'};
 const src=js4530;
 vm.runInNewContext(src.slice(src.indexOf("welcome.querySelector('#mgStart').onclick"),src.indexOf('function vehiclePicker('))+src.slice(src.indexOf('function draw(){'),src.indexOf("bar.querySelector('.mg-vehicle-trigger').onclick")),ctx);
 ctx.draw();el('welcome#mgStart').onclick();assert.equal(action,'setup');assert.ok(el('home')['no-vehicle4532']);
 vehicles.push({id:'car'});ctx.draw();el('welcome#mgStart').onclick();assert.equal(action,'pick');assert.equal(el('welcome').hidden,false);
 ctx.garageActive='car';ctx.draw();assert.equal(el('welcome').hidden,true);assert.equal(el('home')['no-vehicle4532'],false);
 let pop;
 const origins=new Map(),routes={sections:sections4531,menuOrigins4531:origins,window:{addEventListener:(k,fn)=>pop=fn},openSection(){},showHome(){}};
 const start=html.indexOf("window.addEventListener('popstate',e=>{const i=e.state?.mygarage");
 vm.runInNewContext(html.slice(start,html.indexOf('});refresh()',start)+3),routes);
 for(const i of [14,15]){
  for(const origin of [-1,20,4,-1,99]){pop({state:{mygarage:i,origin4532:origin}});assert.equal(menu4531.backTarget4531(i,origins),origin===99?20:origin)}
 }
 console.log('Home setup, vehicle recovery and utility history passed.');
}

// Garage is a dedicated view. It has no sections[20] descriptor.
{
 const hidden=new Set(['garage']),log=[],sections=[];
 sections[8]=['Calendario'];
 const node=id=>({classList:{add:()=>hidden.add(id),remove:()=>hidden.delete(id)}});
 const dock={},ctx={sections,currentSection:null,returningMenu4531:false,menuOrigins4531:new Map(),
  $:id=>id==='dock'?dock:node(id),garageView172:node('garage'),document:{querySelector:()=>({})},window:{scrollTo(){}},
  history:{pushState:s=>log.push(s.mygarage)},refresh(){},navActive(){},animateScreen(){},applyScreen451(){},
  rememberOrigin4531(){},uiFlow437:{addRoute:(_,route)=>ctx.openSection=(i,h)=>route(()=>assert.fail('unexpected fallback'),i,h)}};
 const line=(source,start)=>source.split('\n').find(l=>l.startsWith(start));
 const click=html.match(/\$\('dock'\)\.onclick=e=>\{[^}]+\}/)[0];
 vm.runInNewContext([line(html,'function go(i)'),line(html,"uiFlow437.addRoute('openPrev172'"),js4530.slice(js4530.indexOf('const garageOpen451='),js4530.indexOf('const garageHome451=')),click].join('\n'),ctx);
 const press=n=>dock.onclick({target:{closest:()=>({dataset:{nav:String(n)}})}});
 press(99);assert.equal(ctx.currentSection,null);
 press(20);assert.equal(ctx.currentSection,20);assert.ok(hidden.has('home')&&!hidden.has('garage'));
 press(20);assert.deepEqual(log,[20]);
 ctx.currentSection=8;ctx.openSection(20,true);assert.equal(ctx.currentSection,20);assert.deepEqual(log,[20]);
 console.log('Garage dock click, repeat tap and history restoration passed.');
}
