// Twinlight boot: canvas fit, animation loop, timer and action wiring.
import { createState, markAt, startLevel, useHint, VIEW } from './gameState.js';
import { draw } from './renderPanels.js';
import { attachInput } from './inputControls.js';
import { playSound } from './soundEffects.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const s = createState();
applyShot(s, new URLSearchParams(location.search).get('shot'));

function fit() {
  const scale = Math.min(innerWidth / VIEW.w, innerHeight / VIEW.h);
  canvas.style.width = `${Math.floor(VIEW.w * scale)}px`;
  canvas.style.height = `${Math.floor(VIEW.h * scale)}px`;
}
addEventListener('resize', fit);
fit();

const actions = {
  mark(panel, x, y) {
    const result = markAt(s, panel, x, y, performance.now());
    playSound(result === 'complete' ? 'complete' : result, s.muted);
  },
  button(id) {
    if (id === 'hint') { if (useHint(s, performance.now())) playSound('hint', s.muted); }
    else if (id === 'restart') { startLevel(s, s.levelIdx); playSound('click', s.muted); }
    else if (id === 'mute') { s.muted = !s.muted; playSound('click', s.muted); }
  },
  level(idx) {
    if (idx !== s.levelIdx) { startLevel(s, idx); playSound('click', s.muted); }
  },
  next() {
    startLevel(s, (s.levelIdx + 1) % 4);
    playSound('click', s.muted);
  },
};
attachInput(canvas, s, actions);

let last = performance.now();
function frame(now) {
  const dt = Math.min(100, now - last);
  last = now;
  // Timer pauses when the tab is hidden, the scene is done, or a shot is frozen.
  if (!document.hidden && !s.complete && !s.frozen) s.elapsed += dt / 1000;
  s.particles = s.particles.filter((q) => now - q.t0 < q.life);
  s.wrongs = s.wrongs.filter((w) => now - w.t0 < 850);
  draw(ctx, s, s.frozen ? 1000 : now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
