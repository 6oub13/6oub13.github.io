// Keep the archive player alive through the transition and the full-frame viewer.
window.mountGoldStudy=({box,section,shot,cover,plates,focusImage})=>{
 const en=document.documentElement.lang==='en', t=(zh,english)=>en?english:zh;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const items=[...document.querySelectorAll('#sheets figure:not([hidden]) .sheet-art')];
 const button=shot.querySelector('.sheet-art');
 const next=items[(items.indexOf(button)+1)%items.length];
 const rect=button.getBoundingClientRect();
 box.classList.add('gold-study');
 const head=document.createElement('div');
 head.className='gold-head';
 head.innerHTML='<h1 lang="en">Gold Teeth<i></i></h1><div class="gold-base"><span>01 / 03</span><span>'+t('无声短片','Silent film')+'　00:06</span><span>'+t('查看原片','View film')+' ↗</span></div>';
 cover.append(head);
 plates.innerHTML=`
  <section class="gold-intro">
   <div class="gold-index">01　/　${t('动态研究','Motion study')}</div>
   <div><h2>${t('咬不住的四个字母','Four letters slip through.')}</h2>
   <p>${t('我用铁丝把嘴缠了几圈，想看看它还能怎么说话。舌头一顶，铁丝就偏向一边。四个字母从牙缝里挤出来，最后一个 U 还挂在嘴角。','I wrapped wire around a mouth to see how it might still speak. A push of the tongue shifts the wire. Four letters squeeze through the teeth. The last one, a U, catches at the corner of the mouth.')}</p></div>
  </section>
  <div class="gold-pair">
   <figure><button type="button"><img src="assets/series/gold-front.webp" alt="${t('正面','Front view')}"></button><figcaption>02 / 03　${t('正面','Front view')}</figcaption></figure>
   <figure><button type="button"><img src="assets/series/gold-side.webp" alt="${t('侧面','Side view')}"></button><figcaption>03 / 03　${t('侧面','Side view')}</figcaption></figure>
  </div>
  <section class="gold-objects">
   <div class="gold-index">02　/　${t('字母与胶囊','Letters and capsules')}</div>
   <img src="assets/series/gold/characters.webp" alt="F X X U">
   <p>${t('红色那颗翻了个身，蓝色那颗只挪了一小段。我把每颗胶囊的转速错开，让它们各自找出口。','The red capsule rolls over. The blue one barely shifts. I gave each capsule its own speed, as if each were looking for a way out.')}</p>
  </section>
  <section class="gold-surface">
   <div><div class="gold-index">03　/　${t('材质','Surfaces')}</div>
   <h2>${t('光停在哪里','Where light catches')}</h2>
   <p>${t('金牙上只留一线亮光。到了铁丝上，光被锈迹打断，再落到舌面，就碎成了细小的点。','A narrow highlight runs along the gold teeth. Corrosion breaks it up on the wire. On the tongue, it scatters into tiny points.')}</p></div>
   <div class="gold-wipe" style="--cut:44%">
    <img src="assets/series/gold/finish.webp" alt=""><img src="assets/series/gold/plaster.webp" alt="">
    <span>${t('白模','Clay')}</span><span>${t('成品','Final')}</span>
    <i aria-hidden="true"></i>
    <input type="range" min="0" max="100" value="44" aria-label="${t('拖动对比白模与成品','Compare clay and final render')}">
   </div>
  </section>
  <button type="button" class="gold-detail"><video muted playsinline loop preload="none" poster="assets/series/gold-hero.webp" aria-hidden="true"></video><span>${t('查看原片','View film')} ↗</span></button>
  <button class="gold-next" type="button"><img alt=""><span>${t('下一件作品','Next project')}</span><strong></strong></button>`;
 const detail=plates.querySelector('.gold-detail'),macro=detail.querySelector('video');
 detail.onclick=()=>focusImage(0);
 const film=cover.querySelector('video');
 let visible=false;
 function sync(){
  if(!visible||!film||film.paused||!cover.contains(film)){macro.pause();return}
  if(!macro.src)macro.src=button.dataset.motion;
  macro.muted=true;
  macro.currentTime=film.currentTime;
  macro.play().catch(()=>{});
 }
 const monitor=new IntersectionObserver(entries=>{
  for(const e of entries){
   if(e.target===detail){visible=e.isIntersecting;sync()}
   else box.classList.toggle('reading-case',!e.isIntersecting);
  }
 },{root:section});
 monitor.observe(cover);monitor.observe(detail);
 const life=new AbortController();
 for(const ev of ['play','pause'])film?.addEventListener(ev,sync,{signal:life.signal});
 box.addEventListener('artzoom',sync,{signal:life.signal});

 plates.querySelectorAll('.gold-pair button').forEach((b,i)=>b.onclick=()=>focusImage(i+1));
 const jump=plates.querySelector('.gold-next');
 if(next&&next!==button){
  jump.querySelector('img').src=next.querySelector('img').src;
  jump.querySelector('strong').textContent=next.closest('figure').querySelector('b').textContent;
  jump.onclick=()=>next.click();
 }else jump.remove();
 const input=plates.querySelector('input');
 input.oninput=()=>input.parentNode.style.setProperty('--cut',input.value+'%');
 for(const event of ['touchstart','touchend','keydown'])input.addEventListener(event,e=>{if(e.key!=='Tab')e.stopPropagation()});
 const animations=[];
 let observer;
 if(!reduced){
  const W=innerWidth,H=innerHeight;
  const from=rect.bottom>0&&rect.top<H&&!location.hash.startsWith('#series/')?
   'inset('+[rect.top,W-rect.right,H-rect.bottom,rect.left].map(v=>Math.max(0,v)+'px').join(' ')+')':'inset(8% 6%)';
  const easing='cubic-bezier(.65,0,.12,1)';
  animations.push(box.animate([{clipPath:from},{clipPath:'inset(0%)'}],{duration:720,easing}));
  animations.push(head.animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:630,delay:350,easing,fill:'backwards'}));
  observer=new IntersectionObserver(changes=>changes.forEach(e=>{
   if(!e.isIntersecting)return;
   observer.unobserve(e.target);
   animations.push(e.target.animate([{opacity:0,transform:'translateY(34px)'},{opacity:1,transform:'none'}],{duration:760,easing:'cubic-bezier(.18,.82,.24,1)'}));
  }),{root:section,threshold:.06});
  plates.querySelectorAll('.gold-intro,.gold-pair figure,.gold-objects,.gold-surface').forEach(n=>observer.observe(n));
 }
 return ()=>{life.abort();monitor.disconnect();macro.pause();observer?.disconnect();animations.forEach(a=>a.cancel());head.remove();box.classList.remove('gold-study','reading-case')};
};

window.mountInterwoven=({box,section,shot,cover,plates})=>{
 const en=document.documentElement.lang==='en';
 const t=(cn,eng)=>en?eng:cn;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 box.classList.add('seed-case');
 const head=document.createElement('div');
 head.className='seed-title';
 head.innerHTML='<h1 lang="en">Interwoven</h1><p>'+t('交织','')+'</p>';
 const row=document.createElement('div');
 row.className='seed-data';
 const film=cover.querySelector('video');
 let raf=0;
 const phase=document.createElement('span');
 const slider=document.createElement('input');
 slider.type='range';slider.min=0;slider.max=287;slider.value=0;
 slider.setAttribute('aria-label',t('拖动查看细丝断开与重连','Scrub through separation and reconnection'));
 const num=document.createElement('span');num.textContent='01 / 09';
 const duration=document.createElement('span');duration.textContent='00:12';
 row.append(num,phase,slider,duration);
 let dragging=false,resume=false,requested=null;
 function seekWhenReady(){
   if(requested===null)return;
   if(film.src.startsWith('blob:')&&(!film.buffered.length||film.buffered.end(film.buffered.length-1)<requested))return;
   film.currentTime=requested;requested=null;
 }
 film?.addEventListener('progress',seekWhenReady);
 film?.addEventListener('loadedmetadata',seekWhenReady);
 function showFrame(){
   if(!film)return;
   seekWhenReady();
   const f=dragging||requested!==null?Number(slider.value):Math.min(287,Math.floor((film.currentTime%12)*24+.001));
   slider.value=f;
   phase.textContent=f<26||f>=262?t('相连','Together'):f<103?t('松开','Parting'):f<169?t('漂移','Adrift'):t('重织','Rejoining');
   slider.style.setProperty('--progress',f/287*100+'%');
 }
 const hold=()=>{if(film&&!dragging){dragging=true;resume=!film.paused;film.pause()}};
 function release(){
   if(!dragging)return;
   dragging=false;
   if(resume&&box.open&&!document.hidden&&box.querySelector('.art-toggle')?.getAttribute('aria-pressed')!=='true')film.play().catch(()=>{});
   showFrame();
 }
 for(const type of ['touchstart','touchend','keydown'])slider.addEventListener(type,e=>e.stopPropagation());
 slider.onpointerdown=e=>{hold();slider.setPointerCapture(e.pointerId)};
 slider.onpointerup=slider.onpointercancel=slider.onlostpointercapture=slider.onblur=release;
 slider.oninput=()=>{
   if(!film)return;
   if(!film.src)film.src=shot.querySelector('[data-motion]').dataset.motion;
   const cycle=film.src.startsWith("blob:")?Math.floor(film.currentTime/12):0;
   requested=cycle*12+Number(slider.value)/24;
   seekWhenReady();
   film.classList.add('ready');
   slider.style.setProperty('--progress',Number(slider.value)/287*100+'%');
   showFrame();
 };
 function follow(){showFrame();raf=film.requestVideoFrameCallback(follow)}
 if(film?.requestVideoFrameCallback)follow();else film?.addEventListener('timeupdate',showFrame);
 showFrame();
 cover.append(head,row);
 const images=Array.from(plates.querySelectorAll('figure'));
 const names=en?['Suspension','Spines','Underside','Membrane','Afterglow','Poster','Station billboard · Concept','Three lightboxes · Concept']:['悬浮','棘刺','背面','薄壳','余光','海报设计','通道广告牌 · 概念样机','三联灯箱 · 概念样机'];
 const dimensions=[[2160,3024],[3200,1800],[2160,2700],[2160,2700],[3200,1600],[2160,3024],[3000,1800],[3000,1800]];
 images.forEach((f,i)=>{
   f.classList.add('seed-'+i);
   const img=f.querySelector('img');
   [img.width,img.height]=dimensions[i];
   img.alt=names[i];
   const name=document.createElement('span');name.textContent=names[i];f.querySelector('figcaption').append(name);
 });
 const note=(index,heading,body)=>{
   const block=document.createElement('div');block.className='seed-note';
   block.innerHTML='<small>'+index+'</small><h2>'+heading+'</h2><p>'+body+'</p>';
   return block;
 };
 plates.prepend(note(t('交织','Interwoven'),t('一根线松开之后','When a thread lets go'),
  t('最先断的是左边那根细丝。它往回缩了一点，整副骨架就跟着偏了过去。剩下的线一根接一根地松开，藏在里面的两片薄壳才有了各自转身的余地。等丝线重新搭上，已经分不清哪一根原来属于谁。','One thread lets go on the left. It draws back a little and the whole frame tilts. As the other threads slacken, two shells nested inside each other find room to turn. By the time the ends meet again, I can no longer tell which strand belonged to which shell.')));
 images[1].after(note(t('材质','Material'),t('让光穿过骨架','Light through the frame'),
  t('我把壳面做成灰白色，留一点珍珠的光泽。它转动时，亮边从一排小孔滑到下一排，背后的细丝才显出来。','I gave the shell a soft pearl finish. As it turns, a glint slips from one row of openings to the next, revealing the loose threads behind it.')));
 images[4].after(note(t('空间应用','In the passage'),t('把十二秒留在一段路上','Twelve seconds on foot'),
  t('我把相连、分开、再接上的三个瞬间印在相邻的灯箱里。走过这段通道，灯箱之间的暗缝刚好让线断开。再走一步，下一幅里的线又接了上来。','I set three moments side by side in a passage. As you walk past, the dark seam between two lightboxes breaks a strand. One step further and the next frame picks it up.')));
 const end=images[7];
 const toTop=document.createElement('button');
 toTop.type='button';toTop.className='seed-up';toTop.textContent=t('回到首图　↑','Back to the first image　↑');
 toTop.onclick=()=>section.scrollTo({top:0,behavior:reduced?'instant':'smooth'});
 end.querySelector('figcaption').append(toTop);
 const animations=[];
 const header=()=>box.classList.toggle('seed-paper',section.scrollTop>cover.offsetHeight-box.querySelector(".art-tools").offsetHeight);
 section.addEventListener('scroll',header,{passive:true});
 let observer;
 if(!reduced){
   const rect=shot.querySelector('.sheet-art').getBoundingClientRect();
   const origin=location.hash.startsWith('#series/')||rect.bottom<=0||rect.top>=innerHeight?'inset(4% 4%)':
    'inset('+[rect.top,innerWidth-rect.right,innerHeight-rect.bottom,rect.left].map(v=>Math.max(0,v)+'px').join(' ')+')';
   const easing='cubic-bezier(.62,0,.18,1)';
   animations.push(box.animate([{clipPath:origin},{clipPath:'inset(0%)'}],{duration:660,easing}));
   animations.push(head.animate([{opacity:0,translate:'0 16px'},{opacity:1,translate:'0 0'}],{delay:260,duration:720,easing,fill:'backwards'}));
   observer=new IntersectionObserver(events=>events.forEach(e=>{
    if(!e.isIntersecting)return;
    observer.unobserve(e.target);
    animations.push(e.target.animate([{opacity:.15,translate:'0 20px'},{opacity:1,translate:'0 0'}],{duration:670,easing:'cubic-bezier(.16,1,.3,1)'}));
   }),{root:section,threshold:.04});
   for(const el of plates.children)observer.observe(el);
 }
 return ()=>{
   section.removeEventListener('scroll',header);
   if(raf)film.cancelVideoFrameCallback(raf);film?.removeEventListener('progress',seekWhenReady);film?.removeEventListener('loadedmetadata',seekWhenReady);film?.removeEventListener('timeupdate',showFrame);observer?.disconnect();animations.forEach(a=>a.cancel());head.remove();row.remove();box.classList.remove('seed-case','seed-paper');
 };
};
