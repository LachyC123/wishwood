# 00 · Vision (APPROVED 2026-12-05, decision D-000)

## In the owner's words
> An open-world exploration game, pixel art, first person, built in Three.js. After hours and
> hours of walking you still have places to see and explore. Exploration mixed with boss killing.
> No waypoints, no markers, no clues. Ten bosses are hidden across the map, and you must defeat
> all of them to beat the game, but exploration is the biggest part of the game. Interiors you
> could explore for hours, finding new places, items and weapons. You could go into a cave and,
> hours in, find a new sword. Enemies throughout.

## One-paragraph vision
A first-person pixel-art open world that never runs out of places to see. With no map markers or
hints, the player's own curiosity is the only guide. Every road, ruin and cave can lead somewhere
worth finding, and the deepest interiors take hours to explore. Ten bosses are hidden somewhere in
the world. Finding and defeating all ten ends the game, but most of the game is the journey of
finding them and the weapons and items you uncover along the way.

## Non-negotiables
1. **First-person, pixel art, Three.js, running in the browser.**
2. **Exploration is the largest part of the game.** Bosses give it a goal; they are not the point.
3. **No waypoints, markers, quest arrows or clue trails.** Discovery comes from what you see.
4. **10 bosses, all required to finish.** Where they are is not signposted.
5. **New weapons and items are found by exploring.** Deep places hide better rewards.
6. **Big, deep interiors** (caves, ruins, buildings) that can take hours to explore.
7. **Enemies throughout the world.**

## Anti-goals (what this game must never be)
- **A dead world.** Large empty space with nothing to notice, nothing moving, and nothing that
  makes walking enjoyable.
- A checklist game of icons, collectibles markers or a map full of question marks.
- A copy of any existing game. The reference games set mood only.

## Mood references (feel only, never content)
- Elden Ring: the awe of finding a hidden place, hard and memorable bosses, open discovery.
- Minecraft (not the voxel look): the pull of "what's over that hill?" and of digging deeper underground.

## Owner decisions (approved 2026-12-05)
1. **What brings the world to life:** a living, overgrown world. Wildlife, weather, day and night,
   sound, wandering creatures, traces of past inhabitants, and views that pull you to the horizon.
2. **How the player gets stronger:** only through what they find. No XP, no levels. Weapons and
   items are the progression.
3. **Combat feel:** melee-first and deliberate, with stamina, dodging and timing. Bosses are tough,
   learnable and retryable.
4. **Boss order:** any order. Each boss rules a distinct region, and its difficulty depends on the
   gear found so far.
5. **World scale:** a hybrid. Hand-designed landmarks, interiors and boss lairs on a large generated
   landscape. The exact approach is decided at Stage 1 after Scout evidence and a pitch-off.

## Owner decisions, round 2 (2026-12-05, decision D-001)
6. **Premise:** simple and wholesome. It must have nothing to do with the repo name. "Wishes"
   is rejected as the premise.
7. **Map screen:** none.
8. **Bosses:** fixed stats. They never scale to the player. Found gear is what makes them easier.
9. **No reward-tied hints.** Only large things guide the player: landmarks, whole-region weather and
   terrain. Nothing in the world points at a specific secret or reward (no glow, crack or draught
   that exists only to mark one). This tightens non-negotiable 3.
10. **Target hardware: computers and phones.** Desktop and laptop browsers with keyboard and mouse,
    plus phones with touch controls, from the start. Touch controls and the phone performance
    budget are design and tech constraints from Stage 1 onward.

## Owner decisions, round 3 (2026-12-05, decision D-002)
11. **Premise: Pitch B, "Past the Last Hill" (adventurer)** is chosen over Pitch A (caretaker).
    Details are pending the Critic's fix pass and Gate 1 (pitches/T5-B.md is not canon yet).
12. **Phones: landscape only.** Portrait is not supported.

## Owner decisions, round 4 (2026-12-05, decision D-003)
13. **Bosses yield, they do not die.** A beaten giant bows out. The fight stays just as hard.
14. **Human camps stay, in their cheapest form:** a few people, no dialogue, no quests. The premise
    must not depend on them.
15. **Sharing a structure with Shadow of the Colossus is accepted as mood only** (finding giant creatures across a
    vast land). The premise, tone and content stay original.

## Owner decisions, round 5 (2026-12-05, decision D-005)
16. **Core loop direction:** merge built on Pitch B. B's weapon families, camp swap, relic track, tell
    heights and 3-layer saves, plus A's death model (a find is safe once picked up), Lantern and Spyglass.
    "No sky in the deep" is attrition only (no camping, no heal refill). Traversal tools wait for Stage 4.
17. **Phone saves:** prompt Home Screen install, and offer an exportable save code as backup. No accounts.

18. **No sip refill on a lair retry.** You retry with the sips you carried in. To refill, walk back up to camp (D-006).

19. **No reveals, even by accident.** Nothing may give away a hidden entrance by chance. Beasts never go
    through doorways; when they flee they run out of sight and despawn (D-007).
20. **"No refill on a lair retry" stands**, after the Critic's death-spiral warning. A bad fight can mean a long
    walk back up to camp (D-007).

## Owner decisions, round 6 (2026-12-05, decision D-008)
21. **Gate 2 approved; the "way up" is kept.** On first reaching a lair, a climb of at most 2 min opens
    from it to the surface and later becomes the giant's way out.
22. **Autonomous mode.** The owner delegates all further decisions to the Director and asks the studio
    to keep going until the game is done (see CLAUDE.md, AUTONOMOUS MODE).

## Status
- Stage: **3 · World design** (fix loop) + **5 · Art & tech** (next)
- Gate 4: **passed** (bible/04-player.md, D-015, Director)
- Gate 2: **passed** (bible/02-core-loop.md)
- Gate 1: **passed** (bible/01-pillars.md)
- Gate 0: **passed**
