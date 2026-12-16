// Tiny WebAudio chimes: no files, no network.
let ctx = null;
function audio() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, at, dur, type = 'sine', gain = 0.08) {
  const ac = audio(), o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, ac.currentTime + at);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
  o.connect(g).connect(ac.destination);
  o.start(ac.currentTime + at); o.stop(ac.currentTime + at + dur + 0.02);
}
export function chimeFound(combo = 1) {
  const base = 660 + Math.min(combo, 7) * 55;
  tone(base, 0, 0.22); tone(base * 1.5, 0.07, 0.3); tone(base * 2, 0.14, 0.38, 'triangle', 0.05);
}
export function thudWrong() { tone(150, 0, 0.18, 'triangle', 0.09); tone(105, 0.05, 0.22, 'sine', 0.08); }
export function fanfare() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.42, 'triangle', 0.07)); }
export function hintPing() { tone(1180, 0, 0.16, 'sine', 0.05); tone(1560, 0.1, 0.24, 'sine', 0.04); }
