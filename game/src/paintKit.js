// Small canvas helpers shared by the four scene painters.

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}
export function fillRR(c, x, y, w, h, r, color) {
  rr(c, x, y, w, h, r); c.fillStyle = color; c.fill();
}
export function circ(c, x, y, r, color) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = color; c.fill();
}
export function ell(c, x, y, rx, ry, color, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  c.fillStyle = color; c.fill();
}
export function poly(c, pts, color) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fillStyle = color; c.fill();
}
export function line(c, x1, y1, x2, y2, color, w = 3) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = color; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
}
export function grad(c, x, y, w, h, stops) {
  const g = c.createLinearGradient(x, y, x, y + h);
  for (const [o, col] of stops) g.addColorStop(o, col);
  c.fillStyle = g; c.fillRect(x, y, w, h);
}
export function cloud(c, x, y, s, color) {
  ell(c, x, y, 34 * s, 15 * s, color);
  ell(c, x - 24 * s, y + 5 * s, 24 * s, 12 * s, color);
  ell(c, x + 26 * s, y + 5 * s, 26 * s, 12 * s, color);
  ell(c, x + 2 * s, y - 9 * s, 24 * s, 14 * s, color);
}
export function gull(c, x, y, s, color) {
  c.beginPath();
  c.moveTo(x - 16 * s, y); c.quadraticCurveTo(x - 6 * s, y - 9 * s, x, y);
  c.quadraticCurveTo(x + 6 * s, y - 9 * s, x + 16 * s, y);
  c.strokeStyle = color; c.lineWidth = 3 * s; c.lineCap = 'round'; c.stroke();
}
export function star(c, x, y, r, color) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fillStyle = color; c.fill();
}
export function flower(c, x, y, r, petal, center = '#ffd94d') {
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ell(c, x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.85, r * 0.55, petal, a);
  }
  circ(c, x, y, r * 0.55, center);
}
export function leaf(c, x, y, s, color, rot = 0) {
  ell(c, x, y, 10 * s, 4.5 * s, color, rot);
}
export function tree(c, x, y, s, greens = ['#2e7d46', '#35955a', '#43b06a']) {
  fillRR(c, x - 5 * s, y - 46 * s, 10 * s, 50 * s, 4 * s, '#6b4530');
  circ(c, x, y - 78 * s, 36 * s, greens[0]);
  circ(c, x - 28 * s, y - 56 * s, 26 * s, greens[1]);
  circ(c, x + 28 * s, y - 56 * s, 26 * s, greens[1]);
  circ(c, x - 12 * s, y - 92 * s, 22 * s, greens[2]);
  circ(c, x + 16 * s, y - 88 * s, 20 * s, greens[2]);
}
export function windowPane(c, x, y, w, h, lit, frame = '#5a4030') {
  fillRR(c, x - 3, y - 3, w + 6, h + 6, 4, frame);
  fillRR(c, x, y, w, h, 2, lit ? '#ffd97a' : '#33455e');
  line(c, x + w / 2, y, x + w / 2, y + h, frame, 3);
  line(c, x, y + h / 2, x + w, y + h / 2, frame, 3);
  if (lit) { circ(c, x + w / 2, y + h / 2, Math.min(w, h) * 0.55, 'rgba(255,214,110,0.25)'); }
}
export function text(c, str, x, y, size, color, align = 'center', weight = 700) {
  c.font = `${weight} ${size}px "Segoe UI", system-ui, sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = color;
  c.fillText(str, x, y);
}
