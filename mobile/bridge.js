import { LocalNotifications } from '@capacitor/local-notifications';
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { Keyboard } from '@capacitor/keyboard';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { Geolocation } from '@capacitor/geolocation';

if(Capacitor.isNativePlatform()){
  window.nativeAlerts24=LocalNotifications;
  window.dispatchEvent(new Event('deviceReady24'));
  const android=Capacitor.getPlatform()==='android';
  document.documentElement.classList.add('native');
  if(android) App.addListener('backButton',({canGoBack})=>{
    const modal=document.querySelector('dialog[open]');
    if(modal)modal.close();
    else if(canGoBack)history.back();
    else App.minimizeApp();
  });
  Keyboard.addListener('keyboardDidShow',()=>{
    document.activeElement?.scrollIntoView?.({block:'nearest'});
  });
  if(android) document.getElementById('keyboard')?.addEventListener('click',()=>Keyboard.show().catch(()=>{}));
  window.deviceGPS={
    getCurrentPosition(ok,fail,opts){
      Geolocation.getCurrentPosition(opts).then(ok,e=>fail?.({
        code:/denied|0003/i.test(e.message+' '+e.code)?1:2,message:e.message
      }));
    }
  };
  window.deviceExport=async(data,name,type)=>{
    const blob=new Blob([data],{type});
    const directory=Directory.Cache;
    const path='exports/'+Date.now()+'-'+name.replace(/[^a-zA-Z0-9._-]/g,'_');
    try{
      // Send bounded chunks across the bridge, including for large attachments.
      for(let offset=0;offset<blob.size||offset===0;offset+=524288){
        const part=await blob.slice(offset,offset+524288).arrayBuffer();
        let binary='';
        const bytes=new Uint8Array(part);
        for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192));
        const args={directory,path,data:btoa(binary)};
        if(offset)await Filesystem.appendFile(args);
        else await Filesystem.writeFile({...args,recursive:true});
      }
      const {uri}=await Filesystem.getUri({directory,path});
      await Share.share({title:name,files:[uri]});
      return true;
    }catch{
      alert('Esportazione annullata o non riuscita. Verifica di aver salvato il file.');
      return false;
    }finally{
      setTimeout(()=>Filesystem.deleteFile({directory,path}).catch(()=>{}),300000);
    }
  };
}
