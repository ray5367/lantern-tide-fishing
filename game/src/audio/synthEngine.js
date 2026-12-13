// WebAudio synth only: plucked notes, splash noise, a slow ambient pad.
// No audio files. M toggles mute.
let ctx = null, muted = false, padTimer = 0;
export function audioOn() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
  if (ctx && ctx.state === "suspended") ctx.resume();
}
export function toggleMute() { muted = !muted; return muted; }
export const isMuted = () => muted;
function tone(freq, dur, type = "sine", gain = 0.12, slide = 0) {
  if (!ctx || muted) return;
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
  g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur);
}
function noise(dur, gain = 0.1, freq = 900) {
  if (!ctx || muted) return;
  const n = Math.floor(ctx.sampleRate * dur), buf = ctx.createBuffer(1, n, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = freq;
  const g = ctx.createGain(); g.gain.value = gain;
  src.connect(f).connect(g).connect(ctx.destination); src.start();
}
export const sfx = {
  cast: () => { tone(520, 0.25, "sine", 0.06, -320); },
  splash: () => noise(0.35, 0.14, 700),
  bite: () => { tone(880, 0.12, "triangle", 0.14); tone(1174, 0.16, "triangle", 0.12); },
  reel: () => noise(0.08, 0.03, 2400),
  snap: () => { tone(1400, 0.2, "sawtooth", 0.1, -1200); noise(0.2, 0.1, 1600); },
  catch: (tier) => [523, 659, 784, 1046].slice(0, 2 + tier)
    .forEach((f, i) => setTimeout(() => tone(f, 0.35, "triangle", 0.13), i * 90)),
  coin: () => { tone(1568, 0.1, "square", 0.05); tone(2093, 0.22, "square", 0.05); },
  buy: () => { tone(784, 0.15, "triangle", 0.12); tone(1046, 0.25, "triangle", 0.12); },
  denied: () => tone(196, 0.25, "square", 0.07),
};
export function ambientTick(dt) {
  if (!ctx || muted) return;
  padTimer -= dt;
  if (padTimer <= 0) {
    padTimer = 4.5;
    const roots = [196, 220, 247, 175];
    const r = roots[Math.floor(Math.random() * roots.length)];
    tone(r, 4.4, "sine", 0.035); tone(r * 1.5, 4.4, "sine", 0.022); tone(r * 2, 4.4, "triangle", 0.012);
    noise(1.6, 0.012, 420); // water lapping
  }
}
