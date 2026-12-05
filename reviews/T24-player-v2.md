# Review · Task #24 · Stage 4 player design v2 (fix loop 1 of 2)

Critic · 2026-12-05 · Reviewed: `pitches/T20-player-v2.md` (Designer task #22, 3,234 words by `wc -w`, down from 4,172). "rN" = the v2 pitch's numbered rules.
Against: my loop-1 review `reviews/T21-player.md`, `bible/00-02`, `pitches/T15-coreloop-v2.md` (canon), `tracker/decisions.csv` (D-011..D-013), `tracker/carry-forward.md`,
and, as information only, the merged B2 build `game/src/duel/*`, `game/src/{input,touch}.js`.
Toys: I re-ran the Designer's `/tmp/claude-0/s/785060226499/scratchpad/t22/{mend3,lane,binom2}.py` and wrote my own in `/tmp/claude-0/s/785060226499/scratchpad/t24/`:
`mendclock.py` (runs the r14 climb clock C itself on the T21 spine toy), `pace.py`, `binom3.py`, `lane2.py`, `opening.py`. All numbers below are from these scripts or my arithmetic. Nothing is measured.
This is a design pitch, so there was no build to playtest. No web search was run. AUTONOMOUS MODE: my verdict is the gate.

---

## Verdict: **FIX** (1 must-fix: two clauses in r14 plus two test-6 cases. Everything else passes or carries forward)

v2 fixes almost everything from T21. M-2 is closed cleanly. Case 1 of M-1, a later shortcut shortening the climb, is closed, and so is case 2 inside one interior. 8 of 9 should-fixes and 8 of 9 nits are resolved.
The number claims check out: 915 cases with 0 violations, the 1.25 m lane edge, and test 7's 8.2 / 6.7 / 7.7 / 68%.
One hole is left. **The 915-case "proof" never runs the climb clock C.** When I run r14 exactly as written, the clock cannot reach R for an outdoor death, because D = 0 resets C in every room.
In the toy, 30 of 915 cases can never mend. That includes every outdoor death, which the pitch itself calls "intended" to need 5 min underground.
Also, r14's "W_deep = any room, reached or not" has no scope. Across a world with more than one interior, that brings back T21's "crack never mends" reading.
These are the M-1 requirement "without making cracks permanent", so I can't pass it. The fix is a two-clause edit (below).

| Fun / clarity | Scope | Bible consistency | Originality | Tech health |
|---|---|---|---|---|
| **3** | **3** | **3** (4 once M-1R lands) | **3** | n/a (pitch) |

- **Fun / clarity 3.** Better than v1. The walk/wall families, the kind table, Strike on release and the seen test are all clear. Still 3 for two reasons.
  The mend clock is invisible to the player: §6 bans clocks and tallies, and the flask pip has no "ready" state.
  And the cheapest legal mend is often to walk in circles in a safe room (S-2). The walking-only verb set stays a Stage-7 question (CF-27).
- **Scope 3.** "M" is honest now. Kits, the clean-up pass and 30 testers are counted. The climb clock is small code. Recruiting 30 volunteers for test 7 is the heaviest item for a solo developer, but it is feasible.
- **Bible 3.** OD19 (M-2), OD16 (D-012) and P1 (looks = physics) are fixed. CF-8 is *stronger* than in T15 (see §2). But under the literal text, an outdoor death leaves a crack that only a yield can mend.
  That contradicts T15 r13 ("at most 1 crack, so the setback is fixed") and the pitch's own r15 residue line.
- **Originality 3.** Unchanged from T21. These are known action-RPG mechanics only, and no names, art, characters or levels are copied as far as I know (UNVERIFIED). **No STOP AND ASK.**

---

## 1. Claims re-checked

| Claim | My check | Verdict |
|---|---|---|
| "915 exhaustive cases, 0 violations" (r15, `mend3.py`) | Re-ran: `915 cases ... violations: 0` ✓. **But** the check is about definitions. `mendable = any(W ≥ D)` always holds because D ≤ W_deep. `R ≥ W_d or W_deep < W_d` holds because R = max(5, min(W_d, W_deep)). **C is never simulated.** | Count ✓. "Proof" of mendability ✗ (M-1R, S-3) |
| Same 915 cases with the clock run as written (`t24/mendclock.py`, reading A = r14's text: rooms with W ≥ D hold C at 0, other rooms add) | **30 / 915 unmendable**: every death at r = 0 (outdoors, D = 0) and r = 1 (D = 1, no room shallower). Reading B (reset only on entering a room) gives 0 unmendable, but only by pacing inside one room | ✗ (M-1R) |
| Case 1: W_d 17, push 2 + ladder 9 → C = 11 < 17, no mend | ✓ (`mend3.py`) | ✓ |
| Case 2: W_d 18 (or 45), all shortcuts open → W_deep 16, R 16, mendable | ✓ in the one-interior toy. Not shown for a world with more than one interior (M-1R b) | ✓ / scope gap |
| Residue: "dying takes 34 min one sip short; walking up 45 min full" | `pace.py` by hand on the same graph: 17 down (reset at r34) + 2 push + 9 ladder + **6 pacing** = **34**. Walk-up 17 + 17 + 2 + 9 = **45** ✓. **But the cited script prints "death 44"**, because it only tries resets after r36 and never pacing. General form: death saves **min(W_d, push + exit)** minutes | 34 ✓ by hand. Evidence mismatch (S-3) |
| Lane edge 1.25 m (r19: 1.875 − 0.6 = 1.275, rounded down) | `lane2.py` (body radius 0.4, 0.2 margin, dodge from the commit): 0-damage start window **0.31 s** for e = 0.70 / 1.00 / 1.25 / 1.27 at d = 0.05 / 0.20 / 0.39 / 2.0 s. At e = 1.30 it collapses to 0.04-0.25 s. Walk-only fails at e ≥ 0.7 (0.9 < e + 0.4) | ✓ (0.025 m spare) |
| Guard-move ≥ 2.6 m against any walk + dodge mix | Walk from the commit, then dodge at s ≤ 0: i-frames end at 3(s + 0.3) + 1.875 ≤ 2.775 < e + 0.4 for e ≥ 2.6. A re-dodge is blocked by the 0.7 s cycle | ✓ |
| Test 7: joint FF 8.2%, FP 6.7% (15% walk-up), FP 7.7% (30% deliberate), 68% pass at 30% | `binom3.py`: **0.0823 / 0.0675 / 0.0766 / 0.6785** ✓ | ✓ |
| Bench fixtures | 4.8 m / 0.3 s: e 2.4, d 0.3 → forbidden ✓ reject. 0.3 m tongue: e 0.15 → invalid ✓. Giant-centred 7 m spin → r21 ✓. 2.0 m / 0.5 s: e 1.0 → dodge-move, window 0.31 s ✓ accept. 6 m / 0.5 s: e 3.0 → guard-move ✓ accept | ✓ |
| Opening table 20/28/30/16/32 and test 9's 2/2/1/1/2 | `opening.py` ✓ at own reach | ✓ (N-1 for other distances) |
| E = 5.3 / 4.82 / 2.92; Eldertread needs 19 m at S = 4 | 4 + 2.92 + 2.6 = 9.52 radius = 19.04 m diameter | ✓ (S-7 closed) |
| Dodge lookahead 0.21 m/frame | 6.25 / 30 = 0.208 | ✓ |

---

## 2. CF-8: is one sip a big enough price, and can test 7 show it?

**What v2 achieves.** The mend walk is now C ≥ R walked after a stand at depth ≥ D, and standing adds nothing. A shortcut opened later can't shorten it (case 1 ✓), and T15's idle exploit is gone.
**What remains (the Designer says so too).** C counts the walking you would do anyway after the stand. So in time, death saves **min(W_d, push + exit)** minutes compared with walking up (toy: 11 min). The only extra cost is one sip, carried for about R minutes.

**Does this weaken CF-8 compared with T15 / bible 02? No. It strengthens it.**
- T15 r14 (canon) mends on any walk up after ≥5 min below the sky line, idle time included. In the same case-1 trip, T15 death costs 17 + 2 + 9 = 28 min against 45, so it saves 17 min. v2 saves 11. In T15 a doorway idle also saved almost the whole W_d (T15 review S-1).
- T15 Beat 4 already makes the sip the price: "dying costs a sip until your next walk-up... Test 6 checks whether it costs enough." v2 keeps that structure and closes the two exploits.
- **However, CF-8's wording ("must not cost less than the walk-up") is met only as "the mend walk is ≥ W_d". It is not met in marginal time.** That is a reinterpretation of the CF. The Director should log it rather than close CF-8 silently (S-1).

**Can test 7 show that the price is enough? Only for one easy case, as posed.** Four gaps (S-1):
1. **Wrong depth.** The Deep Box has W = 9 min. Death saves up to min(W_d, push + exit), and the sip price is fixed. The canon allows 10-15 min of first-time route between shortcuts (T15 r18) and finds up to 15 min with shortcuts open (T15 r8), and the toy saves 11-17 min. A pass at 9 min says nothing about a 15-min threshold, where the temptation is about 1.7× larger.
2. **v2's mechanic is never exercised.** There is no new shortcut after the stand in the Deep Box. The natural exit mends at once, so testers price "one sip for one trip", which is T15's rule. They never meet the clock or the pacing.
3. **Testers may not know the price.** Nothing says a tester has died, seen the crack and mended it before the choice. A tester who doesn't know death is cheap won't choose it, so low "deliberate" counts would be a false pass.
4. **Self-report decides.** Telemetry is "only a cross-check". People under-report "I died on purpose". If 1/3 of deliberate deaths go unadmitted (an illustrative assumption, UNVERIFIED), a true 25% deliberate rate still passes **61%** of the time (`binom3.py`).
   Separately, the 8/30 walk-up bar sits below canon's 30% floor: a true 25% walk-up rate passes **46%** of the time. The pitch accepts the 30% boundary case. The sub-30% pass rate is a canon variance the Director should log.

So the price is **plausibly** enough near the lair (where the canon table already accepts 2 vs 4 min) and at 9 min. It is **not shown** at the depths where it matters most.

---

## 3. T21 items: resolved?

| T21 item | Status | Evidence |
|---|---|---|
| **M-1** mend timing | **Partly.** Case 1 ✓. Case 2 ✓ in one interior. Test 6(b)(d) ✓. Headline corrected ✓. New: the clock is unsatisfiable for D = 0 and the W_deep scope is open (M-1R) | r14-15, test 6 |
| **M-2** lock sight / light | **Closed.** One seen test for Use and the lock. Ticks and camera act only while it passes. "Nothing unseen reaches the camera or HUD". Test 8 has the wall and unlit fixtures | r23, §6, test 8 |
| S-1 r2 vs r4, drop height | ✓ Walk / wall families. The drop cast goes straight down through wall to the first walk surface ≤ 3.0 m. Speed is horizontal | r2, r5 |
| S-2 looks = physics scope | ✓ Kits audited by family. The self-contradicting reshape is gone (broken silhouette instead). 0.8 m body floor. Clean-up pass in scope. Rim exempt | r2-3, r8, test 3 |
| S-3 touch timing | ✓ Strike fires on release. Guard holds until lift (matches B2 `setPointerCapture`) | r25 |
| S-4 Catch / recovery | ✓ Guard is up the frame you press it. Recovery blocks only a re-dodge. Chains stated. No stick = backstep | r16, r20 |
| S-5 bench | ✓ Whole tell, every frame, ⌈tell/0.7⌉ + 1 dodges, lair graybox, contiguous 0.2 s, fixtures correct, table exhaustive (§1) | r19, test 1 |
| S-6 Pike | ✓ at own reach (16 per opening, least). See N-1 for other distances | §4, test 9 |
| S-7 Eldertread | ✓ 19 m. One width convention (r18) | §8 |
| S-8 OD16 | ✓ r6 plus D-012 | r6 |
| S-9 tests 7 / 11 | ✓ n = 30, joint FF stated, HUD-layer OCR, play HUD only. Combination rule: self-report decides (see §2.4) | tests 7, 11 |
| Nits N-1..N-9 | ✓ All, except **N-2** (outdoor mend): stated as intended, but r14's text makes it impossible (M-1R). N-9: 3,234 words, still above the 2-3 page budget but earned | — |

---

## Issues

### Must-fix

**M-1R · r14's climb clock cannot mend some cracks, and W_deep has no scope. Both break T21 M-1's "without making cracks permanent".**
- *(a) D below the shallowest room's W, which includes every outdoor death.* r14 says C "resets to 0 in any room whose current W ≥ D, and otherwise adds moving time", and R = max(5 min, D).
  For an outdoor death, W_d = 0, so D = 0. Every room has W ≥ 0, so C is held at 0 everywhere and never reaches R = 5. The crack mends only on a yield.
  `t24/mendclock.py`, run as written: **30 / 915 cases unmendable** (all deaths at r = 0 and r = 1). The pitch's r15 says "Outdoor deaths need 5 min walked underground (intended)", which the rule does not deliver.
  If you read the reset as "on entry only", a walk through rooms resets C at each door, so it mends only by pacing ≥5 min inside **one** room. That isn't the stated intent either.
  Outdoor deaths are frequent: field sentries, jackals, night beasts (§7, CF-24), and very likely the player's first death.
  For any 0 < D < 5 (for example a lair death after the way up opens: chamber W ≈ 2 min), a straight climb gives C ≤ D < 5. Mending then needs ≥(5 − D) min of walking in circles in rooms shallower than D, such as the way-up tunnel.
- *(b) Scope.* "W_deep is the largest current W of any room, reached or not" has no scope. Read literally (world-wide), case 2 fails across interiors. You die at W_d = 18. Later shortcuts shrink that interior's deepest room to 16.
  W_deep is still ≥ 18 somewhere else in the world, so D = 18, and the crack mends only in another interior (possibly one you can't reach yet) or on a yield. "Reached or not" also counts rooms behind progress you haven't made.
  The script's own comment says "deepest REACHABLE W", which differs from the text. The one-interior toy can't see either problem.
- **Smallest edit (r14, two clauses + test 6):**
  1. Replace "**Climb R** = max(5 min, D)" with "**Climb R** = D. A mend also needs ≥5 min of moving time below the sky line this trip."
     This keeps cases 1 and 2 (R = D whenever D ≥ 5). It makes an outdoor death mend after any 5-min walk underground. It makes a post-reach lair death mend on the normal retry-and-climb, with no pacing.
  2. Replace "of any room, reached or not" with "of any room **you have reached in the interior where you died**". Every reached room has a way back (r8), so a qualifying room always exists and is reachable.
  3. Test 6: add **(f)** an outdoor death mends after a 5-min underground walk with no pacing, and **(g)** a lair death after the way up opens mends on retry + climb out. Run **(e)** as a clock simulation over walks (as `t24/mendclock.py` does), not as a formula check.

### Should-fix

**S-1 · Test 7 can't show the sip is enough where it matters, and the CF-8 reinterpretation needs logging (§2).**
Run the Deep Box at the design's worst case as well: W = 15 min (T15 r8 / r18 caps), alone or as a second arm next to 9 min. Add one arm where a shortcut opens after the stand, so the clock is in play.
Require every tester to have died, cracked and mended once before the choice (an informed choice). Count "deliberate" as self-report **or** a telemetry signature fixed in advance (for example, no Guard or Dodge input in the last 5 s before death with 0 sips), not self-report alone.
Director: log that CF-8 is closed as "mend walk ≥ W_d after the stand. Remaining gap ≤ min(W_d, push + exit) min, priced at 1 sip, tested at the cap". Also log the 8/30 bar (46% pass at a true 25% walk-up) as a variance from T15 test 6's 30% floor. Otherwise keep CF-8 open for Stage 6.

**S-2 · The cheapest mend is often pacing, and the clock is invisible (r14, §6, test 6c).**
Each trip usually ends by kicking down a fresh shortcut (T15 r18, every 10-15 min). Its climb is shorter than D, so C < R at the door. The cheapest legal mend is then R − (push + exit) min of walking in circles in a safe room. In case 1 that is 6 min, and test 6(c) "Pad to C ≥ R" makes it official.
That is T15's idle exploit turned into a chore with the stick held. The player also can't tell when C ≥ R: §6 bans clocks and tallies, and the flask pip shows only full, empty or cracked. So "I climbed out and it's still cracked" has no visible cause, and the owner will likely report it as a bug.
*Smallest edit:* give the cracked pip a fourth state ("sealing", for example a faint glow along the crack) once C ≥ R. This uses no digits and reveals nothing unseen (W uses only shortcuts that are already open). Also add a sentence that accepts or limits padding.
Don't fix pacing by crediting only climbed W: credited that way, the case-1 hole comes back.

**S-3 · The evidence overstates what the script proves (r15, HANDOFF).**
"Guarantee... 915 exhaustive cases, 0 violations" and the handoff's "the crack is always mendable" rest on a check that never runs C (§1). The pitch's "34 min" is right by hand, but the cited `mend3.py` prints "death 44", because its search ignores the reset at r34 and pacing.
Per CLAUDE.md, a cited test result must be one the script produces. Fix the script (or cite `t24/mendclock.py` and `pace.py`) and word the claim as "R ≥ W_d by construction".

### Nits

- **N-1 · Pike's drawback depends on distance.** "Least damage per opening vs giants" holds at own reach (16). From 4 m to the hurtbox (`opening.py`), the Pike deals 16, tied with the Sickles, while the Staff deals 10 and the Hookblade and Maul deal 0. From 3 m: Staff 20, Hookblade 14, Maul 30, Pike 16, Sickles 16.
  Where players actually stand when an opening starts is a Duel Box question. Add it to test 9 or CF-15 so CF-17 isn't marked closed on the own-reach figure alone.
- **N-2** What happens to C on stepping into daylight with C < R? As written, outdoors neither adds nor resets, so C carries into the next interior. Say whether it resets at daylight or camp.
- **N-3** A room's W is undefined when the room spans a range of W (deepest point? entry?). Test 6's boundary cases need one definition.
- **N-4** The seen test needs light ≥ 0.25 on the target. A giant more than 8 m away in an unlit chamber (Lantern 8 m) can't be locked. Stage 5 lair lighting or a giant glow must guarantee it. B2's Salt Bell is lit, so this is not visible yet.
- **N-5** §8 (world-loop tells) is correctly routed to the Director and is not judged here.

---

## 4. Built code (B2) vs v2: information only, not a fail

| v2 says | B2 does | File |
|---|---|---|
| Lock only on a target that passes the seen test. Camera holds ±10° only while you guard, strike or dodge. Assist is optional. Drops after 0.5 s failing or 1 s past 45° | No occlusion or light test. Yaw eases toward the target **continuously** (5/s, 10/s guarding). Breaks immediately past 50° | `duel/fighter.js` `_softLock`, `duel/config.js` LOCK_* |
| Recovery 0.3 s, so a re-dodge is refused before 0.7 s (test 4) | A re-dodge is allowed as soon as the 0.4 s dash ends | `fighter.js` `_tryDodge` |
| Staff "cancel any swing on any frame" | Dodge refused before the strike's hit frame (0.15 s) | `fighter.js` `_tryDodge` |
| Guard break: stamina 0, 50% damage, 0.8 s stagger | Full damage, no stagger | `fighter.js` `takeHit` |
| Mend by climb clock (r14) | T15 r14: ≥300 s in the lair, **idle counts**, mends at camp rest | `config.js` MEND_BELOW_S, `fighter.js` belowS, `duel/main.js` restAtCamp |
| Staff 2.6 m / 60° | 2.8 m / ±40° (80°) | `config.js` STAFF |
| Commit 0.3 s. Whole-ball roll dwell forbidden (§8) | Roll commits 0.6 s before contact. Contact is checked on every frame of the whole ball. Shed radius 8 m (v2 convention: 8 m = width) | `config.js` GIANT, `duel/saltback.js` |
| Stamina delay 1.2 s after hitting 0 | 0.6 s always | `fighter.js` |
| Strike on release, Guard held while touched | ✓ matches (`strikeUp`, `setPointerCapture`) | `input.js`, `touch.js` |

All of these belong in the next build task's acceptance list, not in this gate.

---

## Carry-forwards (if not fixed in loop 2)
| ID | Item | Stage | From |
|---|---|---|---|
| CF-8 (keep open) | Test 7 at W = 15 + clock arm + informed testers + self-report OR telemetry; Director logs the CF-8 reinterpretation and the 8/30 variance | 4 Player / 6 Slice | S-1 |
| new | Mend clock: pacing as the cheapest mend; "sealing" pip state; C at daylight; room W definition | 4 Player | S-2, N-2, N-3 |
| new | Pike opening damage by actual distance (Duel Box) | 6 Slice | N-1 |
| new | Lair light ≥ 0.25 on giants for the seen test | 5 Art/tech | N-4 |
| new | B2 vs v2 deltas (§4) into the next build card | Builder | §4 |

CFs this pitch **closes** once M-1R lands: CF-4, CF-10 / CF-23 (player side), CF-12, CF-26, N-5. CF-17 closes with N-1 noted. CF-8 closes only with S-1 logged by the Director.

---

```
HANDOFF
task:     #24 Review: Stage 4 player design v2 (fix loop 1 of 2)
from:     Critic  ->  to: Director
status:   needs-fix
files:    reviews/T24-player-v2.md
summary:  FIX (3/3/3/3). M-2 closed; 8/9 should-fix closed; 915/0, lane edge 1.25 m, test 7 8.2/6.7/7.7/68% and the 34-vs-45 residue all re-checked ✓.
          M-1R: run as written, r14's clock can't mend outdoor deaths (D=0 resets C everywhere; 30/915 toy cases unmendable), and "any room, reached or not" is unscoped.
          Fix: R = D + "≥5 min moving below this trip"; W_deep = reached rooms in the death interior; test 6 (f)(g). CF-8 is stronger than T15, but test 7 at W=9 can't show the sip is enough at 15 min.
evidence: /tmp/claude-0/s/785060226499/scratchpad/t24/{mendclock,pace,binom3,lane2,opening}.py; re-ran t22/{mend3,lane,binom2}.py.
          B2 deltas (lock without seen test, re-dodge at 0.4 s, T15 idle mend, guard break) listed in §4 as information. Nothing committed.
open:     none for the owner. Director: (1) M-1R back to the Designer (loop 2 of 2; edit text given);
          (2) log the CF-8 reinterpretation and the 8/30 vs 30% variance (S-1); (3) route §4 B2 deltas to the next build card.
```
