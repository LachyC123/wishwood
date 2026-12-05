# T15 · Core loop v2 (fix loop 2 of 2) · B base + A's safe-on-pickup finds, Lantern, Spyglass

Designer · 2026-12-05 · Fixes `reviews/T14-coreloop-merge.md`. Follows OD16-18 and the OD9 STRICT default. **[P]** = proposal. **[A]** = my arithmetic from [P]. Nothing here is measured.

**Hook.** Whatever you find is yours the moment you pick it up. Whatever you spend in the deep stays spent until you climb back to the sky.

## How it plays
1. You make camp at a gully mouth: rack the Staff, take the Pike, and the flask fills to 3. Then you go down.
2. Below the sky line every sip counts. A sentry raises its arm to eye level. You guard, it staggers, and you punish.
3. An hour in, 32 min from daylight (D3, R1), you pick up an old Maul. It is saved that frame.
4. You have 1 sip left and 9 min of shortcuts back up. If you die, the next trip starts a sip short. If you walk up, it costs you 9 min.
5. You reach Saltback, spend that sip, and step back out with 30 health. She resets and you don't. A 2-min way up has opened, so you climb, camp, and return full.

**Loop.** 30 s: read a tell and answer it. 5 min: a room cluster with a find, a shortcut or a sliver. 1 h: camp, descend, 1-2 finds, maybe a lair. Target 70/20/10 explore/fight/giant [P], measured (test 8).

## A · Lines, depth, finds
1. **The sky line is the scene boundary** (T1 F4). The outdoor scene is daylight and sits above it. Interiors sit below it.
2. An entrance is a portal between scenes. A hole you walk down into has its portal at the rim.
3. Interiors open to the sky only at their entrances. So there is no sinkhole floor, shaft or camp spot below the sky line (S-7). Skylit shafts wait for Stage 4.
4. **Band** = the shortest walk at 3 m/s [P] to the nearest portal, **with every shortcut and way up closed**, baked once. D1 0-10 min · D2 10-25 · D3 25-45 · D4 45+ [P].
5. **Ring:** R0 = the 3 regions nearest Kettlehill, R1 = the next 4, R2 = the farthest 3 [P]. No interior crosses a region border. **Tier T = D + R.**

| T | Class (16 finds [A]) | R0 | R1 | R2 |
|---|---|---|---|---|
| 1-2 | Lantern, Spyglass | D1-D2 | outdoors | — |
| 3 | made weapons (4) | D3 | D2 | D1 |
| 4 | old weapons (×1.5, 4) | D4 | D3 | D2 |
| 5 | tea tins (+1 sip, 3) | — | D4 | D3 |
| 6 | old Staff, Elder Heartwood (+50 hp), Elder Windbone (+50 stamina) | — | — | D4 |

6. Inside one interior, class only rises with D (P2 ✓). The same D is richer farther out ✓. T6 is only at R2 D4 (S-8).
7. **Small pickups (S-8):** 50 Heartwood slivers (+2 hp) and 50 Windbone beads (+2 stamina) [P]. 80 go in interiors by room, at 1 per 12/10/8/6 min of first-time route in D1/D2/D3/D4 [P], which means 8-16 h of interior route [A]. The other 20 go outdoors in R1-R2 by the scatter rule. Placement uses no find or lair input. There are no numbers on screen. Bars just get longer (P3).
8. Audit: flag any find more than 15 min [P] from daylight with its shortcuts open.

## B · Attrition, death, retries (M-1, M-2)
9. Only camp raises health or sips. Camp is outdoors only. Hives (outdoors, 1 comb per dawn) give +1 sip without resetting the deep (N-4).
10. **"Carried in" (OD18)** = the flask as it is at each threshold crossing. Nothing is stored, so nothing can be restored.
11. **A living retry:** step back out over the chamber threshold at any time. The giant resets to full. **You get back nothing**: no health, no sips.
12. **There is no waking below the sky line**, since 0 health can't be restored there. Every death wakes you at your last camp (Kettlehill if you have none).
13. **Death cracks the flask:** −1 sip of capacity [P] for the next trip. You can have at most 1 crack, so the setback is fixed (T10 F4). Finds, doors, shortcuts, lairs and yields are never lost (OD16).
14. The crack mends when you walk up alive to a camp after ≥5 min [P] below the sky line, or when you win a yield.
15. **The way up (post-reach):** the first time you stand in a lair chamber, a climb ≤2 min long [P] with no keepers opens from the threshold to a new doorway on the surface. That doorway obeys rules 34-35 and exists only after the reach. After the yield, the giant widens it into her way out (N-2).

| At the threshold with 0 sips | Walk up alive | Die |
|---|---|---|
| Time to the next attempt | 4 min | 2 min |
| Next attempt carries | 3 sips | 2 sips (cracked) |

Beat 4: walking up costs 9 min, and dying costs a sip until your next walk-up. Death always costs something walking up doesn't. Test 6 checks whether it costs enough.

16. Re-forming: deep-keepers on any camp or death. Beasts and field sentries at dawn. Unbeaten giants are full after any reset.
17. **Giving up the chase (S-3):** sentries and keepers stop 20 m [P] from their post. Beasts stop after 30 s of chase, or 5 s out of their sight [P]. Giants never leave the chamber. An enemy that gives up keeps its damage until it re-forms. **Ending a fight never heals you.**
18. **Shortcuts (S-6):** every 10-15 min [P] of first-time route below D1 ends in a one-way shortcut ≤1 min long [P]. The deep end is a mechanism (a ladder you kick down, a bar). The shallow end is always inside the same interior and built from its ordinary wall kit (a rubble face or a high ledge), with no door, seam or light. It is never on an outdoor face.
19. A day is 36 min (24 day, 12 night) [P]. Night doubles the beast count, the same count on every device. Interiors ignore the clock.

## C · Combat (OD2, OD3, OD8)
20. **Stamina:** 100 base, +40/s after 0.6 s idle. A strike costs 10 and a heavy 25. **Sips:** 3 + tins (max 6), each heals 50 over a 1.0 s drink at walk speed. A hit cancels the drink and the sip is spent [P].
21. **Families** (strike/heavy damage, strike cycle) [P]: Staff 10/18, 0.50 s · Hookblade 14/20, 0.55 s · Maul 30/60, 1.2 s · Pike 16/28 at 3.5 m, 0.65 s · Sickles 2×8/24, 0.65 s. Made weapons deal ≈25 DPS vs the Staff's 20. Old weapons deal ≈37 [A].
22. **Dodge (S-5):** 2.5 m over 0.4 s, i-frames for the first 0.3 s, 20 stamina, for the Staff, Hookblade, Maul and Pike. The Sickles dodge 3.0 m with the same i-frames for 10 stamina, and a strike ≤0.3 s after the dodge is free. The Pike's 1.5 m step is cut.
23. **Exactly one answer:** every giant move is one kind, and its answer is the only verb that takes **0** health damage.
    - **Dodge-move:** a 2.5 m dodge clears it if started in a window ≥0.2 s wide [P]. Guarding it breaks your guard: full damage.
    - **Guard-move:** it lasts ≥0.6 s or is ≥4 m wide [P], so no dodge clears it. Guarding takes 0 health and costs stamina equal to half its damage.
    - **Opening:** harmless, ≥0.8 s [P]. Punish it.
24. **Traits change the price, never the answer.** Hookblade *Catch*: guard ≤0.2 s before a guard-move lands costs 0 stamina and staggers 1 s. Maul *Brace*: guarding a dodge-move takes 50%, not 100%. Pike *Set*: a charge into your guard takes your heavy damage, and you still take 50%.
25. Saltback [A]: her roll is a 4 m ball [P], so from its centre you need 2.0 + 0.4 m (body) = 2.4 m ≤ 2.5 ✓, a dodge-move. Her plate shed is an 8 m spray over 0.8 s [P], a guard-move. Her uncurl is an opening.
26. **No key, no clang (S-4).** Every hit deals its listed damage, with the same spark and thud. Plates **flake every 5% of HP** [P] (a shader threshold on one wear mask per giant) and crack and shed at 25/50/75%.
27. **Tells:** while the target is ≤6 m, lock holds pitch at 0°. A moving part stays in the eye band (eye height ±0.6 m) within ±25° of centre until 0.5 s before impact, with a sound ≥0.5 s ahead. Giant collision keeps you ≥2.0 m from tell bones, where the band fits even at 2.56:1 (T14). The tool checks 2.0/3.5/6 m at 19.5:9 and at 2.56:1 (N-2).
28. **Giants:** rank G1-G10 by lair distance. Lair band never falls as rank rises (G1-3 D2-D3, G4-7 D3-D4, G8-10 D4). HP = 300+100·rank, hit = 34+6·rank, tell = 1.24−0.04·rank s [P].

| Giant | HP | Hit | Tell | Staff jabs: kill / per flake | Maul overheads, made / old | Dies on hit # at 100 / 200 hp |
|---|---|---|---|---|---|---|
| G1 | 400 | 40 | 1.20 s | 40 / 2 | 7 / 5 | 3 / 5 |
| G5 | 800 | 64 | 1.04 s | 80 / 4 | 14 / 9 | 2 / 4 |
| G10 | 1300 | 94 | 0.84 s | 130 / 7 | 22 / 15 | 2 / 3 |

## D · AI and doorways (N-3, OD9 strict)
29. **All AI** (beasts, wildlife, sentries, giant loops) **navigates the terrain as it was before doorways were cut.** A steep face's AI collision is its smooth outer hull, so every alcove, crack and doorway is the same wall. No entrance data reaches AI code.
30. **Beasts never enter interiors.** A beaten beast flees on the player-to-beast bearing ±20° [P]. It despawns in the first frame it is ≥20 m [P] away **and** off-frustum, occluded or past the fog. If it can't get out of sight within 15 s, it cowers in place until you look away. It never vanishes in view, and it re-forms at dawn.
31. No sound, light, particle or AI state from an interior reaches the outdoor scene. Use never fires for doorways.
32. **Test:** run every flee, wander and loop path over 20 seeds, with doorways cut and uncut. Pass = identical paths.

## E · Clearance, CF-3 (S-1)
33. CF-3(a) is unchanged from T13. A post-reach object (way up, way out) connects only reached places and opens no route, sightline or pointer to an unreached one.
34. **Doorways** (≤3 m wide [P]) are cut only into **steep faces** (>60°, >2 m tall [P], natural or built) or into **drop edges** (hole rims).
35. **Aprons:** the foot of **every** steep face and drop edge gets a 3 m deep apron [P], clear of every collision footprint (trunks, rocks, cairns, sentries, waypoints). Canopy, ground cover and scree (no collision, ≤0.3 m [P]) are exempt. A doorway's 3 × 3 m clear box is inside its apron, so it looks like the foot of any face.
36. **Test:** in the densest region, sample 1,000 face-foot and edge points, doorways excluded, with a 3 × 3 m box facing out. Pass = ≥99% clear. Forest density is no longer capped. How much ground the aprons take is UNVERIFIED until Stage 3.

## F · Controls (OD10, OD12, landscape)
| Control | Phone | Desktop |
|---|---|---|
| Move / look | floating stick, left half / drag on the right half | WASD / mouse |
| Strike (tap) · heavy (hold ≥0.4 s) | 64 dp, bottom-right | LMB |
| Guard (hold) | 56 dp, above Strike | RMB |
| Dodge (toward the stick) | 56 dp, left of Strike | Space |
| Sip | 48 dp, top of the arc, ≥56 dp from Dodge, Guard and Use | Q |
| Use (≤2 m, on screen, lit; nearest to centre; hidden while locked) | 48 dp, above Guard | E |
| Pack (paused: gear, Make camp, Spyglass, settings, save code) | 48 dp, top-right | Tab |

37. Every control and the stick's spawn zone sit ≥24 dp inside the **safe area**. A touch that starts on a button never becomes look. There are no swipes and no chords (N-1).
38. Make camp: outdoors only, greyed while any enemy is chasing you (N-3), a 3 s kneel that a hit cancels. Camp has the weapon rack (the only swap), sleep to dawn (night only) and the save code.
39. **Lantern:** on below the sky line and at night. It raises the dark-view radius from 3 m to 8 m [P] and adds no outline, glint or sound.
40. **Spyglass:** 2× linear, re-rendered at 42° HFOV [A] (not cropped), with the same fog, LOD and light, and disabled while locked. On phone you open it from the Pack, aim with drag, and close it with the Pack (N-6).

## G · Saves (OD17)
41. **Discovery** is written at once. **Camp** (wake point, weapon, clock, crack). **Trip** snapshot every 15 s [P] and on each find. Two checksummed IndexedDB slots, never `unload`.
42. **Ledger:** health and sips are written on every change [P]. The per-event write cost on phones is UNVERIFIED.
43. **Death is saved the instant it happens (M-1):** in the frame health reaches 0, the save queues wake = camp, crack, trip ended, before the 2 s death animation [P]. A ledger at ≤0 also loads as a death. **A reload after a lethal hit is a death.**
44. **Reload mid-fight:** you return to where the enemy woke, with the ledger's exact health and sips. The enemy returns to its post at full health. A reload never heals you, and you lose the damage you dealt.
45. Home Screen card, `storage.persist()` and the save code (≤2 KB [P], UNVERIFIED) work as in T13.

**Pillars.** P1: no placement reads rewards. AI ignores doorways (29-32). The way up is post-reach. Shortcut ends look like plain walls. P2: T = D + R with a distinct T6, and the G1-G10 curve. P3: bars grow with no numbers. OD2, OD3, OD8, OD10, OD12, OD16-18.
**Cuts.** The threshold wake, every restore below the sky line, the clang, the Pike step, 20 relics (now 100 pieces + 2 Elders), 40 plate states (now 10 masks), beasts entering interiors, trunk spacing, and interior sky openings.
**Scope: upper M on the L baseline [A].** 30 weapon animations and 9 weapon models · 8 find and piece props + hive · 10 wear masks · 10 two-state way ups (N-2) · pre-cut AI bake, apron generator, band baker and audit, tell tool, dodge-window tool · crack state · 8-control touch map · 3-layer save, per-event ledger, save code.

**First prototype: the Duel Box, phone first.** A graybox lair with a G1/G5/G10 switch, a way up, a camp, the Staff and made and old Mauls, and the full touch map. Tests [P]:
1. ≥80% of tells answered by attempt 5.
2. Fewer than 1 unwanted dodge, sip or Pack per fight.
3. Is G1 spongy?
4. Touch latency vs the 0.2 s Catch window.
5. **Power wall:** after a G10 loss with the Staff, testers say "I need better gear", not "too hard".
6. With 0-1 sips, ≥30% of testers choose to walk up.
7. 10 mid-fight reloads give exact health, and every death sticks.
8. Later, **NN2 measure:** ≥50% of the first 5 h spent in never-visited cells, ≥50% of trips continuing past their first find, and the 70/20/10 split.

Second prototype: the band baker plus tests 32 and 36 on one graybox region.

## Changes from T13
M-2: threshold wake and all restores below the sky line cut; "carried in" defined (10-12). M-1: death = camp + 1-sip crack, saved instantly (12-14, 43). New post-reach way up (15). N-3/OD9: pre-cut AI, out-of-sight despawn, path test (29-32). S-1: aprons replace trunk spacing; test covers rocks and steep faces (34-36). S-3: per-event ledger, give-up rule, no heal (17, 42-44). S-4: clang cut, flakes, DPS, power-wall test, spongy test at G1. S-5: dodge per family, exactly-one-answer kinds, Saltback check (22-25). S-6: shallow ends inside interiors only, as plain walls (18). S-7: sky line = scene boundary (1-3). S-8: slivers and beads, T6, NN2 measure. Nits N-1 to N-7 fixed. N-8 and N-9 go to Stage 7 and Stage 4.

```
HANDOFF
task:     #15 Core loop v2 (fix loop 2 of 2)
from:     Designer  ->  to: Critic
status:   ready-for-review
files:    pitches/T15-coreloop-v2.md
summary:  OD18 literal: nothing is restored below the sky line, so every death wakes you at camp with a 1-sip crack, saved the instant health hits 0.
          A post-reach 2-min way up keeps lair retries short. AI navigates pre-cut terrain and beasts despawn only out of sight (OD9 strict).
          Aprons at every face replace trunk spacing. Exactly-one-answer dodge/guard kinds with numbers. Flakes replace the clang. Slivers + a T6 tier.
evidence: reviews/T14-coreloop-merge.md; bible/00-vision.md OD2-3, OD8-10, OD16-18; bible/01-pillars.md P1-P3; research/T1-tech.md F4,
          T10-coreloop.md F4, T7-phones.md F4-F5; pitches/T10-B-v3.md, T11-B.md test 5. All numbers are [P]/[A]; none are measured.
open:     (1) Owner: confirm OD9 STRICT (no incidental reveals), which this pitch assumes.
          (2) Owner, FYI: OD18 + "no health restored" means no respawn below the sky line, so the threshold respawn is gone. The 2-min way up replaces it.
```
