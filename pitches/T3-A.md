# PITCH A · Task #3 Concept & pillars · "WISHWOOD: The Ten Granted"

Designer (Pitch A, bold) · 2026-12-05 · Status: ready-for-review
Title check against existing games: UNVERIFIED (not searched). "Wishwood" is also the repo name.

**Hook:** You are the last wish ever made. You climb out of a dry well at the centre of an overgrown
world to find the ten wishes that grew into gods, and spend them.

## World premise (original)
- For a thousand years a vanished people dropped written wishes into one great Well. The wishes never
  went unused. They soaked outward through the ground as roots, and the land grew wild on them.
- **Why it is alive:** the world is literally fed by wishes nobody collected. Forests creep over roads
  while you watch, herds migrate, flowers open at night. The people are gone, but their wishes are
  everywhere: scratched on doorframes, tied to branches, sealed in jars. They are traces you can read
  (T2 F4, environmental storytelling).
- **Why 10 bosses:** ten wishes were so large they grew into living things, the **Granted**. Each is a
  wish fulfilled too literally. "Let my orchard never die" became a rotting orchard that cannot fall.
  Each one reshaped one region in its own image and lives at the bottom of that region's roots.
  Spend all ten and the Well fills again. That is the ending.
- **Geography is the difficulty curve:** the oldest wishes soaked farthest. Four Granted live in a near
  ring around the Well and six in a far ring. Distance from the Well tells you how old and dangerous
  a place is, with no UI.

## How it plays, moment to moment
1. Dawn on a ridge. Through the pixel haze, a far region's **Crown** (its Granted's huge growth, a
   hand-built landmark) breaks the skyline. You walk toward it, and a nearer hill hides a ruin (T2 F1).
2. On the way: deer scatter, rain rolls in, an overgrown road bends, a wish carved on a milestone.
3. A cave mouth. Inside is a **Root**: a bounded interior several floors deep. Deeper floors are
   stranger, and each holds better finds.
4. Hours later, at the bottom, a hand-made weapon. Its inscription is the wish that made it.
   One Root tunnel comes up in a different region you have never walked to.
5. A Granted's lair. Its opening move hits hard. You can leave, explore more, come back better armed.

## Three pillars (every future feature must serve one)
1. **Horizon Pull.** There is always something visible worth walking to. Terrain, landmarks and light
   guide the player. The UI never does.
2. **Deeper Is Better.** Every descent, inward or downward, pays off. The rarest gear and every boss
   are at the bottom.
3. **The Land Remembers.** The world is alive and readable. Every creature, ruin and weapon carries
   a trace of the wish that made it.

## World structure (inside T1's technical shape)
- **Overworld:** one seeded, chunk-streamed heightmap built in Web Workers (T1 F1), with a floating
  origin and positions stored as chunk coordinates plus a local offset from day one (T1 F2). Ten
  regions are biome parameter sets on the same seed. Crowns, ruins and lair entrances are hand-made
  and placed at fixed coordinates. Overgrowth and wildlife are instanced (T1 F5). Fog plus low-detail
  far terrain hide the draw distance and suit the pixel look (T1 F2, F3).
- **Proposed size target (not a fact):** about 16 km across. At about 1.4 m/s walking pace that is
  roughly 3 hours edge to edge (my arithmetic). The Critic and Builder should check this.
- **Roots (interiors):** every interior is a separate bounded scene behind an entrance (T1 F4). Each
  floor is its own scene with its own budget and portal culling. Floors are built from hand-made room
  kits plus seeded layout rules, with one hand-made set piece per floor. A region's Root is 3 to 6
  floors deep, and its Granted's lair is the deepest floor. **Rootways:** a few deep floors link to
  another region's Root through ordinary load doors. Underneath, the world is a graph of scenes, not
  a seamless cave.

## Guidance with no markers (T2 F1, F2, F3)
- Crowns are the "weenies": ten tall, one-of-a-kind silhouettes, visible from far and at different
  heights, so they pull in different directions. Triangle-rule terrain (big, medium and small rises)
  hides the next ruin or entrance, then reveals it (T2 F1). Landmarks are deliberately spaced unevenly.
- **Wishlight:** at night, places where unspent wishes pool glow faintly, such as deep entrances,
  jars and the cracks around sealed doors. Night is for finding secrets, day for seeing distance.
  Light guides, not UI (T2 F1, the 2019 UI-free study). This counters "exploration anxiety" (T2 F2).
- Root entrances are unlabelled. You learn what is inside by going in (T2 F3).

## Gear meets the 10 bosses: FIXED bosses, never scaled (T2 F5)
- Every Granted has fixed stats. Only your found gear changes how hard the fight feels. There are no
  XP or levels (vision, owner decision 2).
- **Unwish chain:** each Granted is weak to one relic found in another region's Root. A free choice
  of order still follows a logic (T2 F5). Every boss can still be beaten without its counter.
- **Readiness is readable:** near ring or far ring, the Root's depth, and a telegraphed opening hit.
  The lair exit stays open until the fight starts, and retries are free. A hard boss reads as
  "explore more", never as a dead end (T2 F5).
- Loot is a hand-made list. Every weapon is distinct and named for its wish. There are no random
  affixes (T2 F3).

## What it cuts
Map screen (none at all), XP and skill trees, NPCs, dialogue, quests, random-affix loot, crafting,
mounts and fast travel (walking is the game), seamless caves under live terrain (T1 R5),
multiplayer, voice acting.

## Scope cost: **L**
The custom streamer, floating origin and interior graph are the main risk (T1 R3). Ten Crowns and
ten bosses are hand-made content. Root room kits keep the cost of interior depth down.

## First thing the Builder prototypes: "Walk to the Crown"
One region of about 4 x 4 km, built from seeded chunks in a worker with a floating origin, using
RenderPixelatedPass and fog. Add one placeholder Crown and a day/night cycle. Measure: draw calls,
first-person pixel shimmer (T1 F3), and whether a new player walks toward the Crown without being
told. Step 2: one cave-mouth load door into a one-floor Root and back out.

```
HANDOFF
task:     #3 Concept & pillars (Pitch A, bold)
from:     Designer  ->  to: Critic
status:   ready-for-review
files:    pitches/T3-A.md
summary:  "Last wish" premise: an overgrown world fed by uncollected wishes; 10 Granted = wishes grown into gods.
          Pillars: Horizon Pull / Deeper Is Better / The Land Remembers. Seeded overworld + Roots as linked
          bounded scenes. Fixed bosses plus an Unwish weakness chain. Near/far ring = readable difficulty.
evidence: research/T1-tech.md F1-F5, R3, R5; research/T2-exploration.md F1-F5. Size target is my arithmetic.
open:     (1) Owner: confirm bosses are FIXED, not scaled (T2 open question; this pitch assumes fixed).
          (2) Critic: does night "Wishlight" break non-negotiable 3 (no clue trails)? It is ambient light, not a trail.
          (3) Owner: is a game with no map screen at all acceptable?
```
