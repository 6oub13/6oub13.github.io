// Enter the index in reading order. Tall covers and their captions arrive separately.
(() => {
 const index=document.querySelector('#sheets');
 if(!index||!window.IntersectionObserver||!Element.prototype.animate)return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const live=new Map();
 function rise(el,y,delay,duration,mask=false){
   if(!el||el.matches(':focus-within'))return;
   const frames=[{opacity:0,translate:'0 '+y+'px'},{opacity:1,translate:'0 0'}];
   if(mask){
     frames[0].clipPath='inset(-12% -8% 100%)';
     frames[1].clipPath='inset(-12% -8% -18%)';
   }
   const a=el.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.19,.8,.19,1)'});
   live.set(el,a);
   a.onfinish=a.oncancel=()=>live.delete(el);
 }
 const observer=new IntersectionObserver(entries=>{
   for(const {target,isIntersecting,boundingClientRect:rect} of entries){
     if(!isIntersecting)continue;
     observer.unobserve(target);
     if(reduce.matches||rect.top<0||document.querySelector('dialog[open]'))continue;
     const delay=rect.left>innerWidth*.4?95:0;
     if(target.matches('.index-line')){
       rise(target.querySelector('h2'),28,0,800,true);
       rise(target.querySelector('output'),16,100,620);
       rise(target.querySelector('.sheet-actions button:last-child'),14,165,600);
     }else if(target.matches('figcaption')){
       rise(target.querySelector('b'),17,delay,600,true);
       rise(target.querySelector('span'),12,delay+80,600);
     }else rise(target,32,delay+55,840);
   }
 },{rootMargin:'0px 0px -3% 0px'});
 index.querySelectorAll('.index-line,.sheet-grid .sheet-art,.sheet-grid figcaption').forEach(el=>observer.observe(el));
 index.addEventListener('focusin',e=>{
   for(const [el,a] of live)if(el.contains(e.target))a.finish();
 });
 reduce.addEventListener('change',()=>{if(reduce.matches)for(const a of live.values())a.finish()});
})();
