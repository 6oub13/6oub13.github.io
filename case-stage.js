// Reuse the original figures, their viewer indices and the active video.
(() => {
 const pad=n=>String(n).padStart(2,'0');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const local=(zh,en)=>document.documentElement.lang==='en'?en:zh;
 function rail(items,zh,en){
   if(items.length<2)return;
   const group=document.createElement('section');
   group.className='plate-group';
   group.setAttribute('aria-label',local(zh,en));
   group.innerHTML='<header><h2></h2><output aria-live="polite"></output><button type="button">←</button><button type="button">→</button></header><div class="plate-track"></div>';
   const track=group.lastChild;
   const [prev,next]=group.querySelectorAll('button');
   prev.setAttribute('aria-label',local('上一张','Previous image'));
   next.setAttribute('aria-label',local('下一张','Next image'));
   group.querySelector('h2').textContent=local(zh,en);
   const count=group.querySelector('output');
   items[0].before(group);
   track.append(...items);
   // Slides have different aspect ratios. The last stop is the track edge.
   let stops=[];
   function measure(){
     const limit=track.scrollWidth-track.clientWidth;
     stops=[0];
     for(const el of items.slice(1)){
       const x=Math.min(limit,el.offsetLeft);
       if(x-stops.at(-1)>1)stops.push(x);
     }
     if(limit-stops.at(-1)>1)stops.push(limit);
     prev.hidden=next.hidden=stops.length<2;
     paint();
   }
   function nearest(left){
     return stops.reduce((best,x,i)=>Math.abs(x-left)<Math.abs(stops[best]-left)?i:best,0);
   }
   function paint(){
     const i=nearest(track.scrollLeft);
     prev.setAttribute('aria-disabled',i===0);
     next.setAttribute('aria-disabled',i===stops.length-1);
     const label=stops.length===1?pad(items.length):pad(i+1)+' / '+pad(stops.length);
     if(count.textContent!==label)count.textContent=label;
   }
   function go(i){
     const left=stops[Math.min(Math.max(i,0),stops.length-1)];
     track.scrollTo({left,behavior:reduce.matches?'instant':'smooth'});
   }
   function step(by){go(nearest(track.scrollLeft)+by)}
   prev.onclick=()=>step(-1);
   next.onclick=()=>step(1);
   track.onscroll=paint;
   const resize=new ResizeObserver(measure);
   items.forEach(el=>resize.observe(el));
   resize.observe(track);
   group.addEventListener('keydown',e=>{
     if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
     e.preventDefault();e.stopPropagation();step(e.key==='ArrowRight'?1:-1);
   });
   // Touch scrolls natively. Do not let a swipe here switch the entire project.
   for(const type of ['touchstart','touchend'])group.addEventListener(type,e=>e.stopPropagation(),{passive:true});
   track.ondragstart=e=>e.preventDefault();
   let point=null,dragged=false;
   track.onpointerdown=e=>{
     dragged=false;
     if(e.pointerType!=='mouse'||e.button!==0||!e.target.closest('.series-image'))return;
     point=[e.clientX,track.scrollLeft];
   };
   track.onpointermove=e=>{
     if(!point||!e.buttons)return;
     const dx=e.clientX-point[0];
     if(!dragged&&Math.abs(dx)<6)return;
     dragged=true;track.setPointerCapture(e.pointerId);
     track.classList.add('dragging');track.scrollLeft=point[1]-dx;
   };
   track.onpointerup=track.onpointercancel=e=>{
     if(point&&dragged){
       const d=point[0]-e.clientX;
       const start=nearest(point[1]);
       const end=start+(Math.abs(d)>38?Math.sign(d):0);
       track.classList.remove('dragging');
       go(end);
     }
     point=null;
   };
   track.onpointerleave=()=>{if(!dragged)point=null};
   track.addEventListener('click',e=>{
     if(dragged&&e.detail){e.preventDefault();e.stopPropagation();dragged=false}
   },true);
   return ()=>resize.disconnect();
 }
 window.mountCaseStage=({box,section,cover,plates,shot,name,project,caption})=>{
   const head=project?plates.querySelector('.project-player'):cover;
   const cleanup=[];
   box.classList.add('case-stage');
   box.dataset.case=name;
   const images=[...plates.querySelectorAll(':scope>figure')];
   const row=(from,to,zh,en)=>cleanup.push(rail(images.slice(from,to),zh,en));
   if(name==='RENEW'){
     row(1,5,'展览现场','At the exhibition');
     row(5,10,'活动场刊','Exhibition booklet');
   }else if(name==='Macao'){
     row(2,4,'门头与搭建','Installation');
     row(4,9,'展览现场','Exhibition views');
     row(9,12,'展墙与投影','Exhibits and projection');
     row(12,15,'导览与户外应用','Wayfinding');
   }else if(name==='OpenX Goods'){
     let start=0;
     for(const chapter of project.chapters){
       const end=start+chapter[3].length;
       if(end-start>=3)row(start,end,chapter[0],chapter[0]);
       start=end;
     }
   }else if(name==='Plankton')row(2,5,'形态研究','Form studies');
   else if(name==='Museum'||name==='Medusa')row(0,images.length,'影片静帧','Film stills');
   else if(name==='A Waltz with Jellyfish')row(0,2,'舞者与水母','The dancer and the jellyfish');
   if(project){
     const poster=document.createElement('strong');
     poster.className='project-title';
     poster.textContent=name==='CHAINISLE'?'Hong Kong Web3 Festival':'OpenX Goods';
     head.querySelector('.project-play').append(poster);
   }else{
     const text=document.createElement('div');
     text.className='stage-type';
     const title=document.createElement('h1');
     const label=shot.querySelector('figcaption b').textContent;
     if(!['Medusa','Red Horse','A Waltz with Jellyfish','Macao'].includes(name)){
       title.textContent=label;title.append(document.createElement('i'));text.append(title);
     }
     const footer=document.createElement('div');footer.className='stage-base';
     const film=shot.querySelector('[data-motion],[data-film]');
     const action=film?local('查看原片','View film'):local('查看原图','View image');
     for(const v of [caption(0),action+' ↗']){
       const span=document.createElement('span');span.textContent=v;footer.append(span);
     }
     text.append(footer);cover.append(text);cleanup.push(()=>text.remove());
   }
   const update=()=>box.classList.toggle('stage-reading',section.scrollTop>head.offsetHeight-68);
   section.addEventListener('scroll',update,{passive:true});update();
   if(!reduce.matches){
     const animation=box.animate([{clipPath:'inset(8% 6%)'},{clipPath:'inset(0%)'}],{duration:720,easing:'cubic-bezier(.65,0,.12,1)'});
     cleanup.push(()=>animation.cancel());
     const title=head.querySelector('.stage-type h1,.project-title');
     if(title){
       const intro=title.animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:700,delay:230,easing:'cubic-bezier(.2,.75,.2,1)',fill:'backwards'});
       cleanup.push(()=>intro.cancel());
     }
   }
   return ()=>{
     section.removeEventListener('scroll',update);
     for(const fn of cleanup)fn?.();
     box.classList.remove('case-stage','stage-reading');delete box.dataset.case;
   };
 };
})();
