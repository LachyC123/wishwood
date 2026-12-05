// B2 combat prototype: a first-person duel against a graybox Saltback (G1) in the Salt Bell.
// Reached with ?scene=duel. ?fresh=1 clears the duel save first. ?debug=1 enables the debug
// overlay (backquote) and the window.__wishwood test hook.
import * as THREE from 'three';
import { CONFIG, readUrlOverrides } from '../config.js';
import { PixelRenderer } from '../pixel.js';
import { Input, attachDesktop } from '../input.js';
import { attachTouch, guardPortrait, isPhoneLike } from '../touch.js';
import { DebugOverlay } from '../debug.js';
import { DUEL } from './config.js';
import { Arena } from './arena.js';
import { Saltback } from './saltback.js';
import { Fighter } from './fighter.js';
import { Hud } from './hud.js';
import { ViewModel } from './viewmodel.js';
import { Sfx } from './sfx.js';
import { DuelSave } from './save.js';

const over = readUrlOverrides();
const query = new URLSearchParams(location.search);
if (over.MAX_UPSCALE !== undefined) CONFIG.MAX_UPSCALE = over.MAX_UPSCALE;
document.body.classList.add('duel');

const root = document.getElementById('app');
const canvas = document.getElementById('view');
let pixel;
try {
  pixel = new PixelRenderer(canvas);
} catch (err) {
  document.getElementById('fatal').style.display = 'flex';
  throw err;
}

// ---------------------------------------------------------------- scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9fc3dc);       // sky, seen only from the camp gully
scene.fog = new THREE.Fog(0x75848f, 30, 95);        // [P]
scene.add(new THREE.HemisphereLight(0xe6eef2, 0x3e3934, 2.2));
const sun = new THREE.DirectionalLight(0xffffff, 1.4);
sun.position.set(-10, 30, 8);
scene.add(sun);

const camera = new THREE.PerspectiveCamera(CONFIG.FOV_Y_DEG, 16 / 9, 0.05, 400);
camera.rotation.order = 'YXZ';
scene.add(camera);   // the viewmodel is a child of the camera

let gameTime = 0;
const clock = () => gameTime;
const sfx = new Sfx();
sfx.clock = clock;
const arena = new Arena(scene);
const giant = new Saltback(scene, sfx, clock);
const input = new Input();
const hud = new Hud(root);
const viewmodel = new ViewModel(camera);
const save = new DuelSave(DUEL.SAVE_KEY);

// ---------------------------------------------------------------- feedback hooks
const toastEl = document.getElementById('toast');
let toastT = 0;
function toast(text, time = 1.6) {
  if (!text) { toastT = 0; toastEl.classList.remove('on'); return; }
  toastEl.textContent = text; toastEl.classList.add('on'); toastT = time;
}

let hitstop = 0;
let fadeIn = 0;
const log = [];   // notable game events for the test report
const fx = {
  hitstop: (s) => { hitstop = Math.max(hitstop, s); },
  hurt: () => hud.hurt(),
  guardShake: () => hud.shake(3, 0.12),
  toast,
  save: (reason) => writeSave(reason),
  onDeath: () => log.push({ t: gameTime, ev: 'death', crack: fighter.crack }),
  respawn: () => respawnAtCamp(),
  rest: () => restAtCamp(),
};
const fighter = new Fighter(input, arena, sfx, fx);

const CAMP_SPAWN = { x: DUEL.ARENA.camp.x + 1.6, z: 0, yaw: -Math.PI / 2 };   // beside the fire, facing the tunnel
const THRESHOLD_SPAWN = { x: -DUEL.ARENA.radius + 1.2, z: 0, yaw: -Math.PI / 2 };

function ledger() {
  return {
    health: +fighter.health.toFixed(2), sips: fighter.sips, crack: fighter.crack, deaths: fighter.deaths,
    yielded: giant.yielded, inLair: fighter.inLair, belowS: +fighter.belowS.toFixed(1), dead: !!fighter.dying,
  };
}
let lastSig = '';
function writeSave(reason) {
  const l = ledger();
  lastSig = [Math.ceil(l.health), l.sips, l.crack, l.inLair, l.yielded, l.dead].join('|');
  save.write(l, reason);
}

function respawnAtCamp() {
  // T15 r12-13: every death wakes you at your last camp, full health, flask cracked (1 sip fewer).
  fighter.dying = null;
  fighter.health = DUEL.HEALTH_MAX;
  fighter.stamina = DUEL.STAMINA_MAX;
  fighter.sips = fighter.sipCap;
  fighter.belowS = 0;
  fighter.placeAt(CAMP_SPAWN.x, CAMP_SPAWN.z, CAMP_SPAWN.yaw);
  if (!giant.yielded) giant.reset();    // T15 r16: unbeaten giants are full after any reset
  fadeIn = DUEL.FADE_IN_S;
  log.push({ t: gameTime, ev: 'respawn', sips: fighter.sips, sipCap: fighter.sipCap, crack: fighter.crack });
  writeSave('respawn');
  toast('You wake by the fire. The flask is cracked.', 2.5);
}

function restAtCamp() {
  // T15 r9, r14, r38: camp raises health and sips; the crack mends only after >= 5 min below.
  let mended = false;
  if (fighter.crack > 0 && fighter.belowS >= DUEL.MEND_BELOW_S) { fighter.crack = 0; mended = true; }
  fighter.health = DUEL.HEALTH_MAX;
  fighter.sips = fighter.sipCap;
  fighter.belowS = 0;
  if (!giant.yielded) giant.reset();
  sfx.play('camp');
  log.push({ t: gameTime, ev: 'camp', mended });
  writeSave('camp');
  toast(mended ? 'Rested. The flask is mended.' : 'Rested.', 2);
}

giant.onYield = () => {
  // OD13: she yields, bows and stops. T15 r14: a yield mends the crack.
  fighter.crack = 0;
  log.push({ t: gameTime, ev: 'yield' });
  writeSave('yield');
  toast('Saltback yields.', 3);
};

// ---------------------------------------------------------------- load the save
function loadSave() {
  if (query.get('fresh') === '1') save.clear();
  const s = save.load();
  if (!s) { fighter.placeAt(CAMP_SPAWN.x, CAMP_SPAWN.z, CAMP_SPAWN.yaw); writeSave('new'); return 'new'; }
  fighter.crack = Math.min(DUEL.CRACK_MAX, s.crack | 0);
  fighter.deaths = s.deaths | 0;
  if (s.yielded) giant.setYielded();
  if (s.dead || !(s.health > 0)) {
    // T15 r43: a ledger at <= 0 loads as a death. A reload after a lethal hit is a death.
    if (!s.dead) { fighter.crack = Math.min(DUEL.CRACK_MAX, fighter.crack + 1); fighter.deaths++; }
    fighter.health = DUEL.HEALTH_MAX;
    fighter.sips = fighter.sipCap;
    fighter.placeAt(CAMP_SPAWN.x, CAMP_SPAWN.z, CAMP_SPAWN.yaw);
    log.push({ t: 0, ev: 'loaded-as-death', crack: fighter.crack });
    writeSave('death-on-load');
    return 'death';
  }
  fighter.health = Math.min(DUEL.HEALTH_MAX, s.health);
  fighter.sips = Math.max(0, Math.min(fighter.sipCap, s.sips | 0));
  fighter.belowS = s.belowS || 0;
  // T15 r44: a reload mid-fight returns you where the enemy woke, with the ledger's exact health
  // and sips; the giant is back at her post at full health.
  const at = s.inLair ? THRESHOLD_SPAWN : CAMP_SPAWN;
  fighter.placeAt(at.x, at.z, at.yaw);
  writeSave('load');
  return s.inLair ? 'mid-fight' : 'camp';
}
const loadedAs = loadSave();

// ---------------------------------------------------------------- input front ends
let paused = false;
input.on((action) => {
  if (action === 'pack' && !fighter.dying) {
    paused = !paused;
    fighter.paused = paused;
    hud.setPaused(paused);
    if (paused) input.releaseAll('pause');
  }
});

const debug = over.debug ? new DebugOverlay(root, false) : null;
const desktop = attachDesktop(input, canvas, {
  onToggleDebug: debug ? () => debug.toggle() : null,
  mouseIsTouch: () => over.forceTouch,
});
const hint = document.getElementById('hint');
hint.innerHTML = 'Click to fight &middot; WASD move &middot; LMB strike (hold: heavy) &middot; RMB guard &middot; Space dodge &middot; Q sip &middot; E use &middot; Tab pack';
let touchUi = null;
const enableTouch = () => {
  if (touchUi) return;
  touchUi = attachTouch(input, root, { allowMouse: over.forceTouch, surface: canvas });
  hint.style.display = 'none';
};
if (isPhoneLike()) guardPortrait(input);
if (over.forceTouch) enableTouch();
else window.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') enableTouch(); }, { capture: true });
document.addEventListener('pointerlockchange', () => {
  hint.style.display = desktop.isLocked() || touchUi ? 'none' : '';
});

const resize = () => pixel.resize(camera);
window.addEventListener('resize', resize);
window.addEventListener('orientationchange', resize);
if (window.visualViewport) window.visualViewport.addEventListener('resize', resize);
resize();

// ---------------------------------------------------------------- loop
const stats = { fps: 0, frameMs: 0, drawCalls: 0, triangles: 0, frames: 0 };
let fpsFrames = 0, fpsTime = 0;
let last = performance.now();
let prevInLair = fighter.inLair;

function frame(now) {
  requestAnimationFrame(frame);
  const rawDt = (now - last) / 1000;
  last = now;
  const dt = Math.min(rawDt, 0.1);
  resize();

  if (!paused) {
    if (hitstop > 0) {
      hitstop = Math.max(0, hitstop - dt);   // hit-stop: the fight freezes for a few frames
    } else {
      gameTime += dt;
      fighter.update(dt, giant);
      giant.update(dt, fighter, gameTime);
      // Living retry (T15 r11): stepping back over the threshold resets an awake giant to full.
      const inLair = fighter.inLair;
      if (prevInLair && !inLair && giant.awake && !fighter.dying) {
        giant.reset();
        log.push({ t: gameTime, ev: 'living-retry' });
      }
      prevInLair = inLair;
      arena.update(dt);
    }
  }

  // Ledger: written on every change of health (whole points), sips, crack or chamber (T15 r42).
  const l = ledger();
  const sig = [Math.ceil(l.health), l.sips, l.crack, l.inLair, l.yielded, l.dead].join('|');
  if (sig !== lastSig) writeSave('ledger');

  // Camera: eye height; on death the view sinks and tilts. No camera shake (T10 F3).
  const drop = fighter.eyeDrop;
  camera.position.set(fighter.x, DUEL.EYE_HEIGHT - drop * 1.1, fighter.z);
  camera.rotation.set(fighter.pitch - drop * 0.3, fighter.yaw, drop * 0.5);
  viewmodel.update(dt, fighter, input);

  // Fade: out over the 2 s death, back in at camp.
  if (fighter.dying) hud.setFade(fighter.dying.t / DUEL.DEATH_ANIM_S);
  else if (fadeIn > 0) { fadeIn = Math.max(0, fadeIn - dt); hud.setFade(fadeIn / DUEL.FADE_IN_S); }
  else if (hud.fade !== 0) hud.setFade(0);

  hud.update(dt, fighter);
  // D-010: the Use button is always visible; it highlights only when the crosshair is on a
  // plainly visible interactable in reach (here: the camp fire).
  const ready = !!fighter.useTarget && !fighter.busy;
  hud.setPrompt(ready ? (touchUi ? 'Use: rest by the fire' : 'E  rest by the fire') : '');
  if (touchUi) touchUi.buttons.use.classList.toggle('ready', ready);

  pixel.render(scene, camera);

  const info = pixel.renderer.info.render;
  stats.drawCalls = info.calls; stats.triangles = info.triangles; stats.frames++;
  fpsFrames++; fpsTime += rawDt;
  if (fpsTime >= 0.5) { stats.fps = fpsFrames / fpsTime; stats.frameMs = 1000 * fpsTime / fpsFrames; fpsFrames = 0; fpsTime = 0; }
  if (toastT > 0) { toastT -= dt; if (toastT <= 0) toastEl.classList.remove('on'); }
  if (debug) debug.update(dt, getStats());
}

// ---------------------------------------------------------------- stats + debug hook
function getStats() {
  const f = fighter;
  return {
    scene: 'duel', fps: stats.fps, frameMs: stats.frameMs, frames: stats.frames,
    drawCalls: stats.drawCalls, triangles: stats.triangles,
    lowW: pixel.lowW, lowH: pixel.lowH, canvasW: canvas.width, canvasH: canvas.height, dpr: pixel.dpr,
    touchUi: !!touchUi, inputEnabled: input.enabled, pointerLocked: desktop.isLocked(), paused, loadedAs,
    gameTime, hitstop,
    player: {
      x: f.x, z: f.z, yaw: f.yaw, pitch: f.pitch, health: f.health, stamina: f.stamina, sips: f.sips,
      sipCap: f.sipCap, crack: f.crack, deaths: f.deaths, guarding: f.guarding, iframes: f.iframes,
      acting: !!f.action, dodging: !!f.dodge, drinking: !!f.drink, kneeling: !!f.kneel, dying: !!f.dying, inLair: f.inLair,
      belowS: f.belowS, lock: f.lock, useTarget: f.useTarget, stats: { ...f.stats },
    },
    giant: {
      state: giant.state, hp: giant.hp, maxHp: giant.maxHp, flaked: giant.flaked, curled: giant.curled,
      x: giant.x, z: giant.z, heading: giant.heading, yielded: giant.yielded, ai: giant.ai,
      attack: giant.attack && { kind: giant.attack.kind, answer: giant.attack.answer, telling: giant.attack.telling, done: giant.attack.done },
      distToSurface: giant.distToSurface(f.x, f.z), pendingSheds: giant.pendingSheds,
    },
    actionCounts: { ...input.actionCounts },
    saveWrites: save.writes, debugVisible: !!(debug && debug.visible),
    damageNumbers: DUEL.DAMAGE_NUMBERS,
  };
}

if (debug) {
  debug.update = function (dt, s) {
    if (!this.visible) return;
    this._acc += dt;
    if (this._acc < 0.25) return;
    this._acc = 0;
    const p = s.player, g = s.giant;
    this.el.textContent =
      `FPS      ${s.fps.toFixed(1)}  (${s.frameMs.toFixed(1)} ms)\n` +
      `draws    ${s.drawCalls}   tris ${s.triangles}\n` +
      `player   hp ${p.health.toFixed(0)} st ${p.stamina.toFixed(0)} sips ${p.sips}/${p.sipCap} crack ${p.crack}\n` +
      `giant    ${g.state} hp ${g.hp} flaked ${g.flaked}\n` +
      `lock     ${p.lock ? p.lock.id : '-'}   render ${s.lowW}x${s.lowH}`;
  };
  window.__wishwood = {
    getStats,
    config: DUEL,
    input,   // the shared action layer (mouse, keys and touch all feed it); tests may drive it
    duel: {
      setPlayer(o = {}) {
        if (o.x !== undefined) fighter.x = o.x;
        if (o.z !== undefined) fighter.z = o.z;
        if (o.yaw !== undefined) fighter.yaw = o.yaw;
        if (o.pitch !== undefined) fighter.pitch = o.pitch;
        if (o.health !== undefined) fighter.health = o.health;
        if (o.stamina !== undefined) fighter.stamina = o.stamina;
        if (o.sips !== undefined) fighter.sips = o.sips;
        prevInLair = fighter.inLair;
      },
      faceGiant() { fighter.yaw = Math.atan2(-(giant.x - fighter.x), -(giant.z - fighter.z)); fighter.pitch = 0; },
      giantAI(on) { giant.ai = !!on; },
      wakeGiant() { if (giant.state === 'sleep') { giant.state = 'idle'; giant.stateT = 0; giant.thinkT = 1; giant.curled = false; } },
      placeGiant(x, z, heading) { giant.x = x; giant.z = z; if (heading !== undefined) giant.heading = heading; },
      forceMove: (k) => giant.forceMove(k),
      setGiantHp(n) { giant.hp = n; },
      tellBone: () => giant.tellBone(fighter.x, fighter.z),
      timeToImpact: () => giant.timeToImpact(fighter.x, fighter.z),
      events: () => giant.events.slice(),
      log: () => log.slice(),
      sfxLog: () => sfx.log.slice(),
      saved: () => save.load(),
      clearSave: () => save.clear(),
      camera: () => ({ x: camera.position.x, y: camera.position.y, z: camera.position.z, yaw: fighter.yaw, pitch: fighter.pitch, fovY: camera.fov, aspect: camera.aspect }),
    },
  };
}

requestAnimationFrame((t) => { last = t; frame(t); });
document.body.classList.add('ready');
