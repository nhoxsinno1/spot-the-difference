// Deterministic screenshot states: ?shot=cover|market|garden|complete
import { level, startLevel, starsFor } from './gameState.js';

function preset(s, idx, foundCount, elapsed, score, mistakes, hintsLeft, message) {
  startLevel(s, idx);
  s.frozen = true;
  const diffs = level(s).diffs;
  for (let i = 0; i < foundCount; i++) s.found.add(diffs[i].id);
  s.elapsed = elapsed; s.score = score; s.levelScore = score;
  s.mistakes = mistakes; s.hintsLeft = hintsLeft; s.hintsUsed = 3 - hintsLeft;
  s.message = message; s.messageKind = 'good';
  s.cross.visible = false;
}

export function applyShot(s, name) {
  if (name === 'cover')
    preset(s, 1, 3, 74, 275, 1, 2, '✓ The painting lost its sun — 4 left');
  else if (name === 'market')
    preset(s, 2, 4, 96, 640, 2, 2, '✓ An awning changed colour — 5 left');
  else if (name === 'garden')
    preset(s, 3, 5, 132, 980, 1, 1, '✓ A glass pane caught the light — 7 left');
  else if (name === 'complete') {
    preset(s, 1, 7, 88, 845, 1, 2, 'Scene complete! +110 time bonus');
    s.complete = true; s.completedLevels.add(1);
    s.bonus = 110; s.stars = starsFor(s);
  } else return false;
  return true;
}
