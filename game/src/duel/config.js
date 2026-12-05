// B2 duel constants. Sources are cited per line.
//   T15 = pitches/T15-coreloop-v2.md (canonical, bible/02), T16 = pitches/T16-world.md,
//   T13 = pitches/T13-coreloop-merge.md, T11B = pitches/T11-B.md, T10B3 = pitches/T10-B-v3.md.
import { CONFIG } from '../config.js';

// [P] = a number I (Builder) had to invent for B2; nothing in the docs fixes it. Tune in playtests.
// Units: metres, seconds, degrees where the name ends in _DEG.

export const DUEL = {
  // ---------------- Player ----------------
  HEALTH_MAX: 100,          // T11B / T15 r28 table ("100 / 200 hp" base / full relics)
  STAMINA_MAX: 100,         // T15 r20
  STAMINA_REGEN: 40,        // T15 r20: +40/s ...
  STAMINA_IDLE_DELAY: 0.6,  // T15 r20: ... after 0.6 s idle
  STRIKE_COST: 10,          // T15 r20
  HEAVY_COST: 25,           // T15 r20
  DODGE_COST: 20,           // T15 r22 (Staff)
  GUARD_COST_FACTOR: 0.5,   // T15 r23: guarding a guard-move costs stamina = half its damage
  SIPS_BASE: 3,             // T15 r20
  SIP_HEAL: 50,             // T15 r20
  SIP_TIME: 1.0,            // T15 r20: drink over 1.0 s at walk speed; a hit cancels it and the sip is spent
  CRACK_MAX: 1,             // T15 r13: at most 1 crack = -1 sip of capacity
  MEND_BELOW_S: 300,        // T15 r14: crack mends on walking up alive to camp after >= 5 min below the sky line
  CAMP_KNEEL_S: 3,          // T15 r38: 3 s kneel, a hit cancels
  DEATH_ANIM_S: 2.0,        // T15 r43: 2 s death animation
  FADE_IN_S: 0.8,           // [P] fade back in at camp
  WALK_SPEED: CONFIG.WALK_SPEED, // D-011: 3.0 m/s, shared with the open world
  GUARD_MOVE_FACTOR: 0.5,   // [P] walk speed multiplier while guarding
  PLAYER_RADIUS: 0.4,       // T15 r25 ("0.4 m (body)")
  EYE_HEIGHT: 1.6,          // B1 CONFIG.EYE_HEIGHT; T15 r27 eye band = eye height +-0.6 m = 1.0-2.2 m
  EYE_BAND: [1.0, 2.2],     // T15 r27
  TELL_CONE_DEG: 25,        // T15 r27: tell part within +-25 deg of view centre
  TELL_SOUND_LEAD: 0.5,     // T15 r27: sound >= 0.5 s ahead of impact
  TELL_CLEARANCE: 2.0,      // T15 r27: giant collision keeps you >= 2.0 m from tell bones

  // ---------------- Weapon: the Staff (the only weapon in B2) ----------------
  STAFF: {
    strike: 10, heavy: 18,  // T15 r21
    cycle: 0.5,             // T15 r21: strike cycle 0.50 s
    heavyCycle: 0.9,        // [P] heavy cycle (not specified)
    hitAt: 0.15,            // [P] contact frame of the jab
    heavyHitAt: 0.25,       // [P] contact frame of the heavy
    reach: 2.8,             // [P] from player centre to the giant's surface (Pike is 3.5 m in T15 r21, so Staff < 3.5)
    arcDeg: 40,             // [P] half-angle of the hit cone
  },
  HEAVY_HOLD_S: 0.4,        // T15 F (also B1 CONFIG.HEAVY_HOLD_S)
  INPUT_BUFFER_S: 0.2,      // [P] a press this close to the end of a strike is queued

  // ---------------- Dodge (T15 r22, Staff) ----------------
  DODGE_DIST: 2.5,
  DODGE_TIME: 0.4,
  IFRAMES: 0.3,             // i-frames for the first 0.3 s
  // T10B3: "backstep if centred" when no move input

  // ---------------- Feedback (T10 F3, T11B feedback line) ----------------
  HITSTOP_STRIKE: 0.04,     // T11B: Staff 40 ms
  HITSTOP_HEAVY: 0.07,      // [P]
  HITSTOP_HURT: 0.06,       // [P] when the player is hit
  GIANT_FLASH_S: 0.08,      // [P] white flash on the giant per hit
  HUD_SHAKE_PX: 6,          // [P] HUD (not camera) shake amplitude on being hit (T10 F3)
  HUD_SHAKE_S: 0.25,        // [P]
  DAMAGE_NUMBERS: false,    // spec: damage numbers OFF (P3: no numbers on screen)

  // ---------------- Soft lock (T10B3 touch layout + T15 r27 + T13 tells line) ----------------
  LOCK_RANGE: 15,           // T10B3: "nearest screen centre within 15 m"
  LOCK_ACQUIRE_DEG: 30,     // [P] a lock point must be within this of view centre to be picked
  LOCK_BREAK_DEG: 50,       // [P] the lock lets go past this (player looked away)
  LOCK_PITCH_ZERO_DIST: 6,  // T15 r27: while the target is <= 6 m, lock holds pitch at 0 deg
  LOCK_MAX_PITCH_DEG: 15,   // T13: +15 deg max beyond 6 m
  LOCK_FOLLOW: 5,           // [P] soft-follow rate (1/s); stronger while guarding (T13: "while Guard is held the lock turns the camera")
  LOCK_FOLLOW_GUARD: 10,    // [P]

  // ---------------- Saltback, G1 (T15 r28, T16 giants table + section 4 r17/r19) ----------------
  GIANT: {
    name: 'Saltback',
    hp: 400,                // T15 r28 G1
    hit: 40,                // T15 r28 G1
    tell: 1.2,              // T15 r28 G1: 1.24 - 0.04*1
    size: 5.0,              // T16: 5.0 + (rank-1)/3 = 5.0 m nose to tail
    wakeIn: 8,              // T16 r17: wakes when you are 8 m in past the threshold
    ballRadius: 2.0,        // T15 r25: 4 m ball
    rollSpeed: 11,          // [P]
    rollTurnDeg: 50,        // [P] homing turn rate while rolling, deg/s
    rollCommitTime: 0.6,    // [P] stops homing 0.6 s before contact. Simulated dodge window: start a 2.5 m
                            //     side dodge 0.24-0.61 s before contact (0.37 s wide >= T15 r23's 0.2 s).
                            //     (A 4 m commit distance left NO window: homing re-aimed after the dodge.)
    rollOvershoot: 6,       // [P] keeps rolling this far past you
    ringsMin: 2, ringsMax: 3, // T16 r19: rolls 2-3 rings
    uncurlOpen: 1.0,        // [P] opening length; T15 r23 needs >= 0.8 s
    slamRange: 6,           // T16 r19: rear-slam if you are <= 6 m in front
    slamHalfWidth: 1.6,     // [P] slam strip half-width; 1.6 + 0.4 body = 2.0 <= 2.5 dodge (dodge-move)
    slamLength: 5.7,        // [P] strip length from her nose
    slamRecover: 1.0,       // [P] head-down recovery after the slam (punishable)
    shedRadius: 8,          // T15 r25: 8 m spray
    shedTime: 0.8,          // T15 r25: over 0.8 s (>= 0.6 s, so no dodge clears it)
    shedRecover: 0.8,       // [P]
    shedEveryUncurls: 4,    // T16 r19: sheds on 1 in 4 uncurls
    shedAt: [0.25, 0.5, 0.75], // T15 r26 / T16 r19: crack and shed at 25/50/75 % damage
    flakeEvery: 0.05,       // T15 r26: plates flake every 5 % of HP
    plates: 20,             // = 1 / flakeEvery
    walkSpeed: 2.0,         // [P]
    turnDeg: 100,           // [P] deg/s
    thinkMin: 0.9, thinkMax: 1.5, // [P] pause between moves
    wakeTime: 1.6,          // [P] uncurl-and-rise on waking (harmless)
    keepFromWall: 15,       // [P] her centre stays within this radius of the dome centre (T15 r17: never leaves the chamber)
  },

  // ---------------- Arena: the Salt Bell, graybox (T16 r17) ----------------
  ARENA: {
    radius: 20,             // T16 r17: 40 m dome
    height: 14,             // T16 r17
    wallHeight: 4,          // [P] doorway height
    doorHalf: 2,            // [P] doorway 4 m wide (T15 r34 <= 3 m is for outdoor doorways; lair threshold is graybox) [P]
    corridorEnd: -31,       // [P] tunnel from the threshold (x = -20) to the open-sky camp gully
    camp: { x: -40, z: 0 }, // [P] camp fire spot (outdoors, sky above, T15 r38)
    campBox: { x0: -47, x1: -31, z: 7.6 }, // [P] walkable gully
    giantHome: { x: 4, z: 0 }, // [P] where she sleeps
    useRange: 2.0,          // T15 F: Use <= 2 m
  },

  SAVE_KEY: 'ptlh.b2.duel.v1',
  SEED: 1805,               // [P] seed for her move choices (2 or 3 rings, flake order)
};
