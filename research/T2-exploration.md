# Evidence Pack · T2 · Exploration without markers

Author: Scout · Date: 2026-12-05 · Status: ready for review

## Question
What design techniques make open-world exploration WITHOUT waypoints, markers or clues compelling
for many hours, and what makes a world feel dead instead? Covers: (a) guidance without UI,
(b) reward density, pacing and hidden rewards, (c) alive vs dead worlds, (d) open-ended boss order
with gear-based difficulty.

> Method note: web search worked. Web fetch worked only for github.com. gamedeveloper.com,
> pcgamer.com and gmtk.substack.com could not be resolved from this session, so claims from those
> sites come from search-result excerpts, not a full read. They are marked "(excerpt)".
> Other games are cited for mechanics and feel only. Nothing here suggests copying any game's
> names, characters, art, bosses or levels.

---

## Findings

### F1 · (a) Terrain shape and landmark "gravity" can replace markers
**Claim.** One open-world team designed its landscape so that the terrain does the guiding.
- **Triangle rule.** Hills and mountains are roughly triangular. Large triangles act as landmarks.
  Medium ones block the view so the player wonders what is behind them. Small ones set the pace.
  Triangles let the player choose to go over or around. Rectangles hide things completely instead
  of revealing them bit by bit.
- **"Gravity".** Structures of different visibility and importance are placed so they pull the
  player in different directions and let them get sidetracked. One example is a chain of interest:
  a hill hides a structure, which hides a tower.
- **Playtests.** Towers spaced evenly with events between them did not appeal to players. Heat
  maps of player paths showed players spread much more evenly after the change.
- **Small UI-free study.** In a separate 2019 study, players were guided through large nonlinear
  3D levels as the designer intended using only light, colour and architecture, with no UI. The
  same paper notes that almost all large nonlinear levels rely on UI to guide players. Small study,
  so treat it as suggestive only.
- **Landmarks** are an old idea (the theme-park "weenie"). They do two jobs: they make the player
  curious and they give a reference point. Leading lines only guide when the player actually has a
  choice to make.
- **Minimal guidance on purpose.** One director described his game's single guidance aid as "the
  minimum level of guidance", with "discovery and drama if you stray away from it". The goal is
  "the wonderful illusion you've found something you weren't supposed to".

**Sources.**
- CEDEC 2017 talk by Fujibayashi and Yonezu (Nintendo), English translation: https://gist.github.com/idbrii/e39fe96279aa1670319bfa521d907399 (read in full)
- Coverage of the same talk: https://kotaku.com/breath-of-the-wilds-biggest-design-secret-lots-of-tria-1819113140 ; https://www.blog.radiator.debacle.us/2017/10/open-world-level-design-spatial.html
- Tempini, *Press Start* (2019), guiding without UI: https://press-start.gla.ac.uk/press-start/article/download/129/92/846 (search excerpt only)
- Unity, "Level design basics: Guiding players without telling them": https://unity.com/blog/level-design-basics (search excerpt only)
- Miyazaki in Famitsu: https://s.famitsu.com/en/news/202201/27249109.html ; Miyazaki in PlayStation Blog interview: https://blog.playstation.com/2022/01/28/an-interview-with-fromsoftwares-hidetaka-miyazki/ (search excerpts only)

**What it means for us.** With no markers, landmarks, terrain and light are our only guidance
system, so they have to be designed on purpose. On a generated landscape this means terrain that
blocks and reveals views, plus hand-placed tall landmarks set at different visibility levels.
Evenly spaced points of interest tested badly in the case above.

---

### F2 · (a/b) A clear goal can reduce exploring, and players now explore less by default
**Claim.**
- In a 2021 CHI PLAY study (254 participants, 3D open world), level design patterns meant to spark
  curiosity did increase exploration. The effect depended on whether players had an explicit goal
  (or payment). Players' natural curiosity ("trait curiosity") did not predict how much they
  explored. That means design matters more than player type.
- At GDC 2025, Cameron Williams, a former open-world mission designer, opened with the slide
  "Players don't explore". He described "open world fatigue" and "exploration anxiety", where
  players worry about how far away the next thing is. He criticised "icon soup", meaning checklists
  of map icons, and argued that side content should echo the world's themes and systems, not just
  fill a list. The official talk title is UNVERIFIED (reports differ).

**Sources.**
- Gómez-Maureira et al., "Level Design Patterns That Invoke Curiosity-Driven Exploration", CHI PLAY 2021: https://research.tudelft.nl/en/publications/level-design-patterns-that-invoke-curiosity-driven-exploration-an ; PDF: https://liacs.leidenuniv.nl/~plaata1/papers/_CHIPlay21__Shinobi_Valley.pdf (abstract via search excerpt)
- Williams GDC 2025 coverage: https://pcgamer.com/games/action/players-dont-explore-former-grand-theft-auto-6-and-red-dead-online-designer-lays-out-the-perils-of-open-world-fatigue (excerpt); https://80.lv/articles/former-gta-6-dev-on-exploration-anxiety-in-open-world-games ; https://finalboss.io/players-dont-explore-anymore-ex-rockstar-devs-gdc ; speaker page: https://schedule.gdconf.com/speaker/williams-cameron/77419

**What it means for us.** "Find 10 bosses" is an explicit goal. The evidence suggests a strong goal
can pull players into beelining instead of wandering. Curiosity triggers have to be strong all the
way along the journey, not just at the end. "Exploration anxiety" is the risk of a game with no
markers: players need to see the next interesting thing often enough to stay confident.

---

### F3 · (b) Unique, uncertain places and hidden secrets keep exploring rewarding
**Claim.**
- In one designer's analysis, the sense of mystery in the best open-world locations came largely
  from their being "unique one-of-a-kind things". Not knowing what to expect ("uncertainty and
  unpredictability") adds to the feeling. Many unlabelled entrances with unknown contents work
  better than clearly labelled dungeons.
- Hidden rewards are an old and proven technique. For example, a 1986 action-adventure had five
  optional hidden heart containers. Designers describe secrets as "a silent conversation with the
  player". One essay argues that good secrets are foreshadowed and carry small pieces of
  worldbuilding, so they are more than just loot.
- Reviewers praise worlds whose optional content feels like a real adventure and criticise
  "filler" (sources below are opinion pieces).
- **Reward density.** I found NO verified figure for how often players need something interesting
  (for example "every N seconds"). Any such number is UNVERIFIED and must not be used as fact.

**Sources.**
- Rune Skovbo Johansen, "Designing for a Sense of Mystery and Wonder" (2021): https://blog.runevision.com/2021/02/designing-for-sense-of-mystery-and.html ; mirror: https://www.gamedeveloper.com/design/designing-for-a-sense-of-mystery-and-wonder (search excerpts only)
- Hidden heart containers (1986): https://gameinformer.com/b/features/archive/2017/02/09/side-quest-syndrome-designing-the-road-less-travelled.aspx (excerpt)
- "Silent conversation with the player": https://www.gamesradar.com/its-like-having-a-silent-conversation-with-the-player-why-video-game-makers-love-secrets (title/excerpt)
- Shamus Young, "The Secret of Good Secrets": https://www.shamusyoung.com/twentysidedtale/?p=40933 (excerpt)
- Opinion on optional content and filler: https://www.pcgamesn.com/elden-ring/open-world-lessons ; https://cogconnected.com/?p=305017 (excerpts)

**What it means for us.** Our "the deeper you go, the better the reward" rule fits this evidence
if deep places feel one of a kind and their contents are unknown until reached. Because gear is our
only progression, each weapon or item found is also the main reward signal, so it should feel
distinct. A reward-density target will have to come from our own playtests. No outside number is
verified.

---

### F4 · (c) Worlds feel dead when there is more space than distinct content
**Claim.**
- The most-cited recent "empty world" case is a 2023 space RPG. Reviewers called its generated
  planets boring and empty, with points of interest like "the same five prefab structures wearing
  different hats". A designer on the game reportedly said "the planets start to feel very samey".
  Commentary sums up the criticism as more explorable space than distinctive content, not the use
  of procedural generation itself. Exact quote wording is UNVERIFIED; it came through secondary
  coverage.
- Critics argue that more square miles do not help if the world feels empty and lifeless.
- **What makes a world feel alive.** An audio director wanted wildlife "to dictate the tone of each
  place" next to the music, for example flies around outhouses. Hands-on coverage of a later game
  credited wildlife that "skittered and skulked in every corner" for making the world feel real.
  Its art director described events that can happen at any time of day in any weather.
- **Environmental storytelling** (Smith & Worch, GDC 2010, "What Happened Here?") means staging a
  space so it can be "read as a meaningful whole". Players piece together the scattered clues
  themselves, and that active problem-solving builds investment. Details should echo the world's
  central premise.

**Sources.**
- Generated planets criticism: https://80.lv/articles/starfield-s-procedural-planets-are-empty-boring-by-design/ ; https://www.theringer.com/2023/09/08/video-games/starfield-bethesda-review-microsoft-xbox ; https://www.trustedreviews.com/opinion/ctrlaltdel-starfield-highlights-the-pitfalls-of-ai-in-game-development-4364351 ; designer remark: https://www.gamesradar.com/games/rpg/starfield-designer-admits-bethesdas-space-epic-isnt-the-same-caliber-as-fallout-and-elder-scrolls-because-its-full-of-procedural-generation-the-planets-start-to-feel-very-samey (excerpts)
- Size vs emptiness: https://pcgamer.com/size-isnt-everything-in-open-world-games (excerpt)
- Audio director interview (2010): https://designingsound.org/2010/08/20/red-dead-redemption-exclusive-interview-with-audio-director-jeffrey-whitcher/ (excerpt); later hands-on and art director remarks: https://www.gamesradar.com/red-dead-redemption-2-horse-permadeath ; https://www.historyhit.com/gaming/red-dead-redemption-2-interview-bringing-the-frontier-to-life/ (excerpts; which quote is in which piece is not fully verified)
- Smith & Worch, GDC 2010: https://www.gdcvault.com/play/1012696 ; https://niemanstoryboard.org/2011/01/14/harvey-smith-on-environmental-storytelling-and-embedding-narrative/ (excerpts)

**What it means for us.** Our hybrid world (large generated landscape plus hand-made places) runs
exactly the risk shown above: generated space growing faster than distinct content. The owner's
"living, overgrown world" calls for per-region ambient life, sound and weather, and traces of past
inhabitants that can be read as stories. That is how generated space avoids feeling dead between
the hand-made places.

---

### F5 · (d) Open-ended boss order works with clear power signals; scaling enemies to the player backfires
**Claim.**
- **What works.** A classic any-order boss structure gave each boss a weakness to a weapon earned
  from another boss, so a free choice of order still had a logic to follow. Any boss could still be
  beaten without its counter. Analysts credit this chain for making the freedom less daunting.
- **Open world as a difficulty valve.** One director said the open world lowers the entry
  threshold because players can leave a hard fight and come back later. A producer said an early,
  reachable boss was "tweaked on the high end" in a test build and was softened for release, since
  players could reach it very early. One journalist read that boss's toughness as a signal to go
  explore first (interpretation, not a designer statement).
- **Pitfall 1: scaling the world to the player.** In a 2006 RPG, enemies and rewards rose with the
  player's level, so getting stronger felt pointless. A former developer reportedly said players
  felt "the dungeon went up in levels with me" and called the system "a mistake", later fixed in a
  sequel. Player reports also mention absurd results, such as common bandits in top-tier armour.
- **Pitfall 2: difficulty spikes.** A 2024 expansion drew review-bombing over brutal bosses. The
  publisher answered by pointing players to the expansion's own power-up items. The worry about
  "hitting a wall" is real even when the design is open.

**Sources.**
- Any-order weakness chain: https://www.thrillingtalesofoldvideogames.com/blog/logic-mega-man-robot-master-weakness ; https://theundesigning.blogspot.com/2013/04/mega-man-i-analysis-intro-bomb-man.html (excerpts)
- Open world lowers the threshold: https://www.pcgamer.com/games/action/lowering-elden-rings-difficulty-would-attract-more-players-but-would-also-break-the-game-itself-says-director-hidetaka-miyazaki ; https://pcgamer.com/elden-ring-director-miyazaki-says-he-doesnt-want-new-players-to-stress-about-difficulty (excerpts)
- Early boss softened: https://www.gamesradar.com/elden-ring-producer-says-network-test-boss-margit-the-fell-was-maybe-a-bit-too-hard ; https://www.gamerbraves.com/elden-ring-s-yasuhiro-kitao-says-margit-was-overtuned-for-beta-and-more-in-new-interview/ ; interpretation: https://automaton-media.com/en/news/20220228-10101/ (excerpts)
- Level-scaling mistake: https://www.gamesradar.com/games/the-elder-scrolls/as-oblivion-remastered-introduces-new-fans-to-bethesdas-iconic-2006-rpg-ex-elder-scrolls-dev-admits-the-level-scaling-system-was-a-mistake-eventually-fixed-in-skyrim ; https://game8.co/articles/latest/oblivion-remastered-release-gets-original-dev-to-admit-world-scale-leveling-was-a-mistake (excerpts); player reports: https://www.gamespot.com/the-elder-scrolls-iv-oblivion/user-reviews/2200-582669/ (anecdotal)
- Expansion difficulty backlash: https://80.lv/articles/elden-ring-s-dlc-reviews-drop-due-to-difficulty/ ; https://videogamer.com/news/elden-ring-publishers-issues-warning-on-difficulty-following-review-bombing (excerpts)

**What it means for us.** "Difficulty depends on gear found so far" is safest when bosses stay
fixed and the player's gear decides how hard the fight feels. Bosses that scale up to match the
player's gear would repeat the scaling mistake above. Players need to be able to read whether they
are ready for a boss (from its look, its region, or an early hit) and be able to walk away and
explore more. Without markers, a boss that feels too hard must never read as a dead end.

---

## Risks
1. **Thin sourcing.** Most findings rest on search-result excerpts, because the full pages could
   not be fetched (gamedeveloper.com, pcgamer.com and gmtk.substack.com were blocked). Only the
   CEDEC translation was read in full. Before any of these quotes enters the Bible, the Critic or
   the Director should spot-check them.
2. **No reward-density number exists in this pack.** Any "something every X seconds/metres" rule
   would be invented. It must come from our own playtests.
3. **Ambiguous Bible wording.** "Difficulty depends on the gear found so far" (00-vision, owner
   decision 4) can mean either (i) fixed bosses that feel easier with better gear, or (ii) bosses
   that scale to the player's gear. F5 shows (ii) has a known failure mode. This is for the owner
   to clarify.
4. **The goal vs wandering tension (F2)** comes from one lab study with a simple game. It is a
   signal, not a law.
5. **Scope and browser limits.** Ambient life, weather and sound across a large world cost
   performance in Three.js. That is a tech question this pack does not answer.

## So what for the Designer
No markers only works if terrain, landmarks and light do the guiding on purpose; one-of-a-kind,
living places outnumber generic filler; and bosses stay fixed while found gear changes how hard
they feel, so pitch around guidance, distinct content and readable boss readiness, not raw map size.

---

```
HANDOFF
task:     #2 Evidence Pack: exploration without markers
from:     Scout  ->  to: Designer
status:   ready-for-review
files:    research/T2-exploration.md
summary:  5 findings: terrain/landmark "gravity" guidance; explicit goals can reduce wandering; unique,
          uncertain places and hidden secrets as rewards; dead worlds = more space than distinct content
          (alive = ambient life, sound, weather, readable traces); fixed bosses + gear power, never scale to player.
evidence: CEDEC 2017 translation (read in full); CHI PLAY 2021 study; GDC 2025 / GDC 2010 coverage;
          designer interviews and reviews (search excerpts; full fetch blocked for 3 hosts). All URLs inline.
open:     Owner: does "boss difficulty depends on gear found so far" mean fixed bosses that feel easier
          with better gear, or bosses that scale to the player's gear? (F5 shows scaling has a known failure mode.)
```
