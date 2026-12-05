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
    this.guardHeld = false;  // B2: true between guard-start and guard-end
    this.dodgeSource = 'unknown';
    this._onRelease = null;  // set by the desktop front end to clear its key set
    this.actionCounts = {};
  }

  // B2: seconds the Strike control has been held (0 if not held). Used for the heavy-charge pose.
  get strikeHeldFor() { return this._strikeDownAt < 0 ? 0 : (performance.now() - this._strikeDownAt) / 1000; }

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

  // The dodge itself is decided by the player controller (cooldown, stamina). It emits 'dodge'
  // only when a dash really starts, so feedback and action counts never lie (B1 review N-1).
  requestDodge(source) {
    if (!this.enabled) return;
    this.dodgeQueued = true;
    this.dodgeSource = source;
  }

  // End every held action (Guard, a Strike being held) and clear movement. Called on pointer-lock
  // exit, window blur and the tab going hidden, so nothing can stick on (B1 review S-5).
  releaseAll(reason = 'release') {
    if (this.guardHeld) this.emit('guard-end', reason);
    this._strikeDownAt = -1;   // a held Strike is dropped, not fired
    this.keyMove.x = 0; this.keyMove.y = 0;
    if (this._onRelease) this._onRelease();
  }

  // Strike: tap = strike, hold >= HEAVY_HOLD_S = heavy (T15 F). Logged only in B1.
  // Times come from the input events' own timestamps, so a busy frame cannot turn a tap into a
  // heavy (both are on the performance.now() clock).
  strikeDown(t = performance.now()) { this._strikeDownAt = t; }
  strikeUp(source, t = performance.now()) {
    if (this._strikeDownAt < 0) return;
    const held = (t - this._strikeDownAt) / 1000;
    this._strikeDownAt = -1;
    this.emit(held >= CONFIG.HEAVY_HOLD_S ? 'heavy' : 'strike', source);
  }

  on(fn) { this._listeners.push(fn); }
  emit(action, source = 'unknown') {
    if (action === 'guard-start') this.guardHeld = true;
    else if (action === 'guard-end') this.guardHeld = false;
    this.actionCounts[action] = (this.actionCounts[action] || 0) + 1;
    for (const fn of this._listeners) fn(action, source);
  }
}

function clamp1(v) { return Math.max(-1, Math.min(1, v)); }

// Desktop front end. Mouse goes through pointer events routed by pointerType, so a touchscreen
// laptop keeps mouse look and pointer lock even when touch controls are also active (B1 review M-2).
// onToggleDebug is null unless ?debug=1 (B1 review S-2).
export function attachDesktop(input, canvas, { onToggleDebug = null, mouseIsTouch = () => false } = {}) {
  const keys = new Set();
  input._onRelease = () => keys.clear();
  const recompute = () => {
    const f = (keys.has('KeyW') || keys.has('ArrowUp')) ? 1 : 0;
    const b = (keys.has('KeyS') || keys.has('ArrowDown')) ? 1 : 0;
    const r = (keys.has('KeyD') || keys.has('ArrowRight')) ? 1 : 0;
    const l = (keys.has('KeyA') || keys.has('ArrowLeft')) ? 1 : 0;
    input.keyMove.x = r - l;
    input.keyMove.y = f - b;
  };

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Backquote') { if (onToggleDebug) { e.preventDefault(); if (!e.repeat) onToggleDebug(); } return; }
    if (e.code === 'Tab') { e.preventDefault(); if (!e.repeat) input.emit('pack', 'key'); return; }
    if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) input.requestDodge('key'); return; }
    if (e.code === 'KeyQ' && !e.repeat) { input.emit('sip', 'key'); return; }
    if (e.code === 'KeyE' && !e.repeat) { input.emit('use', 'key'); return; }
    keys.add(e.code);
    recompute();
  });
  window.addEventListener('keyup', (e) => { keys.delete(e.code); recompute(); });
  window.addEventListener('blur', () => { input.releaseAll('blur'); recompute(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { input.releaseAll('hidden'); recompute(); } });

  const locked = () => document.pointerLockElement === canvas;
  let wasLocked = false;
  document.addEventListener('pointerlockchange', () => {
    const now = locked();
    if (wasLocked && !now) { input.releaseAll('unlock'); recompute(); }
    wasLocked = now;
  });
  canvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || mouseIsTouch()) return;
    if (locked() || !canvas.requestPointerLock) return;
    try {
      const p = canvas.requestPointerLock();
      if (p && typeof p.catch === 'function') p.catch(() => {}); // e.g. headless / user gesture rules
    } catch { /* pointer lock unsupported: keyboard still works */ }
  });
  document.addEventListener('mousemove', (e) => {
    if (!locked()) return;
    // Spike guard [P]: pointer lock can report one-off jumps (Chrome's first event after lock,
    // and headless Chromium reports absolute coordinates on clicks). Drop any single event that
    // moves more than 35% of the window; a real flick is spread over many events.
    if (Math.abs(e.movementX) > innerWidth * 0.35 || Math.abs(e.movementY) > innerHeight * 0.35) { input.lookSpikesDropped = (input.lookSpikesDropped || 0) + 1; return; }
    input.addLook(-e.movementX * CONFIG.MOUSE_SENSITIVITY, -e.movementY * CONFIG.MOUSE_SENSITIVITY);
  });
  canvas.addEventListener('mousedown', (e) => {
    if (!locked()) return;
    if (e.button === 0) input.strikeDown(e.timeStamp);
    if (e.button === 2 && !input.guardHeld) input.emit('guard-start', 'mouse');
  });
  window.addEventListener('mouseup', (e) => {
    if (e.button === 0) input.strikeUp('mouse', e.timeStamp);
    if (e.button === 2 && input.guardHeld) input.emit('guard-end', 'mouse');
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  return { isLocked: locked };
}
