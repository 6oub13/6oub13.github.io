(() => {
 // Queue the next period before the last frame. The element's own playback
 // clock keeps audio, picture, pause and both views together.
 const periods={
  "interwoven": {
    "mime": "video/mp4; codecs=\"avc1.640032\"",
    "seconds": 12,
    "pts": 0.083333
  },
  "gold-wire": {
    "mime": "video/mp4; codecs=\"avc1.640028\"",
    "seconds": 6,
    "pts": 0.083333
  },
  "m4-score": {
    "mime": "video/mp4; codecs=\"avc1.64001f\"",
    "seconds": 23.68,
    "pts": 0.08,
    "audio": 23.68
  },
  "museum-director": {
    "mime": "video/mp4; codecs=\"avc1.64002a\"",
    "seconds": 25.066666666666666,
    "pts": 0.033333,
    "audio": 25.066666666666666
  },
  "medusa-ivory": {
    "mime": "video/mp4; codecs=\"avc1.64001f\"",
    "seconds": 6,
    "pts": 0.083333,
    "audio": 24
  },
  "plankton-current": {
    "mime": "video/mp4; codecs=\"avc1.640028\"",
    "seconds": 8,
    "pts": 0.083333
  },
  "waltz-etoile": {
    "mime": "video/mp4; codecs=\"avc1.640028\"",
    "seconds": 12,
    "pts": 0.083333,
    "audio": 24
  }
};
 window.attachSeriesFilm=function(video,src){
  const name=src.split('/').pop().split('.')[0];
  const film=periods[name];
  const mse=window.MediaSource;
  const aac='audio/mp4; codecs="mp4a.40.2"';
  if(!film || !mse || !/^https?:$/.test(location.protocol) ||
     !mse.isTypeSupported(film.mime) || (film.audio&&!mse.isTypeSupported(aac))){
    video.src=src;
    return;
  }
  const controller=new AbortController();
  const stream=new mse();
  const url=URL.createObjectURL(stream);
  const tracks=[];
  let failed=false;
  function fallback(){
   if(failed)return;
   failed=true;
   const resume=!video.paused||(!document.hidden&&video.closest('dialog[open]')&&
     video.getClientRects().length&&document.querySelector('.sheet-toggle')?.getAttribute('aria-pressed')!=='true');
   controller.abort();
   video.removeEventListener('error',fallback);
   video.removeEventListener('timeupdate',topUp);
   URL.revokeObjectURL(url);
   tracks.length=0;
   video.loop=true;video.src=src;
   if(resume)video.play().catch(()=>{video.muted=true;video.play().catch(()=>{})});
  }
  function topUp(){
   if(failed||stream.readyState!=='open')return;
   for(const track of tracks){
    const {buffer,seconds,offset,bytes}=track;
    if(!bytes||buffer.updating)continue;
    try{
     const clock=video.currentTime;
     // Keep the current GOP, release old cycles soon after crossing the edit.
     const keepFrom=Math.floor((clock-1)/seconds)*seconds;
     if(keepFrom>0 && buffer.buffered.length && buffer.buffered.start(0)<keepFrom-.01){
      buffer.remove(0,keepFrom-.004);
     }else if(track.next-clock<Math.min(seconds*.5,3)){
      buffer.timestampOffset=track.next-offset;
      buffer.appendBuffer(bytes);
      track.next+=seconds;
     }
    }catch{fallback()}
   }
  }
  async function feed(track,extension){
   const res=await fetch(new URL((name==='interwoven'?'../continuous/':'continuous/')+name+extension,new URL(src,document.baseURI)),{signal:controller.signal});
   if(!res.ok)throw Error('Missing series track');
   const reader=res.body.getReader(),parts=[];
   for(;;){
    const {done,value}=await reader.read();
    if(failed)return;
    if(done)break;
    parts.push(value);
    await new Promise(resolve=>{
     track.buffer.addEventListener('updateend',resolve,{once:true});
     track.buffer.appendBuffer(value);
    });
   }
   track.next=track.seconds;
   track.bytes=await new Blob(parts).arrayBuffer();
   topUp();
  }
  stream.addEventListener('sourceopen',()=>{
   try{
    URL.revokeObjectURL(url);
    for(const [mime,length,offset,ext] of [[film.mime,film.seconds,film.pts,'.v.mp4'],[aac,film.audio,0,'.a.mp4']]){
     if(!length)continue;
     const buffer=stream.addSourceBuffer(mime);
     buffer.timestampOffset=-offset;
     buffer.addEventListener('error',fallback);
     buffer.addEventListener('updateend',topUp);
     tracks.push({buffer,seconds:length,offset,ext});
    }
    for(const track of tracks)feed(track,track.ext).catch(fallback);
   }catch{fallback()}
  },{once:true});
  video.addEventListener('error',fallback);
  video.addEventListener('timeupdate',topUp);
  video.loop=false;video.src=url;
 };
})();
