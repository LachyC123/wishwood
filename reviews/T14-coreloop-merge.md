# Review · Task #14 · Core loop merge (fix loop 1 of 2)

Critic · 2026-12-05 · Reviewed: `pitches/T13-coreloop-merge.md` (commit 82d2522, 2,753 words). Line refs are `l.x`.
Against: `bible/00-vision.md` (NN1-7, OD1-17), `bible/01-pillars.md` (P1-P3), `tracker/carry-forward.md`, `reviews/T12-coreloop.md`,
`research/T7-phones.md`, `research/T10-coreloop.md` F3/F4, `research/T1-tech.md` F4, `pitches/T10-B-v3.md`, `pitches/T11-A.md`, `pitches/T11-B.md`.
"My arithmetic" and "my simulation" mean my own scratch script, not a source. Eye 1.6 m, 75° HFOV and 19.5:9 are the same assumptions as T12.
No web search was run. Originality is from my own knowledge (**UNVERIFIED**). This is a pitch, so there was no build to playtest.

---

## Verdict: **FIX** (2 must-fix, fix loop 2 of 2 remains)

| Fun / clarity | Scope | Bible consistency | Originality | Tech health |
|---|---|---|---|---|
| **3** | **3** | **3** | **3** | n/a |

- **Fun / clarity 3.** This is much clearer than either T11 pitch. Bands, rings, the giant curve and the control map are all concrete, and the arithmetic checks out (below).
  But the merge has a hole at the centre of its hook: **death is a free trip up to camp** (M-1). That makes beat 4's choice fake and drains "what the deep takes".
  The plate "clang" also tells the player the wrong thing (S-4).
- **Scope 3.** "Upper M" is roughly honest. Not counted: beasts running into interiors, which T1 F4 builds as separate scenes (S-2). Also not counted: the
  densest-forest limit that CF-3(b) actually needs (S-1). The band thresholds also set interior sizes of 1.8 / 4.5 / 8.1 km of shortest path
  (my arithmetic, 3 m/s). That belongs to the L baseline, but it should be written down for Stage 3.
- **Bible 3.** OD16 and OD17 are followed almost to the letter (table below). Two problems remain. First, the lair-retry rule refills health and spent sips below the
  sky line, while OD16 says "no heal refill" and the pitch tells the owner there is "no sip refill" (M-2). Second, N-3's "runs inside doorways" is a grey area under OD9 (S-2).
  One-way shortcut ends may also bring B S-4 back in a new form (S-6).
- **Originality 3.** Without the satchel, the loop is now closer to the familiar action-RPG rest loop (a rest point that refills a limited, upgradable
  heal flask, sets respawn and resets enemies). It is still mechanics only, and no names, art, bosses or levels are copied. **No STOP AND ASK** for copying (UNVERIFIED).

---

## 1. T12 issues that survive the merge

| T12 item | Status | Evidence |
|---|---|---|
| B M-1 band/daylight rule ambiguous, own example broken | **Resolved** | l.21-22: daylight is defined, bands are baked with shortcuts closed. Beat 3: 32 min = D3, R1 → T4 = old weapon ✓. Leftover gap: "sky line" is never defined (S-7) |
| B M-2 camp and sips had no phone control | **Resolved** | Sip button, Pack → Make camp (l.56-60) |
| A M-3 verb collisions | **Resolved** | Spyglass moved off Use; claws and vault cut; weapon rack; Sip. Leftover: spacing and Use priority (N-1) |
| A M-1 / A M-2 (tools, Hookline prompt) | **Gone by cut** | Traversal deferred (l.84). Lantern, Spyglass and Use need lit + in view (l.57, l.63-64) |
| A S-1 / B S-5 tells off screen | **Resolved** (with caveats) | Eye band + pitch 0° ≤6 m; numbers checked below. Caveats are in N-2 |
| A S-2 healing and **risk** economy | Healing **resolved**; risk **not resolved, worse** | Sips and stamina are defined (l.35). A death now costs less than walking up (M-1) |
| A S-3 / B S-6 N-3 | **Partly** | The rule no longer reads entrance data, but "runs in" brings back the reveal and adds a tech conflict (S-2) |
| A S-4 lair runback placed by lair | **Resolved** | You wake at the reached threshold (post-reach), l.68 |
| A S-5 CF-3(b) leak | **Resolved by cut** | Decoy clearings are gone. The new numbers fail their own test (S-1) |
| A S-6 / Spyglass 4× | **Resolved** | 2×, same LOD and fog (l.64) |
| A S-7 / B S-8 P2 coverage | **Resolved** | Ring axis + G1-G10 curve. The spongy test is aimed at the wrong giant (S-4) |
| B S-1 banking vs NN2 | **Resolved** | Banking cut; R1/R2 outdoors hold relics. Leftover density question in S-8 |
| B S-2 reload exploit | **Partly** | The ledger narrows it, but "never a free heal" is not true (S-3) |
| B S-3 plate key / one answer | Key **resolved**; answers **partly** | l.37 removes immunity. The "dodgeable by every family" claim has nothing behind it (S-5) |
| B S-4 sky openings mark entrances | **Resolved** | Openings are cut, and every hole is a walkable entrance (l.21) |
| B S-6 CF-3(a) loophole | **Resolved** | A's triggers + B's "sightline or pointer" clause (l.79) |
| B S-7 scope | **Partly** | 40 plate states and beast reactions are counted ✓. Where shortcuts land is still unsaid (S-6). Beasts entering interiors are not counted (S-2) |
| Nits B N-1, N-3, N-4; A N-1 | **Resolved** | l.70, l.57, l.80, l.81 |
| B N-2 camp detector | **Resolved, traded** | The lock-based grey-out opens a mid-fight outdoor camp (N-3) |

## 2. OD16 / OD17 compliance

| OD16/17 part | Followed? |
|---|---|
| B base: families, camp swap, relics, tell heights, 3-layer saves | ✓ (l.35-38, l.60, l.73) |
| A's death model: a find is safe once picked up | ✓ (l.67). But combined with B's wake-at-camp it creates M-1 |
| Lantern; Spyglass lit + in view | ✓ (l.63-64) |
| "No sky in the deep" is attrition only: no camping, no heal refill | **Mostly.** No camp or refill while alive ✓. **The lair-retry wake refills health and spent sips below the sky line** (M-2) |
| No banking | ✓ cut (l.32, l.84) |
| Traversal tools wait for Stage 4 | ✓ (l.84) |
| OD17 Home Screen prompt + save code, no accounts | ✓ (l.75-76) |

## 3. The Director's checks

**Band rule vs its own examples.** Coherent. Beat 3 (32 min, middle ring, old Maul) = D3 + R1 = T4 ✓. Beat 4 (9 min up through shortcuts) does not
change the band ✓. Beat 5 (Saltback = G5, lair band D3-D4) is deeper than a D3 spot ✓. The 34-find total is correct (20 relics + Lantern + Spyglass +
4 made + 5 old + 3 tins). The table matches T = D + R for every cell (R0 outdoors = T0 holds nothing; it is not listed, which is fine). Gaps: "sky line" is used
four times and never defined (S-7), and "R is constant inside one interior" assumes an interior never crosses a region border (N-5).

**Phone map: 8 controls, no conflicts, full coverage?** Coverage ✓: camp (Pack → Make camp), heal (Sip), inventory (Pack), swap (camp rack),
menu (Pack: settings, save code). There are no chords and no swipes, only Strike and Guard have holds, and a touch that starts on a button never becomes look. The count is right:
8 controls, 9 actions. Not shown: the Sip button's distance from **Guard**, which is held through every fight, and from **Use**, which appears near the top of the arc outside fights.
An accidental Sip below the sky line spends something you cannot get back. → N-1.

**Tells on screen at punish range (my geometry).** The pitch's figures are right: 0.89-2.31 m at 2 m, 0.36-2.84 at 3.5 m, −0.52-3.72 at 6 m.
The 1.0-2.2 m band fits fully only when the player is **≥1.69 m** away at 19.5:9. At **2.5:1** it fits only from 1.95 m, and at **2.56:1** only from 2.00 m (my arithmetic: band
half-height 0.6 m ÷ tan(vertical half-FOV)). T7 F4 says to design for a landscape tab with browser bars showing, which makes the canvas *wider* than
19.5:9. The tool checks only 2/3.5/6 m. → N-2. Horizontal ±25° sits inside the 37.5° half-HFOV ✓.

**G1-G10 vs Pillar 2, both axes.** Every row checks out (HP, hit, tell, 40/80/130 jabs, 7-5/14-9/22-15 overheads, dies to hit 3-5 / 2-4 / 2-3).
Kettlehill axis: rank = lair distance and every stat rises with rank ✓. Daylight axis: lair band never falls as rank rises ✓. The P2 reject rule can now be
checked on every stat ✓. Gear really does make giants easier: hits to kill at G10 drop 130 → 15 ✓. Two problems: the spongy test asks about
"G1-level hits" in a box built at G5 stats, and B's power-wall test (T11-B test 5) was dropped just when the readout got weaker (S-4).

**No weapon is a key.** On damage, ✓: every hit deals its listed damage and there is no immunity (l.37). On answers, partly: see S-5.

**Combat ledger vs reload exploits.** It closes the large T12 hole (resuming before the fight at full health). It does not make a reload "never a free heal" (S-3).

**CF-3(b), anchored at the foot of faces.** The structure is right: the anchoring is stated, the trunk radius is capped, rocks and trunks are both in scope.
**My simulation predicts the stated numbers fail the stated test** (S-1).

**N-3, beasts running inside doorways (does it reveal an entrance, and so break OD9?).** **Yes, it can.** The ±10% rate test proves the flee
*rate* is unbiased. It does not stop a single flee from showing the exact spot of an entrance hidden by canopy, ground cover or the dark: a jackal
vanishes into a hillside 30 m away. It also conflicts with T1 F4 (interiors are separate scenes). → S-2, with an owner question.

**Spyglass 2×.** ✓. 5 m at 500 m goes 3.13 → 6.26 px at 2× magnification on the 480 px render (my arithmetic). No extra LOD, so T7 F5 holds. The wording needs tightening (N-6).

**Exploration still the biggest part (NN2).** Better than B: nothing pulls you back to bank, and R1/R2 outdoors now hold relics. The new risks are M-1
(no stakes) and S-8 (interiors lost their only small pickup, and the top tier is flat). There is still no measured NN2 test.

**Scope honesty.** "Upper M on the L baseline" is fair for what it lists. Not listed: beast AI crossing into interior scenes (S-2) and the forest-density limit (S-1).

**Length.** 2,753 words, against the "~1.5 pages" target. I don't fail it for length. But the density did hide things: M-1's contradiction sits in one clause
("So death never beats walking up", l.68). M-2's refill sits inside a parenthesis that says the opposite ("no refill below the sky line"). And the cuts list
(l.84) says "refill-on-death-in-lair" is cut while l.68 keeps a version of it.

---

## Issues

### Must-fix

**M-1 · Death is a free trip up, which contradicts l.68 and empties the hook (l.6) and beat 4 (l.12).**
l.68: dying outside a lair chamber → "wake at your last camp … exactly as if you had camped: full health and sips, deep-keepers re-form. So death never beats
walking up. Cost: the walk back down through re-formed keepers." Walking up ends at the same state: camp re-forms deep-keepers (l.69) and refills
health and sips (l.32, l.60), and you still face the same walk back down through the same re-formed keepers. Finds and discovery are kept either way (l.67).
So **death = walking up, minus the walk up**: up to 15 min saved by the pitch's own audit cap (l.31), 9 min in beat 4. It also saves any sips you would have
spent getting up alive. A player low on sips in the deep should let a keeper kill them. Beat 4's choice ("press on, or take your two shortcuts up") is
not a choice, because pressing on is never worse. The hook's "what the deep takes is … the walk back" is false, and so is l.68's own claim.
This is T12 A S-2 coming back in a worse form (T10 F4: when failure has no penalty, "tension is lost"). A's original death cost little *because* it woke you at the
last doorway, in place. B's death cost the satchel. The merge kept B's wake point and dropped both costs.
*Needed:* death must cost at least what walking up costs, or the hook, beat 4 and l.68 must be rewritten to match a loop with no stakes. Whatever
cost is chosen must also survive a reload (see S-3).

**M-2 · The lair-retry rule refills health and spent sips below the sky line. That clashes with OD16's text, and the owner question says the opposite.**
l.68: "wake at its threshold, full health, sips = what you carried across the threshold this trip". Beat 5: you lose and wake "with … the 2 sips you
carried in", so **sips spent in the fight are restored, and health is restored to full**, at a point below the sky line. OD16: "no camping, no heal
refill". The pitch's open question (HANDOFF open 1) tells the owner "a lair retry gets no sip refill". As written, the owner would approve a rule they have been told
the opposite about. Also, "this trip" doesn't say whether it is the **first or the most recent** crossing. If it is the first, you can carry 2 sips in, step out, spend them
on keepers, step back in, die, and get 2 back. That makes a reached lair an endless sip source in the deep.
*Needed:* restate the choice honestly (restore to the state you entered with / no restore / full refill), pin "carried in" to the most recent crossing,
and bring OD16's wording to the owner (my view is below).

### Should-fix

**S-1 · CF-3(b): my simulation predicts the stated numbers fail the stated ≥80% test, and meeting it limits how dense forests can be.**
l.80: trunks with radius 0.4 m and spacing ≥4 m. The box's back edge sits on a straight face, facing out, best of 7 angles over ±15°. My simulation (saturated random-
sequential Poisson-disk trunks, 1,000 points, 3 seeds, trunk centres anywhere ≥0.4 m off the face): **38-39%** have a clear box (26% at 0° alone).
For 0.25 m trunks: 46-47%. For 0.6 m: 30-31%. To reach about 80%, the *densest* region must be no denser than a saturated ~7-8 m spacing, **≈0.015 trunks/m²**
(one per ~65 m²; my sweep: 4 m 35-39%, 5 m 56%, 6 m 68-70%, 7 m 75-79%, 8 m 78%). That is a real art and world constraint on "dark, closed"
regions such as the Hollowpines (T10-B-v3 l.34). At 4 m spacing, a clear box at the foot of a cliff is ~2.6× more likely at a doorway than elsewhere (1/0.39).
The test also (a) samples "the foot of **walkable** faces", but doorways are cut into *steep* faces, so it samples the wrong population, and (b) uses trunks only, though
rocks are in the clearance list with no stated size. "CF-3 resolved" (l.78) can't stand until the numbers or the threshold change.

**S-2 · N-3 "runs inside doorways" can reveal hidden entrances, and it conflicts with how interiors are built (T1 F4).**
l.81. The ±10% test measures how often flee paths enter doorway boxes. It cannot measure what one entry *shows*: a beast vanishing into a bush-hidden
(canopy and ground cover are exempt, l.80) or night-dark doorway marks its exact spot. P1's reject list names "any … creature whose position
depends on a specific … entrance", and once inside, the beast's position does depend on one. Separately, T1 F4 recommends interiors as **separate scenes behind
entrances**, so "plain walkable ground" means the outdoor AI has to hand the beast over into an interior scene that may not be loaded. That work is not in
scope (l.86), and the despawn rule (">60 m and out of view") does not say what happens to a beast that walks into an unloaded scene 10 m away.
As I said in T12 check 6, every doorway behaviour shows something (enter = vanish, wall = swerve, stop = pause). **This is partly a Bible question
(STOP AND ASK via the Director):** does OD9 allow *unbiased, incidental* reveals by living things (beasts, wildlife, giant loops), or does
"nothing points at a specific secret" forbid them even when no rule reads entrance data?

**S-3 · The combat ledger doesn't fully neutralise reloads, and it will undo whatever fixes M-1.**
l.74 claims "a reload is never a free heal; at worst it forgives ≤5 s of damage". But 5 s of damage can be a whole health bar: two G8-G10 hits are
164-188 (my arithmetic), and G10 kills at 200 health in 3 hits. So a reload just before a lethal hit turns a death into "pre-fight spot, health from ≤5 s ago,
enemy reset". "Equals walking away" also assumes you *can* walk away. No leash or give-up-chase rule is stated, and walking costs no stamina but doesn't outrun
anything by definition. Once M-1 gives death a cost, reloading in the last seconds dodges it, unless death is written the instant health hits 0 and the
reload resumes at the death outcome. The pitch says nothing about writing a death.

**S-4 · The "clang" signals per-hit size, not whether a weapon works, and the power-wall test was dropped.**
l.37: clang when one hit is <2% of giant HP. My table: **made Sickles (8/hit) clang from G2, old Sickles (12) from G4, made Pike strike (16) from G6,
old Pike strike from G10**. The Staff clangs from G3. So the fast weapons sound "too weak" against most giants whatever their damage over time (swing times
aren't given, so their real effectiveness is unknown). The other readout, the first plate crack at 25%, comes after **20 Staff jabs at G5 and 33 at G10**, while you die to the 2nd hit at base
health. Under OD4 (any order), a new player can walk into G5-G10 with the Staff and may never see a crack. T11-B's test 5 ("do testers say 'I need better
gear' rather than 'too hard'?") was cut. Test 3 asks about "G1-level hits" in a Duel Box built at **G5** stats (80 jabs).

**S-5 · "Every giant move can be dodged with every family" has no numbers behind it, and it quietly changes the accepted concept.**
l.36. Only the Pike's dodge distance is given (1.5 m step), and all families share 0.3 s i-frames. A move is dodgeable only if its active hitbox at the
player's spot lasts ≤0.3 s, or ends within the family's dodge distance. Saltback's roll (a 6 m ball in wide rings, "dodge sideways", T10-B-v3 l.33)
passes a point for longer than 0.3 s unless it moves faster than 20 m/s (my arithmetic, 6 m ÷ 0.3 s). So whether a 1.5 m step clears it depends on numbers nobody has
written. The rule also replaces T10-B-v3 l.40 ("exactly one of dodge, guard or punish") with "dodge always works + one more" without saying so. That makes
dodge a universal answer, and it is a design change the Director should surface. "Answer" is undefined: does the Maul's Brace (50% block) count?

**S-6 · Where shortcuts land is still unsaid (T12 B S-7), and now there is a P1 risk.**
l.69: "a one-way shortcut toward daylight". If a shortcut's closed end ever opens to the **outdoors**, the player meets a door they can't open, placed at
10-15 min along one specific interior's route. That is the T12 B S-4 marker problem again: a surface feature whose position depends on one interior's
route, and which is not an entrance you can use. The pitch must say where a shortcut's closed end may sit (e.g. never in sight from un-reached space).

**S-7 · The "sky line" is never defined, and hole floors are left undecided.**
"Sky line" appears at l.10, l.32, l.63 and l.68. l.21 makes the floor of any hole open to the sky *daylight*. l.60 lets you camp "outdoors only". Is a
sinkhole floor 30 min into an interior "outdoors"? If it is, every unplanned sinkhole becomes a camp, refill and possibly hive spot in the deep: the cut lair-threshold
camp and sky openings come back by chance, and how hard attrition bites depends on stray geometry. If it isn't, then "daylight" (bands) and "sky line" (camp)
are two different lines again, which was the core of T12 B M-1. Pick one and write it down.

**S-8 · Interior reward density and the flat top tier (NN2, NN5, NN6).**
With honeycomb cut from interiors (l.84), the hours-deep interiors hold no pickup except the 34 finds (~1-2 per 1 h delve, l.18). Lower bound on
shortest-path time to the ten lairs alone: 3×10 + 4×25 + 3×45 = **265 min** (my arithmetic from l.39 bands), before side branches. The class table caps
at "4+": R2 D2, R2 D4, R1 D3 and R0 D4 all hold the same class, and only **8 items** (4 old weapons + old Staff + 3 tins) fill every T4-T6 slot.
So the deepest parts of the farthest regions offer nothing rarer than their shallow parts. P2's reject rule isn't broken, but "deep places hide better rewards" (NN5) goes flat exactly
where the vision promises the most. There is also no NN2 measurement among the tests (T12 B S-1 asked for one).

### Nits
- **N-1 · Touch spacing.** Sip's gap is given only from Dodge. Its distance from Guard (held) and Use (top of the arc, outside fights) isn't stated. Use has no priority
  order when a door and a find are both ≤2 m away. "≥24 dp from screen edges" should be from the **safe area** (landscape notch, T7 F4), and should cover the floating stick's spawn zone.
- **N-2 · Eye band below 2 m and at wide aspects** (check 3). The band also needs to be defined relative to the player's eye (1.6 ± 0.6 m), not the floor, for uneven lair floors.
- **N-3 · Mid-fight outdoor camp.** Grey-out is lock-based (15 m), so you can open a 16 m gap from a slow sentry or honour guard, kneel 3 s and fully heal. Fast beasts close the gap and
  cancel it, so this mostly affects slow enemies.
- **N-4 · Hives do almost nothing.** Camping anywhere outdoors refills every sip (l.32, l.60), so +1 sip from a hive only matters if you want to avoid re-forming keepers. It is still counted in scope.
- **N-5 ·** "R is constant inside one interior" needs a rule that interiors never cross a region border.
- **N-6 · Spyglass wording.** "2× narrower field" read as half the HFOV would be 2.26× (7.1 px). "Same render" must mean re-rendered, not cropped, or it adds no information.
  How you aim and exit it on a phone isn't stated (CF-4).
- **N-7 ·** The cuts list (l.84) says "refill-on-death-in-lair" is cut, but l.68 keeps a partial version of it (see M-2).
- **N-8 ·** Lock holds pitch at 0° within 6 m, so a player never looks up at a 5-8 m giant up close. That's a spectacle cost; add it as a Stage 7 playtest question.
- **N-9 ·** "Any hole into an interior is a walkable entrance" bans skylit shafts that have no walkable way down until N-5 (jump/climb) is decided. Note it for Stage 3.

---

## Owner call: no sip refill on lair retry (my view)

The real choice is not "refill or not". It is between three rules:
1. **Reset to the state you entered with** (the current l.68, once "carried in" means the most recent crossing): full health, sips spent in the fight restored.
2. **Literal no refill**: you keep whatever the failed attempt left you.
3. **Full refill**.

**I recommend 1, presented to the owner honestly as a partial refill below the sky line, plus a wording note on OD16** ("no camping and no
refill at will; a lair retry resets to how you entered"). Reasons:
- OD3 asks for bosses that are "learnable and retryable", and T10 F4 asks for short, known setbacks. Rule 1 makes every attempt identical, so each loss teaches something.
- Rule 2 is a death spiral. At G5 you die to the 2nd hit at base health, so attempt 2 with 0 sips is worse than attempt 1. While M-1 stands, a rational player then dies outside the chamber
  to reach camp, and every real retry costs up to 15 min or more of runback (T10 F4's runback criticism).
- Rule 3 turns the threshold back into the cut lair camp and erases the trip's attrition before the boss.
- Rule 1 still keeps OD16's point: the deep decides *what you bring to the door*.

Because OD16's text ("no heal refill") reads against rule 1, this is a **Bible wording question for the owner via the Director**, not a Designer fix.

---

## Proposed carry-forwards (for when this passes; none fixes a must-fix)
| ID | Item | Stage |
|---|---|---|
| CF-7 | Tell-height tool: check at the widest supported canvas aspect (browser bars visible) and below 2 m; band relative to eye | 5 Art/tech |
| CF-8 | Spyglass on phone: aim, exit, render (not crop) | 4 Player |
| CF-9 | Band thresholds imply 1.8 / 4.5 / 8.1 km shortest-path interiors at 3 m/s; interiors stay inside one region; holes need a walkable descent | 3 World |
| CF-10 | NN2 measure (time in never-seen space; trips that continue past the first find) | 7 Playtest |
| CF-11 | Close-range lock pitch 0° vs giant spectacle | 7 Playtest |
| CF-12 | Owner ruling on incidental, unbiased reveals under OD9 (from S-2), if not settled now | Owner |

---

```
HANDOFF
task:     #14 Review: core loop merge (T13, fix loop 1 of 2)
from:     Critic  ->  to: Director
status:   needs-fix
files:    reviews/T14-coreloop-merge.md
summary:  FIX (3/3/3/3). Most T12 items resolved: bands, phone map, P2 curve, Spyglass 2x, CF-3(a). Must-fix: (M-1) death is a free trip up to camp, which
          contradicts l.68 and empties the hook; (M-2) the lair retry refills health and spent sips below the sky line against OD16's text, while
          the owner question says "no refill". 8 should-fix, incl. CF-3(b) failing its own test by my sim, N-3 doorway reveal, ledger gaps.
evidence: Line-cited above. All arithmetic re-done (giant curve, tiers, 34 finds, band example, tells, Spyglass 3.13->6.26 px). Eye band fits only at
          >=1.69 m (19.5:9) / >=2.0 m (2.56:1). Face-anchored clearance sim: 38-39% at 4 m spacing (needs ~7-8 m for 80%). All my arithmetic and simulation,
          not sources. Originality UNVERIFIED. Nothing committed.
open:     (1) Owner: lair retry: reset to entry state (my rec), no refill, or full refill? Needs OD16 wording, since "no heal refill" reads against the rec.
          (2) Owner (Bible, STOP AND ASK): does OD9 allow unbiased, incidental reveals, e.g. a fleeing beast entering a hidden doorway?
```
