# Review · Task #21 · Stage 4 player design (T20 "What You See Is Where You Stand")

Critic · 2026-12-05 · Reviewed: `pitches/T20-player.md` (Designer task #20, 4,172 words by `wc -w`). "rN" = the pitch's numbered rules; "T15 rN" = canon core loop.
Against: `CLAUDE.md`, `bible/00-vision.md` (NN1-7, OD1-22), `bible/01-pillars.md` (P1-P3), `bible/02-core-loop.md` + `pitches/T15-coreloop-v2.md` (canon),
`pitches/T16-world.md` (giants only), `reviews/T15-coreloop-v2.md`, `reviews/T17-world.md`, `reviews/T17-build-B1.md`, `tracker/carry-forward.md`, `tracker/decisions.csv` (D-009..D-011),
`research/T7-phones.md`, `game/src/{config,player,input,touch,terrain}.js`.
"My arithmetic" / "my simulation" = my own scratch work in `/tmp/claude-0/s/785060226499/scratchpad/t21/` (`slope.mjs`, `binom.py`, `mend.py`), not a source.
No web search was run. Browser-behaviour remarks are from my own knowledge and marked **UNVERIFIED**. This is a design pitch, so there was no build to playtest.
AUTONOMOUS MODE: my verdict is the gate.

---

## Verdict: **FIX** (2 must-fix. Both are rule-sized edits. Everything else can carry forward)

The player model is the strongest Stage-4 material the studio has produced. The D\* geometry is correct, CF-12 and CF-26 are cleanly closed, the touch map
covers every verb, and almost every [A] number checks out (§1). Two things block a pass:
**M-1:** the new crack mend (r13-14) does not close CF-8. Its "can't cost less" proof fails as soon as a shortcut opens later in the same trip, which is the normal case under T15 r18.
Read the other way, the rule makes cracks unmendable. Test 6 can't see either case.
**M-2:** auto-lock (r21) has no line-of-sight or light condition. Lock ticks drawn on an occluded or unlit hostile would reveal rooms behind plain walls, which breaks OD19 (strict) and P1.

| Fun / clarity | Scope | Bible consistency | Originality | Tech health |
|---|---|---|---|---|
| **3** | **3** | **3** | **3** | n/a (pitch) |

- **Fun / clarity 3.** Combat is very legible: one answer per move, a fixed commit, guard-tracking on touch, and bars that grow by pixels. I don't give 4 for three reasons. Several core rules are ambiguous or
  contradict each other (M-1's evaluation time, r2 "wall from both sides" vs r4 "step off 3 m", what "recovery" blocks, touch-down vs tap/hold). The traversal verb set is walking only for ~27 h of
  exploration (S-8). The text runs to 4,172 words of compressed notation (N-9).
- **Scope 3.** "M" is honest for the listed items. Not counted: (a) a terrain clean-up/fix pass for the reach audit and the 40° rule. On B1's heightfield I find ~30 enclosed walkable patches per km² (S-2).
  (b) Making interior kits and built geometry obey "looks = physics". (c) Recruiting 24 playtesters for test 7. A solo developer can build all of it, and nothing is infeasible.
- **Bible 3.** P1/P2/P3 and OD16/18/19 are served by design (r2, r7, r13, §6). But M-2 is an OD19 hole. The "face material" reshape option contradicts r2 and test 3 (S-2).
  Fire-on-touch-down contradicts canon tap/hold heavy (S-3). A 0.1 s guard raise halves the canon 0.2 s Catch window (S-4). OD16's "traversal tools wait for Stage 4" is resolved silently (S-8).
- **Originality 3.** A flask refilled at camp with capacity pickups, stamina and dodge i-frames, auto-lock, and top-left health and stamina bars are well-known action-RPG mechanics (mechanics only, as allowed).
  No names, art, characters, bosses or levels are copied as far as I know (UNVERIFIED). **No STOP AND ASK.**

---

## 1. Every [A] number, recomputed (my arithmetic unless marked)

| Claim (where) | My check | Verdict |
|---|---|---|
| D\* = 3.0·0.3 + 2.5·0.3/0.4 = 2.775 m (r17) | 0.9 + 1.875 = 2.775. I also checked every other start time: a dodge started at s ∈ [impact−0.3, impact] ends its i-frames at ≤2.775 m. Starting before the commit is tracked. A re-dodge is blocked by the 0.7 s cycle | ✓ |
| Every attack ≥0.7 m (r18) | 0.9 − 0.4 + 0.2 = 0.7 | ✓ |
| Lane edge ≤2.2 m | 2.775 − 0.4 − 0.2 = **2.175**, rounded *up* to 2.2, so the real dodge-side margin is 0.175 m | ✓ (N-1) |
| Guard-move ≥2.6 m, dwell ≥0.4 s | 2.775 − 0.4 + 0.2 = 2.575 → 2.6 (rounded safe). Dwell 0.3 + 0.1 | ✓ |
| Strike window 0.2 s at dwell ≤0.1 | Covering i-frames need start ∈ [impact + dwell − 0.3, impact], a width of 0.3 − dwell ≥ 0.2 | ✓ |
| E = 5.3 / 4.82 / 2.92 m at G1/G5/G10 (r19) | 2.7 + 2.6, 2.22 + 2.6, 1.62 + 1.3 | ✓ |
| Hullbearer 7 m spin fails at G9 (§8) | Tell 0.88 s → E = 3.04. 3.5 < S + 5.64 | ✓ |
| **Eldertread 10 m quake passes with S ≤ 4.48 (§8)** | 10 − 2.92 − 2.6 = 4.48, which treats "10 m" as a **radius**. The same section treats Hullbearer's "7 m" as a diameter (3.5), and r20 treats Saltback's "8 m" as a width (edge 4.0). As a diameter, radius 5 − 5.52 < 0, so it **fails for every S** | ✗ (S-7) |
| Health/stamina 250 max (r8-9) | 100 + 50·2 + 50 | ✓ |
| HUD: 250 px = 52% of 480 (§6) | 52.1%. B1 `RENDER_WIDTH: 480` is fixed and height follows aspect, so width is constant ✓. On iPhone 13 landscape the bar ends at ≈290 render px and the Pack button starts at ≈412, so no overlap | ✓ |
| Sliver = +2 px exactly | 1 px/hp. On screen it is 2 render px × the upscale factor (non-integer in B1, N-2 there), so 5-7 device px. Visible | ✓ |
| Ground visible from 2.51 m at pitch 0 (§8) | 1.6 / tan 32.5° = 2.511 | ✓ |
| Eye band at 2.0 m needs ±16.7° of 32.5° (§8, CF-7) | atan(0.6/2.0) = 16.70°. With Three.js's vertical FOV fixed, vertical coverage is aspect-independent | ✓, but CF-7's "uneven floors" part stays open, and r2 now allows fighting on 40° ground |
| HFOV 97 / 108 / 117° | 97.1 / 108.2 / 117.0 | ✓ |
| Spyglass 2× = 35.3° vertical (r24) | 2·atan(tan 32.5°/2) = 35.34° | ✓ |
| Rack max 10 | Staff + 4 + 4 + old Staff | ✓ |
| Sickles guard of G10 = 94 of 100 | 1.0 × 94 | ✓ |
| Hookblade walks 0.67 s, "no strike in" | (4 − 2.0)/3 = 0.667, leaving 0.133 < 0.55 | ✓ arithmetic, but see S-6: by the same rule the Pike (0.8 − 0.167 = 0.633 < 0.65 cycle) **also** gets no strike in |
| Maul leaves 0.24 s at G10 | 0.84 − 0.6 | ✓. The guard/dodge windows are the last 0.2 s, so this is a milder drawback than it reads |
| Death 2W_d vs ≥3W_d; beat 4 18 vs ≥27 (r14) | Arithmetic ✓ **for a fixed shortcut state**. False across a mid-trip shortcut opening (M-1) | ✗ (M-1) |
| Test 7 binomials (my `binom.py`) | Walk-up FF P(X≤6 \| .45) = **3.64%**, FP P(X≥7 \| .15) = **5.72%**. Death FF P(X≥5 \| .10) = **8.51%**, FP P(X≤4 \| .30) = **11.11%** | ✓ all four. Unstated: joint false-fail (multinomial .45/.10) = **11.3%**. At the old T15 target (true walk-up 30%) the test passes only **57.5%** of the time (S-9) |
| Day mix 54/31/15 (§7) | 21/12/6 of 39 | ✓ |

---

## 2. Does it close the carry-forwards?

| CF | Status | Evidence |
|---|---|---|
| **N-5** looks walkable / jump-climb / islands | **Mostly.** Numbers exist (40°, 0.5 m, 3.0 m, 0.9 m) and the jump/climb decision is argued. Open: r2 vs r4 contradict each other, and drop height is undefined (S-1). Built geometry and interior kits are outside the material rule. The "face material" reshape is impossible under test 3. The 9 m² floor leaves ground-coloured ledges unreachable (S-2) | r2, r4, r7, test 3 |
| **CF-4** touch: guard camera, lock, Safari edges, menus | **Yes, with notes.** Guard-tracking (r22), Pack/camp/swap (r24) and edge strip + history guard (r23, §4 below). Fire-on-touch-down conflicts with tap/hold heavy (S-3) | r21-25 |
| **CF-8** mend ≥ walk-up; test counts deliberate deaths | **No.** The idle exploit is closed and test 7 counts deliberate deaths ✓, but the mend proof fails (M-1) | r13-14, tests 6-7 |
| **CF-10 / CF-23 (player side)** | **Yes in geometry** (§1 ✓). Leftovers: the table is not exhaustive, the bench's strategy space is narrower than r19, and one must-fail fixture is not must-fail (S-5). Mist pounce and burrow-burst are correctly routed back to the world loop | r15-20, §8, test 1 |
| **CF-12** capacity pickups empty | **Yes.** r12 + test 5. Beads filling by regen is a justified variance (stamina is neither health nor sips) | r12 |
| **CF-17** weapon reach / identity | **Half.** Every family has a reach, a strength and a drawback, and the Maul's heavy is restored ✓. But the Pike's new drawbacks never apply against giants (S-6) | §4 |
| **CF-26** day vs night mix | **Yes** (stated, §7) | §7 |

---

## 3. Proposed canon changes (§9)

| Change | Breaks the Bible? | Fun / buildable |
|---|---|---|
| Sickles dodge 3.0 → 2.5 m | No. It is required by T15 r24 ("traits change the price, never the answer"). The 10-stamina dodge and free strike keep the identity | ✓ Accept |
| Dodge recovery 0.3 s (cycle 0.7) | No. It is required for D\* to hold | Accept, **once** the pitch says what recovery blocks (re-dodge only? guard? strike?) and that chained giant moves respect the 0.7 s cycle (S-4) |
| Auto-lock, no button | No. Bible 02's "8 touch controls" ✓, and T7 F2 says soft lock "looks close to required" | Accept with M-2's sight condition. T7 F2 also warns auto-lock in group melee "makes it hard to pick the enemy you want", so switching by turning the view should be a Duel Box question for jackal packs. The assist can pull the view during exploration with no touch opt-out (N-6) |
| No jump / climb / sprint | No pillar is broken, and P1 is served. But OD16 (D-005) says "Traversal tools wait for Stage 4", and this is that stage. The pitch cuts tools by implication only (S-8) | Buildable. Fun risk: walking is the only traversal verb for the largest part of the game (NN2) |
| 40° limit + face material | P1 ✓ in intent. It becomes a binding **art-direction** rule (Stage 5 inherits it: no grass on steep banks). It must exempt the Rim's unique style (P1 Edge) and say how kits and built meshes comply (S-2) | Speckle risk shown by my simulation (S-2) |
| Ledge stop at 3.0 m | No. It is a soft kerb, not a death | ✓, but r2 says ">40° is a wall from both sides" and r4 says "step off ≤3.0 m". Define it (S-1) |
| No swimming, 0.9 m wall | No. P1 Edge "deep water stops you" ✓. T16 r5 shallows ≤0.8 m are consistent | ✓ |
| Mend r13-14 replaces T15 r14 | Allowed, but it does not do its job (M-1) | — |
| Maul uninterruptible heavy, Sickles guard 1.0×, slivers by walking | No | ✓ |

Nothing here is beyond a solo developer.

---

## 4. Touch and Safari

- **Can every action be done in landscape with 6 buttons + stick + drag?** **Yes.** Move = stick, look = drag. Strike/heavy, Guard, Dodge (toward the stick), Sip and Use are right-thumb buttons. Pack gives
  Spyglass (aim by drag), Make camp, Settings and Save code. The camp rack is a tap. Switching lock = drag the view, and while guarding the camera tracks for you. The Lantern is automatic (T15 r39), so its Pack row is undefined (N-5).
  Guard→dodge needs lift and re-tap, which is the intended "no roll-over".
- **Safari edge handling: sound in structure, partly wishful in detail.**
  (a) The 24 dp ignore strip is sound against double actions. It does **not** stop Safari's own back navigation, and it creates a dead zone where a resting thumb produces nothing (the B1 review measured a natural rest point at x = 75 px with a 47 px inset, 4 px from this strip). It is also unclear whether the inset itself (between the physical edge and the safe area) is ignored.
  (b) Whether a back swipe to a same-document entry fires `popstate` is UNVERIFIED (as the pitch says). Also UNVERIFIED (my knowledge): Chromium skips history entries added without user activation, and the re-push inside `popstate` has none. So on Android Chrome the guard may work only once.
  (c) This is the real safety net, and it holds on its own. If (b) is false, the worst case is that the tab leaves, the page is bfcached or reloaded, ≤15 s of movement is lost, health and sips come from the ledger, and a mid-fight enemy resets. T15 r44 and T15 review N-1 already accept that outcome.
  **So the design is still safe if (b) and (d) are false.** It loses ≤15 s, never progress, and never heals. Keep test 10's on-device check, on a real iPhone **and** an Android phone (system back gesture), before Stage 6.

---

## 5. Can each test fail?

| Test | Can fail? | False-fail / false-pass |
|---|---|---|
| 1 Escape Bench | Yes | **False-pass risk:** dodges are tried only from −0.6 s, with at most 2. A G1 tell starts at −1.2 s, and r19's E assumes dodges from tell start. **Fixture bug:** "2.4 m disc, 0.3 s dwell" read as a diameter (the pitch's convention) has edge 1.2 m. A dodge at impact covers the whole 0.3 s dwell with i-frames, so the start window is 0.3 s wide in every direction. The bench's own dodge-move rule passes it, so the bench "fails" on a correct implementation (S-5) |
| 2 Reach audit | Yes, with two planted fixtures ✓ | Fine |
| 3 Looks = physics | Yes. The 41° fixture is triggered by ~1% of triangles in my B1 sample | Terrain only (S-2) |
| 4 Controller | Yes | Weak on ledges: random edges may rarely exceed 3 m. No 3.1 m fixture, and no dodge-speed (6.25 m/s, 0.21 m per frame at 30 fps) lookahead check (N-7) |
| 5 Capacity | Yes | Fine |
| 6 Mend | Yes per state | **Blind to M-1:** "in every state" checks each shortcut state alone. The exploit is a state change within a trip |
| 7 Playtest | Yes | Rates ✓ (§1). Joint FF 11.3% unstated. "No sip in the last 5 s" is vacuous for testers who arrive with 0 sips. Self-report vs telemetry is combined by an unstated AND/OR (S-9) |
| 8 Lock camera | Yes | Fine |
| 9 Weapons | Yes | "Reach" is measured to what on a 5-8 m giant (centre vs hurtbox)? (S-6) |
| 10 Edges | Yes (synthetic) | The real risk is manual-only, as stated |
| 11 HUD audit | Yes, too easily | OCR over the whole 3D canvas will read trunks and pips as "1"/"0". The Pack shows "1-7", "1-0", "100/120%" and a save code, so "fails on any digit" fails by design if a Pack state is among the 20 (S-9) |

---

## Issues

### Must-fix

**M-1 · The crack mend (r13-14) does not close CF-8, and test 6 can't detect it.**
r13 mends on "step into daylight alive after standing this trip at a spot whose W (same calculation) is ≥ W_d". It does not say **when** W is judged, and both readings fail.
- *Reading 1 (W judged when you stand there; the natural reading).* T15 r18 puts a one-way shortcut every 10-15 min of first-time route, and a deliberate death usually happens in first-time route. So the dying player
  walks W_d back down, stands at the death spot (W = W_d ✓), pushes on a few minutes, kicks the next shortcut down and climbs out the short way. That mends with an ascent **less than W_d**. My toy (`mend.py`):
  a spine with shortcut-open daylight walks of 6/9/10/12 min (T16 slice). A death at route minute 34 with the first shortcut open gives W_d = 17. The mend ascent after opening the next shortcut is 9 min.
  Dying costs 28 min with one sip short; walking up costs 45 min with a full flask. r14's "≥3W_d" (and "18 vs ≥27") is false in the common case. The real deterrent is one sip for one stretch. That is the T15 S-1 situation again.
- *Reading 2 (W must hold in the current state).* Opening shortcuts shrinks every W, and r13's max(old, new) keeps W_d high. In the same toy, a death at minute 45 with two shortcuts open gives W_d = 18. Once all four are open,
  the deepest spot in that interior has W = 16, so the crack can **never** be mended there. T15 r8 caps finds at ≤15 min with shortcuts open, so this generalises: the crack sticks until a yield or a fresh deep interior.
- Test 6's "in every state, the cheapest mend ascent is ≥ W_d" passes under both readings, because it never changes state mid-trip.
*Needed:* a mend condition whose guarantee survives shortcuts opened during the trip, without making cracks permanent, and a test 6 case in which a shortcut opens after the qualifying stand. Also correct r14's headline.

**M-2 · Auto-lock has no sight or light condition, so lock ticks can reveal hidden spaces (r21, §6; OD19 strict, P1).**
r21 acquires "the aware hostile nearest the screen centre within 15 m and ±30°". "Aware" is undefined, and there is no line-of-sight, occlusion or light test. §6 draws "two 3-px corner ticks on the target", and r21 even keeps a lock for 2 s out of sight.
A keeper in an unreached room within 15 m behind rock, or behind a shortcut's shallow end (a plain wall by T15 r18), or a beast beyond the Lantern's 8 m in the dark, would get ticks drawn on a wall or in blackness.
That is a pointer to an unseen space, which OD19 (no reveals, even by accident) forbids. r26 already gives Use exactly the right test (≥3 of 5 rays unoccluded, light ≥0.25). Lock acquisition has nothing like it.
*Needed:* acquisition (and the ticks) only for a hostile that is on screen, unoccluded and lit by the same rays-and-light rule as Use. Ticks are hidden while it is out of sight, and awareness never passes through walls. Add a planted fixture to test 8 or 11: a hostile behind a wall at 5 m must never get ticks.

### Should-fix

**S-1 · r2 and r4 contradict each other, and drop height is undefined.** r2: every >40° triangle "is a wall from both sides". r4: "walk or dodge off any edge up to 3.0 m". Every ledge is a >40° face. Test 4's "2.9 m edge can be stepped off" sides with r4.
Also unstated: whether drop height is measured per triangle or to the next walkable surface below. B1 uses 4 m quads (`config.js`), so a 41° triangle alone drops up to 3.4 m along its leg. Per-triangle measurement could let a player stair-step down a tall steep slope, or block a 2 m bank. Also: is "3.0 m/s on slopes" along the surface or horizontal (N-4)?

**S-2 · "Looks = physics" covers only terrain, its reshape option is self-contradictory, and the 9 m² floor leaves ground-coloured ledges unreachable (r2, r7, test 3).**
(a) r7 audits "every upward surface ≤40°", which includes roofs, wall tops, arches, the Weighbridge, the Upturned Hull, the Fallen Giant, butte and stack tops, and interior kit ledges. But r2's material rule and test 3 cover only the terrain shader. (b) r7's fix "face material" on a ≤40° top is forbidden by r2 ("every ≤40° triangle in its ground material") and fails test 3 at 100%. Only "peaked" or "connected" remain, which reshapes T16's five slice buttes and the Bellstacks (route to the world loop). (c) **My simulation** (`slope.mjs`: B1's own heightfield, 4 m quads, 2 × 2 km, 4 seeds) found 3.9-5.1% of triangles >40° and **460-477 single-triangle face specks** (isolated 8 m² walls in walkable ground, ~115-120/km²: snag points in fights and visual speckle). It also found **116-132 walkable patches ≥16 m² ringed by faces** (~30/km², all audit flags before any drop rule) and **387-469 single-triangle walkable patches** (8 m², under the 9 m² floor). Those patches are painted *ground* (r2: "looks walkable") but are exempt from the audit, which breaks P1's "views you can't reach". This is placeholder terrain, not T16's generator, but it shows the audit needs a clean-up pass (minimum face-patch size, island fill or connect) that is not in scope. *Needed:* scope the rule to built and kit geometry (or state the authoring rule plus audit), drop the face-material reshape, base the area floor on what *looks* walkable (body 0.8 m), and add the clean-up pass to scope. Also exempt the Rim's own style (N-8).

**S-3 · Touch timing conflicts with canon and the engine (r25).** "Buttons fire on touch-down" cannot hold for Strike, because T15 §F makes tap = strike and hold ≥0.4 s = heavy. B1 `input.js` fires on release (`strikeUp`) for that reason.
State the Strike rule: release <0.4 s = strike, 0.4 s = heavy. Note the added latency for strikes. "A thumb that slides off Guard ends the guard": B1 `touch.js` uses `setPointerCapture`, so today a drifting thumb keeps the guard.
Dropping it on drift risks a full hit mid guard-move (T15 test 2 "unwanted actions"). Make drift tolerance a Duel Box measure, or keep the capture.

**S-4 · Guard raise 0.1 s halves canon's Catch window, and "recovery" is undefined (r10, r15).** T15 r24: Catch = guard pressed ≤0.2 s before impact. With a 0.1 s raise, a press in the last 0.1 s is not up at impact. Either Catch's real window is 0.1 s (against touch latency, T15 test 4) or Catch bypasses the raise (a trait changing timing).
"Dodge recovery 0.3 s": test 4 only refuses a re-dodge, but the word suggests a lockout of guard and strike, which would also kill the Sickles' "free strike ≤0.3 s after a dodge". Say what it blocks. Then add to r16-19, and to the bench, that move **sequences** respect it. Saltback "rolls 2-3 rings" (T16 r19), and §8 asks for Hushpaw's three-swipe to become strike dodge-moves. Successive dodge-moves <0.7 s apart are unanswerable unless one i-frame span covers them. Also say which way an input-less dodge goes (B1: backwards).

**S-5 · Escape Bench: strategy space, fixtures and table gaps (test 1, r18).** (a) Dodges only from −0.6 s, max 2, while r19's E allows dodges from tell start (G1: −1.2 s). A move that a player escapes by fleeing early passes the bench. (b) "2.4 m disc, 0.3 s dwell" is a valid dodge-move under the bench's own rule when read as a diameter (§5). The pass rule "0.2 s window **or** ≥1 direction" is malformed, since one frame in one direction would pass. (c) The table leaves a static area with edge ≤2.2 m and dwell >0.1 s unclassified: it is not a strike, not a lane (which needs ≥6 m/s), and not forbidden. (d) The bench runs on open ground. Lair walls, ledge stops and ≥0.9 m water can block "dodge out that side". Run it in the lair graybox too.

**S-6 · CF-17 is only half closed: the Pike's drawbacks don't apply to giants (§4).** "Hits nothing inside 1.5 m" never triggers, because T15 r27 collision keeps you ≥2.0 m from tell bones. "One target" doesn't matter against one giant. Against the game's main fights the Pike is 3.5 m reach at made-weapon DPS with no cost, which is the CF-17 complaint again. "Reach is from your centre" to *what* on a 5-8 m giant (centre or hurtbox surface) is undefined, so test 9 is ambiguous for giants. The Hookblade/Pike punish comparison is internally inconsistent (§1): by the pitch's own "no strike in" logic the Pike gets none either. Hit-frame timing must be stated.

**S-7 · §8's Eldertread figure uses a radius where the rest of the pitch uses diameters.** As a diameter, the 10 m quake fails r19 for every S (§1). The world loop will act on "S ≤ 4.48 m". Correct it, and state one width convention (diameter/width) for every "N m" in tells and in the test 1 fixtures.

**S-8 · OD16's deferred traversal-tools decision is made silently, and the fun risk is unmeasured.** OD16 (D-005): "Traversal tools wait for Stage 4." r5 cuts jump and climb and §9 lists no tool, but neither says "no traversal tools" or logs it as the OD16 resolution. With no jump, climb, sprint or swim, a 3.0 m/s walk is the only traversal verb for ~27 h of exploration (NN2 "largest part", OD1 "makes walking enjoyable"). P1's reasoning is sound, but add a Duel Box / Stage 7 question ("does moving feel good after 30 min?") to CF-15, and have the Director log the OD16 resolution.

**S-9 · Test 7 and test 11 posing.** Test 7: state the joint false-fail (11.3%) and the power at the 30% target (57.5%). Drop "no sip" from the telemetry rule (testers arrive with 0 sips). Say how self-report and telemetry combine. Count 24 testers in scope.
Test 11: run OCR on the HUD layer only (or render the HUD to its own target). Scope "never digits" to the play HUD, or the Pack's key hints, the settings percentages and the save code fail it by construction.

### Nits
- **N-1** 2.175 is rounded up to 2.2, so the lane margin is 0.175 m, not 0.2. Write ≤2.15 or say so.
- **N-2** An outdoor death gives W = 0, floored to 5 min, so mending an outdoor death requires going ≥5 min underground. If that is intended, say so.
- **N-3** UNVERIFIED (my knowledge): Chromium rejects `requestPointerLock` for about 1 s after an Esc exit, so an immediate "Resume" click can fail silently. Handle `pointerlockerror` and keep the Pack open.
- **N-4** "3.0 m/s on 0/20/40° slopes": along the surface or horizontal? The band baker must use the same metric.
- **N-5** The Pack's "Lantern" row has no defined action (the Lantern is automatic in canon). Spyglass is "disabled while locked" (T15 r40), and auto-lock will often be on near hostiles.
- **N-6** The touch assist (90°/s pull 0.5 s after a drag) also acts outside fights, whenever an aware hostile is ±30° within 15 m. Add a touch setting (T7 F1: "settings players can change").
- **N-7** Test 4: add fixed 3.1 m and 5 m edges, and a dodge at 6.25 m/s toward them at 30 fps. r5 says you read a drop by sight, but 2.9 m vs 3.1 m isn't readable at 480 px. You find out by the kerb. That's harmless but should be acknowledged.
- **N-8** r2 paints every >40° triangle in the region's face material. Exempt the Rim (P1 Edge: "a single unclimbable cliff style used there and nowhere else").
- **N-9 · Length.** 4,172 words against a 2-3 page brief, about 3× the budget, continuing the trend (T15 2,927, T16 3,657). Earned in part: §1-3, §4's table and the tests carry seven CF closures with numbers. Not earned: §8 (a separate world-loop note), r24's menu detail, §6's settings list, and the repeated pillar cross-references. Not failed for length.

---

## Carry-forwards (for `tracker/carry-forward.md`, if not fixed in this loop)
| ID | Item | Stage | From |
|---|---|---|---|
| CF-27 | Walk rules: r2 vs r4 wall/drop; drop measurement; slope speed metric; kit/built geometry under looks=physics; area floor by body size; terrain clean-up pass; Rim exemption | 4 Player / 3 World / 5 Art | S-1, S-2, N-4, N-8 |
| CF-28 | Touch: Strike release rule; guard drift; edge-strip dead zone measured in the Duel Box; Android back gesture on device | 4 Player / 6 Slice | S-3, §4 |
| CF-29 | Combat timing: Catch vs guard raise; what recovery blocks; move sequences ≥0.7 s; input-less dodge direction; hit-frame timing; reach to hurtbox | 4 Player / B2 | S-4, S-6 |
| CF-30 | Escape Bench: dodges from tell start, fixture widths, pass-rule wording, static ≤2.2 m class, lair geometry; Eldertread width | 4 Player / 3 World | S-5, S-7 |
| CF-31 | Pike has no cost vs giants | 4 Player | S-6 |
| CF-32 | OD16 traversal tools: log the resolution; traversal-feel playtest question into CF-15 | Director / 7 Playtest | S-8 |

CFs this pitch **closes** if both must-fixes land: CF-4, CF-12, CF-26, N-5 (with CF-27), CF-10/CF-23 player side (with CF-30), CF-7's aspect part, and CF-8 (only once M-1 is fixed). CF-17 stays open (CF-31).

---

```
HANDOFF
task:     #21 Review: Stage 4 player design (T20 "What You See Is Where You Stand")
from:     Critic  ->  to: Director
status:   needs-fix
files:    reviews/T21-player.md
summary:  FIX (3/3/3/3). D* 2.775, bands, E, HUD px, eye band, binomials all re-checked ✓; CF-4/12/26 closed, N-5 and CF-10 mostly.
          M-1 crack mend fails CF-8: a shortcut opened later in the trip mends for < W_d (toy: W_d 17, ascent 9), or the crack never mends; test 6 blind.
          M-2 auto-lock has no sight/light test, so lock ticks can reveal hidden rooms (OD19). 9 should-fix (r2/r4, looks=physics scope, touch-down vs heavy, Catch, bench, Pike, Eldertread, OD16, tests 7/11).
evidence: My scratch: /tmp/claude-0/s/785060226499/scratchpad/t21/mend.py (Dijkstra toy), slope.mjs (B1 heightfield, 4 seeds: 3.9-5.1% >40°,
          ~115/km² face specks, ~30/km² enclosed walkable patches), binom.py (3.64/5.72/8.51/11.11% ✓; joint FF 11.3%, 57.5% pass at 30%).
          Engine: game/src/config.js (480 px, 65° vFOV, 4 m quads), input.js (strike fires on release), touch.js (pointer capture).
          Browser behaviour (popstate on swipe, Chromium skip of non-activated entries, pointer-lock cooldown) UNVERIFIED. Nothing committed.
open:     none for the owner. Director: (1) M-1/M-2 back to the Designer (loop 1 of 2); (2) log the OD16 traversal-tools resolution (S-8);
          (3) route S-2(b) butte/stack reshaping and S-7's Eldertread number to the world loop.
```
