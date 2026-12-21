// The history entry owns the point of return, even when several cases are open.
(() => {
 const cards='.feature-link[data-key],.piece[data-key],.wall .tile,.reel a.film-frame';
 const state=()=>history.state?.guan;
 const save=guan=>history.replaceState({...history.state,guan},'');
 const plain=e=>!e.defaultPrevented&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&e.button===0;
 document.addEventListener('click',e=>{
  const a=e.target.closest(cards);
  if(!a||!plain(e)||a.target||a.origin!==location.origin)return;
  const source=a.dataset.key;
  const entry={at:Math.round(scrollY),width:innerWidth,height:innerHeight,link:a.href,source};
  save(entry);

 });
 function restore(e){
  if(!e.persisted&&performance.getEntriesByType('navigation')[0]?.type!=='back_forward')return;
  const here=state();
  if(!here?.link)return;
  const card=[...document.querySelectorAll(cards)].find(a=>a.href===here.link && a.dataset.key===here.source);
  if(!card)return;
  requestAnimationFrame(()=>{
   if(here.width===innerWidth&&here.height===innerHeight)scrollTo({top:here.at,behavior:'instant'});
   else card.scrollIntoView({block:'center',behavior:'instant'});
   card.focus({preventScroll:true});
  });
 }
 addEventListener('pageshow',restore);
 // Old work-gallery links resolve to the single homepage index, including nested routes.
 const header=document.getElementById('folio-nav');
 const root='../'.repeat(Number(header?.dataset.depth)||0);
 function normalize(a){
  if(!a?.getAttribute('href')||a.hasAttribute('download'))return;
  const u=new URL(a.href,location.href);
  if(u.origin===location.origin&&/\/work(?:\/(?:index\.html)?)?$/.test(u.pathname)){
   const target=new URL(root+'#work',location.href);target.search=u.search;a.href=target.href;
  }
 }
 document.querySelectorAll('a[href]').forEach(normalize);
 document.addEventListener('click',e=>normalize(e.target.closest('a[href]')),true);
})();
