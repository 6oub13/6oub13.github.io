// The zoom view belongs to this case. It can only cycle through the local sequence.
(() => {
 const shots=[...document.querySelectorAll('.project-stills figure')];
 if(!shots.length)return;
 const box=document.createElement('dialog');
 box.className='art-view';
 box.setAttribute('aria-label','作品静帧');
 box.innerHTML='<div class="art-media"><img alt=""></div><div class="art-tools"><strong aria-live="polite"></strong><button aria-label="上一张">←</button><button aria-label="下一张">→</button><button aria-label="关闭大图" autofocus>×</button></div>';
 document.body.append(box);
 const img=box.querySelector('img'),[prev,next,close]=box.querySelectorAll('button');
 let current=0, sequence=shots;
 function show(i){
   current=(i+sequence.length)%sequence.length;
   const shot=sequence[current],src=shot.querySelector('img');
   const page=shot.querySelector('a.sheet-art[href]');
   if(page){location.assign(page.href);return}
   img.src=src.dataset.lead||src.src;img.alt=src.alt;
   box.querySelector('strong').textContent=shot.querySelector('figcaption').firstChild.textContent;
   prev.hidden=next.hidden=sequence.length<2;
   if(!box.open)box.showModal();
   box.dispatchEvent(new CustomEvent("artchange",{detail:shot}));
 }
 shots.filter(shot=>!shot.querySelector('a.sheet-art[href]')).forEach(shot=>shot.querySelector('button').onclick=()=>{
   sequence=shots.filter(item=>!item.hidden);
   show(sequence.indexOf(shot));
 });
 prev.onclick=()=>show(current-1);
 next.onclick=()=>show(current+1);
 close.onclick=()=>box.close();
 let touch,swiped=false;
 box.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null;swiped=false},{passive:true});
 box.addEventListener('touchend',e=>{
   if(!touch||e.touches.length||window.visualViewport?.scale>1)return;
   const x=e.changedTouches[0].clientX-touch.clientX, y=e.changedTouches[0].clientY-touch.clientY;
   if(Math.abs(x)>45&&Math.abs(x)>1.4*Math.abs(y)){swiped=true;show(current+(x>0?-1:1))}
   touch=null;
 },{passive:true});
 box.onclick=e=>{if(!swiped&&(e.target===img||e.target===box))box.close()};
 box.onkeydown=e=>{
   e.stopPropagation();
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
     e.preventDefault();
     (e.key==='ArrowLeft'?prev:next).click();
   }
   if(e.key==='Tab'){
     const controls=[...box.querySelectorAll('button:not([disabled]),a[href]')].filter(button=>button.getClientRects().length);
     const first=controls[0],last=controls.at(-1);
     if((e.shiftKey&&document.activeElement===first)||(!e.shiftKey&&document.activeElement===last)){
       e.preventDefault();
       (e.shiftKey?last:first)?.focus();
     }
   }
 };
})();
