// One set of game actions, driven by two front ends (desktop keyboard/mouse here, touch in
// touch.js), as T7 F4 recommends. In B1 only move, look and Dodge do anything; Strike, Guard,
// Use, Sip and Pack only log and flash.
import { CONFIG } from './config.js';

export class Input {
  constructor() {
    this.keyMove = { x: 0, y: 0 };
    this.stickMove = { x: 0, y: 0 };
    this.lookYaw = 0;      // accumulated radians since last consume
    this.lookPitch = 0;
    this.dodgeQueued = false;
    this.enabled = true;
    this._listeners = [];
    this._strikeDownAt = -1;
    this.actionCounts = {};
  }

  get moveX() { return this.enabled ? clamp1(this.keyMove.x + this.stickMove.x) : 0; }
  get moveY() { return this.enabled ? clamp1(this.keyMove.y + this.stickMove.y) : 0; }

  addLook(dYaw, dPitch) {
    if (!this.enabled) return;
    this.lookYaw += dYaw;
    this.lookPitch += dPitch;
  }

  consumeLook() {
    const out = { yaw: this.lookYaw, pitch: this.lookPitch };
    this.lookYaw = 0; this.lookPitch = 0;
    return out;
  }

  requestDodge(source) {
    if (!this.enabled) return;
    this.dodgeQueued = true;
    this.emit('dodge', source);
  }

  // Strike: tap = strike, hold >= HEAVY_HOLD_S = heavy (T15 F). Logged only in B1.
  strikeDown() { this._strikeDownAt = performance.now(); }
  strikeUp(source) {
    if (this._strikeDownAt < 0) return;
    const held = (performance.now() - this._strikeDownAt) / 1000;
    this._strikeDownAt = -1;
    this.emit(held >= CONFIG.HEAVY_HOLD_S ? 'heavy' : 'strike', source);
  }

  on(fn) { this._listeners.push(fn); }
  emit(action, source = 'unknown') {
    this.actionCounts[action] = (this.actionCounts[action] || 0) + 1;
    for (const fn of this._listeners) fn(action, source);
  }
}

function clamp1(v) { return Math.max(-1, Math.min(1, v)); }

export function attachDesktop(input, canvas, { onToggleDebug }) {
  const keys = new Set();
  const recompute = () => {
    const f = (keys.has('KeyW') || keys.has('ArrowUp')) ? 1 : 0;
    const b = (keys.has('KeyS') || keys.has('ArrowDown')) ? 1 : 0;
    const r = (keys.has('KeyD') || keys.has('ArrowRight')) ? 1 : 0;
    const l = (keys.has('KeyA') || keys.has('ArrowLeft')) ? 1 : 0;
    input.keyMove.x = r - l;
    input.keyMove.y = f - b;
  };

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Backquote') { e.preventDefault(); if (!e.repeat) onToggleDebug(); return; }
    if (e.code === 'Tab') { e.preventDefault(); if (!e.repeat) input.emit('pack', 'key'); return; }
    if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) input.requestDodge('key'); return; }
    if (e.code === 'KeyQ' && !e.repeat) { input.emit('sip', 'key'); return; }
    if (e.code === 'KeyE' && !e.repeat) { input.emit('use', 'key'); return; }
    keys.add(e.code);
    recompute();
  });
  window.addEventListener('keyup', (e) => { keys.delete(e.code); recompute(); });
  window.addEventListener('blur', () => { keys.clear(); recompute(); });

  const locked = () => document.pointerLockElement === canvas;
  canvas.addEventListener('click', () => {
    if (locked() || !canvas.requestPointerLock) return;
    try {
      const p = canvas.requestPointerLock();
      if (p && typeof p.catch === 'function') p.catch(() => {}); // e.g. headless / user gesture rules
    } catch { /* pointer lock unsupported: keyboard still works */ }
  });
  document.addEventListener('mousemove', (e) => {
    if (!locked()) return;
    input.addLook(-e.movementX * CONFIG.MOUSE_SENSITIVITY, -e.movementY * CONFIG.MOUSE_SENSITIVITY);
  });
  canvas.addEventListener('mousedown', (e) => {
    if (!locked()) return;
    if (e.button === 0) input.strikeDown();
    if (e.button === 2) input.emit('guard-start', 'mouse');
  });
  window.addEventListener('mouseup', (e) => {
    if (e.button === 0) input.strikeUp('mouse');
    if (e.button === 2 && locked()) input.emit('guard-end', 'mouse');
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  return { isLocked: locked };
}
