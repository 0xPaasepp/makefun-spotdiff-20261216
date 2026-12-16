// Procedural conservatory painter. Both panels run the same drawing
// code; the right panel flips seven small details (see levels.js).
function rng(seed) { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }
function circ(c, x, y, r, fill) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = fill; c.fill(); }
function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); c.fillStyle = fill; c.fill();
}
function leaf(c, x, y, len, ang, fill) {
  c.save(); c.translate(x, y); c.rotate(ang);
  c.beginPath(); c.moveTo(0, 0);
  c.quadraticCurveTo(len * 0.5, -len * 0.34, len, 0);
  c.quadraticCurveTo(len * 0.5, len * 0.34, 0, 0);
  c.fillStyle = fill; c.fill();
  c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 1.4;
  c.beginPath(); c.moveTo(2, 0); c.lineTo(len - 3, 0); c.stroke(); c.restore();
}
function plant(c, x, y, s, L, seed) {
  const r = rng(seed);
  for (let i = 0; i < 11; i++) {
    const a = -Math.PI / 2 + (r() - 0.5) * 1.9;
    leaf(c, x, y, s * (0.55 + r() * 0.75), a, L.leaf[i % 3]);
  }
  ell(c, x, y + 4, s * 0.34, s * 0.2, L.leaf[0]);
}
function pot(c, x, y, s, L, stripe) {
  c.beginPath();
  c.moveTo(x - s, y - s * 0.55); c.lineTo(x + s, y - s * 0.55);
  c.lineTo(x + s * 0.72, y + s * 0.62); c.lineTo(x - s * 0.72, y + s * 0.62);
  c.closePath(); c.fillStyle = '#b56545'; c.fill();
  c.fillStyle = '#8f4a32'; c.fillRect(x - s * 1.06, y - s * 0.72, s * 2.12, s * 0.24);
  if (stripe) { c.fillStyle = '#ffe3ae'; c.fillRect(x - s * 0.86, y - s * 0.08, s * 1.72, s * 0.2); }
}
function bloomCluster(c, x, y, colour, L) {
  plant(c, x, y + 26, 54, L, 991);
  const offs = [[0, -18], [-26, 2], [26, 0], [-12, -38], [16, -36], [0, 12]];
  for (const [dx, dy] of offs) {
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      ell(c, x + dx + Math.cos(a) * 9, y + dy + Math.sin(a) * 9, 9, 6, colour, a);
    }
    circ(c, x + dx, y + dy, 5, '#fff3b0');
  }
}
function lantern(c, x, y, lit, L, t) {
  c.strokeStyle = 'rgba(20,30,40,.75)'; c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(x, 0); c.lineTo(x, y - 34); c.stroke();
  if (lit) {
    const g = c.createRadialGradient(x, y, 4, x, y, 74);
    g.addColorStop(0, 'rgba(255,217,138,.85)'); g.addColorStop(1, 'rgba(255,217,138,0)');
    circ(c, x, y, 74, g);
  }
  ell(c, x, y, 25, 32, lit ? L.glow : '#5a6a72');
  c.strokeStyle = '#31424c'; c.lineWidth = 2.6;
  for (const dx of [-16, -8, 0, 8, 16]) {
    c.beginPath(); c.moveTo(x + dx * 0.55, y - 31);
    c.quadraticCurveTo(x + dx * 1.35, y, x + dx * 0.55, y + 31); c.stroke();
  }
  c.fillStyle = '#31424c'; c.fillRect(x - 13, y - 39, 26, 8); c.fillRect(x - 13, y + 31, 26, 8);
  if (lit) circ(c, x + Math.sin(t * 7 + x) * 2, y + 2, 6, '#fff8dc');
}
function moon(c, x, y, full) {
  const g = c.createRadialGradient(x, y, 8, x, y, 86);
  g.addColorStop(0, 'rgba(255,244,190,.75)'); g.addColorStop(1, 'rgba(255,244,190,0)');
  circ(c, x, y, 86, g);
  circ(c, x, y, 31, '#fff0b8');
  circ(c, x - 11, y - 7, 5, '#ecd894'); circ(c, x + 9, y + 13, 4, '#ecd894'); circ(c, x + 15, y - 15, 3.4, '#ecd894');
  if (!full) circ(c, x + 17, y - 8, 27, 'rgba(24,54,84,.92)');
}
function clock(c, x, y, jumped, L) {
  circ(c, x, y, 34, '#5d4632'); circ(c, x, y, 29, '#fdf3d8');
  c.fillStyle = '#5d4632'; c.font = 'bold 11px Georgia'; c.textAlign = 'center';
  c.fillText('12', x, y - 16); c.fillText('6', x, y + 24); c.fillText('3', x + 20, y + 4); c.fillText('9', x - 20, y + 4);
  const hour = jumped ? 11.1 : 7.2, min = jumped ? 0.9 : 3.6;
  c.strokeStyle = '#31424c'; c.lineCap = 'round';
  c.lineWidth = 4.4; c.beginPath(); c.moveTo(x, y);
  c.lineTo(x + Math.sin(hour / 12 * 6.283) * 15, y - Math.cos(hour / 12 * 6.283) * 15); c.stroke();
  c.lineWidth = 3; c.beginPath(); c.moveTo(x, y);
  c.lineTo(x + Math.sin(min / 12 * 6.283) * 23, y - Math.cos(min / 12 * 6.283) * 23); c.stroke();
  circ(c, x, y, 3.6, L.accent);
}
function cat(c, x, y, asleep, t) {
  const breathe = Math.sin(t * 2.2) * 1.6;
  ell(c, x, y + 18, 46, 24 + breathe * 0.4, '#3c4a5a');
  ell(c, x - 4, y + 24, 30, 15, '#52657a');
  circ(c, x - 34, y - 2 + breathe * 0.3, 24, '#46586c');
  for (const s of [-1, 1]) {
    c.beginPath(); c.moveTo(x - 34 + s * 17, y - 18); c.lineTo(x - 34 + s * 22, y - 40); c.lineTo(x - 34 + s * 4, y - 25);
    c.closePath(); c.fillStyle = '#46586c'; c.fill();
    c.beginPath(); c.moveTo(x - 34 + s * 15, y - 21); c.lineTo(x - 34 + s * 18, y - 34); c.lineTo(x - 34 + s * 7, y - 24);
    c.closePath(); c.fillStyle = '#ffb3c7'; c.fill();
  }
  c.strokeStyle = '#2c3947'; c.lineWidth = 7; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x + 40, y + 26);
  c.quadraticCurveTo(x + 72, y + 22, x + 66, y - 8 + Math.sin(t * 3) * (asleep ? 1 : 6)); c.stroke();
  if (asleep) {
    c.strokeStyle = '#16222e'; c.lineWidth = 2.6;
    for (const dx of [-11, 9]) { c.beginPath(); c.arc(x - 34 + dx, y - 4, 6, 0.15, Math.PI - 0.15); c.stroke(); }
    c.fillStyle = '#cfeaff'; c.font = 'bold 19px Georgia'; c.textAlign = 'left';
    c.fillText('z', x - 4, y - 34); c.font = 'bold 25px Georgia'; c.fillText('Z', x + 10, y - 52);
  } else {
    for (const dx of [-11, 9]) { circ(c, x - 34 + dx, y - 5, 5.4, '#ffd166'); circ(c, x - 34 + dx, y - 5, 2.2, '#16222e'); }
  }
  ell(c, x - 34, y + 5, 4.6, 3.2, '#ff8fab');
  c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1.3;
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
    c.beginPath(); c.moveTo(x - 34 + s * 8, y + 5 + i * 3);
    c.lineTo(x - 34 + s * 30, y + 1 + i * 5); c.stroke();
  }
}
function butterfly(c, x, y, t, L) {
  const flap = 0.45 + Math.abs(Math.sin(t * 9)) * 0.75;
  const bob = Math.sin(t * 2.6) * 6;
  for (const s of [-1, 1]) {
    ell(c, x + s * 15 * flap, y + bob - 8, 17 * flap, 11, L.accent, s * -0.55);
    ell(c, x + s * 12 * flap, y + bob + 8, 13 * flap, 9, L.bloom, s * 0.5);
    circ(c, x + s * 17 * flap, y + bob - 10, 3.4, '#fff');
  }
  ell(c, x, y + bob, 4, 15, '#31424c');
  c.strokeStyle = '#31424c'; c.lineWidth = 1.8;
  for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x, y + bob - 13); c.quadraticCurveTo(x + s * 9, y + bob - 25, x + s * 14, y + bob - 27); c.stroke(); }
}
function shelf(c, x, y, L, seed) {
  const r = rng(seed);
  c.fillStyle = L.wood; c.fillRect(x - 62, y, 124, 9); c.fillRect(x - 62, y + 58, 124, 9);
  const cols = ['#c94f6d', '#2a9d8f', '#e9c46a', '#6a7fd7', '#f4a261'];
  let bx = x - 56;
  while (bx < x + 42) { const w = 9 + r() * 7, h = 34 + r() * 14; c.fillStyle = cols[(bx | 0) % 5]; c.fillRect(bx, y - h, w, h); bx += w + 2; }
  pot(c, x - 34, y + 42, 17, L, true); plant(c, x - 34, y + 30, 30, L, seed + 7);
  pot(c, x + 34, y + 42, 15, L, false); plant(c, x + 34, y + 31, 26, L, seed + 13);
  circ(c, x + 4, y + 38, 11, L.glow); circ(c, x + 4, y + 38, 5, '#fff8dc');
}
function fountain(c, x, y, L, t) {
  ell(c, x, y + 34, 72, 17, L.stone); ell(c, x, y + 29, 62, 13, '#7fd4e8');
  c.fillStyle = L.stone; c.fillRect(x - 7, y - 34, 14, 64);
  ell(c, x, y - 36, 34, 10, L.stone); ell(c, x, y - 39, 27, 7, '#a5e6f5');
  c.strokeStyle = 'rgba(190,240,255,.9)'; c.lineWidth = 2.4;
  for (const s of [-1, 0, 1]) {
    c.beginPath(); c.moveTo(x, y - 58);
    c.quadraticCurveTo(x + s * 30, y - 44, x + s * 44, y + 24 + Math.sin(t * 5 + s) * 2); c.stroke();
  }
  circ(c, x, y - 62, 7, L.accent);
}
export function drawScene(c, ox, oy, w, h, L, right, t) {
  const at = (slot) => L.diffs.find((d) => d.slot === slot);
  c.save(); c.translate(ox, oy);
  c.beginPath(); c.roundRect(0, 0, w, h, 22); c.clip();
  const sky = c.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, L.sky[0]); sky.addColorStop(0.55, L.sky[1]); sky.addColorStop(1, L.sky[2]);
  c.fillStyle = sky; c.fillRect(0, 0, w, h);
  const r = rng(4242);
  for (let i = 0; i < 90; i++) {
    const sx = r() * w, sy = r() * h * 0.52, tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.7 + i));
    circ(c, sx, sy, r() * 1.9 + 0.5, `rgba(255,255,240,${tw})`);
  }
  ell(c, 90, 430, 230, 120, 'rgba(18,64,54,.55)');
  ell(c, 510, 438, 240, 126, 'rgba(14,54,50,.6)');
  // glass dome ribs
  c.strokeStyle = L.glass; c.lineWidth = 9;
  for (let i = -3; i <= 3; i++) {
    c.beginPath(); c.moveTo(w / 2 + i * 28, -30);
    c.quadraticCurveTo(w / 2 + i * 150, h * 0.34, w / 2 + i * 118, h * 0.78); c.stroke();
  }
  c.lineWidth = 5;
  for (const yy of [92, 196, 308]) { c.beginPath(); c.ellipse(w / 2, yy, w * 0.56, 44, 0, 0, Math.PI); c.stroke(); }
  // floor and rug
  const fl = c.createLinearGradient(0, 400, 0, h);
  fl.addColorStop(0, '#7a5a40'); fl.addColorStop(1, '#4c3428');
  c.fillStyle = fl; c.fillRect(0, 408, w, h - 408);
  c.strokeStyle = 'rgba(0,0,0,.22)'; c.lineWidth = 2;
  for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(0, 424 + i * 15); c.lineTo(w, 424 + i * 15); c.stroke(); }
  ell(c, w / 2, 512, 196, 30, '#7a2e4d'); ell(c, w / 2, 512, 168, 23, '#9c3d63'); ell(c, w / 2, 512, 128, 16, '#c94f6d');
  // backdrop plants and shelves
  plant(c, 52, 408, 118, L, 101); plant(c, 532, 404, 126, L, 202);
  plant(c, 150, 420, 82, L, 303); plant(c, 438, 422, 88, L, 404);
  shelf(c, 86, 286, L, 515); shelf(c, 498, 286, L, 616);
  fountain(c, 292, 414, L, t);
  // string lights
  c.strokeStyle = 'rgba(30,40,50,.7)'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(20, 118); c.quadraticCurveTo(w / 2, 178, w - 20, 112); c.stroke();
  for (let i = 0; i <= 12; i++) {
    const u = i / 12, x = 20 + u * (w - 40), y = (1 - u) * (1 - u) * 118 + 2 * (1 - u) * u * 178 + u * u * 112;
    circ(c, x, y + 8, 5.4, i % 2 ? L.glow : L.accent); circ(c, x, y + 8, 2.2, '#fffbe8');
  }
  // the seven differences, drawn at their level positions
  let d = at('moon'); moon(c, d.x, d.y, right);
  d = at('clock'); clock(c, d.x, d.y, right, L);
  d = at('lantern'); lantern(c, d.x, d.y, !right, L, t);
  if (Math.abs(d.x - 404) > 90) lantern(c, 404, 138, true, L, t + 2);
  d = at('bloom'); bloomCluster(c, d.x, d.y, right ? L.bloomAlt : L.bloom, L);
  bloomCluster(c, 292, 338, L.bloom, L);
  d = at('pot'); pot(c, d.x, d.y, 30, L, !right); plant(c, d.x, d.y - 24, 52, L, 707);
  pot(c, 512, 492, 24, L, true); plant(c, 512, 472, 42, L, 808);
  d = at('cat'); cat(c, d.x, d.y, right, t);
  d = at('butterfly'); if (!right) butterfly(c, d.x, d.y, t, L);
  butterfly(c, 120, 300, t + 3, L);
  // fireflies
  const fr = rng(777);
  for (let i = 0; i < 26; i++) {
    const fx = fr() * w + Math.sin(t * 0.9 + i * 2.1) * 12;
    const fy = 180 + fr() * 300 + Math.cos(t * 1.2 + i) * 9;
    circ(c, fx, fy, 2.3, `rgba(255,240,170,${0.35 + 0.6 * Math.abs(Math.sin(t * 2 + i))})`);
  }
  const vg = c.createRadialGradient(w / 2, h / 2, h * 0.36, w / 2, h / 2, h * 0.86);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(2,10,18,.42)');
  c.fillStyle = vg; c.fillRect(0, 0, w, h);
  c.restore();
  c.strokeStyle = 'rgba(255,230,180,.85)'; c.lineWidth = 3;
  c.beginPath(); c.roundRect(ox, oy, w, h, 22); c.stroke();
}
