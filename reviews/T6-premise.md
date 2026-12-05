# Review · Task #6 · Stage 1 premise pitch-off (T5-A vs T5-B)

Critic · 2026-12-05 · Reviewed: `pitches/T5-A.md` ("Landtender", caretaker), `pitches/T5-B.md` ("Past the Last Hill", adventurer)
Against: `bible/00-vision.md` (APPROVED; NN1-7, owner decisions 1-10), `reviews/T4-concept.md` (my previous review),
`research/T1-tech.md`, `research/T2-exploration.md`, `research/T7-phones.md`, `BLUEPRINT.md` (Designer standard: "A and B
must really differ", "≤2 must-fix").
Line numbers refer to the pitch files as they are now. Both pitches are one long paragraph per bullet, so one line number can
cover several sentences. "My arithmetic" / "my inference" mark my own reasoning.
**No web search was run** (same reason as T4 X-2: a name search sends the project's invented names outside; that needs the
owner's approval). All originality notes below come from my own knowledge of existing games and are **UNVERIFIED** by a source.
Note on timing: `research/T7-phones.md` was committed after both pitches (git log: pitches 09:42, T7 09:45), so the Designers
could not cite it. Owner decision 10 (phones) was already canon, though, so the phone gaps still count.

---

## Verdicts

| | Pitch A "Landtender" (caretaker) | Pitch B "Past the Last Hill" (adventurer) |
|---|---|---|
| **Verdict** | **FIX** (3 must-fix, one of them an owner call) | **FIX** (2 must-fix, both short edits) |
| Fun / clarity | 3 | 4 |
| Scope | 2 | 3 |
| Bible consistency | 2 | 3 |
| Originality | 2 | 3 |
| Technical health | n/a (pitch, not a build) | n/a (pitch, not a build) |

**Stronger pitch: B.** It is the simpler and more wholesome premise, it explains itself in two sentences with no extra
paragraph, it serves NN2 directly ("the premise is go further"), and it avoids A's closest originality echo. A has the
better *after-win* package (weather, new species, an explicit NN7 rule) and the stronger emotional payoff. A clean merge
exists (see the end).

---

## Q1 · Simple, wholesome, and still "boss killing"?

**Two-sentence test.**
- **B passes cleanly.** Line 6 is two sentences and needs nothing else: you are from the town in the middle, ten proud giants
  at the edges want a challenger, go find them and win. A child could repeat it.
- **A passes only on the letter.** Line 4 is two sentences, but it carries three ideas a player has to accept (the giants are
  sick; their fever dreams become the monsters; hitting them cures them). The pitch then needs a separate paragraph, "Why
  fighting is kind" (line 10), to defend the third. "The fever can't be soothed away; it has to break" is an assertion, not a
  reason. A player will ask "why does hitting a sick animal make it well?", and the game has no answer.

**Wholesome.**
- **B:** a sporting duel with a proud creature that bows when it loses (line 10). Clearly wholesome. One gap: "territorial wild
  beasts" (line 10) — see B-5.
- **A:** the caretaker frame is warm, wildlife "cannot be attacked" (line 9) and frets burst into hail/salt/ash, never gore.
  But the core image is **beating a sick, feverish animal** (a sow, a tortoise, a heron) until it gets better. That is the
  least wholesome picture in either pitch, and it sits at the centre of A, in every boss fight.

**Bosses that do not die (owner call, not a flaw by itself).** The owner's own words are "Exploration mixed with **boss
killing**". Both pitches make bosses survive (A line 10 "They never die"; B line 10 "yields; it does not die"). That conflicts
with nothing in the non-negotiables (NN4 says "defeat"), and owner decision 6 asks for "wholesome", so it is a fair reading.
I flag it as an owner call. Does it hurt the fantasy?
- **B: no.** The boss is a proud, dangerous opponent, the fight is a real contest, and the bow is a triumph. The "I beat the
  hard boss" fantasy (Elden Ring mood reference: "hard and memorable bosses") survives intact.
- **A: partly yes.** The fight is reframed as treatment. The climax is "you watch it climb out into the light" (line 14),
  which is lovely, but the player is a nurse with a sword, not a boss-killer. A also **does not raise this as an owner
  question** (its open items, lines 30-33, never mention it), while B does (line 34). See A-5.

---

## Q2 · Owner decision 9 (no reward-tied hints) and NN4 (lairs not signposted)

Test (same as T4 Q1, now owner canon as OD9): a signal is a **trace** if it would be there whether or not a reward/lair is
nearby. It is a **marker** if its position depends on where a specific reward or lair is. NN3 separately bans "clue trails".

**B · explorers' cairns (line 9): CONDITIONAL PASS — a trace as written, but one placement rule is missing.**
- Pass: their density is a function of distance from Kettlehill only, "never on loot or lair doors". Distance from home is
  information the player already has (the town on a hill in the middle is visible), so the cairns add mood, not a pointer.
- "The last cairn in each direction marks where everyone before you turned back" tells the player "you are past the known
  world". That is region-scale information (OD9 allows "large things": landmarks, region weather, terrain). Pass.
- **Missing rule:** in the real world a cairn *is* a trail marker. If the cairns are placed along walkable routes, or in lines,
  they become a **clue trail** (NN3) that leads wherever the route leads — very likely a cave mouth or a deep-interior
  entrance, because those sit at the ends of routes. "Placed by distance from home only" sets *how many*, not *where*.
  The pitch must add: cairns are scattered, never in a chain a player can follow, and never within a set distance of any
  interior entrance. Without that, the feature fails OD9 in practice. (B-3)

**B · other signals.** The roaming giant, the stairs and the trail camp all appear **after** a win, at places the player has
already found, so they cannot reveal an unfound lair. Two edge cases (nits, B-8): camp lanterns stand at a deep-interior
entrance whose side branches may still hold unfound deep rewards (NN5); and a new crystal stair "up the sea cliff" (line 17)
leads to "new ledges" (line 13) — fine as access, as long as each ledge is a new *place*, not one reward chest that the stair
exists to point at.

**A · fever weather and frets: FAIL as written (must-fix A-2).**
- The premise says the Tenders' "restless dreams spill across it as monsters" (line 4). The natural reading is that frets,
  and the "fever weather" (line 11), come *from* the sleeping Tender. If density or intensity rises toward the source, it is a
  hot/cold gradient that leads straight to the lair: a reward-tied signal (OD9) and a signposted boss (NN4).
- The pitch's own play line confirms the risk: "hilltop, then you spot **a strange weather column**, walk, ..., a cave, ...,
  you find the sleeping giant" (line 14). A point weather column that the player walks to, then a cave, then the boss, is the
  exact pattern T4 B-6 warned about, and OD9 now forbids.
- A says danger grows "with distance from home" (line 9), which is the safe rule, but it never says fret density and fever
  intensity are *independent of distance to the lair*, and its lore says the opposite.
- **What would pass:** fever weather is region-wide and uniform (as in "endless hail", line 11); no point column, or any point
  column is never at/over the deep-interior entrance; fret density depends only on distance from the hearth and time of day.

**A · other signals.** The lair "at the bottom of its region's deep interior" (line 10) is good for NN4 and has a real reason
(a sick animal hides in the deepest den). The hearth garden (line 11) shows which regions are done, not where anything is —
region-level, allowed (nit A-9).

---

## Q3 · NN7 (enemies throughout) after wins

**A: still populated, but the lore fights the rule (A-4).**
- Line 11 (4): overworld fret density halves after a win; interiors unchanged. That is the only explicit, numbered NN7 rule in
  either pitch, and I credit it. Half of an unknown base is still unknown, but the world is not emptied.
- The problem: frets *are* the Tender's fever dreams (line 4, 9). Once the fever breaks, the premise says the dreams should
  stop. "Halves" is a balancing patch with no in-world reason, and the lore pulls toward zero. A future designer following
  the lore will empty the region. Give the remaining frets a reason (e.g. frets are dreams of *all* sick Tenders, so they thin
  out as the land gets well, but never go away until the end).

**B: unknown as written (B-4).**
- Line 10: "its crystal or stone sentries stand down"; line 13: they "freeze into arches and stairs". The pitch never says
  what share of a region's enemies are sentries, or whether the sentries inside the deep interior also stand down.
- If sentries are most of the enemies, a beaten region keeps only "territorial wild beasts", and a beaten deep interior (an
  hours-long space, NN6, with deep rewards still in it, NN5) could become enemy-free. That breaks NN7 for the interiors.
- Mechanical consequence: a sentry that becomes a stair at a fixed cliff must stand at an authored spot. So sentries are
  **static guards**, not roaming enemies; the moving enemies in the overworld are only the beasts. Say so, and give each class
  a share.

---

## Q4 · Dead-world anti-goal: do the post-win changes really add life?

| After a win | A | B |
|---|---|---|
| New moving thing | woken Tender on a slow loop, visible from hilltops (line 11) | yielded giant roams the region **by day** (line 12); where it goes at night is not said |
| Weather | fever weather becomes a *new*, kind weather, e.g. hail → slow snow + aurora nights (line 11) | unchanged (nothing to change; nothing is broken) |
| Wildlife | one new species arrives (line 11); hares follow the giant's tracks (line 12) | none added |
| Enemies | overworld frets halve; interiors unchanged (line 11) | sentries become static stairs/arches (line 13); share unknown |
| People / home | a living thing from the region moves into the hearth garden (line 11) | 2-3 idle Kettlehill folk + lanterns at a trail camp (line 14) |
| Net | **clearly more life**: +1 giant, +1 species, new weather, home grows; −50% overworld frets | **more *stuff*, not clearly more *life***: +1 giant (day only), +2-3 idle people, but moving enemies are swapped for static architecture |

Verdict: **A's package adds life; B's mostly adds geometry and a camp.** B's "the known world grows behind you" (line 16, 19)
is a strong theme, and nothing in B goes back to "normal" (T4 B-4 is fixed). But turning moving sentries into stairs
converts motion into scenery, which is the dead-world direction. B would be stronger with A's "a new species follows the giant"
(T4 F4 / T2 F4: wildlife "dictates the tone of each place").

---

## Q5 · Originality

Both pitches avoid copied names, characters and art. The issues are **premise and structure echoes**. Per my LIMITS, the first
one triggers STOP AND ASK through the Director.

**A · "sick guardians, a caretaker, fight to cure" — close echo (must-fix A-1 / owner call).** From my knowledge (UNVERIFIED by a
source):
- **Pokémon Legends: Arceus (2022)**: each region has a giant "Noble" guardian creature that has gone **frenzied** from a
  strange affliction; **Wardens** are the people whose job is to **look after** them; the player calms each one in a boss
  fight built on **dodging** its attacks, after which it returns to its calm self. A's premise (region guardians fallen sick,
  you are the caretaker, a dodge-timed fight breaks the sickness, the creature goes back to work) matches that setup closely,
  including the caretaker role. Its snow-region guardian is also a huge ice beast, like Old Woolback in the Rimefold.
- **The Legend of Zelda: Breath of the Wild (2017)**: four giant animal "Divine Beasts" (elephant, bird, lizard, camel), each in
  its own region, taken over by an evil; you free each one and it **moves to a new place in the overworld** as a visible giant
  landmark. That is close to A's hook (line 6, 11-1): "the woken Tender now walks the overworld … a moving landmark".
- **Princess Mononoke (film, 1997)**: giant animal gods of the land (boar gods, a stag-like Forest Spirit) driven mad by a
  sickness/curse. A's roster has "a stag made of ember" and "a sow under a hill of moss" (line 10).
- None of these is copied, and A says itself that the trope is familiar (line 30). But the *combination* (regional guardian
  beasts + sickness/frenzy + caretaker role + fight to calm + freed beast relocates as a landmark) is specific. **STOP AND
  ASK:** the owner should accept this on purpose or have it varied before A's frame is chosen or merged.

**B · "proud giants who want a worthy challenger" — genre trope, no specific copy found.**
- "Ancient powers waiting for a worthy challenger, who honour you when beaten" is a broad trope (trials, champions, "prove
  yourself" bosses). The "a young person leaves the home town to challenge N champions across the land" shape echoes the
  Pokémon gym challenge in outline only. I know of no game whose premise matches B closely.
- "Explorers' cairns that stop where others turned back" is fresh as a world rule, as far as I know.

**Both · "find N giant creatures spread across a vast land and fight each one" (owner awareness).** This is the structure of
**Shadow of the Colossus (2005)**: sixteen huge, mostly animal-like creatures, one per area of a large land, found one at a time
(that game does use a guiding light, which ours bans). Both pitches share it, both invert its ending (the creatures live), and
the Bible already requires "10 bosses hidden across the map", so the echo is partly built into the vision. Not a blocker; the
owner should know. (A's hill-sized, ridge-sized bosses lean closer than B's "cliff-sized" ram.)

**Names (no search run; UNVERIFIED).** From my knowledge only:

| Name | Pitch | Known collision |
|---|---|---|
| Landtender | A | none known to me |
| Great Tenders, Frets, Old Woolback, Rimefold | A | none known as game names. "Frets" is a common English word (guitar frets); low risk |
| Kettlehill | B | **real place names**: I believe Kettlehill is a village in Fife, Scotland, and "Kettle Hill" is the 1898 battle site in Cuba. Not a game; low risk, nit |
| Proud Ten, Old Brinehorn, Saltglass Flats | B | none known to me |
| Past the Last Hill | B | none known to me |

Owner approval for a real name search is still open from T4 (X-2).

---

## Q6 · Scope: roaming giants, camps/NPCs, the T1 plan and PHONES (owner decision 10)

**Shared cost: roaming giants (both pitches' signature feature).** Neither pitch costs it against T1/T7.
- **Visible from hilltops / ridges** (A line 11; B line 12) needs a far LOD or impostor of each giant beyond the fog. T1 F2
  found no safe draw distance (UNVERIFIED), and T4 A-4 already flagged this for A's Crowns. Here the far object also *moves*
  and is *animated*.
- **Ground contact at distance.** T1 F1 streams detailed terrain only around the player. A giant seen far away walks on
  unloaded or low-detail terrain, so its feet will float or sink unless its loop is pre-baked against the final terrain.
  T1 Risk 6 makes that fragile: any generator change during development moves the ground under every baked loop.
- **Clearing its path.** A hill-sized animal walking through instanced forest (T1 F5) clips through trees unless the loop
  is kept clear of scenery, landmarks, interior entrances and (B) camps. That is per-region authoring, not "a path loop".
- **Out-of-range simulation.** The giant must be in the right place when the player arrives. A deterministic
  position-from-time loop solves it cheaply (my inference); "roams the open region" (B line 12) is vaguer than A's "slow loop".
- **Phones (T7).** T7 F3: budget for minute 10+ (throttling) and keep a dynamic quality knob that *lowers view distance*. T7 F5:
  phones are limited by resident memory. The giant hook needs *longer* view distance and a large animated model resident
  outdoors at all times. On a hot phone the knob will cut exactly the thing the hook depends on. **Neither prototype runs on
  a phone** (A line 18, B line 22), and neither pitch mentions phones or touch at all. (X-1, must-fix for both.)
- **Touch combat against giants (T7 F2).** Touch melee shrinks to about 3-4 verbs with soft target-lock. Soft lock on a hill- or
  ridge-sized body (A: heron, mole "the size of a ridge", a "lantern-jelly in the sky", a moth) has no obvious target point,
  and flying bosses are hard to reach with melee-first combat (OD3). B's ram ("headlong charges and crystal spray", line 17) and
  A's musk-ox (charge + ice rings, line 12) are both readable with dodge + attack, which is good.

**A · scope "L" (line 17) counts only "10 bosses plus 10 calm overworld versions".** Missing from the count: **10 new wildlife
species** (each a model + animation + behaviour), **10 kind-weather variants** on top of 10 fever weathers (20 weather sets),
**10 hearth-garden gifts**, a fret type per region with day/night density, and the pathing/LOD work above. L is the right
*label*; the list under it is incomplete, so the Brief would understate A too.

**B · scope "S on top of the shared structure" (line 21) is understated again (repeat of T4 B-2).**
- **Human NPCs.** The camp folk are the **only human characters in the game** (the player is first-person and has no body
  model). One camp prefab does not cover a new character class: human models, rig, idle animations, night behaviour, lanterns
  (lights or emissive sprites; light cost on phones UNVERIFIED, measure at Stage 5), and a place in the phone memory budget.
- **Stairs and new ledges.** Each region needs authored stair/arch geometry at fixed spots *and* the new ledges they open (line
  13). A ledge with nothing on it is the dead-world anti-goal; a ledge with something on it is new content per region.
- **Roaming giant** costs as above, plus a day/night behaviour (line 12, "by day") that A does not need.
- Fair label: **M** on top of the shared structure. And note that A's "L" and B's "S" are measured from different baselines
  (A includes the bosses, B excludes them), so the Brief must not show "L vs S" as a like-for-like difference.

---

## Q7 · Do the two pitches really differ this time?

**Better than T4, but they converge on structure.**
- **Real differences:** motive (sickness/cure vs pride/duel), player role (caretaker vs explorer), tone (gentle restoration vs
  frontier adventure), what a win adds (weather + species + home garden vs stairs + human camps), traces (the Tenders' old
  work vs explorers' cairns), NPCs (cut vs idle camp folk). For a *premise* decision, that is the part that matters, so the
  owner gets a real choice of tone.
- **Shared, nearly identical:** ten giant animal bosses that survive; a home in the middle; "danger grows with distance from
  home"; lair at the bottom of the region's deep interior; enemies made of the region's material that crumble with no gore;
  the beaten boss roams as a visible landmark; a new pillar about wins *adding* to the world (A line 15, B line 19); the same
  prototype and the same test (A line 18, B line 22).
- **The worked examples are near clones:** A's "Old Woolback, a musk-ox the size of a barn … charge … once it wakes, it grazes
  the high terraces **at dawn**" (line 12) vs B's "Old Brinehorn … a cliff-sized salt ram … headlong charges … he grazes the
  flats **at dawn**" (line 17). Same "Old ___" naming, same horned grazer, same charge attack, same dawn grazing. The owner will
  read the two examples side by side and see one boss. (Shared nit X-3.)
- Much of the convergence comes from both Designers fixing the same T4 issues (B-4, A-3/B-5), which is expected and fine.

---

## Pitch A · issues

### Must-fix
**A-1 · Premise is a close echo of an existing game's setup (STOP AND ASK).** Regional guardian beasts fallen into a
sickness/frenzy, a caretaker role, a dodge-timed fight that calms them, and the freed beast relocating as an overworld landmark.
Evidence and comparisons in Q5 (lines 4, 6, 10, 11). Fix: the owner accepts it on purpose, or the Designer varies the frame
(the simplest variation is to drop the sickness entirely, which is what B does).

**A-2 · Fever weather and frets risk a homing gradient to the lair (OD9, NN4).** "Dreams spill across it as monsters" (line 4)
makes the Tender the source; "spot a strange weather column, walk … a cave … the sleeping giant" (line 14) is the walk-to-the-
beacon loop. Full reasoning in Q2. Fix: one rule that fever weather is region-wide and uniform, no point column at a lair
entrance, fret density set only by distance from the hearth and time of day.

**A-3 · Phones (OD10) absent; the signature feature is the phone's weak spot.** See X-1.

### Should-fix
**A-4 · NN7 rule contradicts the lore.** Fret density halves after a win (line 11), but frets are the Tender's fever dreams
(line 4, 9), so the premise implies zero once the fever breaks. Give the remaining frets an in-world reason. (Q3)

**A-5 · "Boss killing" deviation not raised, and the fight-to-cure image weakens the fantasy and the wholesomeness.** Line 10
"They never die" changes the owner's own words without an open item (lines 30-33). Beating a sick animal well is the least
wholesome image in either pitch and needs a "why", which line 10 asserts rather than gives. (Q1)

**A-6 · Scope list under "L" is incomplete.** Missing 10 new species, 10 kind weathers (20 weather sets in total), 10 garden
gifts, per-region fret types, and the roaming-giant LOD/terrain/path work. (Q6)

**A-7 · Boss scale vs lair and combat.** Hill-sized heron, ridge-sized mole, a sky jelly and a night moth all sleep "at the
bottom of its region's deep interior" (line 10), a separate interior scene (T1 F4), then climb out to walk the overworld. The
lair spaces must be cavern-sized, flying bosses in a cave bottom are odd, and melee-first combat with soft lock on touch (T7 F2)
against a ridge-sized body has no clear target. Pick a size band that melee can read.

### Nits
**A-8 · Causal gaps in the lore.** "The fever burns hotter the older the Tender is. That is why danger grows with distance from
home" (line 9) skips a step: nothing says older Tenders live farther out. "A moth that carries the night" and "an eel that keeps
the river running" (line 10) imply night and rivers are broken while they are sick, which clashes with a working day/night
cycle and with "the Tenders' old work still runs" (line 9).

**A-9 · The hearth garden is a diegetic ten-slot trophy shelf.** It shows which regions are done (region-level, allowed by OD9),
and it is charming. Just do not let it grow into a "% restored" meter by another name (A cuts that meter, line 16).

**A-10 · Night is the peak load.** "More frets at night" (line 9) puts the highest enemy count at the time when a phone has been
running longest and is hottest (T7 F3). Cap night density on the quality knob.

---

## Pitch B · issues

### Must-fix
**B-1 · Scope "S" is understated again (repeat of T4 B-2) and not comparable with A's "L".** Missing: the human NPC character
class (the only humans in the game), authored stair geometry and new-ledge content in 10 regions, the roaming giant's
LOD/terrain/path work and its day/night behaviour. Fair label: M on top of the shared structure. State the baseline so the Brief
does not show "L vs S". (Q6)

**B-2 · Phones (OD10) absent; the signature feature is the phone's weak spot.** See X-1.

### Should-fix
**B-3 · Cairns need a placement rule to stay a trace (OD9, NN3 "clue trails").** "By distance from home only" (line 9) fixes the
count, not the position. Add: scattered, never chained into a followable line, never within a set distance of an interior
entrance. (Q2)

**B-4 · NN7 after a win is undefined.** Which enemies are sentries, what share they are, and whether deep-interior sentries also
stand down (line 10, 13). If they do, beaten deep interiors go empty (NN6/NN7). Also say that sentries are static guards, since
they must freeze at authored spots. (Q3)

**B-5 · The enemy line is ambiguous and touches "wholesome".** "Enemies are territorial wild beasts and sentries made of their
region's own stuff … Beaten, they crumble back into it" (line 10). If the beasts are real animals, the player kills animals (and
B never says whether the herds of line 9 can be attacked; A says they cannot). If the beasts are made of stone/snow/salt, they
are not "wild beasts". Split the sentence and say which.

**B-6 · "At its edges" vs "the farther a boss lives, the older and stronger".** Line 6 puts all ten "out at its edges"; line 10
grades them by distance. If they are all at the edge, there is no near ring and no difficulty curve (T4 recommended near/far
rings, now in both pitches), and every boss trip is a full walk to the rim with no fast travel. Reword the premise to "out across
the land", or place a near ring on purpose.

**B-7 · Post-win life is thin.** The changes are mostly geometry (stairs) and idle people; moving enemies are traded for static
props, and no wildlife is added. Borrow A's "a new species follows the giant" or "hares follow its tracks". (Q4)

### Nits
**B-8 · Post-win signals.** Camp lanterns at the deep-interior entrance (line 14) mark a place that may still hold unfound deep
rewards (NN5); the crystal stair (line 17) must open a new *place*, not point at one chest. (Q2)

**B-9 · Lore gaps.** A giant that "has waited for ages for someone brave enough" (line 6) hides at the bottom of a brine-cave maze
(line 17); one line ("the journey is the test") fixes it. Where the giant goes at night (line 12 "by day") is not said. A
"cliff-sized" ram in a cave maze has the same lair-size issue as A-7.

**B-10 · Kettlehill is a real place name** (UNVERIFIED, my knowledge; see Q5). Low risk.

---

## Problems shared by both pitches

**X-1 · Phones (owner decision 10) are missing from both pitches (must-fix in each).** OD10 makes "touch controls and the phone
performance budget … design and tech constraints from Stage 1 onward". Neither pitch mentions phones or touch. The shared hook (a
giant seen walking from far away) needs long view distance and a large animated model resident outdoors, which is exactly what
the T7 quality knob cuts first on a hot phone (T7 F3, F5). Fix (one line each): the first prototype runs on a mid-range phone at
minute 10+, and its test includes "can you still see the giant from the nearest ridge?".

**X-2 · "Boss killing" vs survivors is a Bible-level tension (escalate).** The vision quote says "boss killing"; OD6 says
"wholesome". Both pitches resolved it the same way (no death). The owner should rule once: does "defeat" have to mean death?

**X-3 · Near-clone examples.** Old Woolback and Old Brinehorn (Q7). If the Brief quotes them, the pitches look identical.
Ask for a second, contrasting example boss from each, or quote different parts.

**X-4 · Both open the "find N giant creatures across a vast land" structure** (Shadow of the Colossus echo, Q5). Partly built
into the vision itself; owner awareness only.

---

## Recommendation: B is stronger; clean merge on B's premise

**Why B:** simpler (true two sentences), more wholesome, keeps the "beat the hard boss" fantasy, its premise *is* the exploration
pillar ("go further"), its traces are fresh and support "no markers" once B-3 is fixed, and it carries no close premise echo.
A's best material is its after-win package, which transfers to B without the sickness frame.

**Is there a clean merge? Yes**, because the two already share the skeleton (home in the middle, distance = danger, lair at the
bottom of the deep interior, survivor bosses that roam).
- **Keep from B:** the premise (Kettlehill, the Proud Ten, the duel and the bow), explorers' cairns (with the B-3 rule), "nothing
  is broken", "the known world grows behind you", the sentry stairs (with B-4 numbers).
- **Take from A:** wildlife that cannot be attacked and sleeps at night (line 9); more enemies at night (capped for phones, A-10);
  the explicit NN7 rule "overworld enemies drop by a set share after a win, interiors unchanged" (line 11); "a new species follows
  the yielded giant" (line 11-12) as the living addition; optionally a keepsake at home from each region (A's hearth garden as a
  Kettlehill shelf, no UI).
- **Leave out:** A's sickness/fever frame and frets-as-dreams (A-1, A-2, A-4, A-5); the fever→kind weather swap (B has no reason
  for it, and dropping it saves 20 weather sets); A's point weather column.
- **Owner calls before merging:** idle human camps yes/no (B open item 2; they are the costliest add-on, B-1). If no, the new
  species carries the "region gains life" job alone.
- **Fix whatever is kept:** X-1 (phone prototype), B-1 (scope M), B-3 to B-6.

---

```
HANDOFF
task:     #6 Review: Stage 1 premise pitch-off (T5-A "Landtender" vs T5-B "Past the Last Hill")
from:     Critic  ->  to: Director
status:   needs-fix
files:    reviews/T6-premise.md
summary:  A = FIX (3 must-fix): premise closely echoes an existing game's "frenzied region guardians + caretakers + calm them in a
          fight" setup; fever/frets radiate from the lair (OD9/NN4); no phones. B = FIX (2 must-fix): scope "S" understated again
          (NPC humans, stairs+ledges), no phones. B stronger; clean B-based merge with A's after-win life package.
evidence: Line-cited Q1-Q7 and issues in reviews/T6-premise.md; bible/00-vision.md NN3/4/6/7, OD3, OD6, OD9, OD10;
          research/T1-tech.md F1/F2/F4/F5, Risk 6; research/T7-phones.md F2/F3/F5; reviews/T4-concept.md B-2, B-4, B-6.
          No web search run; game comparisons and name checks are from my own knowledge, UNVERIFIED.
open:     (1) Owner (STOP AND ASK): A's premise echoes Pokémon Legends: Arceus (frenzied "Noble" guardians, "Warden" caretakers,
              calmed in dodge fights) and BotW's freed Divine Beasts; accept on purpose or vary? Moot if B or the B-based merge wins.
          (2) Owner (Bible tension): the vision says "boss killing", OD6 says "wholesome". Must "defeat" mean death, or may bosses
              yield / be cured?
          (3) Owner: idle human NPC camps (B) yes or no? They are B's costliest add-on.
          (4) Owner: both share the "find N giant creatures across a vast land" structure (Shadow of the Colossus); accept as mood?
          (5) Owner: approve a title/name search before any public use (still open from T4; not run).
```
