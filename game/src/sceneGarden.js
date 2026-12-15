// Botanical Garden: glasshouse, fountain, flower beds and a gnome.
import { circ, cloud, ell, fillRR, flower, grad, leaf, line, poly, text, tree } from './paintKit.js';

function bed(c, x, y, w, cols) {
  ell(c, x + w / 2, y + 16, w / 2, 22, '#5a4632');
  ell(c, x + w / 2, y + 12, w / 2 - 6, 18, '#3d7a44');
  for (let i = 0; i < 9; i++) {
    const fx = x + 14 + i * ((w - 28) / 8), fy = y + 2 + ((i * 13) % 18);
    line(c, fx, fy + 12, fx, fy + 2, '#2e7d46', 3);
    flower(c, fx, fy, 6.5, cols[i % cols.length]);
  }
}

export function paintGarden(c, on) {
  grad(c, 0, 0, 580, 300, [[0, '#8fd4f2'], [0.75, '#cdeffb'], [1, '#eafbe8']]);
  circ(c, 536, 52, 38, 'rgba(255,232,150,0.55)'); circ(c, 536, 52, 26, '#ffe98a');
  cloud(c, 120, 48, 0.85, 'rgba(255,255,255,0.92)');
  cloud(c, 400, 66, 0.7, 'rgba(255,255,255,0.88)');
  // Butterfly (difference: flutters away)
  if (!on('butterfly')) {
    ell(c, 80, 90, 14, 9, '#9a6ae0', -0.6); ell(c, 104, 90, 14, 9, '#b88af0', 0.6);
    ell(c, 82, 104, 11, 7, '#7a4ac0', 0.5); ell(c, 102, 104, 11, 7, '#9a6ae0', -0.5);
    ell(c, 92, 98, 4, 13, '#33304e');
    line(c, 92, 86, 82, 74, '#33304e', 2); line(c, 92, 86, 102, 74, '#33304e', 2);
  }
  ell(c, 196, 128, 12, 8, '#ff8ab0', -0.6); ell(c, 216, 128, 12, 8, '#ffb0c8', 0.6);
  ell(c, 206, 134, 3.5, 10, '#33304e');
  // Back trees (difference: apples ripen in the right tree)
  tree(c, 52, 268, 1.15); tree(c, 168, 244, 0.85, ['#35955a', '#43b06a', '#57c47e']);
  tree(c, 500, 262, 1.2);
  if (on('treetop'))
    for (const [x, y] of [[472, 150], [500, 132], [528, 152], [486, 178], [516, 182], [500, 104]])
      circ(c, x, y, 7, '#e5484d');
  // Glasshouse
  fillRR(c, 196, 196, 188, 128, 6, '#dff2f2');
  poly(c, [[190, 200], [290, 104], [390, 200]], '#cdeef5');
  c.save(); c.beginPath(); c.rect(196, 104, 188, 220); c.clip();
  for (let i = 0; i < 7; i++) line(c, 196 + i * 31, 324, 196 + i * 31, 110, 'rgba(90,140,150,0.65)', 4);
  for (let i = 0; i < 5; i++) line(c, 190, 150 + i * 42, 390, 150 + i * 42, 'rgba(90,140,150,0.5)', 4);
  // Plants inside
  for (const x of [226, 262, 318, 354]) {
    ell(c, x, 282, 22, 34, 'rgba(53,149,90,0.75)');
    ell(c, x - 12, 300, 15, 22, 'rgba(67,176,106,0.8)');
    flower(c, x + 6, 262, 6, '#ff8ab0');
  }
  // Glass pane glint (difference)
  if (on('glasspane')) poly(c, [[258, 244], [290, 180], [322, 244], [300, 244], [290, 214], [278, 244]], 'rgba(255,255,255,0.75)');
  c.restore();
  c.beginPath(); c.moveTo(190, 200); c.lineTo(290, 104); c.lineTo(390, 200);
  c.strokeStyle = '#5a8a96'; c.lineWidth = 6; c.stroke();
  fillRR(c, 190, 196, 200, 10, 4, '#5a8a96');
  fillRR(c, 266, 248, 48, 76, 20, '#8fd4e8');
  c.strokeStyle = '#5a8a96'; c.lineWidth = 4; c.strokeRect(266, 248, 48, 76);
  circ(c, 306, 288, 4, '#5a8a96');
  // Dome flag (difference: colour)
  line(c, 290, 104, 290, 66, '#5a8a96', 4);
  poly(c, [[290, 66], [322, 74], [290, 84]], on('domeflag') ? '#4aa3e0' : '#e5484d');
  circ(c, 290, 62, 5, '#ffd94d');
  // Lawn + path
  grad(c, 0, 324, 580, 216, [[0, '#67c46e'], [1, '#3d9950']]);
  for (let i = 0; i < 40; i++) {
    const x = (i * 83) % 570 + 5, y = 336 + ((i * 47) % 192);
    line(c, x, y, x - 3, y - 9, 'rgba(30,110,55,0.6)', 2.5);
    line(c, x + 5, y, x + 8, y - 8, 'rgba(30,110,55,0.6)', 2.5);
  }
  poly(c, [[258, 324], [322, 324], [368, 540], [212, 540]], '#e8dcc0');
  for (let i = 0; i < 5; i++) ell(c, 290, 356 + i * 42, 34 + i * 7, 11, '#d8c8a8');
  // Rose arch left (difference: roses turn white)
  c.beginPath(); c.arc(116, 306, 62, Math.PI, 0); c.strokeStyle = '#6e4a2e'; c.lineWidth = 7; c.stroke();
  line(c, 54, 306, 54, 392, '#6e4a2e', 7); line(c, 178, 306, 178, 392, '#6e4a2e', 7);
  const rose = on('rosearch') ? '#ffffff' : '#e5484d';
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI - (i / 8) * Math.PI;
    const x = 116 + Math.cos(a) * 62, y = 306 - Math.sin(a) * 62;
    circ(c, x, y, 13, '#35955a'); flower(c, x, y, 7, rose, '#ffd94d');
  }
  for (const y of [330, 362]) { flower(c, 54, y, 7, rose); flower(c, 178, y, 7, rose); }
  // Sunflowers right (difference: one turns away)
  for (const [x, h] of [[446, 96], [478, 118], [512, 88]]) {
    line(c, x, 372, x, 372 - h, '#2e7d46', 6);
    leaf(c, x - 14, 372 - h * 0.45, 1.3, '#35955a', 0.5);
    leaf(c, x + 14, 372 - h * 0.65, 1.3, '#43b06a', -0.5);
    const turned = on('sunflower') && x === 478;
    if (turned) { circ(c, x, 372 - h, 17, '#3d7a44'); circ(c, x, 372 - h, 11, '#35955a'); }
    else {
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ell(c, x + Math.cos(a) * 17, 372 - h + Math.sin(a) * 17, 11, 5.5, '#ffd94d', a);
      }
      circ(c, x, 372 - h, 13, '#7a4a26'); circ(c, x, 372 - h, 8, '#5e3a1e');
    }
  }
  // Fountain (difference: spray grows)
  ell(c, 290, 402, 74, 20, '#9ad4e8'); ell(c, 290, 396, 74, 20, '#bdeaf8');
  ell(c, 290, 396, 58, 14, '#8fd4f2');
  fillRR(c, 282, 344, 16, 48, 5, '#a8b8c0');
  ell(c, 290, 346, 34, 10, '#c4d4dc'); ell(c, 290, 343, 28, 8, '#a8d8f0');
  const spray = on('fountain') ? 1.55 : 1;
  for (const dx of [-34, -18, 0, 18, 34]) {
    c.beginPath(); c.moveTo(290, 330);
    c.quadraticCurveTo(290 + dx * 0.7, 330 - 44 * spray, 290 + dx * 1.5, 392);
    c.strokeStyle = 'rgba(140,210,245,0.85)'; c.lineWidth = 4; c.stroke();
  }
  circ(c, 290, 326, 7, '#dff4fc');
  for (const [x, y] of [[244, 388], [336, 388], [262, 404], [320, 404]]) circ(c, x, y, 4, '#ffffff');
  // Bench (difference: book appears)
  fillRR(c, 52, 392, 104, 10, 4, '#8a6238'); fillRR(c, 52, 410, 104, 10, 4, '#8a6238');
  fillRR(c, 52, 430, 104, 10, 4, '#a07444');
  fillRR(c, 58, 440, 10, 26, 3, '#5e4632'); fillRR(c, 140, 440, 10, 26, 3, '#5e4632');
  if (on('benchbook')) {
    fillRR(c, 88, 414, 34, 14, 3, '#b03a48'); fillRR(c, 92, 417, 26, 8, 2, '#fff6e6');
    line(c, 105, 417, 105, 425, '#d8c8a8', 2);
  }
  // Flower beds (difference: left tulips recolour)
  bed(c, 120, 446, 152, on('tulips') ? ['#9a6ae0', '#b88af0', '#7a4ac0'] : ['#ff5c8a', '#ff8ab0', '#e5484d']);
  bed(c, 316, 446, 120, ['#ffd94d', '#ffb36b', '#fff3e0']);
  bed(c, 24, 492, 110, ['#4aa3e0', '#8fd4f2', '#ffffff']);
  // Gnome (difference: hat vanishes)
  ell(c, 408, 478, 17, 20, '#4aa3e0');
  circ(c, 408, 452, 13, '#f7c8a0');
  ell(c, 408, 466, 12, 13, '#f4f4f4');
  circ(c, 408, 456, 4.5, '#e8a888');
  circ(c, 402, 449, 2.4, '#33304e'); circ(c, 414, 449, 2.4, '#33304e');
  if (!on('gnome')) poly(c, [[392, 444], [424, 444], [408, 402]], '#e5484d');
  fillRR(c, 390, 492, 14, 9, 4, '#33304e'); fillRR(c, 412, 492, 14, 9, 4, '#33304e');
  // Pond (difference: lily blooms)
  ell(c, 500, 492, 66, 30, '#7ec8e8'); ell(c, 500, 488, 56, 24, '#a8e0f5');
  ell(c, 472, 492, 15, 7, '#43b06a'); ell(c, 528, 482, 13, 6, '#35955a');
  if (on('pond')) flower(c, 500, 478, 9, '#ff8ab0', '#ffd94d');
  line(c, 448, 478, 478, 478, 'rgba(255,255,255,0.7)', 3);
  line(c, 512, 502, 544, 502, 'rgba(255,255,255,0.7)', 3);
  // Watering can (difference: it moves)
  const canX = on('wateringcan') ? 96 : 62;
  fillRR(c, canX - 16, 492, 34, 26, 6, '#e07a3c');
  poly(c, [[canX + 16, 498], [canX + 38, 486], [canX + 42, 494], [canX + 18, 508]], '#c96a4a');
  c.beginPath(); c.arc(canX - 2, 492, 13, Math.PI, 0);
  c.strokeStyle = '#c96a4a'; c.lineWidth = 5; c.stroke();
  // Sign + bees
  fillRR(c, 196, 386, 8, 40, 3, '#6e4a2e');
  fillRR(c, 164, 362, 72, 28, 6, '#fff6e6'); text(c, 'GARDEN', 200, 377, 14, '#2e7d46');
  for (const [x, y] of [[150, 420], [386, 300]]) {
    ell(c, x, y, 9, 7, '#ffd94d'); line(c, x - 3, y - 6, x - 3, y + 6, '#33304e', 4);
    line(c, x + 3, y - 6, x + 3, y + 6, '#33304e', 4);
    ell(c, x, y - 10, 8, 5, 'rgba(255,255,255,0.8)', -0.4);
  }
}
