// audio.js — every sound is synthesized with WebAudio; no audio files.
// A soft pentatonic pluck climbs with the player's streak, so a run of
// finds literally sounds like rising music.

let ctx = null;
let muted = false;
const SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, { type = "sine", dur = 0.32, gain = 0.16, delay = 0, slide = 0 } = {}) {
  if (muted) return;
  const ac = ensureContext();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t0 + dur);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }
export function unlockAudio() { ensureContext(); }

export function playFind(streak) {
  const note = SCALE[Math.min(streak, SCALE.length - 1)];
  tone(note, { type: "triangle", dur: 0.42, gain: 0.2 });
  tone(note * 2, { type: "sine", dur: 0.3, gain: 0.07, delay: 0.02 });
  tone(note * 1.5, { type: "sine", dur: 0.36, gain: 0.09, delay: 0.07 });
}

export function playMiss() {
  tone(196, { type: "square", dur: 0.18, gain: 0.055, slide: -70 });
  tone(147, { type: "triangle", dur: 0.24, gain: 0.1, delay: 0.03 });
}

export function playHint() {
  tone(1567.98, { type: "sine", dur: 0.5, gain: 0.1 });
  tone(2093, { type: "sine", dur: 0.55, gain: 0.07, delay: 0.09 });
}

export function playClick() {
  tone(880, { type: "triangle", dur: 0.09, gain: 0.06 });
}

export function playSceneClear() {
  [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, i) =>
    tone(f, { type: "triangle", dur: 0.55, gain: 0.16, delay: i * 0.11 }));
  tone(261.63, { type: "sine", dur: 1.1, gain: 0.1, delay: 0.05 });
}

export function playAtlasComplete() {
  [392, 523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1567.98].forEach((f, i) =>
    tone(f, { type: "triangle", dur: 0.7, gain: 0.16, delay: i * 0.14 }));
}
