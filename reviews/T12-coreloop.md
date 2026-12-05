# Review · Task #12 · Stage 2 core-loop pitch-off: A "Wanderer" vs B "Carry It Home"

Critic · 2026-12-05 · Reviewed: `pitches/T11-A.md` (commit 61dea45), `pitches/T11-B.md` (commit 134492c)
Against: `bible/00-vision.md` (NN1-7, OD1-15), `bible/01-pillars.md` (P1-P3, APPROVED), `pitches/T10-B-v3.md` (accepted concept),
`tracker/carry-forward.md`, `research/T10-coreloop.md` (F1-F5, Risks), `research/T7-phones.md` (F1-F5).
Line numbers are `A l.x` / `B l.x`. "My arithmetic" and "my simulation" are my own work (scratch script, not a source).
Eye height 1.6 m is **my assumption** (it is the height that reproduces B's own 3.7 m figure); neither pitch states it.
No web search was run. Originality notes are from my own knowledge, **UNVERIFIED**.

---

## Verdicts

| | Verdict | Must-fix | Fun / clarity | Scope | Bible consistency | Originality | Tech health |
|---|---|---|---|---|---|---|---|
| **A "Wanderer"** | **FIX** | 3 | **3** | **2** | **2** | **3** | n/a |
| **B "Carry It Home"** | **FIX** | 2 | **4** | **3** | **3** | **3** | n/a |

**Pitch-off: B is stronger**, but neither should pass as written; the best result is a B-based merge with one A graft (end of file).

### Why these scores
- **A Fun/clarity 3.** Traversal tools are the most exploration-facing idea in either pitch, and the arithmetic is clean (checked below).
  But healing is undefined ("pick wild food" l.10, "food pouch" l.52, "coals are your boss healing" l.43; there's no food rule,
  no heal control, and coals raise max HP, so they heal nothing). "Bedroll" (l.52, l.63) is not in the gear table. There's no weapon-swap control for 4 families.
  Death costs ≤3 min plus an undefined pouch, so interiors carry almost no risk (T10 F4: "when failure has no penalty tension is lost").
- **B Fun/clarity 4.** The clearest picture of play in either pitch (l.9-13). Each weapon gives a different plan per trip (l.28-34, test 2).
  The trip has real tension. It isn't a 5 because its central rule (depth bands vs sky) is ambiguous and its own example breaks it (B M-1).
- **A Scope 2.** It is L on the shared L baseline, and the pitch says so honestly (l.80). But "M with 2 tools" (l.82) has nothing behind it: the 12 move sets, the
  per-interior tool/no-tool design passes and a traversal-aware flood-fill are still there. No first-person animation or weapon-model count is given (B gives one).
  A Spyglass at 4× needs far terrain detail that T7 F5's memory ceiling does not budget.
- **B Scope 3.** It is upper M, not M. Counted: 30 animations, 9 models, a 3-layer save, the audit tools (l.58). Not counted: plate cracks in
  4 stages × 10 giants = 40 giant visual states (l.25). Also missing: knock-down and drag reactions for every beast type (Staff sweep, Hookblade
  hook-pull, l.30-31), and the satchel system (unbanked state, return-to-world on death).
- **A Bible 2.** As written it breaks P1/NN3 (Hookline prompt through darkness, A M-2) and creates touch conflicts on OD3 verbs (A M-3).
  Its only NN2/NN6 safeguard cannot see the failure it exists to stop (A M-1). The lair runback rule places structure "because of where a
  lair is" (A S-4).
- **B Bible 3.** No pillar break as written. But the loop's core action has no phone control (OD10, B M-2), sky openings may mark entrances (B S-4),
  and banking pulls against NN2 (B S-1).
- **Originality 3 each.** Both are built from genre-standard mechanics, which CLAUDE.md allows ("mechanics only"). A: a found glider cloak plus climbing
  plus a grapple, and heart/stamina-container style coals, which together sit close to one 2017 open-world game's traversal kit. B: a rest
  point that refills a limited heal flask (upgraded by found "tins"), sets your respawn and resets enemies, plus finds returned to the
  world on death. That sits close to one well-known action-RPG series' rest loop, with an extraction-game banking twist. No names, art,
  bosses or levels are copied. **No STOP AND ASK**: these are mechanics, not content (UNVERIFIED, my knowledge only).

---

## The Director's checks, answered

### 1. NN2: does B's banking make players explore less? Can A's tools skip the hours-deep interiors?
- **B: yes, in a specific way.** It does not make players avoid the deep: every weapon is D3+ and old weapons and tins are D4 (l.36-38), so progress
  needs the deep. What it does is turn deep play into **out-and-back strands**. The pitch's own beats 4-5 (l.12-13) show "press on" being
  punished. Its 1 h delve is "about 1 major find, then either bank it or try a giant" (l.18). By B's own numbers, a 15 min climb back
  (l.12) in a 1 h delve is about 25% of the delve spent re-walking known, shortcut-linked rooms (my arithmetic). That time is counted inside the "~70% exploring"
  target (l.18), but it is not "places to see" (vision). The vision's own moment ("hours in, find a new sword", and keep going) is
  the exact moment B tells you to turn round. Also, by the band rule, **outdoors is D1 (0 min from daylight), so the whole generated
  landscape holds honeycomb and nothing else** (l.38). → B S-1.
- **A: yes, and the test can't see it.** Tools come at mid-depth (l.27), so first interiors are walked in full. After that, every new interior
  can be partly skipped. Kite cloak at 3:1 turns a 40 m drop into a 120 m glide (my arithmetic). Hookline goes 15 m up per pull. Crag claws give 4 m.
  The Foot rule's flood-fill (l.19-22) compares *reachable sets*, not *route times*. Meanwhile "depth for Pillar 2 is measured along the
  no-tool route" (l.21), so a "deepest only" hearthcoal (l.30) can sit minutes away for a tool user. A flags the cost (l.80) but
  sets no limit. → A M-1.

### 2. Pillar 1
- **A's Hookline prompt at every edge: not an OD9 breach by placement.** Targets are generic geometry (l.22). **It is a P1/NN3 breach by
  visibility.** "Use at an edge ≤15 m away" (l.27) has no line-of-sight or light condition, while the unlit radius is 3 m (8 m with
  Lantern, l.27). In a dark interior, the prompt reports an upper gallery 12 m up that the player cannot see. That is guidance not
  from sight. → A M-2.
- **A's flood-fill test:** right idea (it makes "tools are shortcuts" testable), but it has two holes. It runs one way only, from
  Kettlehill, and it ignores time. A no-tool player can drop into a pit (forward-reachable, so the test passes) that only claws or Hookline can climb out of.
  Then the tool decides *whether* you can leave, which is exactly what the Foot rule forbids. → A M-1.
- **B's "deep has no sky": no unreachable-vista problem** (shaft rims are reachable outdoors, and shaft floors are reachable by the interior
  route). **But it may be a marker problem:** a sky opening's surface position depends on one specific interior's route from one specific
  entrance (≤15 min of route, l.43), and P1 rejects "any prop… whose position depends on a specific… entrance". From outdoors a hole
  in the ground says "an interior is under here, its entrance within ~15 min". If a player can drop in through it, it is an entrance and
  that is fine. If not, it is a clue. → B S-4.

### 3. Pillar 2: rarer deeper, and do fixed bosses get easier? (arithmetic checked)
- **A:** 1200/15 = 80 hits; 15 × 2.2 = 33 → 1200/33 = 36.4 → **37 hits** ✓. Base HP must be 100 (196 − 8 × 12). Slam 35: 35/70/105 →
  **dies to the 3rd** ✓; 196 HP: 5 slams = 175, 6 = 210 → **dies to the 6th** ✓. Real and large (hits ÷2.2, survivable hits 2 → 5).
- **B:** Slam 70 vs 100 HP → **2nd hit** ✓; vs 200 HP → **3rd hit** ✓. 500/10 = **50 jabs** ✓; 6 × 90 = 540 ≥ 500, 5 × 90 = 450 →
  **6 overheads** ✓. But the "near" and "far" giants are given different stats (HP vs slam), so the P2 reject rule ("a near giant with
  higher fixed stats than a far one") can't be checked. And "uncracked plate… a clang, a bounce, no hit stop" (l.25) may mean the
  Staff does zero damage to plate, in which case the 50-jab line is false and the Maul is a key. → B S-3.
- **Both:** no 10-giant stat curve, and **both ignore P2's second axis.** P2 says "farther from daylight *and from Kettlehill*, the rarer
  the find", but both pitches tier finds by depth only (A l.27-30, B l.38), so a region next to Kettlehill holds the same top tier as the
  farthest one. Also, 80 hits (A) and 50 jabs (B) at starting gear sit right where T10 F3 warns of "spongy". B tests this (test 3); A does not.

### 4. Touch (CF-4, T7)
- **Shared break with the accepted layout:** T10-B-v3 l.40 shows Use "only when something is in reach". A's Spyglass ("hold Use with nothing
  in reach", l.27) and B's **camp** ("tap Use with nothing in reach", l.42) therefore have no button on a phone. For B that is the loop's
  central action. → A M-3, B M-2.
- **A has real gesture conflicts:** Dodge at a steep face scrambles up (l.27), so "dodge back" from a slam with a wall behind you, the normal
  case in a 12 m lair, climbs the wall instead. Staff II "Dodge+Strike" (l.29) is either a two-button chord on one thumb or the same input as
  dodge-then-punish, the most common combat sequence. Use is overloaded (pick up / door / Hookline / Spyglass) with no priority order. There is no
  weapon-swap control for 4 families. → A M-3.
- **B's weapon re-wiring of Guard is readable on a phone**, for one reason: swap only at camp (l.39), so one trip = one Guard
  rule to learn. No new buttons or gestures. Open points: no drink-a-sip control (sips are the only heal, l.36). "Catch within 0.2 s of a hit" (l.31) doesn't say
  before or after. Touch latency against a 0.2 s window is unknown (UNVERIFIED). Neither pitch covers CF-4's camera-while-guarding or Safari
  edge-swipe items (both are Stage 4, so carry forward).
- **Tell geometry (both).** My arithmetic, 75° HFOV, 19.5:9, eye 1.6 m: vertical half-FOV 19.5°. At level pitch, the top of view is **2.66 m
  at 3 m, 3.02 m at 4 m, 3.72 m at 6 m**, and **no ground nearer than 4.5 m is visible**. At +15° lock pitch the nearest visible ground is 20 m.
  So A's "attacking part drops to ≤4 m" (l.45) is above the view at every distance under 6.8 m, and A's "shadow at your feet" (l.45) is
  never on screen. B's 3.7 m check (l.23) is correct at 6 m, but punishes happen at 2-3.5 m (Sickles 2 m, Pike 3.5 m; l.33-34), where the top is
  2.3-2.8 m. B's "feet… floor cracking" tells also conflict with B's own pitch-up under lock. → shared should-fix (A S-1, B S-5).

### 5. Death, save and the iOS tab kill
- **A:** two checksummed IndexedDB slots (l.55) are good. Timer saves happen only "while moving" (l.54) and are **not paused in combat**, so a tab kill can
  resume you inside a lair mid-fight at low HP. Giant state on resume is undefined. Outdoor death returns you to the "last doorway"
  (l.51), which can be an hour's walk back. Doorways are only promised every 3 min *inside* interiors (l.13).
- **B:** three layers (l.46) and 15 s snapshots are the stronger save design. **The "accepted tab-kill exploit" is a real problem, larger than the
  pitch says.** It is not iOS-only: on any platform, reloading the page (F5, pull-to-refresh, swipe the tab closed) while losing a fight
  returns you to ≤15 s before the fight with satchel and health intact (snapshots are skipped near awake enemies, l.46). Death costs the
  satchel and the walk back. So one reload removes **the only risk B's hook is built on** (l.6), for every player who tries it once.
  In A the same exploit is worth almost nothing, because death costs almost nothing. → B S-2.

### 6. CF-3 and N-3: valid? Which definition is better?
- **CF-3 (a).** A: reward "reached" = picked up (l.66-68). **Stricter, better.** B: "reached" = stood in its volume, "the room" (l.52).
  That leaves a loophole: after you enter a dark room, a post-reach object may point at the **un-lifted** reward in its corner, because
  the room counts as reached. **But B's extra clause is better:** a post-reach object "must not open a route, **sightline or pointer** to an
  unreached one". Best = A's triggers + B's clause.
- **CF-3 (b).** **B is better.** It clears trunks and rocks only; canopy and ground cover are exempt (l.53), so no gap shows from a ridge. Its 4 m spacing makes
  such gaps common everywhere, and it has a numeric test. My simulation (saturated Poisson-disk trunks ≥4 m apart, 1,000 points, 3 seeds, box
  centred on the point, 24 orientations): a trunk-free 3 × 4 m box exists at **60-62%** of points for 0.25 m trunks, **53-55%** for 0.4 m,
  **42-43%** for 0.6 m. If the point is at the box's mouth: 90-100%. So B's "≥50%" passes or fails depending on two things it does not state:
  trunk radius and where the box is anchored. **A's (b) leaks:** it removes "trees" (canopy too, so the gap shows from above) and adds decoy
  clearings at "≥5×" doorway density (l.70-71). Then any one clearing is a doorway with odds of up to 1 in 6, far above the background rate.
- **N-3.** **B is better** (l.54): bearing ±20°, flee code reads no entrance data, despawn only when >60 m **and** out of view. **A
  contradicts itself** (l.72-74): "Outdoor AI treats every interior doorway as a solid wall, so nothing veers away from or into one."
  Treating a doorway as a wall *is* entrance data reaching the AI, and a wall is something movers steer around. A fleeing jackal
  swerving at a bush-hidden cave mouth reveals it. **B is silent on what a fleeing beast does on reaching a doorway** (enter? vanish? stop?),
  and each choice is visible. → A S-3, B S-6.

### 7. Scope honesty
A: L is honest; "M with 2 tools" is not supported (above). B: says M, is upper M (above). Neither is dishonest about its label's direction;
B's gap is the 40 plate states.

### 8. Do they genuinely differ? Is there a clean best-of-both?
They differ on two real axes: **what a find adds** (A: traversal tools; B: weapon-family verbs) and **what death risks** (A: almost
nothing; B: the unbanked trip). They are near-identical elsewhere: 4 buttons + Use, a health/stamina vertical track (coals vs relics),
depth-tiered finds, checkpoint death, layered saves, CF-3/N-3. So it is a fair pitch-off, and the merge is clean (end of file).

---

## Issues · Pitch A "Wanderer"

### Must-fix
**A M-1 · The Foot rule's only test can't see either way tools break NN2/NN6 or the rule itself.** l.19-22. (1) *Time:* the flood-fill
compares reachable sets. Glide (3:1), Hookline (15 m) and claws (4 m) can shorten a first-time route to a "deepest only" find (l.30) from
an hour to minutes, while P2 depth is still measured "along the no-tool route" (l.21). So "deeper is better" stops matching what the player
walks, and "interiors you could explore for hours" (NN6) becomes optional once tools are found. (2) *Return:* the fill runs one way from
Kettlehill. Any place reachable by a no-tool drop but leavable only with claws or Hookline passes the test, but a tool then decides
whether you can *leave*. That is the exact "whether, not how fast" line the rule draws. Neither failure has a test.

**A M-2 · Hookline prompt is guidance that doesn't come from sight (P1, NN3).** l.27: "Use at an edge ≤15 m away" has no line-of-sight or lit condition, and the unlit
radius is 3 m (l.27). In the hours-deep dark interiors the prompt reveals edges the player cannot see: upper galleries, ledges across a chasm,
the way on. If the prompt is drawn on the edge in world space (A doesn't say), it is also a world-anchored marker. The OD9 defence in l.22 ("means
'edge', not 'loot'") answers placement, not visibility.

**A M-3 · Verbs collide on the 4 buttons + Use (OD3, OD10, CF-4).** (1) Crag claws: "Dodge at a steep face scrambles 4 m up" (l.27)
replaces dodge whenever a wall is near. Lair chambers have walls, and Saltback's slam is answered by "dodge back" (T10-B-v3 l.33).
(2) Staff II vault "Dodge+Strike" (l.29) is a chord on one thumb (both buttons are in the right-hand arc, T10-B-v3 l.40), or else the same input as
dodge-then-punish. (3) Spyglass on "Use with nothing in reach" (l.27) has no button: Use shows only when something is in reach (T10-B-v3
l.40), and A also hides it under lock (l.41). (4) Use does pick-up, door, Hookline and Spyglass with no priority order. (5) There's no weapon-swap control
for 4 families and no heal control (CF-4's "menu/inventory/weapon-swap" item, which A doesn't address).

### Should-fix
**A S-1 · Tells are placed outside the phone view.** l.45: "drops to ≤4 m" is above the view at every distance under 6.8 m (level pitch). "Shadow
at your feet" is below it (no ground nearer than 4.5 m is visible). Arithmetic in check 4. This is T10 Risk 2, the risk A's own prototype targets first.

**A S-2 · The healing and risk economy is undefined.** Food has no heal amount, cap or control. "No healing while locked on: coals are your
boss healing" (l.43) is a category error (coals raise the maximum). Bedroll is never defined. Stamina has costs but no base pool or regen
(l.42; B gives both). Doorways every ≤3 min (l.13) with wake-at-doorway (l.51) make interior death cost ≤3 min plus an undefined pouch,
so the hours-deep interiors carry no dread (T10 F4).

**A S-3 · N-3 contradicts itself** (l.72-74; see check 6). Doorways as AI walls is entrance data in the AI and makes visible swerves.

**A S-4 · The lair runback places structure because of a lair** (P1 statement, l.53). "Every lair doorway sits ≤20 s [P] of **empty** walk
from the arena": a doorway followed by an enemy-free corridor is a pattern only lairs have, and it is placed before the lair is reached.
B gets the same 20 s runback by post-reach means (B l.44).

**A S-5 · CF-3 (b) leaks** (l.69-71; see check 6). It clears canopy, and a decoy clearing is a doorway at up to 1-in-6 odds.

**A S-6 · Scope.** "M with 2 tools" (l.82) is unsupported and doesn't say which 2. No FP animation or weapon-model count. The Spyglass at 4×
(l.27) needs far LOD detail that T7 F5's memory ceiling doesn't budget. Wording: l.82 says "Pitch B could drop to 2 tools", which reads as
the rival pitch.

**A S-7 · P2 coverage** (shared): no 10-giant stat curve (only Saltback), no Kettlehill-distance axis for finds, and 80 starting hits are untested
against "spongy" (T10 F3).

### Nits
- A N-1 · The despawn "out of sight for 2 s" (l.74) can pop a beast out behind a rock you are walking round. B's "out of view **and** >60 m" avoids that.
- A N-2 · CF-3 (b) cap: for any opening >2 m, "width + 1 m each side… never over 4 m" (l.69-70) leaves less than 1 m per side. State which wins.
- A N-3 · Kite glide over the sea: deep water is the bound (P1 edge), so a long glide off a coastal cliff must land you safely or the bound becomes a death.

---

## Issues · Pitch B "Carry It Home"

### Must-fix
**B M-1 · The rule the hook depends on (depth bands vs sky) is ambiguous at its centre, and the pitch's own example breaks it.**
l.38: bands are "route time from the nearest **daylight**". l.43: D1-D2 have "sky openings at least every 15 min of route". If a sky opening
counts as daylight (P2's plain wording), then nothing between openings is more than ~7.5 min from daylight. Everything with openings is
D1, so "D1-D2 have sky openings" can't happen and D2 exists only past the last opening (my arithmetic). If openings don't count, then
"daylight" (bands) and "open sky" (camp/bank) are two different things, and the pitch must say so. Also unstated: are bands fixed at
generation, or do opened shortcuts (l.43) shorten route time and move finds into a shallower band? The example then breaks the rule.
"Forty minutes down… you lift an **old** Maul" (l.11) needs D4, i.e. ≥60 min of route. Route time can't exceed the 40 min walked, and
"Climb 15 minutes back to the light" (l.12) puts it in D2, where only relics and honeycomb sit (l.38).

**B M-2 · The loop's central action has no phone control (OD10).** "Camp = tap Use with nothing in reach" (l.42), but the accepted layout
shows Use "only when something is in reach" (T10-B-v3 l.40). So banking, swapping, sleeping and refilling are all unreachable on touch. Drinking a sip,
the only heal (l.36), has no control on either input. "6 touch controls" from T10 is no longer the true count.

### Should-fix
**B S-1 · Banking pulls against NN2** (check 1). Pressing on past a find is the punished choice (l.12-13). About 25% of a delve is re-walk
(my arithmetic from l.12, l.18), and it is counted as exploring. The outdoors holds no major find at all (all D1, l.38). The pitch needs either
a measured playtest test (e.g. fraction of deep trips that continue past the first find; share of time in never-seen space) or a
softer stake. The lair-threshold camp (l.44) also becomes a bank in the no-sky deep once reached, which quietly undercuts the rule.

**B S-2 · The tab-kill exploit applies on every platform and cancels the hook** (check 5, l.46). The owner question (HANDOFF open 2) is
framed as "fairness to iOS kills". The owner should also be told that any desktop reload does the same, and that it removes the
pitch's only risk.

**B S-3 · Plate vs damage, and "one correct answer" vs re-wiring.** "Uncracked plate… a clang, a bounce" (l.25) vs "50 Staff jabs"
(l.37): if bounces do no damage, the Maul is a key (OD8 says gear makes giants *easier*, not *possible*). Separately, "every attack has one
correct answer" (l.22), but Brace (Guard blocks 50%, l.32) and the Pike's "short step" dodge (l.33) can leave a move with no full answer
for the carried weapon. With swap-only-at-camp (l.39) and a blind first attempt, a giant can be much harder with the weapon you happened to bring
(T10 F2 trap 3, a new find worse than the old).

**B S-4 · Sky openings may mark entrances** (P1 reject rule; check 2). Their surface position depends on one interior's route from one
entrance (l.43). Say whether the player can drop in through one: if yes, it is an entrance (and feeds M-1's daylight question); if no, it is a clue.

**B S-5 · The tell-height check holds only at 6 m** (l.23; check 4). At punish range (2-3.5 m) the top of view is 2.3-2.8 m. Floor and feet
tells within 4.5 m are off-screen at level pitch and within 20 m at the +15° pitch B allows.

**B S-6 · CF-3 (a) loophole and N-3 gap** (check 6): "reached = stood in the room" admits a pointer to an un-lifted reward; the flee rule
doesn't say what happens at a doorway.

**B S-7 · Scope is upper M:** 40 plate-crack states, beast knock-down and drag reactions, and the satchel system are uncounted (l.58). Re-walk "≤15 min"
(l.45) is asserted, not shown: it depends on where each one-way shortcut lands, which l.43 doesn't say.

**B S-8 · P2 coverage** (shared): no 10-giant curve, and the near and far giants are given stats on different axes (l.37); no Kettlehill-distance axis.

### Nits
- B N-1 · N-1 regression: night "doubles roaming beasts" (l.49) but doesn't restate that the phone knob leaves the count alone (A does, l.62).
- B N-2 · Camp availability ("no awake enemy within 40 m", l.42) works as a detector for unseen awake enemies behind walls or in the dark.
- B N-3 · No rule against an accidental Use mid-fight (CF-4). A hides Use under lock (l.41); B doesn't.
- B N-4 · CF-3 (b) test must state trunk radius and box anchoring (my simulation swings 42% → 100%).

---

## Recommendation: a B-based merge (for the Director to brief, not a fix)
Keep **B's** combat core: weapon-family verbs, swap at a player-made camp, tell-height discipline, plate cracks as the power-wall signal,
3-layer save with 15 s snapshots, CF-3 (b), N-3. Replace B's satchel loss with **A's death model** (finds are banked the moment you lift them;
death returns you to the last camp or doorway). Keep "the deep has no sky" as **attrition**: no camp, no sip refill below D2. That keeps
B's tension, ends the tab-kill exploit and removes the NN2 pull. Graft **A's** Lantern and Spyglass only, with a lit/in-view condition. Defer
Hookline, claws and glide until Stage 4's jump/climb call (N-5), or drop them. Use **A's** CF-3 (a) triggers with **B's** "sightline or pointer" clause.

---

```
HANDOFF
task:     #12 Review: Stage 2 core-loop pitch-off (T11-A "Wanderer" vs T11-B "Carry It Home")
from:     Critic  ->  to: Director
status:   needs-fix
files:    reviews/T12-coreloop.md
summary:  A FIX (3 must-fix: tool test blind to route-time and return paths; Hookline prompt through darkness breaks P1; verb collisions
          on 4 buttons + Use). B FIX (2 must-fix: daylight/band rule ambiguous and broken by its own example; camp and sips have no phone control).
          B stronger (4/3/3/3 vs 3/2/2/3). Recommend a B-based merge: A's death model and Lantern/Spyglass, B's combat and saves.
evidence: Line-cited issues above. Boss arithmetic re-done (all correct). View geometry: 75° HFOV, 19.5:9, eye 1.6 m (my assumption) ->
          top of view 2.66/3.02/3.72 m at 3/4/6 m, no ground under 4.5 m. CF-3(b) simulation: trunk-free 3x4 m box at 42-62% of points
          (centred) by trunk radius. All my arithmetic/simulation, not sources. Originality UNVERIFIED (own knowledge). Nothing committed.
open:     (1) Owner: Safari 7-day wipe (carry code / Home Screen / accept), carried from T10, raised by both pitches.
          (2) Owner, if B's banking survives: accept that any page reload (not only an iOS kill) cancels a death, i.e. no real trip risk?
```
