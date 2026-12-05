# 04 · Player design (APPROVED 2026-12-05, decision D-015, Director under AUTONOMOUS MODE)

The canonical player design is **`pitches/T20-player-v2.md`** (after fix loop 2), adopted in full as
Bible content, **with the Director amendments below, which win over the pitch where they differ.**
Numbers marked [P] are proposals tuned in playtests. Reviews: `reviews/T21-player.md`,
`reviews/T24-player-v2.md`, `reviews/T26-player-final.md`. Open notes are in `tracker/carry-forward.md`.

## Director amendments (from reviews/T26-player-final.md; Critic's wording)
- **A1 · Repeat deaths (T26 M-1).** In r14, "A later death while cracked keeps the larger value." is
  replaced by: "Each death while cracked gives its own D (from that death's W_d and its interior's
  W_deep; 0 outdoors). The crack keeps the largest D." Test 6 gains **(h)**: a deep death, then an
  outdoor death, then a shallow-cave death leaves R unchanged.
- **A2 · Reached links (T26 S-1, OD19).** In W(p), "the rooms and links you have reached" means rooms
  you have stood in and links you have **walked through or opened**. A doorway or way up you have not
  used never counts, so the sealing glow can never reveal one.
- **A3 · Mid-trip timing (T26 S-2).** "Stood at a spot ≥ D deep" is judged **at the moment you stood
  there**. A shortcut opened later in the same trip does not undo it. Test 6(e) must also simulate
  shortcuts opened mid-trip and repeat deaths, not only fixed-state trips.
- **A4 · Death's residue (T26 S-3).** The time a death can save against walking up is bounded by
  (W_d − D) + min(D, push + exit), not min(D, …). Logged against CF-8, which stays open to Stage 7.
- **A5 · Test 7 is a playtest signal, not a gate.** n = 30 cannot separate a 30% from a 25% walk-up
  rate (a true 25% still passes 61.6% of the time). This is a logged variance from D-014's 30% bar.
  The response is fixed in advance: if walk-ups are ≤ 6/30 or deliberate deaths are ≥ 6/30, then
  R = W_d (the W_deep reduction is removed). Flagged deaths are checked by hand before counting.

## Key rules (summary; the pitch plus the amendments win on detail)
- **Ground:** walkable up to 40°; steeper is drawn in the wall family on terrain, buildings and
  interior kits alike (the Rim's cliffs are exempt). 0.5 m steps need no input. A 3.0 m ledge stop
  means no fall damage. Wading to 0.9 m, no swimming. No jump, no climb, no sprint; ladders only.
  There are no traversal tools (OD16 settled, D-012). Every walkable spot a body fits on is reachable.
- **Pace and camera:** walk 3.0 m/s; 65° vertical FOV; day 36 min (D-011).
- **Exactly one answer:** giant moves track until 0.3 s before impact, then commit. Dodge-moves and
  guard-moves are separated by a forbidden band; every attack covers ≥ 0.7 m around its aim; a dodge
  from standing clears a lane edge of ≤ 1.25 m. Dodge recovery 0.3 s blocks only a second dodge.
- **Weapons:** 5 families, each with a reach, a strength and a real drawback (the Pike's drawback is
  its slow hit frame, which applies against giants). Sickles dodge 2.5 m. Swap only at camp.
- **Flask and crack:** capacity pickups arrive empty and fill at camp. The crack mends only after a
  walked climb from depth D, plus ≥ 5 min moving below the sky line on that trip; a "sealing" pip
  shows when it will mend. CF-8 reads as "mend walk ≥ death depth" (D-014).
- **Lock-on:** automatic, and only on a hostile that passes the same seen-and-lit test as Use (D-010).
- **Touch:** Strike fires on release (tap = strike, hold ≥ 0.4 s = heavy); Dodge, Guard and Use fire
  on touch-down. Touches starting in the outer 24 dp are ignored.
- **HUD:** pixel bars, flask pips, centre dot, lock ticks, hit flash. No digits, map, compass or
  enemy health.
