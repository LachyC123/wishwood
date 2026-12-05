# PITCH B · T3 Concept & pillars · "Ten Kept Wishes"

Designer (Pitch B: tight, solo-shippable) · 2026-12-05 · Status: ready-for-review
Working title: **Ten Kept Wishes** (the land is called the Wishwood). Title originality UNVERIFIED; needs a name search before any public use.

## Hook
An overgrown country where ten old wishes refuse to end. Each one has grown into a beast that rules its own corner of the land. Find them with nothing but your eyes, and with what you dig out of the dark.

## World premise (original)
- **Setting.** A wide valley country. Long ago, its people tied their wishes to one great wood, and the wood granted them. Ten wishes were too big. *"Let the harvest never end." "Let the river remember us." "Let no one find us."* The people are gone. The wishes are still running.
- **Why it is alive, not dead.** The wishes still feed the land, so it keeps growing. There are new trees, wandering herds, birds and weather. Each region lives under its wish: endless golden afternoon over giant crops, a drowned town where the rain never stops, a fog where paths loop back. The people left traces everywhere: wish-ribbons, offering stones, homes half-swallowed by roots. All of it can be read (T2 F4).
- **Why 10 bosses.** Each boss is the **keeper of one wish**: the thing the wish turned into. Kill it and the wish ends. That region's weather and palette settle back to normal, which is visible progress with no UI. End all ten wishes and the game ends.

## Pillars (exactly 3)
1. **What you see, you can reach, and something is there.** Sight is the only guide. *(00-vision NN2, NN3; T2 F1)*
2. **Deeper is better.** The further from daylight, the rarer the find, and found gear is the only power. *(NN5, NN6; Owner decisions 2 and 4; T2 F3, F5)*
3. **A living place, never a list.** Every stretch has life, weather, sound or a story trace, and nothing is ever an icon. *(Anti-goals; Owner decision 1; T2 F4)*

## How it plays, moment to moment
1. From a ridge you spot something odd on the horizon: a column of rain that never moves, or a tower of roots. You walk toward it.
2. On the way, a deer herd scatters, a storm rolls in, and a ribbon-hung archway half-buried in a hill catches your eye. You go in.
3. The archway leads to a separate interior. Depth 1 is a lit ruin. Depth 3 is a flooded root-cave an hour deeper, and that is where the better blade waits.
4. Deep in one interior, a lair door opens onto a wish-keeper. You test it with stamina, dodges and timing, get flattened, and walk back out.
5. You explore elsewhere, come back with better gear, win, and watch the rain over that whole region stop.

## World structure (inside the T1 shape)
- **One fixed seed, one bounded map** (target about 6 × 6 km, to be tuned in playtests). Terrain is a heightmap, streamed in chunks by a worker, with a floating origin from day one (T1 F1, F2). Because there is one fixed seed, the generator code is frozen at release, which removes T1 Risk 6.
- **10 regions + a small hub valley at the start.** A region is a *data recipe*: palette, a weather rule, a sound bed, 2 creature types (instanced, wander/flee/hunt state machines), a prop kit, and 3 hand-placed tall landmarks (T1 F5 instancing).
- **"Hours of walking"** comes from bending paths, not from raw size. Generator rules raise medium ridges that hide things and then reveal them, and hand-placed chains lead the eye from hill to ruin to tower (T2 F1 triangle rule, gravity).
- **Interiors are separate bounded scenes behind entrances** (T1 F4). They are authored as **grid maps** (a JSON tile layout) and extruded into 3D from a shared tile kit. Rooms on a grid make portal culling simple. Each region has 1 deep interior (multi-hour, 3+ depths, loops, shortcuts back up) and about 4 short ones (5–20 min). Total: 10 deep, about 40 short. All counts are targets.
- **Each boss lair sits inside its region's deep interior.** You cannot beeline to a lair, which defuses the goal-versus-wandering risk (T2 F2).

## Guidance with no markers (T2 F1–F3)
- Each region's **wish is visible from far away** as weather or a silhouette. That shows where a region is, not where its boss is. Every lair stays hidden underground.
- **Hilltop rule (automated test):** from any sampled high point, at least one unvisited landmark must be visible inside fog distance. This is the guard against exploration anxiety (T2 F2).
- Entrances are unlabelled and varied. Contents stay unknown until reached (T2 F3).

## Gear vs the 10 bosses: bosses are FIXED, never scaled (T2 F5)
- Each boss has fixed stats. Difficulty depends only on your gear.
- **Readiness is readable.** Every lair has a lesser "echo" guard just before it that uses the boss's moves at small scale. Walking away is always possible, and you retry from the lair door.
- **Any-order logic (T2 F5 weakness chain).** For each boss, one optional counter item is hidden in *another* region's deep interior, and its look matches the wish it counters. A boss can always be beaten without its counter item.
- Gear (target): about 25 weapons in 4 melee families and about 30 items. Better tiers sit at deeper depths.

## What it cuts
Seamless caves and volumetric terrain · infinite or re-seeded worlds · enemy or boss scaling · XP · NPC dialogue, quests and towns · crafting, building and digging · any map screen · ranged magic (a few thrown items only) · multiplayer · ecosystem simulation (creatures are simple state machines).

## Scope cost: **M**
The engine core (streamer, floating origin, pixel pass, interior loader, tile-kit extruder) is a one-time cost. After that, content scales **per region**, and each region is one repeatable bundle: recipe, deep interior, boss. That bundle matches the studio's "new zones repeat stages 3–7" flow. The game is shippable at any region count, and the vertical slice is 1 region.

## First thing the Builder prototypes
**"Walk 6 km and go through a door."** Seeded chunked terrain in a worker, a floating origin, `RenderPixelatedPass`, one tall landmark, and one cave mouth that swaps to a grid-extruded interior scene and back. Measure: fps, draw calls, shimmer while turning (T1 F3), and jitter at the map edge.

```
HANDOFF
task:     #3 Concept & pillars (Pitch B)
from:     Designer (Pitch B)  ->  to: Critic
status:   ready-for-review
files:    pitches/T3-B.md
summary:  "Ten Kept Wishes": 10 bosses = keepers of 10 undying wishes; killing one visibly ends its
          region's weather. Bounded fixed-seed map, regions as data recipes, interiors as grid-extruded
          separate scenes, fixed bosses + optional cross-region counter items. Scope M, built region by region.
evidence: research/T1-tech.md F1, F2, F3, F4, F5, Risk 6; research/T2-exploration.md F1, F2, F3, F4, F5; bible/00-vision.md
open:     (1) Owner: confirm fixed bosses (T2 open question). This pitch assumes fixed.
          (2) Owner: does a region's visible wish-weather break NN3/NN4? It shows the region, never the lair.
          (3) Owner: target hardware (T1 open Q1). (4) Title name-search before any public use.
```
