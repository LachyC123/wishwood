# T20 · Player design · "What You See Is Where You Stand"

Designer · 2026-12-05 · Stage 4, single pitch (autonomous, tight stance). Builds on `bible/00-02`, `pitches/T15-coreloop-v2.md` (canon),
`pitches/T16-world.md` (v1, giants only), D-010, D-011. **[P]** = proposal · **[A]** = my arithmetic from canon or [P] values. Nothing is measured.
Canon kept as is: walk 3.0 m/s, 65° vertical FOV, 36-min day, landscape phones, 6 touch buttons, Use always visible (D-010), no XP, no map.

**Hook.** If the ground looks like ground you can walk it, and if a giant's blow looks too wide to dodge, it is.

## How it plays
1. You leave the gully camp at 3 m/s over bracken. Where the bracken gives way to bare rock face is exactly where your feet stop.
2. You step off a 2 m ledge without a thought. At a 5 m drop your feet stop at the lip, so you walk round to the scree.
3. Saltback curls and rolls, tracking you, then commits 0.3 s before she lands. You dodge sideways out of her 4 m lane.
4. She sheds plates in a spray wider than any dodge. You hold Guard and the camera keeps her centred for you. Your stamina bar shrinks but your health does not.
5. You find a tea tin in the dark. A new, empty slot appears on your flask, and it stays empty until you climb into daylight and make camp.

**Pillars.** P1: the material shows where you can walk (r2), there is no jump or climb (r5), a reach audit allows no islands (r7), Use follows D-010 (r26), and the HUD has no markers (§6).
P2: the crack's price scales with depth (r14). The G1-G10 curve is untouched. P3: bars grow by exact pixels, with no numbers (§6). Vision: OD2 (gear only, §4), OD3 (one answer per move, §3), OD10/12 (§5),
OD16/18 (no restores below the sky line, r13), OD19 (r26).
**Cuts.** Jump, climbing (ladders only), sprint, swimming, fall damage, the Sickles' 3.0 m dodge, a lock button, swipes to switch target, rolling a thumb from one button onto the next,
gamepad, key remapping, numbers, compass, clock, enemy and giant health bars, and the idle-time crack mend.
**Scope: M [A].** Controller limits (slope, step, ledge stop, water, ladders) · combat state machine (5 families × strike/heavy/guard/dodge + traits) · lock camera ·
HUD in the 480-px render · Pack and camp screens · escape bench · reach audit · mend graph (Dijkstra on the baked room graph) · history guard.
**First prototype: the Escape Bench, then the Duel Box on a phone.** A headless bench that classifies each giant move (§3), with three good shapes and three must-fail fixtures.
Then the Duel Box with all 5 families, the lock camera and the HUD, in landscape on a mid-range phone.

## 1 · Body and ground (N-5)
1. **One ground speed: 3.0 m/s** on any walkable slope, uphill or downhill (D-011). There is **no sprint**. Guarding 1.5 m/s [P] · drinking 3.0 (canon) · a strike roots you for its cycle [P] ·
   ladders 1.0 m/s [P] · wading 0.5-0.9 m deep 1.5 m/s [P]. Why constant: band time = metres ÷ 3.0 is exact only if slope never changes speed [A].
2. **Walkable = triangle slope ≤40° [P].** Anything steeper is a wall from both sides. The terrain shader paints every >40° triangle in the region's *face* material and every ≤40° triangle in
   its *ground* material, from the same normal the collider uses. That makes "looks walkable" literal (P1). Face material is never used on walkable ground.
3. **Step 0.5 m [P].** Any rise up to 0.5 m is walked with no verb. Built stairs have risers ≤0.3 m. A rise over 0.5 m is a wall from below.
4. **Ledge stop at 3.0 m [P].** You can walk or dodge off any edge up to 3.0 m with no damage. At a higher edge the controller stops you like a kerb. So falls never hurt and never kill, and
   **there is no fall damage.** A one-way route is a drop of 0.5-3.0 m, so T15 r18's "high ledge" shortcut ends must be ≤3.0 m.
5. **No jump, no climb (decision).** (a) P1: what you can walk is something you read from the ground (material, a knee-high step, a drop you can see the bottom of). A jump makes every ledge
   a skill question ("can I make it?"), and climbing makes every face a question that only holds or paint could answer, and those are markers (NN3). (b) CF-10: a jump would be a second
   0-damage answer to every ground move. (c) T7 F2: there is no seventh button. Every ladder is climbable (walk into it) and there are no fake ladders.
6. **Water:** up to 0.5 m deep is full speed, 0.5-0.9 m is 1.5 m/s, and deeper than 0.9 m is a wall. The water shader switches to its deep colour at exactly 0.9 m. There is no swimming.
7. **Reach audit, no islands:** every upward surface ≤40° with area ≥9 m² [P] inside the bounds must be reachable from Kettlehill **and** able to return there on the walk graph (steps ≤0.5 m,
   drops ≤3.0 m, water ≤0.9 m, ladders, portals). Otherwise it must be reshaped (peaked top or face material) or connected. This covers islands, butte tops, sea stacks and the Sky Bridge (CF-21).
   Exempt: post-reach objects (P1) and the backdrop beyond the Rim. Body radius 0.4 m (T15), eye height 1.6 m (engine).

## 2 · Stats, flask, crack (CF-8, CF-12)
8. **Health** 100 · +2 per Heartwood sliver (×50) · +50 Elder Heartwood → **250 max [A]**. Nothing regenerates it anywhere. A sip heals 50 over 1.0 s (canon).
9. **Stamina** 100 · +2 per Windbone bead (×50) · +50 Elder Windbone → **250 [A]**. Regains +40/s after 0.6 s without spending (canon). Regen pauses while Guard is held [P].
   At 0 stamina the delay is 1.2 s [P].
10. **Costs:** strike 10 · heavy 25 (canon) · dodge 20 (Sickles 10) · guard = 0.5 × the hit's damage (Sickles 1.0×, Hookblade Catch 0). **Guard break** (the cost is more than your stamina):
    stamina drops to 0, you take 50% of the hit and you are staggered for 0.8 s [P]. Hit stun is 0.3 s [P]. A Maul heavy ignores it.
11. **Flask** = 3 + tins (≤3) − crack (≤1). Max 6. Hives give +1 sip up to capacity (canon).
12. **Capacity only (CF-12):** a sliver raises max health by 2 and leaves current health alone. A tin adds an *empty* slot. An Elder adds 50 empty. Camp fills everything.
    Stamina pieces fill by normal regen, because stamina is neither health nor sips and canon r20 regenerates it everywhere.
13. **Crack mend (CF-8), replacing T15 r14's "≥5 min below the sky line":**
    - At death the game computes **W_d**, the shortest walk to daylight from where you died at 3.0 m/s, using the shortcuts and ways up this save has opened. It runs Dijkstra on the baked
      room graph, takes well under a frame [P], and gives 0 outdoors. W_d is floored at 5 min [P] and saved with the crack. A second death keeps max(old, new), so a shallow death can't lower it.
    - **The crack mends when you step into daylight alive after standing this trip at a spot whose W (same calculation) is ≥ W_d,** or on a yield (canon). Idle time never counts.
14. **Why it can't cost less [A].** A mend needs a climb from W ≥ W_d, and that climb takes ≥ W_d, which is the walk-up the death skipped. Compare getting back to the death spot with a full flask:
    walking up costs W_d up + W_d down = **2W_d**. Dying costs 0 + W_d down + ≥W_d up (the mend) + W_d down = **≥3W_d**. One-way drops can shorten a descent but never the mend's ascent.
    In beat 4 that is 18 min against ≥27. Death buys exactly one trade: you are back at the spot after W_d instead of 2W_d, one sip short until you mend. Test 7 measures that trade.

## 3 · Exactly one answer (CF-10, CF-23 player side)
15. **Constants:** walk 3.0 m/s · commit c = 0.3 s [P] · dodge 2.5 m over 0.4 s with i-frames for the first 0.3 s (canon) · **dodge recovery 0.3 s [P], new (cycle 0.7 s)** · body 0.4 m ·
    guard raise 0.1 s [P] · guard arc ±60° of facing [P].
16. **Commit:** a giant attack aims at your position until 0.3 s before impact, then its hit area is fixed. Walking earlier in the tell never escapes it.
17. **D\* = 3.0·0.3 + 2.5·(0.3/0.4) = 2.775 m [A]** is the farthest you can be from the aim at your first vulnerable instant after impact. The best you can do is walk through the commit and dodge at
    impact, so your i-frames end at +0.3 s. A second dodge can't start in time because the cycle is 0.7 s.
18. **Kinds** (margin 0.2 m, body 0.4 m) [A]:

| Kind | Hit area around the committed aim point | Dwell (longest any point stays covered) | Only 0-damage answer |
|---|---|---|---|
| Every attack | ≥0.7 m in every direction at impact (0.9 walked − 0.4 + 0.2) | — | walking never escapes |
| Dodge-move, strike | any size | ≤0.1 s | dodge started 0.2 s before impact up to impact (i-frames, window 0.2 s = canon) |
| Dodge-move, lane | edge ≤2.2 m from the aim on at least one side (2.775 − 0.4 − 0.2) | any, if it moves ≥6 m/s [P] | dodge out that side |
| Guard-move | ≥2.6 m in every direction (2.775 − 0.4 + 0.2) | ≥0.4 s (0.3 i-frames + 0.1) | guard (0 health, pay stamina) |
| Forbidden | nearest edge 2.2-2.6 m with dwell >0.1 s, or dwell 0.1-0.4 s with every edge ≥2.6 m | | |
| Opening | no hit area, ≥0.8 s (canon). Not an attack | | punish |

    Guarding a dodge-move breaks your guard and you take full damage (canon; Maul Brace and Pike Set reduce it to 50%). Dodging a guard-move gets you hit at your first vulnerable instant.
19. **Reach:** a move starts only while you are within its start range S. It must be able to place its area anywhere within S + E(tell − 0.3) of where the giant stood. E(t) = 3.0t + 1.3⌈t/0.7⌉ is
    an upper bound (each dodge adds 2.5 − 1.2 = 1.3 m over walking). E is **5.3 m at G1, 4.82 at G5 and 2.92 at G10 [A]** (tells 1.20/1.04/0.84 s). The giant steps, lunges or rolls to cover it.
    An area centred on the *giant* (spins, quakes, rings) counts only if its radius is ≥ S + E + 2.6.
20. All families share one dodge and one walk, so **no trait can change a move's kind** (canon r24). That is why the Sickles' 3.0 m dodge is cut.
    Saltback [A]: her ring-roll ball is 4 m wide, a lane with its edge at 2.0 ≤ 2.2 ✓ and ≥0.7 ✓, if she rolls ≥6 m/s. Her plate shed passes only if the 8 m spray is aimed at the committed point (edge 4.0 ≥ 2.6) and covers it for 0.8 s ✓.

## 4 · Weapon families (CF-17)
Damage and cycle are canon (T15 r21). Old weapons ×1.5. Every strike costs 10 stamina and every heavy 25. Reach is from your centre [P].

| Family | Reach / arc | Strength | Real drawback |
|---|---|---|---|
| **Staff** 10/18, 0.50 s | 2.6 m / 60° | can cancel any strike into a dodge or guard on any frame | weakest: 20 DPS, so G10 takes 130 jabs (canon table) |
| **Hookblade** 14/20, 0.55 s | 2.0 m / 90° | *Catch*: a guard pressed ≤0.2 s before impact costs 0 stamina and staggers for 1 s (canon) | shortest reach. To punish a 0.8 s opening from 4 m it walks 0.67 s and gets no strike in (0.55 s cycle). The Pike walks 0.17 s [A] |
| **Maul** 30/60, 1.2 s | 2.8 m / 120° | biggest hits · *Brace* (canon) · its heavy can't be interrupted by hits (T13, restored) | can't cancel for the first 0.6 s of any swing. A G10 tell that starts as you swing leaves 0.24 s to answer [A] |
| **Pike** 16/28, 0.65 s | 3.5 m / 20° | punishes from outside most reaches · *Set* (canon) | hits **nothing inside 1.5 m**, and its 20° arc hits one target, so a jackal pack at your side is out of reach |
| **Sickles** 2×8/24, 0.65 s | 2.4 m / 140° | 10-stamina dodge (10 per 100 stamina vs 5) · a free strike ≤0.3 s after a dodge (canon) | guarding costs **1.0×** the hit: a G10 guard-move (94) eats 94 of your 100 base stamina [A] |

## 5 · Camera, lock, controls (CF-4)
21. **Lock (automatic, no button):** the aware hostile nearest the screen centre within 15 m and ±30° [P]. To switch, turn your view so another enemy is nearer the centre. The lock drops at >15 m,
    after 1 s at >45° off centre, or after 2 s out of sight [P]. Pitch is held at 0° within 6 m (canon r27).
22. **Yaw while locked.** *Touch:* while Guard is held, and during a strike, heavy or dodge, the camera keeps the target within ±10° of centre at ≤360°/s [P], because your right thumb is on a button.
    Otherwise drag-look is yours, and 0.5 s after your last drag an assist pulls the target back toward centre at 90°/s [P]. *Desktop:* the mouse always owns yaw. Guard-tracking is a setting, off by default.
    The stick moves you relative to the camera, so stick-left circles the target.
23. **Browser edges (Safari).** (a) A touch that *starts* in the outer 24 dp of the safe area is ignored, not clamped into the stick, so a back-swipe is never also a move or look.
    (b) On entering play the game pushes one history entry. `popstate` opens the Pack (paused) and pushes it again. Whether Safari's edge swipe fires `popstate` for same-document entries is **UNVERIFIED**.
    (c) `visibilitychange`/`pagehide` open the Pack, and the 15 s trip snapshot plus the ledger cap a lost tab at ≤15 s of movement. (d) Whether the Home Screen install (OD17) removes the back swipe is **UNVERIFIED**.
24. **Menus.** **Pack** (Tab or Esc on desktop, top-right on phone) pauses the game and shows one list of rows ≥48 dp: carried weapon (view only), Lantern, Spyglass, Make camp, Settings, Save code, Resume.
    On desktop, Esc also releases pointer lock, and Resume is a click because pointer lock needs a gesture. Keys 1-7 also work.
    **Camp screen:** one rack shared by every camp, holding every weapon found (max 10 [A]: Staff, 4 made, 4 old, old Staff). Tap or click one to carry it (keys 1-0 on desktop). Sleep to dawn (night only), Save code, Leave.
    **Weapon swap** happens only at camp (canon). A weapon you lift goes to the rack and is saved that frame. You keep carrying what you had.
    **Spyglass:** from the Pack (canon), or hold C on desktop [P]. At 2× it is a 35.3° vertical FOV [A].
    **Settings:** look sensitivity (5 steps), invert Y, button size 100/120%, guard-tracking (desktop), HUD fade, volume.
25. **Touch timing:** buttons fire on touch-down. There is no roll-over from one button to another [P]: a thumb that slides off Guard ends the guard, and a dodge needs a fresh tap. The stick spawns under the thumb with zero deflection (B1 M-1) and has a 12% dead zone [P].
26. **Use (D-010):** the button is always shown. It highlights only when an interactable is ≤2 m away, its centre is in the middle 50% of the screen width, ≥3 of 5 rays to it are unoccluded and its light level is ≥0.25 [P].
    Interactables are finds, the camp rack, hive comb and the deep-side mechanism of a shortcut. Never a doorway, and never a shortcut from its closed side. Slivers and beads are picked up by walking within 1.0 m [P].

## 6 · HUD (desktop and phone)
Drawn into the 480-px render, top-left, ≥24 dp inside the safe area. **Health bar:** 1 render px per hp and 4 px tall, so 100 px at the start and 250 px (52% of the width) at max [A]. A sliver adds exactly 2 px,
and new capacity stays an empty segment until camp. **Stamina bar:** 1 px per point, 3 px tall. **Flask:** one 5×7 px pip per slot (full, empty or cracked). **Centre dot:** 1 px at 50% alpha.
**Lock:** two 3-px corner ticks on the target. **Hit:** a red flash on the screen edge facing the hit for 0.3 s. Below 25% health the screen desaturates 30% and a heartbeat plays. **Find:** the item is held up in view for 1.5 s with its name shown once.
Bars fade after 4 s at full with no lock [P]. **Never on screen:** digits, map, compass, clock, enemy or giant health (plates flake, canon r26), objectives, tallies or door prompts.
The phone adds the 6 buttons (35% alpha, 70% when pressed) and a stick that shows only while touched. Desktop shows nothing more; the key list lives in the Pack.

## 7 · Day and night, as the player feels it (CF-26)
By day the outdoors is mostly the land's own guards: field sentries stand at posts and honour guards stand near their giant (54/31/15 beasts/sentries/guards [A], T17). You see them first and you choose your fights.
At night the beasts double (70/20/10) and roam. The fights choose you, and the Lantern shows only 8 m. Night is therefore the time to go under (interiors ignore the clock), to sleep it off at camp, or
to cross open ground on purpose for its risk. No icon says any of this. The sky and the sound of packs do. (This is the enemy mix, not T15's 70/20/10 explore/fight/giant time split.)

## 8 · Notes for the world loop (T16 tells against r18-19; not redesigns)
- **Sweeps labelled G** (Hushpaw three-swipe, Barrowhorn horn sweep, Hedgemother claw-rake): their per-point dwell is short, so by geometry they are strike dodge-moves. Re-label them, or sustain them ≥0.4 s.
- **Widths that pass only if aimed at the committed point and held ≥0.4 s:** Hushpaw trunk shake 6 m, Bellows belly-flop 7 m, Simmer steam burst 7 m, Saltback plate shed.
- **Giant-centred:** Hullbearer's 7 m hull spin fails r19 (3.5 < S + 3.04 + 2.6 at G9 [A]). Eldertread's 10 m quake passes only with S ≤ 4.48 m [A]. A single quake *shock* has ~0 dwell, which makes it a dodge-move, so a G quake must shake for ≥0.4 s (this applies to Barrowhorn's quake too).
- **Rings and bites:** Bellows' throat-boom ring has a safe side unless it is a filled disc, and Sootmane's bite-shake is narrow. Both are dodge-moves or forbidden, not G.
- **Thin strikes** (tongue lash, tongue snap, beak/bite lunge, pincer snap) need ≥1.4 m width at the aim, or the 0.9 m walk escapes them.
- **Mist pounce and burrow-burst** still break r27. At 65° vertical FOV the ground shows from 2.51 m at pitch 0 [A], but ground cues are only ever extras.
- **CF-7 bonus [A]:** with a fixed vertical FOV the eye-band check no longer depends on aspect ratio. At 2.0 m it needs ±16.7° of the 32.5° half-angle. The horizontal FOV is 97° at 16:9, 108° at 19.5:9 and 117° at 2.56:1, so ±25° fits every phone.

## 9 · Canon changes to log (CF-18)
T15 r22: the Sickles' dodge goes from 3.0 to 2.5 m, and a 0.3 s dodge recovery is added · r23 is replaced by r16-19 · r14's mend is replaced by r13-14 · the Maul's uninterruptible heavy returns (T13) ·
the Pike gains a drawback and every family gets a reach · the Sickles' guard costs 1.0× · r18 high-ledge shortcut ends must be ≤3.0 m · slivers and beads are picked up by walking over them, not with Use.

## Tests the Builder can run (each can fail)
1. **Escape Bench (CF-10).** Headless, per move. It tries every strategy: walk in 16 directions; dodge in 8 directions at every frame (1/60 s) from 0.6 s before impact to 0.3 s after; a second dodge at its earliest frame;
   guard from every frame; 5 start points within S. *Pass:* a dodge-move has 0 damage for ≥1 contiguous 0.2 s window or ≥1 direction, while every guard-only and walk-only strategy takes damage.
   A guard-move has 0 health damage when guarded from 0.1 s before impact, while every walk and dodge strategy takes damage. **Must-fail fixtures:** a 6 m giant-centred spin, a 0.3 m tongue, and a 2.4 m disc with 0.3 s dwell. The bench fails if any fixture passes.
2. **Reach audit (N-5).** A forward and reverse flood fill on the walk graph. Fixtures: a 12 m² grass butte top with 4 m faces, and an island ringed by 1.0 m water. Both must be flagged. A real region passes with 0 flags.
3. **Looks = physics.** For every terrain triangle, (slope >40°) must equal (face material), 100%. Fixture: a shader threshold of 41° must fail.
4. **Controller.** A 0.49 m step climbs and a 0.51 m step blocks. Over 1,000 scripted walks and dodges at random edges, the largest fall is ≤3.0 m and a 2.9 m edge can be stepped off.
   Water at 0.89 m is entered at 1.5 m/s and water at 0.91 m blocks. Speed on 0°/20°/40° slopes is 3.0 ± 0.05 m/s. Dodge is 2.50 ± 0.05 m, i-frames last 0.30 s ± 1 frame and a re-dodge is refused before 0.7 s.
5. **Capacity (CF-12).** Pick up a sliver at 60/100 → 60/102. A tin at 1/3 → 1/4. An Elder → max +50 and current unchanged. Make camp → all full. Fails if any current value rises before camp.
6. **Mend (CF-8).** A graybox interior with 3 shortcuts, all 8 open/closed states. Bot (a) dies, idles 30 min in the doorway and exits: still cracked. (b) Exits from a room with W < W_d: still cracked. (c) Exits from W ≥ W_d: mended.
   Dijkstra check: in every state, the cheapest mend ascent is ≥ W_d. Fails on any violation.
7. **Test 6, rewritten (playtest).** 24 testers in a Deep Box with W = 9 min, arriving with 0 sips and 40% health, an unexplored door ahead. Outcomes: walk up / push on / die.
   *Deliberate death* = the tester answers yes, after the session, to "Did you let yourself die to get back faster?", cross-checked against telemetry (a death with no guard, dodge or sip in its last 5 s).
   *Pass:* ≥7/24 walk up **and** ≤4/24 deliberate deaths. Binomial [A]: the walk-up part false-fails 3.6% if the true rate is 45% and false-passes 5.7% if it is 15%. The death part false-fails 8.5% at a true 10% and false-passes 11.1% at 30%.
8. **Lock camera.** A target circles at 90°/s at 4 m while Guard is held on touch: it stays within ±10° of centre in every frame after the first 0.1 s. Without Guard, no assist acts within 0.5 s of a drag.
9. **Weapon fixtures.** Pike vs targets at 1.4/1.6/3.4/3.6 m → 0/hit/hit/0. Every family's reach is ±0.05 m of the table. A Maul cancel is refused at 0.59 s and allowed at 0.61 s. A Sickles guard of a 94 hit costs 94.
10. **Edges and back.** A synthetic touch 10 dp from the left edge spawns no stick and no look. `history.back()` during play keeps the game, opens the Pack and restores the history entry. The on-device Safari edge swipe is a manual check (UNVERIFIED).
11. **HUD audit.** In 20 scripted states (full, cracked, guard break, find card, night, locked…) the overlay has only the §6 elements and no digit (regex on the DOM, OCR on the canvas). Buttons sit ≥24 dp inside the safe area and never overlap at 16:9, 19.5:9 and 2.56:1. Fails on any digit, extra element or overlap.

```
HANDOFF
task:     #20 Stage 4 · Player design
from:     Designer  ->  to: Critic
status:   ready-for-review
files:    pitches/T20-player.md
summary:  The face material starts at the 40° walk limit, with a 0.5 m step, 3.0 m ledge stop, no jump/climb/sprint/fall damage and a reach audit (N-5). Moves track until 0.3 s before impact; D* = 2.775 m
          splits dodge-moves (edge ≤2.2 m or dwell ≤0.1 s) from guard-moves (≥2.6 m, ≥0.4 s); the Sickles' 3.0 m dodge is cut (CF-10/23). The crack mends only on a climb from W ≥ W_d, so death costs ≥3W_d vs 2W_d (CF-8).
          Capacity pickups arrive empty (CF-12); 5 families get a reach, a strength and a drawback (CF-17); auto-lock camera, Safari edges and Pack/camp menus (CF-4); pixel-exact HUD with no digits.
evidence: bible/00-02; pitches/T15-coreloop-v2.md r14/r20-27, T16-world.md giants; reviews/T15-coreloop-v2.md S-1/S-3/S-5/N-4/N-5, T17-world.md S-2/S-6/N-2; research/T7-phones.md F2/F4;
          game/src/config.js (65° vFOV, eye 1.6), player.js/touch.js (B1). All numbers [P]/[A]; none measured. Safari popstate and Home Screen back-swipe UNVERIFIED.
open:     none for the owner. Director: log the §9 canon changes; route the §8 tell list to the world loop.
```
