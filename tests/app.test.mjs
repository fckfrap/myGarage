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
