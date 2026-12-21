// All six poses use the same 144-frame time base. Every effect is a function
// of frame number so a reverse seek and a replay land on the same paths.
const renderLockup=(()=>{
 const target=document.querySelector('#decode');
 const original=target.getAttribute('viewBox');
 const art={};
 for(const id of [1,4,7,3,6,9]){
   const svg=document.querySelector('#v'+id);
   art[id]={view:svg.getAttribute('viewBox'),label:svg.getAttribute('aria-label'),
     full:svg.querySelector('g').outerHTML, layers:[...svg.querySelector('g').children]};
 }
 const ink=html=>'<g fill="var(--type)">'+html+'</g>';
 const red=html=>'<g fill="var(--spot)">'+html+'</g>';
 const group=(t,body)=>'<g transform="'+t+'">'+body+'</g>';
 const move=(x,y,body)=>group('translate('+x+' '+y+')',body);
 const at=(x,y,t,body)=>move(x,y,group(t,move(-x,-y,body)));
 const scale=(x,y,s,body)=>at(x,y,'scale('+s+')',body);
 const rotate=(x,y,r,body)=>at(x,y,'rotate('+r+')',body);
 const paths=[...art[1].layers[0].querySelectorAll('path')].map(e=>e.outerHTML);
 const curve=(f,a,b)=>{
   const t=Math.min(1,Math.max(0,(f-a)/(b-a)));
   return t*t*t*(10+t*(-15+6*t));
 };
 function symbol(f){
   const open=curve(f,0,16);
   let code=scale(100,500,.54+.46*open,paths[1]);
   for(const i of [0,2]){
     const t=curve(f,3,24);
     code+=move(0,(i===0?1:-1)*400*(1-t),scale(100,i*400+100,t,paths[i]));
   }
   for(const [j,anchor,start] of [[5,200,13],[6,200,17],[7,1000,24],[3,1000,26],[4,1000,29]]){
     const t=curve(f,start,start+27);
     code+=at(anchor,500,'scale('+t+' 1)',paths[j]);
   }
   return code;
 }
 const placed=(layer,html)=>group(layer.getAttribute('transform'),html);
 const decode=(layer,f,fn,delay)=>placed(layer,[...layer.children].map((ch,i)=>{
   const step=f-delay(i);
   return step<0?'':placed(ch,fn.letter(i,step));
 }).join(''));
 let current;
 return (v,f,fn)=>{
   const id=Number(v),a=art[id],L=a.layers;
   if(current!==id){
     current=id;
     target.setAttribute('viewBox',id===1?original:a.view);
     target.setAttribute('aria-label',a.label);
   }
   if(id===1){target.innerHTML=fn(f);return}
   if(f>=116){target.innerHTML=a.full;return}
   let code=placed(L[0],red(symbol(f)));
   if(id===4){
     // The two centre characters unfold first, followed by their neighbours.
     code+=decode(L[1],f,fn,i=>24+Math.floor(Math.abs(i-2.5))*8);
   }
   if(id===7){
     const h=curve(f,12,46);
     code+=at(1546,560,'scale(1 '+h+')',L[1].outerHTML);
     code+=decode(L[2],f,fn,i=>22+i*6);
   }
   if(id===3){
     // Reveal both punched plates from the shared seam. The opening is
     // punched from the same eight paths as the other five lockups.
     const box=L[0].querySelector('path').getAttribute('d').split('Z')[0]+'Z';
     const stub=red('<path d="'+box+'"/>')+'<g fill="var(--cut)">'+move(264,300,symbol(f-9))+'</g>';
     const s=.14+.86*curve(f,0,30);
     code=at(1600,800,'scale('+s+' 1)',stub);
     const width=5280*curve(f,19,94);
     code+='<clipPath id="ticket-edge"><rect x="1660" width="'+width+'" height="1600"/></clipPath>'+
       '<g clip-path="url(#ticket-edge)">'+L[1].outerHTML+'</g>';
   }
   if(id===6){
     // Opposing pairs orbit together. The central sign always stays upright.
     for(let i=1;i<13;i++){
       const t=curve(f,13+Math.floor((i-1)/2)*8,63+Math.floor((i-1)/2)*8);
       if(t>0)code+=rotate(3000,3000,-38*(1-t),scale(3000,3000,.58+.42*t,
         '<g opacity="'+t+'">'+L[i].outerHTML+'</g>'));
     }
     for(const i of [13,14])code+=scale(i===13?630:5370,3000,curve(f,71,107),L[i].outerHTML);
   }
   if(id===9){
     // Each edge reads clockwise, from its own local origin.
     for(let i=1;i<=4;i++){
       const word=L[i].firstElementChild;
       const strip=[...word.children].map((letter,j)=>{
         const start=12+(i-1)*17+j*5;
         const t=curve(f,start,start+26);
         return t?move(0,185*(1-t),'<g opacity="'+t+'">'+letter.outerHTML+'</g>'):'';
       }).join('');
       code+=placed(L[i],placed(word,strip));
     }
   }
   target.innerHTML=ink(code);
 };
})();
