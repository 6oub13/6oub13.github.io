// One fixed header and contact dock, shared by every portfolio route.
(() => {
 const nav=document.getElementById('folio-nav'),dock=document.getElementById('folio-foot');
 if(!nav||!dock)return;
 const root='../'.repeat(Number(nav.dataset.depth)||0),current=nav.dataset.current;
 nav.innerHTML=`<a href="${root||'./'}" class="brand" aria-label="DIVIDE 首页"><img src="${root}divide/assets/sign.svg" width="34" height="34" alt=""><span lang="en">DIVIDE</span></a><nav class="primary-links" aria-label="站点导航"><a href="${root}#work"${current==='home'?' aria-current="page"':''}>作品</a><a href="${root}#sheets">选集</a><a href="${root}about/"${current==='about'?' aria-current="page"':''}>关于</a></nav><div class="site-settings"></div>`;
 dock.innerHTML=`<span class="site-credit" lang="en">© 2026 99</span><div class="dock-actions"><a class="site-up" href="#" aria-label="回到顶部"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M12 21V3M4 11l8-8 8 8"/></svg></a></div>`;
 document.querySelectorAll('#menu,.veil,.theme-toggle,.theme-auto').forEach(el=>el.remove());
 document.body.classList.remove('locked','revealing');document.documentElement.classList.remove('menu-gutter');
 dock.querySelector('.site-up').addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  nav.querySelector('.brand').focus({preventScroll:true});
 });
 mountMark(dock,root);

 // A single end mark for the portfolio. Keep the case links and fixed dock independent.
 function mountMark(dock,root){
  const existing=document.querySelector('.case-signoff');
  const strip=existing||document.createElement('div');
  strip.classList.add('folio-signature');
  const art=document.createElement('div');
  art.className='folio-lockup';
  art.setAttribute('role','img');
  art.setAttribute('aria-label','DIVIDE');
  art.setAttribute('translate','no');
  // Original paths from divide/assets/sign.svg and print-wordmark.svg.
  // Inline geometry also works offline. Only the compound paths are split at M.
  const sign=[
   'M0 0C0 0 200 0 200 0C200 0 200 200 200 200C200 200 0 200 0 200Z',
   'M0 400C0 400 200 400 200 400C200 400 200 600 200 600C200 600 0 600 0 600Z',
   'M0 800C0 800 200 800 200 800C200 800 200 1000 200 1000C200 1000 0 1000 0 1000Z',
   'M510.102051 0C625.349807 0 737.05929 39.812585 826.329817 112.701665C915.600345 185.590746 976.950449 287.080722 1000 400C1000 400 1000 0 1000 0Z',
   'M510.102051 1000C625.349807 1000 737.05929 960.187415 826.329817 887.298335C915.600345 814.409254 976.950449 712.919278 1000 600C1000 600 1000 1000 1000 1000Z',
   'M200 200C200 200 517.157288 200 517.157288 200C579.195639 200 639.708267 219.233167 690.362368 255.051026C741.01647 290.868884 779.32055 341.509682 800 400C800 400 200 400 200 400Z',
   'M200 800C200 800 517.157288 800 517.157288 800C579.195639 800 639.708267 780.766833 690.362368 744.948974C741.01647 709.131116 779.32055 658.490318 800 600C800 600 200 600 200 600Z',
   'M800 400C822.876383 464.704183 822.876383 535.295817 800 600C800 600 1000 600 1000 600C1000 600 1000 400 1000 400Z'
  ];
  const bowl=[
   'M0 0H510.102051C786.244426 0 1010.102051 223.857625 1010.102051 500C1010.102051 776.142375 786.244426 1000 510.102051 1000H0V800H510.102051C675.787476 800 810.102051 665.685425 810.102051 500C810.102051 334.314575 675.787476 200 510.102051 200H0Z',
   'M0 400h200v200h-200Z'
  ];
  const stem=[
   'M0 0h200v200h-200Z',
   'M0 400h200v200h-200Z',
   'M0 800h200v200h-200Z'
  ];
  const vee=[
   'M0 0h200v200h-200Z',
   'M800 0h200v200h-200Z',
   'M25 290 250 290 500 773 750 290 975 290 594 1000 406 1000Z'
  ];
  const end=[
   'M200 0h600v200h-600Z',
   'M0 200h200v200h-200Z',
   'M200 400h504v200h-504Z',
   'M0 600h200v200h-200Z',
   'M200 800h600v200h-600Z'
  ];
  // The D extends 10.102051 units beyond the five-square construction grid.
  // Each tuple holds the original origin, cell count, contours and illumination order.
  const glyphs=[
   [0,5,sign,[0,1,2,5,6,3,4,4]],
   [1900,5,bowl,[1,0]],
   [3016.102051,1,stem,[0,1,2]],
   [3297.102051,5,vee,[0,1,2]],
   [4378.102051,1,stem,[0,1,2]],
   [4682.102051,5,bowl,[1,0]],
   [5777.204102,4,end,[0,1,2,3,4]]
  ];
  function svg(tag,props,parent){
   const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
   for(const [key,value] of Object.entries(props))el.setAttribute(key,value);
   parent.append(el);return el;
  }
  const canvas=svg('svg',{viewBox:'0 0 6577.204102 1400','aria-hidden':'true'},art);
  const slots=glyphs.map(([x,cols,parts,steps],index)=>{
   const transform=index?'translate('+x+' 200)':'scale(1.4)';
   const group=svg('g',{transform,'data-glyph':index},canvas);
   const width=cols*200;
   parts.forEach((d,k)=>{
    const path=svg('path',{class:'glyph-ink',d,'fill-rule':'evenodd'},group);
    path.style.setProperty('--step',steps[k]);
   });
   let grid='';
   for(let y=0;y<=1000;y+=200)grid+='M0 '+y+'H'+width;
   for(let x=0;x<=width;x+=200)grid+='M'+x+' 0V1000';
   svg('path',{class:'glyph-guide',d:grid,'vector-effect':'non-scaling-stroke'},group);
   svg('rect',{width:parts===bowl?1010.102051:width,height:1000,fill:'transparent','pointer-events':'all'},group);
   return group;
  });
  if(existing)existing.querySelector('.edition').replaceWith(art);
  else{strip.append(art);dock.before(strip)}

  let active=null,release=0;
  function select(group){
   clearTimeout(release);
   if(group===active)return;
   active?.classList.remove('is-over');
   active=group;
   active?.classList.add('is-over');
  }
  const clear=()=>select(null);
  for(const group of slots){
   group.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')select(group)});
   group.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch'&&active===group)clear()});
   group.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&e.isPrimary)select(group)});
   group.addEventListener('pointerup',e=>{
    if(e.pointerType==='touch'&&e.isPrimary&&active===group)release=setTimeout(clear,420);
   });
   group.addEventListener('pointercancel',()=>{if(active===group)clear()});
  }
  window.addEventListener('blur',clear);
  window.addEventListener('pagehide',clear);
  document.addEventListener('visibilitychange',clear);
 }
})();

// Scroll the document itself: selection, anchors and sticky layouts keep native geometry.
(() => {
 if (window.__folioWheelInertia) return;
 window.__folioWheelInertia = true;
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const mouse = matchMedia('(hover: hover) and (pointer: fine)');
 let frame = 0, target = scrollY, position = scrollY, written = scrollY, previousTime = 0;
 const decay = 1000 / 6;
 let direction = 0;
 const limit = () => Math.max(0, document.documentElement.scrollHeight - innerHeight);
 const clamp = y => Math.max(0, Math.min(limit(), y));
 function stop() {
  cancelAnimationFrame(frame); frame = 0; direction = 0;
  target = position = written = scrollY; previousTime = 0;
 }
 function locked() {
  if (document.fullscreenElement || document.querySelector('dialog[open],:popover-open,.theater,.player.full')) return true;
  const html = getComputedStyle(document.documentElement), body = getComputedStyle(document.body);
  return /hidden|clip/.test(html.overflowY) || /hidden|clip/.test(body.overflowY) || body.position === 'fixed';
 }
 function nativeTarget(event) {
  for (const el of event.composedPath()) {
   if (!(el instanceof Element) || el === document.body || el === document.documentElement) continue;
   if (el.matches('form,input,textarea,select,option,[contenteditable]:not([contenteditable="false"]),video[controls],audio,iframe,dialog,[role="dialog"],[aria-modal="true"]')) return true;
   const css = getComputedStyle(el);
   if (/(auto|scroll|overlay)/.test(css.overflowY) && el.scrollHeight > el.clientHeight + 1 ||
       /(auto|scroll|overlay)/.test(css.overflowX) && el.scrollWidth > el.clientWidth + 1) return true;
  }
  return false;
 }
 function tick(time) {
  frame = 0;
  // A different scroll owner (anchor, history, browser find, scrollbar) always wins.
  if (Math.abs(scrollY - written) > 2 || reduced.matches || locked()) { stop(); return; }
  target = clamp(target);
  const delta = target - position;
  const dt = previousTime ? Math.min(40, time - previousTime) : 1000 / 144;
  previousTime = time;
  const next = Math.abs(delta) < .6 ? target : position + delta * (1 - Math.exp(-dt / decay));
  scrollTo({top: next, left: scrollX, behavior: 'instant'});
  position = next; written = scrollY;
  if (Math.abs(target - written) > .6) frame = requestAnimationFrame(tick);
  else stop();
 }
 addEventListener('wheel', event => {
  if (event.defaultPrevented || !event.cancelable || reduced.matches || !mouse.matches ||
      event.ctrlKey || event.metaKey || event.altKey || event.shiftKey ||
      !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY) || locked() || nativeTarget(event)) { stop(); return; }
  // Smooth vertical wheel streams of any resolution, including precision rollers.
  const sign = Math.sign(event.deltaY), y = scrollY, max = limit();
  if (sign < 0 && y <= 0 || sign > 0 && y >= max - 1) { stop(); return; }
  if (!frame || sign !== direction || Math.abs(y - written) > 2) {
   target = position = written = y; previousTime = 0;
  }
  direction = sign;
  const line = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
  target = clamp(target + event.deltaY * line);
  event.preventDefault();
  if (!frame) frame = requestAnimationFrame(tick);
 }, {passive: false});
 for (const type of ['pointerdown', 'touchstart', 'keydown'])
  addEventListener(type, stop, {passive: true, capture: true});
 for (const type of ['resize', 'pagehide', 'blur']) addEventListener(type, stop, {passive: true});
 reduced.addEventListener('change', stop);
})();
