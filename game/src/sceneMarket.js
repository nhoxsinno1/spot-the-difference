// Market Street: three stalls, bunting, balloons and a wandering cat.
import { circ, cloud, ell, fillRR, flower, grad, line, poly, text, windowPane } from './paintKit.js';

function stall(c, x, awningA, awningB, sign, signCol) {
  fillRR(c, x, 300, 8, 150, 3, '#6e4a2e'); fillRR(c, x + 142, 300, 8, 150, 3, '#6e4a2e');
  for (let i = 0; i < 6; i++)
    poly(c, [[x - 12 + i * 29, 252], [x + 17 + i * 29, 252], [x + 8 + i * 29, 212], [x - 4 + i * 29, 212]],
      i % 2 ? awningB : awningA);
  for (let i = 0; i < 6; i++) ell(c, x + 2 + i * 29, 254, 15, 8, i % 2 ? awningB : awningA);
  fillRR(c, x - 6, 402, 162, 16, 4, '#8a6238');
  fillRR(c, x + 2, 418, 146, 40, 3, '#a07444');
  for (let i = 0; i < 4; i++) line(c, x + 38 + i * 36, 420, x + 38 + i * 36, 456, '#7c5a30', 4);
  fillRR(c, x + 38, 262, 74, 30, 6, '#fff6e6');
  text(c, sign, x + 75, 278, 17, signCol);
}

export function paintMarket(c, on) {
  grad(c, 0, 0, 580, 330, [[0, '#7ec8f2'], [0.7, '#bfe8fa'], [1, '#e8f7e8']]);
  circ(c, 64, 58, 40, 'rgba(255,230,150,0.5)'); circ(c, 64, 58, 28, '#ffe98a');
  cloud(c, 180, 52, 0.9, 'rgba(255,255,255,0.92)');
  cloud(c, 470, 44, 0.8, 'rgba(255,255,255,0.9)');
  cloud(c, 330, 104, 0.6, 'rgba(255,255,255,0.75)');
  // Buildings
  const shops = [
    [0, 96, 128, '#f7c8a0', '#c96a4a'], [128, 72, 118, '#f2e3b8', '#a05263'],
    [246, 104, 108, '#c8e2f2', '#4a7aa8'], [354, 80, 112, '#f7d8d8', '#b03a48'],
    [466, 100, 114, '#d8ecd0', '#4a8a5a'],
  ];
  for (const [x, y, w, wall, roof] of shops) {
    fillRR(c, x, y, w, 340 - y, 3, wall);
    poly(c, [[x - 4, y], [x + w / 2, y - 34], [x + w + 4, y]], roof);
    for (let r2 = 0; r2 < 2; r2++) for (let i = 0; i < 2; i++) {
      const wx = x + 18 + i * (w - 58), wy = y + 22 + r2 * 62;
      const dark = on('window') && x === 466 && r2 === 0 && i === 0;
      windowPane(c, wx, wy, 30, 40, !dark && (i + r2) % 2 === 0, '#7c5a44');
      fillRR(c, wx - 3, wy + 42, 36, 7, 3, '#b03a48');
      flower(c, wx + 6, wy + 44, 4, '#ff8ab0'); flower(c, wx + 24, wy + 44, 4, '#ffd94d');
    }
  }
  // Bakery sign (difference: croissant becomes a star)
  fillRR(c, 58, 126, 76, 48, 8, '#fff6e6');
  c.strokeStyle = '#c96a4a'; c.lineWidth = 4; c.strokeRect(62, 130, 68, 40);
  text(c, on('sign') ? '★' : '🥐', 96, 146, 26, '#e07a3c');
  text(c, 'BAKERY', 96, 166, 11, '#8a5a3a');
  // Bunting (difference: middle flag missing)
  for (const [y0, sag] of [[38, 46], [96, 38]]) {
    c.beginPath(); c.moveTo(-6, y0); c.quadraticCurveTo(290, y0 + sag * 2, 586, y0 - 8);
    c.strokeStyle = '#5a4a6a'; c.lineWidth = 3; c.stroke();
    const cols = ['#e5484d', '#ffb36b', '#ffd94d', '#2fbf71', '#4aa3e0', '#9a6ae0', '#ff8ab0'];
    for (let i = 0; i < 13; i++) {
      if (on('bunting') && y0 === 38 && i === 6) continue;
      const t = (i + 0.5) / 13;
      const x = -6 + 592 * t, y = y0 + 2 * t * (1 - t) * sag * 2 - 8 * t * t;
      poly(c, [[x - 13, y], [x + 13, y - 2], [x, y + 26]], cols[i % 7]);
    }
  }
  // Street
  grad(c, 0, 452, 580, 88, [[0, '#c9b8a6'], [1, '#a89480']]);
  for (let i = 0; i < 8; i++) ell(c, 40 + i * 74, 486 + (i % 2) * 26, 32, 9, 'rgba(120,100,80,0.35)');
  line(c, 0, 452, 580, 452, '#8a7a66', 5);
  // Three stalls (difference: left awning recolours)
  stall(c, 28, on('awning') ? '#18b8a6' : '#e5484d', '#fff3e0', 'FRUIT', '#b03a48');
  stall(c, 215, '#4aa3e0', '#fff3e0', 'FLOWERS', '#2c5a8a');
  stall(c, 402, '#ffb36b', '#fff3e0', 'BREAD', '#a86a2c');
  // Fruit crates (difference: apples turn green)
  const apple = on('apples') ? '#7ed957' : '#e5484d';
  for (const [cx, col] of [[52, apple], [112, '#ffb36b'], [140, '#9a6ae0']]) {
    fillRR(c, cx - 26, 372, 52, 32, 3, '#8a6238');
    for (let i = 0; i < 4; i++) circ(c, cx - 16 + i * 11, 368, 8, col);
    for (let i = 0; i < 3; i++) circ(c, cx - 10 + i * 11, 356, 8, col);
    ell(c, cx, 346, 7, 4, '#3d9950', 0.5);
  }
  circ(c, 84, 330, 13, '#ffd94d'); circ(c, 108, 326, 12, '#ffd94d'); circ(c, 96, 312, 12, '#ffe98a');
  // Flower buckets (difference: tulips recolour)
  const tulip = on('flowers') ? '#4aa3e0' : '#ff5c8a';
  for (const [cx, col] of [[252, tulip], [300, '#ffd94d'], [348, '#9a6ae0']]) {
    poly(c, [[cx - 20, 404], [cx + 20, 404], [cx + 15, 362], [cx - 15, 362]], '#7a8a9a');
    for (let i = -2; i <= 2; i++) {
      line(c, cx + i * 6, 366, cx + i * 9, 338, '#3d9950', 3);
      flower(c, cx + i * 9, 330 - Math.abs(i) * -4, 7, col);
    }
  }
  // Bread (difference: a loaf vanishes)
  for (let i = 0; i < 4; i++) {
    if (on('bread') && i === 2) continue;
    const x = 424 + i * 38;
    ell(c, x, 386, 19, 13, '#d99a4e');
    line(c, x - 9, 380, x - 3, 388, '#b87a34', 3); line(c, x + 1, 379, x + 7, 387, '#b87a34', 3);
  }
  for (let i = 0; i < 3; i++) { ell(c, 446 + i * 40, 352, 17, 11, '#e8b06a'); }
  fillRR(c, 420, 362, 130, 8, 3, '#8a6238');
  // Balloons (difference: one pops)
  line(c, 530, 404, 516, 300, '#5a4a6a', 2); line(c, 530, 404, 544, 292, '#5a4a6a', 2);
  line(c, 530, 404, 530, 282, '#5a4a6a', 2);
  ell(c, 512, 278, 19, 24, '#e5484d'); ell(c, 548, 268, 19, 24, '#4aa3e0');
  if (!on('balloons')) ell(c, 530, 244, 20, 25, '#ffd94d');
  ell(c, 505, 268, 6, 10, 'rgba(255,255,255,0.55)', 0.4);
  ell(c, 541, 258, 6, 10, 'rgba(255,255,255,0.55)', 0.4);
  // Lamp posts + hanging baskets
  for (const x of [196, 386]) {
    line(c, x, 470, x, 330, '#33504a', 6);
    circ(c, x, 318, 13, '#fff2c2'); circ(c, x, 318, 22, 'rgba(255,240,180,0.35)');
    poly(c, [[x - 16, 306], [x + 16, 306], [x, 290]], '#33504a');
  }
  // Cat (difference: wanders off)
  if (!on('cat')) {
    ell(c, 372, 494, 30, 17, '#4a4a5e'); circ(c, 398, 480, 15, '#4a4a5e');
    poly(c, [[388, 470], [390, 456], [398, 468]], '#4a4a5e');
    poly(c, [[400, 466], [408, 454], [411, 470]], '#4a4a5e');
    circ(c, 394, 480, 2.6, '#ffd94d'); circ(c, 406, 480, 2.6, '#ffd94d');
    c.beginPath(); c.moveTo(344, 494); c.quadraticCurveTo(322, 484, 328, 462);
    c.strokeStyle = '#4a4a5e'; c.lineWidth = 8; c.lineCap = 'round'; c.stroke();
    ell(c, 384, 508, 11, 6, '#5e5e74'); ell(c, 406, 506, 10, 6, '#5e5e74');
  }
  // Ground crates, sacks, potted plants
  fillRR(c, 24, 478, 46, 40, 3, '#8a6238'); line(c, 24, 478, 70, 518, '#6b4a26', 4); line(c, 70, 478, 24, 518, '#6b4a26', 4);
  ell(c, 104, 500, 24, 20, '#c9a86a'); ell(c, 104, 482, 13, 8, '#b8945a');
  for (const x of [168, 452, 540]) {
    poly(c, [[x - 15, 518], [x + 15, 518], [x + 11, 492], [x - 11, 492]], '#c96a4a');
    flower(c, x - 8, 484, 6, '#ff8ab0'); flower(c, x + 8, 480, 6, '#ffd94d'); flower(c, x, 472, 6, '#ff5c8a');
    ell(c, x - 12, 492, 10, 5, '#3d9950', 0.6); ell(c, x + 12, 492, 10, 5, '#3d9950', -0.6);
  }
}
