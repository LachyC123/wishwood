// Saltback (G1), GRAYBOX. A soot-black pangolin with salt-crusted seams (T16 giants table), 5.0 m
// nose to tail. Fixed stats (OD8, T15 r28). No health bar: 20 back plates flake one per 5 % of HP
// lost (T15 r26). At 0 HP she yields: bows and stops (OD13). She never dies.
//
// Moves (T16 G1 row + section 4 r19), each with exactly one answer (T15 r23):
//   ring-roll   4 m ball, 2-3 rings      -> DODGE  (guarding it breaks your guard: full damage)
//   rear-slam   when you are <= 6 m in front -> DODGE
//   plate shed  8 m spray over 0.8 s     -> GUARD  (lasts longer than i-frames; costs stamina = half damage)
//   uncurl      harmless opening >= 0.8 s -> punish
// Every tell keeps a moving part in the 1.0-2.2 m eye band until 0.5 s before impact, and starts a
// sound at tell start, i.e. >= 0.5 s ahead (T15 r27). tellBone() exposes that part for the test.
import * as THREE from 'three';
import { DUEL } from './config.js';
import { mulberry32 } from '../rng.js';

const G = DUEL.GIANT;
const BODY_HALF_W = 1.1;        // [P] graybox body half-width
const BODY_Z0 = -2.7, BODY_Z1 = 2.3; // nose at +2.3, tail tip at -2.7 => 5.0 m (T16 size)
const HURT_Z1 = 2.7;            // [P] hurtbox/collision box front, includes the claw tell space
const PIVOT = new THREE.Vector3(0, 0.5, -1.0); // rear pivot (hind hips) for rearing up
const CLAW_REST = new THREE.Vector3(0, 0.25, 2.0);
const CLAW_START = new THREE.Vector3(0, 1.15, 2.4);  // tell start: claws snap up into the eye band at once
const CLAW_TELL = new THREE.Vector3(0, 1.8, 2.6);   // in the eye band, in front of her chest
const CLAW_WIND = new THREE.Vector3(0, 3.3, 2.3);   // last 0.5 s: wind-up above the band (allowed)
const CLAW_HIT = new THREE.Vector3(0, 0.15, 3.0);
const BALL_Y = G.ballRadius;    // ball centre 2.0 m: inside the eye band

const COL_PLATE = new THREE.Color(0x3b352f);   // a shade above the body so the scale pattern reads
const COL_FLAKED = new THREE.Color(0xd9d1bd);

const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

export class Saltback {
  constructor(scene, sfx, clock) {
    this.scene = scene;
    this.sfx = sfx;
    this.clock = clock;
    this.rng = mulberry32(DUEL.SEED);
    this.maxHp = G.hp;
    this.events = [];
    this.ai = true;
    this._build();
    this.reset();
  }

  // ---------------------------------------------------------------- model
  _build() {
    const bodyMat = this.bodyMat = new THREE.MeshLambertMaterial({ color: 0x24201d, flatShading: true });
    const seamMat = this.seamMat = new THREE.MeshLambertMaterial({ color: 0xd6cfbf, emissive: 0x3a352c, flatShading: true });
    this.plateMat = new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true });
    this.eyeMat = new THREE.MeshBasicMaterial({ color: 0xffcf6a });

    const root = this.root = new THREE.Group();
    this.scene.add(root);
    const body = this.body = new THREE.Group();
    body.position.copy(PIVOT);
    root.add(body);
    this.form = new THREE.Group(); // everything that hides when she curls into a ball
    root.add(this.form);
    this.form.add(body);

    const addB = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x - PIVOT.x, y - PIVOT.y, z - PIVOT.z); body.add(m); return m; };
    addB(new THREE.BoxGeometry(2.2, 2.0, 3.0), bodyMat, 0, 1.7, 0);          // torso y 0.7-2.7, z -1.5..1.5
    this.head = addB(new THREE.BoxGeometry(0.9, 0.8, 0.8), bodyMat, 0, 1.4, 1.9); // head y 1.0-1.8, z 1.5..2.3
    this.headRest = this.head.position.clone();
    const eyeGeo = new THREE.BoxGeometry(0.12, 0.1, 0.06);
    this.eyes = [-0.28, 0.28].map((x) => { const e = new THREE.Mesh(eyeGeo, this.eyeMat); e.position.set(x, 0.12, 0.41); this.head.add(e); return e; });
    addB(new THREE.BoxGeometry(1.3, 1.0, 0.7), bodyMat, 0, 1.15, -1.85);     // tail 1
    addB(new THREE.BoxGeometry(0.8, 0.55, 0.5), bodyMat, 0, 0.7, -2.45);     // tail 2, tip at -2.7
    // Salt-crusted seams: a pale band along each flank (second tone, T16 contrast rule).
    addB(new THREE.BoxGeometry(2.26, 0.12, 3.0), seamMat, 0, 1.25, 0);
    addB(new THREE.BoxGeometry(0.12, 0.12, 3.0), seamMat, 0, 2.74, 0);
    // Front legs rear with the body; hind legs stay planted.
    const legGeo = new THREE.BoxGeometry(0.5, 0.9, 0.6);
    for (const x of [-0.85, 0.85]) {
      addB(legGeo, bodyMat, x, 0.45, 1.0);
      const hind = new THREE.Mesh(legGeo, bodyMat); hind.position.set(x, 0.45, -1.0); this.form.add(hind);
    }
    // Claws: the rear-slam tell bone. Root space, animated directly.
    this.claws = new THREE.Group();
    const clawGeo = new THREE.BoxGeometry(0.35, 0.3, 0.6);
    for (const x of [-0.6, 0.6]) { const c = new THREE.Mesh(clawGeo, seamMat); c.position.x = x; this.claws.add(c); }
    this.form.add(this.claws);

    // 20 back plates in one instanced mesh (one draw call). Flank rows sit in the eye band
    // (y 1.3-2.1): they are the plate-shed tell bones.
    this.plates = new THREE.InstancedMesh(new THREE.BoxGeometry(0.32, 0.8, 0.55), this.plateMat, G.plates); // thick scales stick out past the silhouette, so flakes read from the front too
    this.plateBase = [];
    const rows = [-1.2, -0.6, 0, 0.6, 1.2];
    const cols = [
      { x: -1.25, y: 1.7, rz: 0, nx: -1, ny: 0 },
      { x: -0.55, y: 2.8, rz: Math.PI / 2 - 0.35, nx: -0.34, ny: 0.94 },
      { x: 0.55, y: 2.8, rz: -(Math.PI / 2 - 0.35), nx: 0.34, ny: 0.94 },
      { x: 1.25, y: 1.7, rz: 0, nx: 1, ny: 0 },
    ];
    for (const z of rows) for (const c of cols) this.plateBase.push({ x: c.x, y: c.y, z, rz: c.rz, nx: c.nx, ny: c.ny, flank: c.rz === 0 });
    this.plates.position.set(-PIVOT.x, -PIVOT.y, -PIVOT.z);
    body.add(this.plates);
    // Flake order: seeded shuffle [P].
    this.flakeOrder = this.plateBase.map((_, i) => i);
    for (let i = this.flakeOrder.length - 1; i > 0; i--) { const j = Math.floor(this.rng() * (i + 1)); [this.flakeOrder[i], this.flakeOrder[j]] = [this.flakeOrder[j], this.flakeOrder[i]]; }

    // The ball (curled form). Seams spin with it: the roll tell's moving part.
    this.ball = new THREE.Group();
    this.ball.position.y = BALL_Y;
    this.ballSpin = new THREE.Group();
    this.ball.add(this.ballSpin);
    this.ballSpin.add(new THREE.Mesh(new THREE.IcosahedronGeometry(G.ballRadius, 1), bodyMat));
    const seamGeo = new THREE.TorusGeometry(G.ballRadius + 0.02, 0.12, 4, 24);
    const s1 = new THREE.Mesh(seamGeo, seamMat); this.ballSpin.add(s1);
    const s2 = new THREE.Mesh(seamGeo, seamMat); s2.rotation.y = Math.PI / 2; this.ballSpin.add(s2);
    root.add(this.ball);

    // Particles: plate-shed spray, flake chips and slam dust share one instanced mesh.
    this.partN = 64;
    this.parts = new THREE.InstancedMesh(new THREE.BoxGeometry(0.22, 0.22, 0.22), new THREE.MeshLambertMaterial({ color: 0xe6dfcf, emissive: 0x333028 }), this.partN);
    this.parts.frustumCulled = false;
    this.partState = Array.from({ length: this.partN }, () => ({ life: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, g: 9 }));
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._e = new THREE.Euler(); this._v = new THREE.Vector3(); this._s = new THREE.Vector3();
    this.scene.add(this.parts);
    this._hideAllParts();
  }

  // ---------------------------------------------------------------- state
  reset() {
    const home = DUEL.ARENA.giantHome;
    this.hp = this.maxHp;
    this.x = home.x; this.z = home.z;
    this.heading = -Math.PI / 2;   // facing west, toward the threshold
    this.state = 'sleep';
    this.stateT = 0;
    this.curled = true;
    this.attack = null;
    this.pendingSheds = 0;
    this.shedsDone = 0;
    this.uncurls = 0;
    this.ringsLeft = 0;
    this.flashT = 0;
    this.rearAngle = 0;
    this.yielded = false;
    this.rollDir = { x: 0, z: 0 };
    this.thinkT = 0;
    this._setFlaked(0);
    this._hideAllParts();
    this.claws.position.copy(CLAW_REST);
    this.head.position.copy(this.headRest);
    this._applyForm();
  }

  setYielded() { // restore a yield from the save: bowed and still
    this.hp = 0;
    this._setFlaked(G.plates);
    this._enter('yield');
    this.yielded = true;
    this.curled = false;
    this._applyForm();
  }

  get flaked() { return this._flaked; }
  get awake() { return this.state !== 'sleep' && this.state !== 'yield'; }

  _setFlaked(n) {
    this._flaked = n;
    for (let i = 0; i < G.plates; i++) {
      const isFlaked = this.flakeOrder.indexOf(i) < n;
      this.plates.setColorAt(i, isFlaked ? COL_FLAKED : COL_PLATE);
    }
    this.plates.instanceColor.needsUpdate = true;
    this._layoutPlates(0, 0);
  }

  _layoutPlates(bristle, time) {
    const m = this._m, q = this._q, e = this._e, p = this._v, s = this._s;
    for (let i = 0; i < G.plates; i++) {
      const b = this.plateBase[i];
      const isFlaked = this.flakeOrder.indexOf(i) < this._flaked;
      const lift = isFlaked ? -0.05 : bristle * (0.7 + 0.3 * Math.sin(time * 40 + i * 1.7));
      p.set(b.x + b.nx * lift, b.y + b.ny * lift, b.z);
      e.set(isFlaked ? 0.25 : bristle * 0.4 * Math.sin(time * 33 + i), 0, b.rz);
      const k = isFlaked ? 0.8 : 1;
      s.set(1, k, k);
      this.plates.setMatrixAt(i, m.compose(p, q.setFromEuler(e), s));
    }
    this.plates.instanceMatrix.needsUpdate = true;
  }

  _enter(state) { this.state = state; this.stateT = 0; }

  _applyForm() {
    this.form.visible = !this.curled;
    this.ball.visible = this.curled;
    this.root.position.set(this.x + (this.shudder || 0), 0, this.z);
    this.root.rotation.y = this.heading;
    this.body.rotation.x = -this.rearAngle;
    const eyeOn = this.state !== 'sleep' && this.state !== 'yield';
    this.eyeMat.color.setHex(eyeOn ? 0xffcf6a : 0x3a3326);
  }

  // ---------------------------------------------------------------- geometry queries
  // Player position in her local frame (+z = her nose).
  toLocal(px, pz) {
    const dx = px - this.x, dz = pz - this.z;
    const c = Math.cos(this.heading), s = Math.sin(this.heading);
    return { x: dx * c - dz * s, z: dx * s + dz * c };
  }
  toWorld(lx, lz) {
    const c = Math.cos(this.heading), s = Math.sin(this.heading);
    return { x: this.x + lx * c + lz * s, z: this.z - lx * s + lz * c };
  }

  // Distance from a point to her hurtbox surface (box, or ball when curled).
  distToSurface(px, pz) {
    if (this.curled) return Math.hypot(px - this.x, pz - this.z) - G.ballRadius;
    const l = this.toLocal(px, pz);
    const dx = Math.max(Math.abs(l.x) - BODY_HALF_W, 0);
    const dz = Math.max(BODY_Z0 - l.z, l.z - HURT_Z1, 0);
    if (dx === 0 && dz === 0) return -Math.min(BODY_HALF_W - Math.abs(l.x), l.z - BODY_Z0, HURT_Z1 - l.z);
    return Math.hypot(dx, dz);
  }

  // Nearest point on her hurtbox to (px, pz), world xz.
  nearestPoint(px, pz) {
    if (this.curled) {
      const d = Math.hypot(px - this.x, pz - this.z) || 1;
      return { x: this.x + (px - this.x) / d * G.ballRadius, z: this.z + (pz - this.z) / d * G.ballRadius };
    }
    const l = this.toLocal(px, pz);
    return this.toWorld(Math.max(-BODY_HALF_W, Math.min(BODY_HALF_W, l.x)), Math.max(BODY_Z0, Math.min(HURT_Z1, l.z)));
  }

  // Keep the player out of her: >= 2.0 m from tell bones (T15 r27) when standing; ball contact
  // distance (2.0 + 0.4 body) when curled. Returns a corrected position.
  pushOut(px, pz) {
    if (this.curled) {
      const min = G.ballRadius + DUEL.PLAYER_RADIUS;
      const dx = px - this.x, dz = pz - this.z, d = Math.hypot(dx, dz);
      if (d >= min) return { x: px, z: pz };
      const n = d > 1e-4 ? 1 / d : 0;
      return d > 1e-4 ? { x: this.x + dx * n * min, z: this.z + dz * n * min } : { x: this.x + min, z: this.z };
    }
    const min = DUEL.TELL_CLEARANCE;
    const d = this.distToSurface(px, pz);
    if (d >= min) return { x: px, z: pz };
    const l = this.toLocal(px, pz);
    // Push along the outward normal of the nearest face (rounded box).
    const cx = Math.max(-BODY_HALF_W, Math.min(BODY_HALF_W, l.x));
    const cz = Math.max(BODY_Z0, Math.min(HURT_Z1, l.z));
    let nx = l.x - cx, nz = l.z - cz, n = Math.hypot(nx, nz);
    if (n < 1e-4) { // inside the box: leave by the nearest side
      const opts = [[BODY_HALF_W - l.x, 1, 0], [l.x + BODY_HALF_W, -1, 0], [HURT_Z1 - l.z, 0, 1], [l.z - BODY_Z0, 0, -1]];
      opts.sort((a, b) => a[0] - b[0]);
      nx = opts[0][1]; nz = opts[0][2]; n = 1;
    }
    const w = this.toWorld(cx + nx / n * min, cz + nz / n * min);
    return w;
  }

  // Soft-lock points (T10B3: 1-2 per giant, chest height; the ball's centre while she rolls).
  lockPoints() {
    if (this.curled) return [{ x: this.x, y: BALL_Y, z: this.z, id: 'ball' }];
    const chest = this.toWorld(0, 1.6), hip = this.toWorld(0, -1.4);
    return [{ x: chest.x, y: 1.8, z: chest.z, id: 'chest' }, { x: hip.x, y: 1.8, z: hip.z, id: 'hip' }];
  }

  // The moving tell part of the current attack (world), or null. Used by the eye-band test.
  tellBone(px, pz) {
    const a = this.attack;
    if (!a || !a.telling) return null;
    if (a.kind === 'roll') return { x: this.x, y: BALL_Y, z: this.z, part: 'ball' };
    if (a.kind === 'slam') {
      const v = this.claws.getWorldPosition(new THREE.Vector3());
      return { x: v.x, y: v.y, z: v.z, part: 'claws' };
    }
    if (a.kind === 'shed') {
      // The flank plate nearest the player.
      let best = null, bd = Infinity;
      this.root.updateMatrixWorld(true);
      for (let i = 0; i < G.plates; i++) {
        const b = this.plateBase[i];
        if (!b.flank) continue;
        this.plates.getMatrixAt(i, this._m);
        const v = new THREE.Vector3().setFromMatrixPosition(this._m).applyMatrix4(this.plates.matrixWorld);
        const d = Math.hypot(v.x - px, v.z - pz);
        if (d < bd) { bd = d; best = v; }
      }
      return best && { x: best.x, y: best.y, z: best.z, part: 'flank plate' };
    }
    return null;
  }

  // Seconds until the current attack lands (estimate; for tests/debug).
  timeToImpact(px, pz) {
    const a = this.attack;
    if (!a || a.done) return null;
    const contact = G.ballRadius + DUEL.PLAYER_RADIUS;
    if (a.kind === 'roll') {
      const d = Math.max(0, Math.hypot(px - this.x, pz - this.z) - contact);
      return (this.state === 'roll-tell' ? G.tell - this.stateT : 0) + d / G.rollSpeed;
    }
    if (a.kind === 'slam') return this.state === 'slam-tell' ? G.tell - this.stateT : 0;
    if (a.kind === 'shed') return this.state === 'shed-tell' ? G.tell - this.stateT : 0;
    return null;
  }

  // ---------------------------------------------------------------- being hit
  receiveHit(dmg) {
    if (this.state === 'yield' || this.hp <= 0) return false;
    const before = this.hp;
    this.hp = Math.max(0, this.hp - dmg);
    this.flashT = DUEL.GIANT_FLASH_S;
    const lostFrac = (this.maxHp - this.hp) / this.maxHp;
    const flakes = Math.min(G.plates, Math.floor(lostFrac / G.flakeEvery + 1e-9));
    if (flakes > this._flaked) {
      for (let i = this._flaked; i < flakes; i++) this._spawnChips(this.flakeOrder[i]);
      this._setFlaked(flakes);
      this.sfx.play('flake');
    }
    const beforeFrac = (this.maxHp - before) / this.maxHp;
    for (const th of G.shedAt) if (beforeFrac < th && lostFrac >= th && this.hp > 0) this.pendingSheds++;
    if (this.state === 'sleep') { this._enter('wake'); this.sfx.play('wake'); }
    if (this.hp <= 0) this._yield();
    return true;
  }

  _yield() {
    if (this.attack && !this.attack.done) this._finishAttack('cancelled');
    this.attack = null;
    this.curled = false;
    this.rearAngle = 0;
    this.yielded = true;
    this._enter('yield');
    this.sfx.play('yield');
    this.events.push({ t: this.clock(), kind: 'yield', result: 'yield' });
    if (this.onYield) this.onYield();
  }

  // ---------------------------------------------------------------- moves
  _startAttack(kind) {
    const answer = kind === 'shed' ? 'guard' : 'dodge';
    this.attack = { id: (this._attackId = (this._attackId || 0) + 1), kind, answer, telling: true, done: false,
      tellStart: this.clock(), contacts: 0, iframed: false, guardedPaid: false, result: null };
  }

  _finishAttack(result) {
    const a = this.attack;
    if (!a || a.done) return;
    a.done = true; a.telling = false;
    a.result = a.result || result;
    this.events.push({ t: this.clock(), kind: a.kind, answer: a.answer, result: a.result, id: a.id });
    if (this.events.length > 200) this.events.shift();
  }

  forceMove(kind) {
    if (this.state === 'yield') return false;
    if (this.attack && !this.attack.done) this._finishAttack('cancelled');
    this.attack = null;
    if (kind === 'roll') this._beginRoll(1, true);
    else if (kind === 'slam') this._beginSlam();
    else if (kind === 'shed') this._beginShed();
    else return false;
    return true;
  }

  _beginRoll(rings, curlNow) {
    this.ringsLeft = rings;
    this._startAttack('roll');
    this.curled = true;
    this._enter('roll-tell');
    this.sfx.play('tellRoll');
  }

  _beginSlam() {
    this.curled = false;
    this._startAttack('slam');
    this._enter('slam-tell');
    this.sfx.play('tellSlam');
  }

  _beginShed() {
    this.curled = false;
    this._startAttack('shed');
    this._enter('shed-tell');
    this.sfx.play('tellShed');
  }

  _think(player) {
    if (this.pendingSheds > 0) { this.pendingSheds--; this._beginShed(); return; }
    const l = this.toLocal(player.x, player.z);
    const front = l.z > 0 && l.z - BODY_Z1 <= G.slamRange && Math.abs(l.x) <= 2.5;
    if (front) { this._beginSlam(); return; }
    const rings = G.ringsMin + Math.floor(this.rng() * (G.ringsMax - G.ringsMin + 1));
    this._beginRoll(rings, true);
  }

  // ---------------------------------------------------------------- update
  update(dt, player, time) {
    this.stateT += dt;
    if (this.flashT > 0) this.flashT = Math.max(0, this.flashT - dt);
    const flash = this.flashT > 0 ? 0.55 : 0;
    this.bodyMat.emissive.setScalar(flash);
    this.plateMat.emissive.setScalar(flash);
    let bristle = 0;
    const st = this.state;

    if (st === 'sleep') {
      this.curled = true;
      this.ballSpin.rotation.set(0, 0, 0);
      this.ball.position.y = BALL_Y + Math.sin(time * 1.2) * 0.04; // breathing
      if (player.inLair && player.depthIn >= G.wakeIn && !player.dying) { this._enter('wake'); this.sfx.play('wake'); }
    } else if (st === 'wake') {
      this.curled = this.stateT < G.wakeTime * 0.5;
      this._turnToward(player, dt, G.turnDeg * 0.6);
      if (this.stateT >= G.wakeTime) { this._enter('idle'); this.thinkT = 0.6; }
    } else if (st === 'idle') {
      this.curled = false;
      if (this.ai) {
        this._turnToward(player, dt, G.turnDeg);
        const d = this.distToSurface(player.x, player.z);
        if (d > 6) this._walk(dt, G.walkSpeed);
        this.thinkT -= dt;
        if (this.thinkT <= 0 && !player.dying) this._think(player);
      }
    } else if (st === 'roll-tell') {
      this.curled = true;
      // Wind-up: the ball spins in place, rocking back; the seams sweep through the eye band.
      this.ball.position.y = BALL_Y;
      this._turnToward(player, dt, 360);
      this.ballSpin.rotation.x -= dt * (2 + 10 * this.stateT / G.tell);
      if (this.stateT >= G.tell) {
        const dx = player.x - this.x, dz = player.z - this.z, n = Math.hypot(dx, dz) || 1;
        this.rollDir = { x: dx / n, z: dz / n };
        this.rollStart = { x: this.x, z: this.z };
        this.rollPassed = false;
        this.rollPast = 0;
        this.attack.telling = false;
        this._enter('roll');
        this.sfx.play('roll');
      }
    } else if (st === 'roll') {
      this._roll(dt, player);
    } else if (st === 'skid') {
      this.ballSpin.rotation.x += dt * 4 * (1 - this.stateT / 0.35);
      if (this.stateT >= 0.35) {
        this.ringsLeft--;
        if (this.ringsLeft > 0 && this.hp > 0) {
          this._startAttack('roll');
          this._enter('roll-tell');
          this.sfx.play('tellRoll');
        } else {
          this._enter('uncurl');
          this.curled = false;
          this.uncurls++;
          if (this.uncurls % G.shedEveryUncurls === 0) this.pendingSheds++;
        }
      }
    } else if (st === 'uncurl') {
      // Opening: harmless, head low, >= 0.8 s (T15 r23).
      this.curled = false;
      this.head.position.y = this.headRest.y - 0.35 * Math.sin(Math.min(1, this.stateT / G.uncurlOpen) * Math.PI);
      if (this.stateT >= G.uncurlOpen) { this.head.position.copy(this.headRest); this._enter('idle'); this.thinkT = lerp(G.thinkMin, G.thinkMax, this.rng()); }
    } else if (st === 'slam-tell') {
      const tA = G.tell - DUEL.TELL_SOUND_LEAD; // claws held in the eye band until 0.5 s before impact
      if (this.stateT < tA) {
        const k = ease(this.stateT / 0.35);
        this.rearAngle = lerp(0, 0.21, ease(this.stateT / tA));
        this.claws.position.lerpVectors(CLAW_START, CLAW_TELL, k);
        this.claws.position.y += 0.08 * Math.sin(this.stateT * 18) * k;
      } else {
        const k = ease((this.stateT - tA) / (G.tell - tA));
        this.rearAngle = lerp(0.21, 0.5, k);
        this.claws.position.lerpVectors(CLAW_TELL, CLAW_WIND, k);
      }
      if (this.stateT >= G.tell) {
        // Impact: one instant. A dodge clears it by distance or i-frames; guard breaks.
        this.rearAngle = -0.07;
        this.claws.position.copy(CLAW_HIT);
        this.sfx.play('slam');
        this._spawnDust();
        const l = this.toLocal(player.x, player.z);
        const inZone = l.z >= BODY_Z1 - DUEL.PLAYER_RADIUS && l.z <= BODY_Z1 + G.slamLength + DUEL.PLAYER_RADIUS &&
          Math.abs(l.x) <= G.slamHalfWidth + DUEL.PLAYER_RADIUS;
        let result = 'miss';
        if (inZone) result = player.takeHit(G.hit, 'dodge', this.attack);
        this.attack.telling = false;
        this._finishAttack(result);
        this._enter('slam-recover');
      }
    } else if (st === 'slam-recover') {
      const k = ease(this.stateT / G.slamRecover);
      this.rearAngle = lerp(-0.07, 0, k);
      this.claws.position.lerpVectors(CLAW_HIT, CLAW_REST, k);
      if (this.stateT >= G.slamRecover) { this._enter('idle'); this.thinkT = lerp(G.thinkMin, G.thinkMax, this.rng()); }
    } else if (st === 'shed-tell') {
      // Plates bristle and rattle; flank plates (y 1.3-2.1) are in the eye band.
      bristle = 0.25 * ease(this.stateT / 0.4);
      this.head.position.y = this.headRest.y - 0.3 * ease(this.stateT / 0.4);
      if (this.stateT >= G.tell) {
        this.attack.telling = false;
        this._enter('shed');
        this.sfx.play('shed');
        this.shedsDone++;
      }
    } else if (st === 'shed') {
      bristle = 0.25 * (1 - this.stateT / G.shedTime);
      // Emit spray: ~6 particles per frame-ish, outward to 8 m.
      for (let i = 0; i < 3; i++) this._spawnSpray();
      // Sustained 0.8 s volume: guard must hold through it; i-frames (0.3 s) cannot cover it.
      const d = Math.hypot(player.x - this.x, player.z - this.z);
      if (!this.attack.done && d <= G.shedRadius + DUEL.PLAYER_RADIUS) {
        const r = player.takeHit(G.hit, 'guard', this.attack);
        if (r === 'hit' || r === 'guardbreak') this._finishAttack(r);
        else if (r === 'guarded') this.attack.result = 'guarded';
        else if (r === 'iframe') this.attack.iframed = true;
      }
      if (this.stateT >= G.shedTime) {
        this._finishAttack(this.attack.result || (this.attack.iframed ? 'iframe' : 'miss'));
        this._enter('shed-recover');
      }
    } else if (st === 'shed-recover') {
      this.head.position.y = lerp(this.headRest.y - 0.3, this.headRest.y, ease(this.stateT / G.shedRecover));
      if (this.stateT >= G.shedRecover) { this._enter('idle'); this.thinkT = lerp(G.thinkMin, G.thinkMax, this.rng()); }
    } else if (st === 'yield') {
      // Bow: front low, head to the floor, eyes dim. Stops for good (OD13).
      const k = ease(this.stateT / 1.5);
      this.curled = false;
      this.rearAngle = lerp(0, -0.16, k);
      this.head.position.y = lerp(this.headRest.y, this.headRest.y - 0.75, k);
      this.claws.position.copy(CLAW_REST);
    }

    this.shudder = this.state === 'shed-tell' ? 0.03 * Math.sin(time * 60) : 0;
    this._layoutPlates(bristle, time);
    this._updateParts(dt);
    this._applyForm();
  }

  _turnToward(player, dt, rateDeg) {
    const target = Math.atan2(player.x - this.x, player.z - this.z); // heading: +z local -> (sin h, cos h)
    const diff = wrap(target - this.heading);
    const step = rateDeg * Math.PI / 180 * dt;
    this.heading = wrap(this.heading + Math.max(-step, Math.min(step, diff)));
  }

  _walk(dt, speed) {
    this.x += Math.sin(this.heading) * speed * dt;
    this.z += Math.cos(this.heading) * speed * dt;
    this._keepInChamber();
  }

  _keepInChamber() {
    const r = Math.hypot(this.x, this.z), lim = G.keepFromWall;
    if (r > lim) { this.x *= lim / r; this.z *= lim / r; return true; }
    return false;
  }

  _roll(dt, player) {
    const a = this.attack;
    const dx = player.x - this.x, dz = player.z - this.z, dist = Math.hypot(dx, dz);
    // Home toward the player until 0.6 s from contact, then commit (straight line), so a dodge
    // started inside the window is never re-aimed (T15 r23: dodge window >= 0.2 s).
    if (!this.rollPassed && (dist - G.ballRadius - DUEL.PLAYER_RADIUS) / G.rollSpeed > G.rollCommitTime) {
      const want = Math.atan2(dx, dz), cur = Math.atan2(this.rollDir.x, this.rollDir.z);
      const step = G.rollTurnDeg * Math.PI / 180 * dt;
      const h = cur + Math.max(-step, Math.min(step, wrap(want - cur)));
      this.rollDir = { x: Math.sin(h), z: Math.cos(h) };
    }
    const sp = G.rollSpeed;
    this.x += this.rollDir.x * sp * dt;
    this.z += this.rollDir.z * sp * dt;
    this.heading = Math.atan2(this.rollDir.x, this.rollDir.z);
    this.ballSpin.rotation.x += sp * dt / G.ballRadius;
    // Past the player? (they are behind the ball's travel direction)
    const along = (player.x - this.x) * this.rollDir.x + (player.z - this.z) * this.rollDir.z;
    if (along < 0) { this.rollPassed = true; this.rollPast = -along; }
    // Contact
    const contact = G.ballRadius + DUEL.PLAYER_RADIUS;
    if (!a.done && Math.hypot(player.x - this.x, player.z - this.z) < contact) {
      const r = player.takeHit(G.hit, 'dodge', a);
      if (r === 'iframe') a.iframed = true;
      else if (r === 'hit' || r === 'guardbreak') {
        this._finishAttack(r);
        // Knock the player aside, out of the ball.
        const px = player.x - this.x, pz = player.z - this.z;
        const side = (px * this.rollDir.z - pz * this.rollDir.x) >= 0 ? 1 : -1;
        player.shove(this.x + this.rollDir.z * side * (contact + 0.3), this.z - this.rollDir.x * side * (contact + 0.3));
      }
    }
    const hitWall = this._keepInChamber();
    if (hitWall || (this.rollPassed && this.rollPast >= G.rollOvershoot) || this.stateT > 4) {
      if (!a.done) this._finishAttack(a.iframed ? 'iframe' : 'miss');
      this._enter('skid');
    }
  }

  // ---------------------------------------------------------------- particles
  _hideAllParts() {
    if (!this.parts) return;
    this._m.makeScale(0, 0, 0);
    for (let i = 0; i < this.partN; i++) { this.partState[i].life = 0; this.parts.setMatrixAt(i, this._m); }
    this.parts.instanceMatrix.needsUpdate = true;
  }

  _emit(x, y, z, vx, vy, vz, life, g) {
    const p = this.partState.find((q) => q.life <= 0) || this.partState[Math.floor(this.rng() * this.partN)];
    Object.assign(p, { x, y, z, vx, vy, vz, life, g });
  }

  _spawnSpray() {
    const a = this.rng() * Math.PI * 2, sp = 9 + this.rng() * 2;
    this._emit(this.x + Math.cos(a) * 1.2, 1.6 + this.rng() * 1.0, this.z + Math.sin(a) * 1.2,
      Math.cos(a) * sp, 1 + this.rng() * 2, Math.sin(a) * sp, 0.75, 4);
  }

  _spawnDust() {
    const f = this.toWorld(0, BODY_Z1 + 1.2);
    for (let i = 0; i < 14; i++) {
      const a = this.rng() * Math.PI * 2, sp = 2 + this.rng() * 3;
      this._emit(f.x, 0.2, f.z, Math.cos(a) * sp, 2 + this.rng() * 3, Math.sin(a) * sp, 0.6, 12);
    }
  }

  _spawnChips(plateIndex) {
    const b = this.plateBase[plateIndex];
    const w = this.toWorld(b.x, b.z);
    for (let i = 0; i < 3; i++) {
      this._emit(w.x, b.y, w.z, b.nx * 2 + (this.rng() - 0.5) * 2, 1.5 + this.rng() * 2, (this.rng() - 0.5) * 2, 0.9, 12);
    }
  }

  _updateParts(dt) {
    const m = this._m, q = this._q, p = this._v, s = this._s;
    let any = false;
    for (let i = 0; i < this.partN; i++) {
      const o = this.partState[i];
      if (o.life <= 0) continue;
      any = true;
      o.life -= dt;
      o.vy -= o.g * dt;
      o.x += o.vx * dt; o.y = Math.max(0.1, o.y + o.vy * dt); o.z += o.vz * dt;
      const k = o.life > 0 ? 1 : 0;
      p.set(o.x, o.y, o.z); s.setScalar(k);
      this.parts.setMatrixAt(i, m.compose(p, q.identity(), s));
    }
    if (any || this._partsWereAny) this.parts.instanceMatrix.needsUpdate = true;
    this._partsWereAny = any;
  }
}
