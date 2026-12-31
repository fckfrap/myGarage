// Time-based ballistic sparks. Draw only the decorative layer, at bounded resolution.
(()=>{
 const layer=document.querySelector('main.newyear #snow, main>header>.header-snow1718');
 if(!layer)return;
 const small=layer.id!=='snow';
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 if(!ctx)return;
 canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
 layer.append(canvas);
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const colors=['#ffc861','#67dcff','#ff8098','#cd9bff','#76efca'];
 const rand=(a,b)=>a+Math.random()*(b-a);
 let w=0,h=0,frame=0,last=0,clock=0,next=0,zone=-1,color=-1;
 const shells=[],bag=[];
 function launch(){
  if(!bag.length){
   bag.push(...(small?[0,1,2]:[0,1,2,3]));
   for(let i=bag.length-1;i>0;i--){
    const j=Math.floor(rand(0,i+1));
    [bag[i],bag[j]]=[bag[j],bag[i]];
   }
   if(bag[bag.length-1]===zone)bag.unshift(bag.pop());
  }
  zone=bag.pop();
  color=(color+1+Math.floor(rand(0,colors.length-1)))%colors.length;
  const x=w*(small?[.25,.5,.75][zone]+rand(-.06,.06):.31+.38*(zone%2)+rand(-.05,.05));
  const y=h*(small?rand(.32,.49):(zone<2? .21:.73)+rand(-.035,.035));
  const r=small?Math.min(h*.56,w*.094):Math.min(w*.38,h*.19,180);
  const count=small?24:62,stars=[];
  for(let i=0;i<count;i++){
   const angle=(i+Math.random())*Math.PI*2/count;
   const speed=r*rand(.79,1.12)*(i%4?1:rand(.36,.75));
   stars.push({vx:speed*Math.cos(angle),vy:speed*Math.sin(angle),
    life:rand(.83,1.69),tint:i%6?colors[color]:'#fff1bc',phase:rand(0,6.28)});
  }
  const rise=small? .33:.46;
  shells.push({x,y,r,stars,rise,start:clock-(clock===0?rise+.09:0),lean:rand(-.28,.28)*r,
   brightness:small?(zone===1? .49:.83):1});
  next=clock-(clock===0?rise:0)+rand(small?1.06:.71,small?1.39:.97);
 }
 function line(x,y,u,v,tint,width,alpha){
  ctx.globalAlpha=alpha;ctx.strokeStyle=tint;ctx.lineWidth=width;
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke();
 }
 function draw(b,t){
  const {x,y,r,brightness:k}=b;
  if(t<0){
   const q=-t/b.rise;
   for(let j=0;j<7;j++){
    const a=q+j*.045,d=a+.045;
    line(x+b.lean*a,y+r*a*a,x+b.lean*d,y+r*d*d,'#ffe4a0',small?1:1.9,k*(1-j/7)**2);
   }
   return;
  }
  if(t<.15){
   ctx.globalAlpha=k*(1-t/.15)**2;ctx.fillStyle='#ffefc2';
   ctx.beginPath();ctx.arc(x,y,r*(.024+t*.4),0,Math.PI*2);ctx.fill();
  }
  // Exponential drag slows the expansion while gravity bends each trail down.
  const prev=Math.max(0,t-.016-.064*Math.exp(-3*t));
  const dist=1-Math.exp(-3*t),tail=1-Math.exp(-3*prev),g=r*.21;
  for(const s of b.stars){
   const age=t/s.life;
   if(age>=1)continue;
   const f=Math.max(0,(age-.21)/.79);
   const fade=(1-f*f*(3-2*f))*(1-f*.28*(1+Math.sin(22*t+s.phase)));
   const u=x+s.vx*dist,v=y+s.vy*dist+g*t*t;
   line(x+s.vx*tail,y+s.vy*tail+g*prev*prev,u,v,s.tint,small?1.15:1.85,k*fade);
   if(!small){ctx.globalAlpha=k*fade*.76;ctx.fillStyle='#fff5dc';ctx.fillRect(u-.75,v-.75,1.5,1.5)}
  }
 }
 const playbackRate=.85;
 function tick(now){
  frame=0;
  if(!canvas.isConnected){observer.disconnect();return}
  if(last)clock+=playbackRate*Math.min(.05,Math.max(0,now-last)/1000);
  last=now;
  ctx.clearRect(0,0,w,h);
  if(clock>=next)launch();
  for(let i=shells.length-1;i>=0;i--){
   const b=shells[i],t=clock-b.start-b.rise;
   if(t>1.7)shells.splice(i,1);else draw(b,t);
  }
  frame=requestAnimationFrame(tick);
 }
 function sync(){
  cancelAnimationFrame(frame);last=0;
  w=canvas.clientWidth;h=canvas.clientHeight;
  if(!w||!h||motion.matches||(small&&document.hidden)){ctx.clearRect(0,0,canvas.width,canvas.height);return}
  const scale=Math.min(devicePixelRatio||1,small?2:1.5);
  canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
  ctx.scale(scale,scale);ctx.lineCap='round';
  shells.length=0;clock=next=0;
  frame=requestAnimationFrame(tick);
 }
 const observer=new ResizeObserver(sync);
 observer.observe(canvas);
 if(small){
  motion.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
 }
 sync();
})();