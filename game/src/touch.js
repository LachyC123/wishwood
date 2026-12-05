// Touch front end (landscape phones), per T15 section F and rule 37:
// - floating move stick that spawns where the left thumb lands (left half),
// - drag-to-look on the right half,
// - bottom-right arc: Strike 64 dp, Guard 56 dp (above Strike), Dodge 56 dp (left of Strike),
//   Use 48 dp (above Guard), Sip 48 dp (top of the arc, >= 56 dp from Dodge, Guard and Use),
//   Pack 48 dp (top-right). Layout lives in style.css (all offsets include safe-area insets + 24 dp).
// - A touch that starts on a button never becomes look or move. No swipes, no chords.
// B1 review fixes:
// - M-1: stick deflection is measured from where the thumb landed, and the knob is drawn from the
//   (clamped) stick centre, so a resting thumb anywhere gives zero movement.
// - M-2: stick/look listen on the canvas itself and only take touch/pen pointers. There is no
//   full-screen overlay, so mouse clicks still reach the canvas (pointer lock, mouse look) on
//   touchscreen laptops. main.js attaches this only after a real touch (or ?touch=1).
import { CONFIG } from './config.js';

const BUTTONS = [
  { id: 'strike', label: 'Strike' },
  { id: 'guard', label: 'Guard' },
  { id: 'dodge', label: 'Dodge' },
  { id: 'use', label: 'Use' },
  { id: 'sip', label: 'Sip' },
  { id: 'pack', label: 'Pack' },
];

// Phone-like = only coarse pointers (no mouse or trackpad). Used for the landscape-only rule
// (OD12) from the first frame; the touch UI itself still waits for a real touch (B1 review M-2).
export function isPhoneLike() {
  return !!(window.matchMedia && matchMedia('(pointer: coarse)').matches && !matchMedia('(any-pointer: fine)').matches);
}

// Landscape only (OD12): in portrait, show the rotate overlay and block input.
export function guardPortrait(input) {
  document.body.classList.add('phone');
  const hint = document.getElementById('hint');
  if (hint) hint.style.display = 'none';   // "click to look" means nothing on a phone
  const check = () => {
    const p = window.innerHeight > window.innerWidth;
    input.enabled = !p;
    if (p) { input.stickMove.x = 0; input.stickMove.y = 0; input.releaseAll('portrait'); }
  };
  window.addEventListener('resize', check);
  window.addEventListener('orientationchange', check);
  check();
}

export function isTouchDevice(force) {
  if (force) return true;
  return (window.matchMedia && matchMedia('(pointer: coarse)').matches) || navigator.maxTouchPoints > 0;
}

export function attachTouch(input, root, { allowMouse = false, surface } = {}) {
  document.body.classList.add('touch');

  const layer = surface;   // the game canvas: receives stick and look touches

  const base = document.createElement('div');
  base.id = 'stick-base';
  const knob = document.createElement('div');
  knob.id = 'stick-knob';
  base.appendChild(knob);
  root.appendChild(base);

  // Safe-area probe: read env(safe-area-inset-*) as pixels.
  const probe = document.createElement('div');
  probe.id = 'safe-probe';
  root.appendChild(probe);
  let safe = { l: 0, r: 0, t: 0, b: 0 };
  const readSafe = () => {
    const cs = getComputedStyle(probe);
    safe = { l: parseFloat(cs.paddingLeft) || 0, r: parseFloat(cs.paddingRight) || 0,
             t: parseFloat(cs.paddingTop) || 0, b: parseFloat(cs.paddingBottom) || 0 };
  };
  readSafe();
  window.addEventListener('resize', readSafe);

  const okPointer = (e) => e.pointerType === 'touch' || e.pointerType === 'pen' || (allowMouse && e.pointerType === 'mouse');
  let stick = null;  // { id, cx, cy, ox, oy }: drawn centre + (touch-down point - centre)
  let look = null;   // { id, x, y }
  const R = CONFIG.STICK_RADIUS;
  const M = CONFIG.SAFE_MARGIN;

  const portrait = () => window.innerHeight > window.innerWidth;

  layer.addEventListener('pointerdown', (e) => {
    if (!okPointer(e) || portrait()) return;
    e.preventDefault();
    const leftHalf = e.clientX < window.innerWidth / 2;
    if (leftHalf && !stick) {
      // Spawn the stick where the thumb lands, kept >= 24 dp inside the safe area.
      const cx = Math.min(Math.max(e.clientX, safe.l + M + R), window.innerWidth / 2 - R);
      const cy = Math.min(Math.max(e.clientY, safe.t + M + R), window.innerHeight - safe.b - M - R);
      // Deflection is measured from the touch-down point, so landing outside the clamp zone
      // (e.g. the bottom-left corner) gives zero movement until the thumb actually moves.
      stick = { id: e.pointerId, cx, cy, ox: e.clientX - cx, oy: e.clientY - cy };
      base.style.left = (cx - R) + 'px';
      base.style.top = (cy - R) + 'px';
      base.classList.add('on');
      moveStick(e.clientX, e.clientY);
      layer.setPointerCapture?.(e.pointerId);
    } else if (!leftHalf && !look) {
      look = { id: e.pointerId, x: e.clientX, y: e.clientY };
      layer.setPointerCapture?.(e.pointerId);
    }
  });

  function moveStick(x, y) {
    let dx = x - stick.ox - stick.cx, dy = y - stick.oy - stick.cy;
    const len = Math.hypot(dx, dy);
    if (len > R) { dx *= R / len; dy *= R / len; }
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
    input.stickMove.x = dx / R;
    input.stickMove.y = -dy / R;   // thumb up = forward
  }

  layer.addEventListener('pointermove', (e) => {
    if (!okPointer(e)) return;
    if (stick && e.pointerId === stick.id) moveStick(e.clientX, e.clientY);
    else if (look && e.pointerId === look.id) {
      const s = CONFIG.TOUCH_LOOK_SENSITIVITY;
      input.addLook(-(e.clientX - look.x) * s, -(e.clientY - look.y) * s);
      look.x = e.clientX; look.y = e.clientY;
    }
  });

  const end = (e) => {
    if (!okPointer(e)) return;
    if (stick && e.pointerId === stick.id) {
      stick = null;
      input.stickMove.x = 0; input.stickMove.y = 0;
      knob.style.transform = '';
      base.classList.remove('on');
    }
    if (look && e.pointerId === look.id) look = null;
  };
  layer.addEventListener('pointerup', end);
  layer.addEventListener('pointercancel', end);

  // Buttons
  const buttons = {};
  const pad = document.createElement('div');
  pad.id = 'touch-buttons';
  root.appendChild(pad);
  for (const b of BUTTONS) {
    const el = document.createElement('button');
    el.className = 'tbtn';
    el.id = 'btn-' + b.id;
    el.type = 'button';
    el.textContent = b.label;
    el.setAttribute('aria-label', b.label);
    pad.appendChild(el);
    buttons[b.id] = el;

    el.addEventListener('pointerdown', (e) => {
      if (!okPointer(e)) return;
      e.preventDefault();
      e.stopPropagation();           // a touch that starts on a button never becomes look/move
      el.setPointerCapture?.(e.pointerId);
      el.classList.add('down');
      if (b.id === 'strike') input.strikeDown(e.timeStamp);
      else if (b.id === 'guard') input.emit('guard-start', 'touch');
      else if (b.id === 'dodge') input.requestDodge('touch');
      else input.emit(b.id, 'touch');
    });
    const up = (e) => {
      if (!el.classList.contains('down')) return;
      e.stopPropagation();
      el.classList.remove('down');
      if (b.id === 'strike') input.strikeUp('touch', e.timeStamp);
      else if (b.id === 'guard') input.emit('guard-end', 'touch');
    };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  // Flash the matching button whenever its action fires (keyboard too, for consistency).
  const flashMap = { strike: 'strike', heavy: 'strike', 'guard-start': 'guard', dodge: 'dodge', use: 'use', sip: 'sip', pack: 'pack' };
  input.on((action) => {
    const el = buttons[flashMap[action]];
    if (!el) return;
    el.classList.remove('flash');
    void el.offsetWidth; // restart the CSS animation
    el.classList.add('flash');
  });

  // Portrait: block input and show the rotate overlay (CSS handles the overlay).
  const checkOrientation = () => {
    const p = portrait();
    input.enabled = !p;
    if (p) {
      stick = null; look = null;
      input.stickMove.x = 0; input.stickMove.y = 0;
      base.classList.remove('on');
    }
  };
  window.addEventListener('resize', checkOrientation);
  window.addEventListener('orientationchange', checkOrientation);
  checkOrientation();

  return { buttons, getSafe: () => safe };
}
