// Harbor at Dusk: gradient sky, lighthouse, sailboats, dock and gulls.
import { circ, cloud, ell, fillRR, grad, gull, line, poly, star, windowPane } from './paintKit.js';

export function paintHarbor(c, on) {
  grad(c, 0, 0, 580, 330, [[0, '#2b2a5e'], [0.45, '#7a3f74'], [0.78, '#e0665a'], [1, '#ffb36b']]);
  for (const [x, y] of [[40, 40], [180, 26], [420, 34], [540, 58], [262, 58], [70, 150]])
    star(c, x, y, 4, 'rgba(255,240,200,0.8)');
  // Sun (difference: shrinks in the altered panel)
  const sunR = on('sun') ? 22 : 36;
  circ(c, 118, 112, sunR + 22, 'rgba(255,180,90,0.30)');
  circ(c, 118, 112, sunR + 10, 'rgba(255,190,100,0.35)');
  circ(c, 118, 112, sunR, '#ffd98a');
  circ(c, 118, 112, sunR * 0.72, '#ffe9b0');
  cloud(c, 250, 96, 1.0, 'rgba(255,170,150,0.75)');
  cloud(c, 448, 66, 0.8, 'rgba(255,185,160,0.7)');
  cloud(c, 66, 196, 0.9, 'rgba(240,140,140,0.55)');
  cloud(c, 360, 150, 0.7, 'rgba(255,170,150,0.6)');
  // Gulls (difference: one flies away)
  gull(c, 286, 62, 0.9, '#2e2450'); gull(c, 392, 108, 0.75, '#2e2450');
  gull(c, 180, 176, 0.7, '#3a2c5c'); gull(c, 520, 130, 0.65, '#2e2450');
  if (!on('gull')) gull(c, 338, 84, 1.15, '#241c44');
  // Distant headland + harbour town silhouette
  poly(c, [[0, 330], [0, 286], [90, 262], [190, 282], [270, 330]], '#4a3060');
  for (const [x, y, w, h] of [[18, 268, 26, 34], [50, 258, 22, 44], [78, 270, 30, 32], [116, 262, 24, 40], [148, 274, 28, 28]]) {
    fillRR(c, x, y, w, h, 2, '#3a2650');
    poly(c, [[x - 3, y], [x + w / 2, y - 12], [x + w + 3, y]], '#2c1c40');
    fillRR(c, x + 6, y + 10, 6, 8, 1, '#ffd97a');
    fillRR(c, x + w - 12, y + 18, 6, 8, 1, '#ffca6a');
  }
  // Sea
  grad(c, 0, 330, 580, 210, [[0, '#e8876a'], [0.25, '#9a4f78'], [0.6, '#4a3a78'], [1, '#2c2a5e']]);
  for (let i = 0; i < 26; i++) {
    const y = 344 + i * 7.4, x = (i * 97) % 540 + 12, w = 26 + (i % 5) * 12;
    line(c, x, y, x + w, y, i % 3 ? 'rgba(255,200,150,0.35)' : 'rgba(255,230,190,0.55)', 3);
  }
  ell(c, 118, 392, 44, 8, 'rgba(255,200,120,0.5)');
  ell(c, 118, 424, 30, 6, 'rgba(255,200,120,0.4)');
  ell(c, 118, 452, 20, 5, 'rgba(255,200,120,0.35)');
  // Rocks + lighthouse (difference: stripes turn teal)
  poly(c, [[428, 372], [462, 322], [522, 314], [566, 344], [580, 380], [580, 420], [440, 414]], '#3c2c54');
  poly(c, [[452, 356], [492, 330], [536, 352], [520, 386], [466, 388]], '#4c3868');
  const stripe = on('lighthouse') ? '#1f9e9a' : '#e5484d';
  poly(c, [[472, 330], [478, 196], [508, 196], [514, 330]], '#f4ead8');
  poly(c, [[476, 292], [477.5, 262], [508.5, 262], [510, 292]], stripe);
  poly(c, [[478.5, 230], [479.5, 204], [506.5, 204], [507.5, 230]], stripe);
  fillRR(c, 470, 186, 46, 12, 3, '#33304e');
  fillRR(c, 480, 158, 26, 28, 3, '#ffd97a');
  circ(c, 493, 172, 26, 'rgba(255,220,130,0.35)');
  poly(c, [[476, 158], [493, 138], [510, 158]], '#33304e');
  windowPane(c, 487, 276, 12, 16, true, '#33304e');
  fillRR(c, 486, 304, 14, 26, 6, '#5a4030');
  poly(c, [[480, 172], [330, 128], [336, 196]], 'rgba(255,226,150,0.16)');
  // Big sailboat (difference: pennant flag vanishes)
  line(c, 216, 318, 216, 428, '#4a3226', 5);
  poly(c, [[222, 330], [222, 420], [282, 420]], '#fff3e0');
  poly(c, [[210, 340], [210, 420], [158, 420]], '#ffb36b');
  poly(c, [[222, 330], [282, 420], [222, 420]], 'rgba(230,120,90,0.35)');
  if (!on('sailflag')) poly(c, [[216, 318], [248, 326], [216, 336]], '#e5484d');
  poly(c, [[150, 428], [292, 428], [268, 458], [176, 458]], '#7a3b4e');
  fillRR(c, 150, 422, 142, 9, 4, '#a05263');
  circ(c, 196, 444, 6, '#ffd97a'); circ(c, 226, 444, 6, '#ffd97a'); circ(c, 256, 444, 6, '#ffd97a');
  ell(c, 221, 470, 74, 7, 'rgba(20,16,50,0.35)');
  // Small boat
  line(c, 84, 398, 84, 462, '#4a3226', 4);
  poly(c, [[89, 406], [89, 458], [128, 458]], '#ffe9c9');
  poly(c, [[79, 414], [79, 458], [48, 458]], '#7ec8c0');
  poly(c, [[40, 462], [136, 462], [120, 482], [58, 482]], '#33506e');
  // Buoy (difference: colour change)
  const buoy = on('buoy') ? '#2fbf71' : '#e5484d';
  ell(c, 428, 468, 30, 6, 'rgba(20,16,50,0.35)');
  poly(c, [[410, 462], [446, 462], [438, 436], [418, 436]], buoy);
  fillRR(c, 412, 446, 32, 8, 3, '#f4ead8');
  circ(c, 428, 430, 7, '#ffd97a');
  circ(c, 428, 430, 14, 'rgba(255,220,130,0.3)');
  // Foreground dock
  poly(c, [[0, 540], [0, 496], [330, 496], [392, 540]], '#4a3226');
  for (let i = 0; i < 7; i++) line(c, 8 + i * 52, 500, 34 + i * 52, 538, '#38261c', 4);
  line(c, 0, 497, 332, 497, '#6b4a34', 5);
  for (const x of [36, 150, 268]) { fillRR(c, x, 468, 12, 34, 3, '#5a4030'); circ(c, x + 6, 466, 8, '#6b4a34'); }
  // Crates, barrel, lantern, rope, cat silhouette on dock
  fillRR(c, 250, 452, 44, 44, 3, '#8a6238'); line(c, 250, 452, 294, 496, '#6b4a26', 4); line(c, 294, 452, 250, 496, '#6b4a26', 4);
  fillRR(c, 262, 420, 34, 34, 3, '#a07444'); line(c, 262, 420, 296, 454, '#7c5a30', 3);
  ell(c, 196, 470, 18, 24, '#7a4a30'); line(c, 179, 458, 213, 458, '#54331f', 4); line(c, 179, 482, 213, 482, '#54331f', 4);
  line(c, 96, 496, 96, 430, '#33304e', 5);
  fillRR(c, 84, 404, 24, 28, 4, '#33304e'); fillRR(c, 88, 408, 16, 20, 3, '#ffd97a');
  circ(c, 96, 418, 30, 'rgba(255,214,110,0.28)');
  c.beginPath(); c.arc(330, 512, 16, 0, Math.PI * 2); c.strokeStyle = '#c9a86a'; c.lineWidth = 5; c.stroke();
  c.beginPath(); c.arc(330, 512, 8, 0, Math.PI * 2); c.stroke();
  ell(c, 130, 492, 17, 10, '#241c38'); circ(c, 146, 482, 9, '#241c38');
  poly(c, [[140, 476], [142, 466], [148, 474]], '#241c38');
  poly(c, [[148, 474], [154, 466], [155, 476]], '#241c38');
  c.beginPath(); c.moveTo(114, 490); c.quadraticCurveTo(98, 478, 104, 462);
  c.strokeStyle = '#241c38'; c.lineWidth = 6; c.lineCap = 'round'; c.stroke();
}
