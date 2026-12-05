# Review · Task #4 · Stage 1 concept pitch-off (T3-A vs T3-B)

Critic · 2026-12-05 · Reviewed: `pitches/T3-A.md`, `pitches/T3-B.md`
Against: `bible/00-vision.md` (APPROVED, D-000), `research/T1-tech.md`, `research/T2-exploration.md`,
the Designer standard in `BLUEPRINT.md` line 103 ("A and B must really differ"; "≤2 must-fix").
Line numbers below refer to the pitch files as they are now.
"My arithmetic" marks numbers I calculated. I did no web searches (see X2).

---

## Verdicts

| | Pitch A "Wishwood: The Ten Granted" (bold) | Pitch B "Ten Kept Wishes" (tight) |
|---|---|---|
| **Verdict** | **FIX** (3 must-fix) | **FIX** (2 must-fix, both small edits) |
| Fun / clarity | 4 | 4 |
| Scope | 2 | 3 |
| Bible consistency | 2 | 3 |
| Originality | 3 | 3 |
| Technical health | n/a (pitch, not a build) | n/a (pitch, not a build) |

**Stronger pitch: B.** It is more concrete, it has fewer Bible problems, and it has the only measurable
guidance test. A has the stronger premise and three ideas worth keeping. The recommended merge is below.

---

## Question 1 · NN3 verdicts: Wishlight (A) and wish-weather (B)

**The test I used.** A signal seen in the world is an *ambient feature* if it is there whether or not a
reward or secret is nearby. It is a *marker* if it shows up exactly where the rewards and secrets are.
Being part of the world does not stop it being a marker: a glow that is always on the loot works like an
icon you can see.

**A · Wishlight: VIOLATES NN3 as written, and risks NN4.**
- A line 61-62: the glow appears only where "unspent wishes pool": "deep entrances, jars and the cracks
  around sealed doors". So it is tied one to one to entrances, collectibles and secret doors. "Night is
  for finding secrets" (line 62) states its purpose: it is a way to find secrets.
- "Cracks around sealed doors" glowing gives away hidden doors. That is a clue, not something the player
  works out from what they see.
- NN4: in A, each region's Granted "lives at the bottom of that region's roots" (line 18), and "its
  Granted's lair is the deepest floor" of the Root (line 52-53). Wishlight lights up "deep entrances"
  (line 61), so at night the way into a boss's Root glows.
- It contradicts A's own line 64: "Root entrances are unlabelled." A glow at night is a label.
- The cited evidence does not back it. T2 F1's 2019 study is about level lighting, colour and
  architecture, not a highlight layer. T2 F2 says nothing about light reducing exploration anxiety.
- **What would pass:** night glow that does not depend on rewards, for example bioluminescent plants
  across a whole biome, or lit windows in ruins whether or not they hold anything. Or cut the feature.

**B · wish-weather: PASS as an ambient feature, with one condition.**
- It is region-wide (a golden afternoon, constant rain, looping fog; line 11) and is not tied to any
  reward location. Owner decision 4 already says "each boss rules a distinct region", so seeing the
  region is canon, not a signpost. The lair stays hidden inside one of about 5 interiors per region
  (line 30-31, 34).
- **Condition:** line 20 also describes *point* landmarks, "a column of rain that never moves, or a tower
  of roots". If one of these stands on the deep-interior entrance, it becomes a beacon for the lair
  (NN4). The pitch must say that wish landmarks are never placed at the deep-interior entrance.
- Side effect: once some bosses are dead, the regions still showing wish-weather are exactly the ones
  with bosses left. That only tells the player the region, which the Bible allows. I accept it.

**This also points to a gap in the Bible (escalate, see X4):** NN3 does not say whether signals inside the
world that are tied to rewards count as markers. Both Designers asked about it (A open item 2, B open
item 2). The owner should rule once so this question does not come back at every stage.

---

## Question 2 · "Dead world": concrete systems or just claims?

Owner decision 1 lists seven things: wildlife, weather, day and night, sound, wandering creatures, traces
of past inhabitants, and views.

| Item | A | B |
|---|---|---|
| Wildlife / wandering creatures | named (deer, herds, line 13, 27); no system or roster | system: 2 instanced creature types per region with wander/flee/hunt state machines (line 28) |
| Weather | named ("rain rolls in", line 27) | per-region weather rule (line 28), plus visible weather that changes when the boss dies (line 12) |
| Day and night | yes (line 62, prototype line 88) | **missing** (see B-1) |
| Sound | **missing** (the word does not appear in A) | per-region sound bed (line 28) |
| Traces | concrete examples (doorframes, branches, jars, milestones; line 14, 27) | concrete examples (ribbons, offering stones, homes swallowed by roots; line 11) |
| Views | ten Crowns (line 58) | 3 hand-placed landmarks per region, plus the hilltop test (line 28, 35) |
| A guard against emptiness | none; on 256 km² it gets worse (A-2) | hilltop rule test (line 35), map sized to content (line 27, 29) |

**Verdict.** **B** gives a buildable, repeatable recipe for life in each region and one automated guard.
**A** is mostly claims. "Forests creep over roads while you watch" (line 12-13) is the most vivid line in
either pitch and has no system behind it (A-7).

---

## Question 3 · Pillar testability (could you reject a feature with it?)

| Pillar | Testable? | Note |
|---|---|---|
| A1 Horizon Pull | Yes | Rejects any guidance in the UI. No test is proposed, and the tech plan works against it (A-4). |
| A2 Deeper Is Better | Yes | Rejects a rare item placed in a shallow spot. "Inward or downward" (line 36) is unclear, because in A's rings *outward* is harder. |
| A3 The Land Remembers | Partly | Rejects a creature or weapon with no wish trace, so it works as a lore rule. It does **not** test "alive": a static world full of inscriptions would pass it. That is weak against the dead-world anti-goal. |
| B1 What you see, you can reach, and something is there | Yes, the strongest | Rejects decorative places you can't reach and empty vistas. Backed by an automated test (which needs fixing, B-7). |
| B2 Deeper is better | Yes | Packs two rules into one pillar. "Found gear is the only power" repeats owner decision 2 rather than adding a pillar. |
| B3 A living place, never a list | Yes | Rejects icons and counters. "Every stretch" has no length, and "or" means one story trace alone passes. Needs a minimum. |

---

## Pitch A · issues

### Must-fix
**A-1 · Wishlight is a marker system (NN3) and lights the way to boss Roots at night (NN4).** Evidence and
reasoning are in Question 1 (lines 18, 52-53, 61-64).

**A-2 · The 16 km / about 3 h size has no support and creates the dead-world risk.**
- The arithmetic is right: 16,000 m ÷ 1.4 m/s ≈ 11,430 s ≈ 3.2 h (my arithmetic). The inputs are the problem.
- 1.4 m/s is a real-world human walking pace, and no source in T1 or T2 gives it. The player's move speed
  is not decided. Crossing time falls in step with speed: twice the speed means half the time.
- Crossing time is not what the vision asks for. The vision asks for "places to see" after hours of
  walking. That depends on how many distinct places there are, not on how wide the map is.
- 16 × 16 km is 256 km², about 7 times B's 36 km² (my arithmetic). A counts only 10 Crowns, plus an
  unstated number of ruins and lair entrances, as hand-made content. That is the T2 F4 pattern: "more
  explorable space than distinctive content".
- **Fix:** turn the size into a hypothesis that the prototype measures, derived from a count of hand-made
  places per region. Or state the place count that would fill 256 km².

**A-3 · NN7 "Enemies throughout the world" is not addressed.** A has no ordinary enemies at all. The only
hostiles are the 10 Granted. The deer and herds (line 13, 27) are wildlife. Owner decision 3 (stamina,
dodging, timing) also gets one phrase, "telegraphed opening hit" (line 71). A non-negotiable cannot be
left out of a concept pitch.

### Should-fix
**A-4 · The main guidance tool clashes with the tech plan.**
- Pillar 1 relies on Crowns "visible from far" across a 16 km world (line 25, 58).
- The overworld plan hides draw distance with fog and low-detail far terrain (line 46-47, from T1 F2/F3).
  T1 found no safe draw distance (UNVERIFIED).
- Showing landmarks beyond the fog needs extra rendering, for example impostors or a separate far layer.
  The pitch does not cost this, and the prototype (line 86-90) does not test it at a real distance.
- A Crown is also "its Granted's huge growth" (line 26). The pitch must say whether a Crown stands over
  the lair Root. If it does, it signposts the boss (NN4).

**A-5 · The interior count is unclear, and seeded layouts risk sameness.**
- Line 28 suggests any cave mouth leads to a Root. Line 52 says "a region's Root".
- If there is one Root per region at 3 to 6 floors, that is 30 to 60 floors, each with "one hand-made set
  piece" (my arithmetic). That content cost is not listed under scope.
- Floors are "hand-made room kits plus seeded layout rules" (line 51-52). This is the T2 F4 "same five
  prefab structures" failure, moved underground.

**A-6 · Rootways contradict A's own rules.**
- Underground links to "a different region you have never walked to" (line 30-31, 53-55) work as fast
  travel, which A cuts (line 79: "walking is the game").
- They can drop a player into a far-ring Root early. That skips the "distance from the Well = danger"
  rule (line 20-22) that A uses as its readable difficulty curve.

**A-7 · The "alive" claims have no systems behind them.**
- "Forests creep over roads while you watch" (line 12-13) means changing the world while the game runs.
  That clashes with deterministic seeded chunks and instanced scenery (line 43-47), and it needs saved
  per-chunk state. It is not listed under scope.
- Sound is missing entirely, although owner decision 1 lists it.

### Nits
**A-8 · Citations overclaim.**
- "This counters exploration anxiety (T2 F2)" (line 63): F2 identifies the anxiety. It does not show
  that light reduces it.
- "Size target … the Critic and Builder should check this" (line 48-49) leaves the size question to
  others.

**A-9 · The structure echoes the mood reference (owner note, not a copy).**
- A central source with roots spreading out, region-ruling bosses whose huge growths fill the skyline,
  and root-themed underground areas that link regions. Together these lean toward the large central
  tree and underground root areas of the Elden Ring mood reference.
- "The Granted" follows the same pattern as that game's "the Tarnished" (the + a past participle).
- Hook phrase "the last wish" (line 6) is also the title of a well-known fantasy book. That is fine as a
  line in the pitch but not as a title.
- No names, characters or art are copied. Under the Bible's "mood only" rule, the owner should accept or
  vary this on purpose, not by accident.

---

## Pitch B · issues

### Must-fix
**B-1 · Day and night are missing.**
- Owner decision 1 lists "day and night". B never mentions a day/night cycle. Only line 11 touches it,
  and that is the "endless golden afternoon" region, which is an *exception* to a cycle B never sets up.
- **Fix:** add the cycle, and say how the exception regions behave under it.

**B-2 · The scope label "M" understates the content, and one scope claim contradicts NN4.**
- **Content B lists (all "targets"):**
  - 10 deep interiors, each multi-hour
  - about 40 short interiors (5-20 min each, so 3.3-13.3 h in total, my arithmetic)
  - 11 region recipes, 30 hand-placed landmarks, 20 creature types
  - 10 bosses and 10 echo guards
  - about 25 weapons, about 30 items and 10 counter items
- "M" describes the engine (line 47), not this content. The Decision Brief will show M against L as a key
  difference, and that is misleading.
- **NN4 conflict:** "The game is shippable at any region count" (line 48) contradicts NN4, which says all
  10 bosses are required to finish. Reword it as a *development* milestone, not a shipping option.

### Should-fix
**B-3 · The "removes T1 Risk 6" claim is wrong (line 27).**
- Freezing the generator *at release* does nothing during the months of development.
- During development, every hand-placed landmark, entrance and lair door sits on generated ground. Any
  change to the generator moves the ground under them.
- The risk is reduced only after release, not removed.
- (A has the same exposure and does not mention Risk 6 at all.)

**B-4 · A beaten region "settles back to normal" (line 12), which pushes the world toward the dead-world
anti-goal.**
- Each win removes the most distinctive living feature of a region.
- By the end, ten regions have become "normal", and the pitch never describes what normal looks like.
- **Fix:** a beaten region should change to a new, equally alive state, not to a blank baseline.

**B-5 · Enemies are thin and unclear (NN7, owner decision 3).**
- "2 creature types … wander/flee/hunt" (line 28) has to cover both wildlife (deer, herds and birds are
  named, line 11, 21) *and* enemies.
- If one of the two types is wildlife, that leaves at most one enemy type per region (my inference).
- That is thin for deliberate melee combat. List enemies separately from wildlife.

**B-6 · The wish-weather condition from Question 1.**
- Point landmarks (the column of rain, the tower of roots; line 20) must never stand at the
  deep-interior entrance, or they become lair beacons (NN4).

### Nits
**B-7 · The hilltop rule cannot be tested as written (line 35).**
- "At least one *unvisited* landmark" depends on what the player has visited, so it is not a static
  automated test.
- Late in the game it has to fail, because everything has been visited.
- Define it on the static world (for example, landmarks beyond a set distance), or run it against
  simulated play paths.

**B-8 · One grid tile kit for caves (line 30).**
- Grid extrusion suits ruins and buildings. Caves risk looking like corridors.
- About 50 interiors built from one shared kit risk sameness (T2 F4).
- Test this in the Stage 5 spike.

**B-9 · Familiar tropes (not copies).**
- "A fog where paths loop back" (line 11) is a well-known lost-woods trope. In a game with no map it is
  also a frustration risk.
- A region regaining its normal palette when its boss dies is a common restoration trope.

**B-10 · "Hours of walking comes from bending paths, not raw size" (line 29) has no evidence.**
- At A's unverified 1.4 m/s, crossing 6 km takes about 71 min (my arithmetic).
- That is fine as a hypothesis, as long as the prototype is set up to test it.

---

## Problems shared by both pitches

**X-1 · A and B do not really differ, which goes against the Designer standard (BLUEPRINT line 103).**
- **What they share:**
  - the wish premise and the land's name
  - near-identical pillars 1 and 2
  - the same tech plan (seeded chunks, floating origin, separate interior scenes)
  - fixed bosses with a cross-region counter item
  - the same cuts (map, XP, NPCs, crafting, multiplayer)
  - the same moment-to-moment beats: ridge, landmark, deer scatter or storm, cave, a better blade deep
    down, beaten by the boss, come back later
- **Where they actually differ:** map scale, Wishlight, Rootways, ring-based difficulty, seeded versus
  authored interiors, and the scope label.
- The "wish" premise is not in the approved Bible. It appears to come from the repo name. Picking either
  pitch makes it canon without the owner ever having chosen it. The Decision Brief must say this.

**X-2 · Both titles use "wish" and "Wishwood".**
- Between the two pitches this is not a problem (same project).
- Whether the titles are original is **UNVERIFIED** for both. I did not search, because a search would
  send the project's name to an outside service.
- Not a blocker at Stage 1. A name search is needed, with owner approval, before any public use.

**X-3 · Both cut the map screen completely.**
- The Bible bans markers and "a map full of question marks". It does not ban a map.
- That makes this a design choice for the owner (A's open item 3), not a Bible requirement.

**X-4 · Gaps in the Bible itself (escalate through the Director):**
- (a) NN3 does not say whether signals inside the world that are tied to rewards are allowed.
- (b) Whether bosses are fixed or scale with the player is still open (T2 open question). Both pitches
  assume fixed.

---

## Recommendation: merge, using B as the base

**Keep from B:**
- bounded fixed-seed map, with its size set by playtest (line 27)
- region as a data recipe (line 28)
- authored grid interiors: 1 deep and about 4 short per region (line 30)
- lair inside the deep interior, so the player cannot beeline to it (line 31)
- hilltop rule, once it is redefined (line 35)
- echo guard and retry at the lair door (line 40)
- optional counter items, with the boss always beatable without them (line 41)
- wish-weather that ends when the boss dies (line 12), but changing to a new living state (B-4)
- prototype "walk and go through a door" (line 51)

**Take from A:**
1. Near ring / far ring, "distance from the Well = age and danger", as the readable difficulty layout of
   B's 10 regions (A line 20-22).
2. Hand-made, named loot with no random affixes, each weapon inscribed with its wish (A line 30, 74-75).
3. A day/night cycle with a separate night mood (A line 62, 88). This also fixes B-1.
4. Carved wishes on milestones and doorframes as traces (A line 14, 27).
5. A's prototype measure: "does a new player walk toward the landmark without being told" (A line 89-90),
   added to B's prototype.

**Leave out from A:**
- the 16 km size
- Wishlight as written
- Rootways (reconsider at Stage 3)
- seeded interior layouts
- forests growing while the game runs

**Fix whatever is kept:** B-1 to B-6, A-3 (give enemies their own roster), X-1 (the owner chooses the
premise on purpose).

---

```
HANDOFF
task:     #4 Review: Stage 1 concept pitch-off (T3-A vs T3-B)
from:     Critic  ->  to: Director
status:   needs-fix
files:    reviews/T4-concept.md
summary:  A = FIX (Wishlight is a reward-tied marker -> NN3 violation, NN4 risk; 16 km/3 h unsupported, dead-world risk;
          no enemies, NN7). B = FIX (no day/night; scope "M" understated and "shippable at any region count" contradicts NN4).
          B is stronger; recommend a B-based merge with A's rings, named wish-loot, day/night and new-player test.
evidence: Line-cited issues in reviews/T4-concept.md; bible/00-vision.md NN3/NN4/NN7 + owner decision 1;
          research/T1-tech.md F2, Risk 6; research/T2-exploration.md F1, F2, F4; BLUEPRINT.md line 103. No web search run.
open:     (1) Owner: does NN3 ban in-world signals tied to rewards (e.g. glow only on loot/secret doors)? Gap in the Bible.
          (2) Owner: fixed or scaled bosses? (still open from T2; both pitches assume fixed)
          (3) Owner: no map screen at all, or a map with no markers?
          (4) Owner: accept "wishes" as the premise on purpose? It came from the repo name; both pitches share it.
          (5) Owner: A's echo of the Elden Ring mood reference (central tree, roots, region bosses): accept or vary?
          (6) Owner: approve a title/name search before any public use (not run; would send the project name outside).
```
