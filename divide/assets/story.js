(() => {
 const qs=s=>document.querySelector(s),quiet=matchMedia('(prefers-reduced-motion: reduce)');
 if(!quiet.matches){
   const enter=new IntersectionObserver(entries=>entries.forEach(e=>{
     if(e.isIntersecting){e.target.dataset.arrival='seen';enter.unobserve(e.target)}
   }),{rootMargin:'60px'});
   document.querySelectorAll('.full-plate,.window-film,.spread,.diptych,.campaign,.gallery,.project-stills').forEach(el=>{
     if(el.getBoundingClientRect().top>innerHeight){el.dataset.arrival='wait';enter.observe(el)}
   });
 }
 function draggable(area,start,move,finish){
   let pointer=null,origin,moved=false;
   area.ondragstart=e=>e.preventDefault();
   area.addEventListener('pointerdown',e=>{
     if(!e.isPrimary||e.button!==0)return;
     pointer=e.pointerId;origin=e.clientX;moved=false;start();
   });
   area.addEventListener('pointermove',e=>{
     if(e.pointerId!==pointer)return;
     const distance=e.clientX-origin;
     if(!moved&&Math.abs(distance)<7)return;
     if(!moved){area.setPointerCapture(pointer);area.classList.add('dragging');moved=true}
     move(distance);
   });
   function end(e){
     if(e.pointerId!==pointer)return;
     pointer=null;area.classList.remove('dragging');finish(moved);
   }
   area.addEventListener('pointerup',end);
   area.addEventListener('pointercancel',end);
   area.addEventListener('pointerleave',e=>{if(!moved)end(e)});
   area.addEventListener('click',e=>{if(moved&&e.detail){e.preventDefault();e.stopPropagation()}},true);
 }
 const fan=qs('.fan'),posters=[...fan.children],label=qs('.fan-controls output'),viewer=qs('.poster-view');
 const mod=(a,b)=>(a%b+b)%b;
 let position=1,target=1,initial,job=0;
 function render(){
   posters.forEach((el,i)=>{
     const dist=mod(i-position+2,4)-2;
     el.style.transform='rotate('+(dist*15.8)+'deg)';
     el.style.visibility=Math.abs(dist)>1.92?'hidden':'visible';
     el.tabIndex=i===mod(target,4)?0:-1;
     el.setAttribute('aria-current',el.tabIndex===0?'true':'false');
   });
 }
 function select(index){
   target=Math.round(index);
   const sheet=posters[mod(target,4)].querySelector('.print-sheet');
   const caption=sheet.querySelector('.print-art').alt;
   label.textContent=caption;
   if(viewer.open){
     viewer.setAttribute('aria-label',caption);
     viewer.querySelector('button').replaceChildren(sheet.cloneNode(true));
   }
   cancelAnimationFrame(job);
   const from=position,start=performance.now();
   function step(now){
     const t=quiet.matches?1:Math.min(1,Math.max(0,(now-start)/480));
     position=from+(target-from)*(1-(1-t)**4);render();
     if(t<1)job=requestAnimationFrame(step);
   }
   step(start);
 }
 render();
 draggable(fan,()=>{initial=position},dx=>{
   cancelAnimationFrame(job);position=initial-dx/(posters[0].offsetWidth*1.05);render();
 },moved=>{if(moved)select(Math.abs(position-initial)>.13?initial+Math.sign(position-initial)*Math.max(1,Math.round(Math.abs(position-initial))):target)});
 const [before,after]=document.querySelectorAll('.fan-controls button');
 before.onclick=()=>select(target-1);after.onclick=()=>select(target+1);
 posters.forEach((el,i)=>el.onclick=()=>{
   const delta=mod(i-target+2,4)-2;
   if(delta){select(target+delta);return}
   viewer.showModal();select(target);
 });
 viewer.onclick=()=>viewer.close();
 for(const box of [fan,viewer])box.onkeydown=e=>{
   if(!['ArrowRight','ArrowLeft'].includes(e.key))return;
   e.preventDefault();select(target+(e.key==='ArrowRight'?1:-1));
   if(box===fan)fan.focus({preventScroll:true});
 };
})();
