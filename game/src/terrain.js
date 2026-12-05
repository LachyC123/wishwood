// Seeded heightmap terrain, generated in square chunks around the player.
// B1: chunks are built on the main thread under a per-frame time budget (T1 F1 recommends a
// Web Worker; that is a known limit of this spike).
import * as THREE from 'three';
import { createNoise2D, fbm } from './noise.js';
import { hash2 } from './rng.js';
import { CONFIG } from './config.js';

// ---------- Height field ----------
export function createHeightField(seed) {
  const nContinent = createNoise2D(seed + 11);
  const nHills = createNoise2D(seed + 23);
  const nRidge = createNoise2D(seed + 37);
  const nDetail = createNoise2D(seed + 51);

  const smooth = (a, b, x) => {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };

  // World-space height in metres. x/z are float64 world coordinates (never origin-relative).
  return function heightAt(x, z) {
    const c = fbm(nContinent, x * 0.0011, z * 0.0011, 4);          // broad land shape
    const hills = fbm(nHills, x * 0.0055, z * 0.0055, 4);          // rolling hills
    const r = 1 - Math.abs(nRidge(x * 0.0024, z * 0.0024));        // ridge lines
    const ridge = r * r * r;
    const detail = fbm(nDetail, x * 0.035, z * 0.035, 2);          // small bumps
    return c * 42 + hills * 13 + ridge * 38 * smooth(-0.15, 0.45, c) + detail * 0.9;
  };
}

// ---------- Palette (sRGB hex, converted to linear by THREE.Color) ----------
const PALETTE_HEX = {
  sand: 0xc9b47c,
  grassDark: 0x3d6a33,
  grass: 0x58893a,
  grassLight: 0x7ea546,
  moss: 0x6b8a3a,
  dirt: 0x7b5d3b,
  rock: 0x77716a,
  rockDark: 0x57524d,
  snow: 0xe6ebee,
};
const PALETTE = {};
for (const [k, hex] of Object.entries(PALETTE_HEX)) PALETTE[k] = new THREE.Color(hex);

function pickColour(h, ny, rnd) {
  // ny: face normal y (1 = flat). rnd: per-face hash in [0, 1) for a little pixel variety.
  if (ny < 0.72) return rnd < 0.5 ? PALETTE.rock : PALETTE.rockDark;
  if (ny < 0.84) return rnd < 0.6 ? PALETTE.dirt : PALETTE.rock;
  if (h > 62 + rnd * 8) return PALETTE.snow;
  if (h < -14 + rnd * 3) return PALETTE.sand;
  if (h > 40) return rnd < 0.5 ? PALETTE.moss : PALETTE.rock;
  if (rnd < 0.18) return PALETTE.grassDark;
  if (rnd > 0.86) return PALETTE.grassLight;
  return PALETTE.grass;
}

// ---------- Chunk streamer ----------
export class TerrainStreamer {
  constructor(scene, seed) {
    this.scene = scene;
    this.seed = seed;
    this.heightAt = createHeightField(seed);
    this.size = CONFIG.CHUNK_SIZE;
    this.segs = CONFIG.CHUNK_SEGMENTS;
    this.step = this.size / this.segs;
    this.chunks = new Map();      // "cx,cz" -> { cx, cz, mesh }
    this.pool = [];               // recycled meshes (avoids GPU buffer churn; T7 F5 memory)
    this.queue = [];
    this.lastCenterKey = null;
    this.material = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.stats = { built: 0, unloaded: 0, lastBuildMs: 0, maxBuildMs: 0 };
    this._heights = new Float64Array((this.segs + 1) * (this.segs + 1));
  }

  get count() { return this.chunks.size; }

  // Ground height that matches the rendered triangles exactly (same grid + same diagonal split).
  groundHeight(x, z) {
    const s = this.step;
    const gi = Math.floor(x / s), gj = Math.floor(z / s);
    const fx = x / s - gi, fz = z / s - gj;
    const ha = this.heightAt(gi * s, gj * s);
    const hb = this.heightAt((gi + 1) * s, gj * s);
    const hc = this.heightAt(gi * s, (gj + 1) * s);
    const hd = this.heightAt((gi + 1) * s, (gj + 1) * s);
    if (fx + fz <= 1) return ha + (hb - ha) * fx + (hc - ha) * fz;
    return hd + (hc - hd) * (1 - fx) + (hb - hd) * (1 - fz);
  }

  _newMesh() {
    const verts = this.segs * this.segs * 6;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(verts * 3), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(verts * 3), 3));
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(verts * 3), 3));
    g.boundingSphere = new THREE.Sphere();
    g.boundingBox = new THREE.Box3();
    const m = new THREE.Mesh(g, this.material);
    m.matrixAutoUpdate = false;
    return m;
  }

  _build(cx, cz, origin) {
    const t0 = performance.now();
    const S = this.segs, st = this.step, N = S + 1;
    const wx0 = cx * this.size, wz0 = cz * this.size;
    const H = this._heights;
    let minH = Infinity, maxH = -Infinity;
    for (let j = 0; j <= S; j++) {
      for (let i = 0; i <= S; i++) {
        const h = this.heightAt(wx0 + i * st, wz0 + j * st);
        H[j * N + i] = h;
        if (h < minH) minH = h;
        if (h > maxH) maxH = h;
      }
    }
    const mesh = this.pool.pop() || this._newMesh();
    const g = mesh.geometry;
    const P = g.attributes.position.array, Nn = g.attributes.normal.array, C = g.attributes.color.array;
    let v = 0;
    // Emit one flat-shaded triangle (vertices in counter-clockwise order seen from above).
    // Face normal = (v1 - v0) x (v2 - v0); one palette colour per face for the pixel look.
    const tri = (ax, ay, az, bx, by, bz, qx, qy, qz, gi, gj, k) => {
      const ux = bx - ax, uy = by - ay, uz = bz - az;
      const wx = qx - ax, wy = qy - ay, wz = qz - az;
      let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx;
      const len = Math.hypot(nx, ny, nz) || 1;
      nx /= len; ny /= len; nz /= len;
      const col = pickColour((ay + by + qy) / 3, ny, hash2(gi * 2 + k, gj, this.seed));
      P[v] = ax; P[v + 1] = ay; P[v + 2] = az;
      P[v + 3] = bx; P[v + 4] = by; P[v + 5] = bz;
      P[v + 6] = qx; P[v + 7] = qy; P[v + 8] = qz;
      for (let p = 0; p < 9; p += 3) {
        Nn[v + p] = nx; Nn[v + p + 1] = ny; Nn[v + p + 2] = nz;
        C[v + p] = col.r; C[v + p + 1] = col.g; C[v + p + 2] = col.b;
      }
      v += 9;
    };
    const gi0 = Math.round(wx0 / st), gj0 = Math.round(wz0 / st);
    for (let j = 0; j < S; j++) {
      for (let i = 0; i < S; i++) {
        const x0 = i * st, x1 = x0 + st, z0 = j * st, z1 = z0 + st;
        const ha = H[j * N + i], hb = H[j * N + i + 1], hc = H[(j + 1) * N + i], hd = H[(j + 1) * N + i + 1];
        // Split along the b-c diagonal (must match groundHeight). Winding a,c,b and b,c,d => +Y normals.
        tri(x0, ha, z0, x0, hc, z1, x1, hb, z0, gi0 + i, gj0 + j, 0);
        tri(x1, hb, z0, x0, hc, z1, x1, hd, z1, gi0 + i, gj0 + j, 1);
      }
    }
    g.attributes.position.needsUpdate = true;
    g.attributes.normal.needsUpdate = true;
    g.attributes.color.needsUpdate = true;
    g.boundingBox.min.set(0, minH, 0);
    g.boundingBox.max.set(this.size, maxH, this.size);
    g.boundingBox.getBoundingSphere(g.boundingSphere);

    mesh.userData.cx = cx; mesh.userData.cz = cz;
    this._place(mesh, origin);
    this.scene.add(mesh);
    this.chunks.set(cx + ',' + cz, { cx, cz, mesh });
    const ms = performance.now() - t0;
    this.stats.built++;
    this.stats.lastBuildMs = ms;
    if (ms > this.stats.maxBuildMs) this.stats.maxBuildMs = ms;
  }

  _place(mesh, origin) {
    mesh.position.set(mesh.userData.cx * this.size - origin.x, 0, mesh.userData.cz * this.size - origin.z);
    mesh.updateMatrix();
    mesh.updateMatrixWorld(true);
  }

  // Distance (m) from a world point to the nearest point of chunk (cx, cz).
  _dist(cx, cz, px, pz) {
    const x0 = cx * this.size, z0 = cz * this.size;
    const dx = Math.max(x0 - px, 0, px - (x0 + this.size));
    const dz = Math.max(z0 - pz, 0, pz - (z0 + this.size));
    return Math.hypot(dx, dz);
  }

  // Call every frame. px/pz are float64 world coordinates.
  update(px, pz, origin, { buildAll = false } = {}) {
    const R = CONFIG.VIEW_RADIUS_CHUNKS * this.size;
    const Ru = (CONFIG.VIEW_RADIUS_CHUNKS + CONFIG.UNLOAD_MARGIN_CHUNKS) * this.size;
    const pcx = Math.floor(px / this.size), pcz = Math.floor(pz / this.size);
    const key = pcx + ',' + pcz;

    if (key !== this.lastCenterKey) {
      this.lastCenterKey = key;
      // Unload far chunks.
      for (const [k, c] of this.chunks) {
        if (this._dist(c.cx, c.cz, px, pz) > Ru) {
          this.scene.remove(c.mesh);
          this.pool.push(c.mesh);
          this.chunks.delete(k);
          this.stats.unloaded++;
        }
      }
      // Queue missing chunks, nearest first.
      const r = CONFIG.VIEW_RADIUS_CHUNKS + 1;
      const want = [];
      for (let dz = -r; dz <= r; dz++) {
        for (let dx = -r; dx <= r; dx++) {
          const cx = pcx + dx, cz = pcz + dz;
          if (this.chunks.has(cx + ',' + cz)) continue;
          const d = this._dist(cx, cz, px, pz);
          if (d <= R) want.push({ cx, cz, d });
        }
      }
      want.sort((a, b) => a.d - b.d);
      this.queue = want;
    }

    const t0 = performance.now();
    while (this.queue.length) {
      const next = this.queue.shift();
      if (this.chunks.has(next.cx + ',' + next.cz)) continue;
      this._build(next.cx, next.cz, origin);
      if (!buildAll && performance.now() - t0 > CONFIG.CHUNK_BUILD_BUDGET_MS) break;
    }
  }

  shiftOrigin(origin) {
    for (const c of this.chunks.values()) this._place(c.mesh, origin);
  }

  get pending() { return this.queue.length; }
}
