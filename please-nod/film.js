(() => {
 const panel=document.querySelector('.cinema');
 const film=panel.querySelector('video');
 const poster=panel.querySelector('.poster');
 const screen=panel.querySelector('.screen');
 const watch=panel.querySelector('.watch');
 const status=panel.querySelector('.film-status');
 const preview=document.createElement('video');
 preview.className='preview';
 preview.muted=preview.defaultMuted=preview.playsInline=true;
 preview.setAttribute('aria-hidden','true');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let visible=false;
 function updatePreview(){
  if(!visible||poster.hidden||document.hidden||reduced.matches||navigator.connection?.saveData||preview.ended){
   preview.pause();
   preview.classList.remove('running');
   return;
  }
  if(!preview.src)preview.src='intro.mp4';
  preview.play().catch(()=>preview.classList.remove('running'));
 }
 preview.onplaying=()=>preview.classList.add('running');
 preview.onended=()=>preview.classList.remove('running');
 reduced.addEventListener('change',updatePreview);
 let timer;
 function load(){
  if(!film.hasAttribute('src')||film.error){
   film.src=matchMedia('(max-width: 900px)').matches?'film-mobile.mp4':'film-hd.mp4';
  }
 }
 function clearStatus(){
  clearTimeout(timer);
  status.textContent='';
 }
 function waiting(){
  clearTimeout(timer);
  timer=setTimeout(()=>{if(!film.paused)status.textContent='影片加载中…'},500);
 }
 function failed(){
  clearTimeout(timer);
  if(document.fullscreenElement===panel||panel.classList.contains('theater'))expand(false);
  screen.hidden=true;
  poster.hidden=false;
  status.textContent='影片未能播放，请重试。';
  watch.setAttribute('aria-label','重新加载');
  watch.focus({preventScroll:true});
 }
 async function play(fromCover=false){
  clearStatus();
  load();
  poster.hidden=true;
  updatePreview();
  screen.hidden=false;
  waiting();
  try{
   await film.play();
  }catch(error){
   if(error.name==='AbortError')return;
   // Some browsers do not carry permission for sound across a page navigation.
   if(fromCover&&error.name==='NotAllowedError'&&!film.muted){
    film.muted=true;
    try{await film.play();return}
    catch(retry){if(retry.name==='AbortError')return}
   }
   failed();
  }
 }
 const pause=()=>film.pause();
 function theater(on){
  panel.classList.toggle('theater',on);
  controls.sizeState(on);
 }
 async function expand(on){
  if(!on){
   if(document.fullscreenElement===panel)await document.exitFullscreen();
   else theater(false);
   return;
  }
  try{
   if(panel.requestFullscreen&&document.fullscreenEnabled)await panel.requestFullscreen();
   else if(film.webkitEnterFullscreen)film.webkitEnterFullscreen();
   else theater(true);
  }catch{theater(true)}
 }
 const controls=window.bindFilmControls(panel,{play,pause,expand,load});
 panel.addEventListener('keydown',event=>{
  // The shared controls handle Escape first. Don't also close the project.
  if(event.key==='Escape'&&controls.fill.getAttribute('aria-expanded')==='true')event.preventDefault();
 },true);
 poster.querySelector('picture').after(preview);
 watch.onclick=()=>{
  play();
  film.focus({preventScroll:true});
 };
 document.addEventListener('fullscreenchange',()=>{
  controls.sizeState(document.fullscreenElement===panel);
 });
 film.addEventListener('webkitendfullscreen',()=>controls.sizeState(false));
 film.addEventListener('waiting',waiting);
 for(const event of ['playing','pause','ended'])film.addEventListener(event,()=>{
  if(!screen.hidden)clearStatus();
 });
 film.addEventListener('error',failed);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();updatePreview()});
 window.addEventListener('pagehide',pause);
 new IntersectionObserver(([entry])=>{
  visible=entry.intersectionRatio>=.25;
  updatePreview();
  if(!visible&&!document.fullscreenElement&&!film.webkitDisplayingFullscreen)pause();
 },{threshold:.25}).observe(panel);

 // Consume the gallery's play request once. A direct page visit keeps the title preview.
 if(location.hash==='#play'){
  history.replaceState(history.state,'',location.pathname+location.search);
  play(true);
 }

 const index=document.querySelector('[data-index]');
 document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&!event.defaultPrevented&&!event.repeat&&!document.fullscreenElement&&
     !panel.classList.contains('theater')&&!document.querySelector('dialog[open]'))index.click();
 });
})();
