// Game state: levels, scoring, timer, hints and marking logic.
import { LEVELS } from './differences.js';

export const VIEW = { w: 1280, h: 800 };
export const PANELS = [
  { x: 40, y: 142, w: 580, h: 540, label: 'ORIGINAL' },
  { x: 660, y: 142, w: 580, h: 540, label: 'ALTERED' },
];
export const BUTTONS = [
  { id: 'hint', x: 872, y: 700, w: 150, h: 46, label: '💡 Hint' },
  { id: 'restart', x: 1034, y: 700, w: 104, h: 46, label: '↻ Restart' },
  { id: 'mute', x: 1150, y: 700, w: 90, h: 46, label: '🔊 Sound' },
];
export const PILLS = LEVELS.map((lv, i) => ({
  id: i, x: 40 + i * 196, y: 82, w: 184, h: 40,
  label: `${i + 1}. ${lv.name} · ${lv.diffs.length}`,
}));

export function createState() {
  const s = {
    levelIdx: 0, found: new Set(), mistakes: 0, hintsLeft: 3, hintsUsed: 0,
    score: 0, levelScore: 0, elapsed: 0, complete: false, gameComplete: false,
    message: '', messageKind: 'info', particles: [], pulses: [], wrongs: [],
    hint: null, shakeUntil: 0, cross: { panel: 1, x: 290, y: 270, visible: false },
    muted: false, frozen: false, stars: 0, bonus: 0, completedLevels: new Set(),
  };
  startLevel(s, 0);
  return s;
}

export function level(s) { return LEVELS[s.levelIdx]; }
export function remaining(s) { return level(s).diffs.length - s.found.size; }

export function startLevel(s, idx) {
  s.levelIdx = idx;
  s.found = new Set(); s.mistakes = 0; s.hintsLeft = 3; s.hintsUsed = 0;
  s.levelScore = 0; s.elapsed = 0; s.complete = false; s.gameComplete = false;
  s.particles = []; s.pulses = []; s.wrongs = []; s.hint = null; s.stars = 0; s.bonus = 0;
  s.message = `${level(s).name} — find ${level(s).diffs.length} differences!`;
  s.messageKind = 'info';
}

export function starsFor(s) {
  const lv = level(s);
  if (s.mistakes <= 1 && s.hintsUsed === 0 && s.elapsed <= lv.par) return 3;
  if (s.mistakes <= 4 && s.hintsUsed <= 2) return 2;
  return 1;
}

// Mark a point (panel coordinates) on either panel. Returns 'found'|'wrong'|'done'.
export function markAt(s, panel, x, y, now) {
  if (s.complete) return 'done';
  const hit = level(s).diffs.find(
    (d) => !s.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 6);
  if (hit) {
    s.found.add(hit.id);
    s.levelScore += 100; s.score += 100;
    s.pulses.push({ x: hit.x, y: hit.y, t0: now });
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2, v = 40 + (i % 5) * 22;
      s.particles.push({
        panel, x: hit.x, y: hit.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 30,
        t0: now, life: 750, hue: [45, 140, 190, 320][i % 4],
      });
    }
    s.hint = null;
    if (remaining(s) === 0) {
      s.complete = true;
      s.completedLevels.add(s.levelIdx);
      s.bonus = Math.max(0, Math.round((level(s).par - s.elapsed) * 5));
      s.levelScore += s.bonus; s.score += s.bonus;
      s.stars = starsFor(s);
      s.gameComplete = s.completedLevels.size === LEVELS.length;
      s.message = `Scene complete! +${s.bonus} time bonus`;
      s.messageKind = 'good';
      return 'complete';
    }
    s.message = `✓ ${hit.label} — ${remaining(s)} left`;
    s.messageKind = 'good';
    return 'found';
  }
  s.mistakes++;
  s.levelScore = Math.max(0, s.levelScore - 25);
  s.score = Math.max(0, s.score - 25);
  s.wrongs.push({ panel, x, y, t0: now });
  s.shakeUntil = now + 320;
  s.message = '✗ Not there — keep looking!';
  s.messageKind = 'bad';
  return 'wrong';
}

export function useHint(s, now) {
  if (s.complete || s.hintsLeft <= 0) {
    s.message = s.hintsLeft <= 0 ? 'No hints left in this scene' : s.message;
    s.messageKind = 'bad';
    return false;
  }
  const open = level(s).diffs.filter((d) => !s.found.has(d.id));
  if (!open.length) return false;
  const d = open[Math.floor(Math.random() * open.length)];
  s.hintsLeft--; s.hintsUsed++;
  s.levelScore = Math.max(0, s.levelScore - 30);
  s.score = Math.max(0, s.score - 30);
  s.hint = { x: d.x, y: d.y, t0: now, until: now + 2600 };
  s.message = '💡 Look inside the glowing circle…';
  s.messageKind = 'info';
  return true;
}

export function fmtTime(sec) {
  const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}
