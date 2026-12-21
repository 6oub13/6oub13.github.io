(() => {
 'use strict';
 const hero=document.querySelector('#start');
 const art=hero.querySelector('.portrait-cuts');
 const title=hero.querySelector('.imprint'), pause=hero.querySelector('.field-pause');
 const work=hero.nextElementSibling, film=work.querySelector('video');
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const clamp=x=>Math.max(0,Math.min(1,x));
 const ease=x=>clamp(x)**2*(3-2*clamp(x));
 const cuts=[.013,-.025,.024,-.009,.033].map((rest,n)=>{
   const band=document.createElement('div');
   band.className='cut';
   band.style.setProperty('--n',n);
   band.innerHTML='<div class="cut-paper cut-reverse"></div><div class="cut-paper cut-face"></div>';
   art.append(band);
   return {rest,band,face:band.lastElementChild,x:rest};
 });
 art.classList.add('assembled');
 const canvas=document.createElement('canvas');
 canvas.className='film-cuts';
 canvas.setAttribute('aria-hidden','true');
 canvas.hidden=true;
 hero.append(canvas);
 const ctx=canvas.getContext('2d');
 const poster=new Image();
 poster.src=film.poster;
 // Mid-flight positions: read DIVIDE across the frame, or DIV / IDE on a phone.
 const symbols=[
   // asset             wide x/y    narrow x/y   roll   size
   ['type-1d',          .13,.48,    .21,.35,    -.15,   1],
   ['type-2i',          .26,.37,    .47,.30,     .17,   .91],
   ['type-3v',          .41,.54,    .77,.41,     .11,   1.04],
   ['type-4i',          .55,.38,    .20,.58,    -.18,   .9],
   ['type-5d',          .69,.55,    .47,.66,     .13,   1],
   ['type-6e',          .86,.41,    .78,.59,    -.12,   .98],
   ['capsule1',         .27,.75,    .76,.80,     .82,   .88],
   ['capsule2',         .49,.78,    .49,.49,    -.92,   .88],
   ['capsule3',         .45,.19,    .68,.19,    -1.18,  1]
 ].map(([name,x,y,mx,my,roll,size])=>{
   const img=new Image();img.src='assets/passage/original/'+name+'.webp';
   return {img,x,y,mx,my,roll,size};
 });
 let width,height,size,artLeft,limits;
 let paused=false,seen=false,progress=0,current=-1,target=0,frame=0,last=0,time=0;
 function request(){
   if(!frame&&seen&&!document.hidden)frame=requestAnimationFrame(draw);
 }
 function select(i,x=0){
   if(current!==i){
     if(current>=0)cuts[current].band.classList.remove('active');
     if(i>=0)cuts[i].band.classList.add('active');
     current=i;
   }
   target=x;request();
 }
 function point(e){
   if(paused||reduced.matches||progress>.01||e.target.closest('button,a'))return select(-1);
   const u=(e.clientX-artLeft)/size;
   const i=limits.findIndex(([a,b])=>e.clientY>=a&&e.clientY<b);
   if(i<0||u<.16||u>.84)return select(-1);
   const side=i%2?1:-1;
   select(i,side*(.102+(.5-u)*.1));
 }
 function reset(){select(-1)}
 function measure(){
   width=hero.clientWidth;height=hero.clientHeight;
   const rect=art.getBoundingClientRect(),top=hero.getBoundingClientRect().top;
   size=rect.width;artLeft=rect.left;
   limits=cuts.map(({band})=>{
     const r=band.getBoundingClientRect();return [r.top-top,r.bottom-top+1.5];
   });
   position();
 }
 function position(){
   const y=work.getBoundingClientRect().top;
   seen=y>0&&y<=height+2;
   progress=clamp(1-y/height);
   if(progress>.01&&current!==-1)reset();
   if(!seen)last=0;
   hero.classList.toggle('crossing',progress>.35&&!paused&&!reduced.matches);
   hero.classList.toggle('reveal-right',progress>.27&&seen&&!paused&&!reduced.matches);
   hero.classList.toggle('reveal-left',progress>.55&&seen&&!paused&&!reduced.matches);
   request();
 }
 // The original film remains the only playback clock. Sample its live frame
 // through five moving apertures, then hand the viewport back to the work section.
 function bridge(p){
   const scale=Math.min(devicePixelRatio,1.5,2048/width);
   if(canvas.width!==Math.round(width*scale)||canvas.height!==Math.round(height*scale)){
     canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);
   }
   const w=canvas.width,h=canvas.height;
   ctx.clearRect(0,0,w,h);
   const source=film.readyState>=2?film:poster;
   const sw=source.videoWidth||source.naturalWidth,sh=source.videoHeight||source.naturalHeight;
   const portrait=w/h<.93;
   const zoom=portrait?Math.min(w/sw,h/sh):Math.max(w/sw,h/sh);
   const dw=sw*zoom,dh=sh*zoom;
   ctx.save();ctx.beginPath();
   for(let i=0;i<5;i++){
     const amount=ease((p-.05-[.13,.07,0,.09,.15][i])/.49);
     if(amount<=0)continue;
     const left=i%2?0:w*(1-amount);
     const edge=left+(i%2?amount*w:0);
     const y=Math.floor(i*h/5),bh=Math.ceil((i+1)*h/5)-y;
     ctx.rect(left,y,w*amount,bh);
     if(amount<1){ctx.fillStyle='#ff3424';ctx.fillRect(edge-2*scale,y,4*scale,bh)}
   }
   ctx.clip();ctx.fillStyle='#101010';ctx.fillRect(0,0,w,h);
   // Lock to the actual top edge of the original film before fading the intro.
   const offset=h*Math.min(.23,1-p);
   if(sw&&sh)ctx.drawImage(source,(w-dw)/2,offset+(h-dh)*(portrait?.3:.5),dw,dh);
   ctx.fillStyle='rgba(0,0,0,.34)';ctx.fillRect(0,0,w,h);
   ctx.restore();
   // A single brief pass through the original models.
   const t=clamp((p-.05)/.54);
   if(t===0||t===1)return;
   const narrow=w/h<1.2;
   const depth=.22+.78*ease(t/.54)+.92*ease((t-.62)/.38);
   const unit=narrow?Math.min(w*.235,h*.184):Math.min(w*.137,h*.222);
   for(const {img,x,y,mx,my,roll,size} of symbols){
     if(!img.naturalWidth)continue;
     const diameter=unit*size*depth;
     ctx.save();
     ctx.translate(w*(.5+((narrow?mx:x)-.5)*depth),h*(.5+((narrow?my:y)-.5)*depth));
     ctx.rotate(roll+Math.sign(roll)*(t-.54)*.65);
     ctx.globalAlpha=ease(t/.24)*(1-ease((t-.74)/.26));
     ctx.drawImage(img,-diameter/2,-diameter/2,diameter,diameter);ctx.restore();
   }
 }
 function draw(stamp){
   frame=0;
   if(!seen||document.hidden)return;
   const dt=Math.min(64,stamp-last||16);last=stamp;
   const moving=!paused&&!reduced.matches;
   const p=moving?progress:0;
   if(moving&&current<0&&progress<.02)time+=dt/1000;
   for(const [i,cut] of cuts.entries()){
     const goal=i===current?target:cut.rest+Math.sin(time*.83+i*1.7)*.0055;
     cut.x=moving?cut.x+(goal-cut.x)*(1-Math.exp(-dt/105)):cut.rest;
     const x=cut.x*(1-ease(p/.34));
     cut.face.style.transform='translate3d('+(size*x).toFixed(2)+'px,0,0)';
   }
   title.style.opacity=String(1-ease(p/.24));
   canvas.hidden=p<=.05||p>=1;
   if(!canvas.hidden)bridge(p);
   hero.style.opacity=String(moving?1-ease((progress-.77)/.23):1);
   if(moving&&(!canvas.hidden||progress<.34)&&!document.querySelector('dialog[open]'))request();
 }
 function stop(v){
   paused=v;pause.setAttribute('aria-pressed',String(v));
   hero.style.zIndex=v||reduced.matches?'0':'';
   reset();position();
 }
 hero.addEventListener('pointermove',point,{passive:true});
 hero.addEventListener('pointerdown',point,{passive:true});
 hero.addEventListener('pointerleave',reset);
 hero.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')reset()});
 hero.addEventListener('pointercancel',reset);
 pause.addEventListener('click',()=>stop(!paused));
 reduced.addEventListener('change',()=>{stop(reduced.matches);measure()});
 addEventListener('blur',reset);
 addEventListener('resize',measure);
 addEventListener('scroll',position,{passive:true});
 addEventListener('pageshow',measure);
 document.addEventListener('visibilitychange',()=>{last=0;reset()});
 document.addEventListener('close',request,true);
 stop(reduced.matches);measure();
})();
