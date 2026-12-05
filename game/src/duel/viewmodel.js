// First-person graybox Staff and flask, parented to the camera. Poses: rest, jab (strike), heavy
// wind-up and overhead, guard (held across), drink, kneel. Placeholder shapes only.
import * as THREE from 'three';
import { DUEL } from './config.js';

const lerp = (a, b, t) => a + (b - a) * t;

export class ViewModel {
  constructor(camera) {
    this.group = new THREE.Group();
    camera.add(this.group);
    const wood = new THREE.MeshLambertMaterial({ color: 0x7a5a3a, fog: false });
    const hand = new THREE.MeshLambertMaterial({ color: 0xb98a6a, fog: false });
    this.staff = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 1.3), wood);
    pole.position.z = -0.45;
    this.staff.add(pole);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.12), hand);
    grip.position.z = 0.05;
    this.staff.add(grip);
    this.group.add(this.staff);

    this.flask = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.13, 0.09), new THREE.MeshLambertMaterial({ color: 0x5f8fae, fog: false }));
    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, 0.04), new THREE.MeshLambertMaterial({ color: 0xd8d0c0, fog: false }));
    neck.position.y = 0.09;
    this.flask.add(body, neck);
    this.flask.visible = false;
    this.group.add(this.flask);
    this.time = 0;
    this.walkPhase = 0;
  }

  update(dt, f, input) {
    this.time += dt;
    const S = DUEL.STAFF;
    // Rest pose: low right, angled forward-left.
    let px = 0.3, py = -0.3, pz = -0.3, rx = 0.3, ry = 0.12, rz = 0;
    if (f.guarding) { px = 0.0; py = -0.16; pz = -0.42; rx = 0; ry = Math.PI / 2; rz = 0.08; }
    else if (f.action) {
      const a = f.action;
      if (!a.heavy) {
        const hit = S.hitAt, k = a.t < hit ? a.t / hit : Math.max(0, 1 - (a.t - hit) / (S.cycle - hit));
        pz = lerp(-0.3, -0.75, k); px = lerp(0.3, 0.1, k); py = lerp(-0.3, -0.16, k); rx = lerp(0.3, 0.12, k); ry = lerp(0.12, 0.03, k);
      } else {
        const hit = S.heavyHitAt, k = a.t < hit ? a.t / hit : 1;
        const back = a.t < hit ? 0 : Math.min(1, (a.t - hit) / (S.heavyCycle - hit));
        rx = lerp(1.1, -0.5, k) * (1 - back) + 0.05 * back;
        py = lerp(-0.05, -0.3, k); pz = lerp(-0.3, -0.6, k) * (1 - back) - 0.32 * back; px = 0.15;
      }
    } else if (input.strikeHeldFor >= DUEL.HEAVY_HOLD_S && !f.busy) {
      // Heavy charge: the staff rises overhead.
      rx = 1.1; py = -0.05; pz = -0.3; px = 0.15;
    }
    if (f.dodge) { py -= 0.05; px += 0.05; }
    if (f.kneel) { py = -0.4; rx = -0.4; }

    // Walk bob (viewmodel only; the camera never shakes).
    this.walkPhase += dt * 8;
    py += Math.sin(this.walkPhase) * 0.004;

    this.staff.position.set(px, py, pz);
    this.staff.rotation.set(rx, ry, rz);

    // Flask rises during a drink.
    this.flask.visible = !!f.drink;
    if (f.drink) {
      const k = Math.min(1, f.drink.t / 0.25), down = Math.max(0, (f.drink.t - 0.8) / 0.2);
      this.flask.position.set(-0.05, lerp(-0.35, -0.12, k) - down * 0.2, -0.32);
      this.flask.rotation.set(0, 0, lerp(0, 0.9, k));
      this.staff.position.y -= 0.15;
    }
    this.group.visible = !f.dying;
  }
}
