// The player in the duel: movement on flat ground, soft lock, and the combat verbs
// Strike / heavy, Guard, Dodge, Sip, Use (T15 section C + F). Numbers live in duel/config.js.
import { DUEL } from './config.js';

const S = DUEL.STAFF;
const DEG = Math.PI / 180;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export class Fighter {
  constructor(input, arena, sfx, fx) {
    this.input = input;
    this.arena = arena;
    this.sfx = sfx;
    this.fx = fx;            // { hitstop(s), hurt(), flashGiant(), toast(text), save(reason) }
    this.x = 0; this.z = 0; this.yaw = 0; this.pitch = 0;
    this.health = DUEL.HEALTH_MAX;
    this.stamina = DUEL.STAMINA_MAX;
    this.crack = 0;
    this.sips = this.sipCap;
    this.sinceSpend = 99;
    this.action = null;      // { heavy, t, hitDone }
    this.buffered = null;    // { heavy, at }
    this.dodge = null;       // { t, dx, dz }
    this.drink = null;       // { t, healed }
    this.kneel = null;       // { t }
    this.dying = null;       // { t }
    this.lock = null;        // { id, x, y, z }
    this.belowS = 0;         // time below the sky line this trip (T15 r14)
    this.deaths = 0;
    this.stats = { strikes: 0, heavies: 0, hits: 0, whiffs: 0, dodges: 0, sips: 0, guardedHits: 0, hurt: 0 };
    this.time = 0;
    this.useTarget = null;   // the camp fire when it is plainly visible under the crosshair and in reach
    this.eyeDrop = 0;

    input.on((action) => this._onAction(action));
  }

  get sipCap() { return DUEL.SIPS_BASE - this.crack; }
  get iframes() { return !!this.dodge && this.dodge.t < DUEL.IFRAMES; }
  get guarding() {
    return this.input.guardHeld && !this.action && !this.dodge && !this.drink && !this.kneel && !this.dying;
  }
  get inLair() { return this.arena.inLair(this.x, this.z); }
  get depthIn() { return this.arena.depthIn(this.x); }
  get busy() { return !!(this.action || this.dodge || this.drink || this.kneel || this.dying); }

  placeAt(x, z, yaw) {
    this.x = x; this.z = z; this.yaw = yaw; this.pitch = 0;
    this.action = this.buffered = this.dodge = this.drink = this.kneel = null;
  }

  // ------------------------------------------------------------------ verbs
  _onAction(action) {
    if (this.dying || this.paused) return;
    if (action === 'strike' || action === 'heavy') this._tryStrike(action === 'heavy');
    else if (action === 'sip') this._trySip();
    else if (action === 'use') this._tryUse();
  }

  _spend(cost) {
    if (this.stamina < cost) { this.sfx.play('noStamina'); return false; }  // [P] needs the full cost
    this.stamina -= cost;
    this.sinceSpend = 0;
    return true;
  }

  _tryStrike(heavy) {
    if (this.kneel || this.drink) return;
    if (this.action || this.dodge) {
      // Buffer a press that lands near the end of the current action [P].
      const left = this.action ? (this.action.heavy ? S.heavyCycle : S.cycle) - this.action.t : DUEL.DODGE_TIME - this.dodge.t;
      if (left <= DUEL.INPUT_BUFFER_S) this.buffered = { heavy };
      return;
    }
    if (!this._spend(heavy ? DUEL.HEAVY_COST : DUEL.STRIKE_COST)) return;
    this.action = { heavy, t: 0, hitDone: false };
    if (heavy) this.stats.heavies++; else this.stats.strikes++;
    this.sfx.play(heavy ? 'heavySwing' : 'swing');
  }

  _trySip() {
    if (this.busy || this.sips <= 0) return;
    if (this.health >= DUEL.HEALTH_MAX) return;     // [P] a sip at full health is refused, never wasted
    this.sips--;                                     // spent at the start: a hit cancels the drink, not the cost (T15 r20)
    this.drink = { t: 0, healed: 0 };
    this.stats.sips++;
    this.sfx.play('sip');
    this.fx.save('sip');
  }

  _tryUse() {
    if (this.busy || !this.useTarget) return;
    this.kneel = { t: 0 };                           // T15 r38: 3 s kneel, a hit cancels
    this.fx.toast('Resting...');
  }

  _tryDodge(wx, wz, wl) {
    if (this.dodge || this.drink || this.kneel) return;
    if (this.action && this.action.t < (this.action.heavy ? S.heavyHitAt : S.hitAt)) return; // [P] no dodge before the hit frame
    if (!this._spend(DUEL.DODGE_COST)) return;
    let dx, dz;
    if (wl > 0.1) { dx = wx / wl; dz = wz / wl; }    // toward the stick / WASD
    else { dx = Math.sin(this.yaw); dz = Math.cos(this.yaw); } // backstep if centred (T10B3)
    this.action = null;
    this.dodge = { t: 0, dx, dz };
    this.stats.dodges++;
    this.sfx.play('dodge');
    this.input.emit('dodge', this.input.dodgeSource);  // reported only when a dash starts (N-1)
  }

  // Called by the giant. answer = the move's kind ('dodge' or 'guard', T15 r23).
  // attack.guardedPaid makes a sustained guard-move charge its stamina once.
  takeHit(dmg, answer, attack = {}) {
    if (this.dying) return 'ignored';
    if (this.iframes) return 'iframe';
    if (this.guarding) {
      if (answer === 'guard') {
        if (attack.guardedPaid) return 'guarded';
        const cost = dmg * DUEL.GUARD_COST_FACTOR;
        if (this.stamina >= cost) {
          this.stamina -= cost; this.sinceSpend = 0;
          attack.guardedPaid = true;
          this.stats.guardedHits++;
          this.sfx.play('guard');
          this.fx.guardShake();
          return 'guarded';
        }
      }
      this.sfx.play('guardBreak');                   // guarding a dodge-move (or out of stamina): full damage
      this._hurt(dmg);
      return 'guardbreak';
    }
    this._hurt(dmg);
    return 'hit';
  }

  _hurt(dmg) {
    this.health = Math.max(0, this.health - dmg);
    this.stats.hurt++;
    if (this.drink) this.drink = null;               // cancelled; the sip stays spent (T15 r20)
    if (this.kneel) { this.kneel = null; this.fx.toast(''); }
    this.action = null; this.buffered = null;
    this.sfx.play('hurt');
    this.fx.hurt();
    this.fx.hitstop(DUEL.HITSTOP_HURT);
    if (this.health <= 0) this._die();
    else this.fx.save('hurt');
  }

  _die() {
    this.dying = { t: 0 };
    this.deaths++;
    this.crack = Math.min(DUEL.CRACK_MAX, this.crack + 1);  // T15 r13
    this.drink = this.kneel = this.dodge = this.action = null;
    this.lock = null;
    this.sfx.play('death');
    this.fx.save('death');   // T15 r43: saved in the frame health reaches 0, before the animation
    this.fx.onDeath();
  }

  shove(x, z) {
    if (this.arena.isWalkable(x, z)) { this.x = x; this.z = z; }
  }

  // ------------------------------------------------------------------ per frame
  update(dt, giant) {
    this.time += dt;
    const input = this.input;
    const look = input.consumeLook();

    if (this.dying) {
      this.dying.t += dt;
      this.eyeDrop = Math.min(1, this.dying.t / 0.8);
      if (this.dying.t >= DUEL.DEATH_ANIM_S) this.fx.respawn();
      input.dodgeQueued = false;
      return;
    }
    this.eyeDrop = 0;

    this.yaw += look.yaw;
    this.pitch = Math.max(-1.45, Math.min(1.45, this.pitch + look.pitch));

    this._softLock(dt, giant);

    // Move (camera basis on the ground; yaw 0 looks toward -Z, as in B1)
    const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw);
    const rx = Math.cos(this.yaw), rz = -Math.sin(this.yaw);
    let wx = rx * input.moveX + fx * input.moveY;
    let wz = rz * input.moveX + fz * input.moveY;
    const wl = Math.hypot(wx, wz);
    if (wl > 1) { wx /= wl; wz /= wl; }

    if (input.dodgeQueued) { input.dodgeQueued = false; this._tryDodge(wx, wz, wl); }

    let vx = 0, vz = 0;
    if (this.dodge) {
      const sp = DUEL.DODGE_DIST / DUEL.DODGE_TIME;
      const step = Math.min(dt, DUEL.DODGE_TIME - this.dodge.t);
      this.dodge.t += dt;
      vx = this.dodge.dx * sp * step / dt; vz = this.dodge.dz * sp * step / dt;
      if (this.dodge.t >= DUEL.DODGE_TIME) { this.dodge = null; this._fireBuffered(); }
    } else if (!this.kneel) {
      const sp = DUEL.WALK_SPEED * (this.guarding ? DUEL.GUARD_MOVE_FACTOR : 1);
      vx = wx * sp; vz = wz * sp;
    }
    this._moveTo(this.x + vx * dt, this.z + vz * dt, giant);

    // Strike / heavy
    if (this.action) {
      const a = this.action;
      a.t += dt;
      const hitAt = a.heavy ? S.heavyHitAt : S.hitAt;
      if (!a.hitDone && a.t >= hitAt) { a.hitDone = true; this._resolveStrike(a.heavy, giant); }
      if (a.t >= (a.heavy ? S.heavyCycle : S.cycle)) { this.action = null; this._fireBuffered(); }
    }

    // Drink: heal over 1.0 s
    if (this.drink) {
      this.drink.t += dt;
      const want = Math.min(DUEL.SIP_HEAL, DUEL.SIP_HEAL * this.drink.t / DUEL.SIP_TIME);
      const add = want - this.drink.healed;
      this.drink.healed = want;
      this.health = Math.min(DUEL.HEALTH_MAX, this.health + add);
      if (this.drink.t >= DUEL.SIP_TIME) { this.drink = null; this.fx.save('sip-done'); }
    }

    // Camp rest
    if (this.kneel) {
      this.kneel.t += dt;
      if (this.kneel.t >= DUEL.CAMP_KNEEL_S) { this.kneel = null; this.fx.rest(); }
    }

    // Stamina: +40/s after 0.6 s without spending; holding Guard pauses regen [P].
    this.sinceSpend += dt;
    if (this.sinceSpend >= DUEL.STAMINA_IDLE_DELAY && !this.guarding) {
      this.stamina = Math.min(DUEL.STAMINA_MAX, this.stamina + DUEL.STAMINA_REGEN * dt);
    }

    if (this.inLair) this.belowS += dt;

    // Use target: the camp fire, in reach, near the crosshair and not locked on (D-010).
    this.useTarget = null;
    if (!this.lock && this.arena.nearCamp(this.x, this.z)) {
      const c = DUEL.ARENA.camp;
      const ang = Math.abs(wrap(Math.atan2(-(c.x - this.x), -(c.z - this.z)) - this.yaw));
      if (ang < 35 * DEG) this.useTarget = 'camp';
    }
  }

  _fireBuffered() {
    if (!this.buffered) return;
    const b = this.buffered; this.buffered = null;
    this._tryStrike(b.heavy);
  }

  _moveTo(nx, nz, giant) {
    const ar = this.arena;
    if (ar.isWalkable(nx, nz)) { this.x = nx; this.z = nz; }
    else if (ar.isWalkable(nx, this.z)) this.x = nx;
    else if (ar.isWalkable(this.x, nz)) this.z = nz;
    const p = giant.pushOut(this.x, this.z);
    if (ar.isWalkable(p.x, p.z)) { this.x = p.x; this.z = p.z; }
    else { // pinned against the wall: slide along it
      const r = Math.hypot(p.x, p.z), lim = DUEL.ARENA.radius - DUEL.PLAYER_RADIUS - 0.01;
      if (r > lim) { this.x = p.x * lim / r; this.z = p.z * lim / r; }
    }
  }

  _resolveStrike(heavy, giant) {
    const d = giant.distToSurface(this.x, this.z);
    const np = giant.nearestPoint(this.x, this.z);
    const ang = Math.abs(wrap(Math.atan2(-(np.x - this.x), -(np.z - this.z)) - this.yaw));
    const ok = d <= S.reach && (ang <= S.arcDeg * DEG || d < 0.6) && giant.receiveHit(heavy ? S.heavy : S.strike);
    if (ok) {
      this.stats.hits++;
      this.sfx.play('hit');
      this.fx.hitstop(heavy ? DUEL.HITSTOP_HEAVY : DUEL.HITSTOP_STRIKE);
    } else this.stats.whiffs++;
  }

  // Soft lock (T10B3, T15 r27): the lock point nearest the view centre within 15 m. It eases the
  // view toward the point; it never takes the look away. Pitch is held at 0 while <= 6 m.
  _softLock(dt, giant) {
    if (!giant.awake) { this.lock = null; return; }
    const eye = DUEL.EYE_HEIGHT;
    const cp = Math.cos(this.pitch);
    const f = { x: -Math.sin(this.yaw) * cp, y: Math.sin(this.pitch), z: -Math.cos(this.yaw) * cp };
    let best = null, bestAng = Infinity;
    const maxAng = (this.lock ? DUEL.LOCK_BREAK_DEG : DUEL.LOCK_ACQUIRE_DEG) * DEG;
    // Score = angle from view centre; points within 3 deg of each other count as a tie and the
    // nearer one wins (front-on, the chest and hip line up and the chest is the one you face).
    let bestDist = Infinity;
    for (const p of giant.lockPoints()) {
      const dx = p.x - this.x, dy = p.y - eye, dz = p.z - this.z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist > DUEL.LOCK_RANGE) continue;
      const ang = Math.acos(Math.max(-1, Math.min(1, (dx * f.x + dy * f.y + dz * f.z) / dist)));
      if (ang > maxAng) continue;
      if (ang < bestAng - 3 * DEG || (ang < bestAng + 3 * DEG && dist < bestDist)) { bestAng = ang; best = p; bestDist = dist; }
    }
    this.lock = best ? { ...best, angDeg: bestAng / DEG } : null;
    if (!best) return;
    const dx = best.x - this.x, dz = best.z - this.z, hd = Math.hypot(dx, dz);
    const k = 1 - Math.exp(-(this.guarding ? DUEL.LOCK_FOLLOW_GUARD : DUEL.LOCK_FOLLOW) * dt);
    this.yaw += wrap(Math.atan2(-dx, -dz) - this.yaw) * k;
    const lim = DUEL.LOCK_MAX_PITCH_DEG * DEG;
    const wantPitch = hd <= DUEL.LOCK_PITCH_ZERO_DIST ? 0 : Math.max(-lim, Math.min(lim, Math.atan2(best.y - eye, hd)));
    this.pitch += (wantPitch - this.pitch) * k;
  }
}
