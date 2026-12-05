# Review · Task #9 · Premise B v2 re-review (fix loop 1 of 2)

Critic · 2026-12-05 · Reviewed: `pitches/T8-B-v2.md` ("Past the Last Hill" v2, commit 8bc4057)
Against: `bible/00-vision.md` (APPROVED; NN1-7, OD1-15), `reviews/T6-premise.md` (my previous review),
`research/T7-phones.md`, `research/T1-tech.md` (Risk 6), `BLUEPRINT.md` (Designer standard "≤2 must-fix").
Line numbers refer to `pitches/T8-B-v2.md`. "My arithmetic", "my simulation" and "my inference" mark my own work.
No web search was run (same reason as T4/T6: it would send project names outside). Originality notes are from my own
knowledge and are **UNVERIFIED**.
Timing note: D-003 (OD13-15) was committed at ca56063, **before** v2 (8bc4057). Whether the Designer's task card included
D-003 is unknown to me; I treat the camp and owner-call mismatches below as routing items for the Director, not as
Designer flaws.

---

## Verdict: **FIX** (2 must-fix, both short edits). Loop 1 of 2.

| Rubric | T6 (v1) | T9 (v2) | Why |
|---|---|---|---|
| Fun / clarity | 4 | **4** | Premise still two clean sentences (l.6). The moment-to-moment (l.16-20) and two contrasting regions (l.31-32) make the game easy to picture. Held at 4 by the stair/"opens" ambiguity (M-2) and the 4-vs-5 verb miscount (S-5). |
| Scope | 3 | **3** | M on a stated L baseline is fair and like-for-like with A (l.45). Still undercounts follower species and far LOD (S-6), and the owner already approved the costlier camp tier (D-1). |
| Bible consistency | 3 | **3** | Big gains: NN7 numbers, OD8, OD10/OD12, OD13 all handled. New: the cairn rule leaks reward positions (OD9, M-1); the stair breaks the pitch's own pillar 1 (M-2); camps recommendation differs from OD14 (D-1); two owner calls already decided are re-asked (D-2). |
| Originality | 3 | **4** | Horned-grazer near-clone gone (X-3). A salt-plated rolling pangolin and a mist lynx are generic animal-boss ideas with no specific game echo I know of (UNVERIFIED). Cairn rule is still fresh. SotC structure accepted by owner (OD15). |
| Technical health | n/a | n/a | Pitch, not a build. |

---

## Q1 · Were the T6 items for B actually resolved?

| T6 item | Status | Evidence in v2 |
|---|---|---|
| **B-1** scope S understated, baseline unclear (must-fix) | **Partly** | Now "M on top of the shared structure", baseline stated as L "the same as A's" (l.45), itemised list (l.46-51), 0 new places from stairs (l.49). Not counted: follower species models/animations and their far representation; "one follow behaviour" already covers two different behaviours in the examples (riding a back, l.31; flying after, l.32). Camp Tier 2 is now owner-approved (OD14), which the pitch itself says moves scope to "the upper end of M" (l.51). See S-6, D-1. |
| **B-2** phones absent (must-fix) | **Resolved** | Impostor beyond ~150 m, knob drops mesh first and never the impostor, one full mesh resident, position-from-clock loop (l.35); 4-input touch scheme with soft lock, landscape only (l.36); prototype on a mid-range phone at minute 10+ with the ridge-visibility test (l.53-54). Sub-issues: S-4, S-5. |
| **B-3** cairns need a placement rule (should-fix) | **Resolved as asked, but the fix creates a new must-fix** | Random scatter, ≥150 m spacing, never on paths, 200 m exclusion around entrances/lairs/camps/loot, chain test (l.24). The exclusion radius was my own T6 suggestion; at the density the pitch now raises beaten regions to, it becomes a negative-space marker (M-1), and the chain test as worded cannot be passed (S-1). |
| **B-4** NN7 after a win undefined (should-fix) | **Partly** | Three classes defined; sentries static; only the honour guard stands down (~10%); interiors keep 100% (l.25-26). Gap: 20% of outdoor enemies are sentries that belong to neither named sentry group (S-3). |
| **B-5** enemy line ambiguous / wholesome (should-fix) | **Resolved** | Wildlife never attackable; beasts are real predators that flee until dawn and never die; sentries are material statues (l.25). Nit N-1 on the name "salt-jackals". |
| **B-6** "at its edges" vs graded distance (should-fix) | **Resolved** | Premise now "Out across that land" (l.6); near ring of younger giants, far ring of the oldest (l.23). |
| **B-7** post-win life thin (should-fix) | **Resolved (near the giant)** | Giant roams + sleeps visibly; new unattackable follower species; cairns thicken; stair (l.27); larks/ravens examples (l.31-32). Caveat: followers are invisible at ridge distance, so prototype test 2 effectively counts only the giant (S-6). |
| **B-8** post-win signals (nit) | **Partly** | Camp moved from the lair exit to "the region's edge on the home side" (l.40), which fixes the lantern-at-entrance case. The stair now "opens" an existing short interior (l.27), which raises a new and bigger problem (M-2). |
| **B-9** lore gaps, lair size (nit) | **Resolved** | "The journey is the test" (l.23); night behaviour (l.27); 6-10 m size band, no fliers (l.28). See S-4 on what 6-10 m measures. |
| **B-10** Kettlehill is a real place (nit) | **Resolved** (correctly escalated) | Owner call 3 (l.41). |
| **X-1** phones (must-fix) | **Resolved** | As B-2. |
| **X-2** "boss killing" vs yield (escalate) | **Resolved by owner (OD13)** | But the pitch still lists it as open owner call 1 (l.39, HANDOFF open 1). D-2. |
| **X-3** near-clone examples (nit) | **Resolved** | Saltback (pangolin) and Hushpaw (lynx); neither appears in A's roster (heron, moth, tortoise, musk-ox, eel, mole, jelly, salt crab, stag, sow; T5-A l.10). Brinehorn the ram is gone. |
| **X-4** SotC structure (owner awareness) | **Resolved by owner (OD15)** | Nothing in v2 leans closer to it: giants are now barn-sized, not cliff-sized (l.28). |

Summary: 10 resolved (2 of them by owner decision), 4 partly (B-1, B-4, B-8, and B-3 which is resolved as worded but
superseded by M-1).

---

## Q2 · The three proposed pillars (l.10-13)

**Testable?**
- **P1 "Sight is the only guide"**: yes. Two checkable rules: every visible place is reachable; no prop/light/sound/creature
  is positioned by a specific reward or lair. The second half is a clean OD9 audit rule. The first half, as worded, is
  untestable in a useful way at the world's edge (S-2).
- **P2 "Deeper is better"**: yes, and the best of the three. Both rejects are mechanical checks (rarity monotonic with depth
  inside one interior; fixed stats monotonic with distance).
- **P3 "The known world grows behind you"**: yes. Prototype test 2 (l.55, "more moving things in a 60 s view after the win")
  is a direct measurement of it.

**Non-overlapping?** Yes. P1 governs *how places are found* (signals), P2 governs *what is where* (value gradient), P3
governs *what a win changes*. P1 and P2 both touch reward placement but on different axes (signal vs value). No feature I
can think of would be rejected by two pillars for the same reason.

**Do they together cover the vision?**

| Vision element | Covered by | Gap |
|---|---|---|
| Exploration first (NN2, NN6) | P1, P2 (depth = value) | none |
| No markers (NN3, OD9) | P1 (second half) | none, though the pitch itself breaks P1 twice (M-1, M-2) |
| Living world (OD1, anti-goal "dead world") | P3 | **Only after wins.** P3 protects post-win change; nothing protects the first hours before the first win, which is where the dead-world risk is highest. |
| Gear-only power (OD2) | P2, partly | **No pillar rejects XP, levels, stat points or skill trees.** P2 says where gear is, not that gear is the only growth. |
| Combat and bosses (NN4, OD3, OD8) | P2 (stats only) | **No pillar covers fight feel.** The strongest combat rule in the pitch ("every giant move answered by exactly one of dodge, guard or punish", l.36) sits in the phone section, not in a pillar. Bosses are the game's stated goal (NN4). |

So: testable and non-overlapping, but they leave combat and gear-only progression to the Bible's NN/OD lists. That can be
acceptable (the ODs are canon anyway), but the owner should see it stated, not discover it. See S-7.

---

## Q3 · New problems introduced by v2

**Roaming giant and follower species as markers? Mostly no.** The giant only roams in a region the player has already
beaten, on a fixed loop, and followers only trail the giant (l.27). Nothing unexplored is revealed by *where the giant is*.
One rule is missing: the loop and sleep spot are "hand-cleared" (l.35) and the pitch invites the player to walk alongside.
A hand-authored loop will naturally be routed past the region's sights, which turns the giant into a guided tour toward
interior entrances still holding unfound deep rewards (NN5). P1's own reject list includes "any … creature whose position
depends on a specific reward/lair" (l.11). See S-8.

**Cairns thickening after a win: yes, this is a new marker problem (M-1).**

**Honour guard to stair: yes, this points at a specific place and contradicts P1 (M-2).**

**Region-only drawing of the giant (l.35)** is not needed for OD9 (a yielded giant in a beaten region reveals nothing new)
and costs the hook: the giant pops in when you cross an invisible region border, and is never visible from Kettlehill or
from a neighbouring region's ridge. See S-8.

---

## Q4 · Camps (for the Director, not the Designer)

- **OD14** (approved): "Human camps stay, in their cheapest form: **a few people**, no dialogue, no quests."
- **v2 owner call 2** (l.40): recommends **Tier 1, an empty camp** with people "implied, not shown", and calls Tier 2
  ("2-3 idle humans") a new character class.
- So the owner has already approved what v2 calls Tier 2, and v2 recommends something the owner did not choose.

This is partly a **Bible wording issue**: OD14 pairs "cheapest form" with "a few people", and v2 shows that a cheaper form
(no people) exists. Per my STOP AND ASK rule ("the flaw is in the Bible itself"), the Director should either (a) treat
Tier 2 as decided and have the scope read "upper end of M" (l.51), or (b) ask the owner one line: "did 'cheapest' mean
'no people shown' is fine?". The Brief must not present Tier 1 as the recommendation without that. (D-1)

---

## Q5 · Numbers: facts vs proposals

| Number | Line | Status |
|---|---|---|
| Cairn ≥150 m spacing, 200 m exclusion, 250 m / 30° chain | 24 | Labelled "proposals, tuned in playtest". OK. |
| Enemy mix ~70/30, honour guard ~1/3 of sentries, ~10% stands down | 25-26 | Labelled "Proposed"; arithmetic consistent (30% × 1/3 = 10%). But see S-3. |
| Size band 6-10 m | 28 | A design rule, fine; but height vs length undefined (S-4). |
| Impostor beyond ~150 m; 8 dir × 4 frames | 35 | Stated as design in the body; marked as proposal only in the HANDOFF (l.68). Acceptable, better marked inline. |
| "an 8 m giant 500 m away is ~6 px tall" at 480 px width | 35 | Marked "my arithmetic", but **the field of view is not stated and the result depends on it.** My arithmetic: 8/500 = 0.016 rad; at 480 px across a 90° horizontal FOV that is ~3.8 px; ~6 px needs a horizontal FOV of about 66°. Treat as 3-6 px, FOV-dependent. (N-2) |
| "At most one full giant mesh resident (T7 F5)" | 35 | A reasonable design rule, but T7 F5 does not say it; it says to stream under a fixed memory ceiling. Cite as "derived from". (N-3) |
| "heights baked from the frozen seed" | 35 | No decision anywhere freezes the seed. And T1 Risk 6 is about **generator code** changing, which a frozen seed does not prevent. Partly addresses T6's concern. (N-4) |
| 30 animations | 46 | My arithmetic agrees (10 × 3). |

No number is presented as measured. Good discipline overall; N-2 to N-4 are precision fixes.

---

## Issues

### Must-fix

**M-1 · The cairn exclusion radius plus "thickening" becomes a negative-space marker (OD9, the pitch's own P1).**
Evidence: l.24 "never within 200 m of any interior entrance, lair, camp or loot" and "after a win, that region's cairn
density rises to home level". A cairn's position therefore *depends on* where loot and entrances are (pushed away from
them), which is exactly what P1 rejects (l.11). It is also learnable: "standing at a cairn means nothing is within 200 m".
How strong the signal is depends on density. My simulation (random scatter with the pitch's 150 m spacing, 2 km × 2 km,
scratch script, not a source):

| Cairn density | Share of land within 200 m of a cairn |
|---|---|
| 2 / km² | ~24% |
| 5 / km² | ~51% |
| 10 / km² | ~78% |
| 20 / km² | ~99% |

At sparse frontier density the effect is weak. But in a **beaten** region raised to "home level", most of the land is
cairn-covered and every remaining interior entrance and outdoor loot spot sits in a cairn-free hole: the dense field
draws a ring around exactly the places the player has not found. "Home level" density is not given, so the size of the
effect is unknown, but the rule pushes in the wrong direction. **This is partly my fault**: the T6 B-3 fix asked for "never
within a set distance of any interior entrance". The correct property is **independence**, not avoidance: cairn positions
should carry no information about rewards in either direction. Fix (one line): drop loot from the exclusion list, and shrink
the entrance/lair exclusion to "not at the door" scale (tens of metres, proposal), so a cairn is never read as a door sign
and a missing cairn means nothing.

**M-2 · The honour-guard stair contradicts P1 twice and its pre-win position is undefined.**
Evidence: l.27 "the honour guard freezes into a stair or arch that **opens** one of the region's *existing* short
interiors"; l.20 "a new crystal stair climbs the sea cliff"; P1 l.11 "If you can see it you can reach it … *Reject:*
unreachable vistas; any prop … or creature whose position depends on a specific reward/lair".
- **(a) Gating.** If the stair "opens" the interior, that interior was unreachable until the win. If its entrance (say, on
  the sea cliff) was visible, it was an unreachable vista, and its rewards were boss-gated. P1 rejects that.
- **(b) Pre-win marker.** The honour guard is "one cluster outdoors" of statues that "wake when you come near" (l.25). For
  them to freeze into a stair to that interior, they must stand at the foot of it before the win. A cluster of guardian
  statues at the base of a cliff is a creature placement that depends on one specific place, which P1 rejects. If instead
  they stand at the lair entrance (as "honour guard" implies), they signpost the lair (NN4) and cannot become a stair to a
  different interior. The pitch never says which.
- **(c) Post-win.** A conspicuous new structure appearing in a known region and leading to one unexplored interior is a
  pointer. T6 accepted the stair "as access, as long as it opens a new place, not a chest", and v2 meets that. But only
  if (a) and (b) are solved.
Fix (two lines): the short interior is **reachable before the win by another route** and the stair is a shortcut; the honour
guard's pre-win cluster stands at the foot of that shortcut and nothing marks it as special beyond being sentries (or drop
the "honour guard" name and say the stair is made from ordinary sentries near the region's most-climbed cliff). Then fix
the scope line (l.49) to match.

### Should-fix

**S-1 · The cairn chain test cannot be passed, and it rejects "the seed".** l.24: "A generator test rejects the seed if 3+
cairns form a chain (each within 250 m of the next, heading within 30°)". My simulation (same set-up as M-1): probability
that a 4 km² patch contains at least one such chain is ~0.01 at 2/km², ~0.36 at 5/km², ~0.98 at 10/km², ~1.00 at 20/km².
Over a world of tens of km², and certainly at "home level" in beaten regions, practically every seed fails. Also, l.35 bakes
the giants' loop heights "from the frozen seed": if "the seed" is the world seed, it cannot be both frozen and rejected.
Fix: cairns get their own seed, and the test removes or moves the middle cairn of any chain instead of rejecting a seed.

**S-2 · P1 "If you can see it you can reach it" has no edge rule.** The premise is "a land nobody has ever walked to the
end of" (l.6), Saltglass Flats has a sea cliff (l.20), and OD1 wants "views that pull you to the horizon". Far mountains,
the sea and the world's boundary are visible and (presumably) unreachable. As worded, P1 rejects every horizon backdrop and
every boundary. Fix: scope it ("every place inside the world's bounds that looks walkable is reachable") and say what the
edge of the world looks like.

**S-3 · 20% of outdoor enemies are unassigned.** l.25: two sentry groups only, the honour guard ("one cluster outdoors")
and deep-keepers ("inside interiors"). The outdoor mix is ~30% sentries, of which the honour guard is "about a third". The
other ~20% of outdoor enemies are sentries that are neither honour guard nor deep-keepers (my arithmetic). Name the third
group (e.g. outdoor keepers at ruins) or change the mix.

**S-4 · Will anyone see the giant from the ridge? Size and camouflage both work against the hook.** Prototype test 1 (l.54)
and the hook (l.8) depend on seeing the yielded giant far away. (a) "Barn-sized (6-10 m)" (l.28) does not say height or
length. A pangolin or lynx 8 m long stands perhaps 3-4 m tall (my inference), which halves N-2's 3-6 px to roughly 1.5-3 px
at 500 m. (b) Both examples are camouflaged against their own region **by design**: Saltback is "plated in salt" on white
salt pans (l.31), Hushpaw is "moss-grey" and "fades into mist" in dark pines (l.32). Fix: state height, and give yielded
giants a rule that keeps them readable at distance (contrast with the region palette, silhouette, or movement in open
terrain), or accept that the far view relies on motion alone and test that.

**S-5 · Touch: the swipe-to-dodge gesture collides with drag-to-look, and the count is 5 actions, not 4.** l.36: tap =
strike, hold-release = heavy, hold button = guard, swipe = dodge, + contextual button. T7 F1 sets look as "swipe anywhere
else on the screen" (the right side). A swipe-dodge and a drag-look on the same thumb need a speed/length threshold, and a
misread mid-boss is either an unwanted dodge or a missed one. T7 F2 also flags "holding a block" as the weakest point on
touch, and Hushpaw's combo is answered by guard (l.32). Fix: name where the dodge swipe lives (e.g. a zone or the guard
button) and add "dodge vs look misfires" to the prototype tests. Say "4 inputs, 5 actions".

**S-6 · Followers: scope and far view are uncounted.** l.48 "10 small follower species sharing one follow behaviour".
Examples already need two behaviours: riding the giant's animated back (larks, l.31) and flying after it (ravens, l.32).
Each species also needs a model and at least walk/idle/sleep animations (another ~30, my arithmetic by analogy with l.46).
Beyond ~150 m the giant becomes an impostor; the followers have no far representation, so in prototype test 2 (60 s view
from the ridge) they are invisible and P3's "more moving things" is carried by the giant alone. Count them, or say they are
near-only.

**S-7 · State what the pillars leave to the Bible.** Q2: no pillar rejects XP/levels (OD2), none covers fight feel (OD3,
NN4), and P3 protects life only after wins. Either widen P2 ("Deeper is better, and finds are the only growth"; reject XP,
levels, stat points) and P3 (life before and after wins), or add one line under the pillars: "combat feel and gear-only
power are governed by OD2/OD3, not by a pillar". The owner should see the choice at Gate 1.

**S-8 · The roaming loop needs a routing rule, and region-only drawing costs the hook.** l.35: a "hand-cleared" loop with a
visible sleep spot, drawn "only inside its own region". Add: the loop and sleep spot are routed for clearance only and keep
no fixed relation to interior entrances (same independence rule as M-1), so following the giant is not a tour of unfound
places (P1, NN5). And since a yielded giant reveals nothing new, drawing it from neighbouring regions and from Kettlehill
would serve OD1 ("views that pull you to the horizon") and the hook; if memory is the reason for region-only drawing, say so
and handle the border pop-in.

### Nits

**N-1 · "Salt-jackals"** (l.17) reopens B-5's ambiguity in name only: are they real jackals (beasts, flee) or salt
(sentries, crumble)? l.25 says beasts are real predators; pick a name that says so.

**N-2 · The 6 px figure needs its FOV** (Q5). 3-6 px across common FPS fields of view, before S-4's height correction.

**N-3 · "(T7 F5)"** is cited for "at most one full giant mesh resident"; T7 F5 says "stream under a fixed memory ceiling".
Cite as derived.

**N-4 · "Frozen seed"** (l.35) is not decided anywhere and does not address T1 Risk 6 (generator code changes move the
ground). Say "baked against the final terrain; rebake if the generator changes".

**N-5 · Where beaten beasts flee** (l.25, "flee until dawn"). If they flee to a den or an interior, a fleeing beast is a
guide. Say "away from the player, never to an entrance".

**N-6 · Lock points "at chest height"** (l.36) on a giant whose main attack is rolling in a ball (l.31). Where is the lock
point while she rolls?

**N-7 · Honour guard lore.** It "guards" a short interior that is not the giant's lair (l.25-27), so the name says one
thing and the placement another (ties to M-2).

### For the Director (routing, not Designer flaws)

**D-1 · Camps: v2 recommends Tier 1 (empty camp); OD14 approved "a few people".** See Q4. Possibly a Bible wording
ambiguity ("cheapest form" vs "a few people"); ask the owner one line or treat Tier 2 as decided and set scope to upper M.

**D-2 · Two owner calls are stale.** Owner call 1 (yield, l.39) is OD13; owner call 2 (camps, l.40) is OD14. Only
Kettlehill (l.41) and the name search (HANDOFF open 4) are still open. The Brief must not re-ask decided items.

---

## Why FIX and not PASS

v2 is a real improvement: 10 of 14 items are resolved, the phone section is concrete and testable, the NN7 rule is the
clearest in any pitch so far, and the pillars are testable and distinct. But both must-fixes sit in the premise's
**signature features** (the cairns and the post-win stair) and both break **P1, the pitch's own first pillar**, which is
what goes to the owner at Gate 1. Each is a one- or two-line edit. With M-1, M-2 and S-1 fixed, and S-2/S-7 stated, I
expect to PASS loop 2.

---

```
HANDOFF
task:     #9 Re-review: Premise B v2 "Past the Last Hill" (fix loop 1 of 2)
from:     Critic  ->  to: Director (-> Designer B for loop 2)
status:   needs-fix
files:    reviews/T9-premise-v2.md
summary:  FIX, 2 must-fix (short edits). 10/14 T6 items resolved, 4 partly. M-1: 200 m cairn exclusion + post-win "home
          level" density draws holes around unfound entrances/loot (OD9, P1); fix = independence, not avoidance. M-2: honour-
          guard stair "opens" a gated interior (P1 unreachable vista) and its pre-win cluster marks that spot.
evidence: Line-cited table Q1 and issues; bible/00-vision.md NN3-7, OD1-3, OD9, OD13-15; T7 F1/F2/F5; T1 Risk 6.
          Cairn coverage and chain-test rates are my own simulation (2 km x 2 km random scatter, 150 m spacing), not a source.
          Pixel sizes are my arithmetic. Originality notes from my own knowledge, UNVERIFIED. No web search run.
open:     (1) Owner via Director: OD14 says camps "in their cheapest form: a few people"; v2 shows an empty camp is cheaper.
              Is Tier 2 (2-3 idle people) decided, or is an empty camp acceptable? (Bible wording, D-1.)
          (2) Owner: keep the name Kettlehill (real village)? (still open)
          (3) Owner: approve a title/name search before any public use (open since T4).
```
