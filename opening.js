(() => {
 const cover=document.querySelector('.project-opening,#top .cinema');
 if(!cover)return;
 const video=cover.querySelector('video'),toggle=cover.querySelector('.opening-toggle');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let manual=null;
 function refresh(){
   const top=cover.getBoundingClientRect().bottom;
   const showing=top>(document.getElementById('folio-nav')?.offsetHeight||80)+24;
   document.body.classList.toggle('at-opening',showing);
   if(!toggle)return;
   if(!showing||document.hidden||!(manual??!reduced.matches))video.pause();
   else if(video.paused)video.play().catch(paint);
 }
 function paint(){
   toggle.setAttribute('aria-label',document.documentElement.lang==='en'?(video.paused?'Play':'Pause'):(video.paused?'播放':'暂停'));
   toggle.querySelector('path').setAttribute('d',video.paused?'M5 3L19 11L5 19Z':'M5 4H9V18H5ZM13 4H17V18H13Z');
 }
 if(toggle){
   toggle.onclick=()=>{manual=video.paused;refresh()};
   video.onpause=video.onplay=paint;
   paint();
 }
 addEventListener('scroll',refresh,{passive:true});
 addEventListener('resize',refresh);
 addEventListener('pageshow',refresh);
 document.addEventListener('visibilitychange',refresh);
 reduced.addEventListener('change',refresh);
 refresh();
})();
