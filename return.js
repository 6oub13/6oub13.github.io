// The history entry owns the point of return, even when several cases are open.
(() => {
 const cards='.feature-link[data-key],.piece[data-key],.wall .tile,.reel a.film-frame,a.sheet-art[data-key]';
 const state=()=>history.state?.guan;
 const save=guan=>history.replaceState({...history.state,guan},'');
 const plain=e=>!e.defaultPrevented&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&e.button===0;
 document.addEventListener('click',e=>{
  const a=e.target.closest(cards);
  if(!a||!plain(e)||a.target||a.origin!==location.origin)return;
  const source=a.dataset.key;
  const entry={at:Math.round(scrollY),width:innerWidth,height:innerHeight,link:a.href,source};
  if(a.matches('.sheet-art'))entry.tag=document.querySelector('#sheets [data-tag][aria-pressed=true]')?.dataset.tag;
  save(entry);

 });
 function restore(e){
  if(!e.persisted&&performance.getEntriesByType('navigation')[0]?.type!=='back_forward')return;
  const here=state();
  if(!here?.link)return;
  const card=[...document.querySelectorAll(cards)].find(a=>a.href===here.link && a.dataset.key===here.source);
  if(!card)return;
  if(here.tag&&!e.persisted){
   const tag=[...card.closest('figure').querySelectorAll('[data-tag]')].find(b=>b.dataset.tag===here.tag);
   if(tag?.getAttribute('aria-pressed')==='false')tag.click();
  }
  requestAnimationFrame(()=>{
   if(here.width===innerWidth&&here.height===innerHeight)scrollTo({top:here.at,behavior:'instant'});
   else card.scrollIntoView({block:'center',behavior:'instant'});
   card.focus({preventScroll:true});
  });
 }
 addEventListener('pageshow',restore);
 const header=document.getElementById('folio-nav');
 const root='../'.repeat(Number(header?.dataset.depth)||0);
 // Close a film back to the same card, even if the homepage URL has no section hash.
 const nav=window.navigation;
 const previous=nav?.entries()[nav.currentEntry.index-1];
 const from=previous?.url&&new URL(previous.url);
 const home=new URL(root,location.href);
 if(from&&from.origin===home.origin&&(from.pathname===home.pathname||from.pathname===home.pathname+'index.html')&&!from.hash.startsWith('#series/')){
  const links=header?.dataset.current==='please-nod'?'a[data-index],#folio-nav a[href$="#sheets"]':'.opening-tools a[href$="#work"]';
  for(const link of document.querySelectorAll(links)){
   link.addEventListener('click',e=>{
    if(!plain(e))return;
    e.preventDefault();
    nav.traverseTo(previous.key);
   });
  }
 }
 // Old work-gallery links resolve to the single homepage index, including nested routes.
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
