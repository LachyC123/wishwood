// First-person controller: walk on the terrain with gravity, look, and a placeholder dodge (short dash).
// Position is stored in float64 WORLD coordinates; the camera gets (world - origin) every frame.
import { CONFIG } from './config.js';

export class Player {
  constructor(input, terrain) {
    this.input = input;
    this.terrain = terrain;
    this.x = 0; this.z = 0;
    this.y = terrain.groundHeight(0, 0);   // feet height
    this.vy = 0;
    this.grounded = true;
    this.yaw = 0; this.pitch = 0;
    this.dodgeT = 0;       // > 0 while dashing
    this.dodgeCd = 0;
    this.dodgeDir = { x: 0, z: 0 };
    this.dodges = 0;
    this.distanceWalked = 0;
  }

  faceTowards(wx, wz) { this.yaw = Math.atan2(-(wx - this.x), -(wz - this.z)); }

  teleport(x, z) {
    this.x = x; this.z = z;
    this.y = this.terrain.groundHeight(x, z);
    this.vy = 0; this.grounded = true;
  }

  update(dt) {
    const look = this.input.consumeLook();
    this.yaw += look.yaw;
    this.pitch = Math.max(-CONFIG.PITCH_LIMIT, Math.min(CONFIG.PITCH_LIMIT, this.pitch + look.pitch));

    // Camera basis on the ground plane (yaw 0 looks toward -Z).
    const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw);
    const rx = Math.cos(this.yaw), rz = -Math.sin(this.yaw);
    let wx = rx * this.input.moveX + fx * this.input.moveY;
    let wz = rz * this.input.moveX + fz * this.input.moveY;
    const wl = Math.hypot(wx, wz);
    if (wl > 1) { wx /= wl; wz /= wl; }

    // Dodge placeholder: a short dash toward the move input (stick / WASD).
    // SPEC NOTE: with no move input it dashes backwards (B1 placeholder choice, not a design rule).
    this.dodgeCd = Math.max(0, this.dodgeCd - dt);
    if (this.input.dodgeQueued) {
      this.input.dodgeQueued = false;
      if (this.dodgeCd === 0 && this.dodgeT === 0) {
        if (wl > 0.1) { this.dodgeDir.x = wx; this.dodgeDir.z = wz; }
        else { this.dodgeDir.x = -fx; this.dodgeDir.z = -fz; }
        const n = Math.hypot(this.dodgeDir.x, this.dodgeDir.z) || 1;
        this.dodgeDir.x /= n; this.dodgeDir.z /= n;
        this.dodgeT = CONFIG.DODGE_TIME;
        this.dodgeCd = CONFIG.DODGE_TIME + CONFIG.DODGE_COOLDOWN;
        this.dodges++;
        this.input.emit('dodge', this.input.dodgeSource); // only real dashes are reported (N-1)
      }
    }

    let vx, vz;
    if (this.dodgeT > 0) {
      const sp = CONFIG.DODGE_DISTANCE / CONFIG.DODGE_TIME;
      const step = Math.min(dt, this.dodgeT);
      this.dodgeT = Math.max(0, this.dodgeT - dt);
      vx = this.dodgeDir.x * sp * step / dt;
      vz = this.dodgeDir.z * sp * step / dt;
    } else {
      vx = wx * CONFIG.WALK_SPEED;
      vz = wz * CONFIG.WALK_SPEED;
    }
    this.x += vx * dt;
    this.z += vz * dt;
    this.distanceWalked += Math.hypot(vx, vz) * dt;

    // Terrain collision + gravity. groundHeight matches the rendered triangles exactly.
    const ground = this.terrain.groundHeight(this.x, this.z);
    if (this.grounded && this.y - ground <= CONFIG.GROUND_SNAP + Math.hypot(vx, vz) * dt) {
      this.y = ground; this.vy = 0;           // stay glued walking downhill / uphill
    } else {
      this.vy -= CONFIG.GRAVITY * dt;
      this.y += this.vy * dt;
      this.grounded = false;
      if (this.y <= ground) { this.y = ground; this.vy = 0; this.grounded = true; }
    }
  }

  get eyeY() { return this.y + CONFIG.EYE_HEIGHT; }
}
