// Pixel look: render the 3D scene into a small render target, then upscale it to the full
// canvas with nearest-neighbour filtering (T1 F3). devicePixelRatio is capped (T7 F4).
import * as THREE from 'three';
import { CONFIG } from './config.js';

export class PixelRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({
      canvas, antialias: false, powerPreference: 'high-performance', stencil: false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.info.autoReset = false; // count both passes (scene + upscale) per frame

    this.target = new THREE.WebGLRenderTarget(CONFIG.RENDER_WIDTH, 270, {
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      generateMipmaps: false,
      depthBuffer: true,
      colorSpace: THREE.SRGBColorSpace, // 8-bit sRGB storage: less banding in darks than linear 8-bit
    });

    this.blitScene = new THREE.Scene();
    this.blitCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const quad = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.MeshBasicMaterial({ map: this.target.texture, toneMapped: false, depthTest: false, depthWrite: false }),
    );
    quad.frustumCulled = false;
    this.blitScene.add(quad);

    this.width = 0; this.height = 0; this.dpr = 1;
    this.lowW = CONFIG.RENDER_WIDTH; this.lowH = 270;
  }

  // Returns true if the size changed. Only touches GL buffers when something actually changed
  // (iOS address-bar resize churn, T7 F4).
  resize(camera) {
    const w = Math.max(1, Math.round(window.innerWidth));
    const h = Math.max(1, Math.round(window.innerHeight));
    // Effective pixel ratio of the upscale canvas: capped by DPR_CAP, and by MAX_UPSCALE (backing
    // store at most MAX_UPSCALE x the low-res target). Past that, CSS image-rendering: pixelated
    // finishes the stretch with nearest filtering, so the image is the same blocky pixels but the
    // full-screen upscale pass touches fewer fragments (phone fill rate, T7 F4).
    const maxUp = CONFIG.MAX_UPSCALE > 0 ? CONFIG.MAX_UPSCALE * CONFIG.RENDER_WIDTH / w : Infinity;
    const dpr = Math.min(window.devicePixelRatio || 1, CONFIG.DPR_CAP, maxUp);
    if (w === this.width && h === this.height && dpr === this.dpr) return false;
    this.width = w; this.height = h; this.dpr = dpr;
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.lowW = CONFIG.RENDER_WIDTH;
    this.lowH = Math.max(1, Math.floor(CONFIG.RENDER_WIDTH * h / w)); // floor = matches three.js canvas sizing
    this.target.setSize(this.lowW, this.lowH);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    return true;
  }

  render(scene, camera) {
    const r = this.renderer;
    r.info.reset();
    r.setRenderTarget(this.target);
    r.render(scene, camera);
    r.setRenderTarget(null);
    r.render(this.blitScene, this.blitCamera);
  }
}
