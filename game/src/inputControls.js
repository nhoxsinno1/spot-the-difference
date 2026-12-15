// Mouse, touch and keyboard input. Actions are supplied by main.js.
import { BUTTONS, PANELS, PILLS, VIEW } from './gameState.js';

function toView(canvas, ev) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - r.left) / r.width) * VIEW.w,
    y: ((ev.clientY - r.top) / r.height) * VIEW.h,
  };
}
const inside = (b, x, y) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;

export function attachInput(canvas, s, actions) {
  canvas.addEventListener('pointerdown', (ev) => {
    const { x, y } = toView(canvas, ev);
    if (s.complete) {
      if (x >= 520 && x <= 760 && y >= 494 && y <= 546) actions.next();
      return;
    }
    for (const b of BUTTONS) if (inside(b, x, y)) return actions.button(b.id);
    for (const p of PILLS) if (inside(p, x, y)) return actions.level(p.id);
    for (let i = 0; i < 2; i++) {
      const p = PANELS[i];
      if (inside(p, x, y)) return actions.mark(i, x - p.x, y - p.y);
    }
  });

  window.addEventListener('keydown', (ev) => {
    const k = ev.key.toLowerCase();
    const step = ev.shiftKey ? 42 : 18;
    const cross = s.cross;
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) ev.preventDefault();
    if (k === 'arrowleft' || k === 'a') { cross.visible = true; cross.x -= step; }
    else if (k === 'arrowright' || k === 'd') { cross.visible = true; cross.x += step; }
    else if (k === 'arrowup' || k === 'w') { cross.visible = true; cross.y -= step; }
    else if (k === 'arrowdown' || k === 's') { cross.visible = true; cross.y += step; }
    else if (k === 'tab') { ev.preventDefault(); cross.visible = true; cross.panel = 1 - cross.panel; }
    else if (k === 'enter' || k === ' ') {
      if (s.complete) actions.next();
      else if (cross.visible) actions.mark(cross.panel, cross.x, cross.y);
    }
    else if (k === 'h') actions.button('hint');
    else if (k === 'r') actions.button('restart');
    else if (k === 'm') actions.button('mute');
    else if (['1', '2', '3', '4'].includes(k)) actions.level(Number(k) - 1);
    cross.x = Math.max(8, Math.min(572, cross.x));
    cross.y = Math.max(8, Math.min(532, cross.y));
  });
}
