// Minimal duel HUD: small pixel bars for health and stamina, sip pips (a cracked slot is drawn
// cracked), a centre dot, a red hurt flash, a black fade, and a pause panel. No numbers, no map,
// no markers, nothing drawn on the giant (P3, OD7, OD9). HUD shake moves this layer only, never
// the camera (T10 F3).
import { DUEL } from './config.js';

const W = 56, H = 14;  // low-res bar canvas, scaled up with nearest-neighbour
const C = {
  frame: '#0d1014', back: '#2a2f36', health: '#c8443c', lag: '#e8cf7a', stamina: '#7cc46a',
  staminaLow: '#c9a33e', sip: '#7fc4ea', sipEmpty: '#3a4654', crack: '#9aa4ad',
};

export class Hud {
  constructor(root) {
    const el = this.el = document.createElement('div');
    el.id = 'duel-hud';
    root.appendChild(el);

    this.bars = document.createElement('canvas');
    this.bars.id = 'duel-bars';
    this.bars.width = W; this.bars.height = H;
    el.appendChild(this.bars);
    this.g = this.bars.getContext('2d');

    this.dot = document.createElement('div');
    this.dot.id = 'duel-dot';
    el.appendChild(this.dot);

    this.prompt = document.createElement('div');
    this.prompt.id = 'duel-prompt';
    el.appendChild(this.prompt);

    this.hurtEl = document.createElement('div');
    this.hurtEl.id = 'duel-hurt';
    root.appendChild(this.hurtEl);
    this.fadeEl = document.createElement('div');
    this.fadeEl.id = 'duel-fade';
    root.appendChild(this.fadeEl);

    this.pauseEl = document.createElement('div');
    this.pauseEl.id = 'duel-pause';
    this.pauseEl.innerHTML = '<div><b>Pack</b><p>Paused.</p><p>LMB strike (hold: heavy) &middot; RMB guard &middot; Space dodge<br>Q sip &middot; E use &middot; Tab pack</p><p>Tab / Pack to return.</p></div>';
    root.appendChild(this.pauseEl);

    this.shakeT = 0; this.shakeAmp = 0;
    this.hurtT = 0;
    this.lagHealth = DUEL.HEALTH_MAX;
    this._sig = '';
    this._scale = 0;
  }

  shake(amp = DUEL.HUD_SHAKE_PX, time = DUEL.HUD_SHAKE_S) { this.shakeAmp = amp; this.shakeT = time; this.shakeDur = time; }
  hurt() { this.hurtT = 0.35; this.shake(); }
  setFade(a) { this.fadeEl.style.opacity = String(Math.max(0, Math.min(1, a))); this.fade = a; }
  setPaused(p) { this.pauseEl.style.display = p ? 'flex' : 'none'; }

  update(dt, f) {
    // Scale: integer factor, 3x on roomy screens, 2x on short phone screens.
    const s = window.innerHeight < 500 ? 2 : 3;
    if (s !== this._scale) { this._scale = s; this.bars.style.width = W * s + 'px'; this.bars.style.height = H * s + 'px'; }

    // Health lag bar shrinks after a hit so the loss reads.
    if (this.lagHealth > f.health) this.lagHealth = Math.max(f.health, this.lagHealth - 40 * dt);
    else this.lagHealth = f.health;

    const sig = [Math.ceil(f.health), Math.ceil(this.lagHealth), Math.floor(f.stamina), f.sips, f.sipCap, f.crack].join(',');
    if (sig !== this._sig) { this._sig = sig; this._draw(f); }

    // Shake (HUD only)
    if (this.shakeT > 0) {
      this.shakeT = Math.max(0, this.shakeT - dt);
      const a = this.shakeAmp * (this.shakeT / this.shakeDur);
      this.el.style.transform = `translate(${Math.round((Math.random() * 2 - 1) * a)}px, ${Math.round((Math.random() * 2 - 1) * a)}px)`;
    } else if (this.el.style.transform) this.el.style.transform = '';

    if (this.hurtT > 0) this.hurtT = Math.max(0, this.hurtT - dt);
    this.hurtEl.style.opacity = String(Math.min(1, this.hurtT / 0.2) * 0.85);

    this.dot.className = f.lock ? 'locked' : '';
  }

  _draw(f) {
    const g = this.g, M = DUEL.HEALTH_MAX;
    g.clearRect(0, 0, W, H);
    // Health: 50 px for 100 hp. Bars grow longer with relics later (P3); no numbers.
    const hw = 50;
    g.fillStyle = C.frame; g.fillRect(0, 0, hw + 2, 5);
    g.fillStyle = C.back; g.fillRect(1, 1, hw, 3);
    g.fillStyle = C.lag; g.fillRect(1, 1, Math.round(hw * this.lagHealth / M), 3);
    g.fillStyle = C.health; g.fillRect(1, 1, Math.round(hw * f.health / M), 3);
    // Stamina
    const sw = 50;
    g.fillStyle = C.frame; g.fillRect(0, 5, sw + 2, 4);
    g.fillStyle = C.back; g.fillRect(1, 6, sw, 2);
    g.fillStyle = f.stamina < 25 ? C.staminaLow : C.stamina;
    g.fillRect(1, 6, Math.round(sw * f.stamina / DUEL.STAMINA_MAX), 2);
    // Sips: one pip per flask slot; the cracked slot is drawn cracked.
    const slots = f.sipCap + f.crack;
    for (let i = 0; i < slots; i++) {
      const x = 1 + i * 5, y = 10;
      g.fillStyle = C.frame; g.fillRect(x - 1, y - 1, 5, 5);
      if (i >= f.sipCap) { // cracked slot
        g.fillStyle = C.back; g.fillRect(x, y, 3, 3);
        g.fillStyle = C.crack; g.fillRect(x, y, 1, 1); g.fillRect(x + 1, y + 1, 1, 1); g.fillRect(x + 2, y + 2, 1, 1);
      } else {
        g.fillStyle = i < f.sips ? C.sip : C.sipEmpty; g.fillRect(x, y, 3, 3);
      }
    }
  }

  setPrompt(text) {
    if (this._prompt === text) return;
    this._prompt = text;
    this.prompt.textContent = text || '';
    this.prompt.style.display = text ? 'block' : 'none';
  }
}
