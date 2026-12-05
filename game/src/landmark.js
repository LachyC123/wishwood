// One tall PLACEHOLDER landmark (a leaning stone spire) that reads from far away.
// Placeholder art only; not canon. It ignores distance fog and instead fades toward the
// atmosphere colour with distance, so it stays visible past the terrain view radius.
import * as THREE from 'three';
import { CONFIG } from './config.js';

function buildSpireGeometry(height) {
  const parts = [];
  const stone = [new THREE.Color(0x8a8378), new THREE.Color(0x6f695f), new THREE.Color(0x9a9286)];
  const segs = 7;
  let y = 0, lean = 0;
  for (let i = 0; i < segs; i++) {
    const h = height / segs * (i === 0 ? 1.3 : 1);
    const r0 = 26 * (1 - i / (segs + 1.5));
    const r1 = 26 * (1 - (i + 1) / (segs + 1.5));
    const g = new THREE.CylinderGeometry(r1, r0, h, 6, 1).toNonIndexed();
    g.rotateY(i * 0.5);
    g.translate(lean, y + h / 2, lean * 0.4);
    parts.push({ g, c: stone[i % stone.length] });
    // a jutting ledge every other segment
    if (i % 2 === 1) {
      const l = new THREE.BoxGeometry(r0 * 1.6, 3, r0 * 0.7).toNonIndexed();
      l.rotateY(i * 1.1);
      l.translate(lean, y + h * 0.9, lean * 0.4);
      parts.push({ g: l, c: stone[(i + 1) % stone.length] });
    }
    y += h;
    lean += 3.2;
  }
  // broken crown
  const crown = new THREE.BoxGeometry(9, 14, 7).toNonIndexed();
  crown.rotateZ(0.35);
  crown.translate(lean, y + 5, lean * 0.4);
  parts.push({ g: crown, c: stone[2] });

  // merge (own tiny merge; no examples/jsm dependency)
  let total = 0;
  for (const p of parts) total += p.g.attributes.position.count;
  const pos = new Float32Array(total * 3), nor = new Float32Array(total * 3), col = new Float32Array(total * 3);
  let o = 0;
  for (const p of parts) {
    p.g.computeVertexNormals();
    const pa = p.g.attributes.position.array, na = p.g.attributes.normal.array;
    pos.set(pa, o * 3); nor.set(na, o * 3);
    for (let k = 0; k < p.g.attributes.position.count; k++) {
      col[(o + k) * 3] = p.c.r; col[(o + k) * 3 + 1] = p.c.g; col[(o + k) * 3 + 2] = p.c.b;
    }
    o += p.g.attributes.position.count;
    p.g.dispose();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeBoundingSphere();
  return g;
}

export class Landmark {
  constructor(scene, groundHeight) {
    this.worldX = CONFIG.LANDMARK_WORLD_X;
    this.worldZ = CONFIG.LANDMARK_WORLD_Z;
    this.worldY = groundHeight(this.worldX, this.worldZ) - 6; // sink the base into the ground
    this.material = new THREE.MeshLambertMaterial({ vertexColors: true, fog: false, flatShading: true });
    this.mesh = new THREE.Mesh(buildSpireGeometry(CONFIG.LANDMARK_HEIGHT), this.material);
    this.mesh.matrixAutoUpdate = false;
    scene.add(this.mesh);
    this.distance = 0;
  }

  place(origin) {
    this.mesh.position.set(this.worldX - origin.x, this.worldY, this.worldZ - origin.z);
    this.mesh.updateMatrix();
    this.mesh.updateMatrixWorld(true);
  }

  // Fade toward the atmosphere colour with distance (lit part shrinks, emissive haze grows).
  update(playerX, playerZ, fogColor) {
    const d = Math.hypot(this.worldX - playerX, this.worldZ - playerZ);
    this.distance = d;
    const k = Math.min(1, Math.max(0, (d - CONFIG.LANDMARK_HAZE_START) / (CONFIG.LANDMARK_HAZE_END - CONFIG.LANDMARK_HAZE_START)));
    const haze = CONFIG.LANDMARK_HAZE_MAX * Math.sqrt(k);
    this.material.color.setScalar(1 - haze);
    this.material.emissive.copy(fogColor).multiplyScalar(haze);
  }
}
