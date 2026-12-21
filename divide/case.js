'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function select(selector,fn){
 const elements=all(selector);
 elements.forEach((el,i)=>el.addEventListener('click',()=>{
   elements.forEach(e=>e.setAttribute('aria-pressed',String(e===el)));
   fn(el,i);
 }));
}
function visible(el,fn,threshold=.08){
 const observer=new IntersectionObserver(([e])=>fn(e.isIntersecting&&e.intersectionRatio>=threshold),{threshold:threshold?[0,threshold]:0});
 observer.observe(el);
}
select('.steps button',b=>$('.plan').dataset.mode=b.dataset.mode);
const merge=$('#merge');
merge.onclick=()=>{
 const on=$('.counter').classList.toggle('joined');
 merge.setAttribute('aria-pressed',String(on));
 merge.querySelector('span').textContent=on?'分开':'叠合';
};
const specimen=$('#specimen');
const [mark,type]=$('#v1>g').children;
const frameAt=createSignature(mark,type);
// Keep the chosen arrangement. The last five rows close into its first pose.
const lockup=$('#decode');
let lockupVisible=false, tickId=0, manualOnce=false, elapsed=0, lastTime=null, drawn=-1;
function draw(frame){
 if(frame===drawn)return;
 drawn=frame;
 if(frame<144){
   renderLockup(specimen.dataset.v,frame,frameAt);
   return;
 }
 // Build the closing masks once per cycle, then move only their five edges.
 if(!lockup.querySelector('#closing-rows')){
   renderLockup(specimen.dataset.v,143,frameAt);
   const end=lockup.innerHTML;
   renderLockup(specimen.dataset.v,0,frameAt);
   const start=lockup.innerHTML;
   const masks=['closing-rows','opening-rows'].map(id=>
     '<clipPath id="'+id+'">'+'<rect/>'.repeat(5)+'</clipPath>').join('');
   lockup.innerHTML='<defs>'+masks+'</defs><g clip-path="url(#closing-rows)">'+end+'</g><g clip-path="url(#opening-rows)">'+start+'</g>';
 }
 const {x,y,width,height}=lockup.viewBox.baseVal;
 const closingRows=lockup.querySelector('#closing-rows').children;
 const openingRows=lockup.querySelector('#opening-rows').children;
 for(let i=0;i<5;i++){
   const t=Math.max(0,Math.min(1,(frame-144-i*2)/27));
   const offset=width*(1-t*t*(3-2*t));
   for(const row of [closingRows[i],openingRows[i]]){
     row.setAttribute('y',y+height*i/5);
     row.setAttribute('height',height/5+.1);
     row.setAttribute('x',x+(row===closingRows[i]?0:offset));
     row.setAttribute('width',row===closingRows[i]?offset:width-offset);
   }
 }
}
function tickLockup(now){
 if(lastTime!==null)elapsed+=now-lastTime;
 lastTime=now;
 const f=Math.floor(elapsed*.06);
 if(manualOnce&&f>=143){draw(143);manualOnce=false;tickId=0;return}
 draw(f%180);
 tickId=requestAnimationFrame(tickLockup);
}
function syncLockup(){
 cancelAnimationFrame(tickId);
 lastTime=null;
 if(lockupVisible&&!document.hidden&&(!reduced.matches||manualOnce))tickId=requestAnimationFrame(tickLockup);
}
function restartLockup(manual=false){
 manualOnce=manual&&reduced.matches;
 elapsed=0;
 drawn=-1;
 draw(reduced.matches&&!manualOnce?143:0);
 syncLockup();
}
restartLockup();
visible(specimen,on=>{lockupVisible=on;syncLockup()},.08);
document.addEventListener('visibilitychange',syncLockup);
$('#replay').onclick=()=>restartLockup(true);
select('.versions button',b=>{
 specimen.dataset.v=b.dataset.v;
 restartLockup();
});
select('.grounds button',b=>specimen.dataset.color=b.dataset.color);
const cinema=$('.cinema'),film=$('#film');
const loops=all('.loop'),show=new Set();

let userPaused=false,inView=true,manualPlay=false;
function refresh(){
 const open=cinema.classList.contains('theater');
 if(document.hidden||document.body.classList.contains('locked')||userPaused||reduced.matches&&!manualPlay||!(open||inView))film.pause();
 else if(film.paused)film.play().catch(()=>{});
 for(const video of loops){
   if(!open&&show.has(video)&&!document.body.classList.contains('locked')&&!document.hidden&&!reduced.matches)video.play().catch(()=>{});
   else video.pause();
 }
}
function stage(open){
 cinema.classList.toggle('theater',open);
 filmUi.sizeState(open);

 refresh();
 if(open)film.focus({preventScroll:true});
 else filmUi.fill.focus({preventScroll:true});
}
const filmUi=bindFilmControls(cinema,{
 load(){if(film.error)film.load()},
 play(){if(film.error)film.load();userPaused=false;manualPlay=true;refresh()},
 pause(){userPaused=true;refresh()},
 expand(open){
   stage(open);
   if(open)cinema.requestFullscreen?.().catch(()=>{});
   else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 }
});
visible(film,value=>{inView=value;refresh()},.14);
document.addEventListener('fullscreenchange',()=>{
 if(!document.fullscreenElement&&cinema.classList.contains('theater'))stage(false);
});
$('.revisit').onclick=e=>{
 e.preventDefault();userPaused=false;manualPlay=true;film.currentTime=0;$('#top').scrollIntoView({behavior:'instant'});inView=true;refresh();
};
document.addEventListener('keydown',e=>{
 if(e.code==='Space'&&inView&&e.target===document.body){e.preventDefault();if(!e.repeat)film.click()}
});
loops.forEach(v=>visible(v,x=>{if(x)show.add(v);else show.delete(v);refresh()}));
document.addEventListener('visibilitychange',refresh);
document.addEventListener('folio:menu',refresh);
window.addEventListener('pageshow',refresh);
reduced.addEventListener('change',()=>{
 manualPlay=false;
 restartLockup();

 refresh();
});
refresh();

// All four objects share a single encoded timeline, also in the compact layout.
const optical=$('.optical'),narrow=matchMedia('(max-width:730px)');
function choosePlate(){
 const file='assets/gestures'+(narrow.matches?'-square':'');
 if(optical.getAttribute('src')===file+'.mp4')return;
 const time=optical.currentTime||0;
 optical.poster=file+'.jpg';
 optical.src=file+'.mp4';
 if(time>0)optical.currentTime=time;
 refresh();
}
choosePlate();
narrow.addEventListener('change',choosePlate);
const gestures=all('.gesture'),explain=$('#explain'),swap=$('#swap'),hint=explain.textContent;
function tell(el){
 const every=gestures.every(b=>b.getAttribute('aria-pressed')==='true');
 swap.textContent=every?'全部转为立体':'全部转为平面';
 explain.textContent=el?el.dataset.note:every?'四组图形沿用同一朱红方点':hint;
}
gestures.forEach(b=>b.onclick=()=>{
 b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));
 tell(b);
});
swap.onclick=()=>{
 const next=gestures.some(b=>b.getAttribute('aria-pressed')!=='true');
 gestures.forEach(b=>b.setAttribute('aria-pressed',String(next)));
 tell();
};
