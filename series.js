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
   ["将光标带入展馆空间","2026 年 4 月，香港会议展览中心","主导 CHAINISLE 于 2026 香港 Web3 嘉年华的整体参展设计。方案将数字界面中的“光标”转译为贯穿空间与物料的核心符号：远距视线先由高位品牌橙色门头建立识别，走近后由立体银色指针将注意力收拢至展位主体。",[["g16-2760",2760,1842,"G16 展位全景"]]],
   ["背板动线与视觉层级","","立体银色光标下方衔接一条白色虚线，由接待台后方顺势升起并引导视线直指主标题；主标题之下，四项核心服务沿波形曲线依次排布，与右侧立体视觉形成均衡的版面配重。",[["backdrop",2560,2164,"背板平面稿"],["counter",2160,1442,"背板与接待台"]]],
   ["镜头内的品牌露出","","针对现场访谈的中近景构图，常规高位门头容易移出画框。橙色麦牌侧面置入高对比白色标志，保证话筒递向受访者时，品牌识别始终稳定留在特写镜头内。",[["mic-proof.png",584,630,"麦牌设计效果图"],["microphones",2160,1442,"麦牌实物 · 左侧为 CHAINISLE"]]],
   ["双语折页与便携信息结构","","三折页延续展位主视觉语法，合拢时以立体光标与虚线末尾构成封面焦点，展开后将展位核心服务收拢为单手可读的三栏结构；正反双面分别独立排版中英文，保持一致的阅读顺序。",[["zh",2560,1888,"中文折页"],["en",2560,1886,"英文折页"]],"fold"],
   ["场内流动识别","","工作人员制服选用纯黑基底，胸前以高对比白色并排落置图形与字标，在展馆高密度人流中形成清晰、克制的流动识别点。",[["jersey194",2100,2800,"活动 T 恤 · 三维渲染"]]],
   ["独立模切贴纸延展","","全套视觉符号同步延展为八款独立模切贴纸，将品牌标志、字标与银色光标拆分为可自由组合的轻量载体，让展位视觉在散场后持续留存于日常设备与个人物品之上。",[["decals",1380,1872,"整版贴纸"]]]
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
    "服饰正面与背幅系统",
    "OpenX ONE，2026 年",
    "服饰系列在正反两面拉开识别密度：胸口仅以小尺度橙色标志配克制标语点睛，背部则将标志中的圆点与斜切笔画放大重构，与三行宣言排版咬合，形成卫衣与短袖共用的图形骨架。",
    [
     ['hood',1920,1358,'卫衣正反面'],
     ['fit',1536,1024,'卫衣与卫裤搭配'],
     ['shirt',1920,1278,'短袖正反面'],
     ['wear',1536,1024,'短袖上身效果']
    ]
   ],
   [
    "小尺度与单色适配",
    "",
    "棒球帽正面保留标志性品牌橙色，袜口则收敛为纯黑白反差。两类配饰并置检验了同一图形在不同刺绣、织造工艺与极小尺度下的轮廓精度。",
    [
     ['cap',1920,1920,'棒球帽正面'],
     ['socks',1920,1440,'黑白袜款']
    ]
   ],
   [
    "对称纹样与折叠显露",
    "",
    "黑金方巾以 OpenX 标志为母题构建中心放射与四边回环纹样。版面围绕对角折叠后的实际可见区域布图，确保系戴后外露的三角区依然呈现完整的品牌识别。",
    [
     ['silk',1920,1920,'黑金方巾图案'],
     ['knot',1920,1080,'方巾系法']
    ]
   ],
   [
    "礼盒材质与开盒秩序",
    "",
    "哑黑礼盒以盒盖精细压线衔接标志，侧腰嵌入一线品牌橙色光缝，在斜光下通过烫银字标建立低饱和的质感层次。掀盖后信封居中托出，构成完整的开盒仪式。",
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
  'Double Nine':study('nine-lit','nine-print.jpg','nine-edition'),
  Macao:group('assets/series/macao/','poster','gateway','assembly','frame','history','archive','gallery','model','streets','bamboo','interviews','voices','map','map-print','outdoor'),

  'A Waltz with Jellyfish':study('etoile-dancer','etoile-bell','etoile-pointes'),
  Plankton:['assets/plankton-portrait.webp',...study('plankton-2','plankton-1','plankton-3'),'assets/plankton-mesh.webp'],
 };
 const notes={

  "Medusa": "以固定机位锁定石膏人像，全片围绕低频底鼓构建声画同步的灯光编程：顶灯穿透冷雾瞬间勾出蛇鳞质感，片名字标随雾气消隐，逆光红环在蛇群后方升起，再以鼓点骤停与一道窄光扫过蛇眼完成收束。",
  "A Waltz with Jellyfish": "一座被海水淹没的剧院，时间在舞者的最后一支舞中定格。深蓝水体褪去了观众席与舞台，只留下静止的身姿与漂浮的水母群；随着潮汐涌动，半透明伞盖与触须环绕她起伏盘旋，在失重的水下空间里续完未尽的舞段。",
  "Museum": "在暗色展陈空间内建立重复的红色展台阵列，将同一张面孔复制为冷峻的雕像群。镜头在缓缓推进中以高速闪回切入眼、唇与全景，直至黑白特写里的眼睑睁开，色彩瞬间回归，完成从静物展品到主体觉醒的反转。",
  "Gold Teeth": "以极近微距镜头压缩视觉压迫感，在锈蚀铁丝、镜面金牙与湿润舌面之间建立尖锐的材质对撞，通过错位的旋转节奏驱动字母与胶囊在口腔空间内游离。",
  "Double Nine": "视觉核心围绕手势与数字「9」的对称构图展开：两侧留出负空间承托中心手势，背景以群青肌理压实色彩张力；唱片抽出一半时，黑胶圆弧与封套右侧数字自然咬合，形成实体与平面的结构呼应。",
  "Tunnel Chase": "在低照度隧道场景中，车身结构主要依靠运动高光建立辨识。设计以连续掠过钣金的条状反光作为主光源，依次勾勒出轮拱、腰线与尾灯轮廓，强化高速追逐的体量与速度感。",
  "Plankton": "以一正一倒的双头构图建立镜像秩序：细密丝线在眉骨与颧骨处聚合成形，至额部渐次解构并随暗流牵引至另一端。画面倒置后，消散与生成互为因果，形成首尾循环的视觉闭环。",
};
 const chapters=[
  [
    "澳门国庆牌楼回顾展",
    "2024 年 9 月，澳门市政署画廊",
    "主导此次回顾展的整体视觉与展陈空间设计。展览以 1940 年代末至 1970 年代初的历史照片与设计图纸为脉络，梳理澳门各区国庆牌楼的演变。入口直接化用传统牌楼结构，让观众先亲身穿过门楼，再步入展厅回望它在旧日街景中的尺度。"
  ],
  [
    "从海报到入口",
    "入口立面与现场搭建",
    "主海报将不同年代的牌楼重组为一条跨越时间的城市街景；落至画廊门头，展名居于门楣正中，延续对称立柱与顶部旗饰制式，确保观众从走廊远端转入时即建立清晰的入口辨识。"
  ],
  [
    "同一条街，不同年份",
    "街景对照与牌楼模型",
    "展墙按街区地点归类历年影像，方便观众直观对照牌楼轮廓、题字与纹饰的年代变迁。展墙前配合实体比例模型，补足黑白照片缺失的色彩层次与建筑进深，侧视即可看清正面图录难以呈现的结构厚度。"
  ],
  [
    "搭牌楼的人",
    "竹架展陈与口述访谈",
    "工匠纪实单元直接采用真实竹架承载图文展板，特意保留传统绑扎节点以呼应搭棚工艺。相邻影像区独立设墙播映口述访谈，令匠人叙述与身旁牌楼模型互为参照。"
  ],
  [
    "城市寻楼",
    "互动地图与户外展板",
    "终章以澳门街区互动地图收尾，引导观众从日常熟悉的街道切入，定位历史牌楼的旧址坐标；展厅外延展同套图文体系的户外展板，将档案影像重新放回当代城市现场。"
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
   labelScreen();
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
 function labelScreen(){
  for(const [button,other] of [[lead,'查看大图'],[full,'返回系列']]){
   const clip=button.querySelector('video');
   button.setAttribute('aria-label',clip?(clip.paused?'播放影片':'暂停影片'):other);
   if(button===lead){
    if(clip)lead.removeAttribute('aria-haspopup');
    else lead.setAttribute('aria-haspopup','dialog');
   }
  }
 }
 for(const evt of ['play','pause','ended']){
  for(const container of [media,full])container.addEventListener(evt,labelScreen,true);
 }
 function wireOriginal(){
  labelScreen();
  if(!media.querySelector('video'))return;
  const label=cover.querySelector('.stage-base span:last-child,.gold-base span:last-child,.seed-data span:last-child');
  if(!label)return;
  const view=document.createElement('button');
  view.type='button';view.className='series-original';
  view.textContent=label.textContent+(label.closest('.seed-data')?' ↗':'');
  view.setAttribute('aria-label','查看影片');view.setAttribute('aria-haspopup','dialog');
  view.onclick=()=>focusImage(0);
  label.replaceWith(view);
 }
 lead.onclick=event=>{
  event.stopPropagation();
  if(media.querySelector('video'))motion.click();else focusImage(0);
 };
 back.onclick=()=>focusImage(index-1);
 forward.onclick=()=>focusImage(index+1);
 dismiss.onclick=()=>zoom.close();
 full.onclick=()=>full.querySelector('video')?motion.click():zoom.close();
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
 let disposeFold,festival,disposePlayer;
 function clearProject(){
  disposePlayer?.();disposePlayer=null;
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
  const player=document.createElement('div');
  player.className='project-player';
  for(const type of ['touchstart','touchend','keydown'])player.addEventListener(type,e=>e.stopPropagation());
  const start=document.createElement('button');
  start.type='button';start.className='project-play';
  start.setAttribute('aria-label',project.label);
  const bar=document.createElement('div');
  bar.className='film-controls';
  video.tabIndex=-1;
  player.append(video,start,bar);plates.append(player);
  function retry(){
   video.tabIndex=-1;start.hidden=false;
   if(player.contains(document.activeElement))start.focus({preventScroll:true});
  }
  function load(){if(video.error)video.load()}
  function play(){
   load();start.hidden=true;video.tabIndex=0;
   video.play().catch(e=>{if(e.name!=='AbortError')retry()});
  }
  const controls=bindFilmControls(player,{
   load,play,pause:()=>video.pause(),
   expand(on){
    if(!on){if(document.fullscreenElement===player)document.exitFullscreen();return}
    if(player.requestFullscreen&&document.fullscreenEnabled)player.requestFullscreen().catch(()=>video.webkitEnterFullscreen?.());
    else video.webkitEnterFullscreen?.();
   }
  });
  const expanded=()=>controls.sizeState(document.fullscreenElement===player);
  player.addEventListener('fullscreenchange',expanded);
  video.addEventListener('error',retry);
  start.onclick=()=>{play();video.focus({preventScroll:true})};
  const offscreen=new IntersectionObserver(([entry])=>{
   if(entry.intersectionRatio<.2&&!document.fullscreenElement&&!video.webkitDisplayingFullscreen)video.pause();
  },{threshold:.2});
  offscreen.observe(player);
  const background=()=>{if(document.hidden)video.pause()};
  document.addEventListener('visibilitychange',background);
  disposePlayer=()=>{
   offscreen.disconnect();document.removeEventListener('visibilitychange',background);
   video.pause();controls.destroy();
  };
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
  box.dataset.filmTitle=zoom.dataset.filmTitle=name;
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
  const record=name==='Double Nine';
  box.classList.toggle('record-case',record);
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
   const note=textBlock(name==='A Waltz with Jellyfish'?'故事梗概':'视觉阐述',notes[name]);
   if(name==='Medusa'){
    const notice=document.createElement('small');notice.textContent='含快速闪光';note.append(notice);
   }
  }
  const offsets=[0,1,4,9,12];
  const plateSizes=[[1600,2400],[2800,2264],[1600,1200],[1600,1200],[2200,1650],[3200,1698],[2000,1500],[2300,1534],[3000,1658],[2300,1726],[1880,1646],[2400,1800],[2400,1800],[3000,2272],[1920,1080]];
  if(!project)art.slice(1).forEach((file,i)=>{
   if(name==='RENEW'&&i===0)
    textBlock('以字母色彩构建空间导视','主导澳门圣公会《心之所向 · 平衡之境》预防成瘾展览的整体视觉设计。入口将「RENEW」五个字母纵向排布并分别赋予独立色相；步入展厅后，导视标牌上的色彩编码逐一放大为对应展区的空间主色调。','澳门圣公会 · 2024').classList.add('exhibition-intro');
   if(name==='RENEW'&&i===5)
    textBlock('展墙与场刊的视觉闭环','动线通道以折线色带串联起不同展区，同一视觉语言微缩延续至互动场刊封面与内页。色彩体系兼顾现场寻路与纸面索引功能，观众在对应色区翻开同色跨页，即可记录互动反馈。','通道与印刷品');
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
   if(record){
    const label=document.createElement('span');
    label.textContent=['群青底纹','唱片封套设计','黑胶唱片 · 概念样机'][i];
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
  wireOriginal();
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
  if(btn.matches('a[href]')){location.replace(btn.href);return}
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
