// Tiny debug overlay, toggled with the backquote key (or ?debug=1).
// Shows FPS, draw calls, triangles, chunk count and player position.
export class DebugOverlay {
  constructor(root, visible) {
    this.el = document.createElement('pre');
    this.el.id = 'debug';
    this.el.setAttribute('aria-live', 'off');
    root.appendChild(this.el);
    this.visible = !!visible;
    this.el.style.display = this.visible ? 'block' : 'none';
    this._acc = 0;
  }

  toggle() {
    this.visible = !this.visible;
    this.el.style.display = this.visible ? 'block' : 'none';
    this._acc = 1; // refresh at once
  }

  // Refreshes the text 4x per second (DOM writes are not free on phones).
  update(dt, s) {
    if (!this.visible) return;
    this._acc += dt;
    if (this._acc < 0.25) return;
    this._acc = 0;
    this.el.textContent =
      `FPS      ${s.fps.toFixed(1)}  (${s.frameMs.toFixed(1)} ms)\n` +
      `draws    ${s.drawCalls}\n` +
      `tris     ${s.triangles}\n` +
      `chunks   ${s.chunks}  (queue ${s.chunkQueue})\n` +
      `pos      ${s.pos.x.toFixed(1)}, ${s.pos.y.toFixed(1)}, ${s.pos.z.toFixed(1)}\n` +
      `origin   ${s.origin.x}, ${s.origin.z}  (shifts ${s.originShifts})\n` +
      `time     ${s.clock}\n` +
      `render   ${s.lowW}x${s.lowH} -> ${s.canvasW}x${s.canvasH} @${s.dpr}x`;
  }
}
