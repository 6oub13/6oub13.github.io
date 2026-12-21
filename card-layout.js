// Use the actual columns: filters, text inserts and full-width plates break odd/even ordering.
(() => {
 const columns = matchMedia('(min-width:761px)');
 function place(grid){
   const frame=grid.getBoundingClientRect();
   if(!frame.width)return;
   const cards=Array.from(grid.querySelectorAll(':scope > figure > :is(.sheet-art,.series-image)'));
   const corners=cards.map(card=>{
     const rect=card.getBoundingClientRect();
     if(!rect.width||rect.width>frame.width*.96||!columns.matches)return '';
     const figure=card.parentElement;
     // Preserve printed pages and edge-to-edge typography.
     if(figure.matches('.print-cover,.panorama,.plate-poster,.plate-streets,.plate-archive,.plate-map,.plate-map-print,.renew-0')
        ||card.querySelector('img[src*="/renew/spread-"]'))return '';
     const left=rect.left-frame.left<3,right=frame.right-rect.right<3;
     if(!left&&!right)return 'both';
     return (card.querySelector('.film-print')?'top-':'')+(left?'right':'left');
   });
   // A pair shares the same baseline even if just one artwork carries a title.
   for(let i=1;i<cards.length;i++){
     if(corners[i]==='top-left'&&corners[i-1]==='right')corners[i-1]='top-right';
     if(corners[i]==='left'&&corners[i-1]==='top-right')corners[i]='top-left';
   }
   cards.forEach((card,i)=>{
     if(corners[i])card.dataset.cut=corners[i];
     else delete card.dataset.cut;
   });
 }
 function watch(grid){
   const refresh=()=>place(grid);
   new ResizeObserver(refresh).observe(grid);
   new MutationObserver(refresh).observe(grid,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
   columns.addEventListener('change',refresh);
 }
 document.querySelectorAll('.sheet-grid,.series-plates').forEach(watch);
})();

