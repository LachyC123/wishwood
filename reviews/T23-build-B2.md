# Review — T23 · Build B2 (combat prototype: graybox Saltback duel)

Critic · 2026-12-05 · Build under review: working branch at `7bc482c` (merge of build/18), `game/`, `tests/`.
Checked against: `reviews/T17-build-B1.md`, `tracker/decisions.csv` D-009..D-013, `pitches/T15-coreloop-v2.md`
(canon via `bible/02-core-loop.md`), `pitches/T16-world.md` (Saltback row, §4 r17/r19), and `pitches/T20-player.md` +
`reviews/T21-player.md` (Stage 4 numbers are not canon, so differences from them are listed as information only).
I could not read the B2 task card (#18), so any scope question about it is UNVERIFIED.

## Verdict: **FIX** (loop 1 of 2)

This is a well-built prototype. Every canon number I checked matches T15/T16. Saves hold up when reloaded at any
moment. All seven B1 fixes are real, there were 0 console errors across all of my runs, and `?debug` gating holds.
**One build defect breaks the canon rule the duel exists to test.** The rear-slam never re-aims during its 1.2 s
tell, so you can walk out of it sideways, and a side dodge works at any point in the last 1.0 s. That fails
T15 r23 ("its answer is the only verb that takes 0 health damage") and leaves Duel Box test 1 with nothing to
measure for that move. The fix is small. A second problem with the same symptom, the plate shed, comes from the
canon design and not from the build, so I am escalating it (M-2) rather than sending it to the Builder.

## Scores (1–5)
| Criterion | Score | Why |
|---|---|---|
| Fun / clarity | 3 | The ring-roll is a good move: you read the pale seam ring, and a side dodge 0.25–0.75 s before contact clears it. The slam is trivial (M-1). A player standing within 6 m of her face sees nothing but slams (17 of 17 moves in 60 s). Flake progress is hard to see in the eye band (S-2). |
| Scope | 4 | About 1,900 lines of graybox: one giant, one weapon, an arena, camp, HUD, synthesized sfx and saves. Right-sized for a spike. Against T15's Duel Box there is no G5/G10 switch, no Mauls and no way up. Whether the brief cut these is UNVERIFIED. |
| Bible consistency | 3 | All verified and matching canon: G1 400/40/1.2 s; dodge 2.5 m/0.4 s/0.3 s i-frames/20 stamina; stamina 100, +40/s after 0.6 s; sips 3 × 50 over 1.0 s, a hit spends the sip; flakes every 5% with sheds at 25/50/75%; crack max 1; death saved in the lethal frame; reload rules r43/r44; living retry; wake at 8 m; yield bows and stops. The slam breaks r23 (M-1). |
| Originality | 4 | A soot-black pangolin that rolls and sheds salt plates, in graybox. Rolling-ball and armour-shed attacks are common mechanics, which is allowed. No borrowed names, art or layouts. |
| Technical health | 4 | 0 console errors in 9 scripted sessions. The Builder's 73/73 (B2) and 72/72 (B1) reproduce exactly. Save integrity holds under hostile reloads. The touch harness has a flaw that makes its "lift one finger" steps do nothing (S-3). `?fresh=1` is ungated and wipes a death (N-3). |

## How I tested (my own runs, not the Builder's report)
Scripts and results are in `/tmp/claude-0/s/785060226499/scratchpad/t23/` (`probe-*.js` → `probe-*.json`, `shots.js` →
`desk-*.png` / `phone-*.png`). I ran Playwright headless Chromium (SwiftShader) against `tests/serve.js`, all at
deviceScaleFactor 1 unless a run says otherwise. The Builder's two suites were copied to `bt/` with their output
redirected to `out-b1/` and `out-b2/` so that `tests/out/` was not touched. Attack probes run inside the page on
rAF with **game-time** time-to-impact, and the hooks are used only to set up positions. **All FPS figures are
software-rendered and are not the gate (D-013).**

- **Builder suites:** B2 **73/73**, B1 **72/72**, `consoleErrors: []` on every run (`out-b2/report-b2-duel.json`, `out-b1/report.json`).
- **FPS, measured alone with nothing else running** (`probe-world.json`), from 8 m with live AI:
  - Duel desktop 1280×720: **29.8 fps**, worst frame 66.7 ms, 11 draws, 2.25k triangles.
  - Phone 844×390: **58.0 fps** at DSF 1 and **24.6 fps** at DSF 3 (renders at dpr 2).
  - Open world, walking on desktop: **23.9 fps**.

  These are consistent with the Builder's 26.4/28.3. My B1 review measured 39.6 fps walking on desktop, and
  `?upscale=1` now gives 39.7 where it gave 59.7 then. Both dropped by about a third with no render change in
  the diff, so I put this down to host speed, but that is UNVERIFIED.
- **Save integrity under reload** (`probe-misc.json`):
  - A reload fired in the **same rAF tick** that health reached 0 gives `loadedAs: death`, crack 1, deaths 1, sips 2/2, at camp. A second reload gives `camp`, crack 1, deaths 1, so the death is not counted twice.
  - Reload right after pressing Sip, and 0.5 s into the drink: sips 2 (spent) and health only as far as the drink had healed (43→45, 66.7→68.3). A reload after the drink finished: 90 / 2. **No sip is duplicated and no death is lost.**
  - Reload mid-fight at 60 hp with the giant at 150: you come back at the threshold (x = −18.8) with 60 hp, and the giant is asleep at 400 (r44 ✓).

## B1 issues: really fixed?
| B1 issue | Status | My evidence |
|---|---|---|
| M-1 resting thumb walks | **Fixed** | Held 1 s at (12, 382), (80, 360) and (412, 195) on 844×390: stick (0,0), moved **0.000 m** each time (`probe-touch.json` T8). Safe-area insets were not emulated. |
| M-2 touchscreen laptop, no mouse-look | **Fixed** | 1366×768 with `hasTouch`, both scenes: a mouse click locks onto `view`. After a real tap the touch UI appears, and a mouse click still locks (`touchLaptop_*`). |
| S-1 day length/split | **Fixed** | `DAY_LENGTH_S 2160`, `DAY_FRACTION 0.667`. Sun elevation 0.00 at t 0.25, 0.07 at 0.90, −0.11 at 0.93, so the sun is up for 24 of 36 min. |
| S-2 ungated debug | **Fixed** | Without `?debug`, in both scenes, `window.__wishwood` is undefined and Backquote creates no overlay. (`?fresh=1` is still ungated, see N-3.) |
| S-5 guard sticks on lock loss | **Fixed** | With real pointer lock: hold RMB, `exitPointerLock`, and guard ends. The later mouseup sends no second event (guard-start 1 / guard-end 1). |
| N-1 dodge feedback lies | **Fixed** | Open world: 10 Space presses in about 1 s gave 2 actions and 2 dashes. |
| N-3 seed 0 | **Fixed** | `?seed=0` → `seed: 0`. |
| S-4 check count vs artefact | **Fixed** | The claimed counts match what I reproduced (73, 72). |
| S-3 ghost ridges, N-2, N-4, N-5 | Not claimed | Not re-checked. Still open. |

## Probe results (the Director's list)
- **A move with two answers, or one you can walk out of?** Yes: the slam (M-1) and the shed (M-2). The roll holds up: strafing gets hit at 7.9 m and at 5.4 m, guarding it breaks the guard, and a backstep relying only on i-frames gets hit. But it cannot reach the outer 2.2 m of the floor (S-1).
- **Can a reload lose a death or duplicate a sip?** No (see above).
- **Do touch buttons stick under multi-touch?** No button sticks *on*. Guard + stick + look + Strike were held together, then lifted one at a time, all at once (touchEnd), or by touchCancel. Each way everything cleared (`probe-touch*.json`). There are minor early-release and visual-mismatch cases (N-2), and a cancelled Strike fires an attack (N-1).
- **Does lock ever target something not visible (OD19)?** Not in normal B2 play, because leaving the chamber resets her to sleep. The code has no sight test, though, and I demonstrate it through a wall with debug placement (N-4).
- **Open world regressions?** None found. 0 errors. Walk measured at 2.94 m/s, which is the 3.0 m/s target less start-up. Day 36 min. Debug is gated.
- **`?debug` gating?** It holds for the overlay and the hook. `?fresh=1` is not gated (N-3).
- **Is the giant readable?** The slam claws and the roll seams read clearly. Seen head-on she is a black block, the shed tell is dark-on-dark, and early flakes mostly land above the eye band (S-2, CF-32).

## Issues

### MUST-FIX

**M-1 · The rear-slam can be walked out of, and dodged at almost any point in its tell (T15 r23 broken).**
`saltback.js` `slam-tell` never calls `_turnToward` and never re-aims. The hit strip is fixed at tell start, ±2.0 m
wide (1.6 + 0.4 body), in front of her nose. Walking sideways clears it in 0.67 s, and the tell lasts 1.2 s.
Evidence (`probe-answers.json`), player 4.9 m in front, as in the Builder's own setup:
- Strafe starting **0.5 s into the tell** → `miss`, 0 damage. Walking straight back from tell start → `miss`, 0 damage.
- Side-dodge sweep, dodge started at time-to-impact (tti) 0.05–1.0 s:

  | tti | 0.00 | 0.05 | 0.10 → 1.00 |
  |---|---|---|---|
  | result | hit | iframe | miss at every step |

  The window is about 1.0 s, against a canon floor of 0.2 s.
- Live AI, standing still within 6 m of her face: 17 of 17 moves were slams in 60 s. Holding only D for 60 s:
  3 slams missed, 5 hit (`probe-ai.json`).

Walking is a verb that takes 0 damage here, so the slam has two answers and needs no dodge timing. Duel Box test 1
("≥80% of tells answered") cannot measure this move. One fix, for the Builder to choose: the slam tracks the
player until a commit point near impact (T20 r16 proposes 0.3 s, not canon) and only then fixes its strip.
The roll already does this with its 0.6 s commit. Re-run the sweep afterwards: the side-dodge window should be ≥0.2 s
and bounded, and a walk started at any point in the tell should be hit.

**M-2 · ESCALATE (Bible-level, not a Builder defect): the plate shed as specified can be walked or dodged out of.**
T15 r25 and T16 r19 define the shed as an 8 m spray centred on her over 0.8 s, with a 1.2 s tell. They checked only
that "no dodge clears it" through i-frames, never walking. The build follows that faithfully: the hit test is
distance ≤ 8.4 m from her centre (`saltback.js`, `shed` state). Evidence, player 4.9 m in front (her nearest legal
strike spot is 2.0–2.8 m from her body):
- Walk straight back from tell start → `miss`, 0 damage, 0 stamina.
- One back-dodge, then keep walking: `miss` when started at tti ≥ 0.8 s, i.e. a reaction within about 0.4 s. `hit` when started at tti ≤ 0.7 s.
- Two chained back-dodges from tti 0.9 → `miss`. B2 has no dodge recovery; D-012 accepted 0.3 s.
- From her flank (3.2 m from her centre), walking away and walking + 1 dodge were both `hit`. So the escape depends on position, but the front works.
- Pending sheds fire at the next think **at any range** (`_think`), so a player who backs off after crossing 25/50/75% is never in range.

Under T20 r19 (not canon), an area centred on the giant needs radius ≥ S + E + 2.6 = S + 7.9 m at G1, which an 8 m
spray cannot meet at any useful start range. T20 r20 says it passes only if aimed at the committed point. **This is
the Bible's own rule pair (T15 r23 vs r25, T16 r19), so per my STOP-AND-ASK the Director should rule on it**, most
likely by folding it into the Stage 4 fix loop (CF-10/CF-23). Until then, the shed result in any B2 playtest is
not meaningful.

### SHOULD-FIX

**S-1 · The roll cannot reach a 2.2 m ring along the whole wall (21% of the floor).** `_keepInChamber` clamps the ball
centre to r ≤ 15 m, and contact is 2.4 m, so the roll reaches r ≤ 17.4 m. The player can walk to r = 19.6 m. With
live AI, standing still at r = 19.3 (south and east) gave **roll: miss ×2** each time. She then walks over and slams
(16 hits), so it is not a full safe spot, but the roll is a wasted move there (π(19.6² − 17.4²)/π·19.6² = 0.21).
Either let the ball centre reach about r = 17.2 m, or keep the player's limit within roll reach.

**S-2 · Readability: the head-on silhouette, the shed tell and flake progress are dark on dark (adds data to CF-32).**
`desk-front-idle.png`, `desk-shed-tell-0.6s.png` and `phone-front-50pct-flaked.png`: from the front she is a near-black
box. The shed tell differs from idle by a 0.3 m head drop and dark plates sticking out at her sides. The flake order is
a seeded shuffle (seed 1805). By my replication of it, eye-band flank plates are **1 of 5** flaked at 25% and
**3 of 10** at 50%. Most early flakes land on the top rows (y 2.8 m), which are cut off at the top of the frame at
fighting range (`desk-flank-50pct-flaked.png`: every visible flank plate is still dark at 50%). P3 relies on flakes
as the only health readout. Weight the order toward the eye-band rows, or give the body a lighter key tone. CF-32
already sends this to Stage 5. This adds the eye-band numbers.

**S-3 · The Builder's touch harness never lifts a single finger.** `tests/run-b2-duel.js` (around line 154) lifts one
of several fingers by sending `touchMove` without that point. My pointer-event log (`probe-touch4.js`) shows Chromium
fires **no** `pointerup` for that finger until the final `touchEnd`: `pointerdown id4 pack, pointerdown id5 pack, …
pointerup id3/id4/id5` all at the end. So every "release one finger while others hold" step in the B2 phone checks,
for example `dodgeRight` (stick held, Dodge tapped), actually releases everything together at the end. The checks
still pass, and my own single-finger tests with synthetic `PointerEvent`s found nothing stuck on, but the harness
does not test what its comment says. Fix it by lifting fingers in a way that really fires `pointerup` (for example a
per-finger `touchEnd` sequence verified with a pointer log), or document the limit.

### NITS
- **N-1 · A system `pointercancel` on a held Strike performs an attack.** Strike held 500 ms then cancelled fired a
  **heavy**, and a CDP `touchCancel` with Strike held 200 ms fired a **strike**. A notification-shade swipe or an
  incoming call would attack. `releaseAll` already drops a held Strike ("dropped, not fired"), so the button's
  `pointercancel` path should do the same.
- **N-2 · Guard and button state can disagree.** After Pack pause/resume or a portrait/landscape flip with a finger
  still on Guard, guard is off but the button stays drawn pressed (`guardHeld false, btnShowsDown true`) until you
  lift. With two fingers on Guard, lifting one ends the guard while the other is still down (synthetic events). Both
  fail safe, never stuck on, but they show a held guard that isn't active.
- **N-3 · `?fresh=1` is not behind `?debug` and wipes the save, including a death.** Saved after death: crack 1,
  deaths 1. After loading `?scene=duel&fresh=1` with no debug: crack 0, deaths 0, `reason: new`. Also, any reload of a
  URL that still carries `fresh=1` wipes again, which is how my first reload probe silently reset. T15 test 7 says
  "every death sticks". Gate it like the hook.
- **N-4 · Lock has no line-of-sight test (latent OD19 issue).** `_softLock` scores angle and distance only. With
  debug placement (player in the rock tunnel at (−24, 0), giant awake at (−12, 6)), the lock took the giant **through
  the tunnel wall** (`chest`, 0.49°) and turned the camera to it (`lock-through-wall.png`). Normal B2 play can't reach
  this because leaving the chamber puts her back to sleep. It must gain T21 M-2's sight + light test before lock
  exists anywhere with walls.
- **N-5 · The roll's dodge window is mis-stated.** The commit says 0.24–0.61 s. I measure misses for side dodges
  started at tti **0.25–0.75 s** (0.05 s steps, 7.9 m start). It is wider than claimed, so canon is fine, but the
  documented number is wrong.

## Information: B2 vs Stage 4 proposals (not canon, not failures)
- **Staff reach:** B2 2.8 m from her **surface**, ±40°. T20: 2.6 m from **your centre**, 60°.
- **Strikes:** B2 doesn't root you during a strike. T20 r1 roots you.
- **Dodge:** B2 has no dodge recovery, so two dodges move you 5 m in 0.8 s. T20/D-012: 0.3 s recovery, a 0.7 s cycle.
- **Commit:** roll commit 0.6 s, slam has none (M-1). T20 r16: 0.3 s.
- **[P] additions not in canon:** guard pauses stamina regen, a sip is refused at full health, and a verb needs the full stamina cost.
- **Crack mend:** B2 mends on any rest after ≥5 min below (canon r14). T20 changes this to "climb from W ≥ W_d" (CF-8).

## Not verified (UNVERIFIED)
- Real-device FPS, input latency (T15 test 4) and iOS Safari behaviour. All runs here were SwiftShader/Chromium.
- Real audio: sfx are synthesized WebAudio, and I checked only the sfx log, not what they sound like.
- The B2 brief (#18) itself, and therefore whether the G5/G10 switch, Mauls and the way up were in scope.

```
HANDOFF
task:     #23 Review: B2 combat prototype build
from:     Critic  ->  to: Director (M-1, S-1..S-3, nits -> Builder; M-2 -> Director/Stage 4)
status:   needs-fix
files:    reviews/T23-build-B2.md
summary:  FIX loop 1. Solid build: canon numbers match, reloads never lose a death or duplicate a sip, all 7 B1 fixes verified,
          0 console errors, debug gated, Builder's 73/73 + 72/72 reproduce. Must-fix: the rear-slam never re-aims, so you can walk out
          of it and side-dodge it 0.1-1.0 s before impact (r23 broken). Escalated: the canon 8 m centred shed can be walked or dodged out of.
evidence: /tmp/claude-0/s/785060226499/scratchpad/t23/probe-answers.json (sweeps), probe-ai.json (live AI), probe-misc.json (reloads,
          gating, lock, S-5), probe-touch*.json (multi-touch, pointer log), probe-world.json (B1 fixes, FPS), desk-*.png / phone-*.png,
          lock-through-wall.png, out-b2/report-b2-duel.json (73/73), out-b1/report.json (72/72)
open:     Director (Bible-level, not the Builder's): T15 r25/T16 r19 define the shed as an 8 m spray centred on her with a 1.2 s tell,
          which a walk or dodge can clear, contradicting r23. Fold into the Stage 4 loop (CF-10/23) or amend the Saltback spec?
```
