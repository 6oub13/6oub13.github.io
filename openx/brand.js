(() => {
 const root=document.querySelector('.ox-sign');
 const picture=root.querySelector('.ox-art');
 const files={
  horizontal:{light:'ONE-Horizontal-OnLight',dark:'ONE-Horizontal-OnDark',orange:'ONE-Horizontal-White-OnOrange'},
  vertical:{light:'ONE-Vertical-Black',dark:'ONE-Vertical-OnDark',orange:'ONE-Vertical-White-OnOrange'},
  symbol:{light:'Mark-Orange-OnLight',dark:'Mark-Orange',orange:'Mark-White'}
 };
 const quiet=matchMedia('(prefers-reduced-motion: reduce)');
 function group(parent,key,choose){
   const buttons=parent.querySelectorAll('button[data-'+key+']');
   for(const button of buttons)button.onclick=()=>{
     for(const el of buttons)el.setAttribute('aria-pressed',String(button===el));
     choose(button.dataset[key]);
   };
 }
 function display(){
   const {layout,surface}=root.dataset;
   picture.src='brand/'+files[layout][surface]+'.svg';
   picture.alt='OpenX ONE '+root.querySelector('.ox-picks [aria-pressed=true]').textContent+'标志';
   if(!quiet.matches)picture.animate([{opacity:.18,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:380,easing:'cubic-bezier(.22,.8,.24,1)'});
 }
 group(root,'layout',choice=>{root.dataset.layout=choice;display()});
 group(root,'surface',choice=>{root.dataset.surface=choice;display()});
})();

(() => {
  const diagram = document.querySelector('.draft');
  const views = diagram.querySelectorAll('[data-view]');
  for(const button of views) button.onclick = () => {
    diagram.dataset.drawing = button.dataset.view;
    for(const view of views) view.setAttribute('aria-pressed', String(view === button));
  };
})();
