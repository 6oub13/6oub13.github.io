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
   <div><h2>${t('束缚与逸出','Containment and release')}</h2>
   <p>${t('微距镜头围绕缠绕铁丝的口腔构建视觉张力。随着舌面推动铁丝偏移，四个立体字母「F X X U」自齿缝间错位挤出，在极度局促的构图里形成对抗与释放的动态节奏。','A macro frame builds tension around a mouth bound in barbed wire. As the tongue shifts the wire aside, the sculpted letters F, X, X and U press past the teeth, turning a tight composition into a study of pressure and release.')}</p></div>
  </section>
  <div class="gold-pair">
   <figure><button type="button"><img src="assets/series/gold-front.webp" alt="${t('正面','Front view')}"></button><figcaption>02 / 03　${t('正面','Front view')}</figcaption></figure>
   <figure><button type="button"><img src="assets/series/gold-side.webp" alt="${t('侧面','Side view')}"></button><figcaption>03 / 03　${t('侧面','Side view')}</figcaption></figure>
  </div>
  <section class="gold-objects">
   <div class="gold-index">02　/　${t('字母与胶囊','Letters and capsules')}</div>
   <img src="assets/series/gold/characters.webp" alt="F X X U">
   <p>${t('为红、蓝、绿三枚胶囊设定彼此错位的角速度与位移轨迹，避免群体动画陷入机械同步，让悬浮物件在短短六秒循环中维持轻重有致的视觉韵律。','Each capsule runs on an offset rotation speed and trajectory rather than moving in lockstep, giving the six-second loop an uneven, suspended rhythm.')}</p>
  </section>
  <section class="gold-surface">
   <div><div class="gold-index">03　/　${t('材质','Surfaces')}</div>
   <h2>${t('三重高光对照','Three specular registers')}</h2>
   <p>${t('画面刻意拉开三种迥异的材质响应：镜面金牙保留锐利的线状高光，锈蚀铁丝用粗糙氧化层切碎反射，湿润舌面则将光线散射为细密的高光颗粒。','Lighting separates three distinct surface responses: a razor-sharp highlight tracks the polished gold teeth, oxidized patina breaks up specular reflection along the wire, and the damp tongue scatters light into fine micro-highlights.')}</p></div>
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
 plates.prepend(note(t('交织','Interwoven'),t('张力释放与重组','Tension, release and reassembly'),
  t('整段 12 秒动态以张力失衡为起点：左侧牵引丝率先断裂回缩，打破骨架原有的对称平衡；其余细丝随之逐一松解，释放出内层嵌套薄壳的旋转空间，最终在漂移后重新咬合为新的联结结构。','The twelve-second sequence begins with a break in equilibrium. A filament on the left snaps and recoils, tilting the suspended frame; as the remaining strands slacken in sequence, two nested shells gain room to rotate before reconnecting into a new formation.')));
 images[1].after(note(t('材质','Material'),t('微光与结构透视','Lustre and structural depth'),
  t('外壳采用带微妙珠光质感的灰白半哑材质。随着形态缓转，边缘高光依次掠过孔洞阵列，借明暗反差把背后极细的张力丝线清晰衬托出来。','The shell carries a muted pearl-grey sheen. As the form rotates, rim light glides across each row of perforations, pulling the fine tension filaments behind it into clear relief.')));
 images[4].after(note(t('空间应用','Spatial application'),t('以建筑分格切割时间','Cutting motion across space'),
  t('将「相连、解离、重织」三个关键帧（Hold / Part / Join）延展为通道三联灯箱。观众沿墙步行经过时，灯箱间的黑色结构暗缝自然承担了剪辑切点的角色，把 12 秒动态转译为可步行的空间序列。','Three keyframes (Hold, Part and Join) extend into a triptych of corridor lightboxes. As viewers walk past, the dark architectural seams between frames act as physical edits, translating twelve seconds of motion into a spatial sequence.')));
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
