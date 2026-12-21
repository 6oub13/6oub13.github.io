(() => {
 const root=document.getElementById('sheets');
 const grid=root.querySelector('.sheet-grid');
 const works=Array.from(grid.querySelectorAll('figure'));
 const clear=root.querySelector('.sheet-clear'), total=root.querySelector('output');
 const toggle=root.querySelector('.sheet-toggle');
 const dialog=document.querySelector('dialog.art-view');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const tags=works.flatMap(work=>[...work.querySelectorAll('[data-tag]')]);
 const art=work=>work.querySelector('.sheet-art');
 const tagNames={merch:'品牌周边',commercial:'商业项目',2026:'2026',exhibition:'展览设计',2024:'2024',study:'习作',personal:'个人创作',divide:'DIVIDE','3d':'3D',poster:'海报',motion:'动态',film:'短片',scene:'场景'};
 let selected='';
 const pad=n=>String(n).padStart(2,'0');

 function layout(){
   grid.classList.toggle('filtered',!!selected);
 }
 function filter(tag){
   selected=tag?.dataset.tag||'';
   for(const button of tags)button.setAttribute('aria-pressed',String(button.dataset.tag===selected));
   const visible=works.filter(work=>{
     const match=!selected||work.querySelector('[data-tag="'+selected+'"]');
     work.hidden=!match;
     return !!match;
   });
   clear.hidden=!selected;
   // Keep a Chinese source for language.js, even when filtering in English.
   clear.querySelector('span').textContent=tagNames[selected]||'';
   total.textContent=visible.length===1?'01':'01 — '+pad(visible.length);
   toggle.hidden=!visible.some(work=>art(work).dataset.motion);
   layout();
   (selected?clear:art(works[0])).focus({preventScroll:true});
   root.scrollIntoView({block:'start',behavior:'instant'});
   sync();
 }
 clear.setAttribute('aria-label','清除筛选');
 clear.onclick=()=>filter(null);
 for(const tag of tags){
   tag.setAttribute('aria-pressed','false');
   tag.onclick=()=>filter(tag.dataset.tag===selected?null:tag);
 }
 // Keep the still underneath until the corresponding film has decoded.
 // The same video moves into the lightbox, preserving the current frame.
 let paused=reduced.matches, enlarged=null, viewingStill=false;
 const clips=new Map(), visible=new Set();
 // Grid previews and deep links stay quiet. A deliberate click opens the film with sound.
 let clicked=null;
 grid.addEventListener('click',event=>{
   if(!event.isTrusted)return;
   clicked=event.target.closest('.sheet-art')?.closest('figure');
   setTimeout(()=>{clicked=null});
 },true);
 const media=dialog.querySelector('.art-media');
 const largeToggle=toggle.cloneNode(true);
 largeToggle.classList.add('art-toggle');
 dialog.querySelector('.art-tools strong').after(largeToggle);
 dialog.setAttribute('aria-label','浏览作品');
 function sync(){
   for(const [work,video] of clips){
     const play=!document.hidden&&!paused&&(dialog.open?!viewingStill&&enlarged===work:!!art(work).dataset.motion&&visible.has(work)&&!work.hidden);
     if(!play){video.pause();continue}
     if(!video.hasAttribute('src')){
       const src=art(work).dataset.film||art(work).dataset.motion;
       if(window.attachSeriesFilm)window.attachSeriesFilm(video,src);
       else video.src=src;
     }
     if(video.paused||video===clips.get(enlarged))video.play().catch(error=>{
       if(error.name!=='NotAllowedError'||video.muted||!dialog.open||work!==enlarged||viewingStill||paused)return;
       video.muted=true;
       video.play().catch(()=>setPaused(true));
     });
   }
 }
 function setPaused(state){
   paused=state;
   for(const key of [toggle,largeToggle]){
     key.setAttribute('aria-pressed',String(paused));
     key.setAttribute('aria-label',paused?'播放画廊动画':'暂停画廊动画');
   }
   sync();
 }
 toggle.onclick=largeToggle.onclick=()=>setPaused(!paused);
 const viewport=new IntersectionObserver(entries=>{
   for(const e of entries){
     const work=e.target.closest('figure');
     if(e.isIntersecting)visible.add(work);else visible.delete(work);
   }
   sync();
 });
 for(const work of works){
   const button=art(work);
   if(!button.dataset.motion&&!button.dataset.film)continue;
   const v=document.createElement('video');
   v.muted=v.defaultMuted=v.loop=v.playsInline=true;
   if(button.hasAttribute('data-soundtrack'))v.setAttribute('data-soundtrack','');
   v.preload='none';
   v.setAttribute('aria-hidden','true');
   v.onplaying=()=>v.classList.add('ready');
   v.onerror=()=>v.classList.remove('ready');
   if(button.dataset.motion)button.append(v);
   clips.set(work,v);
   viewport.observe(button);
 }
 function enlarge(work){
   if(clips.has(enlarged)){
     const video=clips.get(enlarged),button=art(enlarged);
     video.muted=true;
     if(button.dataset.motion)button.append(video);
     else {video.pause();video.remove();}
   }
   enlarged=work;
   largeToggle.hidden=!clips.has(work);
   if(!largeToggle.hidden){
     const clip=clips.get(work);
     media.append(clip);
     clip.muted=!(clicked===work&&clip.hasAttribute('data-soundtrack')&&!paused);
   }
   sync();
 }
 dialog.addEventListener('artzoom',event=>{viewingStill=event.detail;sync()});
 dialog.addEventListener('artchange',e=>enlarge(e.detail));
 dialog.addEventListener('close',()=>enlarge(null));
 document.addEventListener('visibilitychange',sync);
 reduced.addEventListener('change',()=>{setPaused(reduced.matches)});
 total.textContent='01 — '+pad(works.length);
 layout();
 setPaused(paused);
})();
