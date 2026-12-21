import {contours} from './eye-contours.js';

const panel = document.getElementById('expressions');
const paths = panel.querySelectorAll('.face-portrait path');
const buttons = [...panel.querySelectorAll('[data-look]')];
const play = panel.querySelector('.face-run');
const quiet = matchMedia('(prefers-reduced-motion: reduce)');
const order = ['Neutral','Curious','Happy','Laugh','WinkLeft','Playful','Surprise','Worried','Sad','Angry','Focused','Sleepy'];

function paint(pair, points) {
  const length = points.length / 2;
  pair.forEach((path, i) => {
    const start = i * length;
    let d = 'M';
    for (let n = start; n < start + length; n += 2) {
      d += points[n].toFixed(2) + ' ' + points[n + 1].toFixed(2) + ' ';
    }
    path.setAttribute('d', d + 'Z');
  });
}

const poses = {};
for (const button of buttons) {
  const name = button.dataset.look;
  const [left, right] = contours[name];
  const outline = left.concat(right || left.map((v, i) => i % 2 ? v : 480 - v));
  paint(button.querySelectorAll('path'), outline);
  poses[name] = outline;
  button.addEventListener('click', () => {
    setPlaying(false);
    select(name);
  });
}

let current = order[0];
const position = new Float64Array(poses[current]);
const velocity = new Float64Array(position.length);
let auto = !quiet.matches;
let visible = false, moving = false, frame = 0, timer = 0, last = 0;
paint(paths, position);

function select(name) {
  current = name;
  buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.look === name)));
  moving = true;
  schedule();
}

// An analytic critically damped spring preserves both contour and velocity on retarget.
function tick(now) {
  frame = 0;
  const target = poses[current];
  const dt = Math.min(.065, Math.max(0, (now - last) / 1000));
  last = now;
  const rate = quiet.matches ? 38 : 13;
  const decay = Math.exp(-rate * dt);
  let remaining = 0;
  for (let i = 0; i < position.length; i++) {
    const x = position[i] - target[i];
    const v = velocity[i];
    const impulse = (v + rate * x) * dt;
    const delta = (x + impulse) * decay;
    position[i] = target[i] + delta;
    velocity[i] = (v - rate * impulse) * decay;
    remaining = Math.max(remaining, Math.abs(delta), Math.abs(velocity[i]) / rate);
  }
  if (remaining < .025) {
    position.set(target);
    velocity.fill(0);
    moving = false;
  }
  paint(paths, position);
  if (moving) frame = requestAnimationFrame(tick);
}

function next() {
  select(order[(order.indexOf(current) + 1) % order.length]);
}
function schedule() {
  clearTimeout(timer);
  if (!visible || document.hidden || document.body.classList.contains('locked') ||
      document.querySelector('.art-view[open]')) {
    cancelAnimationFrame(frame);
    frame = 0;
    return;
  }
  if (moving && !frame) {
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }
  if (auto) timer = setTimeout(next, 2050);
}

function setPlaying(on) {
  auto = on;
  play.dataset.running = String(on);
  play.setAttribute('aria-label', on ? '暂停表情动画' : '播放表情动画');
  schedule();
}
play.addEventListener('click', () => {
  setPlaying(!auto);
  if (auto) next();
});
quiet.addEventListener('change', () => setPlaying(!quiet.matches));
document.addEventListener('visibilitychange', schedule);
document.addEventListener('folio:menu', schedule);
document.addEventListener('toggle', event => {
  if (event.target.matches('.art-view')) schedule();
}, true);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  schedule();
}).observe(panel);
setPlaying(auto);
