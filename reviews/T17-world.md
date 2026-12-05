# Review · Task #17 · Stage 3 world design (T16 "Three Rings Round the Hill")

Critic · 2026-12-05 · Reviewed: `pitches/T16-world.md` (commit ef6b713, 3,657 words). "Rule n" = the pitch's numbered rules; `l.x` = file line.
Against: `bible/00-vision.md` (NN1-7, OD1-22), `bible/01-pillars.md` (P1-P3), `bible/02-core-loop.md` + `pitches/T15-coreloop-v2.md` (canon, "T15 rN"),
`pitches/T10-B-v3.md` (accepted concept), `tracker/carry-forward.md`, `reviews/T15-coreloop-v2.md`, `research/T1-tech.md`, `research/T7-phones.md`,
`research/T2-exploration.md` F1/F4, and the merged B1 engine skeleton (`game/src/config.js`) as evidence of current tech numbers.
"My arithmetic" / "my simulation" = my own scratch work, not a source. No web search was run; originality is from my own knowledge (**UNVERIFIED**).
This is a design pitch: there is no build of it to playtest. AUTONOMOUS MODE: my verdict is the gate.

---

## Verdict: **FIX** (2 must-fix, both small edits; everything else can carry forward)

The world frame is sound and most of the proposed Bible amendments should be accepted (table §1). Two things block a PASS:
**M-1** the dust plume is a marker, and it breaks two approved T15 rules as written. **M-2** the "failable" generator tests (24, 25, and
the rule-35 audit) have fixed thresholds that a perfect generator fails often, or can't fail at all. This repeats the CF-5 flaw, and the first
prototype is built around these tests. Both fixes are a few lines each: cut the plume, and replace the fixed thresholds with a permutation null plus a planted-bug check.

| Fun / clarity | Scope | Bible consistency | Originality | Tech health |
|---|---|---|---|---|
| **4** | **3** | **3** | **3** | n/a (pitch) |

- **Fun / clarity 4.** The ring structure gives P2 a physical shape you can see from the tower. The ten regions have distinct weather, sound and
  life, and each giant has a follower and a day/sleep habitat. The slice table is concrete enough to build. It loses a point for three reasons. About 3 in 4 short
  interiors hold nothing (S-1). The first-10-minutes combat beats are luck, not design (S-7). The pitch is 3,657 words and dense.
- **Scope 3.** It is honestly labelled L, and the L baseline was accepted at Gate 1. But the world is 19 h of interior route, ~160 set-piece rooms,
  10 kits, 40 giant moves, ~30 humans by the end and 6 generator tools. The slice is also heavy: it needs an 8.1 km spine just to reach one D4 find, plus a town of
  ~10 folk with walking behaviour that T10's human scope doesn't count (S-8).
- **Bible 3.** Seven amendments are labelled and five are clean. But the plume breaks T15 r31 and r33 (M-1). Two giant tells break T15 r27 (S-6).
  Keeper exclusion from lair approaches reads a lair (P1 letter, S-5). Rule 22 contradicts the pitch's own landmarks (S-3). The ≥5 min way-up guarantee is
  derived from the wrong bound (S-5). Every time and pixel figure rests on 3 m/s and 75° HFOV, which the merged engine doesn't use (S-2).
- **Originality 3.** The structure (giant creatures across a land) is OD15-accepted mood. Names are generic English compounds. Two giant concepts are
  well-worn tropes (N-4). Nothing copies a specific game's names, characters, art, bosses or levels as far as I know. **No STOP AND ASK** (UNVERIFIED).

---

## 1. Proposed Bible amendments

| Amendment | Sound? | Pillar / owner-decision check | Recommendation |
|---|---|---|---|
| **T15 r2, r34 drop edges: hole portals retired** (rule 20) | **Yes** | It closes CF-9 by removing the problem. Sinks are heightmap depressions (T1 F4 can hold them) with a walkable ramp, so nothing floats and nothing swerves (OD19 ✓). The sink floor is reachable (P1 ✓). T15 r3 "no sinkhole floor below the sky line" still holds. | **Accept** |
| **T15 r35-36 aprons → 30% seeded clear segments + twin test; T10 6 m zone retired** (rules 23-24) | **Yes in design**, with two gaps | It reverses cause and effect: clearings exist without mouths, and natural mouths are drawn *into* existing clearings. So no clearing is placed because of an entrance (P1 ✓, OD9 "exists only to mark one" ✗ does not apply, since 95% of bare patches mark nothing). It also fixes CF-13's look (70% of face feet are planted). Gaps: (a) rule 23 names only trees and boulders. With the 6 m zone retired, nothing stops a cairn, sentry, hive or waypoint from standing in a mouth's 3 m box (S-4). (b) The twin test is ill-posed (M-2). | **Accept** once S-4(a) is stated and M-2 is fixed |
| **T15 r7 piece rates** 12/10/8/6 → 30/16/10/7 min, count kept at 80 (rule 27) | **Arithmetic yes; consequence not stated** | 470/30 + 240/16 + 263/10 + 177/7 = 82.3 ✓ (my check). Deeper is still denser (P2 ✓). But 320 min of shorts at 1 per 30 min = ~10.7 pieces for 40 shorts. With no finds in shorts, **~31 of 40 short interiors hold nothing** (Poisson, mean 0.27 per short, my arithmetic). The slice states it: "1 piece among" 4 shorts. | **Accept the rates only with** a floor or a higher count (S-1) |
| **T15 r15 way up starts at the chamber's far wall, not the threshold** (rule 30) | **Yes** | It makes the way up the same path as the giant's way out (T10 beat 5, N-2). The threshold stays the retry line. It opens before the giant wakes, so CF-11's first-death case is closed. Post-reach (P1 ✓). | **Accept**, but fix rule 31's derived claim (S-5) |
| **T15 r33 reworded** "…any unreached room it brings closer stays ≥5 min from daylight" (rule 31) | **Yes as an honesty fix** | The old wording was false (T15 review S-4c). The new one is true only if it's enforced. The pitch derives ≥5 min from "way up ≤2 min + approach ≥3 min", but ≤2 min is an *upper* bound. A 30 s way up gives 3.5 min. The audit only lists distances, it doesn't enforce them (S-5). | **Accept** with the ≥5 min as a baker constraint |
| **Hushpaw sleeps on a crest, not a trunk** (rule 33) | **Yes** | It closes CF-1: a fallen trunk is a collision footprint the scatter excludes. Habitat labels come from height, water and trees only (reward-blind ✓). | **Accept** |
| **Saltback in R0** | **Yes** | It matches T10 (the flats seen from Kettlehill) and ring order (G1 = nearest lair). T15 beat 3's "R1" was illustrative, and its old Maul becomes R0 D4 (T4 ✓ in T15's table). | **Accept** |
| *Not listed but implied:* T15 r31 (the plume), the keeper exclusion in rule 35, Kettlehill townsfolk count vs T10's "only humans" scope | — | See M-1, S-5, S-8 | Log, or cut |

**OD19 (strict, no reveals) / P1 summary:** every amendment above respects OD19. The breaches are in new content, not in the amendments: the plume (M-1), and
the lair-approach keeper exclusion (S-5, weak).

---

## 2. CF-11's dust plume: is it a marker?

**Yes.** Rule 30: "Surface end: nearest unused eligible segment to the lair's plan point, with a dust plume for one game day (post-reach, P1-exempt)."
1. **By the owner's own definition it is a marker.** OD9: "no glow, crack or draught that exists only to mark one". The plume exists only to mark one doorway, from a distance.
   OD9 also says only *large* things guide: landmarks, whole-region weather and terrain. A plume is none of those.
2. **P1's post-reach exemption doesn't cover it as the Bible is written.** T15 r33 (canon) allows a post-reach object only if it "opens no route, sightline or **pointer** to an
   unreached one". At the moment the plume appears, the player is in the chamber. The surface doorway and the ground around it are **unreached**. The plume is a pointer to them.
3. **It breaks T15 r31 as written:** "No sound, light, particle or AI state from an interior reaches the outdoor scene." The plume is an outdoor particle triggered by
   interior state (the first crossing). r31 has no post-reach exemption, and the pitch doesn't list r31 among its Bible edits.
4. **It can reveal an unreached entrance by chance (OD19).** The way-up site is drawn from the same pool of eligible clear segments as natural mouths. Segments can be metres
   apart on the same face, so the "nearest unused" segment can sit beside an unfound grotto mouth. Arriving there by the ramp is like walking there. A plume seen from across
   the region is a remote pointer that brings the player straight to it. Its visibility isn't specified: height, and whether it ignores fog like B1's landmark mesh (`game/src/landmark.js`, `fog: false`).
   If it reads like a landmark, it is visible from every unreached part of the region for 36 min.
5. **It isn't needed.** Rule 30 already opens the wall "before the giant wakes, so a first-try death has seen it". A player who dies learns the surface end the first
   time they leave through it, after one long-route trip (≈10 min with shortcuts, slice l.86). The plume saves one walk once, at the cost of a pointer.
6. *Smaller:* it lasts "one game day", but whether a death moves the clock is still open (T15 N-7). So whether a dying player ever sees it is undefined.

→ **M-1: cut it.** If the Director wants a cue anyway, it has to be something that stays inside the interior scene. For example, the rubble slide and daylight seen from the chamber, which rule 30 already has.

---

## 3. World size and play-time arithmetic (re-checked)

| Claim (l.) | My check | Verdict |
|---|---|---|
| Disc r 3.0 km = ≈28 km² (16) | π·3² = 28.27 km² | ✓ |
| Crossing 6 km = 33 min at 3 m/s (16) | 2,000 s = 33.3 min | ✓ |
| Ring areas "R0 1.9, R1 3.0, R2 3.4 km²" (18) | Rings are 5.65 / 11.94 / 10.18 km², so the figures are **per region** (÷3, ÷4, ÷3), and the hub is 0.50 | ✓ numbers, label wrong (N-1) |
| Interiors 1,150 min ≈ 19 h (17, 26) | 2×50 + 80 + 4×80 + 3×110 = 830 deep, + 40×8 = 320 short, = 1,150 = 19.2 h. Band split 470/240/263/177 ✓ | ✓ |
| Outdoors 93 km ≈ 8.6 h (17) | 28 / 0.3 = 93.3 km; ÷3 m/s = 8.64 h | ✓ arithmetic. The 300 m "seen swath" [P] is not credible in the closed regions (Hollowpines, Wildorchards, Stoneforest, slots), and B1's fog ends at **380 m** (S-2) |
| Explore ≈ 27 h → total ≈ 39 h, fights 8, giants 4 (17) | 27.8 / 0.7 = 39.7; ×0.2 = 7.9; ×0.1 = 4.0 | ✓ arithmetic. This is a *first-time-route* floor: walk-ups, re-descents and backtracking add to it. **At B1's 4.5 m/s it drops to ≈26-30 h** (S-2) |
| "~150 places = one per 0.19 km², every ~430 m" (17) | 28/150 = 0.187 ✓. But the pitch's own lists give **~85** (50 interiors + 24 landmarks + 10 camps + town) = one per 0.33 km², ~575 m, ~3.2 min at 3 m/s | **Unsupported number** (S-8) |
| Cairns ~60 before / ~110 after (§6) | Linear 4→1 per km² from 0.4 to 3.0 km: 58.8 (+2 hub); 4 × 28.3 = 113. Saltglass ≈ 6.3 | ✓ |
| Kettlehill 10 px at 3 km; Trunk 20 px at 2.7 km; 5 m giant 1.8 px at 1 km (22, 10) | 10.4 / 20.3 / 1.8 px at 480 px / 75° | ✓ at 75°. **At B1's 65° vertical FOV (≈97° horizontal at 16:9) Kettlehill is 8.0 px** (S-2) |

**Is it enough content without a dead world?** Mostly yes, outdoors. ~575 m between named places, plus wildlife, beasts, weather and sound per region
(OD1 ✓), and cairns that thicken after each yield. The scale follows the D-001 brief (B's ~6 × 6 km over A's unsupported 16 km), and T2 F4's "size follows content".
**The dead-world risk has moved underground.** ~160 set-piece rooms over 1,150 min of route is one per ~7 min. The rest (≈85% of interior time, my arithmetic) is
generator-filled passage from a region kit. The only things that move there are statue keepers. Pickups come at 1 per 7-30 min, and most shorts hold none. That is T2 F4's
"same five prefabs wearing different hats" pattern, in the place the vision cares about most ("interiors you could explore for hours"). Per interior, NN6 holds only in R1-R2:
R0 deeps are 50 min of route, ≈70 min of play. The pitch's "NN6 (19 h of interiors)" (l.139) is an aggregate. → S-1.

---

## 4. The ten regions

- **Distinct: yes, with one weak pair.** Ground L* (18-92), weather, sound, wildlife, landmarks and interior themes all differ. Goldenfell and Wildorchards are neighbours at 315°, both
  pastoral green-gold with a canine beast. Four of ten regions put their beast on the canine rig (salt jackals, fell wolves, feral hounds, rock hyenas): N-5.
- **Original:** generic names and real-world biomes. Tropes: N-4. No STOP.
- **Contrast rule (body ≥40 L* from ground) ✓** for all ten (checked row by row: dark on 70-92, pale on 18-40).
  **Second tone (≥25% of silhouette, ≥40 L* from sky/fog) is fragile:** 4 of 5 pale giants live in the fog regions (Hushpaw/mist, Bellows/dusk fog, Simmer/steam fog,
  Hullbearer/sea fog). For three of them the dark second tone is a small marking (tufts + spine stripe, throat bands, face bands), which is unlikely to reach 25% of the silhouette. This is
  CF-2's failure mode, now built in systematically (S-6).
- **Exactly one answer per move:** structurally ✓. Every move has one label, and every giant has ≥1 D, ≥1 G and one O. In substance, at risk: (a) **two tells break T15 r27.** Hushpaw's
  mist pounce: she "fades into the mist", but r27 requires a *visible* moving part in the eye band until 0.5 s before impact, not only sound. Hedgemother's burrow-burst: the tell is ground
  ripples, but with lock pitch 0° and a 75° HFOV at 16:9, the ground is off-screen within **3.7 m** of a 1.6 m eye (my arithmetic). (b) The guard-moves are 6-7 m wide (Hushpaw trunk shake,
  Barrowhorn horn sweep, Bellows, Simmer, Hullbearer). That is narrower than the 8 m case CF-10 already showed can be escaped by walking during the tell. Stage 4 will likely flip some labels (S-6).
- **No flyers ✓.** All ten giants are ground animals. Followers fly, which T10 allows.
- **P2 on both axes ✓.** Rings 0.4/1.4/2.4/3.0 km with G1-3 / G4-7 / G8-10. Size 5.0 + (rank−1)/3 matches the table to 0.1 m. The 16 finds match T15's tier table cell by cell
  (my check: 2 + 4 made + 4 old + 3 tins + 3 T6 = 16, and every region ≥1). The lair band never falls, so G1 at D3 forces G2-G3 to D3: fine. *Unrepresentative slice:* Saltglass holds 3 of the 16 finds,
  1 per 37 min of route against the world mean of 1 per 72 min. Slice playtests will overstate reward density (S-8).
- **CF-1 ✓.** Habitat-weighted loops plus a visibility check in the Hollowpines graybox (rules 33-34). Wording nit N-3.

---

## 5. Kettlehill, the first 10 minutes with no markers: will the player be pulled out?

**Probably yes.** The tower is the tallest thing, with an outdoor stair. From it you see three beacons at ~1 km, three roads lead out of three gates, and there are geese, sheep and hares.
That is T2 F1's landmark "gravity" without UI. The timings fit 3 m/s: summit to hill foot is 400 m = 2.2 min, and 3:00→5:00 ✓.
But three things in the timeline are not delivered by the rules:
1. **The 5:00 sentry and the 6:30 jackal pair are luck.** Sentries are scattered and kept off path surfaces (T10). At 12 per 1.9 km², the expected number within the 8 m wake range of a
   1 km road is **~0.1** (my arithmetic). The "~2 per km of road" (l.62) counts sentries within ~160 m, which the player has to choose to approach. The combat lesson happens whenever a
   pack finds you.
2. **Three beacons, one per 120° sector, all at ~1 km, is evenly spaced points of interest.** That is the layout T2 F1 reports as testing badly (towers spaced evenly). Vary
   distance, height and occlusion (medium "triangles" hiding some).
3. **The first interiors are probably empty.** The most visible entrances near the road are the built ones (Lighthouse Cellar, Salt Adit). They are shorts, and the four shorts hold "1 piece among them".
   The first find (Lantern) is in the Deeps, whose mouth is one of ≥80 bare patches spread along ~6 km of face foot.
4. *Depends on Stage 5:* "Home shows from any high ground" needs the 85 m hill to be visible at 3 km. B1 keeps terrain to 384 m (fog 380 m), and only special landmark meshes ignore
   fog. The hill is terrain, so the "rings are the compass" promise needs a far-terrain or horizon layer (S-2, CF-6).

---

## 6. Slice: Saltglass Flats

- **Buildable: yes, but heavy.** One region, 3 landmarks, 12 sinks, 5 buttes, a town, 5 interiors (112 min of route), 1 giant, a way up, and 3 enemy types plus 4 wildlife types.
  The Deeps' D4 band alone requires a 45 min / 8.1 km spine (my check ✓) to reach one old Maul. Cutting D4 from the *slice* still shows P2 (Lantern D1 → Hookblade D3) and saves the
  longest part of the passage generator's first job (S-8).
- **Interior budget for phones (CF-14, rule 29).** Cells ≤64 m. Resident: ≤6 cells, ≤120 draw calls, one 512² atlas = 1.33 MiB (my check ✓). This is inside T1 F5's 100-200 low-end
  range, but above T7 F3's "fewer than 100 on mobile" excerpt, and UNVERIFIED either way (the pitch says so). The 40 m Salt Bell fits one cell. The "daylit ramp" seen from the chamber
  looks into an unloaded outdoor scene, so it needs a fake (CF-16). A "glassy floor" implies reflections, a phone cost (N-7).
- **Find tiers ✓:** Lantern R0 D1 (T1), Hookblade R0 D3 (T3), old Maul R0 D4 (T4). Class rises with D. Shortcut-open daylight walks of 6/9/10/12 min are within T15 r8's 15 min.
  Shortcuts: 5 across 65 min below D1 = 1 per 13 min ✓ (T15 r18).
- **Scatter counts ✓ arithmetic:** night 42/12/6 = 70/20/10 ✓. By **day** it is 21/12/6 = **54/31/15** (N-2). Cairns ≈6 ✓, hives 3 ✓, honour guard 3 pairs ✓ (T10: 3-5 groups).
- **Way up ✓:** ≤360 m = 2 min at 3 m/s ✓. No branches, pieces or keepers ✓. 3-state mouth counted ✓ (N-2 closed). Rule 15 calls the way-up site "drawn", but rule 30 says "nearest unused": pick one (S-4).
- **Lair ✓:** 40 m × 14 m (≥12 m, T10 ✓). She wakes at 8 m in. G1 numbers match T15 r28. Hookblade 400/14 = 29 strikes ✓, Staff 40 jabs ✓.
- **Fight:** the plate shed at 25/50/75% matches T15 r26 ✓.

---

## 7. Tests: are they well-posed?

**Test 24 (twin test).** "Over 50 seeds… Pass = KS D ≤ 0.1 [P] each" on 5 features. Saltglass has 3 random natural mouths per seed (the way-up site isn't a random draw), so n = 150 mouths
vs ≈3,850 non-mouth segments. **My simulation** (perfect generator, mouths drawn uniformly among 80 eligible per seed, 400 runs). If a feature varies mostly within a seed (segment
length, trunk density), the false-fail rate is **10.7% per feature and 43% for "any of 5"**. If half its variance is between seeds, it is 2% / 10%. With discretised values it is 3% / 13%. So the false-fail rate
lies anywhere from 10% to 43% depending on the feature, which the test doesn't know. At 200 seeds it is ~0%. A fixed D threshold that ignores n can't be called pass/fail.

**Test 25 (CF-5).** "200 seeds… KS D ≤ 0.05 and bins 0-25/25-50/50-100/100-200/200+ m within ±10%". **My simulation** (1.9 km² region, 3 mouths + 77 non-mouth points per seed,
200 seeds, 60 runs per type): KS false-fails **6.7% (cairns, 6 at ≥150 m), 8.3% (12 sentries), 8.3% (3 hives)**, so ≈40-45% across 7 types. The bins: if "±10%" is
relative, the test fails **98-100%** of the time, because the 0-25 m bin holds only 0.3-1.2% of points. If it is ±10 percentage points, it **never** fails, and it also can't see a total
absence of objects within 25 m of mouths. CF-5 was opened because T10's test 5 "cannot tell pass from fail". Test 25 still can't.

**Rule 35 audit** ("find-room keeper density within ±15% of other rooms; none above 2× the band mean"). D1 has one find room in the whole world, and D2 has two. A Poisson count of 0-2 keepers
can't sit within ±15% of a mean except by luck. The failure action isn't stated either. If it is "re-roll keepers", keeper placement starts reading find rooms (the T10 S-1 "no seed rejected" principle). Same for test 34's rerun: that one is
fine because it reads only visibility, but say so (N-3).

**What well-posed looks like (for M-2):** for each feature and scatter type, a **permutation null**: shuffle the mouth labels among the eligible segments within each seed, recompute the
statistic 1,000×, and pass if the real value is inside the 95th percentile after a Holm or Bonferroni correction across features and types. This automatically handles within-seed dependence, ties and
small n. Add a **planted-bug check**: the test must FAIL on a generator mutated to (a) prefer faces >6 m, (b) thin trees within 10 m of mouths, (c) exclude cairns or sentries within 25 m of
mouths. Without (c), "failable" is a claim, not a property. State that these are **generator tests, never per-seed acceptance**.

---

## Issues

### Must-fix

**M-1 · The way-up dust plume is a marker and breaks T15 r31 and r33 (rule 30, l.111).** Evidence §2. It exists only to mark one doorway (OD9's definition).
It is a pointer to an unreached surface spot (r33 forbids it). It is an outdoor particle caused by interior state (r31 forbids it, with no exemption). It can lead the player to an unfound mouth next to the way-up
segment (OD19). And it is redundant, because the wall opens before the giant wakes. *Fix:* delete the plume. Nothing else in the design depends on it.

**M-2 · Tests 24, 25 and the rule-35 audit can't separate pass from fail (rules 24, 25, 35).** Evidence §7 (my simulations). A perfect generator fails test 24 10-43% of the time at 50 seeds, and test 25's KS
≈40% across types. Its bins fail ~100% (relative) or never (absolute). The keeper audit runs on 1-2 rooms. This is the exact CF-5 flaw, carried into the tests the first prototype
is built to run, and the pitch calls test 24 "failable". *Fix:* a permutation null per feature/type with a multiple-comparison correction, a planted-bug power check, and "generator test, never seed
acceptance" stated for all three.

### Should-fix (carry forward unless the Designer fixes them in the same pass)

**S-1 · Interiors: most shorts are empty, and passages carry most of the time with nothing moving (rules 26-28, r7 rates).** ~31 of 40 shorts hold no piece and no find
(my arithmetic, §1). ≈85% of interior route is generated passage, the only moving things are statue keepers, and R0 deeps run ~70 min of play. Players will learn that shorts aren't
worth entering, which drains the "what's in that cave?" pull that NN6 depends on. *Needed:* a floor (e.g. every interior holds ≥1 piece, placed by room, which uses no find input), or raise the count.
Name the non-reward content of passages: interior life (OD1), traces of past inhabitants (T2 F4 storytelling), and kit variety. State NN6 per interior, not as an aggregate.

**S-2 · Every time and pixel figure assumes numbers the merged engine doesn't use.** `game/src/config.js` (B1, merged 9a44f70): `WALK_SPEED: 4.5`, `FOV_Y_DEG: 65` (≈97° horizontal
at 16:9), `FOG_FAR: 380` and a 3 × 128 m terrain radius, `DAY_LENGTH_S: 480`. The pitch and T15 use 3 m/s, 75° HFOV and a 36-min day, and they promise sightlines of 500 m (Lighthouse
gallery, T10 test 1), ~600 m ("sinks as dark rings" from the top terrace), 1-3 km (beacons, Kettlehill, Trunk) and 500 m (test 34). At 4.5 m/s the 39 h becomes ≈26-30 h and the
outdoor 8.6 h becomes 5.8 h. Bands are in metres, so the interiors get shorter in real time. *Needed:* the Director aligns the Bible's [P] speed, FOV and day length with the spike (or
re-tunes the spike) **before** the band baker runs. The pitch should list its far-view dependencies for CF-6 (far terrain/horizon layer).

**S-3 · Rule 22 ("no outdoor recess deeper than 1 m except mouths") contradicts the pitch's own landmarks, and P1 reach isn't stated for flat tops.** Roofless cliff dwellings
(Redcut) are recesses. The Weighbridge's 8 m arches, the Aqueduct, the Sky Arch, the Fallen Giant and the Upturned Hull are overhangs, where T15 r29's "smooth outer hull" is undefined. Either the AI can't pass under the
Weighbridge (a 600 m invisible wall for beasts and loops), or the rooms become the glass-wall safe alcoves T15 S-2(3) named. Rule 21 (every roofed ruin's doorway is an entrance) silently makes the Lighthouse,
Drowned Tower, Bellframe, each windpump, the Great Press and the Upturned Hull into interiors, and that isn't reconciled with 4 shorts per region. P1 ("looks walkable = reachable"): 5 butte tops
(10-25 m faces), the Bellstacks (sea stacks, which may also be islands, rule 5), the Sky Bridge "70 m up", the Old Shore terraces (4-8 m faces round 4.1 km): no route is stated. *Needed:* AI hull rules for
overhangs and walk-under landmarks, a roofed-structure inventory, and a reach note per flat-topped landmark (numbers wait for N-5 in Stage 4).

**S-4 · Clear segments don't say what they exclude, now that the 6 m zone is gone (rule 23).** Only "trees and boulders" are named. Cairns, sentries, honour guard, hives and loop
waypoints could stand in a mouth's 3 m box, which is a physical block, and a later move would be a mouth-dependent fix. Built doorways' clearance is unstated. The way-up site is "drawn" (rule 15)
vs "nearest unused" (rule 30); it must be excluded from test 24's mouth sample either way. *Needed:* "a clear segment excludes every collision scatter type", the same rule for built doorways, and one way-up rule.

**S-5 · Two lair-side rules read the lair (rules 31, 35).** (a) Rule 31 derives "≥5 min from daylight" from a way up of "≤2 min". The bound points the wrong way, so a short way up breaks it,
and the audit only lists distances. Make it a baker constraint: every room except the approach has a daylight walk ≥5 min with the way up open, or else lengthen the approach.
(b) Rule 35 bans keepers from "lairs, approaches, way ups". A keeper-free 3-min branchless corridor that occurs only before lairs is a placement that depends on a lair (P1 letter) and a weak
marker by absence. The player has already committed, so it reveals little, but either give non-lair corridors the same twin, or count the approach as part of the lair in P1's terms and log it.

**S-6 · Giant moves and colours that conflict with canon or CF-2/CF-10 (§4).** Hushpaw's mist pounce (invisible) and Hedgemother's burrow-burst (ground ripples, off-screen within 3.7 m at
lock pitch 0°) break T15 r27. The 6-7 m guard-moves are inside the range CF-10 showed can be walked out of. Pale giants are paired with fog regions 4 times out of 5, and three second tones are small markings.
*Needed:* re-tell those two moves to r27 (a visible part in the eye band), carry the widths to CF-10, and give pale fog-region giants a large dark mass (back, shell, mane), not trim.

**S-7 · The first 10 minutes promise beats the rules don't deliver (§5).** The sentry at 5:00 and the jackals at 6:30 are luck (~0.1 sentries within wake range per km of road). Three equal ~1 km beacons are
T2 F1's evenly spaced pattern. The first visible interiors are likely the empty shorts. *Needed:* make the timeline honest (probabilities, not timestamps), vary the beacons, and combine with S-1's floor.

**S-8 · Scope and unsupported numbers.** "~150 places" (l.17) has no derivation; the pitch's own lists give ~85. The slice holds 3 of 16 finds (2× the world reward rate), so it will
flatter playtests. The slice's D4 needs an 8.1 km spine for one find. Kettlehill's ~10 folk plus 2 walkers per yield (≈30 humans, with walking and pathing) exceed T10's counted human scope
("3 idles, the only humans"). *Needed:* count places, mark the slice's reward density as atypical (or test a typical region too), consider D1-D3 for the slice, and add the human behaviours to §6.

### Nits
- **N-1** "Areas [A]: R0 1.9 km², R1 3.0, R2 3.4" are per region (the rings are 5.65 / 11.94 / 10.18). R2 is a 0.6 km ring with ±0.3 km edge noise, so it can be 0.3 km deep in places.
- **N-2** The 70/20/10 outdoor mix holds only at night. By day it is 54/31/15 (T10 doesn't say which).
- **N-3** Rule 34 "never toward a find, mouth or lair" implies the loop generator *reads* them. Say "the rerun reads only terrain and visibility".
- **N-4** Originality (UNVERIFIED): a tortoise with living trees on its shell (Eldertread) and a hermit crab with a ship-hull shell (Hullbearer) are well-worn tropes in games, myth and film.
  They are not copies, but they are the least original of the ten. Consider a twist.
- **N-5** 4 of 10 beasts on the canine rig (jackals, wolves, hounds, hyenas), including the Goldenfell/Wildorchards neighbours. Combat variety suffers.
- **N-6** Follower flocks settling in Kettlehill are a living trophy shelf (T10 cut trophy shelves). That's fine because they move. Keep their perches unfixed, so 10 empty perches don't become a tally (P3).
- **N-7** "Glassy floor" in the lair implies reflections, a phone cost to note for Stage 5.
- **N-8 · Bible wording (for the Director, per STOP AND ASK "flaw is in the Bible itself"):** T15 r31 ("no … state from an interior reaches the outdoor scene") is already contradicted by canon
  T15 r15/OD21: the way-up surface doorway appears outdoors because of an interior event. r31 needs "before the reach" to match P1. This is wording only, so the Director can decide it in AUTONOMOUS MODE. It does **not** legitimise the plume (M-1 points 1, 2, 4 still apply).
- **N-9** Sea caves (Stackcoast) and sea stacks must have mouths and bases on walkable shallows (rule 5: deep water stops you, no islands).
- **N-10** Kettlehill's shut doors where "Use never fires": fine under P1, but a prompt-less door is a small frustration. Make them visibly barred.

---

## Carry-forwards (for `tracker/carry-forward.md`, if not fixed in the M-pass)
| ID | Item | Stage | From |
|---|---|---|---|
| CF-19 | Interior content floor (≥1 piece per interior or a higher count); passage life and storytelling; NN6 per interior | 3 World / 6 Slice | S-1 |
| CF-20 | Align walk speed / FOV / day length between the Bible [P] and the B1 spike before band baking; far-view layer for 0.5-3 km sightlines | Director + 5 Art/tech | S-2, CF-6 |
| CF-21 | AI hull for overhangs and walk-under landmarks; roofed-structure inventory vs shorts; reach per flat-topped landmark | 3 World / 4 Player (N-5) | S-3 |
| CF-22 | Clear segments exclude all collision scatter; built-door clearance; one way-up site rule | 3 World | S-4 |
| CF-23 | ≥5 min way-up rule as a baker constraint; lair-approach keeper exclusion twin or log | 3 World | S-5 |
| CF-24 | Re-tell mist pounce and burrow-burst to T15 r27; 6-7 m guard-move widths into CF-10; large dark mass on pale fog-region giants (CF-2) | 4 Player / 5 Art | S-6 |
| CF-25 | Honest first-10-minutes timeline; vary beacon distance and occlusion (T2 F1) | 3 World / 7 Playtest | S-7 |
| CF-26 | Count places; slice reward density flagged as atypical; slice D4 optional; human behaviours in scope | 3 World / 6 Slice | S-8 |

CFs this pitch **closes** if the must-fixes land: CF-1 (rules 33-34), CF-5 (once M-2 is fixed), CF-9 (rule 20), CF-11 (rules 30-32, once M-1 is fixed), CF-13 (rule 23, plus CF-22), CF-14 (rules 26-29, plus CF-19),
N-2 (rule 37), N-4 (rule 36), N-6 (rule 35, once M-2 is fixed).

---

```
HANDOFF
task:     #17 Review: Stage 3 world design (T16 "Three Rings Round the Hill")
from:     Critic  ->  to: Director
status:   needs-fix
files:    reviews/T17-world.md
summary:  FIX (4/3/3/3). Frame, regions, tiers and 6 of 7 Bible amendments are sound (accept list in §1; r7 rates need a floor).
          Must-fix: M-1 cut the way-up dust plume (marker; breaks T15 r31/r33; can point at an unfound mouth; redundant).
          M-2 tests 24/25 + rule-35 audit use fixed thresholds that a perfect generator fails 10-45% (or ~100%/never): use a permutation null + planted-bug check.
evidence: §1-§7 rule/line cited. Rechecked: 28.27 km², 1,150 min, 82.3 pieces, 39.7 h, cairns 59/113, 10.4/20.3/1.8 px, 8.1 km spine,
          night 70/20/10 (day 54/31/15), 29/40 hits; ~31/40 shorts empty; ~0.1 sentries/km within 8 m; ground off-screen <3.7 m at pitch 0.
          My simulations (KS false-fail: test 24 10-43%, test 25 ~7-8%/type, bins 98-100%/0%). B1 config.js: 4.5 m/s, 65° vFOV, fog 380 m.
          All my arithmetic/simulation, not sources. Originality UNVERIFIED. Nothing committed.
open:     none for the owner. Director: (1) accept amendments per §1; (2) align speed/FOV/day [P] with B1 (S-2);
          (3) T15 r31 needs a "before the reach" qualifier (N-8, Bible wording; does not save the plume).
```
