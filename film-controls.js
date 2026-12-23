// The case pages own autoplay and source selection. All film controls share one view.
window.bindFilmControls = function (panel, {play, pause, expand, load, silent = false}) {
  const video = panel.querySelector('video:not(.preview)');
  const listeners = new AbortController();
  const controls = panel.querySelector('.film-controls');
  const format = time => [Math.floor(time / 60), Math.floor(time % 60)]
    .map(n => String(n).padStart(2, '0')).join(':');
  const paths = {
    play: '<path fill="currentColor" stroke="none" d="M5 3 21 12 5 21Z"/>',
    pause: '<path fill="currentColor" stroke="none" d="M5 4h5v16H5zm9 0h5v16h-5z"/>',
    muted: '<path d="M3 9h4l5-5v16l-5-5H3zM16 10l5 5m0-5-5 5"/>',
    sound: '<path d="M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
    again: '<path d="M4 4v6h6M4 10a8.4 8.4 0 1 1 .7 6"/>',
    expand: '<path d="M3 9V4h6m6 0h6v5m0 6v5h-6m-6 0H3v-5"/>',
    shrink: '<path d="M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3"/>',
  };
  const icon = k => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">'+paths[k]+'</svg>';
  function label(el, text) {
    el.setAttribute('aria-label', text);
    el.title = text;
  }
  function button(css, text, glyph) {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = css;
    el.innerHTML = icon(glyph);
    label(el, text);
    controls.append(el);
    return el;
  }
  const toggle = button('play', '播放影片', 'play');
  const time = document.createElement('span');
  time.className = 'elapsed';
  time.setAttribute('aria-hidden','true');
  const seek = document.createElement('input');
  seek.type = 'range';
  seek.min = 0;
  seek.max = 1000;
  seek.value = 0;
  seek.setAttribute('aria-label', controls.dataset.timeline || '影片进度');
  controls.append(time, seek);
  const sound = silent ? null : button('sound', '开启声音', 'muted');
  const fill = button('fill', '放大影片', 'expand');
  fill.setAttribute('aria-expanded', 'false');
  let timer, dragging = false;
  function reveal() {
    panel.classList.remove('film-idle');
    clearTimeout(timer);
    if (!video.paused && !dragging && !panel.matches(':focus-within:has(:focus-visible)')) {
      timer = setTimeout(() => panel.classList.add('film-idle'), 2350);
    }
  }
  function seekTo(seconds) {
    load();
    const jump = () => {
      video.currentTime = Math.max(0, Math.min(seconds, video.duration));
      clock();
    };
    if (Number.isFinite(video.duration)) jump();
    else video.addEventListener('loadedmetadata', jump, {once:true});
  }
  function clock() {
    const t = video.currentTime || 0;
    const stamp = format(t);
    if (time.textContent !== stamp) {
      time.textContent = stamp;
      seek.setAttribute('aria-valuetext', stamp);
    }
    seek.value = video.duration ? Math.round(t * 1000 / video.duration) : 0;
    seek.style.setProperty('--played', seek.value / 10 + '%');
  }
  function playState() {
    toggle.innerHTML = icon(video.paused ? 'play' : 'pause');
    label(toggle, video.paused ? '播放影片' : '暂停影片');
    reveal();
  }
  function volumeState() {
    if (!sound) return;
    sound.innerHTML = icon(video.muted ? 'muted' : 'sound');
    sound.setAttribute('aria-pressed', String(!video.muted));
    label(sound, video.muted ? '开启声音' : '关闭声音');
  }
  function sizeState(on) {
    fill.innerHTML = icon(on ? 'shrink' : 'expand');
    fill.setAttribute('aria-expanded', String(on));
    label(fill, on ? '退出放大' : '放大影片');
    reveal();
  }
  toggle.onclick = () => video.paused ? play() : pause();
  let wakeTouch=false;
  video.addEventListener('pointerdown',e=>{
    wakeTouch=e.pointerType==='touch' && panel.classList.contains('film-idle');
    if(wakeTouch)reveal();
  });
  video.onclick = () => {
    if (wakeTouch) {wakeTouch=false;reveal()}
    else toggle.click();
  };
  seek.oninput = () => {
    const fraction = seek.value / 1000;
    load();
    const update = () => seekTo(fraction * video.duration);
    if (Number.isFinite(video.duration)) update();
    else video.onloadedmetadata = () => {video.onloadedmetadata = null;update()};
  };
  if (sound) sound.onclick = () => {
    video.muted = !video.muted;
    if (!video.muted && video.paused) play();
  };
  fill.onclick = () => expand(fill.getAttribute('aria-expanded') !== 'true');
  panel.addEventListener('keydown', e => {
    const open = fill.getAttribute('aria-expanded') === 'true';
    if (e.key === 'Escape' && open) {fill.click();return}
    if (e.key === 'Tab' && open) {
      const last = fill;
      if (e.shiftKey && e.target === video) {e.preventDefault();last.focus()}
      if (!e.shiftKey && e.target === last) {e.preventDefault();video.focus()}
    }
    if (e.target === video && ['Enter',' '].includes(e.key)) {e.preventDefault();if (!e.repeat) toggle.click()}
    if (e.target === video && ['ArrowLeft','ArrowRight'].includes(e.key)) {
      e.preventDefault();seekTo(video.currentTime + (e.key === 'ArrowLeft' ? -5 : 5));
    }
    if (sound && e.key.toLowerCase() === 'm' && !e.ctrlKey && !e.metaKey) sound.click();
    reveal();
  });
  controls.addEventListener('pointerdown', () => {dragging = true;reveal()});
  for (const name of ['pointerup','pointercancel','lostpointercapture']) {
    window.addEventListener(name, () => {if (dragging) {dragging = false;reveal()}},{signal:listeners.signal});
  }
  for (const name of ['pointermove','pointerenter','focusin','click']) panel.addEventListener(name,e=>{if(e.pointerType!=='touch'||name==='click')reveal()});
  panel.addEventListener('focusout', () => requestAnimationFrame(reveal));
  for (const name of ['play','pause','ended']) video.addEventListener(name,playState);
  for (const name of ['timeupdate','loadedmetadata','emptied']) video.addEventListener(name,clock);
  video.addEventListener('volumechange',volumeState);
  video.addEventListener('error', () => {
    toggle.innerHTML = icon('again');
    label(toggle, '重新加载');
    reveal();
  });
  playState();volumeState();clock();
  return {sizeState,fill,reveal,destroy(){listeners.abort();clearTimeout(timer)}};
};
