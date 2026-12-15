// Rendering: header, counter, the two framed panels, rings and overlays.
import { BUTTONS, PANELS, PILLS, fmtTime, level, remaining } from './gameState.js';
import { circ, fillRR, grad, line, rr, star, text } from './paintKit.js';
import { paintHarbor } from './sceneHarbor.js';
import { paintCabin } from './sceneCabin.js';
import { paintMarket } from './sceneMarket.js';
import { paintGarden } from './sceneGarden.js';

const PAINTERS = { harbor: paintHarbor, cabin: paintCabin, market: paintMarket, garden: paintGarden };
const NO_DIFFS = new Set();

function panelScene(c, s, panelIdx, now) {
  const p = PANELS[panelIdx], lv = level(s);
  const shake = now < s.shakeUntil ? Math.sin(now / 18) * 5 : 0;
  c.save();
  c.translate(p.x + shake, p.y);
  rr(c, 0, 0, p.w, p.h, 18); c.clip();
  const active = panelIdx === 0 ? NO_DIFFS : new Set(lv.diffs.map((d) => d.id));
  PAINTERS[lv.painter](c, (id) => active.has(id));
  // Hint glow on both panels
  if (s.hint && now < s.hint.until) {
    const pulse = 1 + Math.sin(now / 160) * 0.12;
    circ(c, s.hint.x, s.hint.y, 58 * pulse, 'rgba(255,217,77,0.20)');
    c.beginPath(); c.arc(s.hint.x, s.hint.y, 52 * pulse, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(255,217,77,0.95)'; c.lineWidth = 5;
    c.setLineDash([12, 9]); c.stroke(); c.setLineDash([]);
  }
  // Found rings on both panels
  for (const d of lv.diffs) {
    if (!s.found.has(d.id)) continue;
    const pulse = s.pulses.find((q) => q.x === d.x && q.y === d.y);
    const age = pulse ? now - pulse.t0 : 9999;
    if (age < 650) {
      c.beginPath(); c.arc(d.x, d.y, d.r + 8 + age / 14, 0, Math.PI * 2);
      c.strokeStyle = `rgba(80,255,170,${0.85 - age / 800})`; c.lineWidth = 6; c.stroke();
    }
    c.beginPath(); c.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    c.strokeStyle = '#ffffff'; c.lineWidth = 9; c.stroke();
    c.beginPath(); c.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    c.strokeStyle = '#17c964'; c.lineWidth = 5.5; c.stroke();
    const bx = d.x + d.r * 0.72, by = d.y - d.r * 0.72;
    circ(c, bx, by, 14, '#17c964');
    c.beginPath(); c.arc(bx, by, 14, 0, Math.PI * 2);
    c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke();
    text(c, '✓', bx, by + 1, 17, '#ffffff');
  }
  // Wrong-click X marks
  for (const w of s.wrongs) {
    if (w.panel !== panelIdx || now - w.t0 > 800) continue;
    const a = 1 - (now - w.t0) / 800;
    line(c, w.x - 16, w.y - 16, w.x + 16, w.y + 16, `rgba(255,70,80,${a})`, 8);
    line(c, w.x + 16, w.y - 16, w.x - 16, w.y + 16, `rgba(255,70,80,${a})`, 8);
  }
  // Keyboard magnifier crosshair
  if (s.cross.visible && s.cross.panel === panelIdx && !s.complete) {
    const { x, y } = s.cross;
    c.beginPath(); c.arc(x, y, 34, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 4; c.stroke();
    c.beginPath(); c.arc(x, y, 34, 0, Math.PI * 2);
    c.strokeStyle = '#7a4ae0'; c.lineWidth = 2; c.setLineDash([7, 6]); c.stroke(); c.setLineDash([]);
    line(c, x - 46, y, x - 22, y, '#fff', 4); line(c, x + 22, y, x + 46, y, '#fff', 4);
    line(c, x, y - 46, x, y - 22, '#fff', 4); line(c, x, y + 22, x, y + 46, '#fff', 4);
    circ(c, x, y, 4, '#ffcf3f');
  }
  // Sparkle particles
  for (const q of s.particles) {
    if (q.panel !== panelIdx) continue;
    const age = (now - q.t0) / 1000;
    if (age < 0 || age * 1000 > q.life) continue;
    const x = q.x + q.vx * age, y = q.y + q.vy * age + 130 * age * age;
    star(c, x, y, 7 * (1 - age), `hsla(${q.hue},95%,68%,${1 - age * 1.2})`);
  }
  c.restore();
  // Frame + label chip
  rr(c, p.x + shake, p.y, p.w, p.h, 18);
  c.strokeStyle = panelIdx ? '#ffcf3f' : '#8fd4f2'; c.lineWidth = 5; c.stroke();
  fillRR(c, p.x + 18 + shake, p.y - 17, 150, 34, 17, panelIdx ? '#ffcf3f' : '#8fd4f2');
  text(c, panelIdx ? '🔍 ALTERED' : '🖼 ORIGINAL', p.x + 93 + shake, p.y + 1, 17, '#241c38');
}

function header(c, s) {
  text(c, '✦ Twinlight', 40, 36, 40, '#ffffff', 'left', 800);
  text(c, 'Spot the Difference', 42, 66, 19, '#c9b8f2', 'left', 600);
  // Big counter, centre stage
  const lv = level(s), left = remaining(s);
  fillRR(c, 452, 12, 376, 62, 31, 'rgba(255,255,255,0.10)');
  c.strokeStyle = 'rgba(255,207,63,0.65)'; c.lineWidth = 2.5;
  rr(c, 452, 12, 376, 62, 31); c.stroke();
  text(c, `Found ${s.found.size} / ${lv.diffs.length}`, 578, 44, 36, '#ffffff', 'center', 800);
  fillRR(c, 706, 24, 104, 38, 19, left ? '#e5484d' : '#17c964');
  text(c, left ? `${left} left` : 'DONE!', 758, 44, 21, '#ffffff', 'center', 800);
  // Stats right
  text(c, `⏱ ${fmtTime(s.elapsed)}`, 900, 34, 27, '#ffe9a8', 'left', 800);
  text(c, `★ ${s.score}`, 1018, 34, 27, '#ffcf3f', 'left', 800);
  text(c, `✗ ${s.mistakes}   💡 ${s.hintsLeft}`, 1136, 34, 24, '#ffb0b8', 'left', 800);
  text(c, `${lv.name} — ${lv.blurb}`, 1240, 66, 16, '#c9b8f2', 'right', 600);
  // Level pills
  for (const pill of PILLS) {
    const active = pill.id === s.levelIdx;
    fillRR(c, pill.x, pill.y, pill.w, pill.h, 20, active ? '#7a4ae0' : 'rgba(255,255,255,0.09)');
    if (active) { rr(c, pill.x, pill.y, pill.w, pill.h, 20); c.strokeStyle = '#c9a8ff'; c.lineWidth = 2.5; c.stroke(); }
    text(c, pill.label, pill.x + pill.w / 2, pill.y + 21, 16.5, active ? '#fff' : '#d8cdf5');
    if (s.completedLevels.has(pill.id)) text(c, '✓', pill.x + pill.w - 16, pill.y + 21, 17, '#5cf2a8');
  }
  text(c, 'Click either picture where they disagree', 1240, 103, 17, '#a99ad0', 'right', 600);
}

function footer(c, s) {
  const col = s.messageKind === 'good' ? '#5cf2a8' : s.messageKind === 'bad' ? '#ff8a94' : '#ffe9a8';
  text(c, s.message, 40, 716, 24, col, 'left', 800);
  text(c, 'Mouse / touch: mark · Arrows+Enter: magnifier · H hint · R restart · 1–4 scene · M mute',
    40, 756, 17, '#a99ad0', 'left', 600);
  text(c, 'Wrong click −25 · Hint −30 · Find +100 · Fast finish = time bonus',
    40, 782, 15, '#7e72a8', 'left', 600);
  for (const b of BUTTONS) {
    const label = b.id === 'mute' ? (s.muted ? '🔇 Muted' : '🔊 Sound')
      : b.id === 'hint' ? `💡 Hint (${s.hintsLeft})` : b.label;
    const dim = b.id === 'hint' && s.hintsLeft <= 0;
    fillRR(c, b.x, b.y, b.w, b.h, 23, dim ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.13)');
    rr(c, b.x, b.y, b.w, b.h, 23);
    c.strokeStyle = dim ? 'rgba(255,255,255,0.15)' : 'rgba(255,207,63,0.55)'; c.lineWidth = 2; c.stroke();
    text(c, label, b.x + b.w / 2, b.y + 24, 19, dim ? '#8a80aa' : '#ffffff');
  }
}

function overlay(c, s) {
  c.fillStyle = 'rgba(20,14,40,0.45)'; c.fillRect(0, 0, 1280, 800);
  const x = 390, y = 238, w = 500, h = 330;
  fillRR(c, x, y, w, h, 28, 'rgba(36,28,64,0.94)');
  rr(c, x, y, w, h, 28); c.strokeStyle = '#ffcf3f'; c.lineWidth = 4; c.stroke();
  text(c, s.gameComplete ? '🏆 Every scene solved!' : '🎉 Scene complete!', 640, y + 52, 38, '#ffffff', 'center', 800);
  text(c, level(s).name, 640, y + 92, 21, '#c9b8f2');
  for (let i = 0; i < 3; i++)
    star(c, 580 + i * 60, y + 140, 26, i < s.stars ? '#ffcf3f' : 'rgba(255,255,255,0.18)');
  text(c, `⏱ ${fmtTime(s.elapsed)}    ✗ ${s.mistakes} mistakes    💡 ${s.hintsUsed} hints`,
    640, y + 192, 21, '#ffe9a8');
  text(c, `Scene score ${s.levelScore}  (time bonus +${s.bonus})   ·   Total ★ ${s.score}`,
    640, y + 228, 20, '#ffffff');
  fillRR(c, 520, y + 256, 240, 52, 26, '#17c964');
  text(c, s.levelIdx < 3 ? 'Next scene ▶' : 'Play again ▶', 640, y + 283, 23, '#ffffff', 'center', 800);
}

export function draw(c, s, now) {
  grad(c, 0, 0, 1280, 800, [[0, '#241c44'], [0.55, '#1c1738'], [1, '#14101f']]);
  for (let i = 0; i < 46; i++) {
    const x = (i * 173) % 1280, y = (i * 97) % 800;
    circ(c, x, y, i % 5 ? 1.6 : 2.6, 'rgba(220,205,255,0.35)');
  }
  header(c, s);
  panelScene(c, s, 0, now);
  panelScene(c, s, 1, now);
  footer(c, s);
  if (s.complete) overlay(c, s);
}
