(()=>{'use strict';
window.renderPush14=()=>{};
window.mygarageDisablePushForPrivacy=async()=>window.push431?.disable();
let leaving=false;
async function logout(){if(leaving||!confirm('Uscire dall’account? I dati del garage resteranno su questo dispositivo.'))return;leaving=true;const buttons=[...document.querySelectorAll('[data-mg-logout]')];buttons.forEach(b=>b.disabled=true);try{await window.stopAlerts24?.();const {error}=await window.MG_AUTH_CLIENT.auth.signOut({scope:'local'});if(error)throw error;location.replace('auth.html')}catch{window.resumeAlerts24?.();alert('Disconnessione non riuscita. Controlla la connessione e riprova.');leaving=false;buttons.forEach(b=>b.disabled=false)}}
window.MG_LOGOUT13=logout;
window.renderPush14();
})();