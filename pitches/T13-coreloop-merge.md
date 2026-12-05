# T13 · Core loop, merged (fix loop 1 of 2) · base B "Carry It Home" + A's death model, Lantern, Spyglass

Designer · 2026-12-05 · Status: ready-for-review · Per OD16/OD17. Fixes `reviews/T12-coreloop.md` B M-1, B M-2, A M-3, S-1 to S-8 (shared), CF-3, N-3.
**[P]** = proposal, tuned in playtest. **[A]** = my arithmetic (eye 1.6 m, 75° HFOV, 19.5:9, as the Critic assumed). Nothing is measured.

**Hook.** What you find is yours the moment you lift it; what the deep takes is your health, your sips and the walk back.

## How it plays, moment to moment
1. Under open sky at a gully mouth you make camp from the Pack: rack the Staff, take the Pike, sips full. Then you go down.
2. Below the sky line every sip counts. A sentry's arm drops to eye level; you guard, it staggers, you punish at reach.
3. An hour into a middle-ring brine cave, at a spot 32 min of route from daylight (D3), you lift an old Maul. It is saved already.
4. Two sips left. Press on toward the sound of something huge, or take your two shortcuts up (9 min) to camp, knowing the keepers you beat re-form?
5. You press on, reach Saltback's chamber and lose. You wake at its threshold with full health and the 2 sips you carried in. Go again, or go up.

## The loop
- **30 s, the exchange.** Read a tell, answer it (dodge, guard or punish), manage stamina. Outdoors: a view, a herd, a wild hive (T10 F5).
- **5 min, the pocket.** A room cluster or hillside: a pack or sentry, a shortcut, maybe a find. Then: push on with what you carry, or go up and camp.
- **1 h, the delve.** Camp at a mouth, pick the trip's weapon, go down through the bands, find 1-2 things, maybe a lair. Split ~70/20/10 explore/fight/giant [P] (NN2).

## Depth, rings and finds (P2 on both axes; fixes B M-1, B S-1, B S-4)
- **Daylight** = any ground with open sky overhead: all outdoors, plus the floor of any hole open to the sky. No sky openings are placed by rule (B's are cut). Any hole into an interior is a walkable entrance (P1), so it counts as daylight.
- **Band** = shortest walking time at 3 m/s [P] from the nearest daylight, over all entrances, **with every shortcut and giant's way-out closed**. Baked per walkable cell at generation and never recomputed, so opening a shortcut shortens your walk, never a find's band. D0 outdoors · D1 0-10 min · D2 10-25 · D3 25-45 · D4 45+ [P]. Example (beat 3): 32 min of route = D3 ✓; the 9 min walk up uses opened shortcuts and changes nothing.
- **Ring** = region distance from Kettlehill: R0 the 3 nearest regions, R1 the next 4, R2 the 3 farthest [P]. **Tier T = D + R** picks the class:

| T | Class | R0 | R1 | R2 |
|---|---|---|---|---|
| 1-2 | relics (10 Heartwood +10 health, 10 Windbone +10 stamina), Lantern, Spyglass | D1-D2 | outdoors, D1 | outdoors |
| 3 | made weapons (4 families) | D3 | D2 | D1 |
| 4+ | old weapons (×1.5 damage; 4 + old Staff), tea tins (+1 sip, 3) | D4 | D3-D4 | D2+ |

Classes never overlap inside one interior (R is constant), so a rarer find is never shallower than a commoner one (P2 reject) ✓; and the same depth is richer farther out ✓. 34 finds [A]. The R1/R2 landscape now holds relics (B S-1). The audit tool checks every find's cell and flags any find whose way back to daylight, shortcuts open, exceeds 15 min [P] (B S-7).
- **The sky line (attrition only; OD16).** Above it you can camp, sleep and take honeycomb from wild hives (scattered by the shared scatter rule, 1 comb per hive per day, +1 sip). Below it there is no camp and no refill of any kind. Banking, the satchel and the lair-threshold camp are cut.

## Combat and gear (OD3, OD2; B core kept)
- **Stamina** base 100, regen 40/s after 0.6 s idle; strike 10, heavy 25, dodge 20 (0.3 s i-frames, every family), a guarded hit costs half its damage [P]. Walking is free. **Sips:** 3 + tins (max 6), heal 50 over a 1.0 s drink at walk speed; a hit cancels it and spends the sip [P]. No passive regen.
- **Families** (dmg strike/heavy [P]): **Staff** 10/18, baseline · **Hookblade** 14/20, *Catch*: Guard pressed ≤0.2 s *before* impact costs 0 stamina and staggers 1 s · **Maul** 30/60, *Brace*: Guard blocks 50%, overhead can't be interrupted · **Pike** 16/28 at 3.5 m, *Set*: a charger hitting Guard takes heavy damage, dodge is a 1.5 m step (same i-frames) · **Sickles** 2×8/24, dodge costs 10, a strike ≤0.3 s after a dodge is free. Old = ×1.5. **Rule:** every giant move can be dodged with every family, and has at least one other answer, so no carried weapon leaves a move unanswerable (B S-3).
- **No weapon is a key (B S-3).** Every hit deals its listed damage to any plate; there is no armour value or immunity. Plates crack at 25/50/75% damage dealt (the only health readout). The "clang" (bounce, no hit stop) is a sound when one hit is <2% of the giant's HP [P]: the Staff clangs from G3 on, but still deals its 10.
- **Tells at punish range (B S-5, A S-1).** Level pitch shows 0.89-2.31 m at 2 m, 0.36-2.84 m at 3.5 m, -0.52-3.72 m at 6 m [A]. So: lock holds pitch at 0° while the target is ≤6 m (+15° max beyond) [P], and every giant tell has a moving part inside the **1.0-2.2 m eye band** and ±25° of centre from the tell's start until 0.5 s before impact, plus a sound ≥0.5 s ahead. Feet, shadow and floor cues are extras, never the only tell. The tell-height tool checks bones at 2, 3.5 and 6 m. Enemies are self-lit (seams, eye-shine), so tells read in the dark.
- **The ten giants (P2, OD8).** Rank G1-G10 by lair distance from Kettlehill; lairs are placed so lair band never falls as rank rises (G1-3 D2-D3, G4-7 D3-D4, G8-10 D4) [P]. HP = 300 + 100·rank, heavy hit = 34 + 6·rank, tell lead = 1.24 − 0.04·rank s [P]. Every stat rises with distance, so P2's reject rule can be checked on every axis.

| Giant | HP | Hit | Tell | Staff jabs | made / old Maul overheads | You die to hit #: 100 hp / 200 hp |
|---|---|---|---|---|---|---|
| G1 | 400 | 40 | 1.20 s | 40 | 7 / 5 | 3rd / 5th |
| G5 (Saltback) | 800 | 64 | 1.04 s | 80 | 14 / 9 | 2nd / 4th |
| G10 | 1300 | 94 | 0.84 s | 130 | 22 / 15 | 2nd / 3rd |

All [A] from [P]. G10 at 130 Staff jabs is meant to be a wall you read and then go find gear for; G1 at 40 must not feel spongy (test 3).

## Phone control map (B M-2, A M-3, CF-4 part); landscape only
| Control | Phone | Desktop |
|---|---|---|
| Move / look | floating stick, left half / drag anywhere on the right half that isn't a button | WASD / mouse |
| **Strike** (tap) · heavy (hold ≥0.4 s, release) | 64 dp, the thumb's rest spot, bottom-right | LMB |
| **Guard** (hold) | 56 dp, above Strike | RMB |
| **Dodge** (tap; toward stick, backstep if centred) | 56 dp, left of Strike | Space |
| **Sip** (tap) | 48 dp, top of the arc, a full 56 dp gap from Dodge; flask level drawn as liquid, no number | Q |
| **Use** | 48 dp above Guard, **only** when a target is ≤2 m, on screen and lit; **hidden while locked on** | E |
| **Pack** | 48 dp, top-right corner. Opens a paused Pack screen: weapon in hand, found gear, **Make camp**, **Spyglass**, settings, save code | Tab |

Make camp: outdoors only, greyed while locked on (the lock is on screen, so it detects nothing hidden; B N-2), 3 s kneel that a hit cancels. Camp screen: **weapon rack (the only swap)**, sleep to dawn (night only), save code, leave. Conflict rules: a touch that starts on a button never becomes look; no swipes and no chords anywhere; only Strike and Guard have holds; every control sits ≥24 dp from screen edges (Safari edge swipe, T7 F4); while Guard is held the lock turns the camera, so no look is needed. 8 touch controls, 9 actions [A]. Desktop Spyglass: hold C.

## Lantern and Spyglass (from A; lit + in-view, P1/OD9)
- **Lantern** (one, R0 D1-D2 [P]): always on below the sky line and at night; raises the dark-view radius from 3 m to 8 m [P] (fog-radius shader). It lights only what is in its line (the depth buffer already hides what's behind walls) and adds no outline, glint, prompt or sound to anything.
- **Spyglass** (one, R1 outdoors [P]): Pack → Spyglass, or hold C; disabled while locked on. A 2× [P] narrower field of the same render (same fog distance, LOD and light; no extra far detail loaded, unlike A's 4×, T7 F5). A 5 m giant at 500 m goes from ~3 to ~6 px [A]. No labels, outlines or lock. At night it sees only what is lit.

## Death, respawn, day and night
- **Finds are discovery:** written the instant you lift them and never lost. Doors, shortcuts, lairs reached and yields too.
- **Die in a reached lair chamber** → wake at its threshold, full health, sips = what you carried across the threshold this trip (no refill below the sky line). **Die anywhere else** → wake at your last camp (Kettlehill before the first one) exactly as if you had camped: full health and sips, deep-keepers re-form. So death never beats walking up. Cost: the walk back down through re-formed keepers. A second death costs nothing more.
- **Re-forming:** deep-keepers on any camp or death; beasts and field sentries at dawn; unbeaten giants are always full on any reset. Shortcuts: every 10-15 min [P] of first-time route below D1 ends in a one-way shortcut toward daylight that then works both ways.
- **Day/night** 36 min (24/12) [P]. Night: roaming beasts ×2, a design count that is the same on every device (N-1); wildlife and yielded giants sleep; the Lantern works outdoors. Dawn: hives refill. Interiors ignore the clock.

## Saves (3 layers; OD17)
1. **Discovery** (finds, doors, shortcuts, lairs, yields) written at once. 2. **Camp** (wake point, weapon, clock). 3. **Trip snapshot** every 15 s [P] and on each find or door. Two checksummed IndexedDB slots, written in turn (from A). `visibilitychange`/`pagehide` are a bonus; never `unload`.
- **Tab kill mid-fight (B S-2).** When an enemy wakes near you a snapshot is written, then a health-and-sips ledger every 5 s [P]. Reload during a fight = you resume at the pre-fight spot with the **ledger's** health and sips, the enemy back at its post. That equals walking away (always allowed), so a reload is never a free heal; at worst it forgives ≤5 s of damage [A]. An iOS kill is never a death. WebGL context loss: `preventDefault`, snapshot, restore.
- **Home Screen (OD17).** On iOS Safari outside standalone mode, after the first camp, one card shows the Share → Add to Home Screen steps (iOS can't prompt from script); Android uses `beforeinstallprompt`. At most once per 3 days, "never again" honoured [P]. `navigator.storage.persist()` asked at first camp.
- **Save code (OD17).** Camp screen and Pack → "Save code": layers 1-2 as copyable text with a checksum; "Load code" on the title screen. Size target ≤2 KB [P], UNVERIFIED until built. It is also the only backup if the build runs in a third-party iframe, where Safari may not persist storage (T10 F4). No accounts.

## Carry-forward resolved
- **CF-3 (a).** *That place* = the one reward, entrance or lair an object's position depends on. *Reached* = reward picked up, entrance threshold crossed, lair chamber stood in (A). Seeing it or winning the region doesn't count. A post-reach object may connect only reached places and **must not open a route, sightline or pointer to an unreached one** (B). Here: the lair wake point, lair shortcuts, the giant's way out (it opens only into her reached chamber).
- **CF-3 (b).** Box 3 m wide × 4 m deep, its back edge centred on the doorway (doorways ≤3 m wide [P]), cleared of the collision footprints of every scatter type: cairns, sentries, waypoints, trunks, rocks. Canopy and ground cover exempt. Trunk collision radius ≤0.4 m everywhere (wider counts as rock); trunk/rock spacing ≥4 m centre to centre [P]. **Test:** densest region, 1,000 random points at the foot of walkable faces away from doorways, box anchored the same way facing out ±15° (7 angles), trunks at 0.4 m; pass if ≥80% [P] have a clear box. The Critic simulated centred (42-62%) and mouth (90-100%) anchoring, not this face case: the expected value is UNVERIFIED until run.
- **N-3.** A beaten beast flees on the player-to-beast bearing ±20° [P], steering only around collision footprints. **A doorway is plain walkable ground to it:** if its path crosses one it runs in and keeps fleeing on the interior's walkable graph by the same rule. It despawns when >60 m away and out of view, and re-forms at dawn at its scatter point. No entrance data reaches the code. Test: flee paths enter doorway boxes at the same rate (±10%) as equal-area patches of open ground.

**Pillars served.** P1: band/ring/hive placement takes no reward input; Lantern/Spyglass/Use act only on what's lit and in view; CF-3, N-3. P2: T = D + R and the G1-G10 curve. P3: the bars grow longer with no numbers, and nothing tallies finds. OD2/OD3/OD8 combat; OD10/OD12 phone map; OD16/OD17.
**Cuts.** Banking and the satchel, the sky-opening rule, the lair-threshold camp, the refill-on-death-in-lair, honeycomb inside interiors, Hookline, claws and glide (Stage 4, N-5), A's coals, food pouch, bedroll, tiers II/III and decoy clearings, Spyglass 4×, consumable menus, mid-trip swaps.

**Scope: upper M on the shared L baseline [A from P counts].** 5 first-person weapon rigs × 6 animations = 30; 9 weapon models; 5 find props + hive; **40 plate states** (4 × 10 giants); beast trip and drag reactions, 2 × N beast types (N set in Stage 3; 8 at N = 4); camp prop, camp screen, Pack screen; 8-control touch layout; 3-layer save + combat ledger + 2-slot IndexedDB + save code + Home Screen card; band/ring baker and audit; tell-height tool; clearance test; flee test; Lantern shader; Spyglass FOV mode.

**First prototype: the Duel Box, phone first.** A 12 m graybox lair, graybox Saltback at G5 stats (4 moves, tells in the eye band), Staff, Maul and Sickles, the full touch map including Sip, Pack and Make camp, on desktop and a mid-range phone in landscape at minute 10+. Tests [P]: (1) ≥80% of tells answered correctly on phone by attempt 5; (2) fewer than 1 unwanted dodge, sip or Pack per fight; (3) does anyone call G1-level hits "spongy"? (4) measured touch latency vs the 0.2 s Catch window; (5) 10 reloads mid-fight: each resumes pre-fight with ledger health. Second: the band baker on one graybox interior, shortcuts open vs closed.

```
HANDOFF
task:     #13 Core loop merge (fix loop 1 of 2)
from:     Designer  ->  to: Critic
status:   ready-for-review
files:    pitches/T13-coreloop-merge.md
summary:  B base (5 families, camp-only swap, 20 relics, eye-band tells, 3-layer saves) + A's safe-on-pickup finds, Lantern, Spyglass (lit + in view).
          Bands = route time with shortcuts closed, baked; tier T = band + ring (both P2 axes); G1-G10 curve rises on every stat. Sky line = attrition only.
          Full 8-control phone map (Sip button, Pack → camp/swap/Spyglass); a combat ledger makes reloads equal walking away. Scope upper M.
evidence: reviews/T12-coreloop.md (B M-1/M-2, A M-3, S-1..S-8, check 4 geometry, CF-3/N-3); pitches/T11-A.md, T11-B.md; bible/00-vision.md OD2-3, OD8-10,
          OD12, OD16-17; bible/01-pillars.md P1-P3; research/T10-coreloop.md F3-F5; research/T7-phones.md F1, F4, F5. All numbers [P] or [A]; none measured.
open:     (1) Owner: OD16 read strictly, a lair retry gets no sip refill (you retry with the sips you carried in). OK, or allow a refill there?
```
