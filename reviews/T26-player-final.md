# Review · Task #26 · Stage 4 player design, final (after fix loop 2 of 2)

Critic · 2026-12-05 · Reviewed: `pitches/T20-player-v2.md` as committed in `1378506` (loop-2 edits). I diffed it against `f79f6ee`: the changes match its "Changes in loop 2" list and nothing else moved.
Against: my `reviews/T21-player.md` and `reviews/T24-player-v2.md`, `bible/00-02`, `tracker/decisions.csv` (D-014), `tracker/carry-forward.md`.
Scripts: I re-ran the Designer's `/tmp/claude-0/s/785060226499/scratchpad/t25/{mend4,binom4}.py` and wrote `/tmp/claude-0/s/785060226499/scratchpad/t26/{dbl,residue}.py`.
Every number below comes from those scripts or from my own arithmetic. Nothing is measured. This is a design pitch, so there is no build to playtest. AUTONOMOUS MODE: this is the last loop, and the Director decides after it.

---

## Verdict: **FIX, narrowly.** One must-fix, closed by replacing one sentence (text below). I recommend the Director apply that sentence at the Bible write and accept, with no third loop.

**M-1R is closed.** I re-ran `mend4.py`, and it runs the clock the way r14 reads for a trip in a fixed state. It prints 1,220 cases, 0 unmendable, 0 that need circling.
The general argument also holds outside the toy. D ≤ W_deep, so some reached room is at least D deep. You can walk back to any reached room (r8), and circling makes up any shortfall in C. So no state leaves a crack that can never mend.
**New must-fix:** a *second* death while cracked can lower D. Then one cheap outdoor death turns a 17-min mend into a 5-min stroll underground (M-1 below). That breaks D-014 ("mend walk ≥ death depth") under the most direct reading of the rule.
Everything else is a should-fix or a carry-forward.

| Fun / clarity | Scope | Bible consistency | Originality | Tech health |
|---|---|---|---|---|
| **3** | **3** | **3** (4 with M-1 applied) | **3** | n/a (pitch) |

- **Fun / clarity 3.** The sealing pip fixes T24 S-2, where you climbed out still cracked with no visible cause. But circling is now the accepted cheapest mend in shortcut-opening trips (case 1: 3 min of circling), which is a chore.
  r14 also leaves the mid-trip semantics open: one sentence can produce 31, 33 or a re-qualify trip for case 1 (S-2). The walking-only verb set is still CF-27 (Stage 7).
- **Scope 3.** "M" is unchanged and honest. The extra code is small: a sealing pip state and a live W(p). Recruiting 30 volunteers is still the heaviest item.
- **Bible 3.** The mend is never permanent (OD/T15 r13 ✓). The sealing pip is on the HUD, not in the world, so OD9 is not touched. But M-1 breaks D-014 under a plausible reading, and S-1 is an OD19 reveal-by-chance risk under one reading of "links you have reached".
- **Originality 3.** Unchanged since T21. These are known action-RPG mechanics only, and nothing named, drawn or levelled is copied as far as I know (UNVERIFIED). **No STOP AND ASK.**

---

## 1. Checks

| Claim | My check | Verdict |
|---|---|---|
| `mend4.py`: 1,220 cases, unmendable 0, circling-only 0 | Re-ran and got the same output. The code matches r14. Entering or circling in a spot with W ≥ D sets C = 0 and the qualified flag. Any other move below the sky line, including the stretch to the portal, adds to C. M counts every moving minute. At daylight it mends if q, C ≥ R and M ≥ 5, and otherwise ends the trip, which resets C, M and q | ✓ for a trip in **one fixed state** |
| Outdoor D = R = 0, 5 min; lair with the way up open, W_d 2, 5 min (6 with no movement in the lair) | Printed ✓. T24's D = 0 lock-up is gone, because C = 0 ≥ R = 0 and the gate is now the 5-min count | ✓ (closes T24 M-1R a) |
| W_deep scoped to reached rooms in the death interior | Text ✓. Case 2 (W_d 18, D 16) printed ✓ | ✓ (closes T24 M-1R b) |
| Test 6 (e)(f)(g) added | ✓, but (e) as written covers a single death in a fixed later state only (M-1, S-2) | partly |
| Case 1: "17 + 2 + 9 + 3 = 31 vs 45" | The script prints this from a hand formula (`C = 2 + w2[36]`), not from a clock run. Under r14's own text, r35-r36 had W 18-19 ≥ D = 17 *before* you open 36, so C restarts at r36 and the climb gives C = 9, not 11: **33 min**. If "a spot with W ≥ D" is judged *now* rather than *then*, r34 no longer qualifies (W 11 < 14) and you must re-qualify | ✗ semantics (S-2) |
| Residue: "death can save up to min(W_d, push + exit)" | The pitch's own case 1 contradicts it: 45 − 31 = **14 > min(17, 11) = 11**. With D < W_d, the saving is (W_d − D) + min(D, push + exit) = 3 + 11 = 14 | ✗ wording (S-3) |
| Test 7 rates: 78.8 / 21.2 / 61.6 / 14.6 / 7.4% | `binom4.py` prints 0.788 / 0.212 / 0.616 / 0.146 / 0.074 ✓ | ✓ |
| Sealing reveals nothing (OD9, OD19) | It is a HUD state of your own pip, so OD9 is not touched. OD19 holds only if "links you have reached" means links you have **walked or opened** (S-1) | conditional |

---

## 2. Test 7: is n = 30 safe as a playtest signal rather than a hard gate?

**As a hard gate it is unsafe. As a signal it is acceptable, on three conditions.**
- As a gate it nearly flips a coin: a true 25% walk-up rate passes **61.6%** of the time (`binom4.py`). The bar is ≥7/30 = **23%**, below D-014's stated "30% bar" and T15 test 6's 30% floor. Passing it can't close CF-8.
- Using it as a signal is defensible, because the hard guarantee is now mechanical: mend walk ≥ D by construction. Test 7 only asks whether one sip *feels* like enough, and that is a Stage 6/7 tuning question.
- **Conditions:**
  1. Log it as a variance from D-014's 30% bar and keep **CF-8 open** until Stage 7.
  2. Pre-register the lever before the test, so a bad signal has a ready action. For example: if walk-ups ≤6/30 or deliberate deaths ≥6/30, the crack costs 2 sips, or R = W_d with no W_deep discount.
  3. Note that every Deep Box death is at 0 sips (testers arrive with 0). So the log signature reduces to "no Guard or Dodge in the last 5 s". That can count a panicked walk-away death as deliberate, which biases the test toward a *false fail*. Check those deaths by hand.

---

## Issues

### Must-fix

**M-1 · A second death while cracked can lower D, so a deep crack can be mended for the price of a shallow one (r14, D-014).**
- *Text:* "W_d = W(death spot)... A later death while cracked keeps the larger value." But D = min(W_d, W_deep), where W_deep comes from "the interior where you died". With two deaths, that interior is undefined, and an outdoor death has no interior. r15 itself uses D = 0 for an outdoor death.
  Only W_d is kept, not D. So under the latest-death reading, D falls to the shallow death's depth.
- *Evidence:* `t26/dbl.py` runs the `mend4.mend` search on the toy with shortcut 23 open:
  - one death at r34 (D 17): cheapest mend **34 min**.
  - then an outdoor death (W_d kept at 17, W_deep 0, so D 0): **5 min**.
  - then a death in a 6-min cave (D = min(17, 6) = 6): **12 min**.
- *Why it's exploitable:* you wake at camp, outdoors. At night beasts double and roam near it (§7). So a deliberate outdoor death costs a few minutes and nothing extra, since there is at most one crack. That reduces every crack to a 5-min underground tax, whatever the depth. This is the "death cheaper than the walk-up" hole that CF-8 / D-014 exist to close.
  Test 6(e) covers a single death only, so the 0-unmendable proof can't see it.
- *Smallest edit (r14, one sentence + one test):* replace "A later death while cracked keeps the larger value." with
  **"Each death while cracked gives its own D (from that death's W_d and its interior's W_deep; 0 outdoors). The crack keeps the largest D."**
  Add test **6(h)**: die at W_d ≥ 15, then die outdoors, then die in a shallow cave. R is unchanged, and the cheapest mend is still the deep one.
  This keeps mendability, because the kept D comes with its own interior, which has a reached room at least D deep.

### Should-fix (carry forward if not applied at the Bible write)

**S-1 · "Links you have reached" must mean walked or opened, or sealing can reveal unseen connections (r14, OD19).**
Suppose W counts a doorway between two reached rooms that you never noticed or crossed (a dark corner, Lantern 8 m). That doorway can make W(p) smaller than your known route.
The glow then switches on or off at a spot where your own map says it shouldn't. That tells you a shorter way exists, which is a reveal by chance (OD19).
The same applies to a lair's way up that opens on first reaching it (OD21) before you have seen it: the lair suddenly reads as shallow.
*Edit:* "over the rooms you have reached and the links you have walked through or opened". This doesn't affect mendability, because a reached room is always reached by a walked path.

**S-2 · Mid-trip changes are undefined, and test 6(e) never simulates them (r14, test 6).**
Opening a shortcut changes W and D during the trip, and that is exactly case 1. r14 doesn't say whether "having stood at a spot with W(p) ≥ D" uses W and D *at that moment* or *now*, or whether C restarts at a spot that was deep until you opened its shortcut.
The readings give 31 (the pitch), 33 (the literal text) or a re-qualify trip. `mend4.py` runs each trip in one fixed later state, so it can't check this. Test 6(b)/(c) need one defined answer.
*Edit:* "W and D are judged at each moment. Standing at a spot that is ≥ D deep at that moment qualifies the trip and sets C = 0." Test 6(e) also runs trips that open a shortcut mid-trip, and repeat deaths (M-1).

**S-3 · The residue bound is understated (r15). Log the corrected one.**
The bound is not min(W_d, push + exit). It is **(W_d − D) + min(D, push + exit)**: 14 min in the pitch's own case 1, against the stated 11. My 236-scenario toy sweep (`t26/residue.py`) found a top saving of 23 min.
This is what the Director logs against CF-8 (T24 S-1), so the logged number must be right.

### Nits / carry-forwards
- **N-1** Room-level W is still undefined in "largest current W of any room" (T24 N-3). Say "the largest W(p) at any point of those rooms", computed with the same W(p). Otherwise an implementation that mixes room-level and point-level W can leave no point ≥ D.
  Also: "in-room walk to the nearest doorway" should read "via whichever doorway gives the shortest walk". The nearest door may lead deeper. The error is only room-sized, but it moves the glow edge.
- **N-2** C counts metres ÷ 3.0. A dodge chain covers 2.5 m per 0.7 s = 3.57 m/s, so dodge-circling credits about 19% faster than walking. Harmless, but test 6 should fix one way to count it.
- **N-3** The sealing glow is a 1-bit "≥ D from daylight" sensor. It uses only your own map (with S-1), so it doesn't break OD19. Watch at Stage 7 whether players use it as a depth gauge (§6 bans a compass and a clock).
- **N-4** All T24 carry-forwards stand: the B2 vs pitch deltas (T24 §4) go to the next build card, Pike damage by actual distance goes to the Duel Box, and lair light ≥ 0.25 goes to Stage 5.

---

## Carry-forwards

| ID | Item | Stage | From |
|---|---|---|---|
| CF-8 (keep open) | Test 7 as a signal only. Variance from D-014's 30% bar. Pre-registered lever. Corrected residue (W_d − D) + min(D, push + exit) | 6 / 7 | §2, S-3 |
| new | r14 semantics: walked links only, judged-at-moment, mid-trip and repeat-death simulation in test 6(e) | 4 (Bible write) / 6 | S-1, S-2 |
| new | Point-level W_deep, shortest-door W(p), dodge credit | 6 Slice | N-1, N-2 |

CFs this pitch closes once M-1 is applied: CF-4, CF-10 / CF-23 (player side), CF-12, CF-17 (with T24 N-1 noted), CF-26. CF-8 stays open (§2).

---

```
HANDOFF
task:     #26 Final review: Stage 4 player design, after fix loop 2 of 2
from:     Critic  ->  to: Director
status:   needs-fix (one sentence; recommend the Director apply it at the Bible write and accept)
files:    reviews/T26-player-final.md
summary:  M-1R closed: mend4.py re-run (1,220 / 0 / 0) matches r14 for fixed-state trips, and no state is unmendable in general. New M-1: a 2nd death while cracked
          resets W_deep to the new interior, so an outdoor death drops D 17 -> 0 (mend 34 -> 5 min, t26/dbl.py); fix = "the crack keeps the largest D" + test 6(h).
          Should: links = walked/opened (OD19), define mid-trip semantics (case 1 is 31 or 33), residue bound is (W_d-D)+min(D,push+exit) (=14, not 11). n=30 OK as a signal only.
evidence: re-ran /tmp/claude-0/s/785060226499/scratchpad/t25/{mend4,binom4}.py (all printed numbers match); new /tmp/claude-0/s/785060226499/scratchpad/t26/{dbl,residue}.py; diff f79f6ee..1378506.
open:     none for the owner. Director: (1) apply M-1's sentence + test 6(h) (and S-1's wording) when writing bible/04, then accept;
          (2) log test 7 as a signal with a pre-registered lever, as a variance from D-014's 30% bar; CF-8 stays open; (3) log the corrected residue bound.
```
