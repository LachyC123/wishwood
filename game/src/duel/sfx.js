// Synthesized WebAudio sound effects. No asset files.
// The AudioContext is created on the first real user gesture (browsers block audio before one).
// Every play() is also logged (name + game time) so tests can check that a tell sound starts
// >= 0.5 s before impact (T15 r27) even where audio output is silent (headless).

export class Sfx {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.noise = null;
    this.log = [];
    this.clock = () => 0;
    const unlock = () => {
      this._ensure();
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    };
    for (const ev of ['pointerdown', 'keydown', 'touchstart']) window.addEventListener(ev, unlock, { capture: true, passive: true });
  }

  _ensure() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
    } catch { this.ctx = null; return; }
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.5;
    this.master.connect(this.ctx.destination);
    // 1 s of white noise, reused by every noisy sound.
    const len = this.ctx.sampleRate;
    this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    let s = 12345;
    for (let i = 0; i < len; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; d[i] = (s / 0x3fffffff) - 1; }
  }

  play(name) {
    this.log.push({ name, t: +this.clock().toFixed(3) });
    if (this.log.length > 300) this.log.shift();
    if (!this.ctx || this.ctx.state !== 'running') return;
    const fn = RECIPES[name];
    if (fn) fn(this, this.ctx.currentTime);
  }

  // --- building blocks ---
  tone(t, { type = 'sine', f0, f1 = f0, dur, vol = 0.3, attack = 0.005 }) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master);
    o.start(t); o.stop(t + dur + 0.02);
  }

  burst(t, { dur, vol = 0.3, f0 = 1200, f1 = f0, q = 1, type = 'bandpass', attack = 0.004 }) {
    const c = this.ctx, src = c.createBufferSource(), flt = c.createBiquadFilter(), g = c.createGain();
    src.buffer = this.noise;
    flt.type = type; flt.Q.value = q;
    flt.frequency.setValueAtTime(f0, t);
    flt.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(flt).connect(g).connect(this.master);
    src.start(t, Math.random() * 0.5); src.stop(t + dur + 0.02);
  }
}

// All levels [P].
const RECIPES = {
  swing: (s, t) => s.burst(t, { dur: 0.12, vol: 0.18, f0: 900, f1: 2400, q: 0.8 }),
  heavySwing: (s, t) => s.burst(t, { dur: 0.22, vol: 0.25, f0: 500, f1: 1800, q: 0.7 }),
  // One spark-and-thud for every hit (T15 r26: "the same spark and thud", no clang).
  hit: (s, t) => { s.tone(t, { f0: 140, f1: 55, dur: 0.16, vol: 0.5 }); s.burst(t, { dur: 0.06, vol: 0.25, f0: 3000, q: 2 }); },
  flake: (s, t) => s.burst(t, { dur: 0.18, vol: 0.2, f0: 4200, f1: 2500, q: 6 }),
  guard: (s, t) => { s.tone(t, { type: 'triangle', f0: 220, f1: 160, dur: 0.12, vol: 0.3 }); s.burst(t, { dur: 0.08, vol: 0.15, f0: 1500, q: 3 }); },
  guardBreak: (s, t) => { s.tone(t, { type: 'square', f0: 180, f1: 60, dur: 0.25, vol: 0.2 }); },
  hurt: (s, t) => { s.tone(t, { type: 'sawtooth', f0: 110, f1: 45, dur: 0.25, vol: 0.3 }); s.burst(t, { dur: 0.15, vol: 0.3, f0: 600, q: 1 }); },
  dodge: (s, t) => s.burst(t, { dur: 0.2, vol: 0.15, f0: 400, f1: 1200, q: 0.6 }),
  sip: (s, t) => { for (let i = 0; i < 4; i++) s.tone(t + i * 0.2, { f0: 300 + i * 40, f1: 180, dur: 0.12, vol: 0.15 }); },
  noStamina: (s, t) => s.tone(t, { type: 'square', f0: 90, dur: 0.08, vol: 0.08 }),
  // Tells: each starts when the tell starts, i.e. >= 0.5 s before impact (T15 r27).
  tellRoll: (s, t) => { s.tone(t, { type: 'sawtooth', f0: 45, f1: 140, dur: 1.2, vol: 0.18, attack: 0.3 }); s.burst(t, { dur: 1.2, vol: 0.12, f0: 200, f1: 700, q: 1, attack: 0.3 }); },
  roll: (s, t) => s.burst(t, { dur: 1.0, vol: 0.3, f0: 120, f1: 80, q: 0.7, type: 'lowpass' }),
  tellSlam: (s, t) => { s.tone(t, { type: 'sawtooth', f0: 70, f1: 110, dur: 0.7, vol: 0.22, attack: 0.1 }); s.tone(t + 0.7, { type: 'sawtooth', f0: 110, f1: 160, dur: 0.45, vol: 0.25 }); },
  slam: (s, t) => { s.tone(t, { f0: 80, f1: 30, dur: 0.5, vol: 0.6 }); s.burst(t, { dur: 0.4, vol: 0.4, f0: 300, f1: 80, q: 0.5, type: 'lowpass' }); },
  tellShed: (s, t) => { for (let i = 0; i < 12; i++) s.burst(t + i * 0.1, { dur: 0.05, vol: 0.08 + i * 0.01, f0: 2500 + (i % 3) * 600, q: 5 }); },
  shed: (s, t) => { for (let i = 0; i < 10; i++) s.burst(t + i * 0.08, { dur: 0.07, vol: 0.18, f0: 3500 - i * 150, q: 4 }); },
  wake: (s, t) => s.tone(t, { type: 'sawtooth', f0: 60, f1: 95, dur: 1.2, vol: 0.2, attack: 0.3 }),
  yield: (s, t) => { s.tone(t, { type: 'triangle', f0: 98, f1: 92, dur: 2.0, vol: 0.3, attack: 0.2 }); s.tone(t + 0.1, { type: 'triangle', f0: 147, f1: 139, dur: 1.8, vol: 0.15, attack: 0.3 }); },
  death: (s, t) => s.tone(t, { type: 'triangle', f0: 200, f1: 50, dur: 1.6, vol: 0.3 }),
  camp: (s, t) => s.tone(t, { type: 'triangle', f0: 330, f1: 330, dur: 0.8, vol: 0.12, attack: 0.1 }),
};
