// Cozy Cabin: firelit interior with window, clock, bookshelf and a cat.
import { circ, ell, fillRR, grad, line, poly, star, text } from './paintKit.js';

export function paintCabin(c, on) {
  grad(c, 0, 0, 580, 420, [[0, '#8a5a44'], [1, '#a06a4c']]);
  for (let i = 0; i < 9; i++) line(c, 0, 46 + i * 46, 580, 46 + i * 46, 'rgba(90,55,35,0.45)', 3);
  grad(c, 0, 420, 580, 120, [[0, '#6e4630'], [1, '#54331f']]);
  for (let i = 0; i < 12; i++) line(c, i * 52, 420, i * 52 - 26, 540, 'rgba(40,24,14,0.5)', 3);
  line(c, 0, 420, 580, 420, '#4c2f1e', 6);
  // Window with night sky (difference: moon moves)
  fillRR(c, 34, 44, 150, 196, 8, '#5a3a26');
  grad(c, 44, 54, 130, 176, [[0, '#1c2a52'], [1, '#3a4a7e']]);
  c.save(); c.beginPath(); c.rect(44, 54, 130, 176); c.clip();
  for (const [x, y] of [[62, 76], [140, 66], [158, 120], [70, 150], [120, 190], [58, 206]])
    star(c, x, y, 4, '#ffeec2');
  const mx = on('moon') ? 140 : 96, my = on('moon') ? 150 : 104;
  circ(c, mx, my, 30, 'rgba(255,240,200,0.25)');
  circ(c, mx, my, 21, '#f7ecc8'); circ(c, mx - 7, my - 5, 4, '#e2d2a8'); circ(c, mx + 6, my + 8, 3, '#e2d2a8');
  poly(c, [[44, 230], [44, 196], [96, 178], [140, 198], [174, 186], [174, 230]], '#eef2f8');
  for (const [x, y] of [[70, 120], [150, 170], [96, 84], [130, 130], [58, 180]])
    circ(c, x, y, 2.6, 'rgba(255,255,255,0.9)');
  c.restore();
  line(c, 109, 54, 109, 230, '#5a3a26', 7); line(c, 44, 142, 174, 142, '#5a3a26', 7);
  poly(c, [[30, 40], [58, 40], [50, 246], [30, 246]], '#b03a48');
  poly(c, [[188, 40], [160, 40], [168, 246], [188, 246]], '#b03a48');
  fillRR(c, 24, 34, 170, 10, 5, '#7c5a30');
  fillRR(c, 28, 240, 162, 12, 4, '#6e4a2e');
  // Plant on the sill
  poly(c, [[140, 240], [168, 240], [162, 218], [146, 218]], '#c96a4a');
  for (const [dx, dy, r] of [[-12, -16, 0.7], [0, -24, 0], [12, -16, -0.7], [-6, -28, 0.4], [7, -28, -0.4]])
    ell(c, 154 + dx, 216 + dy, 13, 6, '#3d9950', r);
  // Clock (difference: hands move)
  circ(c, 292, 96, 44, '#5a3a26'); circ(c, 292, 96, 37, '#f7ecd4');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circ(c, 292 + Math.sin(a) * 30, 96 - Math.cos(a) * 30, i % 3 ? 2 : 3.4, '#5a3a26');
  }
  const ha = on('clock') ? 2.6 : 5.2, ma = on('clock') ? 0.4 : 3.6;
  line(c, 292, 96, 292 + Math.sin(ha) * 19, 96 - Math.cos(ha) * 19, '#33304e', 5);
  line(c, 292, 96, 292 + Math.sin(ma) * 28, 96 - Math.cos(ma) * 28, '#b03a48', 4);
  circ(c, 292, 96, 4.5, '#33304e');
  // Painting (difference: sun disappears)
  fillRR(c, 382, 52, 124, 104, 5, '#7c5a30');
  grad(c, 390, 60, 108, 88, [[0, '#aee2f5'], [0.6, '#d8f2e2'], [1, '#8fd49a']]);
  if (!on('picture')) { circ(c, 438, 92, 17, '#ffd94d'); circ(c, 438, 92, 24, 'rgba(255,217,77,0.35)'); }
  poly(c, [[390, 148], [428, 104], [462, 148]], '#4a9e6a');
  poly(c, [[438, 148], [472, 112], [498, 148]], '#35855a');
  poly(c, [[390, 148], [498, 148], [498, 132], [390, 138]], '#67b877');
  circ(c, 414, 128, 9, '#2e7d46'); fillRR(c, 411, 132, 6, 12, 2, '#6b4530');
  // Bunting garland
  c.beginPath(); c.moveTo(196, 52); c.quadraticCurveTo(292, 96, 380, 48);
  c.strokeStyle = '#5a3a26'; c.lineWidth = 3; c.stroke();
  const cols = ['#e5484d', '#ffb36b', '#ffd94d', '#2fbf71', '#4aa3e0', '#9a6ae0'];
  for (let i = 0; i < 9; i++) {
    const t = (i + 0.5) / 9, x = 196 + 184 * t, y = 52 + 2 * t * (1 - t) * 44 - 4 * t;
    poly(c, [[x - 10, y], [x + 10, y], [x, y + 20]], cols[i % 6]);
  }
  // Bookshelf (difference: one book recolours)
  fillRR(c, 492, 176, 74, 212, 4, '#5a3a26');
  const bookCols = ['#e5484d', '#4aa3e0', '#ffd94d', '#2fbf71', '#9a6ae0', '#ff8a5c'];
  for (let s = 0; s < 3; s++) {
    const y = 196 + s * 64;
    fillRR(c, 498, y + 44, 62, 7, 2, '#7c5a30');
    for (let b = 0; b < 6; b++) {
      let col = bookCols[(b + s * 2) % 6];
      if (s === 0 && b === 3 && on('book')) col = '#18b8a6';
      const h = 36 + ((b * 7 + s * 3) % 9);
      fillRR(c, 501 + b * 10, y + 44 - h, 8, h, 2, col);
    }
  }
  circ(c, 529, 168, 11, '#c96a4a'); ell(c, 529, 152, 14, 7, '#3d9950', 0.3); ell(c, 518, 156, 11, 6, '#35955a', 0.8);
  // Fireplace (difference: flames shrink)
  fillRR(c, 376, 238, 104, 182, 6, '#8a4a42');
  for (let r2 = 0; r2 < 6; r2++) for (let b = 0; b < 3; b++)
    fillRR(c, 382 + b * 33 + (r2 % 2) * 14, 246 + r2 * 29, 28, 22, 3, r2 % 2 ? '#9a554c' : '#7e423c');
  fillRR(c, 364, 226, 128, 16, 4, '#6e4a2e');
  fillRR(c, 398, 300, 60, 104, 26, '#2c1a14');
  const fh = on('flame') ? 0.45 : 1;
  ell(c, 428, 392, 26, 12, 'rgba(255,140,60,0.5)');
  poly(c, [[404, 398], [428, 398 - 74 * fh], [452, 398]], '#ff8a3c');
  poly(c, [[414, 398], [428, 398 - 52 * fh], [444, 398]], '#ffb36b');
  poly(c, [[421, 398], [428, 398 - 30 * fh], [437, 398]], '#ffe9a8');
  fillRR(c, 402, 392, 52, 12, 6, '#54331f'); fillRR(c, 410, 380, 40, 11, 6, '#6e4630');
  circ(c, 392, 214, 8, '#ffd94d'); fillRR(c, 388, 196, 8, 12, 3, '#f4ead8');
  fillRR(c, 442, 200, 20, 26, 3, '#4aa3e0'); text(c, '♥', 452, 214, 15, '#fff');
  circ(c, 428, 352, 62, 'rgba(255,170,90,0.14)');
  // Armchair + cushion
  fillRR(c, 56, 300, 128, 118, 22, '#b03a48');
  fillRR(c, 44, 344, 34, 84, 16, '#9a3040'); fillRR(c, 162, 344, 34, 84, 16, '#9a3040');
  fillRR(c, 72, 386, 96, 40, 14, '#c24a58');
  fillRR(c, 88, 330, 52, 52, 12, '#ffd94d'); text(c, '✿', 114, 358, 26, '#e07a3c');
  fillRR(c, 60, 424, 14, 22, 4, '#54331f'); fillRR(c, 166, 424, 14, 22, 4, '#54331f');
  // Rug
  ell(c, 282, 478, 196, 46, '#7a3b5e'); ell(c, 282, 478, 168, 38, '#9a4a72');
  ell(c, 282, 478, 132, 29, '#c96a8a'); ell(c, 282, 478, 92, 20, '#e8a0b8');
  // Cat on rug (difference: patch disappears)
  ell(c, 196, 460, 44, 24, '#f2a65a');
  circ(c, 236, 444, 21, '#f2a65a');
  poly(c, [[222, 430], [224, 412], [236, 426]], '#f2a65a');
  poly(c, [[240, 424], [250, 410], [254, 428]], '#f2a65a');
  poly(c, [[225, 428], [226, 418], [233, 426]], '#f7c8c8');
  if (!on('cat')) ell(c, 182, 452, 20, 14, '#8a5a3a', -0.4);
  for (const dx of [-26, -8, 12]) line(c, 196 + dx, 440, 196 + dx, 456, '#d9822e', 5);
  circ(c, 230, 444, 3, '#33304e'); circ(c, 246, 444, 3, '#33304e');
  poly(c, [[235, 452], [241, 452], [238, 457]], '#e07a8a');
  c.beginPath(); c.moveTo(154, 462); c.quadraticCurveTo(126, 452, 132, 424);
  c.strokeStyle = '#f2a65a'; c.lineWidth = 11; c.lineCap = 'round'; c.stroke();
  line(c, 134, 436, 142, 442, '#d9822e', 6);
  ell(c, 214, 480, 16, 8, '#f7c98a'); ell(c, 248, 478, 15, 8, '#f7c98a');
  // Side table + mugs (difference: one mug vanishes) + lamp
  fillRR(c, 296, 438, 92, 12, 4, '#6e4a2e');
  fillRR(c, 306, 450, 10, 44, 3, '#54331f'); fillRR(c, 368, 450, 10, 44, 3, '#54331f');
  fillRR(c, 308, 414, 26, 24, 5, '#4aa3e0'); text(c, '★', 321, 427, 14, '#fff');
  if (!on('mug')) { fillRR(c, 344, 418, 24, 20, 5, '#e5484d'); text(c, '♥', 356, 429, 12, '#fff'); }
  line(c, 520, 494, 520, 400, '#33304e', 6);
  poly(c, [[492, 400], [548, 400], [534, 356], [506, 356]], '#ffd97a');
  circ(c, 520, 392, 40, 'rgba(255,214,110,0.25)');
  ell(c, 520, 498, 26, 7, '#33304e');
  // Floor cushions + yarn ball
  fillRR(c, 414, 466, 56, 30, 14, '#2f8f7a'); fillRR(c, 428, 442, 44, 28, 12, '#37a88c');
  circ(c, 96, 502, 15, '#9a6ae0');
  c.beginPath(); c.arc(96, 502, 15, 0.4, 2.6); c.strokeStyle = '#7a4ac0'; c.lineWidth = 3; c.stroke();
  c.beginPath(); c.moveTo(108, 512); c.quadraticCurveTo(140, 524, 168, 510);
  c.strokeStyle = '#9a6ae0'; c.lineWidth = 3; c.stroke();
}
