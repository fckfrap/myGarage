'use strict';
const MG_ACCOUNT_ID=window.MG_VERIFIED_ACCOUNT;
if(typeof MG_ACCOUNT_ID!=='string'||! /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(MG_ACCOUNT_ID))throw Error('Account non verificato');
const GARAGE_PREFIX='mygarage-dev:account:'+MG_ACCOUNT_ID+':';
const GARAGE_DOC_PREFIX='mygarage-dev-documents:account:'+MG_ACCOUNT_ID+':';
function garageRead(k,d){try{return JSON.parse(localStorage.getItem(GARAGE_PREFIX+k))??d}catch{return d}}
function garageWrite(k,v){localStorage.setItem(GARAGE_PREFIX+k,JSON.stringify(v))}
function garageId(){return crypto.randomUUID()}
let garageVehicles=garageRead('vehicles',[]);
if(!Array.isArray(garageVehicles))garageVehicles=[];
garageVehicles=garageVehicles.filter(v=>v&&typeof v.id==='string'&&/^[a-zA-Z0-9-]+$/.test(v.id));
let garageActive=garageRead('active','');
if(!garageVehicles.some(v=>v.id===garageActive)){garageActive=garageVehicles[0]?.id||garageId();if(!garageVehicles.length)garageVehicles=[{id:garageActive}];garageWrite('vehicles',garageVehicles);garageWrite('active',garageActive)}
function garageKey(k,id=garageActive){return GARAGE_PREFIX+(['pushConfig','pushSync','profile','pushTestUntil'].includes(k)?k:'vehicle:'+id+':'+k)}
function garageVehicleRead(id,k,d){try{return JSON.parse(localStorage.getItem(garageKey(k,id)))??d}catch{return d}}
function garageNotificationRecords(defaults){return garageVehicles.flatMap(v=>{const pref=garageVehicleRead(v.id,'pushPrefs',{}),p={...defaults,...pref};const records=garageVehicleRead(v.id,'records',[]);return Array.isArray(records)?records.filter(r=>r&&typeof r==='object').map(r=>({r,p})):[]})}

// Unconfigured slots remain in storage for recovery, but are not selectable vehicles.
function garageConfiguredVehicles(){return garageVehicles.filter(v=>{const a=garageVehicleRead(v.id,'auto',{});return typeof a?.modello==='string'&&a.modello.trim().length>0&&a.modello.trim()!=='Veicolo da configurare'})}
