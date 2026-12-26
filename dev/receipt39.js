'use strict';
function parseReceipt39(text){
 const lines=text.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 const result={};
 const totals=new Set();
 for(const line of lines){
  if(!result.data){
   const date=line.match(/\b(\d{1,2})[./-](\d{1,2})[./-](\d{4}|\d{2})\b/);
   if(date){
    const value=[date[3].padStart(4,'20'),date[2].padStart(2,'0'),date[1].padStart(2,'0')].join('-');
    const d=new Date(value+'T00:00:00Z');
    if(Number.isFinite(+d)&&d.toISOString().slice(0,10)===value&&value<=localDate())result.data=value;
   }
  }
  if(/\b(totale|total|da pagare|importo pagato)\b/i.test(line)&&!/(sub|parziale|iva|sconto|resto|imponibile|risparmi|punti|non pagato|[-−]\s*\d)/i.test(line)){
   const amounts=line.match(/\b(?:\d{1,3}(?:\.\d{3})+|\d+)[,.]\d{2}\b/g);
   if(amounts?.length===1){
    const n=Number(amounts[0].replace(/\.(?=\d{3}[.,])/g,'').replace(',','.'));
    if(n>0&&n<1000000)totals.add(n.toFixed(2));
   }
  }
 }
 if(totals.size===1)result.importo=[...totals][0];
 const shop=lines.slice(0,4).find(x=>/[a-z]{3}/i.test(x)&&!/(documento|commerciale|scontrino|ricevuta|totale|pagato|codice|partita|iva|data|tel\.|\d{4}|^via\b)/i.test(x));
 if(shop)result.descrizione=shop.slice(0,70);
 return result;
}
(()=>{
 let loading;
 const root=new URL('vendor/ocr39/',document.baseURI).href;
 function engine(){
  if(!loading)loading=new Promise((ok,no)=>{
   const script=document.createElement('script');
   script.src=root+'tesseract.min.js';
   script.onload=ok;
   script.onerror=()=>{loading=null;no(Error('OCR'))};
   document.head.append(script);
  });
  return loading;
 }
 async function scan(file,status){
  if(!file.type.startsWith('image/')||file.size>20*1024*1024)throw Error('image');
  const img=new Image(),url=URL.createObjectURL(file),canvas=document.createElement('canvas');
  try{
   img.src=url;await img.decode();
   const scale=Math.min(1,2400/Math.max(img.width,img.height));
   canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale);
   const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);
   ctx.drawImage(img,0,0,canvas.width,canvas.height);
  }finally{URL.revokeObjectURL(url)}
  await engine();
  let worker,timer,closed=false;
  try{
   const work=async()=>{
    worker=await Tesseract.createWorker('eng',1,{workerPath:root+'worker.min.js',corePath:root+'tesseract-core-lstm.js',langPath:root.slice(0,-1),gzip:false,workerBlobURL:false,cacheMethod:'none',
     logger:m=>{if(!closed&&m.status==='recognizing text')status.textContent='Lettura · '+Math.round(m.progress*100)+'%'}});
    if(closed){await worker.terminate();return}
    const {data}=await worker.recognize(canvas);
    return parseReceipt39(data.text);
   };
   return await Promise.race([work(),new Promise((_,no)=>{timer=setTimeout(()=>no(Error('timeout')),60000)})]);
  }finally{closed=true;clearTimeout(timer);canvas.width=0;await worker?.terminate()}
 }
 window.attachReceipt39=async form=>{
  if(!form||form.querySelector('[data-ocr39]'))return;
  try{if(!(await window.myDriveBasePlan()).plus||!form.isConnected)return}catch{return}
  const group=document.createElement('details');group.dataset.ocr39='';group.style.cssText='grid-column:1/-1;margin:8px 0';
  group.innerHTML='<summary style="padding:12px 0;color:var(--accent);cursor:pointer">Scansiona ricevuta · Plus</summary><p class="muted">Inquadra lo scontrino per intero. La foto viene letta qui e non viene allegata.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="secondary">Scatta foto</button><button type="button" class="secondary">Scegli foto</button></div><p role="status" class="muted"></p>';
  const buttons=group.querySelectorAll('button'),status=group.querySelector('[role=status]');
  buttons.forEach((button,index)=>{
   const picker=document.createElement('input');picker.type='file';picker.accept='image/*';
   if(!index)picker.setAttribute('capture','environment');
   button.onclick=()=>picker.click();
   picker.onchange=async()=>{
    const file=picker.files[0];picker.value='';if(!file)return;
    buttons.forEach(b=>b.disabled=true);status.textContent='Lettura sul dispositivo…';
    try{
     const values=await scan(file,status);
     if(!form.isConnected)return;
     const filled=[];
     for(const [k,name] of [['importo','importo'],['data','data'],['descrizione','descrizione']]){
      const input=form.elements.namedItem(k);
      if(input&&!input.value&&values[k]){input.value=values[k];filled.push(name)}
     }
     status.textContent=filled.length?'Controlla '+filled.join(', ')+' prima di salvare.':'Nessun campo vuoto da compilare con certezza. Controlla i dati o riprova.';
    }catch{status.textContent='Lettura non riuscita. Prova con una foto nitida sotto 20 MB oppure inserisci i dati a mano.'}
    finally{buttons.forEach(b=>b.disabled=false)}
   };
  });
  form.prepend(group);
 };
})();
