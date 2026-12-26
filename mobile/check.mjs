import {readFileSync as read,existsSync} from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import sharp from 'sharp';
const text=f=>read(f,'utf8');
for(const root of ['www','android/app/src/main/assets/public','ios/App/App/public']){
 for(const file of ['index.html','account-shell.txt','auth.html','onboarding.html']){
  const html=text(root+'/'+file);
  for(const [,url] of html.matchAll(/<script[^>]* src="([^"]+)"/g)){
   const path=root+'/'+url.split('?')[0];
   assert(existsSync(path),path);
   new vm.Script(text(path));
  }
  for(const [,script] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(script);
 }
 assert(text(root+'/account-shell.txt').includes('window.deviceGPS'));
 assert(text(root+'/account-shell.txt').includes('window.deviceExport'));
 for(const f of ['sw.js','legacy-dev12.html','account-preview.html'])assert(!existsSync(root+'/'+f));
}
const icon=await sharp('ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png').metadata();
assert(icon.width===1024&&icon.height===1024&&!icon.hasAlpha);
assert(text('android/app/src/main/AndroidManifest.xml').includes('android:allowBackup="false"'));
assert(text('ios/App/App/Info.plist').includes('NSLocationWhenInUseUsageDescription'));
console.log('Native asset checks passed');

const packages=JSON.parse(text('package.json')).dependencies;
for(const root of ['www','android/app/src/main/assets/public','ios/App/App/public']){
 const notices=text(root+'/native-licenses.html');
 for(const [name,v] of Object.entries(packages)){
  if(!name.startsWith('@capacitor/')||name==='@capacitor/cli')continue;
  assert(notices.includes(name+' '+v),name);
  const license=text('node_modules/'+name+'/LICENSE').trim().replaceAll('&','&amp;').replaceAll('<','&lt;');
  assert(notices.includes(license),name);
 }
 assert(text(root+'/terms.html').includes('Condizioni di utilizzo'));
}
console.log('Licenze native verificate nei due progetti');
