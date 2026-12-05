# Evidence Pack — T27 · Stage 5 art direction and rendering (first-person 3D pixel art, Three.js, desktop + phone)

Author: Scout · Date: 2026-12-05 · Status: ready-for-review

> **How this was researched.**
> - **Web fetch was blocked for every host tried** (blog.maximeheckel.com, threejs.org,
>   propixelizer.github.io, arxiv.org all failed DNS in this session). Following the session rule, I
>   stopped trying more hosts. Web claims below come from **search-engine excerpts** of the linked
>   pages, marked **[excerpt]**. The links are given so the Critic can check them.
> - **The Three.js r187 source was read directly**, from the published npm package
>   `three@0.187.0` (the same REVISION '187' as `game/vendor/three`). Claims marked **[read r187]**
>   come from that source, with the file path given. GitHub API access is not enabled for this session.
> - **(my arithmetic)** and **(my inference)** mark my own work. **UNVERIFIED** means I found no source.
> - Mood references stay mood only. Nothing here copies any game's art, palette or assets.

## Question
How should Stage 5 set the art direction and rendering for a first-person 3D pixel-art open world in
Three.js that runs on desktop and phone browsers? Five parts: (1) a coherent pixel look and its
pitfalls, (2) landmarks that read at 0.5-3 km past the 380 m fog (CF-20, CF-6), (3) readability of
giants and pickups (CF-32, CF-2, CF-7), (4) phone performance and real-device measurement (CF-31,
N-1), (5) whether r187's WebGPU/TSL changes should change the approach.

**Current engine (read from `game/src`):** WebGLRenderer; scene drawn into a 480 px wide render target
with NearestFilter, then a full-screen blit quad to the canvas; DPR capped at 2; linear `THREE.Fog`
90-380 m; terrain chunks of 128 m within 3 chunks; flat-shaded `MeshLambertMaterial` with per-face
palette colours; a `ShaderMaterial` sky dome; the landmark spire is drawn with `fog: false` and its own
haze fade to 3.5 km.

**Reference sizes on screen (my arithmetic, small-angle, 65° vertical FOV, 480 px width):** the low-res
target is 270 px tall at 16:9 and 187 px tall at 2.56:1. One low-res pixel is 0.24° (16:9) or 0.35°
(2.56:1). An object of size *s* at distance *d* covers about *s/d* × 212 px (16:9) or × 147 px (2.56:1).

| Object (sizes are examples) | 16:9 | 2.56:1 |
|---|---|---|
| 0.3 m pickup at 10 m | 6.4 px | 4.4 px |
| 0.3 m pickup at 25 m | 2.5 px | 1.8 px |
| 230 m spire (current placeholder) at 1 km / 3 km | 48.7 / 16.2 px | 33.8 / 11.3 px |
| 30 m giant (**hypothetical height**) at 380 m / 1 km / 3 km | 16.7 / 6.4 / 2.1 px | 11.6 / 4.4 / 1.5 px |

---

## Finding 1 — The pixel look comes from a few stacked choices. The choice that matters most in first person is which dither is stable: screen-space dither "swims", and grid snapping does not fix a perspective camera.

**Claim, per technique.**
- **Low-res target + nearest upscale.** This is already built. The known pitfall is "pixel creep":
  shimmer when the camera moves. Grid-snapping the camera only works for orthographic cameras. The
  2026 Texel Splatting paper says no single grid snap can correct every depth in a perspective view,
  and no screen-space correction can [excerpt]. Any fractional upscale shimmers when the camera moves
  [excerpt, one engine-debugging note]. Switching to bilinear stops the swimming, but then it "looks
  blurry and doesn't look like pixel art anymore" [excerpt, Unity forum]. Texel Splatting itself
  (cubemaps from grid-snapped probes, splatted as world quads) is a research method. I found no
  phone cost for it (**UNVERIFIED**). Its own paper says screen-space effects added afterwards (haze,
  bloom) stay camera-dependent [excerpt].
- **Palette limiting / quantisation.** The standard method is a precomputed palette LUT: find the
  nearest palette colour (in Lab or Oklab), then look it up per pixel in constant time. A pitfall:
  *interpolating* between LUT entries makes colours that are not in the palette, so the LUT must be
  sampled with nearest filtering [excerpt, Trapp paper; Godot LUT tool]. A palette pass is
  screen-wide, so it also hits the HUD unless the HUD is drawn after it [excerpt, Unity forum].
- **Ordered (Bayer) dither in a post pass.** r187 ships `bayerDither(color, steps)` (4×4) and a
  16×16 `bayer16` texture as TSL helpers. Both are indexed by **screen position**
  (`screenUV.mul(screenSize)`) [read r187: `examples/jsm/tsl/math/Bayer.js`]. Screen-space dither
  "stays fixed to the monitor, so surfaces appear to slide under it" [excerpt]. Ordered dithering also
  makes the pattern jump between frames [excerpt]. The best-known first-person fix maps the dither to
  a **sphere around the camera** (indexed by view direction). It is then stable when the camera turns
  but still moves when the camera walks [excerpt: dither-3d README; Rune Skovbo Johansen's
  Surface-Stable Fractal Dithering; PlayStation Blog]. A 1-bit first-person game's developer moved from
  Bayer to blue noise because it "survived much better" screen scaling and video compression
  [excerpt]. One commenter argues that retro shooters did not use Bayer post-dither at all. They kept
  every texture inside one shared palette instead [excerpt, itch.io].
- **Outlines (depth/normal edge detection).** `RenderPixelatedPass` (WebGL) draws the scene **twice**
  each frame: once for colour, then again with a `MeshNormalMaterial` override into a normal target.
  Defaults are `normalEdgeStrength` 0.3 and `depthEdgeStrength` 0.4 [read r187:
  `examples/jsm/postprocessing/RenderPixelatedPass.js`]. Normal-edge filters break on dense
  normal detail (foliage is the obvious case). Larger sample distances thicken edges but cause halos.
  Depth-only edges avoid normal noise [excerpt, Unity EdgeDetectEffectNormals docs]. The edge
  threshold is the main tuning knob [excerpt, ProPixelizer docs].
- **Texel density.** "Texels per metre" is the standard consistency rule. CryEngine targets about
  512 texels/m so all assets look alike [excerpt]. The pixel-art rule of thumb is to aim for about
  1 texel per screen pixel at the *closest* normal viewing distance [excerpt, community comment]. I
  found no source that derives texel density from a low-res render target (**UNVERIFIED**).
  (my arithmetic) At 2.56:1, one low-res pixel at 2 m covers about 1.2 cm, at 10 m about 6 cm, and
  at 50 m about 30 cm. Texture detail finer than that becomes noise as you walk.
- **Billboard vs mesh foliage.** Use `alphaTest`, not `transparent`. Alpha blending depends on
  sort order, while alpha-tested cards stay opaque and work with instancing [excerpt, Three.js forum].
  One PlayCanvas developer saw heavy overdraw from billboard planes. Real blade geometry was faster
  "even on mobile", despite many more triangles [excerpt, one anecdote, another engine]. Quad-geometry
  instancing needs a hand-set bounding sphere, or Three.js culls the whole set [excerpt].
- **Affine / vertex snapping (PS1 look).** r187 ships `RetroPassNode` (WebGPU/TSL only). It snaps
  vertices to screen pixels, uses affine UVs and a default 0.25 resolution scale [read r187:
  `examples/jsm/tsl/display/RetroPassNode.js`]. Known pitfalls: distant objects jitter more unless the
  snap is divided by w; z-jitter causes clipping; affine warps large polygons unless they are
  subdivided [excerpt, Godot shader notes]. In first person (my inference) this means a wobbling
  ground plane under your feet all the time. It also adds motion to the screen, which the shimmer
  already does.

**Sources.**
- Texel Splatting (arXiv 2603.14587): https://arxiv.org/html/2603.14587v1
- ProPixelizer, artefacts / outlines: https://propixelizer.github.io/docs/tips_and_tricks/artefacts , https://propixelizer.github.io/docs/usage/outlines
- Unity forum, pixel swimming in 3D pixel art: https://discussions.unity.com/t/help-with-pixel-swimming-in-3d-pixel-art-game/952547
- Fractional scale shimmer note: https://caioraphael1.github.io/studies/Graphics%20Programming/Graphics%20and%20Shaders/Graphics%20and%20Shaders-fixing-artifacts.html
- Trapp, palette LUT paper: https://dspace.zcu.cz/bitstream/11025/35637/1/Trapp.pdf
- Godot O(1) palette LUT tool: https://markolainen.itch.io/godot-o1-color-quantization-shader-and-lut-creator-software
- Unity forum, closest-colour shader: https://forum.unity.com/threads/closest-color-shader.668689/
- dither-3d (sphere-mapped dither): https://github.com/mblode/dither-3d
- Rune Skovbo Johansen, Surface-Stable Fractal Dithering: https://runevision.com/tech/dither3d
- PlayStation Blog, 1-bit art style interview: https://blog.playstation.com/archive/2019/10/17/lucas-pope-on-return-of-the-obra-dinns-art-style
- Hackaday on stable dithering: https://hackaday.com/2022/07/04/dithering-makes-everything-cooler-now-even-animated
- itch.io comment on palette-first retro shooters: https://itch.io/post/7681693
- Unity docs, EdgeDetectEffectNormals: https://docs.unity3d.com/550/Documentation/Manual/script-EdgeDetectEffectNormals.html
- CryEngine, texels per metre: https://www.cryengine.com/docs/static/engines/cryengine-5/categories/23756816/pages/25535458
- Polycount, texel density vs view distance: https://polycount.com/discussion/comment/2755312
- Three.js forum, grass performance (alphaTest): https://discourse.threejs.org/t/whats-the-most-performant-way-to-make-grass/39774
- PlayCanvas forum, billboard overdraw: https://forum.playcanvas.com/t/performance-issues-with-particle-effects/21024
- Godot PS1 shader: https://godotshaders.com/shader/ps1-shader
- Unity forum, PS1 vertex snapping in clip space: https://discussions.unity.com/t/ps1-ballisticng-psx-wobbly-vertices-effect-shader/652130
- Three.js r187 source (npm `three@0.187.0`): `examples/jsm/postprocessing/RenderPixelatedPass.js`, `examples/jsm/tsl/math/Bayer.js`, `examples/jsm/tsl/display/RetroPassNode.js`, `examples/jsm/tsl/display/PixelationPassNode.js`

**What it means for us.** Some shimmer from the perspective camera is unavoidable, so don't add
more motion on top of it. Of the options, the cheapest and most stable are a **palette first** rule
(every authored colour comes from one palette, with optional LUT snap) and **no screen-space ordered
dither on world surfaces**. If dither is wanted, use view-direction (sphere) dither, and use it on the
sky and fog gradients. Outlines from `RenderPixelatedPass` double the scene draw calls. A
**depth-only** edge pass costs one extra full-screen read but no second scene render (my inference
from the r187 source). Vertex snapping and affine UVs add motion and are WebGPU-only in r187.

---

## Finding 2 — Landmarks at 0.5-3 km need two layers: real far geometry so things can hide behind it, and an atmosphere that fades by height as well as distance. Impostors alone break CF-6.

**Claim.**
- **Far-terrain ring / heightmap LOD.** The proven pattern is nested rings around the camera, each
  coarser. Each ring doubles the vertex spacing of the one inside it [excerpt, Cinevva
  browser-open-world series; Hoppe geometry clipmaps]. Seams where fine meets coarse are the
  recurring bug. The fine ring's edge vertices must snap to the coarse edge midpoints [excerpt]. A
  simpler two-level scheme (detailed near heightmap + a very simplified far mesh) shipped in a classic
  open-world RPG [excerpt, GameDev.net]. The separate far layer exists because pushing the far
  plane out removes near detail [excerpt].
- **Impostors / billboards.** Octahedral impostors in Three.js replace distant meshes with
  pre-rendered views on one quad. CPU cost is about one camera uniform per frame. One library author
  claims a 200k-tree demo "should work quite good on mobile", without numbers [excerpt]. Memory and
  update cost can "get out of hand" [excerpt, Three.js forum]. (my inference) An impostor drawn
  through fog has no hills in front of it when the hills beyond 380 m are not loaded. That is exactly
  CF-6's occlusion problem. **The far-terrain layer is what fixes it, because it writes depth.**
- **Skybox-baked silhouettes.** Painted mountain layers in the sky are the cheapest backdrop. Several
  developers layer a sky, two mountain bands and two fog bands [excerpt]. Pitfalls: the sun or moon
  can pass "behind" a painted mountain wrongly; from a high summit the painted horizon sits above the
  real terrain horizon [excerpt, Unity/Unreal forums]. (my inference) This fits the **Rim's
  far mountains** exactly (Pillar 1: "a backdrop that never gets closer"). It is wrong for any
  landmark inside the bounds, which must get closer as you walk.
- **Aerial perspective / height fog.** Height fog with density falling off exponentially with height
  has a closed-form integral. It adds "about one division" to basic fog [excerpt, Quilez "Better Fog"].
  Sampling the **sky colour along the view ray** as the fog colour makes far terrain melt into the sky
  rather than a flat grey [excerpt, Cinevva]. Three.js's built-in `Fog`/`FogExp2` are
  distance-only, so height fog means a shader chunk edit (my inference from the engine code).
- **Phone cost.** I found no measured phone cost for any of these in Three.js (**UNVERIFIED**).
  (my inference) A far ring is a few extra draw calls of low-triangle geometry. Height fog is per-pixel
  arithmetic at 480 px. Impostors cost texture memory: the accepted concept budgets 1.25 MiB for ten
  giant sheets (`pitches/T10-B-v3.md`).

**Sources.**
- Cinevva, browser open world part 12 (rings, sky fog): https://app.cinevva.com/blog/2026-02-25-open-world-browser-part-12-lessons
- Cinevva, part 19 (impostors): https://app.cinevva.com/blog/2026-05-04-open-world-browser-part-19-imposters
- Hoppe, geometry clipmaps: https://hhoppe.com/geomclipmap.pdf
- Polycount, extra low-detail rings and seams: https://polycount.com/discussion/comment/2724255
- GameDev.net, distant terrain rendering: https://gamedev.net/forums/topic/498770-distant-terrain-rendering
- Three.js forum, octahedral impostors: https://discourse.threejs.org/t/octahedral-impostors-for-three-js/80318
- Three.js forum, dynamic impostors (memory): https://discourse.threejs.org/t/about-dynamic-imposters/27330
- Unity forum, multilayered skyboxes: https://discussions.unity.com/t/how-do-aaa-games-make-multilayered-skyboxes/676024
- Unreal forum, distant mountains: https://forums.unrealengine.com/t/distant-mountains/18104
- Unity forum, infinite terrain horizon: https://forum.unity.com/threads/infinite-terrain-horizon.631864/
- Inigo Quilez, Better Fog: https://iquilezles.org/articles/fog/
- Unity, atmospheric scattering in The Blacksmith: https://unity.com/blog/technology/atmospheric-scattering-in-the-blacksmith

**What it means for us.** CF-20 and CF-6 share one answer. A **coarse far-terrain ring**
(e.g. 380 m to 3 km, heights from the same seed) that writes depth, plus **sky-coloured height fog**.
In-bounds landmarks and yielded-giant impostors sit inside that ring and are hidden by it. Skybox
silhouettes are for the Rim backdrop only. The current spire's own haze curve (fog off, fade to
3.5 km) is a placeholder of the same idea, but nothing hides it yet.

---

## Finding 3 — Readability is value first, then silhouette, then rim light. A dark giant against a bright sky is a value problem, and the fix must not become a reward hint (OD9).

**Claim.**
- **Value check.** Desaturate a screenshot. If it doesn't read in grey, it doesn't read
  [excerpt, Icewyrm "Reducing Visual Confusion"]. Keep the ground darker than the actors. But too much
  contrast everywhere is equally confusing: "if everything is drawing attention, nothing will"
  [excerpt]. One studio checks every background texture's grey value against fixed limits, so the
  background never takes attention from enemies [excerpt, Half Past Yellow / Unity blog].
- **Rim light.** The same studio gives enemies rim light (via MatCaps) so they "stand out regardless of
  the main light source" [excerpt]. A cheap Fresnel rim can be added to a built-in material with
  `onBeforeCompile` chunk replacement. A missing chunk anchor fails *silently*, because it is a
  plain string replace [excerpt, Three.js forum]. Rim light is especially useful "in darker setups
  where the form can easily get lost" [excerpt, 80.lv]. Lifted black floors cause many "mystery
  readability bugs" [excerpt].
- **Silhouette first.** Distinct silhouettes give instant readability [excerpt, TF2/Overwatch analysis].
- **Palette rules.** Hue-shifted ramps (cooler shadows, warmer highlights) of about 4-5 colours per
  ramp. Keep the overall palette muted and save saturation for focal things [excerpt,
  gamedev.net, pixelpaletteswap guide].
- **Why the giant reads dark head-on (CF-32).** (my inference from `sky.js`) The key light is one
  directional sun. A face turned away from it gets only the hemisphere light. A large flat-shaded
  form seen against a bright day horizon (`0xbdd8ea`) is then a dark shape on a light ground. That is
  good for silhouette but loses inner detail. A view-dependent rim term lifts the edges in every
  lighting state without brightening the whole body.
- **Small pickups.** (my arithmetic, table above) A 0.3 m pickup is about 4 px at 10 m and under 2 px
  at 25 m on a 2.56:1 phone. Below about 2-3 px, shape can't carry it; only value and saturation can.
- **Engine observation (CF-28).** `terrain.js` colours faces rock when normal-y < 0.72 (steeper than
  43.9°) and dirt/rock between 0.72 and 0.84 (32.9°-43.9°). The walkable limit is 40°
  (cos 40° = 0.766). Today some unwalkable 40-43.9° faces can be drawn dirt, and some walkable
  33-40° faces are drawn rock [read: `game/src/terrain.js`, my arithmetic].

**Sources.**
- Icewyrm Games, Reducing visual confusion: https://icewyrmgames.github.io/research/reducing-visual-confusion-in-your-game
- Unity blog, Half Past Yellow enemy visuals: https://unity.com/blog/half-past-yellow-creating-enemy-visuals-tempest-tower
- 80.lv, lighting in 3D art: https://80.lv/articles/lighting-in-3d-art-why-it-matters-how-to-improve-it/
- Gamineai, 2D action silhouettes / rim / ambient: https://gamineai.com/blog/lighting-2d-action-game-silhouettes-rim-ambient-shader-basics-2026
- TF2 / Overwatch readability: https://medium.com/@xavierck/character-readability-in-team-fortress-2-and-overwatch-68c41d454465
- Three.js forum, Fresnel shader via onBeforeCompile: https://discourse.threejs.org/t/fresnel-shader-or-similar-effect/9997
- GameDev.net shader lab, Fresnel and rim lighting: https://gamedev.net/shaderlab/61-fresnel-and-rim-lighting/
- GameDev.net, Color Palettes: https://gamedev.net/tutorials/visual-arts/color-palettes-r4964
- Pixel palette colour theory guide: https://pixelpaletteswap.pages.dev/guides/color-theory-for-pixel-art.html

**What it means for us.** Write the palette as *value bands*: the world sits in a middle band; creatures
and giants are guaranteed a value step from it (plus rim). Test by desaturated screenshot at the lowest
quality, after fog. That is CF-2's measurement. **Pillar/OD9 check:** a rim or saturation rule must
apply to a whole *class* (all creatures, all pickups of a kind) wherever they are. It must never be
added because a spot holds a reward. Otherwise it becomes the "glow that marks one secret" OD9 forbids.

---

## Finding 4 — Phone performance: draw calls and extra render targets are the costs to watch. The 480 px post pass is cheap; the upscale blit is the biggest full-screen cost. GPU timers are not available on phones, so measure with frame-time deltas over remote debugging.

**Claim.**
- **Draw calls.** T1 and T7 gave 100-200 for low-end mobile (PlayCanvas) and < 100 from an Android SDK
  guide. New this round: Amazon's WebView guide says < 500 per frame. Unreal's mobile guidance
  says ≤ 700, which an Arm forum poster questioned for a Mali-T880 [excerpt]. Arm: per-draw overhead
  is the same for 1 or thousands of triangles, so **calls matter more than triangles** [excerpt]. I
  found **no authoritative 2022-2025 mid-range phone triangle budget** (**UNVERIFIED**). The often
  quoted "200-500 calls mid-range" figures are from unsourced blogs [excerpt].
- **Cost of a full-screen pass.** (my arithmetic) The low-res target is 129,600 px at 16:9 and 89,760
  at 2.56:1. A 1688×780 canvas backing store (a hypothetical phone at DPR 2) is 1.32 M px, about 10×
  the low-res target. A palette/dither pass at 480 px therefore costs about a tenth of the existing
  upscale blit. On tile-based phone GPUs the bigger cost is **memory traffic**. Every pass that
  reads a render target forces it out of tile memory, and each intermediate texture "results in an
  additional final blit pass" [excerpt, Arm SIGGRAPH 2015; Unity XR docs; Vulkan TBR guide]. I found
  no measured millisecond figure for a 480 px pass on a phone (**UNVERIFIED**).
- **Auto-quality.** The documented Three.js-ecosystem pattern (drei `PerformanceMonitor`) averages FPS
  over windows, steps quality down or up, and calls a fallback after N "flip-flops" so it stops
  oscillating. The reported defaults are 10 iterations of 250 ms, threshold 0.75, and a step of 0.1
  [excerpt, drei docs and source]. The Three.js forum thread on FPS-driven pixel ratio is in T7.
  (my inference) For us the knob is *not* render width (the art style), but the upscale backing store
  (`MAX_UPSCALE`), far-ring distance, scenery density and post effects. Under N-1, none of these may
  touch enemy count.
- **Measuring on real devices for free.** Android: USB debugging + `chrome://inspect#devices` on a
  desktop Chrome. Turn screencast **off** while measuring, because it lowers frame rate [excerpt,
  Chrome docs]. iPhone: enable Web Inspector in Safari settings, connect by USB, use the Timelines tab
  and its Rendering Frames view [excerpt]. Both tools are built into the browsers, and no
  account is needed beyond what the devices already have (my inference; the docs do not state it).
- **GPU timer queries do not help on phones.** `EXT_disjoint_timer_query(_webgl2)` is listed as **not
  supported on Chrome for Android or iOS Safari**. It was removed from Chrome Android after the
  GLitch exploit [excerpt, caniuse/MDN BCD]. r187's WebGPURenderer WebGL backend looks for it and warns
  "timestamps will be disabled" when it is absent [read r187:
  `src/renderers/webgl-fallback/utils/WebGLTimestampQueryPool.js`]. Desktop Chrome has it [excerpt].
- **iOS frame-rate traps.** Low Power Mode throttles `requestAnimationFrame` to 30 fps by design
  [excerpt, WebKit bug 215745]. Safari reportedly caps rAF near 60 fps on 120 Hz screens [excerpt,
  DZone; WebKit bug 281429]. A "55 FPS gate" must be read with Low Power Mode **off**, and logged both ways.

**Sources.**
- Amazon WebView WebGL best practices: https://developer.amazon.com/docs/vega/0.23/webview-webgl-best-practices.html
- Arm forum, Mali-T880 draw calls: https://community.arm.com/support-forums/f/graphics-gaming-and-vr-forum/9238/draw-call-performance-on-the-mali-t880-mp12
- MDN, WebGL best practices: https://developer.mozilla.org/en-US/docs/WebGL/WebGL_best_practices
- Three.js forum, InstancedMesh draw-call cuts: https://discourse.threejs.org/t/cutting-webgl-draw-calls-with-instancedmesh-and-explicit-geometry-disposal/97954
- Arm, SIGGRAPH 2015 Moving Mobile Graphics: https://community.arm.com/cfs-file/__key/communityserver-blogs-components-weblogfiles/00-00-00-20-66/siggraph2015_2D00_MovingMobileGraphics.pdf
- Vulkan guide, tile-based rendering best practices: https://docs.vulkan.org/guide/latest/tile_based_rendering_best_practices.html
- Unity, tile-based rendering in XR: https://docs.unity.com/en-us/engine/current/manual/xr/graphics/on-tile-rendering
- drei PerformanceMonitor: https://drei.docs.pmnd.rs/performances/performance-monitor
- drei AdaptiveDpr: https://drei.docs.pmnd.rs/performances/adaptive-dpr
- PerformanceMonitor source mirror: https://cdn.jsdelivr.net/npm/glodrei@0.0.2/src/core/PerformanceMonitor.tsx
- Chrome DevTools, remote debug Android: https://developer.chrome.com/docs/devtools/remote-debugging
- caniuse, EXT_disjoint_timer_query_webgl2: https://caniuse.com/mdn-api_ext_disjoint_timer_query_webgl2
- MDN BCD, WebGLTimerQueryEXT: https://chromium.googlesource.com/external/github.com/mdn/browser-compat-data/+/73d346309ee9d8be7e32fda8ff574d4c79dd4c51/api/WebGLTimerQueryEXT.json
- WebKit bug 215745 (Low Power Mode 30 fps): https://bugs.webkit.org/show_bug.cgi?id=215745
- WebKit bug 281429 (60 fps cap on 120 Hz): https://www2.webkit.org/show_bug.cgi?id=281429
- DZone, iOS PWA performance: https://dzone.com/articles/ios-pwa-performance-optimization
- Three.js r187 source: `src/renderers/webgl-fallback/utils/WebGLTimestampQueryPool.js`

**What it means for us.** Fold any palette/dither/fog-tint step **into the existing blit shader**
instead of adding a render target (my inference from the tile-memory sources). Pass the low-res pixel
coordinate so effects stay per low-res pixel. CF-31's measurement plan can be free: an in-game
frame-time logger (rAF deltas, p50/p95, `renderer.info.render.calls/triangles`) read over
`chrome://inspect` / Safari Web Inspector, after a 10-minute warm-up (T7 heat finding), Low Power Mode
off. Desktop can add GPU timer queries; phones cannot.

---

## Finding 5 — r187: stay on WebGLRenderer for v1. WebGPURenderer cannot draw our GLSL `ShaderMaterial`, is reported slower on CPU-bound scenes, and the TSL pixel/retro nodes are not needed for our pipeline.

**Claim.**
- **What WebGPURenderer is.** It tries WebGPU and "falls back to a WebGL 2 backend" otherwise.
  `forceWebGL: true` forces that backend [read r187: `src/renderers/webgpu/WebGPURenderer.js`].
- **Classic material conversion.** The node renderer converts classic materials by a fixed list:
  Phong, Standard, Physical, Toon, Basic, **Lambert**, Normal, Matcap, Line, Points, Sprite, Shadow.
  **`ShaderMaterial` is not in the list** [read r187: `src/renderers/common/nodes/NodeLibrary.js`
  `fromMaterial`, `src/renderers/webgpu/nodes/StandardNodeLibrary.js`]. Our sky dome is a GLSL
  `ShaderMaterial` (`sky.js`), so it would need a TSL rewrite. So would any `onBeforeCompile` rim or
  height-fog edits (my inference: those hooks edit GLSL chunks that the node renderer does not use).
  Blogs say custom GLSL is the main migration cost [excerpt].
- **Performance reports.** A Three.js forum report on r183 found WebGPURenderer about 2× slower on CPU
  and 5-10× slower on the first frame than WebGLRenderer in many-mesh scenes, *on both backends*
  [excerpt]. Another source says WebGLRenderer can still be faster as of r176 [excerpt]. Blog
  advice to start all new projects on WebGPU conflicts with forum advice to use WebGL "if you need
  reliability and broad compatibility today" [excerpt].
- **Platform reach.** WebGPU: Chrome/Edge (Android 12+ with Qualcomm/ARM GPUs since Chrome 121),
  Safari on iOS/iPadOS/macOS 26. Firefox only on Windows and Apple-silicon macOS, not Android yet
  [excerpt, web.dev]. Older iPhones that cannot run iOS 26 are WebGL-only (T7).
- **What r187 adds that is relevant.** TSL nodes `PixelationPassNode` (default pixelSize 6,
  normal/depth edge 0.3/0.4), `RetroPassNode` (vertex snap + affine), `bayerDither`/`bayer16`, plus
  `SobelOperatorNode`, `FSR1Node` and others [read r187: `examples/jsm/tsl/display/`]. All of these are
  WebGPURenderer-only. On WebGLRenderer the matching tools are `RenderPixelatedPass` and plain
  `ShaderMaterial` passes [read r187: `examples/jsm/postprocessing/`]. Our current hand-written
  render-target + blit already does what `PixelationPassNode` does, minus edges.

**Sources.**
- Three.js r187 source (npm `three@0.187.0`): `src/renderers/webgpu/WebGPURenderer.js`, `src/renderers/common/nodes/NodeLibrary.js`, `src/renderers/webgpu/nodes/StandardNodeLibrary.js`, `examples/jsm/tsl/display/*`, `examples/jsm/postprocessing/*`
- Three.js forum, WebGPURenderer 2× slower CPU on r183: https://discourse.threejs.org/t/webgpurenderer-2x-slower-cpu-and-5-10x-slower-first-frame-than-webglrenderer-on-many-mesh-scenes-r183-same-on-both-backends/91904
- Three.js forum, forceWebGL vs WebGLRenderer: https://discourse.threejs.org/t/webgpurenderer-forcewebgl-true-vs-webglrenderer/87805/2
- Three.js forum, WebGPURenderer slower than WebGLRenderer: https://discourse.threejs.org/t/why-webgpurenderer-performance-significantly-lower-than-webglrenderer/77629
- Utsubo, WebGPU migration guide 2026: https://www.utsubo.com/blog/webgpu-threejs-migration-guide
- ICS Media, Three.js on WebGPU (r176 note): https://ics.media/en/entry/250501/
- web.dev, WebGPU in major browsers: https://web.dev/blog/webgpu-supported-major-browsers

**What it means for us.** Keep WebGLRenderer + `ShaderMaterial`/`onBeforeCompile` for v1. Keep custom
shader code small and in one place (sky, fog/rim chunk, blit) so a later TSL port stays a bounded
task. Re-evaluate WebGPU only if a measured phone bottleneck needs it.

---

## Risks
1. **Source depth.** Every web fetch was blocked. Web claims rest on search excerpts. Three.js claims
   were checked against the r187 package source, but forum and blog numbers were not read in full.
2. **No phone numbers.** There is no measured cost for a 480 px post pass, a far-terrain ring, height
   fog or impostors on a real mid-range phone, and no authoritative triangle budget (UNVERIFIED). The
   first Stage 5 spike must produce them (CF-31).
3. **Shimmer is permanent.** No cheap fix exists for a perspective camera. Texel Splatting is a
   research method with no phone data. If playtesters find the shimmer tiring over long sessions, the
   options are limited (render width, palette, texture detail).
4. **OD9 drift.** Readability tools (rim, saturation, sparkle) are exactly the tools that turn into
   reward markers. Each needs a class-wide rule.
5. **iOS measurement traps.** Low Power Mode (30 fps) and a 60 fps rAF cap on 120 Hz screens can
   make a gate pass or fail for the wrong reason.
6. **Far-ring seams and memory.** Seams between rings are the known bug. Holding 3 km of extra
   geometry adds memory on iOS, where tabs are killed with no warning (T7 F5).

## Implications for the Designer
- **Palette first, dither last.** Author one fixed palette in value bands. Screen-space Bayer dither on
  world surfaces is out. Allow dither only on sky and fog gradients, and only view-direction (sphere)
  dither if used.
- **Outlines optional and depth-only.** Avoid normal-edge outlines (foliage noise, and a second scene
  render per frame in `RenderPixelatedPass`). If outlines are wanted, use depth edges on silhouettes only.
- **No vertex snapping or affine warp** for the world. Both add motion on top of unavoidable shimmer,
  and in r187 both live in WebGPU-only nodes.
- **Texel density from the screen:** about 1 texel per low-res pixel at the closest normal view
  (about 1-2 cm at 2 m on the widest phone). Coarser detail for far, big surfaces. Foliage as instanced
  alpha-test cards with a dense-overdraw cap.
- **CF-20/CF-6:** spec a coarse far-terrain ring to about 3 km that writes depth, plus sky-coloured
  height fog. Landmarks and giant impostors sit inside it and can be hidden by it. Skybox
  silhouettes only for the Rim backdrop.
- **CF-32/CF-2/CF-7:** spec readability as value steps plus a class-wide rim light on creatures and
  giants. Test by desaturated screenshots at 2.56:1, lowest quality, after fog, against both sky and
  terrain. Set a minimum on-screen pixel size per class (the table above gives the scale).
- **CF-28:** the face-colour rule must switch at exactly 40° (normal-y 0.766). The current thresholds
  (0.72 / 0.84) do not.
- **CF-31/N-1:** the auto-quality knob steps the upscale size, far-ring reach, scenery density and post
  effects, never render width (style) or enemy count. Measure with rAF frame-time p95 after a 10-minute
  warm-up, Low Power Mode off, over free remote debugging.

## So what (for the Designer)
The pixel look is cheap and already built. Stage 5's real work is **stability** (palette-first, no
swimming dither), **reach** (a depth-writing far ring plus height fog) and **class-wide readability
rules** that never turn into reward hints, all measured on a real phone.

```
HANDOFF
task:     #27 Evidence Pack: Stage 5 art direction and rendering (first-person 3D pixel art, Three.js, desktop + phone)
from:     scout  ->  to: director
status:   ready-for-review
files:    research/T27-art.md
summary:  5 findings: stable pixel look (palette-first, no screen-space dither, depth-only outlines);
          far-terrain ring + height fog for CF-20/CF-6; value + class-wide rim for CF-32; phone perf and
          free measurement (no GPU timers on phones); stay on WebGLRenderer for v1 (r187 source checked).
evidence: r187 source read from npm three@0.187.0 (RenderPixelatedPass, Bayer, RetroPassNode, NodeLibrary,
          WebGPURenderer, WebGLTimestampQueryPool). Web: search excerpts only; all web fetches blocked
          (threejs.org, arxiv.org, propixelizer.github.io, blog.maximeheckel.com). Pixel-size table and
          fragment counts are my arithmetic.
open:     none for the owner. For the Director: (1) phone costs (post pass, far ring, impostors) are
          UNVERIFIED until a real-device spike; (2) allow the blocked hosts if word-for-word checks are
          wanted; (3) CF-28 threshold mismatch in terrain.js goes to the Builder.
```
