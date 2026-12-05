# Review · Task #15 · Core loop v2 (fix loop 2 of 2, final)

Critic · 2026-12-05 · Reviewed: `pitches/T15-coreloop-v2.md` (commit 5b4ce29, 2,927 words). "Rule n" = the pitch's own numbered rules; `l.x` = file line.
Against: `bible/00-vision.md` (NN1-7, OD1-20), `bible/01-pillars.md` (P1-P3), `tracker/carry-forward.md`, `reviews/T14-coreloop-merge.md`,
`pitches/T10-B-v3.md` (accepted concept), `pitches/T13-coreloop-merge.md`, `research/T1-tech.md` F4, `research/T10-coreloop.md` F4.
"My arithmetic" = my own scratch calculation, not a source. Eye 1.6 m, 75° HFOV, as in T12/T14. No web search was run; originality is from my own
knowledge (**UNVERIFIED**). This is a pitch: there was no build to playtest. Per the Director: OD19 (strict) and OD20 (keep no-refill) are taken as settled and not re-argued.

---

## Verdict: **PASS-WITH-NOTES**

No must-fix remains. Both T14 must-fixes are closed in structure. What is left is six should-fixes. Each is either a [P] number that the Duel Box
already tests, or a rule that Stage 3/4 must tighten before anything is built. None of them needs an owner ruling. The owner still needs to **see**
one design change in the Decision Brief, the post-reach way up (S-4), because it changes the accepted concept and shortens the walk the owner accepted in OD20.

| Fun / clarity | Scope | Bible consistency | Originality | Tech health |
|---|---|---|---|---|
| **4** | **4** | **4** | **3** | n/a |

- **Fun / clarity 4.** The loop has stakes again. A death costs a sip of capacity, the cost is legible (a cracked flask), it is capped at one crack, and it is written
  the instant health hits 0. The retry table (l.44-47) states the decision as a real trade, 4 min for 3 sips or 2 min for 2. Flakes every 5% give a readout that
  shows up within 2-7 Staff jabs (table checked). I don't give 5 for two reasons. The mend rule lets death undercut a long walk-up (S-1), and "exactly one answer"
  contradicts its own Saltback arithmetic (S-3). The text is also longer than T13 and dense again.
- **Scope 4.** "Upper M on L" is honest for what it lists: 10 two-state way ups, the apron generator, a pre-cut AI bake (cheap: bake before cutting), the dodge-window tool,
  10 wear masks instead of 40 plate states, and the per-event ledger. Not counted: drawing the other scene through every walk-in opening (N-8). I don't re-score whether the L baseline suits a solo developer.
  That baseline was accepted at Gate 1.
- **Bible 4.** OD16-OD20 are followed to the letter (table §2). OD19 strict holds for every face doorway. It does **not** yet hold for hole entrances (S-2).
  "Tins / Elders / slivers" could be read as a restore below the sky line (S-5). The accepted-concept changes are not labelled as changes (S-4, N-5).
- **Originality 3.** A capacity penalty on death that you mend later is a known action-RPG pattern. So is a shortcut that opens beside a boss once you reach it. Both are mechanics only.
  No names, art, bosses or levels are copied. **No STOP AND ASK** for copying (UNVERIFIED).

---

## 1. T14 items

| T14 item | Status | Evidence |
|---|---|---|
| **M-1** death = free trip up | **Partly** (downgraded to should-fix) | Rules 12-14, 43: wake at camp, −1 sip capacity, max 1 crack, saved at 0 hp, a reload after a lethal hit is a death ✓. Survives reload ✓. But the mend rule makes death cheaper than any walk-up longer than ~5 min (S-1) |
| **M-2** retry refills below the sky line | **Resolved** | Rules 9-12: nothing restored below the sky line; "carried in" = the flask at each crossing; no threshold wake. Cuts list (l.112) and HANDOFF now agree. Leftover wording risk in S-5 |
| S-1 CF-3(b) fails its own test | **Resolved for faces, open for holes** | Rules 34-36: an apron at every steep face, so the doorway box "looks like the foot of any face" ✓. Holes: S-2. Test 36 is nearly true by construction (S-6) |
| S-2 N-3 beasts entering doorways | **Resolved for faces, open for holes** | Rules 29-32: beasts never enter; AI uses the pre-cut hull; despawn only out of sight; path-identity test. Holes and recesses: S-2 |
| S-3 ledger / reload | **Resolved** | Per-event ledger (42), instant death write (43), give-up rule (17), "ending a fight never heals". Leftovers N-1, N-2 |
| S-4 clang / power wall | **Resolved** | Clang cut (26), flakes every 5% (G1 2 jabs, G5 4, G10 7, my check ✓), test 5 restored, G1 switch for test 3 |
| S-5 dodge numbers / one answer | **Partly** | Numbers exist (22-25) and "exactly one" is restored to match T10-B-v3 l.40 ✓. Rule 23 contradicts rule 25 and the Sickles' dodge (S-3) |
| S-6 shortcut ends | **Resolved** | Rule 18: the shallow end is inside the same interior, uses the ordinary wall kit, and is never on an outdoor face |
| S-7 sky line | **Resolved** | Rules 1-3: sky line = scene boundary, no sky openings below it. Tech leftover N-8 |
| S-8 reward density, flat top | **Resolved** | 100 pieces (rule 7; 80 × 6-12 min = 8-16 h of route, my check ✓), a distinct T6, NN2 test 8. 16 finds counted correctly ✓ |
| N-1 touch spacing | **Resolved** | Sip ≥56 dp from Dodge/Guard/Use; Use = nearest to centre; safe area incl. stick zone (37) |
| N-2 eye band | **Resolved, zero margin** | ≥2.0 m collision; tool at 2.56:1. At exactly 2.0 m the visible half-height is 0.599 m < 0.6 m (my arithmetic). See CF-7 |
| N-3 mid-fight camp | **Resolved** | Greyed while any enemy is chasing (38); give-up rules make "chasing" finite |
| N-4 hives | **Resolved** | +1 sip without resetting the deep (9) |
| N-5 interior across region border | **Resolved** | Rule 5 |
| N-6 Spyglass | **Resolved** | 2× linear, re-rendered at 42° (my check: 41.98° ✓), phone aim/exit (40) |
| N-7 cuts list | **Resolved** | l.112 |
| N-8 / N-9 | **Deferred correctly** | To Stage 7 / Stage 4 (CF-15, CF-11) |

## 2. OD16-OD20 compliance

| Ruling | Followed? |
|---|---|
| OD16 merge parts; find safe on pickup; attrition only below the sky line | ✓ Rules 9, 20-22, 41. Pickup wording: S-5 |
| OD17 Home Screen + save code | ✓ Rule 45 |
| OD18 no sip refill on a lair retry; walk up to refill | ✓ Rules 10-11. The 2-min way up makes "walk up" short (S-4) |
| OD19 no reveals, even by accident; beasts never use doorways; flee out of sight and despawn | ✓ for face doorways (29-32). ✗ for hole entrances, as written (S-2) |
| OD20 no-refill stands; a bad fight can mean a long walk | ✓ The rule stands. **Does the design cope with it?** Yes, see check 3. But the way up means a bad *lair* fight never costs a long walk (S-4) |

## 3. The Director's checks

**(a) The 2-minute way up (rule 15).**
- *New marker before the reach?* **No.** The surface doorway does not exist before you stand in the chamber. Its face already has an apron like every face (rule 35).
  AI uses the pre-cut hull (rule 29), so nothing outdoors behaves differently before or after. Nobody on the surface can see it before the reach, so it reveals nothing. ✓
- *P1 "looks walkable = reachable"?* After the reach the doorway is walkable and leads where it looks like it leads ✓. Before the reach, the pitch does not say what the
  **bottom end** looks like at the threshold. A visible stair or tunnel with an invisible block would break P1. A plain wall that opens is fine. Unspecified (S-4).
- *The accepted concept's "stair after yield" rule?* **Changed, not labelled as a change.** T10-B-v3 l.28: "Before the win nothing marks its top end". Under T15 the top end exists from
  the reach, which can come long before the win. P1's approved text uses "reached", so this is **allowed by the Bible**. But it is a change to the accepted concept,
  and it removes the yield's one non-living reveal (a new stair), because the player has already used it. It also contradicts concept beat 5 ("climbs out through her lair's roof").
- *Rule 33's claim "opens no route to an unreached one"* is **false in general.** The way up lands at the threshold, and the threshold joins the interior's corridor graph.
  Any unreached side branch near the lair, which at R2 D4 can hold T6 finds, becomes a few minutes from daylight. Shortcuts already behave this way, so it is defensible, but
  the claim and the audit (rule 8 only checks the other direction) need to say so (S-4).

**(b) Uniform dodge (rules 22-25). Still exactly one answer? Weapons still distinct?**
- **Exactly one answer: not as written.** Rule 23 says a guard-move "lasts ≥0.6 s **or** is ≥4 m wide, so no dodge clears it". Rule 25 uses the same
  geometry to show that a **4 m** move *is* cleared by a 2.5 m dodge (2.0 + 0.4 = 2.4 m). The Sickles' 3.0 m dodge clears any move up to **5.2 m** wide from its centre
  (3.0 − 0.4 = 2.6 m half-width, my arithmetic). So a trait changes the *answer*, which rule 24 forbids. The "≥0.6 s" clause does not stop a dodge that leaves the area. Moving
  during the tell also isn't counted. At G5 a 1.04 s tell at 3 m/s gives 3.1 m of walking, plus a 2.5 m dodge = 5.6 m, more than the 4.4 m needed to leave an 8 m spray from its centre
  (my arithmetic; run speed is not set, so this is a lower bound). An "opening" is harmless, so every verb takes 0 damage and the definition "the only verb that takes 0" doesn't fit it. → S-3.
- **Weapons distinct: yes, with one caveat.** DPS is checked (Staff 20; Hookblade 25.5; Maul 25; Pike 24.6; Sickles 24.6; old ×1.5 ≈ 37 ✓). Traits differ. The Sickles keep
  a distinct dodge. But the Pike lost its only cost (the 1.5 m step) and keeps 3.5 m reach at equal DPS. No other family's reach is stated. The Maul's "overhead can't be
  interrupted" (T13 l.36) vanished without a note. → N-5.

**Cracked-flask death cost: survives reload? A spiral on top of OD20?**
- **Survives reload ✓.** The crack is in the camp layer (41). Death is queued in the frame health hits 0, and a ledger ≤0 loads as a death (43). Test 7 checks it. Edge cases: N-1.
- **No spiral ✓.** At most 1 crack (13). A death always wakes you at full health with capacity −1, so the floor is "full health, 2 sips (+tins)" however many deaths
  in a row. That is a fixed setback (T10 F4), and it copes with OD20. At the threshold the choice is 4 min for 3 sips or 2 min for 2 sips (l.44-47; my check ✓, assuming the last camp is at the way-up top).
- **But the mend undercuts the cost (S-1).** A crack mends after "≥5 min below the sky line" and a walk up alive (14). Idle time counts. Die, wake at the gully-mouth camp,
  stand inside the doorway for 5 min, step out and camp: full flask in ~5.5 min. Beat 4's own walk-up is 9 min. Death beats the walk-up whenever the walk-up is longer than ~5 min plus kill time.
  The audit allows walk-ups up to 15 min (rule 8). That is the T14 M-1 bar ("death must cost at least what walking up costs") failing on a tuning value.

**Strict OD9: creatures as if doorways don't exist.**
- **Face doorways ✓.** The AI hull is the face's smooth outer surface (29), so doorways, alcoves and cracks are the same wall to every creature. Aprons are ordinary ground that
  creatures cross at every face. Despawn happens only out of sight (30). Nothing behaves differently at a doorway. Test 32 is a valid regression test.
- **Odd blocking, not a reveal:** every recess is a glass wall to AI. A jackal chasing you into an alcove or the outdoor part of a doorway stops at an invisible plane, so
  any recess deeper than its bite reach is a safe zone. It is uniform, so it reveals nothing, but it will look odd and it is exploitable (S-2, second half).
- **Hole entrances ✗.** Rule 34 cuts doorways into "drop edges (hole rims)", and rule 2 puts the hole's portal at its rim. Heightmap terrain cannot hold a hole
  (T1 F4), so in the terrain "as it was before doorways were cut" the ground over the hole is solid. **Creatures will walk across every hole entrance in mid-air.** If instead
  the hole is made AI collision, creatures visibly swerve around a hole hidden in ground cover, and that is a reveal under OD19. As written, both choices fail. → S-2.

**Does the new clearance rule (aprons) itself mark doorways?**
- **Faces: no ✓.** Every steep face (>60°, >2 m) gets the same 3 m apron, and doorways exist only in such faces, so the clear box adds nothing.
- **Holes: yes.** In flat forest the only "drop edge" is the hole. Its apron is a 3 m trunk-free and rock-free ring (≈9 m across around a 3 m hole) that exists only because
  of the entrance. Ground cover is exempt (35), so the hole itself can be hidden while the clearing shows from far away. P1's text exempts "physical clearance that
  every doorway gets alike", so this is legal by the Bible's letter. But it breaks T15's own claim ("looks like the foot of any face") and the owner's OD19 intent.
  It is the marker-by-absence pattern of T9 (scoreboard #9). Test 36 compares edge points with other edge points, so it cannot see it. → S-2.
- The accepted concept's **6 m** doorway-only clear zone (T10-B-v3 l.26) is not explicitly retired. For sparse scatter types (cairns 1-4/km²) the statistical effect is negligible
  (T10's own 0.01%), but the rule text should say aprons replace it (N-5).

---

## Issues

### Must-fix
None. Justification: the two T14 must-fixes are closed in structure (§1). The OD16-OD20 rulings are followed (§2). Everything below is either a [P] value with a test
already planned (S-1, S-3), or a rule gap in a part that Stage 3/4 has not built yet (S-2, S-4, S-5, S-6). The owner only needs to *see* S-4 (owner note below), not rule on a flaw.

### Should-fix

**S-1 · The crack mend lets death cost less than a walk-up longer than ~5 min (rule 14), and test 6 can't catch it.**
Rule 14 mends the crack after "≥5 min below the sky line" plus a walk up alive, and idle time counts. Beat 1 camps at a gully mouth. So: die, wake at that camp, stand 1 m inside the
doorway for 5 min, step out, kneel 3 s, and you have 3 sips with keepers re-formed. That is the same end state as walking up, in ~5.5 min plus kill time, against beat 4's 9 min and up to
15 min under rule 8. A 5-min D1 outing elsewhere works too, and is even productive. The l.49 claim "death always costs something walking up doesn't" is true only as "a sip or 5 min".
That fails T14 M-1's bar whenever the walk-up is longer than ~5 min. Test 6 ("≥30% walk up") would pass with 70% dying on purpose. *Needed:* a mend condition that can't cost less
than the walk-up it replaces, and a test 6 that measures deliberate deaths, not just a walk-up floor.

**S-2 · Hole entrances break strict OD9 twice; recesses are glass walls (rules 2, 29, 34-36).**
(1) In pre-cut terrain the hole is solid ground, so every creature walks over every hole entrance in mid-air. The alternative, holes as AI collision, makes creatures swerve around holes
hidden in ground cover, which is a reveal under OD19. (2) The 3 m apron round a hole rim is a tree-free and rock-free ring whose only cause is the entrance. In the densest forest it shows from
a distance while ground cover hides the hole (35 exempts ground cover). Test 36 compares edges with edges, so it passes anyway. Faces avoid both problems because the hull and the
apron are things every face has. Holes have no non-entrance twin. (3) Smaller: every recess, alcove and doorway mouth is an invisible wall for AI, so a player standing in one is out of reach
of beasts, and pursuers stop at nothing visible. That is uniform, so not a reveal, but it is an exploit and it looks odd. *Needed:* define hole entrances so that the AI hull and the apron come from
terrain that also exists without an entrance, or defer hole entrances to Stage 3/4 with N-9. Also say where the portal plane sits in a face doorway.

**S-3 · "Exactly one answer" contradicts itself (rules 22-25).**
Rule 23: a guard-move ≥4 m wide can't be dodged. Rule 25: a 4 m move needs only 2.4 m, so a 2.5 m dodge clears it. The Sickles' 3.0 m dodge clears guard-moves up to 5.2 m wide, a
trait changing the answer, which rule 24 forbids. "Lasts ≥0.6 s **or**" doesn't help, because a dodge that leaves the area takes 0 whatever the duration. Walking during the 0.84-1.20 s
tell isn't counted (G5: 3.1 m walk + 2.5 m dodge ≥ 4.4 m to leave an 8 m spray from its centre; my arithmetic, a lower bound because run speed is unset). "Openings" make every verb
0-damage, so the "only verb that takes 0" definition doesn't fit them. Saltback's dodge-move clears by 0.1 m, so her ball speed decides whether it works. *Needed:* guard-moves defined
so no family's dodge **or movement during the tell** escapes them (late tracking, or covering the reachable area). The dodge-window tool must check the 3.0 m Sickles dodge and walking.

**S-4 · The way up (rule 15) changes the accepted concept and OD20's cost, and three details are missing.**
(a) Changed concept, not labelled: T10-B-v3 l.28 says "Before the win nothing marks its top end", and now it exists from the reach. Beat 5 there says "climbs out through her lair's roof", but here it
starts at the threshold. The yield's stair reveal goes, because the player has been using it. (b) OD20 accepted that "a bad fight can mean a long walk"; with the way up, a bad **lair**
fight never does. That is allowed, but the owner should see it as an option they can cut, not an FYI (HANDOFF open 2). (c) Rule 33's "opens no route to an unreached one" is false
when the threshold joins unexplored branches. Unreached R2 D4 rooms near a lair become minutes from daylight, and no audit looks. (d) Unspecified: what the bottom end looks like before
the reach (plain wall that opens = fine; visible blocked stair = P1 break), whether the player can see it open (a player who dies on the first attempt wakes at the old camp and has no way to
learn the new surface door exists), how the surface site is chosen, whether the climb holds pieces, and "climb" before N-5's jump/climb decision.

**S-5 · Pickups below the sky line could count as restores (rules 7, 9, table l.28-29).**
A tea tin (+1 sip) at D3-D4, the Elder Heartwood (+50 hp) at R2 D4 and 80 interior slivers (+2 hp) are all picked up below the sky line. If any of them also fills the new capacity, it is
a heal or sip refill in the deep. That goes against rule 9 ("only camp raises health or sips"), the "every restore below the sky line" cut, and OD16/OD18. *Needed:* one line saying all
capacity pickups add empty capacity, filled at the next camp. Also note that rule 9's "only camp" already has two exceptions, hives and the crack mend on yield.

**S-6 · Aprons move the forest constraint instead of removing it; test 36 measures the generator, not the marker.**
"Forest density is no longer capped" (36) is true. But every >2 m, >60° face, including every big boulder and ruin wall, now sits in a 3 m ring with no trunks or rocks. That means no trees
against any cliff and no tight piles of >2 m boulders, a look players will notice in "dark, closed" regions like the Hollowpines (T10-B-v3 l.34). That is the art and world cost T14 S-1 named, moved
from trees to rocks. The rule also doesn't say whether aprons apply inside interiors, or what the "foot" of a drop edge is. Test 36 is close to true by construction, because aprons are a hard
exclusion. The test that matters is doorway sites vs random face feet on features you can see from afar: face height, face width, foot slope, density just outside the apron.

### Nits
- **N-1 · Reload in a lethal tell.** The 0.84-1.20 s tell is long enough to kill the tab. You resume at ledger health with the enemy reset, which turns a death into a walk-up. No heal results, so it is acceptable,
  but say so. Both the death write and the ledger are async IndexedDB writes, so "in the frame" means "queued in the frame". A tab killed before either commits loses the death. The window is tiny.
- **N-2 · "Every change"** (42) during a 1.0 s sip that heals 50 means a write every frame. Define the events (hit taken, sip start/end, pickup).
- **N-3 · The eye band at 2.0 m and 2.56:1 has no margin** (0.599 < 0.6 m, my arithmetic). Any canvas wider than 2.56:1 fails at the collision distance (2.7:1 needs 2.11 m). See CF-7.
- **N-4 · Max health and stamina are now 250** (100 + 50×2 + 50). The table stops at 200. A +2 sliver is a 0.8-2% longer bar, so it may not *feel* like a reward (P3 "bars just get longer"). Ask in a playtest.
- **N-5 · Silent concept and T13 changes:** Pike step cut (Pike = reach, no cost); Maul "overhead can't be interrupted" dropped; other families' reach unstated; T10's 6 m doorway zone
  not retired in text; way-up timing (S-4). List them under "Changes" so the Director can log them.
- **N-6 · Rule 7 fixes a rate *and* a count.** 80 interior pieces at 1 per 6-12 min means exactly 8-16 h of interior route. If Stage 3 builds more, one of the two must give.
- **N-7 · Clock on death.** Does time advance on a death, and to when?
- **N-8 · Walk-in entrances need two scenes drawn at once.** Looking into a cave from outside, out of a hole floor at the sky, or down a hole from its rim means rendering the other scene through the
  opening. T1 F4's cheap option is a load door. Not in the scope list.
- **N-9 · Save code rollback.** "Load code" restores a pre-death camp layer, with no crack (at the cost of the trip's finds). It's single-player, so acceptable; say so.
- **N-10 · HANDOFF open (1) is stale.** OD19 (D-007) already confirmed strict. Length is 2,927 words against the ~1.5-page target. Not failed for length.

---

## Owner note (for the Director's brief, not a flaw)
The post-reach way up is a Designer addition. It (1) changes the accepted concept's "nothing before the win" for the way out, and (2) makes OD20's "long walk back up" 2 min
for lair fights, once the player has found the surface door. The rest of the design does **not** need it to cope with OD20: without it, a lair retry is a walk up through shortcuts
(≤15 min by the audit cap) with the same max-1 crack. Present it as **keep the way up / cut it**, with S-4 (c) and (d) attached. My view: keep it. It is post-reach, so P1 allows it, and it serves OD3's
"learnable and retryable". But the cost the owner accepted in OD20 is theirs to give up.

## Carry-forwards (CF-7+, for `tracker/carry-forward.md`)
| ID | Item | Stage | From |
|---|---|---|---|
| CF-7 | Tell-height tool at the widest supported canvas (browser bars shown); give 2.0 m collision a margin (0.599 < 0.6 m at 2.56:1); band relative to eye on uneven floors | 5 Art/tech | T14 CF-7, N-3 |
| CF-8 | Crack mend must not cost less than the walk-up it replaces (idle time counts today); test 6 must measure deliberate deaths | 4 Player + Duel Box | S-1 |
| CF-9 | Hole entrances: AI walks over them in pre-cut terrain; hole apron = clearing marker. Resolve before any hole entrance is placed, or defer holes with N-9 | 3 World | S-2 |
| CF-10 | Exactly-one-answer geometry: guard-moves must defeat the 3.0 m Sickles dodge and movement during the tell; define openings; dodge-window tool checks all dodges and walking | 4 Player | S-3 |
| CF-11 | Way up: bottom end before the reach (plain wall), visible opening, how the surface site is picked, no pieces, walkable (not "climb") until N-5; audit unreached finds near thresholds; rule 33 wording. Skylit shafts / holes need a walkable descent | 3 World | S-4, T14 CF-9, N-9 |
| CF-12 | Capacity pickups (tins, Elders, slivers, beads) add empty capacity, filled at camp | 2 cleanup / 4 Player | S-5 |
| CF-13 | Apron look and ground cost (no trees at cliff feet, no >2 m boulder piles); apron scope (outdoors only; drop-edge "foot"); a doorway-vs-face-foot feature test instead of test 36's clear-box check | 3 World / 5 Art | S-6 |
| CF-14 | Interior size budget: band thresholds imply 1.8 / 4.5 / 8.1 km of shortest path; pieces imply 8-16 h of route; reconcile rate vs count | 3 World | T14 CF-9, N-6 |
| CF-15 | Playtest: NN2 measure + 70/20/10 (test 8); close-range lock pitch 0° vs giant spectacle; is +2 per sliver felt? | 7 Playtest | T14 CF-10/11, N-4 |
| CF-16 | Two-scene rendering at walk-in entrances and hole floors (or load doors); per-event ledger write cost on phones | 5 Art/tech | N-2, N-8 |
| CF-17 | Weapon identity: state every family's reach; Pike has no cost now; Maul uninterruptible overhead dropped | 4 Player | N-5 |
| CF-18 | Log the accepted-concept changes (way-up timing, 6 m doorway zone → 3 m aprons, Pike step, Maul overhead) in the Bible when the core loop is approved | Director | S-4, N-5 |

Closed from T14 proposals: CF-8 (Spyglass on phone; rule 40) and CF-12 (OD9 ruling; settled by OD19). Existing **CF-3** and **N-3** (Stage 2) can close, with the hole remainder
moved to CF-9 and the apron remainder to CF-13.

---

```
HANDOFF
task:     #15 Review: core loop v2 (T15, fix loop 2 of 2, final)
from:     Critic  ->  to: Director
status:   done
files:    reviews/T15-coreloop-v2.md
summary:  PASS-WITH-NOTES (4/4/4/3). T14 M-1 and M-2 closed in structure: death = camp + max-1 crack, saved at 0 hp, survives reload,
          no spiral; nothing is restored below the sky line. 6 should-fix: crack mend undercuts long walk-ups, hole entrances break OD9
          (AI floats over them, apron ring marks them), rule 23 contradicts rule 25 and the Sickles' dodge, way-up gaps, pickup fill, apron cost.
evidence: Line- and rule-cited above. Rechecked: G1/G5/G10 table + flakes, DPS, 16 finds, 8-16 h pieces, 42° Spyglass, retry table 4/2 min,
          Saltback 2.4 m, eye band 0.599 m at 2.0 m/2.56:1, Sickles clear ≤5.2 m, G5 tell walk 3.1 m. All my arithmetic, not sources. Originality UNVERIFIED.
          Nothing committed.
open:     (1) Owner (via brief): keep or cut the post-reach 2-min way up. It changes the accepted concept's "before the win" and makes OD20's
          long walk 2 min for lair fights. My rec: keep.
          (2) None for the Bible. If the Designer can't make hole entrances OD19-safe in Stage 3 (CF-9), it becomes an owner question:
          does P1's clearance exemption cover a clearing around a hidden hole under OD19?
```
