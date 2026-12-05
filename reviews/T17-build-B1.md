# Review — T17 · Build B1 (engine skeleton)

Critic · 2026-12-05 · Build under review: working branch at `b4846ea` (merge of build/16), `game/`, `tests/`
Checked against: the B1 brief (in the T17 task card), `bible/00-vision.md`, `bible/01-pillars.md`, `bible/02-core-loop.md` →
`pitches/T15-coreloop-v2.md` §F controls and rule 19, `research/T7-phones.md`, `research/T1-tech.md` F3.

## Verdict: **FIX**

The engine core is solid. Terrain is seeded and deterministic, floating origin survives 5 shifts out to 5,000 km,
chunk streaming caused no hitches, context loss recovers and there were 0 console errors. **Two input bugs break
the controls for real players**, on phones and on touchscreen laptops (owner decision 10). Both are small fixes, but
a skeleton whose job is "move and look on both front ends" cannot pass while either is broken.

## Scores (1–5)
| Criterion | Score | Why |
|---|---|---|
| Fun / clarity | 3 | Walking, looking, dodge and day/night all read clearly on desktop. On a phone, resting your thumb in the natural bottom-left spot walks you backwards (M-1). |
| Scope | 4 | Right-sized for a spike. About 1,000 lines with no dependencies except vendored three r187. No worker, no quality knob, both acknowledged. |
| Bible consistency | 3 | The touch map matches T15 §F (sizes, arc, Sip gaps ≥56, 8 controls, no swipes or chords). Day length and day/night split contradict T15 rule 19 (S-1). The debug overlay and teleport hook are open to every player (S-2). |
| Originality | 5 | A placeholder spire, generic seeded hills, a monospace HUD. Nothing resembles an existing game's assets or layout. |
| Technical health | 3 | Strong core (evidence below). Two must-fix input bugs, a stuck-guard path, false Dodge feedback, and the Builder's check count is wrong (S-4). |

## How I tested (my own runs, not the Builder's report)
Scripts in `/tmp/claude-0/s/785060226499/scratchpad/` (`critic-b1.js`, `edge.js`, `extra.js`, `ml.js`). Results are in
`critic-result-*.json`, and screenshots are in `shots/`. The tests ran against `node tests/serve.js 8080`, using
Playwright 1.63 headless Chromium with SwiftShader (software WebGL), which also covers the iPhone 13 and Pixel 7
landscape emulations and a 1366×768 touchscreen laptop. **All FPS figures are software-rendered and not
representative of real devices.**

What works (verified):
- **FPS (headless):** 1280×720 default: 39.6 fps over 32 s of walking, p99 33.4 ms, worst 50 ms, 0 frames >50 ms,
  6 chunk builds during the walk. `?upscale=1`: 59.7 fps. 1920×1080 default: 21.8 fps (the full-res blit dominates
  in SwiftShader, D-009 already notes this). iPhone 13 landscape: 34.8 fps. The Builder's 32–35 / 60 figures are
  consistent with these.
- **Floating origin:** teleports to (2300,40), (−4800,7300), (250 000,−310 000) and (5e6,5e6), then back to (0,0).
  That gave 5 shifts, each origin snapped to a multiple of 128, camera scene position stayed under 100 m, and
  feet − ground = 0.0000 every time. The chunk pool stayed at 0–5 meshes (no leak), queues drained, and there were no
  errors. Screenshot `shots/d-tp-4.png` at x = 5,000,003 is clean, with no jitter.
- **Determinism:** seed 42 run twice gives identical heights at 4 points, and seed 43 differs.
- **Night:** `shots/d-midnight.png` and `d-0100.png` show readable terrain silhouettes, pixel stars and the spire.
  Sunrise and sunset grade well.
- **Dodge:** holding Space with 20 key repeats gives 1 dash. Holding the touch Dodge button 2 s gives 1 dash.
  Dodging leaves you grounded.
- **Multi-touch:** stick forward + look drag + Guard held + Dodge tap, all at once: yaw −0.33, walked 9.6 m,
  1 dodge, guard-start/end 1/1, and the stick cleared on release. A touch that starts on a button never looks.
- **Orientation:** holding Guard + stick, flipping to portrait and back, then releasing: guard-end fired, the
  button was not stuck, and walking works after the flip. 20 rapid orientation flips plus 20 rapid resizes gave
  0 errors, the correct final size (480×218 → 1500×684 @2) and input enabled.
- **WebGL context loss** (`WEBGL_lose_context`): three.js logs Lost and then Restored, and rendering resumes
  (`shots/d-after-ctxloss.png`).
- **Pointer lock:** acquired on click (`pointerLockElement = view`). A synthetic `movementX: 100` gives yaw −0.22,
  as expected (100 × 0.0022).
- **Fog vs stream edge:** I rendered the same view at radius 3 and radius 7 and diffed them. Only 1.2% of pixels
  differ, by at most 54/765. Fog hides the edge almost everywhere (see S-3 for the remainder).

## Issues

### MUST-FIX

**M-1 · Floating stick deflects on touch-down: a resting thumb walks the player.**
`game/src/touch.js` (`pointerdown` handler) clamps the stick **centre** inside the safe zone, then calls
`moveStick(e.clientX, e.clientY)` with the **raw** touch point. Any touch outside the clamp zone gives instant
deflection, up to full speed. The zone is: below `H − safe.b − 24 − 56`, left of `safe.l + 24 + 56`, or within 56 px of the centre line.
Evidence (iPhone 13 landscape 750×342 with insets L/R 47 and B 21, finger put down and held still for 1 s):

| Thumb lands at | Stick centre | Knob | Moved in 1 s without dragging |
|---|---|---|---|
| (75, 291) bottom-left corner | (127, 241) | translate(−40, 39) | **4.57 m** (full walk speed) |
| (150, 274) low-left | (150, 241) | translate(0, 33) | **2.70 m** backwards |
| (360, 205) near the centre line | (319, 205) | translate(41, 0) | **3.40 m** strafe |
| (188, 171) mid-left | (188, 171) | 0 | 0 m |

The bottom-left corner is exactly where a left thumb rests on a phone in landscape. This defeats T15 §F, where the
stick spawns where the thumb lands, and works against T15 Duel Box test 2 (fewer than 1 unwanted action per fight).
The Builder's phone test only ever touched down at (0.22 W, 0.6 H), which is inside the clamp zone, so it missed this.

**M-2 · Touchscreen laptops and desktops lose mouse-look entirely.**
`isTouchDevice()` returns true when `navigator.maxTouchPoints > 0`. `attachTouch` then adds `#touch-layer`
(`position:absolute; inset:0; z-index:5`) over the canvas. Mouse clicks land on the layer, so the canvas `click`
listener never fires and pointer lock is never requested. The layer also ignores mouse pointers
(`okPointer` is false unless `?touch=1`), so mouse-drag look does nothing as well. The "Click to look around" hint is hidden.
Evidence (1366×768, `hasTouch: true`, not mobile): `maxTouchPoints 1`, `touchUi true`,
`elementFromPoint(centre) = touch-layer`, canvas click events after a mouse click = **0**,
`pointerLockElement = null`, and yaw change from a 100 px mouse drag = **0** (`shots/touch-laptop.png`).
Owner decision 10 covers "desktop and laptop browsers with keyboard and mouse". Many Windows laptops and Chromebooks
have touchscreens, so on those machines the game cannot be steered with the mouse.

### SHOULD-FIX

**S-1 · Day/night length and split contradict the Bible.** `config.js` `DAY_LENGTH_S: 480` gives an 8-minute day,
and `sky.js` uses a symmetric sun arc, so day and night are 50/50. T15 rule 19, which is canon via
`bible/02-core-loop.md`, says "A day is 36 min (24 day, 12 night) [P]". [P] means the number is open to tuning in
playtests, not that a build may ignore it. A short demo clock should be a URL override, and the default should match the Bible.

**S-2 · Debug tools are ungated and open to every player.** The backquote key toggles the overlay (world
coordinates, origin, clock) with no `?debug=1` requirement. `window.__wishwood` (teleport, setTimeOfDay, live
`CONFIG` mutation) is always exposed, and the code comment says "remove or gate before release". Under OD9/OD19 and
P1, a coordinate readout plus a teleport hook is exactly the kind of channel that will reveal entrances once
interiors exist. Gate both behind a dev flag now, before any build goes to the owner's private artifact. On phones the
overlay also hides the spire (`shots/iphone-final.png`). That is debug only, so it is a nit.

**S-3 · The stream edge shows as pale "ghost ridges" on the skyline.** The fog colour equals the sky's *horizon*
colour, but the sky above the horizon is a darker gradient. Fully fogged terrain that rises above eye level
therefore shows as a pale, flat silhouette cut off at the load radius. It changes when the radius changes
(`shots/d-edge-300_200-r3.png` vs `-r7.png`, and the diff image `-diff.png`: the bright blobs on the horizon).
`shots/d-tp-4.png` and `d-sunrise.png` show it too. When walking, these shapes appear and vanish as chunks
stream. Severity is low today (at most 7% channel difference), but distant views are the game's main lure (owner decision 1, OD9).

**S-4 · The Builder's report numbers do not match its own artefact.** The handoff claims **57/57 checks**.
`tests/out/report.json` contains **50 checks** (desktop 11, iPhone 14, Pixel 14, portrait 5, upscale 3 + 3), all
true, `pass: true`. CLAUDE.md: "Never invent facts, numbers, test results". It is probably a miscount, but the
evidence and the claim must match. The same report records `worstFrameMs: 599.9` on desktop with no comment. I
could not reproduce it (my worst was 50 ms over 32 s), but it should have been explained, not left out of the summary.

**S-5 · Guard can stick on desktop.** `input.js` emits `guard-end` on mouseup only `if (locked())`. If you hold
RMB, press Esc or alt-tab to exit pointer lock, then release, you get guard-start 1 and guard-end **0** (verified).
Window `blur` clears keys but not Strike or Guard. Harmless in B1, but B2 (#18) puts a real guard on this path.

### NITS

- **N-1 · Dodge feedback lies during cooldown.** 10 Space taps in about 1 s gave **10** `dodge` actions (toast,
  flash, log) but only **3** dashes. `requestDodge` emits before `Player` applies the cooldown. Playtest metrics
  (T15 test 2) will count actions, so the log must record dashes that actually happened.
- **N-2 · Uneven pixel widths.** Non-integer upscale gives 2.667× on desktop, 3.125× on iPhone 13 and about 3.6× on
  Pixel 7. Row runs on a desktop screenshot are a mix of 2-px (19) and 3-px (29) pixels. T7 F4 flagged this
  pitfall. Pick the render size per screen for an integer factor, or log it as an accepted art-direction trade-off at Stage 5.
- **N-3 · `?seed=0` silently gives the default seed** (`parseInt(...) || CONFIG.SEED`). Verified: seed 0 heights =
  default-seed heights.
- **N-4 · No slope limit.** The ground snap lets the player walk straight up 38 m ridge faces. This is out of B1
  scope, but carry-forward N-5 ("looks walkable") will need it.
- **N-5 · No frame-time quality knob yet** (T7 F3 says "from the first prototype"). D-009 defers it, which is fine,
  but it should get a task card before Stage 6.

## Not verified (UNVERIFIED)
- Real-device FPS, heat and memory. Everything here is SwiftShader. A Pixel 7 emulation with 4× CPU throttle while
  streaming fast ran at p50 50 ms with max chunk build 6.7 ms, but GPU cost here is software, so this says nothing reliable about phones.
- iOS Safari specifics (address-bar resize churn, edge-swipe back vs the left stick, real safe-area insets). These cannot be emulated in Chromium.
- Real mouse `movementX` under pointer lock in headless. I verified the code path with a synthetic event only.

## Forward note for the Director (not a B1 defect)
T15 §F says Use is shown when something is "≤2 m, on screen, lit; nearest to centre". If the **Use button appears
only when something usable is in range**, it would flag hidden shortcut ends that "look like plain walls" (T15
rule 18, P1, OD19). B1 shows Use all the time, which is safe. Please get the owner's ruling on Use visibility before B2/Stage 4 builds it.

```
HANDOFF
task:     #17 Critic: playtest + review build B1 engine skeleton
from:     Critic  ->  to: Director (then Builder)
status:   needs-fix
files:    reviews/T17-build-B1.md
summary:  FIX. Core engine is healthy (origin to 5,000 km, deterministic seed, no hitches, context loss OK, 0 errors).
          Must-fix: floating stick deflects on touch-down (resting thumb walks 4.57 m/s); touchscreen laptops get no
          mouse-look (touch layer swallows clicks). Should-fix: 8-min 50/50 day vs Bible 36-min 24/12; ungated debug/teleport; 57 vs 50 checks.
evidence: /tmp/claude-0/s/785060226499/scratchpad/critic-result-*.json, shots/*.png (d-walk, d-midnight, d-tp-4,
          d-after-ctxloss, d-edge-300_200-{r3,r7,diff}, iphone-final, touch-laptop); tests/out/report.json (50 checks)
open:     Owner/Director: should Use stay always visible, so it can never mark a hidden shortcut (T15 §F vs P1/OD19)?
```
