(() => {
 const panel = document.querySelector('#stickers');
 const tiles = [...panel.querySelectorAll('[data-sticker]')];
 const more = panel.querySelector('#sticker-more');
 const expand = panel.querySelector('.sticker-open');
 const run = panel.querySelector('.sticker-run');
 const status = panel.querySelector('[role=status]');
 const quiet = matchMedia('(prefers-reduced-motion: reduce)');
 let selected = tiles[0], playing = !quiet.matches;
 let stopped = false;
 let active = null, pending = null, hoverTimer;
 const visible = new Set();

 function stop() {
  if (pending) pending.onload = pending.onerror = null;
  pending = null;
  if (!active) return;
  active.querySelector('img').src = 'stickers/thumb/' + active.dataset.sticker + '.webp';
  active.setAttribute('aria-pressed', 'false');
  active = null;
 }
 function sync() {
  const running = playing && visible.has(selected);
  run.dataset.running = String(running);
  run.setAttribute('aria-label', running ? '停止播放贴图' : '播放动态贴图');
  if (!playing || document.hidden || !visible.has(selected) ||
      document.body.classList.contains('locked') || document.querySelector('.art-view[open]')) {
   stop();
   return;
  }
  if (active === selected) return;
  stop();
  active = selected;
  const movie = pending = new Image();
  movie.onload = () => {
   if (movie !== pending) return;
   active.querySelector('img').src = movie.src;
   active.setAttribute('aria-pressed', 'true');
   pending = null;
  };
  movie.onerror = () => {
   if (movie !== pending) return;
   const row = selected.parentElement;
   const cols = Number(getComputedStyle(panel).getPropertyValue('--columns'));
   const buttons = [...row.querySelectorAll('[data-sticker]')];
   const end = (Math.floor(buttons.indexOf(selected) / cols) + 1) * cols;
   buttons[Math.min(end, buttons.length) - 1].after(status);
   status.textContent = '动画未能载入，点按重试';
   playing = false;
   sync();
  };
  movie.src = 'stickers/webp/' + selected.dataset.sticker + '.webp';
 }
 function play(tile, on) {
  clearTimeout(hoverTimer);
  status.textContent = '';
  selected = tile;
  playing = on;
  sync();
 }
 const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
   if (entry.isIntersecting) visible.add(entry.target);
   else visible.delete(entry.target);
  }
  sync();
 });
 for (const tile of tiles) {
  observer.observe(tile);
  // A stationary pointer must not select another sticker when keyboard focus scrolls the sheet.
  tile.addEventListener('pointermove', event => {
   if (event.pointerType !== 'mouse' || !playing || quiet.matches || selected === tile) return;
   clearTimeout(hoverTimer);
   hoverTimer = setTimeout(() => play(tile, true), 110);
  });
  tile.addEventListener('pointerleave', () => clearTimeout(hoverTimer));
  tile.addEventListener('click', () => {
   stopped = selected === tile && playing;
   play(tile, !stopped);
  });
 }
 run.addEventListener('click', () => {
  const target = visible.has(selected) ? selected : tiles.find(tile => visible.has(tile)) || tiles[0];
  stopped = playing && target === selected;
  play(target, !stopped);
 });
 expand.addEventListener('click', () => {
  more.hidden = !more.hidden;
  expand.setAttribute('aria-expanded', String(!more.hidden));
  expand.querySelector('span').textContent = more.hidden ? '查看全部 34 款' : '收起表情';
  if (more.hidden && more.contains(selected)) play(tiles[0], playing);
 });
 quiet.addEventListener('change', () => play(selected, !quiet.matches && !stopped));
 document.addEventListener('visibilitychange', sync);
 document.addEventListener('folio:menu', sync);
 document.addEventListener('toggle', event => {
  if (event.target.matches('.art-view')) sync();
 }, true);
 sync();
})();
