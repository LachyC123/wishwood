// B1 engine skeleton constants. Every number marked [P] is a proposal to be tuned in playtests.
// Units: metres, seconds, radians unless noted.

export const CONFIG = {
  // --- World seed (override with ?seed=123) ---
  SEED: 20261205,

  // --- Pixel look ---
  RENDER_WIDTH: 480,          // [P] low-res target width in pixels; height follows the canvas aspect
  DPR_CAP: 2,                 // cap for devicePixelRatio on the final (upscale) canvas (T7 F4)
  MAX_UPSCALE: 0,             // [P] upscale canvas backing <= this x RENDER_WIDTH; 0 = off (override ?upscale=)

  // --- Camera ---
  FOV_Y_DEG: 65,              // [P] vertical field of view
  NEAR: 0.2,
  FAR: 6000,                  // must reach the distant landmark

  // --- Terrain chunks ---
  CHUNK_SIZE: 128,            // [P] metres per square chunk side
  CHUNK_SEGMENTS: 32,         // [P] quads per chunk side (4 m quads)
  VIEW_RADIUS_CHUNKS: 3,      // [P] chunks kept loaded around the player (circle)
  UNLOAD_MARGIN_CHUNKS: 1,    // hysteresis: unload only beyond radius + margin
  CHUNK_BUILD_BUDGET_MS: 4,   // [P] main-thread time per frame for building chunks (B1: no worker)

  // --- Floating origin ---
  ORIGIN_SHIFT_DISTANCE: 2000, // [P] shift the world when the player is this far from the origin

  // --- Fog (distance) ---
  FOG_NEAR: 90,               // [P]
  FOG_FAR: 380,               // [P] a little inside the loaded radius so chunk edges never show

  // --- Day / night ---
  DAY_LENGTH_S: 2160,         // T15 r19: a day is 36 min [P] (override ?daylen=<seconds> for demos)
  DAY_FRACTION: 24 / 36,      // T15 r19: 24 min day, 12 min night
  START_TIME_OF_DAY: 0.33,    // cycle fraction: 0.25 = sunrise, ~0.583 = noon, ~0.917 = sunset, 0/1 = mid-night (override ?t=)

  // --- Landmark (placeholder) ---
  LANDMARK_WORLD_X: 620,      // [P] placeholder position, about 1.3 km from spawn
  LANDMARK_WORLD_Z: -1150,
  LANDMARK_HEIGHT: 230,       // [P]
  LANDMARK_HAZE_START: 300,   // distance where the landmark starts to fade into haze
  LANDMARK_HAZE_END: 3500,    // distance of maximum haze
  LANDMARK_HAZE_MAX: 0.72,    // never fully fogged: it must read from afar

  // --- Player ---
  EYE_HEIGHT: 1.6,
  WALK_SPEED: 3.0,            // D-011: canonical walking pace 3.0 m/s (matches T15 r4 band speed)
  GRAVITY: 22,                // [P] m/s^2
  GROUND_SNAP: 0.6,           // keeps the player glued to the ground walking downhill
  MOUSE_SENSITIVITY: 0.0022,  // rad per pixel (pointer lock)
  TOUCH_LOOK_SENSITIVITY: 0.0055, // rad per CSS pixel of drag
  PITCH_LIMIT: 1.45,

  // --- Dodge placeholder (short dash) ---
  DODGE_DISTANCE: 5,          // [P] metres
  DODGE_TIME: 0.22,           // [P] seconds
  DODGE_COOLDOWN: 0.45,       // [P] seconds

  // --- Touch ---
  STICK_RADIUS: 56,           // CSS px (~dp) travel of the floating stick
  SAFE_MARGIN: 24,            // T15 rule 37: controls sit >= 24 dp inside the safe area
  HEAVY_HOLD_S: 0.4,          // T15 F: Strike hold >= 0.4 s = heavy (log only in B1)
};

// URL overrides for testing: ?seed=, ?t=, ?daylen=, ?debug=1, ?touch=1
export function readUrlOverrides() {
  const q = new URLSearchParams(location.search);
  const out = {};
  if (q.has('seed')) {                       // ?seed=0 is a valid seed (B1 review N-3)
    const n = parseInt(q.get('seed'), 10);
    if (Number.isFinite(n)) out.SEED = n;
  }
  if (q.has('daylen')) { const d = parseFloat(q.get('daylen')); if (d > 0) out.DAY_LENGTH_S = d; }
  if (q.has('t')) out.START_TIME_OF_DAY = ((parseFloat(q.get('t')) % 1) + 1) % 1;
  if (q.has('upscale')) out.MAX_UPSCALE = Math.max(0, parseFloat(q.get('upscale')) || 0);
  out.debug = q.get('debug') === '1';
  out.forceTouch = q.get('touch') === '1';
  return out;
}
