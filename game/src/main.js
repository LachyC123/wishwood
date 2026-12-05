// B1 engine skeleton entry point.
import * as THREE from 'three';
import { CONFIG, readUrlOverrides } from './config.js';
import { PixelRenderer } from './pixel.js';
import { TerrainStreamer } from './terrain.js';
import { DayNight } from './sky.js';
import { Landmark } from './landmark.js';
import { Player } from './player.js';
import { Input, attachDesktop } from './input.js';
import { attachTouch, guardPortrait, isPhoneLike } from './touch.js';
import { DebugOverlay } from './debug.js';

const over = readUrlOverrides();
const seed = over.SEED ?? CONFIG.SEED;
const startT = over.START_TIME_OF_DAY ?? CONFIG.START_TIME_OF_DAY;
if (over.MAX_UPSCALE !== undefined) CONFIG.MAX_UPSCALE = over.MAX_UPSCALE;
if (over.DAY_LENGTH_S !== undefined) CONFIG.DAY_LENGTH_S = over.DAY_LENGTH_S;

const root = document.getElementById('app');
const canvas = document.getElementById('view');

let pixel;
try {
  pixel = new PixelRenderer(canvas);
} catch (err) {
  document.getElementById('fatal').style.display = 'flex';
  throw err; // surfaces as a real error: WebGL is required
}

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(CONFIG.FOV_Y_DEG, 16 / 9, CONFIG.NEAR, CONFIG.FAR);
camera.rotation.order = 'YXZ';

// Floating origin: scene space = world space - origin. Only x/z are shifted (heights stay small).
const origin = { x: 0, z: 0 };
let originShifts = 0;

const terrain = new TerrainStreamer(scene, seed);
const sky = new DayNight(scene, startT);
const landmark = new Landmark(scene, (x, z) => terrain.groundHeight(x, z));
landmark.place(origin);

const input = new Input();
const player = new Player(input, terrain);
player.faceTowards(landmark.worldX, landmark.worldZ);

// Debug overlay + window.__wishwood exist only with ?debug=1 (B1 review S-2). The overlay starts
// hidden; backquote toggles it.
const debug = over.debug ? new DebugOverlay(root, false) : null;
const desktop = attachDesktop(input, canvas, {
  onToggleDebug: debug ? () => debug.toggle() : null,
  mouseIsTouch: () => over.forceTouch,
});
// Touch UI appears on the first real touch (or ?touch=1), never just because the screen could be
// touched: touchscreen laptops keep mouse + keyboard (B1 review M-2).
let touchUi = null;
const enableTouch = () => {
  if (touchUi) return;
  touchUi = attachTouch(input, root, { allowMouse: over.forceTouch, surface: canvas });
  hint.style.display = 'none';
};

// Action feedback: B1 buttons only log and flash.
const toast = document.getElementById('toast');
let toastT = 0;
const LABEL = { strike: 'Strike', heavy: 'Heavy strike', 'guard-start': 'Guard', 'guard-end': null,
                dodge: 'Dodge', use: 'Use', sip: 'Sip', pack: 'Pack' };
input.on((action, source) => {
  console.info(`[action] ${action} (${source})`);
  const label = LABEL[action];
  if (!label) return;
  toast.textContent = label + (action === 'dodge' ? '' : ' (placeholder)');
  toast.classList.add('on');
  toastT = 0.7;
});

const hint = document.getElementById('hint');
if (isPhoneLike()) guardPortrait(input);
if (over.forceTouch) enableTouch();
else window.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') enableTouch(); }, { capture: true });
document.addEventListener('pointerlockchange', () => {
  hint.style.display = desktop.isLocked() || touchUi ? 'none' : '';
});

// Build the nearby world before the first frame, then stream under a time budget.
terrain.update(player.x, player.z, origin, { buildAll: true });

function maybeShiftOrigin() {
  const dx = player.x - origin.x, dz = player.z - origin.z;
  if (Math.hypot(dx, dz) <= CONFIG.ORIGIN_SHIFT_DISTANCE) return;
  origin.x = Math.round(player.x / CONFIG.CHUNK_SIZE) * CONFIG.CHUNK_SIZE;
  origin.z = Math.round(player.z / CONFIG.CHUNK_SIZE) * CONFIG.CHUNK_SIZE;
  terrain.shiftOrigin(origin);
  landmark.place(origin);
  originShifts++;
  console.info(`[world] floating origin shifted to ${origin.x}, ${origin.z}`);
}

const resize = () => pixel.resize(camera);
window.addEventListener('resize', resize);
window.addEventListener('orientationchange', resize);
if (window.visualViewport) window.visualViewport.addEventListener('resize', resize);
resize();

// Frame stats
const stats = { fps: 0, frameMs: 0, drawCalls: 0, triangles: 0, frames: 0 };
let fpsFrames = 0, fpsTime = 0;
let last = performance.now();

function frame(now) {
  requestAnimationFrame(frame);
  const rawDt = (now - last) / 1000;
  last = now;
  const dt = Math.min(rawDt, 0.1);
  resize(); // cheap no-op unless the size changed (covers browsers that miss resize events)

  player.update(dt);
  maybeShiftOrigin();
  terrain.update(player.x, player.z, origin);

  camera.position.set(player.x - origin.x, player.eyeY, player.z - origin.z);
  camera.rotation.set(player.pitch, player.yaw, 0);
  camera.updateMatrixWorld();

  sky.update(dt, camera.position);
  landmark.update(player.x, player.z, sky.fogColor);

  pixel.render(scene, camera);

  const info = pixel.renderer.info.render;
  stats.drawCalls = info.calls;
  stats.triangles = info.triangles;
  stats.frames++;
  fpsFrames++; fpsTime += rawDt;
  if (fpsTime >= 0.5) { stats.fps = fpsFrames / fpsTime; stats.frameMs = 1000 * fpsTime / fpsFrames; fpsFrames = 0; fpsTime = 0; }

  if (toastT > 0) { toastT -= dt; if (toastT <= 0) toast.classList.remove('on'); }
  if (debug) debug.update(dt, getStats());
}

function getStats() {
  return {
    fps: stats.fps, frameMs: stats.frameMs, frames: stats.frames,
    drawCalls: stats.drawCalls, triangles: stats.triangles,
    chunks: terrain.count, chunkQueue: terrain.pending,
    chunkBuilds: terrain.stats.built, chunkUnloads: terrain.stats.unloaded,
    chunkPool: terrain.pool.length, maxChunkBuildMs: +terrain.stats.maxBuildMs.toFixed(2),
    pos: { x: player.x, y: player.y, z: player.z }, grounded: player.grounded,
    yaw: player.yaw, pitch: player.pitch,
    groundAtPlayer: terrain.groundHeight(player.x, player.z),
    origin: { x: origin.x, z: origin.z }, originShifts,
    cameraScenePos: { x: camera.position.x, y: camera.position.y, z: camera.position.z },
    timeOfDay: sky.t, clock: sky.clock, sunElevation: sky.elevation,
    landmarkDistance: landmark.distance,
    lowW: pixel.lowW, lowH: pixel.lowH, canvasW: canvas.width, canvasH: canvas.height, dpr: pixel.dpr,
    touchUi: !!touchUi, inputEnabled: input.enabled, dodges: player.dodges,
    distanceWalked: player.distanceWalked, actionCounts: { ...input.actionCounts },
    debugVisible: !!(debug && debug.visible), seed,
  };
}

// Test/debug hook: only with ?debug=1 (B1 review S-2).
if (over.debug) window.__wishwood = {
  getStats,
  teleport: (x, z) => { player.teleport(x, z); },
  setTimeOfDay: (t) => { sky.t = ((t % 1) + 1) % 1; },
  config: CONFIG,
};

requestAnimationFrame((t) => { last = t; frame(t); });
document.body.classList.add('ready');
