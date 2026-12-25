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
assert(ctx.newer7('1.0.0','1.0.0-dev.23'));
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
