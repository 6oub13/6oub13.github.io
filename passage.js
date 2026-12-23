(() => {
 'use strict';
 const nav=document.getElementById('folio-nav');
 const start=document.getElementById('start');
 const portrait=document.querySelector('.profile-object');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=n=>Math.min(1,Math.max(0,n));
 if(portrait){
   const pan=()=>portrait.style.setProperty('--lift',reduce.matches?'0px':Math.min(65,scrollY*.12)+'px');
   addEventListener('scroll',pan,{passive:true});
   reduce.addEventListener('change',pan);
   pan();
 }
 if(!start||!document.querySelector('#work .screening'))return;
 const track=document.getElementById('work'), stage=track.querySelector('.screening');
 const cards=[...track.querySelectorAll('.feature')], films=cards.map(el=>el.querySelector('video'));
 const controls=track.querySelector('.screen-tools'), pause=controls.querySelector('button');
 const [featureLink,indexLink]=nav.querySelectorAll('.primary-links a');

 // Cut straight to the opening frame. Keep the normal transition on return.
 addEventListener('pageswap',event=>{
   const destination=event.activation?.entry?.url;
   if(event.viewTransition&&destination&&[...document.querySelectorAll('a.feature-link,a.sheet-art[data-motion]')].some(link=>link.href===destination)){
     event.viewTransition.skipTransition();
   }
 });
 const choices=Array.from(controls.querySelectorAll('.scene-picker button'));
 choices.forEach((choice,i)=>{
   choice.addEventListener('click',()=>{
     const top=scrollY+track.getBoundingClientRect().top;
     scrollTo({top:top+i*(track.offsetHeight-stage.offsetHeight),behavior:'smooth'});
   });
 });
 // Keep the accessible title intact and sequence the visible glyphs.
 for(const heading of track.querySelectorAll('h2')){
   const title=heading.textContent;
   heading.setAttribute('aria-label',title);
   heading.replaceChildren(...Array.from(title,(letter,i)=>{
     const glyph=document.createElement('span');
     glyph.textContent=letter===' '?'\u00a0':letter;
     glyph.style.setProperty('--step',i);
     glyph.setAttribute('aria-hidden','true');
     return glyph;
   }));
 }
 const introPause=pause.cloneNode(true);
 introPause.className='field-pause';
 introPause.setAttribute('aria-label','切换首屏动画');
 start.append(introPause);
 let stopped=reduce.matches, active=-1;
 function sync(){
   const r=stage.getBoundingClientRect();
   const suspended=document.hidden||!!document.querySelector('dialog[open]');
   films.forEach((video,i)=>{
     const box=reduce.matches?cards[i].getBoundingClientRect():r;
     const onScreen=box.top<innerHeight&&box.bottom>0;
     const play=onScreen&&!suspended&&!stopped&&(reduce.matches||i===active||cards[1].classList.contains('wiping'));
     if(play){if(video.paused)video.play().catch(()=>{})}
     else if(!video.paused)video.pause();
   });
   pause.setAttribute('aria-pressed',String(stopped));

 }
 // Native history and focus are retained when navigating between sections.
 for(const a of [featureLink,indexLink,start.querySelector('.explore'),controls.querySelector('a')]){
   a.addEventListener('click',event=>{
     if(event.defaultPrevented||event.button||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
     const section=document.querySelector(a.hash);
     event.preventDefault();
     if(location.hash!==a.hash)history.pushState(null,'',a.hash);
     section.setAttribute('tabindex','-1');
     section.focus({preventScroll:true});
     section.scrollIntoView({behavior:reduce.matches?'instant':'smooth'});
   });
 }
 let state='';
 function update(){
   const r=track.getBoundingClientRect(), h=stage.offsetHeight;
   const archive=r.bottom<=nav.offsetHeight;
   const onFilm=r.top<=nav.offsetHeight*.8&&!archive;
   const hidden=r.top<=0;
   controls.style.opacity=clamp((r.bottom-85)/150);
   if(start.inert!==hidden)start.inert=hidden;

   const pct=reduce.matches?1:clamp((-r.top-.2*h)/(r.height-1.4*h));
   const next=reduce.matches?Number(cards[1].getBoundingClientRect().top<=innerHeight/2):Number(pct>=.5);
   if(!reduce.matches&&r.top<innerHeight&&r.bottom>0)controls.style.setProperty('--position',pct);
   const wipe=!reduce.matches&&pct>0&&pct<1;
   const key=[reduce.matches,archive,onFilm,next,wipe,r.top<innerHeight,r.bottom>0].join();
   if(wipe||state!==key){
     cards[1].style.setProperty('--mask',((1-pct)*100).toFixed(3)+'%');
     films[0].style.transform=reduce.matches?'':'scale('+(1+pct*.03)+')';
   }
   if(state===key)return;
   state=key;
   nav.dataset.surface=archive?'index':onFilm?'film':'paper';
   if(onFilm)featureLink.setAttribute("aria-current","location");else featureLink.removeAttribute("aria-current");
   if(archive)indexLink.setAttribute("aria-current","location");else indexLink.removeAttribute("aria-current");
   cards[1].classList.toggle('wiping',wipe);
   active=next;
   choices.forEach((choice,i)=>choice.setAttribute("aria-pressed",String(i===next)));
   for(const [i,card] of cards.entries()){
     const current=reduce.matches||i===next;
     card.toggleAttribute('inert',!current);
     card.classList.toggle('current',current);
   }
   sync();
 }
 pause.onclick=()=>{stopped=!stopped;sync()};
 addEventListener('resize',()=>{update()});
 addEventListener('scroll',update,{passive:true});
 addEventListener('pageshow',()=>{update();sync()});
 document.addEventListener('visibilitychange',sync);
 const filmObserver=new IntersectionObserver(sync);
 cards.forEach(card=>filmObserver.observe(card));
 new MutationObserver(sync).observe(document.body,{attributes:true,subtree:true,attributeFilter:['open']});
 reduce.addEventListener('change',()=>{stopped=reduce.matches;update();sync()});
 update();
})();

// Blend just the arrow with the pixels beneath it. Keep the DIVIDE pixel red.
(() => {
 if(!CSS.supports('mix-blend-mode','difference'))return;
 const fine=matchMedia('(hover:hover) and (pointer:fine) and (forced-colors:none)');
 const root=document.documentElement;
 const nativeZones='#start,.sheet-art,input,textarea,select,[contenteditable],dialog,[popover],iframe,[draggable=true],.dragging,video[controls]';
 const parts=['contrast-tip','tip-pixel'].map(name=>{
   const el=document.createElement('span');
   el.className=name;el.hidden=true;el.setAttribute('aria-hidden','true');
   document.body.append(el);return el;
 });
 let active=false,x,y;
 function toggle(on){
   if(active===on)return;
   active=on;
   root.classList.toggle('adaptive-tip',on);
   for(const el of parts)el.hidden=!on;
 }
 function reset(){x=y=undefined;toggle(false)}
 function check(target){
   toggle(!!target && fine.matches && !document.fullscreenElement && !target.closest(nativeZones));
 }
 function move(e){
   if(e.pointerType!=='mouse'||!fine.matches)return reset();
   x=e.clientX;y=e.clientY;
   check(e.target);
   const pos='translate3d('+x+'px,'+y+'px,0)';
   for(const el of parts)el.style.transform=pos;
 }
 document.addEventListener('pointermove',move,{passive:true,capture:true});
 document.addEventListener('pointerover',move,true);
 document.addEventListener('pointerout',e=>{if(!e.relatedTarget)reset()},true);
 document.addEventListener('scroll',()=>{if(x!=null)check(document.elementFromPoint(x,y))},{capture:true,passive:true});
 for(const name of ['pointercancel','visibilitychange','fullscreenchange','dragstart'])document.addEventListener(name,reset);
 window.addEventListener('blur',reset);
 fine.addEventListener('change',reset);
})();

// Anchor the red arrow on the pointer. The label never intercepts a click.
(() => {
 const grid=document.querySelector('#sheets .sheet-grid');
 if(!grid)return;
 const fine=matchMedia('(hover:hover) and (pointer:fine) and (forced-colors:none)');
 const cue=document.createElement('div');
 cue.className='index-cursor';cue.setAttribute('aria-hidden','true');
 document.body.append(cue);
 let active;
 function clear(){
   if(!active)return;
   active.classList.remove('tracking');active=null;
   cue.classList.remove('active');
 }
 function point(e){
   const art=e.target.closest('.sheet-art');
   if(!fine.matches||!art||art.matches('[data-motion],[data-film],[data-preview]')||e.pointerType!=='mouse')return clear();
   if(art!==active){
     clear();active=art;art.classList.add('tracking');cue.classList.add('active');
   }
   const x=Math.max(0,Math.min(innerWidth-cue.offsetWidth,e.clientX-18));
   const y=Math.max(0,Math.min(innerHeight-36,e.clientY-18));
   cue.style.transform='translate3d('+x+'px,'+y+'px,0)';
 }
 grid.addEventListener('pointerover',point);
 grid.addEventListener('pointermove',point,{passive:true});
 for(const event of ['click','pointerleave','pointercancel'])grid.addEventListener(event,clear);
 addEventListener('blur',clear);
 fine.addEventListener('change',clear);
 document.querySelector('.art-view')?.addEventListener('artchange',clear);
})();

// The cover offers a film. The player offers the next playback action.
(() => {
 const fine=matchMedia('(hover:hover) and (pointer:fine) and (forced-colors:none)');
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const entries='.sheet-art:is([data-motion],[data-film],[data-preview]),.watch,.project-play,.revisit,.gold-detail,.feature.current';
 const films='#top #film,#ox .player>video,#ox video[role=button],.project-film';
 const toggles='.opening-toggle,.series-cover .series-image:has(video),.series-full:has(video),.study-toggle,.art-toggle,.sheet-toggle,.screen-tools>button,.film-controls .play';
 const selector=[entries,films,toggles].join(',');
 const coverButtons='.opening-toggle,.project-play,.poster .watch';
 let serial=0;
 function makeRing(kind){
  const el=document.createElement('span'),id='film-orbit-'+(++serial);
  el.className='film-ring '+kind;
  el.setAttribute('aria-hidden','true');
  el.setAttribute('translate','no');
  el.lang='en';
  el.innerHTML='<svg class="film-orbit" viewBox="0 0 100 100">'+
   '<defs><path id="'+id+'" d="M50 50m-40 0a40 40 0 1 1 80 0a40 40 0 1 1 -80 0"/></defs>'+
   '<text><textPath href="#'+id+'" textLength="248" lengthAdjust="spacing"></textPath></text></svg>'+
   '<span class="film-glyph"><i></i><i></i></span>';
  return el;
 }
 function mediaFor(el){
  if(el.matches(entries))return null;
  if(el.matches('video'))return el;
  if(el.matches('.study-toggle'))return document.getElementById('study-film');
  if(el.matches('.screen-tools>button')){
   const choices=[...el.parentElement.querySelectorAll('.scene-picker button')];
   const index=choices.findIndex(button=>button.getAttribute('aria-pressed')==='true');
   return el.closest('.screening').querySelectorAll('.feature video')[index];
  }
  if(el.matches('.art-toggle'))return el.closest('dialog').querySelector('.series-cover video,.series-full video');
  return el.querySelector('video')||el.closest('.project-opening,.cinema,.player,.project-player')?.querySelector('video:not(.preview)');
 }
 function filmName(el,clip){
  const title=el.closest('[data-film-title]')?.dataset.filmTitle||clip?.dataset.filmTitle;
  if(title)return title;
  if(el.matches('.sheet-art')){
   const image=el.querySelector('img');
   return el.dataset.key==='please-nod'?image.alt:image.dataset.work||image.alt;
  }
  if(el.matches('.sheet-toggle:not(.art-toggle)'))return 'Gallery';
  const owner=clip||el;
  const feature=owner.closest('.feature');
  if(feature)return feature.dataset.project==='divide'?'In Transit':feature.querySelector('h2').getAttribute('aria-label');
  if(owner.closest('#top')||el.matches('.revisit')){
   if(document.querySelector('#folio-nav[data-current=divide]'))return 'In Transit';
   return document.querySelector('#top')?.getAttribute('aria-label')||'';
  }
  return owner.closest('.project-opening')?.getAttribute('aria-label')||
   owner.closest('.film-panel')?.querySelector('h3')?.textContent||'';
 }
 function label(ring,title,playing){
  const action=playing?'PAUSE':'PLAY';
  const name=title.trim().toUpperCase();
  const verb=name==='GALLERY'?action+' ALL':playing?action:'PLAY FILM';
  const text=verb+'　•　'+(name||'DIVIDE')+'　•　';
  const path=ring.querySelector('textPath');
  if(path.textContent!==text)path.textContent=text;
  ring.classList.toggle('pause',playing);
 }
 // Keep a non-tracking version on the existing touch and keyboard controls.
 function covers(){
  for(const button of document.querySelectorAll(coverButtons)){
   let ring=button.querySelector('.film-badge');
   if(!ring){ring=makeRing('film-badge');button.append(ring)}
   const clip=mediaFor(button);
   label(ring,filmName(button,clip),!!clip&&!clip.paused&&!clip.ended);
  }
 }
 covers();
 document.addEventListener('artchange',()=>queueMicrotask(covers),true);
 const cue=makeRing('play-cursor'),orbit=cue.querySelector('.film-orbit');
 let target,video,x,y,timer,frame,angle=0,title='';
 function clear(){
  if(!target)return;
  clearTimeout(timer);
  cue.classList.remove('active','pressed');
  document.documentElement.classList.remove('film-point');
  target=video=null;
 }
 function reset(){x=y=undefined;clear()}
 function rotate(degrees){
  angle=(angle+degrees)%360;
  orbit.style.transform='rotate('+angle+'deg)';
 }
 function turn(from,scale,duration){
  if(reduced.matches)return;
  orbit.getAnimations().forEach(animation=>animation.cancel());
  orbit.animate([{rotate:from+'deg',scale},{rotate:'0deg',scale:1}],{
   duration,easing:'cubic-bezier(.18,.76,.2,1)'
  });
 }
 function paint(entering=false,update=false){
  const playing=video?!video.paused&&!video.ended:
   !target.matches(entries)&&target.getAttribute('aria-pressed')==='false';
  const switched=playing!==cue.classList.contains('pause');
  if(entering||switched||update)label(cue,title,playing);
  if(entering){rotate(-angle);turn(-48,.8,380)}
  else if(switched&&!reduced.matches){rotate(-38);turn(38,1,320)}
  cue.classList.add('active');
  clearTimeout(timer);
  if(playing)timer=setTimeout(()=>cue.classList.remove('active'),1650);
 }
 function check(element,refresh=false){
  const next=element?.closest(selector);
  if(!next||!fine.matches||element.closest('.feature-cta'))return clear();
  const entering=next!==target;
  if(entering||refresh){
   if(entering)clear();
   target=next;
   video=mediaFor(next);
   title=filmName(next,video);
   const layer=document.fullscreenElement||target.closest('dialog[open]')||document.body;
   if(cue.parentNode!==layer)layer.append(cue);
   document.documentElement.classList.add('film-point');
  }
  // Resolve translation before the press scale so its origin stays under the pointer.
  cue.style.translate='calc('+x+'px - 50%) calc('+y+'px - 50%)';
  paint(entering,refresh);
 }
 function move(e){
  if(e.pointerType!=='mouse'||!fine.matches)return reset();
  if(target&&x!=null&&!reduced.matches){
   const distance=Math.hypot(e.clientX-x,e.clientY-y);
   if(distance)rotate(Math.min(15,distance*.22));
  }
  x=e.clientX;y=e.clientY;
  check(e.target);
 }
 function refresh(){
  if(x==null||frame)return;
  frame=requestAnimationFrame(()=>{frame=0;if(x!=null)check(document.elementFromPoint(x,y),true)});
 }
 document.addEventListener('pointerover',move,true);
 document.addEventListener('pointermove',move,{capture:true,passive:true});
 document.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')reset();else if(target)cue.classList.add('pressed')},true);
 document.addEventListener('pointerup',()=>cue.classList.remove('pressed'),true);
 document.addEventListener('keydown',e=>{if(e.key==='Tab')reset()},true);
 document.addEventListener('pointerout',e=>{if(!e.relatedTarget)reset()},true);
 for(const evt of ['pointercancel','visibilitychange','dragstart','pagehide'])document.addEventListener(evt,reset,true);
 for(const evt of ['scroll','click','close','fullscreenchange','artchange','artzoom'])document.addEventListener(evt,refresh,{capture:true,passive:true});
 for(const evt of ['play','pause','ended'])document.addEventListener(evt,e=>{
  if(e.target.matches?.('.project-opening video'))covers();
  if(video===e.target)paint();
 },true);
 window.addEventListener('blur',reset);
 fine.addEventListener('change',reset);
 reduced.addEventListener('change',()=>{orbit.getAnimations().forEach(animation=>animation.cancel());rotate(-angle)});
})();
