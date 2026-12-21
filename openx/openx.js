(() => {
 const quiet=matchMedia('(prefers-reduced-motion: reduce)');
 const phone=matchMedia('(max-width:680px) and (orientation:portrait)');
 const demoStage=document.getElementById('interactions');
 const smallStage=matchMedia('(max-width:760px)');
 let handset=smallStage.matches;
 const isDemo=v=>v.parentElement.classList.contains('demo');
 const useMobile=v=>isDemo(v)?handset:phone.matches;
 const videos=[...document.querySelectorAll('#ox video')];
 const held=new Set(),visible=new Map();
 let current=null,expanded=null;
 const chooseSource=v=>{
   if(v.error){v.load();return}
   if(v.hasAttribute('src'))return;
   const portrait=useMobile(v)&&v.dataset.phone;
   v.src=portrait||v.dataset.src;
 };
 // Both responsive views follow the active player's time and controls.
 const pairs=new WeakMap();
 function companion(v,button){
   const img=button.querySelector('img'),peer=document.createElement('video');
   peer.setAttribute('aria-hidden','true');
   peer.defaultMuted=peer.muted=peer.playsInline=peer.loop=true;
   peer.preload='none';
   const fallback=()=>{peer.hidden=true;img.hidden=false};
   button.append(peer);fallback();
   const active=()=>!smallStage.matches&&!v.closest('[hidden]')&&!document.hidden&&!v.parentElement.classList.contains('full');
   const align=()=>{
     const rate=peer.duration/v.duration;
     if(!Number.isFinite(rate)||rate<=0)return;
     const at=v.currentTime*rate;
     if(Math.abs(peer.currentTime-at)>.13)peer.currentTime=at;
     peer.playbackRate=Math.min(2,Math.max(.5,rate*v.playbackRate));
   };
   function sync(){
     if(!active()||v.paused||v.ended){peer.pause();return}
     const src=handset?v.dataset.src:v.dataset.phone;
     if(peer.getAttribute('src')!==src){fallback();peer.src=src}
     align();
     if(peer.paused)peer.play().catch(()=>{if(peer.paused)fallback()});
   }
   for(const event of ['playing','pause','ended','ratechange','emptied'])v.addEventListener(event,sync);
   v.addEventListener('waiting',()=>peer.pause());
   for(const event of ['timeupdate','seeked'])v.addEventListener(event,()=>{if(active())align()});
   peer.addEventListener('loadedmetadata',align);
   peer.addEventListener('playing',()=>{peer.hidden=false;img.hidden=true});
   peer.addEventListener('error',fallback);
   document.addEventListener('visibilitychange',sync);
   smallStage.addEventListener('change',sync);
   pairs.set(v,sync);
 }
 function choosePoster(v){
   if(!v.dataset.cover)return;
   if(!v.dataset.wide)v.dataset.wide=v.getAttribute('poster');
   const narrow=useMobile(v);
   v.poster=narrow?v.dataset.cover:v.dataset.wide;
   v.parentElement.classList.toggle('portrait',narrow);
   if(isDemo(v)){
     const other=v.closest('.web-set').querySelector('.other-device');
     if(!pairs.has(v))companion(v,other);
     other.querySelector('img').src=narrow?v.dataset.wide:v.dataset.cover;
     other.setAttribute('aria-label',narrow?'切换至桌面版演示':'切换至手机版演示');
   }
   const src=narrow?v.dataset.phone:v.dataset.src;
   if(v.hasAttribute('src')&&v.getAttribute('src')!==src){
     const resume=!v.paused,time=isDemo(v)?0:v.currentTime;
     v.src=src;
     v.currentTime=time;
     if(resume)v.play().catch(()=>{});
   }
 }
 function start(v,manual=false){
   if(current&&current!==v)current.pause();
   current=v;
   chooseSource(v);
   if(manual)held.delete(v);
   if(v.paused&&(!v.ended||manual))v.play().catch(()=>{});
 }
 // Small silent scenes may be visible together. Only product films share a transport.
 const scenes=videos.filter(v=>!v.closest('.player')), films=videos.filter(v=>v.closest('.player'));
 const manualScenes=new Set();
 const study=document.getElementById('study-film');
 if(study){
   // Use one decoder for all three panels so a dropped frame cannot separate them.
   const tiles=[...study.parentElement.querySelectorAll('button')].map(button=>{
     const canvas=document.createElement('canvas');
     canvas.setAttribute('aria-hidden','true');
     return {button,canvas,ctx:canvas.getContext('2d',{alpha:false})};
   });
   function draw(){
     const w=study.videoWidth/3,h=study.videoHeight;
     if(study.readyState<2||!w||!h)return;
     tiles.forEach(({button,canvas,ctx},i)=>{
       const width=Math.min(w,Math.round(button.clientWidth*devicePixelRatio)),height=Math.round(width*h/w);
       if(!width)return;
       if(canvas.width!==width||canvas.height!==height){
         canvas.width=width;canvas.height=height;ctx.imageSmoothingQuality="high";
       }
       ctx.drawImage(study,i*w,0,w,h,0,0,width,height);
       if(!canvas.isConnected)button.append(canvas);
     });
   }
   if(study.requestVideoFrameCallback){
     const frame=()=>{draw();study.requestVideoFrameCallback(frame)};
     study.requestVideoFrameCallback(frame);
   }else{
     let id;
     const frame=()=>{draw();id=requestAnimationFrame(frame)};
     study.addEventListener('playing',()=>{cancelAnimationFrame(id);frame()});
     study.addEventListener('pause',()=>cancelAnimationFrame(id));
   }
 }
 const blocked=()=>document.hidden||document.body.classList.contains('locked')||!!document.querySelector('.art-view[open]');
 function startScene(v){
   chooseSource(v);
   if(v.paused)v.play().catch(()=>{});
 }
 function update(){
   const hidden=blocked();
   for(const v of scenes){
     const active=!hidden&&!expanded&&!held.has(v)&&(visible.get(v)||0)>.09;
     if(!active||(quiet.matches&&!manualScenes.has(v)))v.pause();
     else startScene(v);
   }
   if(hidden){current?.pause();return}
   const next=expanded?.querySelector('video')||films.filter(v=>!v.closest('[hidden]')&&(visible.get(v)||0)>=.25)
     .sort((a,b)=>visible.get(b)-visible.get(a))[0];
   if(current&&current!==next)current.pause();
   if(next&&!quiet.matches&&!held.has(next))start(next);
 }
 const observer=new IntersectionObserver(entries=>{
   entries.forEach(e=>visible.set(e.target,e.intersectionRatio));
   update();
 },{threshold:[0,.1,.25,.4,.55,.7,.85,1]});
 for(const v of videos){
   choosePoster(v);observer.observe(v);
   const panel=v.closest('.player');
   if(!panel){
     const button=v===study?document.querySelector('.study-toggle'):v;
     if(!button)continue;
     if(button===v){v.tabIndex=0;v.setAttribute('role','button')}
     const state=()=>{
       button.setAttribute('aria-pressed',String(!v.paused));
       if(v===study)button.textContent=v.paused?'播放':'暂停';
     };
     button.onclick=()=>{
       if(v.paused){held.delete(v);manualScenes.add(v);startScene(v)}
       else{held.add(v);v.pause()}
     };
     if(v===button)v.onkeydown=e=>{
       if(e.key==='Enter'||e.key===' '){e.preventDefault();v.click()}
     };
     v.addEventListener('play',state);v.addEventListener('pause',state);
     state();
     continue;
   }
   const ui=bindFilmControls(panel,{
     silent:panel.classList.contains('demo'),
     load:()=>chooseSource(v),
     play:()=>start(v,true),
     pause:()=>{held.add(v);v.pause()},
     expand(on){
       if(on){
         panel.parentElement.style.setProperty('--film-height',panel.offsetHeight+'px');
         panel.parentElement.classList.add('viewing');
       }
       panel.classList.toggle('full',on);
       expanded=on?panel:null;
       pairs.get(v)?.();
       ui.sizeState(on);
       if(on){
         v.focus({preventScroll:true});
       }else{
         panel.parentElement.classList.remove('viewing');
         panel.parentElement.style.removeProperty('--film-height');
         ui.fill.focus({preventScroll:true});
       }
       update();
     }
   });
 }
 if(demoStage){
   const switches=demoStage.querySelectorAll('[data-view]');
   function switchView(mobile,play=false){
     handset=mobile;
     demoStage.dataset.device=mobile?'mobile':'desktop';
     for(const button of switches)button.setAttribute('aria-pressed',String((button.dataset.view==='mobile')===mobile));
     demoStage.querySelectorAll('.player video').forEach(choosePoster);
     const active=demoStage.querySelector('.web-set:not([hidden]) video');
     if(play&&active&&!blocked())start(active,true);
   }
   for(const button of switches)button.onclick=()=>{
     const mobile=button.dataset.view==='mobile';
     if(mobile!==handset)switchView(mobile,!quiet.matches);
   };
   for(const button of demoStage.querySelectorAll('.other-device'))button.onclick=()=>{
     switchView(!handset,true);
     if(button.matches(':focus-visible'))demoStage.querySelector('.web-set:not([hidden]) video').focus({preventScroll:true});
   };
   switchView(handset);
   smallStage.addEventListener('change',()=>switchView(smallStage.matches));
 }
 for(const list of document.querySelectorAll('#ox [role=tablist]')){
   const tabs=[...list.querySelectorAll('[role=tab]')];
   function selectTab(button){
     if(button.getAttribute('aria-selected')==='true')return;
     for(const tab of tabs){
       const selected=tab===button;
       const box=document.getElementById(tab.getAttribute('aria-controls'));
       const v=box.querySelector('video');
       box.hidden=!selected;
       tab.tabIndex=selected?0:-1;
       tab.setAttribute('aria-selected',String(selected));
       if(!selected){v.pause();visible.set(v,0)}
       else{
         if(isDemo(v)&&v.readyState)v.currentTime=0;
         if(!quiet.matches&&!blocked()&&list.getBoundingClientRect().bottom>0&&list.getBoundingClientRect().top<innerHeight)start(v,true);
       }
     }
   }
   tabs.forEach((button,i)=>{
     button.onclick=()=>selectTab(button);
     button.onkeydown=e=>{
       const next={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:tabs.length-1}[e.key];
       if(next===undefined)return;
       e.preventDefault();
       const tab=tabs[(next+tabs.length)%tabs.length];
       tab.focus({preventScroll:true});
       selectTab(tab);
     };
   });
   // Old film URLs still select their original panel.
   const followHash=()=>{
     const tab=tabs.find(t=>t.getAttribute('aria-controls')===location.hash.slice(1));
     if(!tab)return;
     selectTab(tab);
     list.closest('section').scrollIntoView({behavior:'instant',block:'start'});
   };
   followHash();
   window.addEventListener('hashchange',followHash);
 }
 document.addEventListener('visibilitychange',update);
 document.addEventListener('folio:menu',update);
 document.querySelector('.art-view')?.addEventListener('toggle',update);
 window.addEventListener('pageshow',update);
 quiet.addEventListener('change',()=>{if(quiet.matches){current?.pause();manualScenes.clear()}update()});
 phone.addEventListener('change',()=>videos.forEach(choosePoster));
})();
