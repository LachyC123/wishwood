// Graybox arena: the Salt Bell lair (T16 r17: 40 m dome, 14 m high, glassy floor, walkable brine
// ring, threshold on the west), a short tunnel, and an open-sky camp gully with a fire.
// Placeholder shapes only. The way-up wall (T16 r30) is out of B2 scope.
import * as THREE from 'three';
import { DUEL } from './config.js';
import { mulberry32 } from '../rng.js';

const A = DUEL.ARENA;

export class Arena {
  constructor(scene) {
    this.group = new THREE.Group();
    scene.add(this.group);
    const R = A.radius, WH = A.wallHeight;

    const wallMat = new THREE.MeshLambertMaterial({ color: 0x7d8a96, flatShading: true, side: THREE.BackSide });
    const floorMat = new THREE.MeshLambertMaterial({ color: 0xd9dfe0 });
    const brineMat = new THREE.MeshLambertMaterial({ color: 0x8fb3b4 });
    const crystalMat = new THREE.MeshLambertMaterial({ color: 0xc6e0e6, emissive: 0x24343a, flatShading: true });
    const rockMat = new THREE.MeshLambertMaterial({ color: 0x8c8172, flatShading: true });
    const groundMat = new THREE.MeshLambertMaterial({ color: 0xb9ad94 });

    // Dome floor (glassy salt) + brine ring.
    const floor = new THREE.Mesh(new THREE.CircleGeometry(R + 0.5, 48), floorMat);
    floor.rotation.x = -Math.PI / 2;
    this.group.add(floor);
    const brine = new THREE.Mesh(new THREE.RingGeometry(15.5, 18.5, 48), brineMat);
    brine.rotation.x = -Math.PI / 2;
    brine.position.y = 0.01;
    this.group.add(brine);

    // Wall with a doorway gap on the west (-x). Cylinder theta: x = r sin(theta), z = r cos(theta).
    const gap = 2 * Math.asin(A.doorHalf / R);
    const west = 1.5 * Math.PI;
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(R, R, WH, 40, 1, true, west + gap / 2, 2 * Math.PI - gap), wallMat);
    wall.position.y = WH / 2;
    this.group.add(wall);
    // Dome cap from the wall top to 14 m.
    const cap = new THREE.Mesh(new THREE.SphereGeometry(R, 32, 8, 0, 2 * Math.PI, 0, Math.PI / 2), wallMat);
    cap.scale.y = (A.height - WH) / R;
    cap.position.y = WH;
    this.group.add(cap);

    // Crystal clusters round the wall (scale and parallax; no gameplay).
    const rnd = mulberry32(77);
    const crystalGeo = new THREE.ConeGeometry(0.5, 1, 5);
    const crystals = new THREE.InstancedMesh(crystalGeo, crystalMat, 36);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3();
    let n = 0;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + 0.26;
      if (Math.abs(Math.atan2(Math.sin(a - Math.PI), Math.cos(a - Math.PI))) < 0.35) continue; // keep the doorway clear
      for (let k = 0; k < 3 && n < 36; k++) {
        const r = R - 0.8 - rnd() * 1.2;
        const h = 1.5 + rnd() * 3.5;
        p.set(Math.cos(a + (rnd() - 0.5) * 0.12) * r, h / 2, Math.sin(a + (rnd() - 0.5) * 0.12) * r);
        e.set((rnd() - 0.5) * 0.5, rnd() * 3, (rnd() - 0.5) * 0.5);
        s.set(0.6 + rnd(), h, 0.6 + rnd());
        crystals.setMatrixAt(n++, m.compose(p, q.setFromEuler(e), s));
      }
    }
    crystals.count = n;
    this.group.add(crystals);

    // Tunnel from the threshold (x = -20) to the gully (x = -31).
    const x0 = A.corridorEnd, x1 = -R + 0.5, len = x1 - x0, cx = (x0 + x1) / 2;
    const tFloor = new THREE.Mesh(new THREE.PlaneGeometry(len + 1, A.doorHalf * 2), floorMat);
    tFloor.rotation.x = -Math.PI / 2; tFloor.position.set(cx - 0.5, 0.005, 0);
    this.group.add(tFloor);
    for (const side of [-1, 1]) {
      const w = new THREE.Mesh(new THREE.BoxGeometry(len + 1, WH, 1), rockMat);
      w.position.set(cx, WH / 2, side * (A.doorHalf + 0.5));
      this.group.add(w);
    }
    const roof = new THREE.Mesh(new THREE.BoxGeometry(len + 1, 1, A.doorHalf * 2 + 2), rockMat);
    roof.position.set(cx, WH + 0.5, 0);
    this.group.add(roof);

    // Camp gully: open sky, rock walls, a fire. Outdoors = above the sky line (T15 r1, r9).
    const cb = A.campBox;
    const gw = cb.x1 - cb.x0 + 1, gz = cb.z * 2 + 1;
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(gw + 2, gz + 2), groundMat);
    ground.rotation.x = -Math.PI / 2; ground.position.set((cb.x0 + cb.x1) / 2, 0, 0);
    this.group.add(ground);
    const cliffH = 7;
    const cliffs = [
      [gw + 2, cliffH, 1, (cb.x0 + cb.x1) / 2, cb.z + 0.9],
      [gw + 2, cliffH, 1, (cb.x0 + cb.x1) / 2, -cb.z - 0.9],
      [1, cliffH, gz + 2, cb.x0 - 0.9, 0],
    ];
    for (const [w, h, d, x, z] of cliffs) {
      const c = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), rockMat);
      c.position.set(x, h / 2, z);
      this.group.add(c);
    }
    // East face of the gully around the tunnel mouth.
    for (const side of [-1, 1]) {
      const span = cb.z - A.doorHalf;
      const c = new THREE.Mesh(new THREE.BoxGeometry(1, cliffH, span + 1), rockMat);
      c.position.set(cb.x1 + 0.9, cliffH / 2, side * (A.doorHalf + span / 2 + 0.5));
      this.group.add(c);
    }
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(1, cliffH - WH, A.doorHalf * 2 + 2), rockMat);
    lintel.position.set(cb.x1 + 0.9, WH + (cliffH - WH) / 2, 0);
    this.group.add(lintel);

    // Fire: logs + a flickering flame (self-lit, no extra light).
    const fire = new THREE.Group();
    fire.position.set(A.camp.x, 0, A.camp.z);
    const logMat = new THREE.MeshLambertMaterial({ color: 0x4a3626 });
    for (let i = 0; i < 3; i++) {
      const log = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.18, 0.18), logMat);
      log.rotation.y = i * Math.PI / 3; log.position.y = 0.1;
      fire.add(log);
    }
    this.flame = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.9, 5), new THREE.MeshBasicMaterial({ color: 0xffb347, fog: false }));
    this.flame.position.y = 0.6;
    fire.add(this.flame);
    const bedroll = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.15, 1.9), new THREE.MeshLambertMaterial({ color: 0x6b5a7a }));
    bedroll.position.set(-1.8, 0.08, 1.2);
    fire.add(bedroll);
    this.group.add(fire);
    this.fire = fire;

    this.time = 0;
  }

  update(dt) {
    this.time += dt;
    const f = 1 + 0.18 * Math.sin(this.time * 17) + 0.1 * Math.sin(this.time * 29);
    this.flame.scale.set(1 / f, f, 1 / f);
  }

  // Walkable = dome disc, tunnel, or gully. Positions are the player's centre.
  isWalkable(x, z) {
    const r = DUEL.PLAYER_RADIUS;
    if (x * x + z * z <= (A.radius - r) ** 2) return true;
    if (x >= A.corridorEnd - 1 && x <= -A.radius + 1.5 && Math.abs(z) <= A.doorHalf - r) return true;
    const cb = A.campBox;
    return x >= cb.x0 + r && x <= cb.x1 + r && Math.abs(z) <= cb.z;
  }

  // Inside the lair chamber = past the threshold = below the sky line (T15 r1).
  inLair(x, z) { return x * x + z * z < A.radius * A.radius && x > -A.radius + 0.1; }
  // How far past the threshold (for the 8 m wake rule).
  depthIn(x) { return x + A.radius; }
  nearCamp(x, z) { return Math.hypot(x - A.camp.x, z - A.camp.z) <= A.useRange + 0.6; } // fire radius ~0.6 m
}
