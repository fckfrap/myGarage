import vm from "node:vm";
import {readFileSync as read,writeFileSync as write,existsSync as exists,mkdirSync,rmSync,globSync} from 'node:fs';
import {dirname} from 'node:path';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {build} from 'esbuild';
import sharp from 'sharp';
const text=f=>read(f,'utf8');
const patch=(file,from,to)=>{
 const s=text(file);
 if(s.includes(to))return;
 assert(s.includes(from),file+' template changed');
 write(file,s.replace(from,to));
};
const dev='../dev/';
const files=JSON.parse(text(dev+'sw.js').split('const files=')[1].split(';')[0].replaceAll("'",'"'));
rmSync('www',{recursive:true,force:true});
for(const f of new Set(files.map(x=>x.split('?')[0]).concat(['LICENSE.txt','THIRD-PARTY-NOTICES.md']))){
 if(f==='account-preview.html')continue;
 assert(!f.includes('..')&&!f.startsWith('/'));
 const dest='www/'+f;
 mkdirSync(dirname(dest),{recursive:true});
 write(dest,read(dev+f));
}
await build({entryPoints:['bridge.js'],bundle:true,format:'iife',outfile:'www/device.js',target:'es2020'});
for(const f of ['account-shell.txt','auth.html','onboarding.html']){
 patch('www/'+f,'</head>','<script defer src="device.js"></script></head>');
}
const shell='www/account-shell.txt';
write(shell,text(shell).replaceAll('navigator.geolocation','(window.deviceGPS||navigator.geolocation)'));
patch(shell,'function download14(data,name,type){','function download14(data,name,type){if(window.deviceExport)return window.deviceExport(data,name,type);');
for(const start of ['download14(payload,','download14(password?']){
 const file='www/account-garage.js';
 const call=text(file).split(start)[1].split(';')[0];
 patch(file,start+call+';','if(await '+start+call+'===false)return;');
}
patch('www/push.js',"if(isSecureContext&&'serviceWorker'in navigator)registerWorker()", "if(false)registerWorker()");
patch('www/push.js','supported=()=>isSecureContext','supported=()=>false&&isSecureContext');
new vm.Script(text('www/account-garage.js'));
const cap=(...args)=>execFileSync(process.execPath,['node_modules/@capacitor/cli/bin/capacitor',...args],{stdio:'inherit'});
for(const os of ['android','ios'])if(!exists(os))cap('add',os);
cap('sync');
const android='android/app/src/main/',res=android+'res/',ios='ios/App/App/',assets=ios+'Assets.xcassets/';
patch(android+'AndroidManifest.xml','android:allowBackup="true"','android:allowBackup="false"');
patch(android+'AndroidManifest.xml','<application','<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION"/>\n    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION"/>\n    <application');
patch(android+'AndroidManifest.xml','android:launchMode="singleTask"','android:windowSoftInputMode="adjustResize" android:launchMode="singleTask"');
patch(res+'values/ic_launcher_background.xml','#FFFFFF','#060C1B');
patch(ios+'Info.plist','<dict>','<dict>\n<key>NSLocationWhenInUseUsageDescription</key><string>Usa la posizione per salvare il parcheggio o ritrovare il veicolo quando lo richiedi.</string>');
patch(ios+'Info.plist','<key>NSLocationWhenInUseUsageDescription</key>','<key>NSCameraUsageDescription</key><string>Scatta una foto della ricevuta per compilare una spesa.</string>\n<key>NSPhotoLibraryUsageDescription</key><string>Scegli una foto della ricevuta da leggere sul dispositivo.</string>\n<key>NSLocationWhenInUseUsageDescription</key>');
const icon=size=>sharp('www/icon.svg',{density:288}).resize(size,size).removeAlpha();
await icon(1024).toFile(assets+'AppIcon.appiconset/AppIcon-512@2x.png');
for(const f of globSync(res+'mipmap-*/*.png')){
 const {width}=await sharp(f).metadata();
 if(f.includes('foreground')){
  const mark=text('www/icon.svg').replace(/<rect[^>]*\/>/,'');
  const pad=Math.round(width*.125);
  await sharp(Buffer.from(mark)).resize(width-2*pad).extend({top:pad,bottom:pad,left:pad,right:pad,background:'#0000'}).toFile(f);
 }else await icon(width).toFile(f);
}
for(const f of [...globSync(res+'drawable*/splash.png'),...globSync(assets+'Splash.imageset/*.png')]){
 const {width,height}=await sharp(f).metadata();
 const mark=await icon(Math.round(Math.min(width,height)*.32)).png().toBuffer();
 await sharp({create:{width,height,channels:3,background:'#060c1b'}}).composite([{input:mark}]).png().toFile(f);
}
