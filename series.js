// The grid owns selection, playback and filtering. A series adds the related plates.
(() => {
 const box=document.querySelector('.art-view');
 if(!box||!document.querySelector('#sheets'))return;
 const group=(base,...files)=>files.map(file=>base+file+(file.includes('.')?'':'.webp'));
 const study=(...items)=>group('assets/series/',...items);
 const projects={
 "CHAINISLE": {
  "title": "CHAINISLE",
  "folder": "chainisle",
  "film": "festival-2026.mp4",
  "poster": "film-poster",
  "label": "香港 Web3 嘉年华现场短片",
  "chapters": [
   ["指针离开了屏幕","2026 年 4 月，香港会议展览中心","在屏幕上，指针往往比我们先到一步。它在一个名字上停一停，我们才决定要不要点进去。我负责 CHAINISLE 在香港 Web3 嘉年华的参展设计，想把点击前的这一刻搬进展馆。隔着人群，先看见高处的橙色标志。再走近几步，就能看见一枚银色的指针。",[["g16-2760",2760,1842,"G16 展位全景"]]],
   ["它从哪里来？","","我在指针后面留了一段白色虚线，从接待台后面绕上来，拐了两个弯。顺着它往上看，箭头正对着背板上的标题。标题下方，四项服务沿着另一条曲线依次排开。",[["backdrop",2560,2164,"背板平面稿"],["counter",2160,1442,"背板与接待台"]]],
   ["轮到谁说话","","采访时，指针的角色交给了话筒。话筒递向谁，镜头里的注意力就落在谁身上。我把白色标志放在橙色麦牌的侧面，拍到近景时，它刚好留在说话的人身旁。",[["mic-proof.png",584,630,"麦牌设计效果图"],["microphones",2160,1442,"麦牌实物 · 左侧为 CHAINISLE"]]],
   ["把展位折进口袋","","折页合起来，封面只露出那段虚线的末尾。手指压住折痕，把纸摊开，展位上隔着几步才能看完的内容，现在一只手就能拿走。翻到背面，还可以换一种语言读。",[["zh",2560,1888,"中文折页"],["en",2560,1886,"英文折页"]],"fold"],
   ["走进人群","","离开展位，指路的是穿着黑色 T 恤的工作人员。我把白色标志和品牌名并排放在胸前。人一转身，衣服有了褶皱，几个字母会暂时藏起来，走动时又露出来。",[["jersey194",2100,2800,"活动 T 恤 · 三维渲染"]]],
   ["下一次，指向哪里？","","我把那枚银色指针也做成了贴纸。展位拆掉以后，它或许还贴在某台电脑上，指着一道划痕，或是另一个人留下的贴纸。这一次，往哪里指，由揭下它的人决定。",[["decals",1380,1872,"整版贴纸"]]]
  ]
 },
 "OpenX Goods": {
  "title": "OpenX 品牌周边",
  "folder": "openx-goods",
  "film": "collection.mp4",
  "poster": "collection",
  "label": "OpenX 品牌周边宣传片",
  "chapters": [
   [
    "从胸前到背后",
    "OpenX ONE，2026 年",
    "我把橙色留在胸口，只有一枚小小的标志。转到背面，标志里的圆点和斜线被拉长，沿着肩背排成三行。卫衣和短袖用了同一组图形。",
    [
     ['hood',1920,1358,'卫衣正反面'],
     ['fit',1536,1024,'卫衣与卫裤搭配'],
     ['shirt',1920,1278,'短袖正反面'],
     ['wear',1536,1024,'短袖上身效果']
    ]
   ],
   [
    "帽檐与袜口",
    "",
    "帽子正面保留橙色，袜口只用黑白两色。两件东西并排放，能看出同一枚标志在不同大小下的样子。",
    [
     ['cap',1920,1920,'棒球帽正面'],
     ['socks',1920,1440,'黑白袜款']
    ]
   ],
   [
    "方巾的四个角",
    "",
    "方巾对折以后，正中的图案就藏了起来。我沿四边排了一圈小标志，系好以后，露出来的三角上还看得到它们。",
    [
     ['silk',1920,1920,'黑金方巾图案'],
     ['knot',1920,1080,'方巾系法']
    ]
   ],
   [
    "盒盖上的银线",
    "",
    "盒盖上压着两道细线，在标志两边停住。光线斜着扫过来，烫银的字才从黑色纸面上亮起来。掀开盒盖，信封就放在最上面。",
    [
     ['box',1920,1080,'礼盒外观'],
     ['foil',1920,1080,'盒盖烫银细节'],
     ['opening',1920,1080,'开盒效果'],
     ['inside',1920,1080,'礼盒内衬与信封'],
     ['envelope',1920,1894,'信封展开稿'],
     ['card',1920,1296,'信卡背面']
    ]
   ]
  ]
 }
};
 const collections={
  Medusa:study('medusa-socket-chalk','medusa-ivory-13','medusa-ivory-105'),
  'Gold Teeth':study('gold-front','gold-side'),
  RENEW:group('assets/series/renew/','map.jpg','49.jpg','55.jpg','56.jpg','57.jpg','spread-0.jpg','spread-1.jpg','spread-2.jpg','spread-3.jpg','spread-4.jpg'),
  Interwoven:group('assets/series/interwoven/','still','spines','underside','rind','night','print.jpg','billboard','lightboxes'),
  Museum:study('museum-187','museum-410','museum-lids','museum-final'),
  'Red Horse':study('horse','horse-lit','horse-print.jpg','horse-edition'),
  'Double Nine':study('nine-lit','nine-print.jpg','nine-edition'),
  Macao:group('assets/series/macao/','poster','gateway','assembly','frame','history','archive','gallery','model','streets','bamboo','interviews','voices','map','map-print','outdoor'),

  'A Waltz with Jellyfish':study('etoile-dancer','etoile-bell','etoile-pointes'),
  Plankton:['assets/plankton-portrait.webp',...study('plankton-2','plankton-1','plankton-3'),'assets/plankton-mesh.webp'],
 };
 const notes={

  "Medusa": "我把镜头停在石像前。底鼓一响，整排顶灯穿过雾，照亮蛇鳞。字隐进雾里，一圈红光从蛇群背后升起来。鼓声停了一瞬，只剩一道窄光从蛇眼前扫过。",
  "Red Horse": "我把镜头停在马迈步之前。它轻轻抬头，红光越过鬃毛，沿着马鞍滑下去。做成纸上海报时，我把这一瞬间的红铺到了画框外。",
  "A Waltz with Jellyfish": "她死在最后一支舞里。海水带走了剧院的屋顶、座椅和地板，却让她的身体完好如初。许多年后，一只水母碰到了她的指尖，沿着手臂游了一圈。第二只、第三只也跟了上来。每逢潮起，它们就替她跳完那支舞。",
  "Museum": "我把同一张脸放在一排展台上。镜头推近时，眼睛、嘴唇和整张脸交替闪回。黑白画面里的眼睑刚一张开，颜色就回来了。",
  "Gold Teeth": "舌头往外顶，铁丝顺着舌面滑向一侧，停了一下，又慢慢转回来。F、X、X、U 在齿间错开，红胶囊翻了个身，蓝色那颗只挪了一小段。",
  "Double Nine": "我把两个 9 分开，给中间的手势留出位置。背景只留一层群青色的细纹。唱片抽出一半，黑胶的圆弧接上了封套右边的 9。",
  "Tunnel Chase": "车身的转折很难在暗处看清。一条反光沿着钣金表面移动，把轮拱、肩线和尾灯依次带出来。",
  "Plankton": "两张脸一正一倒。细线在眉骨和颧骨处织得很密，到了额头就松开，顺着水流漂向另一侧的肩颈。把画面倒过来看，刚才还在散开的那张脸，像是又被一针一针织了回来。",
};
 const chapters=[
  [
    "澳门国庆牌楼回顾展",
    "2024 年 9 月，澳门市政署画廊",
    "我负责这次展览的整体设计。展出的老照片和设计图记录了上世纪四十年代末至七十年代初，澳门各区为庆祝国庆而搭建的临时牌楼。我把展览的入口也设计成一座牌楼，让观众从它下面走过，再到展厅里看它在街道上的样子。"
  ],
  [
    "从海报到入口",
    "入口立面与现场搭建",
    "海报把不同时期的牌楼放在同一条街景里。到了画廊入口，我把展名放在门楣正中，保留两侧的对称立柱和顶部的旗饰。观众从走廊转过来，隔着一段距离就能读到展名。"
  ],
  [
    "同一条街，不同年份",
    "街景对照与牌楼模型",
    "我把同一地点的照片排在一起，方便观众比较牌楼的轮廓、题字和装饰。展墙前的模型补上了黑白照片里很难看清的色彩和结构，观众走到侧面，还能看到正面照片里藏起来的厚度。"
  ],
  [
    "搭牌楼的人",
    "竹架展陈与口述访谈",
    "在工匠访谈这一段，我把照片和文字装在竹架上，刻意露出绑扎的节点。影像区留出一面墙播放口述访谈，观众可以一边听匠人讲搭建的过程，一边对照身旁的牌楼模型。"
  ],
  [
    "城市寻楼",
    "互动地图与户外展板",
    "最后一个展区以澳门地图收尾。观众可以从熟悉的街名出发，在图上找到旧牌楼的位置。走到户外，街区展板用同样的图文编排，把历史照片带回今天的城市。"
  ]
];
 const toolbar=box.querySelector('.art-tools'),media=box.querySelector('.art-media');
 const [previous,next,close]=toolbar.querySelectorAll('button:not(.art-toggle)');
 const title=toolbar.querySelector('strong');
 const no=n=>('0'+n).slice(-2);
 const canonical=s=>s.toLowerCase().replaceAll(' ','-');
 const icons=[
  '<path d="M20 12H4m7-7-7 7 7 7"/>',
  '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  '<path d="M5 5l14 14M5 19 19 5"/>'
 ];
 function controls(buttons,labels){
  buttons.forEach((button,i)=>{
   button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[i]+'</svg>';
   button.setAttribute('aria-label',labels[i]);
  });
 }
 controls([previous,next,close],['上一件作品','下一件作品','关闭系列']);
 const section=document.createElement('div');
 section.className='series-scroll';
 section.innerHTML='<div class="series-layout"><figure class="series-cover"></figure><div class="series-plates"></div></div>';
 const cover=section.querySelector('.series-cover'),plates=section.querySelector('.series-plates');
 const groupName=document.createElement('span');
 groupName.className='series-name';title.after(groupName);
 const lead=document.createElement('button');
 lead.className='series-image';
 lead.type='button';
 lead.setAttribute('aria-haspopup','dialog');
 lead.setAttribute('aria-label','查看大图');
 lead.append(media);cover.append(lead,document.createElement('figcaption'));
 box.classList.add('series-view');
 box.append(section);
 box.setAttribute('aria-label','浏览系列');
 const zoom=document.createElement('dialog');
 zoom.className='series-zoom';
 zoom.setAttribute('aria-label','查看大图');
 zoom.innerHTML='<div class="art-tools"><strong aria-live="polite"></strong><button></button><button></button><button autofocus></button></div><button type="button" aria-label="返回系列" class="series-full"><img alt=""></button>';
 document.body.append(zoom);
 const [back,forward,dismiss]=zoom.querySelectorAll('.art-tools button');
 controls([back,forward,dismiss],['上一幅图','下一幅图','返回系列']);
 let opener=null,art=[],index=0,origin='',work='',gesture=null;
 const full=zoom.querySelector('.series-full');
 const mirror=box.querySelector('.art-toggle').cloneNode(true);
 const motion=box.querySelector('.art-toggle');
 mirror.hidden=true;
 back.before(mirror);
 // Move one sound control with the film. Only a user gesture enables the soundtrack.
 const sound=document.createElement('button');
 sound.type='button';
 sound.className='series-sound';
 const speaker='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/>';
 function paintSound(video){
  const off=video.muted;
  const label=off?'开启声音':'关闭声音';
  sound.innerHTML=speaker+(off?'<path d="m16 9 6 6m0-6-6 6"/>':'<path d="M15.5 8a5.5 5.5 0 0 1 0 8m3-11a9.5 9.5 0 0 1 0 14"/>')+'</svg><span>'+label+'</span>';
  sound.setAttribute('aria-label',label);
 }
 document.addEventListener('volumechange',event=>{
  const clip=event.target;
  if(clip.matches?.('video[data-soundtrack]')&&(media.contains(clip)||full.contains(clip)))paintSound(clip);
 },true);
 function placeSound(){
  const video=full.querySelector('video')||media.querySelector('video');
  if(!video||!video.hasAttribute('data-soundtrack')){sound.remove();return}
  if(zoom.open&&index===0)mirror.before(sound);
  else motion.before(sound);
  paintSound(video);
  sound.onclick=()=>{
   video.muted=!video.muted;
   if(!video.muted&&motion.getAttribute('aria-pressed')==='true')motion.click();
   if(!video.muted&&video.paused)video.play().catch(()=>{video.muted=true;paintSound(video)});
   paintSound(video);
  };
 }
 function mirrorState(){
  mirror.setAttribute('aria-label',motion.getAttribute('aria-label'));
  mirror.setAttribute('aria-pressed',motion.getAttribute('aria-pressed'));
 }
 new MutationObserver(mirrorState).observe(motion,{attributes:true,attributeFilter:['aria-label','aria-pressed']});
 mirror.onclick=()=>motion.click();
 function zoomMedia(){
   const clip=full.querySelector('video')||media.querySelector('video');
   const plays=zoom.open&&index===0&&clip;
   if(clip)(plays?full:media).append(clip);
   const print=full.querySelector('.film-print')||media.querySelector('.film-print');
   if(print)(zoom.open&&index===0?full:media).append(print);
   mirror.hidden=!plays;
   placeSound();
   mirrorState();
   box.dispatchEvent(new CustomEvent('artzoom',{detail:zoom.open&&index!==0}));
 }
 zoom.addEventListener('close',zoomMedia);
 const caption=(i)=>no(i+1)+'  /  '+no(art.length);
 // Keep the source photographs untouched and apply the same display setting in the viewer.
 const filter=document.createElementNS('http://www.w3.org/2000/svg','svg');
 filter.setAttribute('width','0');
 filter.setAttribute('height','0');
 filter.style.position='absolute';
 filter.setAttribute('aria-hidden','true');
 filter.innerHTML='<defs><filter id="renew-detail" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="1.05" result="soft"/><feComposite in="SourceGraphic" in2="soft" operator="arithmetic" k2="1.66" k3="-.66"/></filter></defs>';
 document.body.append(filter);
 const originalPhotos=new Set();
 function focusImage(n){
  plates.querySelector('.project-film')?.pause();
  index=(n+art.length)%art.length;
  const image=zoom.querySelector('img');
  full.classList.toggle('mic-detail',art[index].endsWith('/mic-proof.png'));
  image.src=art[index];
  image.classList.toggle('renew-detail',work==='RENEW'&&index>=2&&index<=5&&!originalPhotos.has(art[index]));
  image.alt=work+' '+no(index+1);
  zoom.querySelector('strong').textContent=art.length===1?work:work+'  ·  '+caption(index);
  if(!zoom.open)zoom.showModal();
  zoomMedia();
 }
 lead.onclick=event=>{event.stopPropagation();focusImage(0)};
 back.onclick=()=>focusImage(index-1);
 forward.onclick=()=>focusImage(index+1);
 dismiss.onclick=zoom.querySelector('.series-full').onclick=()=>zoom.close();
 zoom.onkeydown=e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();focusImage(index+(e.key==='ArrowRight'?1:-1));
  }
 };
 zoom.addEventListener('touchstart',e=>{gesture=e.touches.length===1?e.touches[0]:null},{passive:true});
 zoom.addEventListener('touchend',e=>{
  if(!gesture||e.touches.length||window.visualViewport?.scale>1)return;
  const dx=e.changedTouches[0].clientX-gesture.clientX,dy=e.changedTouches[0].clientY-gesture.clientY;
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)focusImage(index+Math.sign(-dx));
  gesture=null;
 },{passive:true});
 let disposeFold,festival;
 function clearProject(){
  plates.querySelector('.project-film')?.pause();
  disposeFold?.();
  disposeFold=null;
  festival?.destroy();festival=null;
 }
 function displayProject(project,textBlock){
  title.textContent=project.title;
  const dir='assets/series/'+project.folder+'/';
  art=project.chapters.flatMap(row=>row[3].map(([key])=>dir+key+(key.includes('.')?'':'.webp')));
  const video=document.createElement('video');
  video.className='project-film';
  video.playsInline=true;
  video.preload='none';
  video.poster=dir+project.poster+'.webp';
  video.src=dir+project.film;
  video.setAttribute('aria-label',project.label);
  for(const type of ['touchstart','touchend','keydown'])video.addEventListener(type,e=>e.stopPropagation());
  const player=document.createElement('div');
  player.className='project-player';
  const start=document.createElement('button');
  start.type='button';start.className='project-play';
  start.setAttribute('aria-label',project.label);
  start.innerHTML='<span><svg viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M5 2l13 8-13 8z"/></svg>'+(project.folder==='chainisle'?'01:03':'00:23')+'</span>';
  start.onclick=()=>{
   start.hidden=true;video.controls=true;
   video.focus({preventScroll:true});
   video.play().catch(()=>{
    if(!video.isConnected)return;
    video.controls=false;start.hidden=false;start.focus({preventScroll:true});
   });
  };
  player.append(video,start);plates.append(player);
  if(project.folder==="chainisle")festival=window.festivalInteractions(section,dir);
  let n=0;
  for(const [heading,kicker,copy,photos,interaction] of project.chapters){
   const note=textBlock(heading,copy,kicker);
   if(photos.length===1)note.classList.add('exhibition-intro');
   if(photos[0][0]==='decals'){const tip=document.createElement('p');tip.className='peel-help';tip.textContent='拖出贴纸，松手贴上。拖到页边滚动，轻点放回。';note.append(tip)}
   if(interaction==='fold'){
    disposeFold=mountFolds(n);
    n+=photos.length;
    continue;
   }
   for(const [key,w,h,label] of photos){
    const i=n++;
    const figure=document.createElement('figure');
    if(key==='jersey194')figure.classList.add('plate-tee');
    if(key==='mic-proof.png')figure.classList.add('mic-proof');
    if(key==='microphones')figure.classList.add('mic-photo');
    const btn=lead.cloneNode(false);
    btn.setAttribute('aria-label','查看大图');
    const img=new Image(w,h);
    if(i>0)img.loading='lazy';
    img.decoding='async';
    img.src=art[i];img.alt=label;
    btn.onclick=()=>focusImage(i);
    const text=document.createElement('figcaption');
    text.textContent=caption(i);
    const desc=document.createElement('span');desc.textContent=label;text.append(desc);
    btn.append(img);figure.append(btn,text);plates.append(figure);
    if(key==='jersey194')festival.cloth(figure,btn,img,text);
    if(key==='decals')festival.sheet(figure,btn,img,text);
   }
  }
 }
 // A duplex sheet. The cover is the right third of the outside face.
 // Each leaf rotates about its own crease, with the tucked leaf opening last.
 function mountFolds(start){
  const track=document.createElement('div');
  track.className='fold-track';
  track.innerHTML='<div class="fold-stage">'+
   '<div class="fold-desk"><div class="fold-paper" aria-hidden="true"></div></div>'+
   '<div class="fold-tools"><button type="button" class="fold-open"></button>'+
   '<button type="button" class="fold-turn">翻面</button>'+
   '<button type="button" class="fold-art" aria-haspopup="dialog">查看平面稿</button></div></div>';
  const paper=track.querySelector('.fold-paper'),stage=track.firstElementChild;
  const [open,turn,view]=track.querySelectorAll('button');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const outer=document.documentElement.lang==='en'?1:0;
  const leaves=['left','centre','right'].map((position,i)=>{
   const leaf=document.createElement('div');leaf.className='leaf '+position;
   for(const back of [false,true]){
    const face=document.createElement('i');
    face.className=back?'verso':'recto';
    face.style.backgroundImage='url("'+art[start+(back?outer:1-outer)]+'")';
    face.style.backgroundPosition=(back?2-i:i)*50+'% center';
    leaf.append(face);
   }
   paper.append(leaf);return leaf;
  });
  plates.append(track);
  let reversed=false,expanded=false,last=-1,raf=0,instant=1;
  const clamp=x=>Math.min(1,Math.max(0,x));
  const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
  function draw(){
   raf=0;
   const a=track.getBoundingClientRect(),b=section.getBoundingClientRect();
   const travel=a.height-stage.offsetHeight;
   const p=reduce.matches?instant:clamp((b.top+8-a.top)/Math.max(1,travel));
   if(p===last)return;
   last=p;
   const settle=smooth(p/.27);
   const left=smooth((p-.17)/.435),right=smooth((p-.515)/.45);
   const l=(1-left)*180,r=(1-right)*180;
   // The outer paper rides above the tucked flap until it clears the fold.
   leaves[0].style.transform='translateZ('+((1-left)*1.15)+'px) rotateY('+l+'deg)';
   leaves[2].style.transform='translateZ('+((1-right)*.45)+'px) rotateY('+-r+'deg)';
   for(const [i,angle] of [[0,l],[2,r]]){
    const wave=Math.sin(angle*Math.PI/180);
    leaves[i].style.setProperty('--shade',(.34*wave).toFixed(3));
   }
   leaves[1].style.setProperty('--shade',(.19*(1-right)).toFixed(3));
   paper.classList.toggle('closed',left===0&&!reversed);
   const pan=(left-right)*9*(reversed?-1:1);
   const angle=reversed?0:-90*(1-settle);
   const scale=1+.12*(1-settle);
   paper.style.transform='translateX('+pan+'%) rotateX('+((1-p)*9)+'deg) rotateY('+(-(1-p)*8)+'deg) rotateZ('+angle+'deg) rotateY('+(reversed?180:0)+'deg) scale('+scale+')';
   paper.style.setProperty('--left',Math.max(0,Math.cos(l*Math.PI/180)));
   paper.style.setProperty('--right',Math.max(0,Math.cos(r*Math.PI/180)));
   const done=p>.94;
   if(done!==expanded||!open.textContent){
    expanded=done;
    open.textContent=done?'收起折页':reduce.matches?'展开折页':'滚动展开';
    open.setAttribute('aria-expanded',String(done));
   }
  }
  function schedule(){if(!raf)raf=requestAnimationFrame(draw)}
  open.onclick=()=>{
   if(reduce.matches){instant=expanded?0:1;draw();return}
   const offset=track.getBoundingClientRect().top-section.getBoundingClientRect().top-8;
   section.scrollBy({top:offset+(expanded?0:track.offsetHeight-stage.offsetHeight),behavior:'smooth'});
  };
  turn.onclick=()=>{
   const from=paper.style.transform;
   reversed=!reversed;last=-1;draw();
   if(!reduce.matches)paper.animate([{transform:from},{transform:paper.style.transform}],{duration:560,easing:'cubic-bezier(.22,.62,.25,1)'});
  };
  view.onclick=()=>focusImage(start+((last>.4&&!reversed)?1-outer:outer));
  const observer=new ResizeObserver(schedule);
  observer.observe(track);observer.observe(stage);
  section.addEventListener('scroll',schedule,{passive:true});
  reduce.addEventListener('change',schedule);
  schedule();
  return ()=>{
   observer.disconnect();cancelAnimationFrame(raf);
   section.removeEventListener('scroll',schedule);
   reduce.removeEventListener('change',schedule);
  };
 }

 function display(shot){
  clearStudy?.();clearStudy=null;
  clearProject();
  const image=shot.querySelector('img'),name=image.dataset.work||image.alt;
  const first=image.dataset.lead||image.getAttribute('src');
  work=name;
  media.querySelector('.film-print')?.remove();
  const print=shot.querySelector('.film-print');
  if(print)media.append(print.cloneNode(true));
  if(name==='Macao')title.textContent='澳门牌楼';
  art=[first,...(collections[name]||[]).filter(file=>file!==first)];
  const [w,h]=image.dataset.ratio?.split(':')||[image.width,image.height];
  const ratio=image.dataset.ratio?w/h:image.getAttribute('width')/image.getAttribute('height');
  const single=art.length===1&&name!=="CHAINISLE";
  box.classList.toggle('single-plate',single);
  back.hidden=forward.hidden=single;
  const project=projects[name];
  cover.hidden=!!project;
  const exhibit=!!project||name==='Macao'||name==='RENEW';
  box.classList.toggle('panorama',ratio>=1.65||exhibit);
  box.classList.toggle('exhibition',exhibit);
  box.classList.toggle('renew',name==='RENEW');
  const horse=name==='Red Horse', record=name==='Double Nine';
  box.classList.toggle('horse-case',horse);
  box.classList.toggle('record-case',record);
  if(horse){
   const type=document.createElement('span');type.className='film-print horse-type';type.lang='en';type.ariaHidden='true';
   type.innerHTML='<span>DIVIDE &nbsp; / &nbsp; 42</span><b>Red<br><i>Horse</i></b><span>BEFORE THE STRIDE</span>';
   media.append(type);
  }
  box.classList.toggle('paired-plates',name==='Museum'||name==='A Waltz with Jellyfish');
  box.classList.toggle('plankton',name==='Plankton');
  box.classList.toggle('portrait',!single&&ratio<.92);
  groupName.textContent=[...shot.querySelectorAll('[data-tag]')].map(b=>b.textContent).join('   /   ');
  media.style.setProperty('--ratio',ratio);
  cover.querySelector('figcaption').textContent=caption(0);
  if(name==='RENEW'){
   const label=document.createElement('span');label.textContent='展览主视觉 · 立体图形';cover.querySelector('figcaption').append(label);
  }
  if(name==='Macao'){
   const label=document.createElement('span');label.textContent='入口效果图 · 依据原设计合成';cover.querySelector('figcaption').append(label);
  }
  placeSound();
  if(name==='Museum'){
   const label=document.createElement('span');label.textContent='原版影片';cover.querySelector('figcaption').append(label);
  }
  if(plates.contains(document.activeElement))close.focus({preventScroll:true});
  plates.replaceChildren();
  const textBlock=(heading,copy,detail='')=>{
   const article=document.createElement('section');
   article.className='series-note';
   if(detail){
    const label=document.createElement('p');label.className='series-kicker';label.textContent=detail;article.append(label);
   }
   const h=document.createElement('h2');h.textContent=heading;
   const p=document.createElement('p');p.textContent=copy;
   article.append(h,p);plates.append(article);return article;
  };
  const link=(block,label,href)=>{
   const a=document.createElement('a');a.textContent=label;a.href=href;a.target='_blank';a.rel='noopener';
   block.append(a);
  };
  if(project)displayProject(project,textBlock);
  if(notes[name]){
   const note=textBlock(name==='A Waltz with Jellyfish'?'故事':'设计思路',notes[name]);
   if(name==='Medusa'){
    const notice=document.createElement('small');notice.textContent='含快速闪光';note.append(notice);
   }
  }
  const offsets=[0,1,4,9,12];
  const plateSizes=[[1600,2400],[2800,2264],[1600,1200],[1600,1200],[2200,1650],[3200,1698],[2000,1500],[2300,1534],[3000,1658],[2300,1726],[1880,1646],[2400,1800],[2400,1800],[3000,2272],[1920,1080]];
  if(!project)art.slice(1).forEach((file,i)=>{
   if(name==='RENEW'&&i===0)
    textBlock('把五个字母变成路标','我主导了澳门圣公会这场预防成瘾展览的视觉设计。入口处，RENEW 的五个字母从上往下排，每个字母都有自己的颜色。走进展厅，路标上的一小块绿色就展开成了整面墙。','澳门圣公会 · 2024').classList.add('exhibition-intro');
   if(name==='RENEW'&&i===5)
    textBlock('从展墙到手边','在展厅里，颜色帮人找路。翻开场刊，颜色又把人带回刚刚走过的地方。走到黄色和绿色的展区，翻到相同颜色的两页，就能在空白处写下自己的答案。','通道与印刷品');
   if(name==='Macao'&&offsets.includes(i)){
    const part=offsets.indexOf(i),[heading,kicker,copy]=chapters[part];
    const note=textBlock(heading,copy,kicker);
    if(part===0){
     note.classList.add('exhibition-intro');
     link(note,'展览记录','https://www.gov.mo/zh-hant/news/1092697/?noredirect=zh_hant');
    }
   }
   const figure=document.createElement('figure');
   const btn=lead.cloneNode(false);
   btn.setAttribute('aria-label','查看大图');
   const picture=new Image();
   picture.decoding='async';
   if(name==='Macao')[picture.width,picture.height]=plateSizes[i];
   if(name==='Plankton')[picture.width,picture.height]=[[1440,2160],[1920,1140],[1432,1790],[1432,1790],[1440,2160]][i];
   if(i>2)picture.loading='lazy';
   picture.alt=name+' '+no(i+2);
   picture.src=file;
   const text=document.createElement('figcaption');text.textContent=caption(i+1);
   if(name==='RENEW'){
    [picture.width,picture.height]=[[1920,1080],[1619,1080],[1619,1080],[1079,720],[1080,1619],...Array(5).fill([3160,2235])][i];
    const label=document.createElement('span');
    picture.alt=label.textContent=['展场鸟瞰 · 空间效果图','展厅入口','体验区','展览通道','资料台与宣传册','活动场刊 · 封底与封面','活动场刊 · 展览介绍','活动场刊 · 展览地图与第一区','活动场刊 · 第二、第三区','活动场刊 · 第四、第五区'][i];
    text.append(label);figure.className='renew-'+i;
    if(i>=1&&i<=4){
     const toggle=document.createElement('button');
     toggle.type='button';
     toggle.className='photo-compare';
     const refresh=()=>{
      const sharp=!originalPhotos.has(file);
      picture.classList.toggle('renew-detail',sharp);
      toggle.setAttribute('aria-pressed',String(sharp));
      toggle.textContent=document.documentElement.lang==='en'?(sharp?'Show original':'Sharpen'):(sharp?'查看原图':'锐化显示');
     };
     toggle.onclick=()=>{
      if(originalPhotos.has(file))originalPhotos.delete(file);
      else originalPhotos.add(file);
      refresh();
     };
     refresh();text.append(toggle);
    }
   }
   btn.onclick=()=>focusImage(i+1);
   if(horse||record){
    const label=document.createElement('span');
    label.textContent=(horse?['原作','侧光习作','海报设计','海报与画卡 · 概念样机']:['群青底纹','唱片封套设计','黑胶唱片 · 概念样机'])[i];
    text.append(label);picture.alt=label.textContent;figure.className='edition-'+i;
   }
   if(name==='A Waltz with Jellyfish'&&i===2){
    figure.classList.add('series-pointes');
    const label=document.createElement('span');label.textContent='足尖鞋';text.append(label);
   }
   if(name==='Macao'){
    figure.classList.add('plate-'+file.split('/').pop().split('.')[0]);
    const headings=['宣传海报','入口立面','门头安装','展区搭建','历史展区','街区图录','展览现场','牌楼模型','历史影像墙','竹架展陈','访谈展板','访谈投影','互动地图','地图设计','户外展板'];
    const label=document.createElement('span');label.textContent=headings[i];text.append(label);
    picture.alt=headings[i];
   }
   if(name==='Museum'){
    const label=document.createElement('span');label.textContent=i<2?'织物研究':'原片静帧';text.append(label);
   }
   btn.append(picture);figure.append(btn,text);plates.append(figure);
  });
  lead.setAttribute('aria-label',shot.querySelector('.sheet-art').dataset.film||shot.querySelector('.sheet-art').dataset.motion?'查看影片':'查看大图');
  section.scrollTop=0;
  if(name==='Interwoven'&&window.mountInterwoven){
   clearStudy=window.mountInterwoven({box,section,shot,cover,plates});
   return;
  }
  if(name==='Gold Teeth'&&window.mountGoldStudy){
   clearStudy=window.mountGoldStudy({box,section,shot,cover,plates,focusImage});
   return;
  }
  clearStudy=window.mountCaseStage({box,section,cover,plates,shot,name,project,caption});
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
   section.animate([{opacity:.42,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:235,easing:'cubic-bezier(.2,.6,.2,1)'});
 }
 // Top-level back closes the series and keeps the exact scroll position in the grid.
 const entries=[...document.querySelectorAll('#sheets .sheet-art')];
 const pathFor=name=>'#series/'+canonical(name);
 let navigating=false,clearStudy,archivePosition;
 box.addEventListener('artchange',event=>{
  if(!opener)archivePosition={top:scrollY,width:innerWidth,card:event.detail};
  opener??=event.detail.querySelector(".sheet-art");
  display(event.detail);
  const hash=pathFor(work);
  if(!origin)origin=location.hash.startsWith('#series/')?'#sheets':location.hash||'#';
  if(navigating||location.hash===hash)return;
  // A deep link has no preceding grid history entry to return to.
  if(location.hash.startsWith('#series/'))history.replaceState(history.state,'',hash);
  else history.pushState({...history.state,inSeries:true},'',hash);
 });
 box.addEventListener('close',()=>{
  clearStudy?.();clearStudy=null;
  clearProject();
  plates.replaceChildren();
  if(zoom.open)zoom.close();
  if(location.hash.startsWith('#series/')){
   if(history.state?.inSeries)history.back();
   else history.replaceState(history.state,'',origin||'#sheets');
  }
  opener?.focus({preventScroll:true});
  opener=null;
  origin='';
 });
 function route(){
  if(location.hash==='#series/dormancy')history.replaceState(history.state,'','#series/interwoven');
  if(location.hash==='#series/m4')history.replaceState(history.state,'','#series/tunnel-chase');
  if(location.hash==='#series/daybreak')history.replaceState(history.state,'','#series/a-waltz-with-jellyfish');
  const btn=entries.find(el=>pathFor(el.querySelector('img').dataset.work||el.querySelector('img').alt)===location.hash);
  if(!btn){
   if(box.open)box.close();
   // Anchor navigation can reset #sheets to the first row after popstate.
   const saved=archivePosition;
   archivePosition=null;
   if(saved)requestAnimationFrame(()=>{
    if(box.open||!saved.card.isConnected||saved.card.hidden)return;
    if(innerWidth===saved.width)scrollTo({top:saved.top,behavior:'instant'});
    else saved.card.scrollIntoView({block:'center',behavior:'instant'});
   });
   if(location.hash.startsWith('#series/')){
    history.replaceState(history.state,'','#sheets');
    document.getElementById('sheets').scrollIntoView({behavior:'instant'});
   }
   return;
  }
  navigating=true;
  if(!btn.isConnected||btn.closest('[hidden]'))document.querySelector('.sheet-clear').click();
  if(!box.open){btn.scrollIntoView({block:'center',behavior:'instant'});btn.focus({preventScroll:true})}
  btn.click();
  if(work==='CHAINISLE'&&new URLSearchParams(location.search).get('detail')==='stickers'){
   requestAnimationFrame(()=>plates.querySelector('.sticker-sheet')?.parentElement.scrollIntoView({block:'center',behavior:'instant'}));
  }
  navigating=false;
 }
 window.addEventListener('popstate',route);
 if(location.hash.startsWith('#series/'))requestAnimationFrame(route);
})();
