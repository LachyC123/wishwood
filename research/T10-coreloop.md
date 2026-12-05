# Evidence Pack · T10 · Core loop & systems

Author: Scout · Date: 2026-12-05 · Status: ready-for-review
Builds on: `research/T2-exploration.md` (markers, reward density, dead worlds, fixed bosses) and
`research/T7-phones.md` (touch verbs, iOS tab kills). Those findings are not repeated here; this pack
only cites them where it adds to them.

> **How this was researched.** Web search only. **Every page fetch failed** because the host is not
> in this session's allowed network list: gamedeveloper.com, engadget.com, pcgamer.com,
> faculty.washington.edu, escholarship.org, webkit.org, arxiv.org. I stopped trying after that.
> So **every claim below rests on a search-result excerpt [excerpt]**, not a full read. Quotes are
> as the excerpt gave them and should be spot-checked before they enter the Bible.
> **UNVERIFIED** = no source found. **(my inference)** = my own reasoning, not a source.
> Shipped games are named only as evidence of mechanics and feel. Nothing from them is to be copied.

## Question
What evidence should shape the core loop of a first-person, exploration-first game where power
comes ONLY from found gear (no XP/levels), with deliberate stamina melee and 10 fixed-stat bosses?
Covers (a) gear-only progression, (b) first-person melee feel, (c) death, respawn and saving,
(d) the 30 s / 5 min / 1 h loop structure.

---

## Findings

### F1 · (a) Finds stay exciting when they add a new way to act, not just a bigger number. Pure sidegrades cannot carry progression alone.
**Claim.**
- **Tools over power.** A metroidvania analysis puts it as: "an ability that opens only one door
  feels like a keycard; an ability that changes movement, combat, and puzzle-solving creates a new
  vocabulary for the whole map." It suggests each new ability have several meaningful uses (to
  progress, to shortcut, to reframe a fight or puzzle) [excerpt]. An essay on one 2D exploration
  game argues its progression is built on new tools rather than stronger versions of old ones, and
  that raw power "is narrowly focused on combat" [excerpt].
- **Several parallel tracks instead of one level.** Fan/guide breakdowns of the same game describe
  power as separate tracks (movement, weapon damage from a rare ore, spells, health), each advancing
  on its own timescale, plus a charm system where every bonus carries a slot cost, so a find is a
  trade-off, not a pure upgrade [excerpt; guide and fan sites, not developer statements].
- **Sidegrades need a benchmark.** A design article argues sidegrades are "about stretching the
  rules of your game design" rather than a power curve, and only work if there is a clear baseline
  item to compare against [excerpt, game-wisdom.com]. A forum thread warns that two options with
  nearly identical effects add little [excerpt, gamedev.net].
- **But horizontal alone has a ceiling.** An MMO column argues horizontal progression "has a finite
  capacity" and "cannot completely replace vertical progression"; the two run in parallel [excerpt,
  MassivelyOP, opinion]. Game Developer notes most games mix the two [excerpt].
- **No-XP precedent.** A 2017 open-world action game shipped with no XP or levels; power came from
  found weapons and permanent heart/stamina upgrades. Its producer was asked about the lack of XP in
  a Le Monde interview; his reasoning is not in the excerpt (UNVERIFIED) [excerpt].

**Sources.**
- Metroidvania gating, "keycard vs vocabulary": https://allthings.how/metroidvania-explained-design-pillars-history-scope/
- "Tools, not Power": https://playkaizen.substack.com/p/s4-tools-not-power
- Parallel tracks / charm notch costs (fan pages): https://rogueranker.com/hollow-knight-progression-guide/ ; https://saschb2b.github.io/game-mechanics/games/hollow-knight/charms-and-notches
- Sidegrades: https://game-wisdom.com/?p=8499 ; https://gamedev.net/forums/topic/602884-horizontal-growth-vs-vertical-growth/4816050/
- Horizontal vs vertical: https://massivelyop.com/2025/07/03/massively-overthinking-is-vertical-progression-still-sustainable-for-mmos/ ; https://gamedeveloper.com/design/dissecting-progress ; https://www.engadget.com/2014-02-05-mmo-mechanics-comparing-vertical-and-horizontal-progression.html
- No XP: https://nintendowire.com/news/2017/01/25/aonuma-promises-traditional-dungeons-breath-wild-french-interview/ ; https://www.gamerevolution.com/?p=13904

**What it means for us.** With no XP, each found item has to carry the whole "I got stronger"
feeling. The safest mix (my inference from the above): a few finds that **add a new verb or change
how a fight plays** (the memorable "hours in, a new sword" moment from the vision), plus a smaller,
steady **vertical track** (more health, more stamina, harder hits) so fixed-stat bosses actually get
easier. Pure sidegrades alone would not make fixed bosses easier, which breaks owner decision 8.

---

### F2 · (a) Pitfalls: rewards that vanish, rewards that look alike, and upgrade materials that lock players into one weapon
**Claim.**
- **Disposable rewards feel hollow.** Critics of a no-XP open-world game said breakable weapons
  made its shrine and dungeon rewards feel meaningless; one says even the special weapons from
  finishing dungeons were "huge disappointments" because they break. A Game Informer opinion piece
  says the game trains players to stop caring about chests because they usually hold a weapon little
  different from ones already owned [excerpts, opinion pieces and user reviews]. The designers'
  reported reason for breakage was to push players to keep picking up and using new weapons
  [excerpt, secondary summary of a 2017 Nintendo Power podcast, wording UNVERIFIED].
- **Upgrade materials can kill the joy of new finds.** For a 2022 open-world action RPG, a
  GamesRadar piece says regular upgrade stones were so scarce that "you can't experiment very much
  until you've basically beaten the game", and credits its expansion with a supply that "can keep up
  with the curve of weapon enhancement". A Steam user reports using three weapons in 100 hours.
  A guide advises committing to one weapon early because an upgraded weapon often beats a new find
  [excerpts; opinion and anecdote, no survey].
- **Power walls.** A guide to a 2D exploration game argues most of its walls "are not skill walls,
  they are power walls": a boss feels hard because one power track lags [excerpt, guide].
- **Pacing of finds vs enemies.** One design article notes loot and enemy progression usually go
  together, and cites a 2012 loot game where a mismatch between loot rate and enemy strength caused
  problems [excerpt].

**Sources.**
- Breakable rewards criticism: https://gameinformer.com/b/features/archive/2017/05/16/opinion-why-breaking-weapons-are-ruining-my-zelda-experience ; https://nintendoworldreport.com/editorial/53069 ; https://www.hypable.com/?p=406022 ; https://www.fandom.com/articles/breath-of-the-wild-problems-not-perfect
- Designers on breakage: https://www.zeldadungeon.net/?p=126530
- Upgrade scarcity: https://gamesradar.com/games/action-rpg/elden-ring-shadow-of-the-erdtree-makes-one-change-to-weapon-upgrading-thats-so-good-i-want-fromsoftware-to-patch-it-into-the-base-game-immediately ; https://jeu.video/en/guide/elden-ring-smithing-stones ; https://www.gamerevolution.com/?p=702598
- Power walls: https://rogueranker.com/hollow-knight-progression-guide/
- Loot vs enemy curve: https://game-wisdom.com/?p=8499

**What it means for us.** Three traps to design against (my inference): (1) a find that disappears
or is quickly replaced stops reading as a reward; (2) many similar items teach players to ignore
chests, which hurts Pillar 2 ("deeper is better") most; (3) if power mostly comes from pouring a
scarce material into one weapon, a new weapon found hours deep can be *worse* than the one you
have, so the vision's best moment goes flat. With fixed-stat bosses (OD8), a boss that feels
impossible is a **power wall**; the player must be able to read that and go find more (T2, F5).

---

### F3 · (b) First-person melee is harder to read than third-person. Hit feedback, wide view, and enemies that don't surround you are the known fixes. Giant bosses are the open problem.
**Claim.**
- **Readability of your own swing.** Obsidian (first-person RPG, 2025) said melee animation is "a
  lot more difficult in first-person to make it readable and feel comfortable", partly because a
  wind-up above your head is out of view. They raised source animations to 60 fps for clean motion
  trails [excerpt]. Arkane's GDC talk on first-person melee (about 2007) described exaggerating
  player animations so they read from the first-person view, and widening the field of view, which
  meant redoing every character animation [excerpt].
- **Hit feedback.** A 2022 IEEE GEM study (Lin, Duan, Wen, Cai) ranked Steam action games by impact
  feel from player reviews, built a 19-feature framework and compared the top and bottom eight games.
  It found hit stop, sound coherence and camera control "may strongly influence" impact feel
  [excerpt; correlational]. Obsidian added per-weapon hit stop on contact; against enemies too strong
  for you, a hit should feel like "hitting an immobile post" [excerpt]. Long-running player complaints
  about a 2011 first-person RPG say ordinary hits are "shrugged off" and enemies feel "spongy";
  popular mods add hit stop and slight camera shake [excerpts, forums/mods].
- **Camera shake in first person.** Obsidian found camera shake in first person "too disorienting"
  and shook the HUD instead [excerpt].
- **Awareness.** In first person the enemy you fight blocks your view, so others can approach unseen
  [excerpt, Game Developer on a 2005 first-person melee game]. Obsidian's director: the goal is "to
  feel the pressure without feeling like they're being hit from all directions by things they can't
  see"; enemy AI does not swarm from all sides at once [excerpt]. Audio is said to make up for the
  narrower view [excerpt].
- **Telegraphs.** A melee design series says enemies nearly always show a "tell" before attacking
  and that "fairness is the key reason" for it. A guide says the tell-to-hit gap must be long enough
  to see and react, but not so long that combat feels sluggish. A combat-design essay warns that too
  subtle a fake-out makes players feel cheated [excerpts]. No frame-data numbers were found
  (UNVERIFIED).
- **Stamina as a weapon trade-off.** Obsidian: larger weapons cost more stamina but hit harder;
  smaller ones cost less [excerpt]. A first-person parkour-melee series later stopped movement from
  draining stamina so players can disengage from a fight even when low [excerpt].
- **Giant enemies.** Players of a third-person game say very tall bosses can't be timed visually
  ("all you can see are his legs"; "you can't see them telegraphing their moves") [excerpts, Steam
  forums]. A game-design book (Rogers, *Level Up!*) says "a bigger boss means … bigger camera
  problems" and that a low camera foreshortens distance and incoming attacks [excerpt]. I found **no
  source on first-person fights against giant bosses** (UNVERIFIED).

**Sources.**
- Obsidian/Avowed: https://www.pcgamer.com/au/obsidians-next-big-rpg-avowed-is-looking-to-vermintides-masterclass-in-having-a-sense-of-hitting-and-impact-to-make-its-first-person-sword-swinging-feel-weighty/ ; https://pcgamer.com/games/rpg/if-youve-been-worried-about-avowed-not-looking-punchy-enough-obsidians-combat-designer-has-a-hitstop-animation-superpower-that-might-reassure-you ; https://www.gamesradar.com/games/rpg/despite-its-first-person-combat-avowed-doesnt-want-you-to-get-stabbed-in-the-back-you-have-to-make-sure-youre-giving-players-full-awareness-of-the-area-around-them ; https://news.xbox.com/en-us/2024/11/21/player-choice-avowed-approach-to-combat/
- Arkane GDC first-person melee: https://www.gamedeveloper.com/pc/gdc-arkane-s-colantonio-takes-on-first-person-melee
- Lin et al. 2022: https://arxiv.org/abs/2208.06155 ; DOI 10.1109/GEM56474.2022.10017782
- "Spongy" hits and mods: https://steamcommunity.com/app/72850/discussions/0/350532536099439939 ; https://www.nexusmods.com/skyrimspecialedition/mods/33691?tab=posts
- Blocked view in first person: https://gamedeveloper.com/design/design-lesson-101---i-condemned-criminal-origins-i-
- Telegraphs: https://gamedeveloper.com/design/enemy-design-and-enemy-ai-for-melee-combat-systems ; https://bugnet.io/blog/how-to-design-enemy-attack-telegraphs ; https://www.wayline.io/blog/the-art-of-the-fakeout-combat-design ; https://www.gamedeveloper.com/game-platforms/anatomy-of-an-enemy-attack-in-dark-souls-3
- Stamina and disengaging: https://www.gamesradar.com/games/open-world/dying-light-2-has-removed-stamina-use-from-the-games-parkour-and-im-just-wondering-why-this-wasnt-the-case-all-along
- Giant bosses and camera: https://steamcommunity.com/app/1245620/discussions/0/3183486955448285686 ; https://subscription.packtpub.com/book/game-development/9781118877166/27/ch27lvl1sec22/size-matters

**What it means for us.** Hit stop, clear sound on contact and careful camera use are the
best-supported feel levers. Prefer HUD/weapon shake over camera shake. Keep enemy attacks in front
of the player (limit how many attack at once) and use sound for anything off-screen. Every enemy
attack needs a visible tell **inside a first-person view**. The biggest open risk is our 5-8 m giants
(T10-B-v3): their tells must happen where a first-person camera actually looks (my inference). This
must be prototyped early; no source shows it solved.

---

### F4 · (c) Death works best as a short, known setback: tension comes from what is at risk *right now*, not from losing hours. On the web, saving must be constant because the tab can die silently.
**Claim.**
- **Taxonomy.** Juul (2009) separates energy punishment (lose health), life punishment (lose a
  retry) and game-termination punishment (game over). He suggests softer punishment can make the
  cause of failure less obvious; a small test showed no clear player preference [excerpt].
- **Recoverable loss creates tension.** In a 2011 action RPG, death drops your currency at the
  spot; you can recover it once, and lose it if you die again first (the retrieval rule is from the
  wiki excerpt; the "die again" rule is UNVERIFIED in my sources). A design article argues that when
  failure has no penalty "tension is lost" [excerpt]. Bycer argues a penalty system should never
  escalate until it forces players to stop playing; old MMO corpse runs with lost XP and gear made
  the genre unpleasant for him [excerpt]. Game Developer: when players feel they are no longer making
  progress they consider leaving [excerpt].
- **Short boss runbacks.** Before launch of a 2022 open-world action RPG, its producer said boss
  runbacks would be easier "for a less stressful experience", with a respawn point placed near most
  boss doors [excerpt]. In 2025, PC Gamer criticised a sequel's long runbacks as "dull exercises in
  memorization and execution" that keep players from the boss; the quoted YouTuber said the
  problem is resistance along the way, more than length. Some players defend runbacks as time to
  cool down [excerpts].
- **Research.** A 2021 IEEE CoG paper (Cuerdo, Mahajan, Melcer) tested respawn location in a
  platformer against mastery, challenge, autonomy, curiosity and immersion. **Its results were not
  in any excerpt** (UNVERIFIED).
- **Open-world precedent.** Guides say a 2017 no-XP open-world game autosaves on area changes and
  key actions and (per several guides, no primary source) about every five minutes; on death you
  return to the last save, and it usually autosaves before a boss fight [excerpt].
- **Web saving (adds to T7 F5).** Chrome's docs: no event fires when a tab is discarded; save
  periodically and on `visibilitychange`; `beforeunload`/`unload` are "completely unreliable"
  [excerpt]. A WebKit bug says on iOS `visibilitychange` does not fire when Safari is suspended or
  killed, and `pagehide`/`beforeunload`/`unload` "seem not to fire at all" (2019, confirmed on iOS
  16.3.1 in 2023) [excerpt]. **Storage itself can vanish:** since 2020 Safari deletes all
  script-writable storage (localStorage, IndexedDB) after seven days of Safari use without
  interaction with the site; Home Screen web apps keep their own counter [excerpt, press quotes of
  WebKit]. Since Safari 17 storage can be evicted at quota, `navigator.storage.persist()` is granted
  by heuristics such as being a Home Screen web app, and a bug reports it always returning false on
  Mac [excerpt]. Saves inside a third-party iframe embed may not persist in Safari [excerpt, forum].

**Sources.**
- Juul, "Fear of Failing?": https://jesperjuul.net/text/fearoffailing/
- Currency drop: https://darksouls.fandom.com/wiki/Bloodstain ; https://gamedeveloper.com/design/9-things-we-can-learn-about-game-design-from-dark-souls
- Against escalating penalties: https://gamedeveloper.com/design/against-the-death-penalty ; https://gamedeveloper.com/design/the-varying-degrees-of-death-in-games ; https://www.gamedeveloper.com/design/the-hierarchy-of-fail-states
- Easier runbacks: https://www.gamesradar.com/elden-ring-bosses-wont-require-a-trek-to-get-back-to ; https://ungeek.ph/2022/02/elden-ring-will-have-much-easier-boss-run-backs-but-no-boss-rematch-feature
- Runback criticism: https://www.pcgamer.com/games/action/i-thought-we-moved-on-from-hellish-boss-runbacks-but-silksong-is-here-to-remind-us-what-its-like-to-be-kicked-while-youre-down ; https://aftermath.site/silksong-problems-runback-criticism
- Cuerdo et al. 2021: https://api.crossref.org/works/10.1109%2FCOG52621.2021.9618894
- Open-world autosave: https://zeldawiki.wiki/wiki/Save ; https://gamewith.net/zelda-botw/article/show/38855
- Chrome Page Lifecycle: https://developer.chrome.com/docs/web-platform/page-lifecycle-api ; https://developer.chrome.com/blog/memory-and-energy-saver-mode
- WebKit bug (iOS events): https://bugs.webkit.org/show_bug.cgi?id=199854
- Seven-day storage cap: https://mjtsai.com/blog/2020/03/26/safari-13-1-third-party-cookie-blocking-and-7-day-script-writeable-storage/ ; https://www.theregister.com/2020/03/26/apple_relax_were_not_totally/
- Safari 17 storage policy: https://webkit.org/?p=14403 ; https://bugs.webkit.org/show_bug.cgi?id=271401
- iframe storage: https://intfiction.org/t/local-storage-clears-on-mobile-browsers-deleting-saved-games/74647

**What it means for us.** For an hours-long exploration game the thing to protect is **what you
found and where you have been**; the thing to risk is **the current trip** (my inference). Short,
fixed respawn near boss lairs fits "bosses are retryable" (OD3). Any loss on death should be
recoverable and never stack. Technically: save on every find, door and lair entry, on a timer, and
on `visibilitychange`; never rely on unload events. Seven-day Safari wipes mean a player returning
after a break could lose everything; this needs a decision (see Risks).

---

### F5 · (d) Nested loops are a real design tool, but the only timing evidence is one studio's "under three minutes" and one 30-second quote
**Claim.**
- **30 seconds.** Bungie's Jaime Griesemer: "In Halo 1, there was maybe 30 seconds of fun that
  happened over and over and over and over again." The cut second half of the quote was about
  playing that 30 seconds "in different environments, with different weapons, different vehicles,
  against different enemies" [excerpt, Engadget 2011]. **A "30 s / 3 min / 30 min" breakdown is
  often credited to the same team; I found no source for it (UNVERIFIED).**
- **Discovery spacing.** In Game Informer (2021), Sucker Punch's Connell said a gap of "every three
  minutes – that's too long"; the team wanted players "satiated in their exploration and feel
  rewarded for that minute or two or 30 seconds of just going off in a direction" [excerpt; start of
  the sentence cut off]. The same team first used a minimal compass, found players stared at it, and
  added question marks late because players wanted some direction [excerpt]. Counterpoint threads
  argue empty stretches help a world's scale [excerpt, forum].
- **Loops build on loops.** Daniel Cook's model describes games as skill chains of loops ("skill
  atoms") that build on mastered skills, and an "arc" as "a broken loop that you exit immediately"
  (a one-time discovery) [excerpt, secondary sources].
- **Longer shape.** Schell's interest curve: an early hook, then rising interest with peaks and
  rests, ending on a climax bigger than anything before [excerpt]. Mike Stout: ramps "contain many
  peaks and valleys" [excerpt].
- **Curiosity pull.** Bethesda's Todd Howard: players "might see something just over the horizon
  that beckons them over", and hidden entrances lead to dungeons they didn't expect [excerpt].
- T2 already found **no verified reward-density figure**. The Connell quote above is one studio's
  goal for one game, not a measured rule.

**Sources.**
- Griesemer: https://www.engadget.com/2011-07-14-half-minute-halo-an-interview-with-jaime-griesemer.html
- Connell (Sucker Punch): https://www.gameinformer.com/2021/05/20/more-than-just-dots-on-a-map-the-challenges-behind-open-world-game-creation
- Counterpoint: https://resetera.com/threads/40-second-rule-of-open-world-games.142132
- Cook skill atoms / loops and arcs: https://www.informit.com/articles/article.aspx?p=2916285&seqNum=2 ; https://par.nsf.gov/servlets/purl/10049718 ; https://www.raphkoster.com/?p=4090
- Interest curve: https://gamefroot-developer.gitbooks.io/jesse-schell-the-art-of-game-design-lenses-1-to-1/content/061.html ; https://www.gamedeveloper.com/design/trinity-part-6-intensity-ramps
- Howard on curiosity: https://gamedeveloper.com/design/in-open-world-game-design-curiosity-is-key-says-bethesda-s-todd-howard

**What it means for us.** A 30 s / 5 min / 1 h structure is reasonable as a *design frame*, but the
numbers will be ours, not borrowed. The evidence supports: a short combat/movement loop that is
fun on its own and gets varied by place and gear (Griesemer); small rewards for short detours
(Connell's "30 seconds" side); and an hour-scale arc with rests and a climax (Schell) — naturally a
deep interior ending in a find or a lair. Without markers, the small, frequent rewards have to come
from the world itself (views, wildlife, readable ruins, T2 F4), because OD9 forbids anything that
points at a reward (my inference). Real spacing must come from our own playtests.

---

## Risks
1. **All excerpts, no full reads.** Seven hosts were blocked (list at top). Quotes, dates and
   numbers (60 fps, 19 features, five-minute autosave, seven days) need a spot-check before they
   enter the Bible.
2. **First-person giant bosses are unproven.** No source covers fighting a 5-8 m enemy in first
   person. Tells may happen above the player's view. This is the biggest risk to OD3 + OD13 and
   should be the first combat prototype.
3. **Phone saves can disappear.** Safari's seven-day storage wipe and iOS's missing lifecycle events
   mean even frequent autosave can lose a phone player's save. Options (Home Screen install, an
   export code, an account) touch the owner's "no new accounts" rule, so the owner must decide.
4. **Gear-only + fixed bosses tension.** F1 says sidegrades alone won't make fixed bosses easier;
   F2 says vertical upgrades via scarce materials make new finds worse. The balance between them
   has no outside answer.
5. **Touch shrinks the verb set (T7 F2).** "New verb" finds (F1) compete with the 3-4 touch verbs.
   New verbs may need to live inside existing buttons (e.g. a weapon changes what "attack" does) (my
   inference).
6. **Pacing numbers are thin.** One designer quote for one game. No measured study.

## So what for the Designer
Make each deep find change *how* you fight or move, back it with a small steady health/stamina
track so fixed bosses really get easier, put death's sting on the current trip and never on hours of
discovery (with saving that survives a killed iPhone tab), and prototype hit feedback and giant-boss
tells in first person before anything else.

---

```
HANDOFF
task:     #10 Evidence Pack: Stage 2 core loop & systems
from:     Scout  ->  to: Designer
status:   ready-for-review
files:    research/T10-coreloop.md
summary:  5 findings: finds that add verbs beat stat bumps but need a vertical track for fixed bosses;
          pitfalls = vanishing/lookalike rewards + upgrade-material lock-in; FP melee needs hit stop, sound,
          HUD (not camera) shake, front-facing threats; death = short recoverable setback + constant web saves; loop timing unproven.
evidence: ~60 links inline, all [excerpt]: every fetch blocked (gamedeveloper, engadget, pcgamer, faculty.washington.edu,
          escholarship, webkit.org, arxiv). Key: Lin et al. 2022 IEEE GEM; Juul 2009; Chrome Page Lifecycle; WebKit bug 199854.
open:     (1) Owner: how should phone saves survive Safari's 7-day storage wipe (Home Screen install / export code /
              accept the risk)? An account option conflicts with "no new accounts".
          (2) Allow the blocked hosts if word-for-word source checks are wanted before Bible entry.
```
