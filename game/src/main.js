// Moonlit Greenhouse — Twin Conservatories.
// Spot seven differences in each of three glasshouse scenes before
// the moon sets. Click either panel; H hints, P pauses, arrows +
// Enter play without a mouse.
import { LEVELS } from './levels.js';
import { drawScene } from './scene.js';
import { chimeFound, thudWrong, fanfare, hintPing } from './audio.js';

const cv = document.getElementById('game');
const c = cv.getContext('2d');
const W = 1280, H = 800;
const PANELS = [{ x: 36, y: 168 }, { x: 664, y: 168 }];
const PW = 580, PH = 540;
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const S = {
  mode: 'title', level: 0, found: new Set(), score: 0, combo: 0,
  bestCombo: 0, mistakes: 0, hints: 3, timeLeft: LEVELS[0].time,
  message: '', messageUntil: 0, hintAt: -9, hintDiff: null,
  particles: [], rings: [], shakeUntil: 0, cross: { x: 326, y: 438 },
  startedAt: performance.now(), frozen: false,
};
function level() { return LEVELS[S.level]; }
function remaining() { return level().diffs.length - S.found.size; }
function startLevel(i) {
  S.level = i; S.found = new Set(); S.combo = 0;
  S.timeLeft = LEVELS[i].time; S.mode = 'play'; S.hintDiff = null;
  say(`${LEVELS[i].name} — find 7 differences`, 2.6);
}
function startGame() {
  S.score = 0; S.mistakes = 0; S.hints = 3; S.bestCombo = 0;
  startLevel(0);
}
function say(text, secs = 2) { S.message = text; S.messageUntil = performance.now() / 1000 + secs; }
function burst(x, y, colour) {
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2, v = 60 + (i % 5) * 34;
    S.particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 50, life: 0.85, colour });
  }
}
function guess(px, py) {
  if (S.mode === 'title' || S.mode === 'win') { startGame(); return; }
  if (S.mode === 'clear') {
    if (S.level < LEVELS.length - 1) startLevel(S.level + 1);
    else { S.mode = 'win'; fanfare(); }
    return;
  }
  if (S.mode !== 'play') return;
  for (const p of PANELS) {
    const lx = px - p.x, ly = py - p.y;
    if (lx < 0 || ly < 0 || lx > PW || ly > PH) continue;
    const hit = level().diffs.findIndex((d, i) =>
      !S.found.has(i) && Math.hypot(lx - d.x, ly - d.y) <= d.r + 12);
    if (hit >= 0) {
      S.found.add(hit); S.combo++; S.bestCombo = Math.max(S.bestCombo, S.combo);
      const gain = 100 + (S.combo - 1) * 40;
      S.score += gain;
      chimeFound(S.combo);
      for (const q of PANELS) burst(q.x + level().diffs[hit].x, q.y + level().diffs[hit].y, '#ffd98a');
      S.rings.push({ diff: hit, at: performance.now() / 1000 });
      say(`${level().diffs[hit].label}  +${gain}${S.combo > 1 ? `  combo x${S.combo}` : ''}`, 2.2);
      if (remaining() === 0) {
        const bonus = Math.round(S.timeLeft) * 5;
        S.score += bonus; S.mode = 'clear'; fanfare();
        say(`Scene complete! Time bonus +${bonus}`, 4);
      }
    } else {
      S.combo = 0; S.mistakes++; S.timeLeft = Math.max(0, S.timeLeft - 5);
      S.shakeUntil = performance.now() / 1000 + 0.32;
      thudWrong(); say('Not there — 5 seconds of moonlight lost', 1.6);
    }
    return;
  }
}
function useHint() {
  if (S.mode !== 'play' || S.hints <= 0) return;
  const left = level().diffs.map((d, i) => i).filter((i) => !S.found.has(i));
  if (!left.length) return;
  S.hints--; S.score = Math.max(0, S.score - 60);
  S.hintDiff = left[Math.floor(Math.random() * left.length)];
  S.hintAt = performance.now() / 1000;
  hintPing(); say('A firefly circles something different…', 2);
}
cv.addEventListener('pointerdown', (e) => {
  const r = cv.getBoundingClientRect();
  guess((e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H);
});
addEventListener('keydown', (e) => {
  const step = e.shiftKey ? 42 : 18;
  if (e.key === 'ArrowLeft') S.cross.x -= step;
  else if (e.key === 'ArrowRight') S.cross.x += step;
  else if (e.key === 'ArrowUp') S.cross.y -= step;
  else if (e.key === 'ArrowDown') S.cross.y += step;
  else if (e.key === 'Enter' || e.key === ' ') guess(S.cross.x, S.cross.y);
  else if (e.key === 'h' || e.key === 'H') useHint();
  else if (e.key === 'p' || e.key === 'P') { if (S.mode === 'play') S.mode = 'pause'; else if (S.mode === 'pause') S.mode = 'play'; }
  else if (e.key === 'r' || e.key === 'R') startGame();
  else return;
  e.preventDefault();
});
function text(str, x, y, size, fill, align = 'center', weight = 'bold') {
  c.font = `${weight} ${size}px Georgia, serif`;
  c.textAlign = align; c.fillStyle = fill; c.fillText(str, x, y);
}
function pill(x, y, w, label, value, colour) {
  c.beginPath(); c.roundRect(x, y, w, 52, 16);
  c.fillStyle = 'rgba(10,32,48,.88)'; c.fill();
  c.strokeStyle = 'rgba(255,217,138,.55)'; c.lineWidth = 1.6; c.stroke();
  text(label, x + w / 2, y + 20, 13, '#bfe3d0');
  text(value, x + w / 2, y + 43, 24, colour);
}
function drawMarkers(t) {
  level().diffs.forEach((d, i) => {
    if (!S.found.has(i)) return;
    for (const p of PANELS) {
      const x = p.x + d.x, y = p.y + d.y;
      const ring = S.rings.find((r) => r.diff === i);
      const grow = ring ? Math.min(1, (t - ring.at) * 3) : 1;
      c.beginPath(); c.arc(x, y, (d.r - 6) * (0.6 + 0.4 * grow), 0, 7);
      c.strokeStyle = '#ffd166'; c.lineWidth = 5; c.stroke();
      c.beginPath(); c.arc(x, y, (d.r - 6) * (0.6 + 0.4 * grow), 0, 7);
      c.strokeStyle = 'rgba(255,90,120,.9)'; c.lineWidth = 2; c.stroke();
      c.beginPath(); c.arc(x + d.r - 10, y - d.r + 8, 13, 0, 7);
      c.fillStyle = '#2e8b57'; c.fill();
      c.strokeStyle = '#fff'; c.lineWidth = 3; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x + d.r - 16, y - d.r + 8);
      c.lineTo(x + d.r - 11, y - d.r + 13); c.lineTo(x + d.r - 4, y - d.r + 2); c.stroke();
    }
  });
  if (S.hintDiff !== null && t - S.hintAt < 2.4) {
    const d = level().diffs[S.hintDiff];
    for (const p of PANELS) {
      const pulse = 30 + Math.sin(t * 9) * 9;
      c.beginPath(); c.arc(p.x + d.x, p.y + d.y, pulse + 26, 0, 7);
      c.strokeStyle = 'rgba(140,240,255,.95)'; c.lineWidth = 4;
      c.setLineDash([10, 8]); c.stroke(); c.setLineDash([]);
    }
  }
}
function drawHud(t) {
  text('MOONLIT GREENHOUSE', W / 2, 52, 40, '#ffe9a8');
  text('Twin Conservatories · spot 7 differences in each scene', W / 2, 82, 19, '#cfe8dc', 'center', 'normal');
  pill(36, 96, 210, 'SCENE', level().name.split('·')[1].trim(), '#fff');
  pill(262, 96, 190, 'REMAINING', `${remaining()} of 7`, remaining() ? '#ffd166' : '#8fd694');
  pill(468, 96, 170, 'FOUND', `${S.found.size} ✓`, '#8fd694');
  const danger = S.timeLeft < 30 && S.mode === 'play';
  pill(654, 96, 190, 'MOONLIGHT', `${Math.ceil(S.timeLeft)}s`, danger ? '#ff7a7a' : '#a8e6ff');
  pill(860, 96, 190, 'SCORE', `${S.score}`, '#ffe9a8');
  pill(1066, 96, 178, 'HINTS (H)', `${'✦'.repeat(S.hints)}${'·'.repeat(3 - S.hints)}`, '#cfeaff');
  // progress dots
  level().diffs.forEach((d, i) => {
    c.beginPath(); c.arc(W / 2 - 90 + i * 30, 742, 10, 0, 7);
    c.fillStyle = S.found.has(i) ? '#ffd166' : 'rgba(255,255,255,.22)'; c.fill();
    c.strokeStyle = 'rgba(255,233,168,.8)'; c.lineWidth = 1.6; c.stroke();
  });
  if (t < S.messageUntil) text(S.message, W / 2, 782, 23, '#fff3cf');
  else text('Click either picture · H hint · P pause · R restart · arrows + Enter', W / 2, 782, 18, '#9fc4b8', 'center', 'normal');
}
function overlay(title, lines, foot) {
  c.fillStyle = 'rgba(4,18,30,.62)'; c.fillRect(0, 0, W, H);
  c.beginPath(); c.roundRect(340, 238, 600, 330, 30);
  c.fillStyle = 'rgba(8,34,50,.96)'; c.fill();
  c.strokeStyle = '#ffd98a'; c.lineWidth = 3; c.stroke();
  text(title, W / 2, 322, 46, '#ffe9a8');
  lines.forEach((s, i) => text(s, W / 2, 374 + i * 36, 23, '#e6f4ec', 'center', 'normal'));
  text(foot, W / 2, 528, 21, '#ffd166');
}
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  const t = now / 1000;
  if (S.mode === 'play' && !S.frozen) {
    S.timeLeft -= dt;
    if (S.timeLeft <= 0) { S.timeLeft = 0; S.mode = 'over'; thudWrong(); }
  }
  const bg = c.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#0a2438'); bg.addColorStop(1, '#07131f');
  c.fillStyle = bg; c.fillRect(0, 0, W, H);
  c.save();
  if (t < S.shakeUntil) c.translate(Math.sin(t * 90) * 5, Math.cos(t * 80) * 3);
  drawScene(c, PANELS[0].x, PANELS[0].y, PW, PH, level(), false, t);
  drawScene(c, PANELS[1].x, PANELS[1].y, PW, PH, level(), true, t);
  drawMarkers(t);
  c.restore();
  // particles
  S.particles = S.particles.filter((p) => (p.life -= dt) > 0);
  for (const p of S.particles) {
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 190 * dt;
    c.globalAlpha = Math.max(0, p.life);
    c.beginPath(); c.arc(p.x, p.y, 4.2, 0, 7); c.fillStyle = p.colour; c.fill();
  }
  c.globalAlpha = 1;
  // keyboard crosshair
  c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2;
  c.beginPath(); c.arc(S.cross.x, S.cross.y, 15, 0, 7); c.stroke();
  c.beginPath();
  c.moveTo(S.cross.x - 22, S.cross.y); c.lineTo(S.cross.x - 8, S.cross.y);
  c.moveTo(S.cross.x + 8, S.cross.y); c.lineTo(S.cross.x + 22, S.cross.y);
  c.moveTo(S.cross.x, S.cross.y - 22); c.lineTo(S.cross.x, S.cross.y - 8);
  c.moveTo(S.cross.x, S.cross.y + 8); c.lineTo(S.cross.x, S.cross.y + 22); c.stroke();
  drawHud(t);
  if (S.mode === 'title') overlay('Moonlit Greenhouse', [
    'Two conservatories, almost alike.', 'Find 7 differences in each of 3 scenes',
    'before the moonlight runs out.', 'Wrong clicks cost 5 seconds. Combos pay more.',
  ], 'Click anywhere to begin');
  else if (S.mode === 'pause') overlay('Paused', ['The fireflies wait with you.'], 'Press P to continue');
  else if (S.mode === 'clear') overlay('Scene Complete!', [
    `${level().name} solved.`, `Score ${S.score} · best combo x${S.bestCombo}`,
  ], S.level < 2 ? 'Click for the next conservatory' : 'Click to finish');
  else if (S.mode === 'over') overlay('The Moon Has Set', [
    `${remaining()} differences stayed hidden.`, `Score ${S.score}`,
  ], 'Click to try again');
  else if (S.mode === 'win') overlay('Master of the Glasshouse!', [
    `All 21 differences found.`, `Final score ${S.score}`,
    `Best combo x${S.bestCombo} · mistakes ${S.mistakes}`,
  ], 'Click to play again');
  requestAnimationFrame(frame);
}
// Screenshot staging: ?shot=cover|title|amber|hint — real game states.
if (shot) {
  S.frozen = true;
  if (shot === 'title') { S.mode = 'title'; S.found = new Set([0, 2, 5]); }
  else if (shot === 'amber') { startLevel(1); S.found = new Set([0, 1, 3, 5]); S.score = 1240; S.timeLeft = 141; }
  else if (shot === 'hint') {
    startLevel(2); S.found = new Set([0, 2, 4]); S.score = 1980; S.timeLeft = 96;
    S.hints = 2; S.hintDiff = 5; S.hintAt = performance.now() / 1000 + 9999;
  } else { startLevel(0); S.found = new Set([0, 1, 3, 5]); S.score = 860; S.timeLeft = 168; }
  S.message = shot === 'hint' ? 'A firefly circles something different…' : '';
  S.messageUntil = performance.now() / 1000 + 9999;
  if (shot === 'hint') S.hintAt = performance.now() / 1000 + 9999;
}
requestAnimationFrame(frame);
