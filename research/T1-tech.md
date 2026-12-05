# Evidence Pack — T1 · Tech approach for a huge pixel-art first-person world in Three.js

Author: Scout · Date: 2026-12-05 · Status: ready-for-review

> **How this was researched.** Web search only. Direct page fetches of `threejs.org` and
> `discourse.threejs.org` were **blocked by this session's network settings**, so claims from those
> sites come from search-engine excerpts of the pages, not from reading them in full. Each is still
> linked so the Critic or owner can check it. Anything I could not source is marked **UNVERIFIED**.
> No numbers below are my own unless marked "my arithmetic" or UNVERIFIED.

## Question
What is a realistic technical approach for a HUGE first-person open world (hours of walking, plus
deep interiors/caves) with a pixel-art look, running in the browser with Three.js, built by a solo
developer with AI agents — and what are the hard limits?

---

## Finding 1 — A huge world is a streamed grid of chunks generated from a seed, never one big scene

**Claim.**
- The standard pattern is a quadtree or grid of terrain chunks around the player, with lower detail
  (LOD) further away. Mesh generation is moved into Web Workers because building chunks on the main
  thread causes frame stalls. A Babylon.js real-scale-planet project (same WebGL limits as Three.js)
  reports a floating-origin camera plus async CDLOD/quadtree in Web Workers, with no cracks between
  LOD levels. A Three.js educational project by SimonDev builds procedural terrain with LOD step by step.
- Seeded procedural terrain is layered noise ("octaves"). Red Blob Games: use a separate seed (or a
  fixed offset) per octave. The same seed always gives the same world, so the world does not have to
  be stored. It can be rebuilt from the seed, chunk by chunk.
- Seams appear where two chunks of different detail meet. This is a known problem that the terrain
  code has to handle.

**Sources.**
- Babylon.js forum, "WIP: Real Scale Planet": https://forum.babylonjs.com/t/wip-real-scale-planet/56910
- SimonDev procedural terrain (mirror repo): https://github.com/3kynox/proceduralterrain_part1
- Three.js forum, "Eternal Ride: Infinite Terrain… No LOD, No Seams" (on seams, and an alternative
  with no chunks): https://discourse.threejs.org/t/eternal-ride-infinite-terrain-in-three-js-with-no-lod-no-seams/91868
- Red Blob Games, "Making maps with noise functions": https://www.redblobgames.com/maps/terrain-from-noise/
- Three.js forum, "Terrain generation LOD": https://discourse.threejs.org/t/terrain-generation-lod/46411

**What it means for us.** "Huge" is achievable only as *generated + streamed*: a seeded landscape
built in chunks in a worker, with hand-made landmarks placed on top at fixed coordinates. That fits
the approved hybrid world-scale decision (owner decision 5). Three.js gives us no ready-made terrain
streamer, so we write and own it. That is the largest piece of engine work.

---

## Finding 2 — Distance limits: float precision, depth precision and draw distance are the hard ceilings

**Claim.**
- **Position precision.** GPUs use 32-bit floats. A Unity forum analysis gives about 1 mm of position
  step at about 8,000–9,000 units from the origin. Developers report visible jitter *much earlier*
  (about 2 km in an Unreal thread, and "5,000–10,000" units in a Meta forum thread), mostly from
  vertex-transform math. The standard fix is a **floating origin**: when the player gets too far from
  (0,0,0), shift the whole world back toward it. A Three.js forum thread describes doing this per chunk.
- **Depth precision (z-fighting).** Three.js offers `logarithmicDepthBuffer`, which removes z-fighting
  at large distances. Forum users report that it disables early-Z and costs performance (one reports
  "about 10–12 fps" lost, which is anecdotal). Reversed-Z is cited as the better option, but I could
  not confirm it is fully available in Three.js today (UNVERIFIED).
- **Draw distance.** No source gives a safe view distance for the browser (UNVERIFIED). In practice
  the far plane, fog and LOD set it.

**Sources.**
- Wikipedia, "Floating origin": https://en.wikipedia.org/wiki/Floating_origin
- Three.js forum, "Camera and floating point origin": https://discourse.threejs.org/t/camera-and-floating-point-origin/51486
- Unity discussions, "(Big worlds) … Float Precision Loss": https://discussions.unity.com/t/big-worlds-will-ever-a-built-in-solution-for-float-precision-loss-be/1697586
- Meta forum, "floating point precision issues": https://communityforums.atmeta.com/unity-development-123/floating-point-precision-issues-2182
- Unreal forum, "Animation jitter when far away from world origin": https://forums.unrealengine.com/t/animation-jitter-when-far-away-from-world-origin/332645
- Godot, "Emulating double precision on the GPU": https://godotengine.org/article/emulating-double-precision-gpu-render-large-worlds
- Three.js forum, "Beware of logarithmic depth buffer…": https://discourse.threejs.org/t/beware-of-logarithmic-depth-buffer-it-can-degrade-scene-performance/88495

**What it means for us.** Build the floating origin in from day one. Adding it later means rewriting
every system that stores positions (enemies, items, bosses, saves). Store world positions as
chunk coordinates plus a local offset. A pixel-art look with fog and a short "real" draw distance plus
low-detail far terrain hides these limits better than a photoreal style would.

---

## Finding 3 — Pixel-art look: render small, upscale with nearest filtering. Cheap to run, but first-person causes "pixel swimming"

**Claim.**
- **Technique.** Render the 3D scene to a low-resolution target, then upscale it without smoothing.
  Three.js ships `RenderPixelatedPass(pixelSize, scene, camera)` with optional depth/normal edge
  outlines (`depthEdgeStrength` default 0.4, `normalEdgeStrength` default 0.3), and a WebGPU version
  `PixelationPassNode`. The same result can come from a small renderer size, with the canvas
  scaled up in CSS using `image-rendering: pixelated` (MDN). Textures need `NearestFilter` for both
  min and mag filter, or they blur.
- **Palette and dither.** These are a post-process shader: colour quantisation plus ordered (Bayer)
  dithering. Maxime Heckel's article builds this in Three.js. A ready-made pass (RetroPass) does
  pixelation, colour quantisation (16 colours by default) and dithering. I have not checked its code.
- **Performance cost.** Rendering fewer pixels is a *saving*, not a cost. The Hobbit WebGL case study
  says canvas size is "probably the single most effective parameter you can tweak", and it rendered at
  half size and scaled up with CSS. The extra post-process passes are full-screen but run at the small
  resolution. No measured numbers were found for Three.js (UNVERIFIED).
- **Hard limit: "pixel creep" or swimming.** When the camera moves, the low-res pixels shimmer and
  crawl. The known fixes (snapping the camera to the pixel grid) **work only for orthographic cameras**.
  ProPixelizer and UPixelator docs say so directly. A 2026 research paper (Texel Splatting) states that
  no single grid snap can fix every depth in a *perspective* view, and proposes a complex alternative.
  A first-person game uses a perspective camera, so we will have some shimmer.

**Sources.**
- Three.js docs, RenderPixelatedPass: https://threejs.org/docs/pages/RenderPixelatedPass.html
- Three.js docs, PixelationPassNode: https://threejs.org/docs/pages/PixelationPassNode.html
- MDN, "Crisp pixel art look with image-rendering": https://developer.mozilla.org/en-US/docs/Games/Techniques/Crisp_pixel_art_look
- Maxime Heckel, "The Art of Dithering and Retro Shading for the Web": https://blog.maximeheckel.com/posts/the-art-of-dithering-and-retro-shading-web
- RetroPass for Three.js: https://npmjs.com/package/@mesmotronic/three-retropass
- web.dev, "Bringing Middle-Earth to Life with Mobile WebGL" (Hobbit case study): https://web.dev/case-studies/hobbit
- ProPixelizer, "Eliminate pixel creep": https://propixelizer.github.io/docs/usage/eliminate-pixel-creep
- Texel Splatting (arXiv 2603.14587): https://arxiv.org/html/2603.14587v1

**What it means for us.** The pixel look is the *cheap* part and makes a big world cheaper to render.
The risk is visual: shimmer while walking and turning in first person. That needs an early art/tech
spike (Stage 5) to choose the pixel size, palette, dither and an acceptable amount of shimmer. Low-res
textures (pixel art) also keep GPU memory small (see Finding 5).

---

## Finding 4 — Interiors and caves: the proven options are separate spaces behind a "load door", or streamed in-world spaces with portal culling. Heightmap terrain cannot hold caves.

**Claim.**
- **Separate spaces.** Bethesda's Creation Kit treats each interior as its own "cell", entered through
  a *load door*. The exterior is a worldspace grid of cells. The engine only needs the space the player
  is in. In Three.js terms this means a separate `Scene` (or group) swapped in at a doorway.
- **Streamed in-world spaces.** Unreal's World Partition streams cells of one big world by distance,
  and *Level Instances* and *Data Layers* let a hand-built area (such as an interior) be placed into
  that world and switched on and off. This is the seamless option, but it is a large engine feature
  that Three.js does not have.
- **Seeing only what's visible indoors.** *Portal culling* splits interiors into rooms (cells) joined
  by openings (portals). Only rooms visible through the openings are drawn. It suits indoor mazes and
  works poorly outdoors (Panda3D docs, Wikipedia). Three.js has no built-in portal system, and I found
  no source saying it does (UNVERIFIED).
- **Caves vs terrain.** A heightmap stores one height per point, so it **cannot represent caves or
  overhangs**. Caves need separate meshes or volumetric terrain (voxels + marching cubes). The usual
  middle ground is heightmap terrain everywhere, with volumetric or hand-modelled pieces only where needed.

**Sources.**
- UESP Creation Kit wiki, "Interior Cells": https://ck.uesp.net/wiki/Interior_Cells
- UESP Fallout 4 CK wiki, "Cell": https://falloutck.uesp.net/wiki/Cell
- Epic docs, World Partition: https://dev.epicgames.com/documentation/en-us/unreal-engine/world-partition-in-unreal-engine
- Epic docs, Level Instancing: https://dev.epicgames.com/documentation/en-us/unreal-engine/level-instancing-in-unreal-engine
- Panda3D docs, Portal Culling: https://docs.panda3d.org/1.9/cpp/programming/render-attributes/occlusion-culling/portal-culling
- Wikipedia, Portal rendering: https://en.wikipedia.org/wiki/Portal_rendering
- NVIDIA GPU Gems 3, ch. 1 (density-function terrain, marching cubes): https://developer.nvidia.com/gpugems/gpugems3/part-i-geometry/chapter-1-generating-complex-procedural-terrains-using-gpu
- RWTH Aachen VMV 2013 terrain paper (heightmaps lack caves/overhangs): https://animation.rwth-aachen.de/media/papers/2013-VMV-TerrainRendering.pdf

**What it means for us.** "Hours-long interiors" are cheapest and safest as **separate scenes behind
an entrance** (cave mouth, door, stairwell). Each one is then its own bounded level and gets its own
budget, its own floating origin and portal culling. It also keeps the outdoor streamer simple. A fully
seamless cave under the live terrain is possible but is a much bigger engine task. Whether the
entrance is a visible transition or a hidden one (for example, a dark tunnel) is a design and feel
choice for the Designer.

---

## Finding 5 — Performance budgets: draw calls are the main limit. Plan for about 100–200 on weak devices. Measure triangles and memory; don't guess them.

**Claim.**
- **Draw calls.** Each `Mesh` is one or more draw calls (Three.js manual). PlayCanvas's official
  guidelines give a rough target of **100–200 draw calls for low-end mobile**. An ARM/PlayCanvas WebGL
  case study kept draw calls **below 150**. Amazon's WebGL guidance says **under 500 per frame**.
  No official Three.js number exists, and no source gave a figure for *mid-range desktop* (UNVERIFIED).
- **Tools to cut draw calls.** `InstancedMesh` draws many copies of one geometry in one call (trees,
  rocks, grass). `BatchedMesh` draws many different geometries with one material, using the
  `WEBGL_multi_draw` extension, and is slower where that extension is missing. Merging geometry helps
  only when the parts share a material. Forum reports show BatchedMesh is not always faster, so profile it.
- **Triangles.** No official triangle budget for WebGL exists. One vendor blog says so itself and
  suggests "low thousands" of triangles for a hero character. That is a heuristic, not a benchmark.
- **Memory.** WebGL cannot query available video memory (MDN), so we must budget conservatively. A
  texture's GPU size is about width × height × 4 bytes × 1.33 with mipmaps (Don McCurdy). A 4096² texture
  uses about 90 MB however small the file is. KTX2/Basis compressed textures reduce that.
- **Frame time.** 60 fps is 16.7 ms per frame (my arithmetic, same method as Meta's "90 FPS = 11.1 ms").

**Sources.**
- Three.js manual, "Optimize Lots of Objects": https://threejs.org/manual/en/optimize-lots-of-objects
- Three.js docs, BatchedMesh: https://threejs.org/docs/pages/BatchedMesh.html
- Three.js forum, "How to choose between InstancedMesh and BatchedMesh?": https://discourse.threejs.org/t/how-to-choose-between-instancedmesh-and-batchedmesh/81221
- Three.js forum, "Significant performance drop… with BatchedMesh": https://discourse.threejs.org/t/significant-performance-drop-and-high-cpu-usage-with-batchedmesh/67324
- PlayCanvas manual, Optimization guidelines: https://developer.playcanvas.com/user-manual/optimization/guidelines/
- ARM/PlayCanvas mobile WebGL slides (PDF): https://community.arm.com/cfs-file/__key/telligent-evolution-components-attachments/01-2066-00-00-00-00-95-89/Performance-Optimiszation-and-Debug-Tools-for-mobile-games-with-Pl.pdf
- Amazon Vega, WebGL best practices: https://developer.amazon.com/docs/vega/0.23/webview-webgl-best-practices.html
- Playgama blog, polygon counts for browser games: https://playgama.com/blog/business-faqs/what-polygon-counts-are-recommended-for-3d-browser-games/
- MDN, WebGL best practices: https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices
- Don McCurdy, "Choosing texture formats for WebGL and WebGPU": https://www.donmccurdy.com/2024/02/11/web-texture-formats/
- Meta, WebXR performance workflow: https://developers.meta.com/vr/documentation/web/webxr-perf-workflow/

**What it means for us.** A living, overgrown world (owner decision 1) means *lots* of plants,
creatures and props, so the dense content must be instanced from day one. A pixel-art style with small
textures and simple shapes suits these budgets well. The real budgets must come from a measured tech
spike on the owner's own machine and one weaker device, not from this pack.

---

## Risks
1. **Source depth.** Fetching threejs.org and discourse.threejs.org was blocked in this session. Claims
   from those sites rest on search excerpts. If the owner wants them checked word for word, those hosts
   must be allowed in the session's network settings.
2. **First-person pixel shimmer** has no proven fix for perspective cameras (Finding 3). It could
   weaken the art style. Prototype it before committing.
3. **Engine scope for a solo developer.** Chunk streaming, workers, floating origin, LOD seams,
   instancing and interior loading are all custom code in Three.js, with no off-the-shelf
   "open world" system. This is the main schedule risk (UNVERIFIED as an estimate; no source sizes it).
4. **Budgets are anecdotal.** Draw-call figures come from PlayCanvas/ARM/Amazon (mobile-oriented).
   No reliable mid-range *desktop* or triangle budget was found. Treat all numbers as starting points.
5. **Seamless caves under live terrain** need volumetric terrain or hand-built meshes plus streaming,
   which is far more complex than separate interior scenes.
6. **Save data.** A seeded world only stays reproducible if the generator code never changes in a way
   that alters old seeds. Changing the noise function moves the whole world (my inference, UNVERIFIED).

## So what (for the Designer)
A huge world is realistic in Three.js only as a seeded, chunk-streamed landscape with a floating
origin, instanced scenery, fog-limited view distance, and deep interiors as separate bounded spaces
behind entrances. Pitch within that shape, and expect some first-person pixel shimmer.

---

```
HANDOFF
task:     #1 Evidence Pack — tech approach for huge pixel-art FP world in Three.js
from:     Scout  ->  to: Designer
status:   ready-for-review
files:    research/T1-tech.md
summary:  Huge world = seeded chunk streaming in workers + floating origin + instancing + fog/LOD;
          pixel look = low-res render + nearest upscale (cheap), but FP camera causes pixel shimmer;
          deep interiors safest as separate scenes behind entrances; budget ~100-200 draw calls low-end.
evidence: 30+ source links inline (three.js docs/manual, MDN, web.dev, Epic, UESP CK wiki, Red Blob,
          PlayCanvas, GPU Gems 3, arXiv). threejs.org/discourse fetches blocked: claims from search excerpts.
open:     (1) Target hardware: which devices must run it (owner's desktop only, laptops, phones)?
          (2) Allow threejs.org + discourse.threejs.org in network settings to verify sources fully?
```
