# T20 v2 · Player design · "What You See Is Where You Stand"

Designer · 2026-12-05 · Stage 4, fix loop 2 of 2 (`reviews/T21-player.md`, `reviews/T24-player-v2.md`). Stands alone as `bible/04-player.md`. **[P]** = proposal · **[A]** = arithmetic. Nothing measured.
Canon kept: 3.0 m/s, 65° vertical FOV, 36-min day, landscape phones, 6 buttons, Use always visible (D-010), gear-only power. D-012 accepted the dodge, recovery, ledge stop, auto-lock and no traversal tools.

**Hook.** If the ground looks like ground you can walk it, and if a giant's blow looks too wide to dodge, it is.

## How it plays
1. At 3 m/s you cross bracken; where it turns to rock face, your feet stop.
2. You step off a 2 m bank; a 5 m drop holds you at the lip.
3. Saltback commits 0.3 s before she lands; your dodge's i-frames carry you through.
4. Her plate spray is wider than any dodge: you hold Guard, the camera keeps her centred, and only stamina drains.
5. A tea tin adds an empty flask slot that fills only at camp.

**Pillars.** P1: looks = physics (r2-8), and the lock sees only what you see (r23). P2: deeper deaths take longer climbs to mend (r14). P3: bars grow by pixels (§6).
**Cuts.** Traversal tools, fall damage, a lock button, button roll-over, gamepad, remapping, digits, enemy health bars, idle mending.
**Scope: M [A].** Controller · terrain clean-up · kit audit · 5-family combat · seen test · lock camera · HUD · Pack/camp · Escape Bench · mend graph · 30 volunteer testers.
**First prototype:** the Escape Bench (test 1), then the Duel Box on a phone.

## 1 · Ground (N-5)
1. **Speed** 3.0 m/s *horizontal* on all walkable ground, as the band baker measures it. Guarding, ladders and wading are 1.5 / 1.0 / 1.5 m/s [P]. A strike roots you for its cycle.
2. **Two surface families.** Every collider surface is *walk* (ground, floor, path, tread, deck) or *wall* (rock face, built wall, roof, rubble, Rim). You can stand only on walk surfaces ≤40° [P].
   The terrain shader paints >40° triangles in face material from the collider's normal; the Rim keeps its unique style (CF-28). Kits are authored by family and audited (test 3).
3. Flat wall tops wider than 0.8 m get a broken silhouette (crenels, ridge, rubble) so they never read as floor [P]. Wall-walks count as walk surfaces.
4. **Step** 0.5 m [P] onto a walk surface. Built risers ≤0.3 m.
5. **Drops.** From below, a wall surface is a wall. At an edge, the controller casts straight down from your next position to the first walk surface, passing through wall.
   If it is ≤3.0 m below your feet [P] you drop onto it; otherwise the ledge stop holds you at the lip. Dodges cast ahead too (0.21 m per frame at 30 fps).
   So a 2 m bank is stepped off, but a long 41° slope stops you at the top. **No fall damage.** T15 r18's ledge shortcut ends must be ≤3.0 m.
6. **No traversal tools (OD16, D-012):** no jump, climb, sprint or swim. Ladders climb when walked into, and every ladder is real.
   Why: jumps and climbs make ledges and faces into questions only markers could answer (P1/NN3), a jump would be a second answer to ground moves (§3), and there is no seventh button (T7 F2). Walking-only feel is a Stage 7 question.
7. **Water:** ≤0.5 m full speed · 0.5-0.9 m 1.5 m/s · >0.9 m a wall. The shader turns deep exactly at 0.9 m.
8. **Reach rule:** every walk surface the body fits on (a 0.8 m disc) must be reachable from Kettlehill on the walk graph, with a way back. Otherwise connect it or make it wall
   (terrain: push its vertices past 40°; built: as r3). This covers islands, butte and stack tops, and ledges. Post-reach objects and the backdrop are exempt.
   A **clean-up pass** (in scope) relaxes lone face triangles and converts or ramps enclosed patches (Critic's B1 sample: about 115 and 30 per km²).

## 2 · Stats, flask, crack (CF-8, CF-12)
9. **Health** 100 + 2/sliver (×50) + 50 Elder = 250. **Stamina** likewise with beads = 250 [A]. Body 0.4 m, eye 1.6 m.
10. Health returns only from sips (50 over 1.0 s) and camp. Stamina regains +40/s after 0.6 s unspent (canon). It pauses while you guard; after hitting 0 the delay is 1.2 s [P].
11. **Costs:** strike 10, heavy 25 (canon) · dodge 20 (Sickles 10) · guard 0.5× the hit (Sickles 1.0×, Catch 0).
    **Guard break** (cost > stamina): stamina 0, 50% of the hit, 0.8 s stagger. Hit stun 0.3 s; a Maul heavy ignores it [P].
12. **Flask** = 3 + tins (≤3) − crack (≤1), max 6. Hives give +1 sip up to capacity (canon).
13. **Capacity arrives empty (CF-12):** slivers, tins and Elders add empty capacity that camp fills. Beads fill by normal stamina regen.
14. **Crack mend** (replaces T15 r14; CF-8 per D-014: **mend walk ≥ death depth**):
    - **W(p)** = shortest walk to daylight from your position p at 3.0 m/s, over the rooms and links you have reached, with the shortcuts and ways up open *now*. It is Dijkstra on the baked room graph,
      plus your in-room walk to the nearest doorway, and 0 outdoors.
    - At death, **W_d** = W(death spot) at that moment. A later death while cracked keeps the larger value.
    - **Depth D** = min(W_d, W_deep), where W_deep is the largest current W of any room you have reached in the interior where you died. **Climb R** = D.
      A mend also needs ≥5 min of moving time below the sky line this trip.
    - **Climb clock C:** below the sky line, C is 0 wherever W(p) ≥ D. From the moment you leave such a spot, it adds moving time (metres ÷ 3.0 m/s) up to the portal. Standing adds nothing.
      C, the 5-min count and the trip's "reached depth" flag all reset at daylight.
    - **Mend** when you step into daylight alive having stood at a spot with W(p) ≥ D this trip, with C ≥ R and ≥5 min moving, or on a yield (canon).
    - **Sealing:** once all three hold, the cracked pip shows a faint glow along the crack, and stepping into daylight mends it. Going back to depth ≥ D restarts the climb, and the glow fades.
      Sealing uses only your own movement and rooms you have reached, so it reveals nothing about the world.
    - **Cheapest legitimate mend:** go back to any reached spot at least D deep and walk out. If a new shortcut makes the way out shorter than D, make up the rest by walking anywhere below the sky line.
      Circling in a safe room counts: it is moving time below the sky line, which D-014 accepts.
15. **Proof by running the clock** (`scratchpad/t25/mend4.py`, a search over walks on the Critic's spine toy with the way-up variant, circling allowed). Its printed results:
    - **1,220 cases, unmendable: 0, mendable only with circling: 0.**
    - *Outdoor death:* D = R = 0; the cheapest mend is 5 min underground.
    - *Lair death with the way up open:* W_d = 2, so D = R = 2; the cheapest mend is 5 min (down 2, 1 min moving in the fight, up 2).
    - *Case 1:* W_d = 17. Opening shortcut 36 makes every reached room ≤14 min from daylight, so D = R = 14, and the 11-min climb (push 2 + ladder 9) does not mend.
      The cheapest mend trip is 17 + 2 + 9 + 3 min of circling = 31 min, against a 45-min walk-up.
    - *Case 2:* W_d = 18. With all shortcuts open, D = R = 16 (the deepest reached room).
    - **By construction** R = min(W_d, W_deep), so it is never below W(death spot) now. The residue is that death can save up to min(W_d, push + exit) minutes, priced at one sip. Test 7 checks that price.

## 3 · Exactly one answer (CF-10, CF-23 player side)
16. **Constants:** walk 3.0 m/s · commit 0.3 s [P] · dodge 2.5 m / 0.4 s, i-frames 0.3 s · **recovery 0.3 s blocks only a re-dodge** (cycle 0.7 s), so the Sickles' free strike stands.
    No stick input = backstep. **Guard is up the frame you press it**, so Catch keeps its 0.2 s. Guard arc ±60° [P].
17. **Commit:** an attack tracks you until 0.3 s before impact, then freezes.
18. **Conventions:** "N m" = full width or diameter. **Edge e** = distance from the committed aim to the nearest point outside the area. **Dwell d** = longest time any point stays inside.
19. **Kinds, exhaustive** (body 0.4, margin 0.2) [A]:

| e | d ≤ 0.1 s | 0.1 < d < 0.4 s | d ≥ 0.4 s |
|---|---|---|---|
| < 0.7 m | invalid: walking escapes (0.9 − 0.4 + 0.2) | invalid | invalid |
| 0.7-1.25 m | dodge-move | dodge-move out the near side (i-frames end 1.875 m out; − 0.6 → 1.25); window 0.3 s | dodge-move |
| 1.25-2.6 m | dodge-move: i-frames, window 0.3 − d ≥ 0.2 s | forbidden | forbidden |
| ≥ 2.6 m | dodge-move: i-frames | forbidden | **guard-move**: D\* = 0.9 + 1.875 = 2.775; 2.775 − 0.4 + 0.2 → 2.6 |
| no area, ≥0.8 s | **opening**: punish | | |

    A guarded dodge-move breaks the guard for full damage (Brace, Set: 50%).
20. **Chains [A]:** dodge-move impacts ≥0.7 s apart · a guard-move ≥0.4 s after a dodge-move's impact (the dash must end) · a dodge-move ≥0.3 s after a guard-move's dwell ends.
21. **Reach:** a move starts only with you within start range S, and must be able to reach anywhere within S + E(tell − 0.3). E(t) = 3.0t + 1.3⌈t/0.7⌉ (upper bound) = 5.3 / 4.82 / 2.92 m at G1/G5/G10 [A].
    A giant-centred guard-move needs a radius ≥ S + E + 2.6.
22. One walk and one dodge for all families: traits change price, never kind (r24).

## 4 · Weapon families (CF-17)
Damage and cycle are canon; old ×1.5. Reach = your centre to the nearest hurtbox surface. Hit frame = input to impact [P]. Opening = hits in a 0.8 s opening at own reach [A].

| Family | Reach / arc / hit frame | Opening | Strength | Drawback |
|---|---|---|---|---|
| **Staff** 10/18, 0.50 s | 2.6 m / 60° / 0.15 s | 2 → 20 | cancel any swing on any frame | lowest damage (20 DPS) |
| **Hookblade** 14/20, 0.55 s | 2.0 m / 90° / 0.20 s | 2 → 28 | *Catch* (full 0.2 s) | shortest reach: from 4 m its first hit (0.87 s) misses the opening |
| **Maul** 30/60, 1.2 s | 2.8 m / 120° / 0.60 s | 1 → 30 | *Brace*; heavy can't be interrupted | no cancel for the first 0.6 s |
| **Pike** 16/28, 0.65 s | 3.5 m / 20° / **0.40 s** | **1 → 16** | least walking to punish (from 4 m, 0.17 s); *Set* | slowest to land: **least damage per opening vs giants**; no cancel before the hit; dead inside 1.5 m |
| **Sickles** 2×8/24, 0.65 s | 2.4 m / 140° / 0.12 s | 2 → 32 | 10-stamina dodge; free strike ≤0.3 s after one | guard costs 1.0×: one G10 guard-move takes 94 of 100 stamina |

## 5 · Lock, camera, touch (CF-4)
23. **The seen test** is shared by Use and the lock: the thing is on screen, at least 3 of 5 eye rays to it are unoccluded, and at those points rendered light (scene, Lantern or own glow) is ≥0.25 with fog ≤0.5 [P].
    **Lock:** the awake hostile nearest centre, within 15 m and ±30°, that passes the seen test. Ticks and camera pull act only while it passes. The lock drops after 0.5 s of failing, beyond 15 m, or after 1 s at more than 45° off centre.
    **Nothing unseen reaches the camera or HUD** (OD19). Lairs must light giants to ≥0.25, or give them a glow (Stage 5).
24. **Yaw.** On touch, while you guard, strike or dodge, the camera holds the target within ±10° (≤360°/s). Otherwise drag is yours; an optional assist pulls at 90°/s 0.5 s after a drag [P].
    Desktop: the mouse owns yaw. Pitch is held at 0° within 6 m (canon).
25. **Touch timing.** Dodge, Guard and Use fire on touch-down. **Strike fires on release** (canon, engine): a release before 0.4 s gives a strike, at 0.4 s or later a heavy. This adds the tap's length (~0.1 s, UNVERIFIED) to strike latency.
    Sip and Pack fire on release over the button. Guard holds until the thumb lifts. No roll-over.
26. **Edges.** Touches starting in the outer 24 dp of the safe area are ignored (thumb dead zone: a Duel Box measure). On `popstate`, a history guard opens the Pack.
    Safari's swipe firing `popstate` and Chromium keeping a re-push without user activation are both UNVERIFIED. The net holds anyway: `pagehide` opens the Pack, and saves lose ≤15 s. Check on iPhone and Android before Stage 6.
27. **Menus.** The **Pack** (top-right; Tab or Esc) pauses the game: weapon, Make camp, Spyglass, Settings, Save code, Resume. On desktop, Resume takes a click; on `pointerlockerror` the Pack stays open.
    **Camp:** shared rack (max 10), Sleep (night), Save code. **Weapons swap only at camp.** Spyglass 2× = 35.3° vertical [A]; hold C on desktop.
28. **Use (D-010):** seen test, ≤2 m, middle 50% of the width. Finds, rack, hive comb, a shortcut's deep side; never doorways. Slivers and beads are picked up within 1.0 m [P].

## 6 · HUD
All HUD art is in the 480-px render, top-left, at least 24 dp inside the safe area:
- **Health:** 1 render px per hp, 4 px tall, from 100 to 250 px (52% of the width) [A]. New capacity shows as empty until camp.
- **Stamina:** 1 px per point, 3 px tall.
- **Flask:** one 5×7 pip per slot: full, empty, cracked or sealing (r14).
- **Centre dot:** 1 px.
- **Lock:** two 3-px ticks, only while the target is seen.
- **Hit:** a 0.3 s red edge flash on the hit side; below 25% health, desaturation and a heartbeat.
- **Find:** the item held up for 1.5 s, its name shown once.

Bars fade after 4 s at full. **Never in the play HUD:** digits, a map, a compass, a clock, enemy or giant health, tallies. Phones add the 6 buttons (35% alpha) and the stick while touched.

## 7 · Day and night (CF-26)
By day, sentries hold posts and honour guards stand by their giant (54/31/15 [A]): you see fights first and choose them. At night, beasts double and roam (70/20/10) and the Lantern shows 8 m: fights choose you. So night is for going under, sleeping at camp, or crossing for the risk. The sky and the packs' sound say so, not an icon.

## 8 · For the world loop (T16 tells against r19-21)
| Move | Verdict |
|---|---|
| Saltback ring-roll (4 m, e 2.0) | valid only with a ≤0.1 s leading-edge hitbox; whole-ball dwell is forbidden (**v1 r20 was wrong**) |
| Hushpaw swipes, Barrowhorn sweep, Hedgemother rake | short dwell = dodge-moves: re-label, or sustain ≥0.4 s with e ≥ 2.6 |
| Hushpaw trunk shake, Bellows belly-flop, Simmer steam burst (6-7 m) | guard-moves only if aimed at you and held ≥0.4 s |
| Hullbearer spin 7 m, Eldertread quake 10 m (giant-centred) | fail r21 (Eldertread at S = 4 needs 19 m) |
| A single quake shock | dwell ≈0, so a dodge-move unless it shakes ≥0.4 s |
| Bellows ring, Sootmane bite, tongues, beaks, pincers | need ≥1.4 m width or a filled area |
| Mist pounce, burrow-burst | still break T15 r27 (Saltback's plate shed passes ✓) |

## Tests the Builder can run (each can fail)
1. **Escape Bench** (open ground and lair graybox). Strategies: walking in 16 directions, plus dodges in 8 directions and the backstep at every frame from tell start to 0.5 s after impact.
   Up to ⌈tell/0.7⌉+1 dodges, mixed with walking. Guard from any frame. 5 starts within S. Chains run as sequences.
   - *Dodge-move passes* if every guard-only or walk-only run is hit and one direction has a contiguous 0.2 s of 0-damage starts.
   - *Guard-move passes* if guarding takes 0 health and every walk or dodge run is hit. Anything else is rejected.
   - *Fixtures:* must reject a 4.8 m disc with 0.3 s dwell, a 0.3 m tongue and a giant-centred 7 m spin. Must accept a 2.0 m and a 6 m disc, each with 0.5 s dwell. Any misjudged fixture fails the bench.
2. **Reach audit:** forward and reverse flood fill. It must flag planted fixtures (a 1 m² ledge 4 m up, a grass butte top, an island in 1.0 m water) and show 0 flags on a cleaned region.
3. **Looks = physics:** for terrain, (slope >40°) = (face or Rim material) on every triangle. For kits, family tag = material, and walk faces ≤40°. Fixtures that must fail: a 41° shader threshold, a mis-tagged roof.
4. **Controller:** steps of 0.49 / 0.51 m climb / block. Edges of 2.9 / 3.1 / 5 m at walk and dodge speed (30 fps) drop / stop / stop, and a 20 m slope at 41° stops you at its top.
   Water of 0.89 / 0.91 m enters / blocks. Speed 3.0 ± 0.05 m/s on 0/20/40°. Dodge 2.50 ± 0.05 m with 0.30 s i-frames; a re-dodge is refused before 0.7 s, a strike allowed at 0.45 s.
5. **Capacity:** sliver 60/100 → 60/102; tin 1/3 → 1/4; Elder max +50; camp fills all. Fails if a current value rises before camp.
6. **Mend** (graybox, 4 shortcuts, way up).
   - (a) Idle 30 min in the doorway: still cracked.
   - (b) Open a *new* shortcut after the deep stand and climb out with C < R: still cracked (case 1).
   - (c) Circle until C ≥ R: the pip shows sealing, and the crack mends at daylight.
   - (d) W_d above the final W_deep, all shortcuts open: mendable (case 2).
   - (e) **A clock simulation over walks** (as in `mend4.py`) for every death room × death state × later state: 0 unmendable cases.
   - (f) An outdoor death mends after a 5-min underground walk, with no circling.
   - (g) A lair death after the way up opens mends on a normal retry and climb out.
7. **Walk-up vs deliberate death** (T15 test 6).
   - *Setup:* 30 volunteers. Each first plays a tutorial run in which they die once, see the crack and mend it, so the later choice is informed.
   - *Then:* a Deep Box at canon depth, W = 15 min. They arrive with 0 sips and 40% health. An unexplored door ahead leads in 2 min to a shortcut they can open, so pushing on exercises the clock.
   - *Deliberate* = self-report yes ("Did you let yourself die to get back faster?") **or** a pre-registered log signature: a death at 0 sips with no Guard or Dodge input in its last 5 s.
   - **Pass:** ≥7/30 walk up and ≤5/30 deliberate.
   - *Error rates* (`t25/binom4.py`): a true 30% walk-up with 10% deliberate passes 78.8% (joint false-fail 21.2%).
     False-pass is 61.6% at a true 25% walk-up, 14.6% at 15%, and 7.4% at 30% deliberate.
     n = 30 can't tell 30% from 25%. It does reject a collapse in walk-ups and a deliberate-death habit.
8. **Lock:** a target circling at 90°/s at 4 m stays within ±10° while you guard. Neither a hostile 5 m behind a wall nor an unlit, non-glowing one 10 m away gets ticks or moves the camera in any frame.
9. **Weapons:** Pike at 1.4 / 1.6 / 3.4 / 3.6 m: 0 / hit / hit / 0. Reaches within ±0.05 m, hit frames within ±1 frame. In a scripted 0.8 s opening the hit counts are 2/2/1/1/2. The Duel Box also logs the hurtbox distance when openings start (Pike claim, N-1).
10. **Edges:** a touch 10 dp from the edge does nothing; `history.back()` opens the Pack; a Strike release at 0.39 s is a strike and at 0.41 s a heavy. The swipe check is manual.
11. **HUD:** in 20 play states (no Pack), OCR of the separately rendered HUD layer finds only §6 elements and no digit. Buttons sit ≥24 dp inside the safe area with no overlap at 16:9, 19.5:9 and 2.56:1.

## Changes from v1
**M-1** mend via D, R, clock C (r14-15; tests 6b/d/e) · **M-2** lock uses the seen test (r23; test 8) · **S-1/N-4** surface families, drop cast, horizontal speed (r1-5) ·
**S-2/N-8** kits in scope, reshape fixed, body-sized floor, clean-up pass, Rim exempt (r2-3, r8; test 3) · **S-3** Strike on release (r25) · **S-4** no guard raise, recovery = re-dodge only, chains (r16, r20) ·
**S-5/N-1** whole-tell bench in the lair, fixtures fixed, exhaustive table, lane edge 2.2 → 1.25 m · **S-6** Pike hit-frame drawback, hurtbox reach · **S-7** Eldertread diameter, Saltback roll (§8) · **S-8** OD16 (r6) ·
**S-9** test 7 at n = 30, HUD-layer OCR · **N-2/3/5/6/7** outdoor mend, `pointerlockerror`, no Lantern row, assist setting, edge fixtures · **N-9** trimmed.

## Changes in loop 2
- **M-1R** r14: R = D, plus ≥5 min of moving time below the sky line. W_deep is limited to reached rooms in the interior where you died. W is measured at your position, and the clock runs until the portal (N-3). C resets at daylight (N-2). Tests 6(e) (clock simulation), 6(f) and 6(g). Proof in `t25/mend4.py`: 1,220 cases, 0 unmendable.
- **S-1** Test 7 at W = 15, with a shortcut opened after the stand, informed testers, deliberate = self-report OR a log signature, and n = 30 with a ≥7 bar (error rates stated). CF-8 stated as D-014's "mend walk ≥ death depth".
- **S-2** Sealing pip state; the cheapest mend is named; circling is accepted (D-014). W uses only reached rooms, so sealing reveals nothing.
- **S-3** Evidence now cites only printed script output: v1/v2's "915, 0 violations" and "34 vs 45" are replaced by mend4.py's 1,220/0 and 31 vs 45.
- **N-1** Pike hurtbox-distance logging (test 9). **N-4** Lairs must light giants (r23).

```
HANDOFF
task:     #25 Player design v3 (fix loop 2 of 2)
from:     Designer  ->  to: Critic
status:   ready-for-review
files:    pitches/T20-player-v2.md (edited in place)
summary:  M-1R: the Critic's r14 edit applied (R = D + ≥5 min moving below; W_deep = reached rooms in the death interior); W at your position, clock runs to the portal, resets at daylight.
          A clock simulation over walks gives 1,220 cases, 0 unmendable, 0 needing circling; outdoor and lair deaths mend in 5 min. Sealing pip; circling accepted (D-014).
          Test 7: W = 15, mid-trip shortcut, informed testers, self-report OR log signature; ≥7/30 passes a true 30% at 78.8%, false-pass 61.6% at 25%.
evidence: reviews/T24-player-v2.md; /tmp/claude-0/s/785060226499/scratchpad/t25/mend4.py, binom4.py (numbers quoted exactly as printed). All [P]/[A]; nothing measured.
open:     none for the owner. Director: n = 30 can't tell a 30% from a 25% walk-up rate; accept that, or recruit more volunteers (no spending).
```
