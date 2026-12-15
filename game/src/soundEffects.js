// Synthesised WebAudio sounds — no audio files, created on first use.

let ctx = null;
function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = audio(); if (!ac) return;
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.value = freq;
  const t = ac.currentTime + at;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ac.destination);
  o.start(t); o.stop(t + dur + 0.05);
}

export function playSound(kind, muted) {
  if (muted) return;
  try {
    if (kind === 'found') { tone(880, 0, 0.22); tone(1318, 0.09, 0.3); tone(1760, 0.18, 0.34, 'sine', 0.1); }
    else if (kind === 'wrong') { tone(196, 0, 0.24, 'triangle', 0.18); tone(147, 0.1, 0.3, 'triangle', 0.16); }
    else if (kind === 'hint') { tone(1175, 0, 0.2, 'sine', 0.1); tone(1568, 0.12, 0.26, 'sine', 0.1); }
    else if (kind === 'complete') {
      [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.13, 0.42, 'sine', 0.15));
    } else if (kind === 'click') tone(660, 0, 0.09, 'sine', 0.08);
  } catch { /* sound is decoration; never break the game */ }
}
