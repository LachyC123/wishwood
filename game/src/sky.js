// Sky dome + day/night cycle: sun direction, sun/moon light, ambient (hemisphere) light, fog colour.
import * as THREE from 'three';
import { CONFIG } from './config.js';

const hex = (h) => new THREE.Color(h);
// Key colours (sRGB hex -> linear). Night / twilight / day.
const KEYS = {
  night: { zenith: hex(0x060a1a), horizon: hex(0x1a2142), light: hex(0x8296cc), lightI: 0.45,
           hemiSky: hex(0x2c3762), hemiGround: hex(0x0c0e15), hemiI: 0.6 },
  twilight: { zenith: hex(0x33457a), horizon: hex(0xe39668), light: hex(0xffae74), lightI: 1.5,
              hemiSky: hex(0x8082aa), hemiGround: hex(0x3b3128), hemiI: 0.85 },
  day: { zenith: hex(0x3a7ccd), horizon: hex(0xbdd8ea), light: hex(0xfff1d8), lightI: 2.7,
         hemiSky: hex(0xc0d9ff), hemiGround: hex(0x5b5537), hemiI: 1.15 },
};
const TILT = 0.45; // radians: the sun's arc leans toward +Z so noon is not straight overhead

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

const SKY_VERT = /* glsl */`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const SKY_FRAG = /* glsl */`
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uMoonColor;
uniform float uSunVis;
uniform float uMoonVis;
uniform float uStarVis;
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col = mix(uHorizon, uZenith, pow(clamp(h, 0.0, 1.0), 0.55));
  float sd = dot(d, uSunDir);
  col += uSunColor * pow(max(sd, 0.0), 20.0) * 0.22 * uSunVis;          // glow
  if (sd > 0.9991) col = mix(col, uSunColor * 1.6, uSunVis);             // sun disc
  if (dot(d, -uSunDir) > 0.99955) col = mix(col, uMoonColor, uMoonVis);  // moon disc
  vec3 q = floor(d * 260.0);
  float s = fract(sin(dot(q, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
  if (s > 0.9975 && h > 0.04) col += vec3(0.75) * uStarVis;               // pixel stars
  gl_FragColor = vec4(col, 1.0);
}`;

export class DayNight {
  constructor(scene, startT) {
    this.scene = scene;
    this.t = startT;               // 0..1, 0 = midnight
    this.sunDir = new THREE.Vector3();
    this.elevation = 0;
    this.fogColor = new THREE.Color();

    this.sun = new THREE.DirectionalLight(0xffffff, 1);
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x000000, 1);
    scene.add(this.sun, this.sun.target, this.hemi);

    scene.fog = new THREE.Fog(0xffffff, CONFIG.FOG_NEAR, CONFIG.FOG_FAR);

    this.uniforms = {
      uZenith: { value: new THREE.Color() },
      uHorizon: { value: new THREE.Color() },
      uSunDir: { value: new THREE.Vector3() },
      uSunColor: { value: new THREE.Color(0xfff2c8) },
      uMoonColor: { value: new THREE.Color(0xc9d4f0) },
      uSunVis: { value: 1 },
      uMoonVis: { value: 0 },
      uStarVis: { value: 0 },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: SKY_VERT, fragmentShader: SKY_FRAG,
      side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(50, 24, 12), mat);
    this.dome.renderOrder = -1000;  // drawn first, everything else draws over it
    this.dome.frustumCulled = false;
    scene.add(this.dome);

    this._a = new THREE.Color();
    this._b = new THREE.Color();
    this.update(0, new THREE.Vector3());
  }

  _mix(field, e) {
    // night -> twilight over e in [-0.22, 0.02], twilight -> day over [0.02, 0.32]
    const a = this._a, b = this._b;
    if (e < 0.02) {
      const k = smooth(-0.22, 0.02, e);
      return a.copy(KEYS.night[field]).lerp(b.copy(KEYS.twilight[field]), k);
    }
    const k = smooth(0.02, 0.32, e);
    return a.copy(KEYS.twilight[field]).lerp(b.copy(KEYS.day[field]), k);
  }

  _mixNum(field, e) {
    if (e < 0.02) {
      const k = smooth(-0.22, 0.02, e);
      return KEYS.night[field] + (KEYS.twilight[field] - KEYS.night[field]) * k;
    }
    const k = smooth(0.02, 0.32, e);
    return KEYS.twilight[field] + (KEYS.day[field] - KEYS.twilight[field]) * k;
  }

  // cameraPos: scene-space camera position (the dome and light follow the camera).
  update(dt, cameraPos) {
    this.t = (this.t + dt / CONFIG.DAY_LENGTH_S) % 1;
    // T15 r19: the sun is up for DAY_FRACTION of the cycle (24 of 36 min), from t = 0.25.
    const D = CONFIG.DAY_FRACTION, u = ((this.t - 0.25) % 1 + 1) % 1;
    const th = u < D ? Math.PI * u / D : Math.PI + Math.PI * (u - D) / (1 - D);
    this.sunDir.set(Math.cos(th), Math.sin(th) * Math.cos(TILT), Math.sin(th) * Math.sin(TILT)).normalize();
    const e = this.sunDir.y;
    this.elevation = e;

    this.fogColor.copy(this._mix('horizon', e));
    this.scene.fog.color.copy(this.fogColor);
    this.uniforms.uHorizon.value.copy(this.fogColor);
    this.uniforms.uZenith.value.copy(this._mix('zenith', e));
    this.uniforms.uSunDir.value.copy(this.sunDir);
    this.uniforms.uSunVis.value = smooth(-0.08, 0.02, e);
    this.uniforms.uMoonVis.value = smooth(-0.02, -0.12, e);
    this.uniforms.uStarVis.value = smooth(-0.05, -0.2, e);

    // Directional light: the sun above the horizon, the moon (opposite side) below it.
    const keyI = this._mixNum('lightI', e);
    if (e >= 0) {
      this.sun.position.copy(this.sunDir);
      this.sun.intensity = keyI * smooth(0, 0.1, e);
      this.sun.color.copy(this._mix('light', e));
    } else {
      this.sun.position.copy(this.sunDir).negate();
      this.sun.intensity = KEYS.night.lightI * smooth(0, 0.15, -e);
      this.sun.color.copy(KEYS.night.light);
    }
    this.sun.position.multiplyScalar(100).add(cameraPos);
    this.sun.target.position.copy(cameraPos);

    this.hemi.color.copy(this._mix('hemiSky', e));
    this.hemi.groundColor.copy(this._mix('hemiGround', e));
    this.hemi.intensity = this._mixNum('hemiI', e);

    this.dome.position.copy(cameraPos);
  }

  get clock() { // "HH:MM" for the debug overlay
    const mins = Math.floor(this.t * 24 * 60);
    return String(Math.floor(mins / 60)).padStart(2, '0') + ':' + String(mins % 60).padStart(2, '0');
  }
}
