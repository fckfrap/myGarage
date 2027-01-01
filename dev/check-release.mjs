import {readFileSync as read, existsSync} from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const file=name=>read(new URL(name,import.meta.url),'utf8');
const shell=file('account-shell.txt'), worker=file('sw.js'), v=JSON.parse(file('version.json')).version;
for(const f of ['account-shell.txt','index.html','account-preview.html','account-gate.js','sw.js'])assert(file(f).includes(v),f);
for(const f of ['auth.html','index.html','onboarding.html','account-garage.js'])assert(file(f).includes('licenses.html'),f);
assert(!/Powered by OpenAI|splash-partners7|feedback-account.js|mygarage-documents:/.test(shell));
for(const m of shell.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
for(const name of ['account-garage.js','account-settings.js','account-gate.js','vendor/supabase.js','sw.js'])new vm.Script(file(name));
const files=vm.runInNewContext(worker.split('const files=')[1].split(';')[0]);
for(const f of files)assert(existsSync(new URL(f.split('?')[0],import.meta.url)),f);
for(const f of ['licenses.html','vendor/supabase.js','account-shell.txt','account-garage.js'])assert(files.some(x=>x.split('?')[0]===f));
const page=file('licenses.html');
for(const s of ['Francesco Pio Giuseppe Caiazza','Lucide','Feather','Liberation Sans','OpenStreetMap','Supabase','Apache License','MIT License'])assert(page.includes(s),s);
console.log(v,'Licenze, risorse e sintassi verificate');

// Exercise the actual update check without reaching the network.
const parser=shell.match(/^const versionTuple7=.*$/m)[0];
const comparator=shell.match(/^function newer7.*$/m)[0];
const updater=shell.match(/async function update7[\s\S]*?updateBusy7=false}}/)[0];
const status={append(b){this.action=b}}, banner={querySelector:()=>({})};
const ctx={AbortController,setTimeout,clearTimeout,URL,navigator:{onLine:true},
 document:{createElement:()=>({})},location:{href:'https://example.org/dev/',replace(url){this.next=url}},
 $:key=>({updateStatus:status,updateBanner14:banner,settingsTop:{classList:{toggle(){}}}})[key],
 BUILD:'1.0.0-dev.21',updateBusy7:false};
vm.runInNewContext([parser,comparator,updater].join('\n'),ctx);
assert(ctx.newer7('1.0.0-dev.10','1.0.0-dev.9'));
assert(ctx.newer7('1.0.0','1.0.0-dev.42.2'));
ctx.fetch=async()=>({ok:true,json:async()=>({version:v})});
await ctx.update7(true);
assert.equal(status.action.textContent,'Aggiorna');
status.action.onclick();
assert.equal(ctx.location.next.searchParams.get('v'),v);
ctx.BUILD=v;
await ctx.update7(true);
assert.equal(status.textContent,'Versione aggiornata.');
ctx.fetch=async()=>({ok:false,status:503});
await ctx.update7(true);
assert.match(status.textContent,/503/);
ctx.fetch=async()=>({ok:true,json:async()=>({version:'invalid'})});
await ctx.update7(true);
assert.match(status.textContent,/non valida/);
ctx.fetch=async()=>{throw Error()};
ctx.navigator.onLine=false;
await ctx.update7(true);
assert.match(status.textContent,/offline/);
console.log('Controllo aggiornamenti verificato');

const reminders=file('reminders.js');
const due43=r=>r.stato!=='done';
const planner=vm.runInNewContext(reminders+';reminderPlan24',{due:due43});
const start=new Date(2026,11,25,8);
const base43={section:1,data:'2026-12-25'};
assert.equal(planner([],start).length,0);
const sample43=[{active:true,rows:[base43,{...base43,section:4},{...base43,section:22,categoria:'Finanziamento'},
 {...base43,section:8,ora:'12:00',avvisi:[0,0]},{...base43,stato:'done',data:'2027-01-30'}],
 park:{time:'saved',end43:+new Date(2026,11,25,15)}},{rows:[base43]}];
const plan43=planner(sample43,start);
assert.equal(plan43.length,4);assert.equal(plan43[0].section,13);
assert.equal(plan43[0].label,'Scadenze · Manutenzione · Rate');
assert.equal(plan43[1].at.getHours(),12);assert.equal(plan43[2].at.getMinutes(),50);
assert.equal(planner(sample43,start,{time:'10:00',days:[0]})[0].at.getHours(),10);
assert.equal(planner(sample43,new Date(2026,11,25,16)).length,0);
let permission='denied',saved=false,pending=[{id:7}],button;
const host={replaceChildren(){},append(el){if(el.type==='button')button=el}};
const api={requestPermissions:async()=>({display:permission}),checkPermissions:async()=>({display:permission}),
 getPending:async()=>({notifications:pending}),schedule:async({notifications})=>pending.push(...notifications),
 cancel:async({notifications})=>{pending=pending.filter(a=>!notifications.some(b=>a.id===b.id))}};
const win={addEventListener(){}};
vm.runInNewContext(reminders,{setTimeout,clearTimeout,window:win,document:{addEventListener(){},getElementById:id=>id==="pushSettings14"?host:null,createElement:()=>({append(){},querySelectorAll:()=>[{},{}],querySelector:()=>({})})},
 garageActive:"test",garageRead:(k,d)=>k==="localAlerts24"?saved:d,garageWrite:(_,v)=>saved=v,garageConfiguredVehicles:()=>[{id:'test'}],
 garageVehicleRead:(_,k)=>k==='records'?Array.from({length:70},(_,i)=>({section:1,data:(2090+i)+'-12-31'})):null,due:()=>true});
win.nativeAlerts24=api;
win.renderPush14();
button.onclick();await new Promise(setImmediate);assert.equal(saved,false);assert.equal(pending.length,1);
permission='granted';button.onclick();await new Promise(setImmediate);assert.equal(saved,true);assert.equal(pending.length,61);
await win.stopAlerts24();assert.deepEqual(pending,[{id:7}]);
{
 let alarm43,box43,route43;
 const now43=Date.now(),end43=now43+30000;
 const element43=()=>({style:{},setAttribute(){},remove(){},append(...nodes){this.nodes=nodes}});
 const env43={window:{addEventListener(){}},document:{addEventListener(){},getElementById:()=>null,
 createElement:element43,body:{append:box=>box43=box}},
 Date:class extends Date{constructor(...a){super(...(a.length?a:[now43]))}static now(){return end43}},
 garageActive:'v',garageRead:(k,d)=>k==='foreground43'?true:d,
 garageConfiguredVehicles:()=>[{id:'v'}],garageVehicleRead:(id,k,d)=>k==='parking165'?{time:'ok',end43}:d,
 setTimeout:fn=>alarm43=fn,clearTimeout(){},go:i=>route43=i};
 vm.runInNewContext(reminders,env43);
 alarm43();assert.match(box43.nodes[0].textContent,/La sosta è terminata alle/);box43.nodes[0].onclick();assert.equal(route43,15);
}
console.log('Promemoria locali verificati con API simulata');

const garage=file('account-garage.js');
const backupEnv={crypto,TextEncoder,TextDecoder,Blob,atob,btoa,backupMax16:100*1024*1024,
 passwordDialog12:async()=>'test-password-25'};
vm.createContext(backupEnv);
vm.runInContext(file('backup-crypto.js'),backupEnv);
vm.runInContext(garage.slice(garage.indexOf('function size25'),garage.indexOf('async function exportAll(')),backupEnv);
const sample=JSON.stringify({format:'myGarage-fleet',version:1,vehicles:[{data:{records:[]},docs:[]}]});
const encrypted=await backupEnv.MG_BACKUP_CRYPTO.encrypt(sample,'test-password-25');
const readAs=(body,size=body.length)=>backupEnv.loadBackup25({size,text:async()=>body});
assert.equal(JSON.stringify(await readAs(sample)),sample);
assert.equal(JSON.stringify(await readAs(encrypted)),sample);
const overLimit=backupEnv.backupMax16+1;
await assert.rejects(readAs(sample,overLimit),/100 MiB/);
assert.equal(JSON.stringify(await readAs(encrypted,overLimit)),sample);
await assert.rejects(readAs(encrypted,backupEnv.MG_BACKUP_CRYPTO.maxFile+1),/limite/);
backupEnv.passwordDialog12=async()=>null;
assert.equal(await readAs(encrypted),null);
assert.equal(backupEnv.inventory25([{blob:{size:512}},{blob:{size:512}}]),'2 allegati · 1 KiB');
console.log('Backup e conteggio degli allegati verificati');

for(const name of ['terms.html','privacy.html','licenses.html','native-licenses.html']){
 const html=file(name);
 assert(files.includes(name),name);
 for(const [,target] of html.matchAll(/href="([\w-]+\.html)(?:#[^"]+)?"/g))assert(files.includes(target),target);
 assert(html.includes('lang="it"'),name);
}
assert(file('privacy.html').includes('id="cancellazione"'));
assert(file('auth.html').includes('id="signupInfo" hidden'));
assert(file('auth-page.js').includes("$('signupInfo').hidden=m!=='signup'"));
new vm.Script(file('auth-page.js'));
for(const name of ['auth.html','index.html','onboarding.html']){
 for(const [img] of file(name).matchAll(/<img\b[^>]*>/gi))assert(/\balt="[^"]*"/.test(img),name);
}
console.log('Pagine informative e collegamenti locali verificati');

const planSource=file('account-settings.js').split('async function readGrant')[1].split('window.showPlan27=')[0];
for(const granted of [true,false]){
 const window={MG_VERIFIED_ACCOUNT:'test'};
 const client={rpc:async name=>{assert.equal(name,'mdb_plan32');assert.ok(!granted);return {data:[]}},from(table){
  assert.equal(table,'mdb_founder');
  return {select:()=>({eq:(key,id)=>{
   assert.equal(key,'user_id');assert.equal(id,'test');
   return {maybeSingle:async()=>({data:granted?{granted_at:'test'}:null})};
  }})};
 }};
 vm.runInNewContext('async function readGrant'+planSource,{window,client,check:r=>{if(r.error)throw r.error;return r.data}});
 const result=await window.myDriveBasePlan();
 for(const key of ['founder','plus','adFree','earlyAccess','unlimitedVehicles'])assert.equal(result[key],granted);
 if(!granted){
  for(const state of ['active','expired','revoked']){
   client.rpc=async()=>({data:[{state,auto_renew:false}]});
   const plan=await window.myDriveBasePlan();
   assert.equal(plan.plus,state==='active');
   assert.equal(plan.founder,false);
  }
  client.rpc=async()=>({error:Error('offline')});
  await assert.rejects(window.myDriveBasePlan(),/offline/);
 }
}

let savedProfile={name:'Test',photo:'existing'};
const profileEnv={garageRead:()=>savedProfile,garageWrite:(k,v)=>{assert.equal(k,'profile');savedProfile=v}};
const functions=garage.slice(garage.indexOf('const colors45='),garage.indexOf('function vehicleIcon45'))+
 garage.slice(garage.indexOf('function profileText4526'),garage.indexOf('function profileFullName4526'));
vm.runInNewContext(functions,profileEnv);
const fleet27={format:'myGarage-fleet',version:1,vehicles:[{}]};
assert.equal(profileEnv.profileFromBackup27(fleet27),null);
const patch27=profileEnv.profileFromBackup27({...fleet27,profile:{nickname:'Demo',surname:'Backup',founder:true}});
profileEnv.saveProfile27(patch27);
assert.deepEqual({...savedProfile},{name:'Test',surname:'Backup',photo:'existing',nickname:'Demo'});
console.log('Ripristino parziale profilo verificato');
assert.equal(profileEnv.profileFromBackup27({format:'myGarage-backup',version:1,profile:{name:'Ignored'}}),null);
assert.deepEqual({...profileEnv.profileFromBackup27({format:'myGarage-privacy-export',version:1,local:{profile:{name:'Demo',founder:true}}})},{name:'Demo'});
const reportEnv={};
vm.runInNewContext(['tyreExpense453','isRecordedCost4518'].map(n=>shell.split('\n').find(l=>l.startsWith('function '+n+'('))).join('\n')+'\nfunction fleetRows28'+file('account-settings.js').split('function fleetRows28')[1].split('function report28')[0],reportEnv);
const reportRows=reportEnv.fleetRows28([{id:'a'},{id:'b'}],(id,k)=>k==='auto'?{modello:'=Demo'}:[
 {section:3,tipo:'fuel',importo:12.34,data:'2026-01-03'},
 {section:4,stato:'planned',importo:500,data:'2026-01-01'},
 {section:9,importo:10,data:'2025-12-01'}]);
assert.equal(reportRows.length,4);
assert.equal(reportRows.reduce((n,r)=>n+r.cents,0),4468);
assert.ok(reportEnv.fleetCsv28(reportRows).includes('"\'=Demo";"Carburante";12,34'));
reportEnv.day=date=>Date.parse(date);
vm.runInNewContext(['recurringAmount29','recurringDates31','recurringNext29','monthShift42','forecast42'].map(name=>{
 const start=shell.indexOf('function '+name+'(');
 const end=shell.indexOf('\n',start);
 return shell.slice(start,shell[end-1]==='}'?end:shell.indexOf('\n}',start)+2);
}).join('\n'),reportEnv);
const plan29={id:'p',section:22,stato:'planned',data:'2027-01-31',anchor:31,ricorrenza:1,left:2,firstAmount:120,importo:80};
const forecast29=reportEnv.fleetForecast29([{id:'a'},{id:'b'}],id=>id==='a'?[plan29,
 {section:2,recurringId:'p',dataProgrammata:'2027-01-31',data:'2026-11-20',importo:120},
 {section:2,data:'2026-11-01',importo:10.25}]:[plan29],'2026-12');
assert.equal(forecast29.covered,1);
assert.equal(forecast29.totals.length,12);
assert.deepEqual({...forecast29.totals[0]},{month:'2027-01',fixed:12000,variable:1025});
assert.equal(forecast29.totals[1].fixed,16000);
assert.equal(forecast29.totals[2].fixed,0);
const env30={day:d=>Date.parse(d)/86400000,driveNum:String,dateFmt:String};
vm.runInNewContext(shell.slice(shell.indexOf('function drivingTrend30'),shell.indexOf('function maintenanceCard43')),env30);
const now30=env30.day('2026-12-26'),target30={kmTarget:3000,data:'2027-03-10'};
const readings30=[{data:'2026-12-01',km:1000},{data:'2026-12-21',km:2000}];
const trend30=env30.drivingTrend30(readings30,now30);
assert.equal(trend30.rate,50);
assert.match(env30.maintenanceEstimate30(target30,1000,trend30,now30).title,/2027-01-10/);
assert.match(env30.maintenanceEstimate30(target30,200,trend30,now30).title,/forse/);
assert.equal(env30.maintenanceEstimate30({kmTarget:''},null,trend30,now30),null);
assert.ok(env30.drivingTrend30(readings30,now30+31).hint);
assert.ok(env30.drivingTrend30(readings30.slice(1),now30).hint);
assert.ok(env30.drivingTrend30([...readings30,{data:'2026-12-25',km:900}],now30).hint);
assert.match(env30.maintenanceEstimate30({...target30,data:'2027-01-01'},1000,trend30,now30).title,/piano/);
Object.assign(env30,{today:()=>now30,status:r=>r.stato||'done',get:()=>({})});
vm.runInNewContext(shell.slice(shell.indexOf('function validDriveRow4530'),shell.indexOf('function driveStats('))+
 shell.match(/^function kmDue.*$/m)[0]+shell.match(/^function plannedMaintenance431.*$/m)[0],env30);
const plan44={...target30,section:4,stato:'planned'},km44=readings30.map(r=>({...r,section:3}));
const input44=[plan44,...km44.slice().reverse(),{...plan44,kmTarget:null,data:'2027-01-21'}];
const snapshot44=JSON.stringify(input44);
assert.equal(env30.homeForecast44(input44),'Stima 2027-01-10');
assert.equal(env30.homeForecast44([...input44,{...plan44,data:'2026-12-29'}]),'2026-12-29');
assert.equal(env30.homeForecast44([...km44,{...plan44,kmTarget:2200}]),'Verifica i km');
assert.equal(env30.homeForecast44([...km44,{...plan44,kmTarget:2000}]),'Soglia km raggiunta');
assert.equal(env30.homeForecast44([plan44]),plan44.data);
assert.equal(env30.homeForecast44([{...plan44,stato:'done'}]),'Nessuna');
assert.equal(env30.homeForecast44([{...plan44,data:'2026-12-24'}]),'Scaduta il 2026-12-24');
assert.equal(env30.forecast44([plan44],2000,trend30,now30)[0].level,'soon');
assert.equal(JSON.stringify(input44),snapshot44);
console.log('Maintenance forecast and Home priority verified');
const pdfEnv31={dateFmt:d=>d.split('-').reverse().join('/'),euro14:n=>n.toFixed(2)+' €'};
vm.runInNewContext(shell.slice(shell.indexOf('function vehiclePdf31'),shell.indexOf('function bindPdf31')),pdfEnv31);
for(const count of [0,10]){
 const pdf=pdfEnv31.vehiclePdf31({modello:'Città (test)',targa:'SECRET'},12000,'2026-12-26',
  Array.from({length:count},(_,i)=>({section:2,data:'2026-12-24',categoria:'Voce '+i,importo:12.50})),
  Array.from({length:count},()=>({data:'2027-01-03',descrizione:'Cambio olio'})));
 assert.equal(pdf.slice(Number(pdf.match(/startxref\n(\d+)/)[1]),-1).startsWith('xref'),true);
 for(const [i,m] of [...pdf.matchAll(/^(\d+) 00000 n /gm)].entries())assert.ok(pdf.slice(+m[1]).startsWith((i+1)+' 0 obj'));
 assert.equal(pdf.includes('534543524554'),false);
 assert.ok(pdf.includes(count?'3132352e30302080':'302e30302080'));
}
const plus33={window:{},isRecordedCost4518:reportEnv.isRecordedCost4518};
const settings33=file('account-settings.js');
vm.runInNewContext(settings33.slice(settings33.indexOf('async function checkCapacity33'),settings33.indexOf('function insights33')),plus33);
await plus33.checkCapacity33(1,1);
await assert.rejects(plus33.checkCapacity33(1,2,async()=>({unlimitedVehicles:false})),/2 veicoli/);
await plus33.checkCapacity33(3,5,async()=>({unlimitedVehicles:true}));
await assert.rejects(plus33.checkCapacity33(2,1,async()=>{throw Error()}),/online/);
const period33=[{data:'2026-01-01',km:2000},{data:'2026-03-01',km:3000}];
const stats33=plus33.ownership33([{section:2,data:'2026-01-15',importo:100},{section:2,data:'2026-01-15',categoria:'Finanziamento',importo:300},{section:2,data:'2025-11-11',importo:800}],period33);
assert.equal(stats33.cents,10000);
assert.equal(plus33.ownership33([],period33.slice(1)),null);
const estimate33=plus33.scenario33(stats33,10000,9600,0.25,20000);
assert.equal(estimate33.delta,5000);
assert.equal(estimate33.unit,0.5);
plus33.monthShift42=reportEnv.monthShift42;
assert.equal(plus33.savings33([], '2027-01'),null);
assert.equal(plus33.savings33(['2026-11','2026-12','2027-01'].map((m,i)=>({category:'Carburante',date:m+'-01',cents:100*(i+1)})),'2027-01')[0].delta,100);
const env35={...backupEnv,remember37:async()=>{},empty37:()=>false,MG_ACCOUNT_ID:'account-test',privacyBusy:false,garageVehicles:[{id:'slot'},{id:'a'}],garageRead:()=> 'a',
 buildFleet34:async docs=>JSON.stringify({format:'myGarage-fleet',version:1,profile:{name:'Demo'},vehicles:[
 {data:{},docs:[]},{data:{auto:{modello:'Panda'},parking165:{lat:123}},docs:docs?[{name:'example'}]:[]}]}),
 window:{MG_AUTH_CLIENT:{rpc:async(name,args)=>{
  assert.equal(name,'mdb_save35');assert.equal(args.owner_id,'account-test');
  assert.ok(!args.body.includes('Panda'));return {data:'rev1'};
 }}},document:{hidden:false},navigator:{onLine:true},notify:()=>{}};
vm.createContext(env35);
vm.runInContext(garage.slice(garage.indexOf('let notice37='),garage.indexOf('function device36')),env35);
const sessionTest35={password:'example-test-only',revision:null,docs:true};
await env35.upload35(sessionTest35,true);
assert.equal(sessionTest35.revision,'rev1');
const fleet35=JSON.parse(sessionTest35.previous);
assert.equal(fleet35.vehicles.length,1);
assert.equal(fleet35.favoriteIndex,0);
assert.equal(fleet35.vehicles[0].data.parking165,null);
assert.equal(fleet35.vehicles[0].docs.length,1);
assert.equal(JSON.parse(await env35.cloudPayload35(false)).vehicles[0].docs.length,0);
env35.window.MG_AUTH_CLIENT.rpc=async()=>({error:{message:'cloud_conflict'}});
await assert.rejects(env35.cloudSave35('old','example'),/sospeso/);
assert.equal(vm.runInContext('session35',env35),null);
let server37=null,plus37=false,local37={},restored37=0;
const fleet37={format:'myGarage-fleet',version:1,profile:{name:'Demo'},vehicles:[{data:{auto:{modello:'Panda'},records:[]},docs:[]}]};
let emptyTest37=false;
const t37={...backupEnv,MG_ACCOUNT_ID:'demo37',privacyBusy:false,document:{hidden:false},navigator:{onLine:true},notify:()=>{},
 garageRead:k=>k==='cloud37'?local37:{},garageWrite:(k,v)=>{local37=v},garageVehicles:[{id:'one'}],
 garageConfiguredVehicles:()=>emptyTest37?[]:[{}],records:()=>[],profilePatch27:()=>null,
 buildFleet34:async()=>JSON.stringify(emptyTest37?{...fleet37,vehicles:[{data:{},docs:[]}]}:fleet37),
 importFleet35:async file=>{assert.equal(JSON.parse(await file.text()).profile.name,'Demo');restored37++},
 window:{myDriveBasePlan:async()=>({plus:plus37}),MG_AUTH_CLIENT:{
 from:()=>({select:()=>({eq:()=>({maybeSingle:async()=>({data:server37})})})}),
 rpc:async(name,args)=>{
 if(name==='mdb_key36')return {data:'demo-password-37'};
 assert.equal(args.expected,server37?.revision??null);
 server37={revision:'r1',payload:args.body};return {data:'r1'};
 }}}};
vm.createContext(t37);
vm.runInContext(garage.slice(garage.indexOf('let notice37='),garage.indexOf('function device36'))+'async function device36(){}\n'+garage.slice(garage.indexOf('async function key37'),garage.indexOf('let delay37')),t37);
await t37.sync37();assert.equal(server37,null);
plus37=true;await t37.sync37();assert.equal(local37.revision,'r1');
assert.ok(!server37.payload.includes('Panda'));
vm.runInContext('session35=null',t37);local37={};emptyTest37=true;
await t37.sync37();assert.equal(restored37,1);
t37.pause37();await t37.sync37();assert.equal(restored37,1);
const env38={};
vm.runInNewContext(settings33.slice(settings33.indexOf('function intervals38'),settings33.indexOf('function fuelInsights38')),env38);
const fill38=(km,litri,importo,pieno=true)=>({tipo:'fuel',km,litri,importo,pieno});
const fuel38=[fill38(0,40,70),fill38(200,10,20,false),fill38(500,15,30),fill38(1000,30,66),fill38(1100,10,23,false)];
const insight38=env38.intervals38(fuel38);
assert.equal(insight38.trips.length,2);
assert.equal(insight38.reference.rate,5);
assert.equal(insight38.current.rate,6);
assert.equal(insight38.reference.usage,2);
assert.ok(Math.abs(insight38.reference.delta-3.2)<1e-8);
assert.equal(env38.intervals38(fuel38.slice(0,2)).current,undefined);
assert.equal(env38.intervals38(fuel38.toReversed()).error,true);
assert.equal(env38.intervals38([...fuel38,fill38(1300,5,11),fill38(1600,12,24),fill38(2000,22,44)]).reference.count,3);
const ocr39={window:{},document:{baseURI:'https://example.org/dev/'},URL,localDate:()=>'2026-12-26'};
vm.runInNewContext(file('receipt39.js'),ocr39);
const parse39=ocr39.parseReceipt39;
assert.deepEqual({...parse39('OFFICINA ROMA\n26/12/26\nSUBTOTALE 90,00\nTOTALE IVA 20,00\nTOTALE EURO 1.234,56\nRESTO 0,00')},{descrizione:'OFFICINA ROMA',data:'2026-12-26',importo:'1234.56'});
assert.equal(parse39('TOTALE 14,00\nTOTALE 15,00').importo,undefined);
assert.equal(parse39('31/02/2026').data,undefined);

{
 const history=Array.from({length:34},(_,i)=>({section:4,data:'2026-12-01',descrizione:'Test '+i,importo:10}));
 const settings={from:'2026-12-01',to:'2026-12-31',all:history,sections:{monthly:true,service:true},km:false};
 const result=pdfEnv31.vehiclePdf31({},98765,'2026-12-29',history,[],settings);
 assert(result.includes('/Count 5 '));
 assert(result.includes(Buffer.from('Test 33').toString('hex')));
 assert(!result.includes(Buffer.from('98765').toString('hex')));
 const offset=Number(result.split('startxref\n')[1].split('\n')[0]);
 assert.equal(result.slice(offset,offset+4),'xref');
}

assert(ctx.newer7('1.0.0-dev.42.2','1.0.0-dev.42.0'));
assert(ctx.newer7('1.0.0-dev.42.2','1.0.0-dev.42.1'));
assert(ctx.newer7('1.0.0-dev.42.3','1.0.0-dev.42.2'));
assert(ctx.newer7('1.0.0-dev.42.4','1.0.0-dev.42.3'));
assert(ctx.newer7('1.0.0-dev.42.5','1.0.0-dev.42.4'));

assert(ctx.newer7('1.0.0-dev.43.0','1.0.0-dev.42.5'));

assert(ctx.newer7('1.0.0-dev.43.1','1.0.0-dev.43.0'));

{
 const source=file('remote.js'),store=new Map(),calls=[];
 const location=new URL('https://fckfrap.github.io/myGarage/dev/');
 let current=null,serial=0,permission='granted',offline=false;
 const reg={scope:location.href,active:true,getNotifications:async()=>[],pushManager:{
  getSubscription:async()=>current,subscribe:async()=>current={endpoint:'endpoint-'+(++serial),
  unsubscribe:async()=>{current=null;return true},toJSON(){return {endpoint:this.endpoint}}}}};
 function session(id){
  const window={MG_VERIFIED_ACCOUNT:id,PushManager:{},Notification:{permission:'granted',requestPermission:async()=>permission},addEventListener(){}};
  const buttons={};
  vm.runInNewContext(source,{window,Notification:window.Notification,URL,location,AbortController,atob,crypto,setTimeout,clearTimeout,
   document:{getElementById:()=>null,createElement:()=>({setAttribute(){}})},isSecureContext:true,confirm:()=>true,
   localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},
   navigator:{locks:{request:(_,fn)=>fn()},serviceWorker:{register:async()=>reg,getRegistration:async()=>reg}},
   fetch:async(url,opts)=>{
    if(offline)throw Error('offline');
    calls.push({url,...opts});
    return {ok:true,json:async()=>({ok:true,count:1,publicKey:'AA'})};
   }});
  const p=window.push431;
  p.init(()=>[{at:new Date(Date.now()+90000),label:'private car'}]);
  const render=()=>p.render({append:b=>buttons[b.textContent]=b},()=>{});
  render();return {p,buttons,render};
 }
 const a=session('driver-A');
 permission='denied';await a.buttons['Attiva push ad app chiusa'].onclick();assert.equal(calls.length,0);
 permission='granted';await a.buttons['Attiva push ad app chiusa'].onclick();assert(a.p.active());
 const put=calls.at(-1);assert.equal(put.method,'PUT');assert(!put.body.includes('private car'));assert(!put.body.includes('driver-A'));
 a.render();await a.buttons['Invia push di prova'].onclick();assert(calls.at(-1).url.endsWith('/dev/test'));
 const b=session('driver-B');assert(!b.p.active());await b.p.reconcile('driver-B');
 assert.equal(current,null);assert.equal(calls.at(-1).method,'DELETE');
 await b.buttons['Attiva push ad app chiusa'].onclick();assert(b.p.active());
 assert.notEqual(calls.at(-1).headers.Authorization,put.headers.Authorization);
 await a.p.stop();assert(b.p.active());
 offline=true;await b.p.stop();assert.equal(current,null);assert(!b.p.active());
 offline=false;await b.p.reconcile(null);assert.equal(store.size,0);
 console.log('Web Push: consenso, prova, cambio account, revoca offline e recupero verificati con API simulate');
}

assert(ctx.newer7('1.0.0-dev.43.3','1.0.0-dev.43.2'));
{
 const src=file('sw.js');
 let items=[];
 const body=vm.runInNewContext(src.slice(src.indexOf('async function detailKey432'),src.indexOf("self.addEventListener('push'"))+';body432',{
 crypto,TextEncoder,URL,caches:{open:async()=>({match:async()=>({json:async()=>items})})},
 self:{registration:{scope:'https://example.org/dev/',pushManager:{getSubscription:async()=>({endpoint:'fake'})}}}});
 const examples=['Assicurazione','Bollo','Revisione'].map(descrizione=>({...base43,descrizione:descrizione+' ABC123',data:'2026-12-26'}));
 for(const row of examples){
  const events=planner([{rows:[row]}],start,{muted:['Bollo','Revisione','Assicurazione'],hours:{Bollo:'17:00'}});
  assert.equal(events.length,2);assert.equal(events[0].at.getHours(),9);
  assert.match(events[0].notice.body,/domani/);assert.match(events[1].notice.body,/oggi/);
  assert(!JSON.stringify(events).includes('ABC123'));
  items=[[Date.now(),events[0].notice]];assert.equal((await body(false)).body,events[0].notice.body);
 }
 assert.match(plan43[0].notice.title,/4 avvisi/);
 assert.match((await body(true)).title,/Prova riuscita/);
 items=[[Date.now()-10000,{...plan43[2].notice,endAt:Date.now()-1000}]];
 assert.match((await body(false)).body,/terminata/);
 items=[[Date.now(),'legacy']];assert.match((await body(false)).body,/nuovi avvisi/);
 console.log('Messaggi automatici, categorie, raggruppamento e sosta verificati');
}

assert(ctx.newer7('1.0.0-dev.43.4','1.0.0-dev.43.3'));
assert(!reminders.includes('Prossimi orari previsti'));

assert(ctx.newer7('1.0.0-dev.43.5','1.0.0-dev.43.4'));

assert(ctx.newer7('1.0.0-dev.44.0','1.0.0-dev.43.5'));

assert(ctx.newer7('1.0.0-dev.45.0','1.0.0-dev.44.0'));
{
 const day45=d=>Date.parse(d)/86400000;
 const calc=vm.runInNewContext(shell.slice(shell.indexOf('function runningCost45'),shell.indexOf('function costCard45'))+';runningCost45',{day:day45});
 const recorded=vm.runInNewContext(shell.match(/^function tyreExpense453.*$/m)[0]+'\n'+shell.match(/^function isRecordedCost4518.*$/m)[0]+';isRecordedCost4518');
 const now=day45('2027-01-01'),rows=[['2026-10-12',70000],['2026-12-10',70600],['2026-12-10',70700],['2026-12-30',71000],['2027-01-03',72000]].map(([data,km])=>({data,km}));
 const expenses=[[2,'2026-10-11',100],[2,'2026-10-12',60],[3,'2026-12-10',40],[4,'2026-12-15',250,'planned'],[4,'2026-12-21',50,'done'],[9,'2026-12-30',30],[22,'2026-12-21',800],[2,'2026-12-31',25]].map(([section,data,importo,stato])=>({section,data,importo,stato,tipo:'fuel'})).filter(recorded);
 const month=calc(expenses,rows,now,30),all=calc(expenses,rows,now,0);
 assert.equal(month.km,300);assert.equal(month.unit,0.4);assert.equal(month.total,120);
 assert.equal(month.groups.length,3);assert.equal(month.groups[0].name,'Manutenzione');
 assert.equal(all.km,1000);assert.equal(all.unit,0.18);assert.equal(all.total,180);
 assert.equal(calc(expenses,rows,now,90).total,180);
 assert.ok(calc([],rows,now,365).hint);assert.ok(calc(expenses,rows.slice(1,3),now,30).hint);
 assert.ok(calc(expenses,[rows[0],{...rows[1],km:69000}],now,0).hint);
 assert.ok(calc(expenses,[rows[0],{...rows[1],km:70000}],now,0).hint);
 console.log('Cost per kilometre, periods, expense categories and invalid readings verified');
}
{
 const data451=[{data:'2026-12-10',section:3,importo:41},{data:'2026-12-21',section:9,importo:15},{data:'2026-12-29',section:2,categoria:'Bollo',importo:10}];
 const charts=vm.runInNewContext(shell.slice(shell.indexOf('const months26='),shell.indexOf('function download14'))+';charts14',{
  costs14:()=>data451,localDate:()=>'2027-01-01',categories:['Bollo','Carburante','Pneumatici','Altro'],sum14:a=>a.reduce((n,r)=>n+r.importo,0),esc:String,euro14:n=>n+' €'
 });
 assert.match(charts(),/Nessuna spesa nel 2027/);assert(!charts().includes('expense47-plot'));
 assert.match(charts(),/2026/);
 const annual=charts('2026');
 assert.equal(annual.match(/data-month47=/g).length,12);
 assert.equal(annual.match(/class="chart-row"/g).length,3);
 assert(annual.includes('66 €')&&!annual.includes('Altro'));
 assert(annual.indexOf('Carburante')<annual.indexOf('Pneumatici'));
 const element=()=>({children:[],classList:{add(){}},setAttribute(){},addEventListener(){},append(...a){this.children.push(...a)}});
 let fired=0;
 const q={dispatchEvent(){fired++}},field={value:'month'},filters=element();
 filters.children=[q,field];filters.querySelector=()=>q;
 const host={querySelector:s=>s==='.filterrow'?filters:null};
 const code=shell.slice(shell.indexOf('function fold451'),shell.indexOf('function stats451'));
 const move=vm.runInNewContext(code+';movements451',{document:{createElement:()=>({...element(),querySelectorAll:()=>[field]})},Event});
 move(host);
 const [more,panel]=filters.children.slice(-2);
 assert(panel.hidden);assert.equal(more.textContent,'Filtri (1)');more.onclick();assert(!panel.hidden);
 panel.children.at(-1).onclick();assert.equal(field.value,'');assert.equal(fired,1);assert.equal(more.textContent,'Filtri');
 console.log('Compact filters, year selection, empty charts and category totals verified');
}
assert(ctx.newer7('1.0.0-dev.45.1','1.0.0-dev.45.0'));

assert(ctx.newer7('1.0.0-dev.45.2','1.0.0-dev.45.1'));
{
 const el=()=>({children:[],append(x){this.children.push(x)},addEventListener(_,fn){this.toggle=fn}});
 const rows=[{id:'a',categoria:'Carburante',importo:50,note:'Ricevuta',data:'2026-12-26'},{id:'b',categoria:'Telepass',importo:10,data:'2026-12-17'}];
 const cards=rows.map(({id},i)=>({dataset:i?{}:{record:id},actions:{id},classList:{add(){}},
  querySelector(q){return q==='.actions'?this.actions:q==='h3'?{textContent:'Rifornimento'}:q==='[data-toll-edit]'?{dataset:{tollEdit:id}}:null},
  replaceChildren(x){this.item=x}}));
 const compact=vm.runInNewContext(shell.slice(shell.indexOf('function compactEntries452'),shell.indexOf('function movements451'))+';compactEntries452',{records:()=>rows,document:{createElement:el},dateFmt:String,esc:String,euro14:n=>n.toFixed(2)+' €',due:r=>r.id==='a',relative:()=> 'Scaduta ieri',remaining:()=>-1});
 compact({querySelectorAll:()=>cards});
 const [one,two]=cards.map(x=>x.item);
 assert.match(one.children[0].innerHTML,/50.00 €/);assert.equal(one.children[1].textContent,'Ricevuta');
 assert.equal(one.children.at(-1),cards[0].actions);assert.equal(two.children.at(-1),cards[1].actions);
 one.open=true;one.toggle();two.open=true;two.toggle();assert.equal(one.open,false);
 compact({querySelectorAll:()=>cards},true);
 assert.match(cards[0].item.children[0].innerHTML,/Scaduta ieri/);
 assert.match(cards[1].item.children[0].innerHTML,/Conclusa/);
 assert.equal(cards[0].item.children.at(-1),cards[0].actions);
 console.log('Compact expense, deadline and toll rows verified');
}

assert(ctx.newer7('1.0.0-dev.45.3','1.0.0-dev.45.2'));

assert(ctx.newer7('1.0.0-dev.45.4','1.0.0-dev.45.3'));

assert(ctx.newer7('1.0.0-dev.45.5','1.0.0-dev.45.4'));

assert(ctx.newer7('1.0.0-dev.45.6','1.0.0-dev.45.5'));

assert(ctx.newer7('1.0.0-dev.45.7','1.0.0-dev.45.6'));

assert(ctx.newer7('1.0.0-dev.45.8','1.0.0-dev.45.7'));

assert(ctx.newer7('1.0.0-dev.45.9','1.0.0-dev.45.8'));
