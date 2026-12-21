(() => {
 const words={...window.caseEnglish,...window.siteEnglish};
 const choice='divide.language';
 const params=new URL(location.href).searchParams;
 let lang=params.get('lang');
 try{if(!['en','zh'].includes(lang))lang=localStorage.getItem(choice)}catch{}
 let en=lang==='en';
 const root=document.documentElement;
 const originals=new WeakMap();
 const fields=['title','aria-label','alt','aria-valuetext','placeholder','content'];
 function translated(value){
  if(!value)return value;
  const key=value.trim();
  if(!key)return value;
  if(words[key])return value.replace(key,words[key]);
  return value.replace(/^OpenX ONE (Horizontal|Stacked|Symbol)标志$/, 'OpenX ONE $1');
 }
 function paint(node,attr=''){
  const current=attr?node.getAttribute(attr):node.data;
  if(!current)return;
  const pairs=originals.get(node)||{};
  const previous=pairs[attr];
  const original=previous?.display===current?previous.original:current;
  if(!/[\u3400-\u9fff]/.test(original))return;
  const display=en?translated(original):original;
  pairs[attr]={display,original};originals.set(node,pairs);
  if(current===display)return;
  if(attr)node.setAttribute(attr,display);else node.data=display;
 }
 function localize(el){
  if(el.nodeType===3){paint(el);return}
  if(el.nodeType!==1||el.matches('script,style,link,.lang-switch,[translate=no],option[value=fixed]'))return;
  for(const key of fields)if(el.hasAttribute(key))paint(el,key);
  for(const child of el.childNodes)localize(child);
 }
 const waveSource=new Map([...document.querySelectorAll('[data-wave]')].map(el=>[el,el.innerHTML]));
 const switcher=document.createElement('div');
 switcher.className='lang-switch';
 switcher.setAttribute('translate','no');
 switcher.setAttribute('role','group');
 switcher.innerHTML='<button type="button" lang="zh-CN" aria-label="中文" data-language="zh"><span>中</span></button><button type="button" lang="en" aria-label="English" data-language="en"><span>EN</span></button>';
 function sync(){
  root.lang=en?'en':'zh-CN';
  switcher.setAttribute('aria-label',en?'Language':'语言');
  for(const button of switcher.children)button.setAttribute('aria-pressed',String(button.dataset.language===(en?'en':'zh')));
  localize(root);
 }
 function remember(){try{localStorage.setItem(choice,en?'en':'zh')}catch{}}
 function change(on){
  if(on===en)return;
  en=on;
  for(const [el,markup] of waveSource){
   el.innerHTML=markup;el.removeAttribute('aria-label');
  }
  sync();
  window.ScrollTrigger?.refresh();
 }
 switcher.onclick=event=>{
  const button=event.target.closest('button[data-language]');
  if(!button)return;
  change(button.dataset.language==='en');remember();
  const url=new URL(location.href);
  if(url.searchParams.has('lang')){
   url.searchParams.set('lang',en?'en':'zh');
   history.replaceState(history.state,'',url);
  }
 };
 if(params.has('lang'))remember();
 sync();
 function mount(){
  const settings=document.querySelector('#folio-nav .site-settings');
  if(settings)settings.append(switcher);
  sync();
 }
 document.addEventListener('DOMContentLoaded',mount);
 addEventListener('pageshow',e=>{if(e.persisted)try{change(localStorage.getItem(choice)==='en')}catch{}});
 addEventListener('storage',e=>{if(e.key===choice)change(e.newValue==='en')});
 new MutationObserver(changes=>{
  for(const m of changes){
   if(m.target.nodeType===1&&m.target.closest('.lang-switch,[translate=no],script,style'))continue;
   if(m.type==='attributes')paint(m.target,m.attributeName);
   else if(m.type==='characterData')paint(m.target);
   else for(const el of m.addedNodes)localize(el);
  }
 }).observe(root,{childList:true,characterData:true,attributes:true,attributeFilter:fields,subtree:true});
})();
