(()=>{'use strict';// Keep the current splash over the page while the garage scripts initialise.
function prepareTransition(){
 const cover=document.createElement('div');
 cover.id='launchCover';
 cover.setAttribute('aria-hidden','true');
 cover.style.cssText='position:fixed;inset:0;z-index:2147483647;overflow:hidden;text-align:center';
 const shadow=cover.attachShadow({mode:'closed'});
 const style=document.createElement('style');
 style.textContent=document.querySelector('style').textContent
  .replace(':root{',':host{').replaceAll('html.festive',':host(.festive)')
  .replace('.festive #greeting',':host(.festive) #greeting');
 cover.classList.toggle('festive',document.documentElement.classList.contains('festive'));
 shadow.append(style,document.querySelector('main').cloneNode(true),document.getElementById('build').cloneNode(true));
 const sky=document.querySelector('main.newyear #snow canvas');
 const capturedAt=performance.now();
 const times=document.getAnimations?.().map(a=>a.currentTime)||[];
 window.mountLaunchCover=()=>{
  delete window.mountLaunchCover;
  if(sky)shadow.querySelector('#snow').replaceChildren(sky);
  document.documentElement.append(cover);
  const limit=setTimeout(()=>cover.remove(),8000);
  document.addEventListener('DOMContentLoaded',()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(!cover.isConnected)return;
   if(matchMedia('(prefers-reduced-motion: reduce)').matches||!cover.animate){cover.remove();return}
   const fade=cover.animate([{opacity:1},{opacity:0}],{duration:380,easing:'ease-in-out',fill:'forwards'});
   fade.onfinish=()=>{clearTimeout(limit);cover.remove()};
  })),{once:true});
  const elapsed=performance.now()-capturedAt;
  // Resume the cloned splash at the same phase across document.write.
  (shadow.getAnimations?.() || cover.getAnimations?.({subtree:true}) || []).forEach((a,i)=>{
   if(times[i]!=null)a.currentTime=times[i]+elapsed;
  });
 };
}
const auth=()=>location.replace('auth.html?v=45.6');(async()=>{try{if(!window.supabase||!window.MG_AUTH_CONFIG)throw Error('Libreria non disponibile');const cfg=MG_AUTH_CONFIG,client=supabase.createClient(cfg.url,cfg.publishableKey,{auth:{flowType:'pkce',storageKey:'mygarage-dev-auth-v1',persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});const {data,error}=await client.auth.getUser();if(error||!data?.user?.email_confirmed_at){if(!navigator.onLine)throw Error('Connessione necessaria per verificare la sessione');await window.push431?.reconcile(null).catch(()=>{});await window.splashMinimum;auth();return}await window.push431?.reconcile(data.user.id);const aal=await client.auth.mfa.getAuthenticatorAssuranceLevel();if(aal.error)throw aal.error;if(aal.data.nextLevel==='aal2'&&aal.data.currentLevel!=='aal2'){await window.splashMinimum;auth();return}const id=data.user.id;if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id))throw Error('Account non valido');if(localStorage.getItem('mygarage-dev:account:'+id+':onboarding')!=='done'){await window.splashMinimum;location.replace('onboarding.html?v=45.6');return}const response=await fetch('account-shell.txt?v=45.6',{cache:'no-store'});if(!response.ok)throw Error('Garage non disponibile');const shell=await response.text();if(!shell.includes("const BUILD='1.0.0-dev.45.6'"))throw Error('Versione non valida');Object.defineProperty(window,'MG_VERIFIED_ACCOUNT',{value:id});Object.defineProperty(window,'MG_AUTH_CLIENT',{value:client});let invalidated=false;client.auth.onAuthStateChange((event,session)=>{if(event==='SIGNED_OUT'||(session&&session.user.id!==id)){invalidated=true;Promise.resolve(window.stopAlerts24?.()).catch(()=>{}).finally(()=>location.replace('auth.html'))}});await window.splashMinimum;if(invalidated)return;prepareTransition();document.open();document.write(shell);document.close();}catch(e){window.gateProblem(navigator.onLine?'Accesso non disponibile. Riprova tra poco.':'Collegati a Internet per verificare il tuo account.')}})()})();