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

// Seasonal calendar excludes spring and summer.
const seasonSource23=html.match(/function season178\(m,d\)\{[^}]+\}/)[0];
const season23=vm.runInNewContext(seasonSource23+';season178');
for(const month of [4,6,7,8])assert.equal(season23(month,15),'');
assert.equal(season23(10,31),'halloween');assert.equal(season23(12,31),'newyear');assert.equal(season23(1,1),'newyear');
