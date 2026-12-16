// sound.js — tiny WebAudio chimes, synthesised on the spot (no audio files).
// The context is created on the first user gesture, as browsers require.

let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensureContext() {
  if (ctx) {
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  if (typeof window === "undefined") return null;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  return ctx;
}

function tone(freq, start, length, type = "sine", gain = 0.16) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const env = ac.createGain();
  const t0 = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  env.gain.setValueAtTime(0, t0);
  env.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(env).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.05);
}

export function playFind(streak) {
  const base = 660 + Math.min(streak, 6) * 55;
  tone(base, 0, 0.28, "sine", 0.2);
  tone(base * 1.5, 0.07, 0.34, "sine", 0.16);
  tone(base * 2, 0.14, 0.4, "triangle", 0.1);
}

export function playWrong() {
  tone(196, 0, 0.22, "triangle", 0.16);
  tone(147, 0.09, 0.3, "triangle", 0.14);
}

export function playHint() {
  tone(880, 0, 0.2, "sine", 0.12);
  tone(1174, 0.1, 0.26, "sine", 0.12);
}

export function playComplete() {
  [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.11, 0.5, "triangle", 0.17));
}

export function playTimeUp() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.42, "triangle", 0.15));
}

export function playClick() {
  tone(740, 0, 0.09, "sine", 0.08);
}
