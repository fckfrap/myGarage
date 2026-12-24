import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const read=p=>fs.readFileSync(p,'utf8'),html=read('index.html'),garage=read('garage.js'),sw=read('sw.js'),version=JSON.parse(read('version.json')).version;
for(const p of ['push.js','garage.js','sw.js','garage-store.js'])new vm.Script(read(p));
for(const m of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
const line=s=>html.split('\n').find(x=>x.startsWith(s));
const check=vm.runInNewContext(line('const versionTuple7=')+'\n'+line('function newer7')+';newer7');
assert(check('1.0.0-rc.1','1.0.0-beta.45.33'));assert(check('1.0.0','1.0.0-rc.1'));assert(!check('1.0.0-beta.45.33','1.0.0-rc.1'));
const handlers={},assets=new Map(),deleted=[],scope='https://example.test/garage/';
let claimed=false,installed=false;
const cache={addAll:async requests=>{for(const r of requests){const path=new URL(r.url).pathname.slice('/garage/'.length);assets.set(r.url,read(path))}},match:async key=>assets.get(key.url||key)};
const caches={open:async()=>cache,keys:async()=>['foreign','mygarage-shell-old','mygarage-shell-'+version],delete:async k=>deleted.push(k)};
const self={registration:{scope},clients:{claim:()=>claimed=true},skipWaiting:()=>installed=true,addEventListener:(k,v)=>handlers[k]=v};
vm.runInNewContext(sw,{self,caches,Request,URL,fetch:async()=>{throw Error('offline')}});
for(const k of ['install','activate']){let done;handlers[k]({waitUntil:p=>done=p});await done}
assert(installed&&claimed);assert.deepEqual(deleted,['mygarage-shell-old']);
function offline(path,mode='navigate'){let out;handlers.fetch({request:{method:'GET',mode,url:scope+path},respondWith:p=>out=p});return out}
for(const path of ['','index.html?open=alerts','?reload=1'])assert.equal(await offline(path),html);
for(const [url,content] of assets)assert.equal(await offline(url.slice(scope.length),'cors'),content);
for(const path of ['version.json','dev/index.html','testing/index.html'])assert.equal(offline(path),undefined);
console.log('PASS offline simulation, update order and',assets.size,'cached assets');
const geo=vm.runInNewContext(line('function validParking165')+'\n'+line('function parkingMapUrl168')+';parkingMapUrl168');
const p={lat:41,lon:13,time:'2026-12-24T12:00:00Z',accuracy:8,note:''};
assert.equal(new URL(geo(p)).searchParams.get('marker'),'41,13');
for(const bad of [{accuracy:-1},{lat:91},{lon:181},{time:'bad'}])assert.equal(geo({...p,...bad}),null);
const dates=vm.runInNewContext(line('function recurringAmount29')+'\n'+html.slice(html.indexOf('function recurringDates31('),html.indexOf('const calEvents='))+'\n'+html.slice(html.indexOf('function recurringNext29('),html.indexOf('function recurringEdit29('))+';recurringDates31',{day:d=>Date.parse(d)/86400000});
const loan={data:'2027-12-31',anchor:31,ricorrenza:1,left:4,firstAmount:310,importo:250};
assert.deepEqual(['2027-12','2028-01','2028-02','2028-03','2028-04'].map(m=>dates(loan,m)[0]?.data),['2027-12-31','2028-01-31','2028-02-29','2028-03-31',undefined]);
assert.equal(dates(loan,'2027-12')[0].importo,310);assert.equal(dates(loan,'2028-01')[0].importo,250);
console.log('PASS map coordinates, leap year and first installment');
async function fleet(count,attachments){
 let downloaded=false,marked=false,error='';
 const exportAll=vm.runInNewContext(garage.slice(garage.indexOf('async function exportAll('),garage.indexOf('async function writeDocs('))+';exportAll',{
 garageVehicles:Array.from({length:count},(_,id)=>({id})),keys:[],readDocs:async()=>Array.from({length:attachments},()=>({blob:new Blob(['a'])})),Blob,encodeDoc16:async()=>({}),garageRead:()=>({}),backupMax16:100*1024*1024,localDate:()=>'',notify(){},download14:()=>downloaded=true,set:()=>marked=true,alert:m=>error=m});
 await exportAll();assert.equal(downloaded,marked);assert.equal(!!error,!downloaded);return downloaded;
}
assert(await fleet(50,0));assert(await fleet(1,1000));assert.equal(await fleet(51,0),false);assert.equal(await fleet(1,1001),false);
console.log('PASS fleet backup export boundaries');
for(const [fuel,unit] of [['Elettrico','kWh'],['Benzina / mild hybrid','L']]){
 const card178=(title,body)=>({title,body,classList:{add(){}},insertAdjacentHTML(_,v){this.body+=v},querySelectorAll:()=>[],querySelector:()=>({})});
 const ui=vm.runInNewContext(html.slice(html.indexOf('function fuelCard42('),html.indexOf("uiFlow437.addRoute('openForecast42'"))+line('function calculator1730')+line('function estimate1730')+';({fuelCard42,calculator1730})',{card178,get:()=>({alimentazione:fuel}),records:()=>[],fuelStats42:()=>({last:1,average:1,cost100:null,consumption:5,change:null,rows:[]}),driveNum:String,esc:String,consumption1713:()=>5,driveStats:()=>({}),prefs178:()=>({}),euro14:String});
 for(const b of [ui.fuelCard42(),ui.calculator1730(),ui.calculator1730(true)]){assert(b.body.includes('€/'+unit));assert(b.body.includes(unit+'/100 km'))}
}
const smart=vm.runInNewContext(line('function validSmart170')+';validSmart170');
const items=['trip','issue','contact'].map(kind=>({kind,id:kind,date:'2026-12-24',title:'Test',km:0,cost:0,note:''}));
assert(smart(items));assert(!smart([...items,items[0]]));
console.log('PASS electric and hybrid units, trips, issues and SOS data');
