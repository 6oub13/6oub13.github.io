/* Preserve language-managed Text nodes, including translation keys. */
(()=>{
 const pairs=new WeakMap();
 function render(source,view){const text=source.textContent.replace(/↗/g,'').trim();if(view.textContent!==text)view.textContent=text;}
 function link(link){
  const walker=document.createTreeWalker(link,NodeFilter.SHOW_TEXT),nodes=[];let node;
  while(node=walker.nextNode())if(node.data.includes('↗')&&!node.parentElement.closest('.link-copy-source,[translate=no],svg'))nodes.push(node);
  for(const text of nodes){
   const source=document.createElement('span');source.className='link-copy-source';
   const view=document.createElement('span');view.className='link-copy-view';view.setAttribute('aria-hidden','true');view.setAttribute('translate','no');
   const arrow=document.createElement('i');arrow.className='link-direction';arrow.setAttribute('aria-hidden','true');
   text.before(source,view,arrow);source.append(text);pairs.set(source,view);render(source,view);
  }
 }
 function scan(root){
  if(root.nodeType!==1||root.closest('.link-copy-source,[translate=no],script,style'))return;
  if(root.matches('a'))link(root);else if(root.closest('a'))link(root.closest('a'));
  root.querySelectorAll('a').forEach(link);
 }
 scan(document.body);
 new MutationObserver(changes=>{
  for(const change of changes){
   const el=change.target.nodeType===3?change.target.parentElement:change.target;
   const source=el?.closest('.link-copy-source');
   if(source){const view=pairs.get(source);if(view)render(source,view);continue}
   if(el?.closest('[translate=no],script,style,svg'))continue;
   if(change.type==='characterData'){const a=el?.closest('a');if(a&&change.target.data.includes('↗'))link(a)}
   else for(const node of change.addedNodes)scan(node);
  }
 }).observe(document.body,{childList:true,characterData:true,subtree:true});
})();
