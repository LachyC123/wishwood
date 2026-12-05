# Review · Task #10 · Premise B v3 re-review (fix loop 2 of 2, FINAL)

Critic · 2026-12-05 · Reviewed: `pitches/T10-B-v3.md` ("Past the Last Hill" v3, commit b933a83)
Against: `bible/00-vision.md` (APPROVED; NN1-7, OD1-15), `reviews/T9-premise-v2.md` (my previous review),
`research/T7-phones.md` (F1-F5), `research/T1-tech.md` (Risk 6), `BLUEPRINT.md` (Designer standard "≤2 must-fix").
Line numbers refer to `pitches/T10-B-v3.md`. "My arithmetic", "my simulation" and "my inference" mark my own work.
Simulations are a scratch script (random scatter, 150 m minimum spacing, 2 km × 2 km, 200-300 runs), not a source.
No web search was run (it would send project names outside). Originality notes are from my own knowledge, **UNVERIFIED**.

---

## Verdict: **PASS-WITH-NOTES**

No must-fix remains. Both T9 must-fixes are fixed at the root, not patched: placement is now *independent* of rewards
(M-1) and the only post-win structure leads to a place the player has already stood in (M-2). Every remaining issue is a
rule to tighten or a test to sharpen in the Stage 2 (core loop and systems) and Stage 3 (world design) documents; none
changes the premise, the hook or the pillars the owner will approve at Gate 1. They are listed below as carry-forward items.

| Rubric | T6 (v1) | T9 (v2) | T10 (v3) | Why |
|---|---|---|---|---|
| Fun / clarity | 4 | 4 | **4** | Premise and hook unchanged and clear (l.7, l.9); five-beat moment-to-moment (l.19-23) is easy to picture. Held at 4: both example giants' roam behaviour contradicts the pitch's own loop rule (CF-1), and the far-view promise is stronger than the arithmetic (CF-6). |
| Scope | 3 | 3 | **3** | Upper M on the shared L baseline is now counted honestly: followers (l.47), camps at the OD14 tier (l.50), impostors (l.46). Small gaps remain (climb-out sequence, giant-sized exit tunnels, N-2). The shared L baseline itself is very large for a solo developer, but that is the Bible's scope, not this pitch's. |
| Bible consistency | 3 | 3 | **4** | OD9/NN3 leaks closed (M-1, M-2). OD13 yield (l.23), OD14 camps (l.35), OD12 landscape (l.40), OD7 no map (l.42), OD2/OD3 left to the Bible openly (l.16). Not 5: the P1 exceptions need two clauses before other documents can rely on them (CF-3), and the quality knob changes enemy count (N-1). |
| Originality | 3 | 4 | **4** | Salt-crusted pangolin and pale mist lynx remain generic animal ideas with no specific game echo I know of. The post-win roaming giant has at most a mood-level echo of open-world games where a beaten "great beast" becomes a far landmark; here it is a living boss that walks, sleeps and carries followers, not a fixed structure. No STOP AND ASK needed (UNVERIFIED, my knowledge only). SotC structure accepted as mood (OD15). |
| Technical health | n/a | n/a | n/a | Pitch, not a build. |

Pitch-off: not applicable. This loop reviews B only (B was chosen at D-002, OD11).

---

## Q1 · T9 items

| T9 item | Status | Evidence in v3 |
|---|---|---|
| **M-1** cairn exclusion + post-win density = marker by absence | **Resolved** | l.26: loot, lairs and camps are not inputs; only physical exclusions, the same at "every doorway (found or not, rich or empty)"; post-win rise "continuing the same scatter". Check: chance that a random cairn field at 4/km² would put a cairn in a given 6 × 6 m clear zone is 4e-6 × 36 ≈ 0.00014 (my arithmetic), so the missing cairn at a doorway carries no information. The pitch's own ~0.01% figure agrees. Test 5 (l.57) checks independence directly (but see CF-5). |
| **M-2** honour-guard stair gates an interior and marks its spot | **Resolved** | l.28: honour guard scattered region-wide and kneels in place; the stair is the giant's own way out of a lair already reached, "nothing marks its top end" before the win, "leads to no unfound place and no chest". No interior is gated; no pre-win cluster stands anywhere special. P1 reworded so this is allowed by rule, not by exception-in-practice (see Q2). |
| **S-1** chain test unpassable, seed rejection | **Resolved** | l.26: own seed; middle cairn moved, deleted after 20 tries; "No seed is ever rejected". My simulation: chains (3 cairns, ≤250 m hops, ≤30° bend) average ~0.06 per km² at 4/km² and ~0.003 per km² at 1/km², so the fix-up is cheap. Residual nit N-4. |
| **S-2** P1 has no edge rule | **Resolved** | l.12: "Inside the world's bounds… looks walkable"; edge = sea (no swimming), the Rim (one unclimbable cliff look, used nowhere else), and a backdrop ring that never gets closer. Clean and fits the premise line "nobody has walked to the end of". Residual nit N-5 (numbers for "looks walkable"). |
| **S-3** 20% of outdoor enemies unassigned | **Resolved** | l.27: field sentries (~20%, local stone, scattered); 70/20/10 mix sums to 100. |
| **S-4** giant readability at distance | **Resolved (rule), new issue in the examples** | l.30: height 5-8 m, ≥40 L* contrast with dominant ground colour, Saltback recoloured soot-dark, Hushpaw bone-pale, test 1 at lowest quality. My arithmetic agrees with l.30 at 480 px / 75° (focal length 312.8 px): 5 m → 5.2 px at 300 m, 3.1 px at 500 m; 8 m → 8.3 px and 5.0 px. New: contrast is measured against the ground, but Hushpaw is seen on ridgelines against sky and mist (CF-2). |
| **S-5** swipe-dodge vs drag-look; verb count | **Resolved** | l.40: dodge is a button, "never a swipe"; exact layout; "6 touch controls, 5 actions, 4 combat verbs"; test 4 (l.56) measures misfires and guard-to-dodge time. New gaps in CF-4. |
| **S-6** followers uncounted, far view | **Resolved** | l.39 near-only within 150 m; l.47 10 models × 3 animations, 2 behaviours (ride, trail); test 2 counts only the giant, test 3 counts followers up close. |
| **S-7** what the pillars leave to the Bible | **Resolved** | l.16: combat feel (OD3), gear-only power (OD2), and life before the first win (OD1) named as Bible-governed. The owner sees the choice at Gate 1. |
| **S-8** loop routing rule; region-only drawing | **Resolved (rule), new issues** | l.29: waypoints by the scatter rule, "rerouting past a sight is not" allowed; l.38: impostors resident and drawn everywhere, no border pop-in. New: the examples break the loop rule (CF-1), and "drawn from Kettlehill" overclaims what is visible (CF-6). |
| **N-1** "salt-jackals" | **Resolved** | l.20 "Jackals". |
| **N-2** FOV for the pixel figure | **Resolved** | l.30 states 480 px and 75°, both marked undecided; arithmetic checked above. |
| **N-3** "(T7 F5)" citation | **Resolved** | l.38 "derived from T7 F5's memory ceiling". |
| **N-4** "frozen seed" vs T1 Risk 6 | **Resolved** | l.38 "baked against the final terrain and rebaked if generator code or seed changes (T1 Risk 6)". |
| **N-5** where beaten beasts flee | **Resolved as I asked, but my wording was wrong** | l.27 "away from the player, never toward an entrance". See N-3 below: steering *around* entrances is itself a dependence on entrance positions. |
| **N-6** lock point while rolling | **Resolved** | l.40 "Saltback's moves to the ball's centre while she rolls". |
| **N-7** honour-guard name vs placement | **Resolved** | l.27-28: honour guard is in the giant's material, spread across her region, kneels when she yields. Name and behaviour now match. |
| **D-1** camps vs OD14 | **Resolved** | l.4, l.35, l.50: 2-3 idle people, counted in scope. |
| **D-2** stale owner calls | **Resolved** | HANDOFF open (l.78) lists only Kettlehill and the name search, both genuinely open. |

Summary: 19 of 19 resolved (S-4 and S-8 resolved as asked, with new follow-on issues listed below). No item regressed.

---

## Q2 · Reworded Pillar 1 (l.12): still testable? Weakened by its two exceptions?

**Testable: yes.**
- *Reachability* ("inside the bounds, looks walkable → reachable") can be an automatic flood-fill over walkable surface
  from Kettlehill, once "looks walkable" has numbers (N-5).
- *Independence* ("nothing placed because of where a reward, entrance or lair is") is a generator-input audit (no reward,
  entrance or lair data reaches the scatter) plus test 5's statistical check (CF-5 to make it reliable). Hand-placed
  content (deep-keepers, interior props) needs a review audit; there is no test for it yet (N-6).
- *Exception (a), post-reach*: checkable as a state gate: every such object spawns only after the flag of the place it
  depends on is set.
- *Exception (b), clearance*: checkable as "same radius at every doorway, rich or empty".

**Weakened: not as used in this pitch, but the wording leaves two doors open for later documents (CF-3).**
- (a) "things that appear only after **that place** has been reached" is safe only if "that place" is the *same specific*
  reward, entrance or lair the object depends on, and "reached" means the player stood in it (not saw it, not won the
  region). Without that, a later document could argue that once an interior's entrance is reached, a light or trail inside
  it toward its deepest unfound reward "appears after that place was reached". The giant's way out (l.28) passes the strict
  reading: it depends on the lair, appears after the lair was reached and won, and leads only to the lair.
- (b) "physical clearance that every doorway gets alike" has **no size cap and no scope**. In this pitch it is 6 m and
  applies only to four sparse scatter types, so it is invisible (Q1, M-1). But if trees and rocks also honour it, a treeless
  gap in front of every doorway in a dense region such as the Hollowpines (l.34, "dark, closed") is visible from a ridge
  before the doorway is. "Alike for every doorway" does not help when the doorway itself is meant to be found by sight up
  close. This is exactly the "no glow, crack or draught that exists only to mark one" case of OD9, applied to all doorways.

---

## Q3 · New problems the v3 changes could introduce

**Does the giant's lair-exit stair act as a marker? No.** Before the win nothing exists at its top end (l.28). After the
win it leads only to the lair, which the player has just stood in; it reveals no unfound place and no chest. Players who
learn "giants climb straight up out of their lairs" gain nothing for the next region, because nothing pre-win marks the spot.
Two small costs: the lair must sit under reachable ground (a placement constraint, not a signal), and each exit is a
giant-sized tunnel plus a climb-out sequence that the scope list does not count (N-2).

**Do always-visible yielded-giant impostors act as markers? No.** They exist only in beaten regions, and their waypoints
are reward-blind (l.29). A giant roaming over the unexplored half of a beaten region walks random ground, so following her is
not a tour. The problems are honesty and rendering, not OD9: see CF-6 (pixel size and view distance) and N-8 (two giants
near a border).

**Do the shared scatter rules make sentries cluster near anything? No, with one caveat.** The only exclusions are
collision footprints, path surfaces and doorway clear zones (l.26). Dense areas (ruins, forests) therefore get fewer
scattered objects and open ground gets more, which correlates with visible terrain, not with rewards; OD9 allows terrain
to guide. Random scatter also forms chance clumps; those carry no information. The caveat is the *non-scattered* placements
still governed only by prose: deep-keepers "placed by room, not by loot" (l.27) in hand-designed interiors (N-6), and the
beast flee rule (N-3).

**Is the 6-control touch layout usable in landscape on a phone? Plausibly yes, with three gaps (CF-4).** Typical phone
screens are roughly 360-430 CSS px tall in landscape before browser bars (my estimate from common device resolutions,
UNVERIFIED), and T7 F4 says to assume bars stay visible. Four 48 dp buttons in an arc with spacing and the bottom
safe-area inset take very roughly 150 × 150 px (my estimate), about 40-50% of the right side's height, leaving the upper and
central right area for look-drag. That matches the common phone action-game pattern (T7 F1/F2). Not yet covered:
(1) camera under soft lock while the right thumb holds Guard; (2) iOS system gestures near both control zones (T7 F4);
(3) no menu, inventory, weapon-swap or item control on either input set.

---

## Issues

### Must-fix

None. Justification: every T9 must-fix is resolved at the root (Q1). I checked the four places where v3 could create a new
OD9/NN3 leak (stair, impostors, shared scatter, P1 exceptions) and found none in this pitch as written (Q2, Q3). Nothing
below changes the premise, the pillars or the hook; all of it is Stage 2/3 detail.

### Should-fix (carry forward into Stage 2/3 documents)

**CF-1 · Both example giants break the pitch's own loop rule.** l.29: waypoints are random scatter on open ground (slope
<20°), joined by the shortest walkable route, sleep spot "one of them, picked at random", and "rerouting past a sight is
not" allowed. But l.33 Saltback "curls up on the shore at night", l.34 Hushpaw "pads the ridgelines by day… sleeps on a
fallen trunk". A random open-ground waypoint is not a shore or a ridgeline, a fallen trunk is a collision footprint that
the scatter excludes, and shortest routes do not follow ridges. In a "dark, closed, vertical" region (l.34), open ground
under 20° may also be scarce, and a giant walking among pines may be hidden from every ridge, so the hook is only tested
in the easy region (test 1, Saltglass only). Carry forward: either let loops prefer terrain-level features (high, open
ground; shorelines), which is still reward-blind and allowed by OD9, or rewrite the examples to match the rule. Add a
closed-region visibility check when the Hollowpines is prototyped.

**CF-2 · The contrast rule measures against the wrong background.** l.30: "≥40 L* apart from the dominant ground colour".
A giant on a ridgeline is seen against sky, and Hushpaw's region is misty (l.34). Bone-pale on a pale daytime sky or mist is
low contrast, which is the exact case S-4 was about. Distance fog also pulls every colour toward the fog colour, and T7 F3's
quality knob lowers view distance (more fog) on hot phones. Carry forward: measure contrast against the background the
giant is actually seen against (ground, sky or fog) at the test distances, after fog, at the lowest quality. Test 1 will
catch this in Saltglass; it will not catch it for Hushpaw.

**CF-3 · Tighten the two P1 exceptions before other documents rely on them** (Q2). (a) "That place" = the same specific
reward, entrance or lair the object depends on; "reached" = the player stood in it; and a post-reach object must not lead
to any other unreached place. (b) Doorway clearance is capped at the minimum the doorway physically needs (≤6 m [P]) and
is stated for every scatter type, including trees and rocks; in dense regions, gaps of that size must also occur at random
elsewhere, so a gap does not mean a doorway.

**CF-4 · Touch layout gaps** (l.40; T7 F1, F2, F4).
- *Soft lock and the camera.* The lock picks the enemy nearest screen centre, but nothing says the camera follows it. While
  the right thumb holds Guard it cannot look, and Saltback "rolls in wide rings" (l.33). If the camera does not track the
  lock target during Guard, the player loses her on screen.
- *System gestures.* The floating stick covers the left half, including the left screen edge where Safari's back swipe
  lives; T7 F4 says that gesture has "no reliable fix in a Safari tab". The button arc sits next to the bottom edge
  (home-indicator swipe). A stray back-swipe mid-boss leaves the page. Needs an edge dead strip and safe-area insets, plus
  T7 F5's frequent autosave as the backstop.
- *Missing controls.* No pause/menu, inventory, weapon swap or item use on touch or desktop (l.40 desktop list ends at "E
  use"). OD2 makes found weapons and items the only progression, so these are needed; they can live out of combat in a top
  corner, but they must be counted. Also: "Use" appearing in the arc mid-fight (when a chest or door is in reach) risks an
  accidental Use.

**CF-5 · Test 5 cannot tell pass from fail on one seed.** l.57: "mean distance from doorways to the nearest cairn matches
random points (±10%)". My simulation, with cairns placed exactly as the pitch says (so independence is *true*): the test
fails anyway in ~49% of runs with 10 doorways, ~30% with 30, and ~9% with 100, at both 1/km² and 4/km². A graybox region
will have nowhere near 100 doorways. A mean can also match while the distribution has a ring (few cairns at 6-50 m, extra at
100 m). Carry forward: run the check over many cairn seeds (cairns have their own seed, so this is cheap) and compare the
whole distance distribution, not only the mean.

**CF-6 · "Drawn from anywhere, Kettlehill included" overclaims.** l.38. Same 480 px / 75° arithmetic as l.30: an 8 m giant
is 2.5 px at 1 km and 1.3 px at 2 km; a 5 m giant is 1.6 px and 0.8 px (my arithmetic). Whether she is visible from
Kettlehill therefore depends on region distances and view distance, neither decided, and T7 F3's knob shortens view distance
on phones exactly when they get hot. A far impostor also needs something to hide it behind hills that are not streamed in
(far terrain LOD or a horizon test), or she will show through mountains. Carry forward to Stage 3 (region distances) and
Stage 5 (tech spike): state the farthest distance at which a giant must read, and how far impostors are occluded.

### Nits (carry forward)

**N-1 · The quality knob changes how many beasts hunt you** (l.27, "capped by the phone quality knob"). Enemy count is a
design value; a hot phone should draw less, not fight less. Keep spawn counts the same on all devices and let the knob cut
render cost (or state a floor and accept the difference).

**N-2 · Scope misses the climb-out.** l.48 "10 lair-exit stairs or ramps; 0 new places" is true, but each exit is a tunnel
big enough for a 5-8 m giant, from a deep lair to the surface, plus a climb-out sequence (animation, roof breaking open, the
outdoor hole appearing) and a second entry into the lair scene. None of that is in the list. Still upper M.

**N-3 · "Never toward an entrance" makes flee paths depend on entrances** (l.27). A beast that visibly veers away from a
spot reveals the spot, the same principle as M-1. This was my own T9 N-5 wording. Better: beasts flee straight away from
the player and obey only the same physical clearance as everything else.

**N-4 · Post-win chain fix-up could move cairns the player has already seen** (l.26). Say that only newly added cairns move.

**N-5 · "Looks walkable" needs numbers** for the reachability test: the player's slope limit, deep-water depth, whether the
player can jump or climb, and no walkable land surrounded by deep water (islands) unless reachable by shallows.

**N-6 · Deep-keepers "placed by room, not by loot"** (l.27) is the one placement rule with no test. In hand-designed
interiors, dead-end rooms with loot are the classic place where a guard becomes a signpost. Add an audit: keepers per room
in loot rooms vs empty rooms at the same depth.

**N-7 · Cairns mean "trail marker" in real life.** Players may search around every cairn and conclude they are noise. The
pitch's intended meaning (they thin out the farther you go, l.19) is good; add one playtest question ("did you search near
cairns, and how did it feel?").

**N-8 · One full giant mesh resident** (l.38): if two yielded giants' loops come within 150 m of each other near a region
border, one shows as a 32 px impostor up close. Either keep loops away from borders or accept it.

---

## Carry-forward list (for the Director to attach to Stage 2/3 task cards)

| ID | Goes to | One line |
|---|---|---|
| CF-1 | Stage 3 world | Loop rule vs examples (shore, ridgelines, trunk); closed-region visibility check |
| CF-2 | Stage 3 world / Stage 5 art | Contrast measured against the actual background after fog, at lowest quality |
| CF-3 | Gate 1 Bible wording / Stage 3 | P1 exceptions: define "that place" and "reached"; cap and scope the doorway clearance |
| CF-4 | Stage 2 systems / Stage 4 player | Soft-lock camera during Guard; edge dead strips and safe areas; menu/inventory/swap/item controls |
| CF-5 | Stage 3 world (generator) | Test 5 over many cairn seeds, compare full distance distribution |
| CF-6 | Stage 3 world / Stage 5 tech | Farthest required read distance; far impostor occlusion |
| N-1 | Stage 2 | Quality knob must not change enemy count |
| N-2 | Stage 2 scope | Count climb-out sequence and giant-sized exits |
| N-3 | Stage 2 | Flee rule independent of entrances |
| N-4 | Stage 3 | Fix-up moves only new cairns |
| N-5 | Stage 3 / Stage 4 | Numbers for "looks walkable"; jump/climb decision |
| N-6 | Stage 3 | Audit deep-keeper placement vs loot rooms |
| N-7 | Stage 6/7 playtest | Ask testers about cairns |
| N-8 | Stage 3 | Two giants near a border |

---

## Why PASS-WITH-NOTES and not PASS or FIX

Not FIX: no remaining issue breaks the Bible or the pitch's own pillars as written, and none needs the owner's attention
before Gate 1. Not a clean PASS: CF-1 and CF-2 are real contradictions inside the pitch's own examples, CF-3 is wording the
Bible will inherit if P1 is approved as written, and CF-4 to CF-6 are gaps that will cost time if the Stage 2/3 authors do
not get them on their task cards. The Designer met the BLUEPRINT standard (≤2 must-fix; the game can be pictured from the
doc).

---

```
HANDOFF
task:     #10 Re-review: Premise B v3 "Past the Last Hill" (fix loop 2 of 2, final)
from:     Critic  ->  to: Director
status:   done
files:    reviews/T10-premise-v3.md
summary:  PASS-WITH-NOTES. 19/19 T9 items resolved, 0 must-fix. P1 still testable; its two exceptions are safe here but
          need defining before other docs rely on them (CF-3). Stair and impostors are not markers. 6 should-fix + 8 nits
          carried forward to Stage 2/3 (loop-rule vs examples, contrast background, touch gaps, test 5 power, far view).
evidence: Line-cited Q1 table and issues; bible/00-vision.md NN3, NN7, OD1-3, OD7-14; T7 F1-F5; T1 Risk 6.
          Pixel sizes, clear-zone odds, chain rates and test-5 false-fail rates are my arithmetic / my simulation
          (random scatter, 150 m spacing, 2 km x 2 km), not a source. Phone viewport sizes are my estimate, UNVERIFIED.
          Originality notes from my own knowledge, UNVERIFIED. No web search run. Nothing committed.
open:     (1) Owner: keep the name Kettlehill (real village)? (still open)
          (2) Owner: approve a title/name search before any public use (open since T4).
          (3) Owner, at Gate 1 only if P1 goes into the Bible: accept P1 with the CF-3 definitions added?
```
