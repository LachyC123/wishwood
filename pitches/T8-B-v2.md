# PITCH B v2 · T8 Premise fix pass · "Past the Last Hill"

Designer (Pitch B: tight) · 2026-12-05 · Status: ready-for-review · Fixes `reviews/T6-premise.md` B-1 to B-10 and X-1 to X-3.
Owner chose this premise (OD11). Names are original as far as I know; originality UNVERIFIED (no search run).

**Premise (2 sentences).** You grew up in Kettlehill, a little town on a hill in the middle of a land nobody has ever walked to the end of. Out across that land live the Proud Ten, ancient giant creatures who wait in its deepest places for someone brave enough to find them, and you set out to find all ten and win.

**Hook.** Beat a giant and it does not die: it walks out into daylight, and the land behind you gets bigger and busier.

## Proposed pillars (final 3; each one rejects features)
1. **Sight is the only guide.** If you can see it you can reach it, and nothing in the world or UI is placed because of where one reward or lair is. *Reject:* unreachable vistas; any prop, light, sound or creature whose position depends on a specific reward/lair (NN3, OD9).
2. **Deeper is better.** The farther from daylight and from Kettlehill, the rarer the find and the older, stronger the giant. *Reject:* a rare item shallower than a common one in the same interior; a near giant with higher fixed stats than a far one (NN5, NN6, OD8).
3. **The known world grows behind you.** Every win adds something that moves or lives, and nothing becomes an icon, counter or empty space. *Reject:* any post-win change that removes life without adding a moving thing; any checklist or tally UI (anti-goals, OD1).

## How it plays, moment to moment
1. From Kettlehill's ridge you see salt-white flats far off; you walk toward them as the cairns of earlier explorers thin out.
2. Salt-jackals circle at dusk; you guard, dodge and strike, and they bolt. Larks you can't hurt scatter and later roost for the night.
3. A gully drops into a brine-cave maze; three hours and two shortcuts later, a better blade sits in a drowned chamber.
4. Below that, Saltback. You lose, leave, explore elsewhere, come back better armed.
5. She yields and bows. Next morning she is out on the flats with larks on her back, and a new crystal stair climbs the sea cliff.

## Rules the Critic asked for
- **Why the giants hide (B-9).** The journey is the test: only someone who can reach the deepest place is worth a duel. The giants live *across* the land, not only at its edge (B-6): a near ring of younger giants, a far ring of the oldest.
- **Cairns (B-3, NN3, OD9).** Distance from Kettlehill sets only *how many* per km². *Where* is a random scatter with ≥150 m spacing, never on a path, and never within 200 m of any interior entrance, lair, camp or loot. A generator test rejects the seed if 3+ cairns form a chain (each within 250 m of the next, heading within 30°). All numbers are proposals, tuned in playtest. After a win, that region's cairn density rises to home level by the same rule: others have followed you. That costs zero new assets.
- **Who you fight (B-4, B-5, NN7).** *Wildlife* (herds, birds, hares) can never be attacked and sleeps at night. *Wild beasts* are real predators; beaten, they flee until dawn and never die. They are the only roaming enemies, outdoors and inside, and there are more of them at night (capped by the phone quality knob, A-10). *Sentries* are static statues of the region's material. They wake when you come near, crumble when beaten and re-form at dawn. They come in two groups: the giant's *honour guard*, one cluster outdoors, and the *deep-keepers* inside interiors. Proposed outdoor mix: ~70% beasts, ~30% sentries, of which the honour guard is about a third.
- **After a yield (NN7).** Only the honour guard stands down, about 10% of the region's outdoor enemies. Deep-keepers, beasts and the night increase do not change, and interiors keep 100% of their enemies. That way every deep interior stays dangerous.
- **What a win adds (B-7, dead world). Four things, three of them alive:** (1) the giant roams the region by day on a fixed loop and sleeps at a visible spot at night; (2) a new **follower species** that can't be attacked trails it and sleeps beside it; (3) cairns thicken, because others have followed you; (4) the honour guard freezes into a stair or arch that opens one of the region's *existing* short interiors, so it leads to a place, not a chest (B-8). No weather swap, no fever, no dream-monsters.
- **Size band (B-9, A-7).** Giants are barn-sized (6–10 m), never cliff-sized, so cave lairs fit, and none of them fly.

## Two example regions (X-3: no horned grazers, nothing from A's roster)
- **Saltglass Flats** (bright, open, flat): salt pans, heat shimmer, glass-bell wind. **Saltback**, a barn-sized pangolin plated in salt, rolls in wide rings (dodge sideways), rears and slams (dodge back), and sheds plates (guard). You punish her when she uncurls. After she yields, she licks salt on the flats by day and curls up on the shore at night; *salt-larks* ride her back and peck the flakes she sheds.
- **The Hollowpines** (dark, closed, vertical): rain-black giant pines on stacked ridges, mist, owl calls. **Hushpaw**, a moss-grey lynx, fades into mist in her root-hung den and pounces; creaking roots above are the cue to dodge, and a swipe combo is answered by guard. After she yields, she pads the ridgelines by day and sleeps on a fallen trunk; *ravens* follow her the way ravens follow wolves.

## Phones (X-1, OD10, OD12, T7)
- **The giant on a hot phone.** Beyond ~150 m the giant is a pixel **impostor**: an 8-direction × 4-frame sprite sheet, one draw call, kept resident while you are in its region. The quality knob drops the full mesh first and *never* the impostor. At an assumed 480 px render width, an 8 m giant 500 m away is ~6 px tall (my arithmetic; render size not decided), so the pixel style hides the swap. The giant is drawn only inside its own region, which is region-scale and allowed by OD9. At most one full giant mesh is resident at a time (T7 F5). The loop is position-from-clock on a hand-cleared path with heights baked from the frozen seed. That keeps the giant in the right place when you arrive and stops its feet floating.
- **Touch combat, 4 verbs + soft lock (T7 F2).** Tap to strike, hold and release for a heavy strike, hold the guard button, swipe to dodge, plus one contextual button for interact or use. Every giant move must be answered by exactly one of dodge, guard or punish. Each giant has 1–2 lock points at chest height. Landscape only.

## Owner calls
1. **Bosses yield, not die** (vision says "boss killing"; OD6 says wholesome). I recommend yield.
2. **Camps.** The premise does not need them; pillar 3 is carried by giant, followers and cairns. Tier 0 is none. **Tier 1 (cheapest, recommended)** is an *empty* camp prefab at the region's edge on the home side: tent, banked fire with smoke, a lantern lit at night. The folk are implied, not shown, and there is no dialogue or quest. Tier 2 adds 2–3 idle humans, which means a new character class (model, rig, idles; the only humans in the game).
3. Kettlehill is a real Scottish village name (Critic, UNVERIFIED). It is low risk, and renaming is a one-word change.

**Cuts:** corruption, restoration, villains, prophecy, NPC dialogue and quests, lore dumps, A's fever, dream-monsters and weather swap, killing wildlife, a map (OD7), trophy shelves and counters.

**Scope: M on top of the shared structure.** The shared structure is the Bible's 10 regions, 10 bosses and lairs, interiors, wildlife and enemy systems; that baseline is L, the same as A's. B adds:
- 10 roam states that reuse each boss rig, with 3 animations each (walk, graze, sleep): 30 animations
- 10 hand-cleared loops, 10 sleep spots and 10 impostor sheets
- 10 small follower species sharing one follow behaviour
- 10 authored stairs or arches, leading to 0 new places
- 1 cairn scatter generator and 1 cairn prop
- Camp tier 1: 1 prefab. Tier 2 moves this to the upper end of M.

**First prototype:** the Saltglass Flats graybox, on desktop *and* a mid-range phone in landscape, measured at minute 10+. Walk from the Kettlehill edge, fight jackals with the 4 touch verbs, beat a graybox Saltback, then flip `yielded`. Tests:
1. With the quality knob at its lowest, can you still see her from the nearest ridge?
2. In a 60 s view from that ridge, are there more moving things after the win than before?
3. Do testers call the after-shot "more alive"?

```
HANDOFF
task:     #8 Premise fix pass (B v2, "Past the Last Hill")
from:     Designer (Pitch B)  ->  to: Critic
status:   ready-for-review
files:    pitches/T8-B-v2.md
summary:  Same 2-sentence premise ("across the land", journey is the test). Proposes 3 pillars: Sight is the only guide /
          Deeper is better / The known world grows behind you. Adds cairn scatter rule, beast/sentry/wildlife split with NN7
          numbers, A's living after-win package (follower species, unattackable wildlife, night enemies), phone impostor + 4 verbs.
evidence: reviews/T6-premise.md B-1..B-10, X-1..X-3; bible/00-vision.md NN3-7, OD1-12; research/T7-phones.md F2, F3, F5.
          Cairn distances, enemy shares, 150 m impostor range and the 6 px figure are proposals or my arithmetic, not measured.
open:     (1) Owner: bosses yield, not die? (2) Owner: camps tier 0 / 1 / 2? (3) Owner: keep the name Kettlehill (real village)?
          (4) Owner: approve a title/name search before any public use (open since T4).
```
