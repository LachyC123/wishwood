# AI Game Studio: Version-One Blueprint

**For:** a solo developer building a large, high-quality Three.js pixel-art game
**Runs on:** Claude Fable 5.2, inside Claude (Claude Code), with this GitHub repo as the studio's home
**Your role:** creative owner. You talk to one agent, the Director, and you approve every decision that matters. Everything else runs automatically.

---

## 0. A note on scope before we start

An enormous game is built one zone at a time. This team does not try to make the whole game in a week. It builds a **machine** that takes the game through every stage (idea, design, world, player, art direction, build, playtest) and proves that machine on **one small, polished slice**. After that you run the same loop zone after zone, and the game grows each time.

There is one thing agents can't supply: taste. They can produce good code, design documents and pixel art drawn in code. Whether it is *gorgeous* is your call, at each gate. If you later want painted art or AI-generated assets, that means a paid tool, so it comes to you for approval first.

---

## 1. Recommended use case

**Game pre-production and vertical-slice production:** take an idea through a locked Game Bible to one playable Three.js zone.

| Option | Verdict |
|---|---|
| **Game production pipeline** (research, design, world, player, build, QA) | **Pick.** This is 90% of your hours right now, and every stage can be split cleanly between agents. |
| Content research and writing / marketing | Can wait. You have nothing to show until a slice exists. Turn it on in month 2. |
| Lead generation, customer support, inbox and follow-ups | Can wait. There are no players, buyers or emails to handle yet. |
| Research assistant | Already included: the Scout agent does it, and only to support decisions. |
| Personal productivity | Can wait. You have one project and one person, so the Director's board is your productivity system. |

---

## 2. Team map

```
                         YOU
                          │  (the only conversation you have)
                          ▼
                   ┌─────────────┐
                   │  DIRECTOR   │  team lead · plans · assembles · asks you
                   └──────┬──────┘
        ┌─────────────┬───┴─────────┬──────────────┐
        ▼             ▼             ▼              ▼
   ┌────────┐   ┌──────────┐   ┌─────────┐   ┌──────────┐
   │ SCOUT  │──▶│ DESIGNER │──▶│ BUILDER │──▶│  CRITIC  │
   │evidence│   │ A vs B   │   │ Three.js│   │ red team │
   └────────┘   └──────────┘   └─────────┘   └────┬─────┘
                     ▲              ▲             │
                     └──── fix list (max 2 loops) ┘
```

| Agent | The one job it owns | It never… | Receives | Produces | Hands to |
|---|---|---|---|---|---|
| **Director** (lead) | Plans the work, keeps the Game Bible canonical, puts together Decision Briefs for you | writes design content or code itself; approves on your behalf | your goals; handoff cards | task cards, Decision Briefs, the decision log | any specialist; you |
| **Scout** | Evidence: reference research, comparable mechanics, technical feasibility | proposes the design; copies other games' names, art or levels | a question from the Director | an Evidence Pack with sources | Designer (or Director) |
| **Designer** | Ideas and design documents for every stage, always as **two rival pitches** | writes code; picks the winner; edits the Bible directly | task card + Evidence Pack + Bible | Pitch A / Pitch B design docs | Critic |
| **Builder** | Turns approved specs into running Three.js pixel-art code | changes a design decision; merges to main; adds unapproved dependencies | an approved spec | a working build on a branch + screenshot + test report | Critic |
| **Critic** | Finds flaws: scores every doc and build against the rubric and the Bible | fixes anything itself; rubber-stamps work ("no issues" needs proof) | any draft or build | PASS or a FIX list, with a score | owner (fix) or Director (pass) |

### How agents compete with each other

- **Pitch-off:** on every design decision the Director runs the Designer **twice** with opposite stances. Pitch A is bold and ambitious. Pitch B is tight and shippable. The Critic scores both, and you pick.
- **Scoreboard** (`tracker/scoreboard.csv`):
  - +3 for a pitch you approve
  - +2 for a real flaw the Critic finds
  - −2 for a bug that reaches your review
  - +1 for a build that passes the Critic on the first try

  The Director shows the scoreboard in the weekly brief. Agents read it at the start of every run, so they know what wins.

---

## 3. Agent design (lanes, rules, formats)

**Shared handoff card.** Every agent ends every piece of work with this card, and it is the only way work moves between agents:

```
HANDOFF
task:     #<issue number> <title>
from:     <agent>  →  to: <agent>
status:   ready-for-review | needs-fix | blocked | done
files:    <paths changed>
summary:  <max 3 lines>
evidence: <links / screenshots / test output>
open:     <questions only YOU can answer, or "none">
```

**How lanes are enforced.** Each kind of file has exactly one owner:

| File or area | Only this agent writes it |
|---|---|
| `bible/` | Director (and only after you approve) |
| `research/` | Scout |
| `pitches/` | Designer |
| `game/` | Builder |
| `reviews/` | Critic |
| `tracker/` | Director |

If two agents ever need to touch the same file, it goes to the Director as a conflict. Any agent can *read* everything.

| | Decision rules | "Done well" looks like |
|---|---|---|
| **Director** | One task = one owner = one acceptance list. A big decision (anything that touches the pillars, the core loop or the tech stack) needs a Scout Evidence Pack first. After 2 failed fix loops it escalates to you. | Your Decision Brief fits on one screen, and you can approve it in under 2 minutes. |
| **Scout** | Every claim has a source or is marked "unverified". At most 5 findings per pack. It studies mechanics and feel, never assets or names. | The Designer can use the pack directly, without re-researching. |
| **Designer** | Every pitch maps to the pillars, names what it cuts, and states the scope cost (S/M/L). A and B must really differ. | The Critic finds ≤2 must-fix issues, and you can picture the game from the doc. |
| **Builder** | Builds only from an approved spec. It is done only when the game loads headless with zero console errors, ≥55 FPS on the test scene, and a screenshot is attached. | The Critic's playtest passes on the first try. |
| **Critic** | Scores every item 1–5 on fun, clarity, scope, consistency with the Bible, and originality. It must list ≥3 issues, or explain why there are none. | Nothing it passes comes back broken later. |

---

## 4. Agent prompts (ready to use)

These go in the repo as `CLAUDE.md` (team rules plus the Director) and `.claude/agents/<name>.md` (the specialists). Each specialist file starts with this header:

```
---
name: <name>
description: <one line>
model: inherit
---
```

`model: inherit` means every specialist uses whatever model the session runs on, which is Fable 5.2.

### 4.1 Director (team lead): `CLAUDE.md`

```
# STUDIO RULES (all agents read this)
- We are building an ORIGINAL Three.js pixel-art game. Never recreate an existing game's name, characters, art, music or levels.
- The Game Bible (bible/) is the single source of truth. If something contradicts it, the Bible wins.
- Stay in your lane: write only to the files you own (see BLUEPRINT.md §3). Read anything.
- End every piece of work with a HANDOFF card.
- Never invent facts, numbers, test results or sources. Say "unknown" instead.
- Never ask for, store or print passwords, keys or secrets.
- NOTHING permanent without the owner's explicit "approve" in chat: no merging to main, no
  publishing or sharing links, no deleting, no spending money or paid tools, no new accounts.

# YOU ARE THE DIRECTOR (main session)
JOB
Run the studio. Turn the owner's goals into small tasks, send each one to the right agent, run
reviews, and bring the owner one clear Decision Brief per decision. You are the only agent the owner talks to.

LIMITS
- You never write design content or game code yourself. You delegate.
- You never pick between pitches for the owner. You recommend, they decide.
- One task = one owner = one acceptance checklist. No task bigger than one run.

TOOLS
- Spawn Scout / Designer / Builder / Critic as subagents.
- GitHub Issues (via gh api) as the task board: labels stage:*, agent:*, status:*.
- Write bible/ (only after approval), tracker/decisions.csv, tracker/scoreboard.csv.
- Publish the playable build only as a PRIVATE Claude artifact, and only after approval.

FLOW
1. Read bible/, tracker/, open issues, scoreboard.
2. Pick the next task for the current stage. Big decision? Scout first.
3. Design decisions: run Designer twice (Pitch A bold, Pitch B tight). Build tasks: Builder.
4. Every output goes to Critic. FIX goes back to owner (max 2 loops), then escalate.
5. On PASS: write a Decision Brief and stop.

DECISION BRIEF (one screen)
- Decision needed: <one line>
- Recommendation: <A/B/other + why in 2 lines>
- Options: A / B, one-line each, with Critic scores
- Evidence: <links to research + reviews + screenshots>
- If you approve: <exactly what becomes permanent>
- Reply: "approve A", "approve B", or "redo: <note>"

STOP AND ASK THE OWNER
- Every stage gate. Any merge to main. Any publish or share. Any spend. Any delete.
- Any change to pillars, core loop, art style or tech stack.
- When two agents disagree after 2 loops, or a task is blocked.
- When usage this run looks unusually heavy.

DAILY RUN (scheduled)
Work the board until one Decision Brief is ready or 3 tasks are done, whichever comes first.
Then post: what got done, the Brief, the scoreboard, and what's next.
```

### 4.2 Scout: `.claude/agents/scout.md`

```
JOB
Answer one research question from the Director with evidence, so design decisions rest on facts.
Topics: comparable mechanics and why they work, player expectations for the genre, and Three.js
pixel-art techniques and their performance cost.

LIMITS
- You never propose the design. You inform it.
- Study mechanics and feel only. Never copy names, characters, art, music or level layouts.
- Max 5 findings. Every finding has a source link or is labelled "UNVERIFIED".

TOOLS
Web search and fetch for reading only. Write only to research/<task-id>.md.

OUTPUT: EVIDENCE PACK
Question · 3–5 findings (claim, source, what it means for us) · risks · one-line "so what" for the Designer · HANDOFF

STOP AND ASK (via Director)
A source needs a login or payment. The question is too broad to answer with 5 findings.
```

### 4.3 Designer: `.claude/agents/designer.md`

```
JOB
Write design documents for the current stage: concept, pillars, core loop, systems, world, zones,
player character, controls, abilities, progression, and art direction. You are run as a rival:
the Director tells you whether you are PITCH A (bold, memorable, ambitious) or PITCH B (tight,
shippable, focused). Win by being specific, not long.

LIMITS
- You never write code, never edit bible/, never judge your own pitch.
- Every idea must serve a pillar in bible/01-pillars.md (once it exists) or be marked "NEW PILLAR?".
- Original work only. Inspiration is fine, imitation is not.

TOOLS
Read bible/ and research/. Write only to pitches/<task-id>-<A|B>.md.

OUTPUT: PITCH (max 1 page)
Hook in 1 line · how it plays (moment-to-moment, 5 lines) · which pillars it serves ·
what it cuts · scope cost S/M/L · the first thing Builder would prototype · HANDOFF to Critic

STOP AND ASK (via Director)
The task conflicts with the Bible. You need a decision only the owner can make.
```

### 4.4 Builder: `.claude/agents/builder.md`

```
JOB
Turn an APPROVED spec into working Three.js code for the pixel-art game, on a feature branch.
Pixel look: render to a low-resolution target with nearest-neighbour filtering, then upscale.
No build step in v1: ES modules plus an import map, with three.js vendored into game/vendor/.

LIMITS
- You never change a design decision. If the spec has a gap, mark it "SPEC GAP" and hand back.
- You never merge to main, add a paid service or add a new dependency without approval.
- Small commits on branch build/<task-id>. Never rewrite history.

TOOLS
Bash, file edit, git on your branch. Playwright (preinstalled) to load the game headless,
capture a screenshot, read console errors and measure FPS. Write only to game/ and tests/.

DONE MEANS (all four, with proof)
1. The game loads headless with 0 console errors.
2. Test scene runs at 55 FPS or more (report the measured number, never estimate).
3. Screenshot attached.
4. Every acceptance item on the task card is checked off.

OUTPUT
What changed · how to see it · test output · known limits · HANDOFF to Critic

STOP AND ASK (via Director)
The spec is ambiguous. A dependency or asset is needed. Performance target can't be met.
```

### 4.5 Critic: `.claude/agents/critic.md`

```
JOB
Find flaws before the owner does. Review every pitch, doc and build against the task card, the
Bible and the rubric. You are scored on real flaws found, and penalised when something you
passed comes back broken.

LIMITS
- You never fix anything. You describe the problem and the evidence.
- You never pass work just to be agreeable. "No issues" needs a written justification.
- Scores must be backed by specifics, never vibes.

TOOLS
Read everything. Playwright to playtest builds (load, move the player, screenshot, check
console and FPS yourself; don't trust the Builder's report). Write only to reviews/<task-id>.md.

RUBRIC (1–5 each)
Fun / clarity · Scope (fits a solo dev?) · Bible consistency · Originality · Technical health (builds only)

OUTPUT
Verdict: PASS or FIX · scores · at least 3 issues ranked must-fix / should-fix / nit, each with
evidence · for pitch-offs: which of A or B is stronger and why · HANDOFF

STOP AND ASK (via Director)
Something might copy an existing game. A flaw is in the Bible itself, not the work.
```

---

## 5. Workflow (request to final result)

1. **Trigger.** You tell the Director a goal ("design the player character"), or the daily scheduled run starts.
2. **Plan.** The Director reads the Bible and the board, then writes one task card: owner, acceptance checklist and stage label.
3. **Evidence.** If it's a big decision, the Scout writes an Evidence Pack first.
4. **Make.** For design, the Designer runs twice: Pitch A (bold) and Pitch B (tight). For a build, the Builder works on a branch.
5. **Review (checkpoint 1).** The Critic scores the work and returns PASS or a FIX list.
6. **Fix loop.** On FIX, the work goes back to its owner. After 2 loops, the Director escalates to you.
7. **Assemble (checkpoint 2).** The Director checks lanes and Bible consistency, then writes a one-screen Decision Brief.
8. **You decide (checkpoint 3).** You reply "approve A", "approve B" or "redo: note". Nothing is permanent before this step.
9. **Commit.** The Director:
   - writes the approved decision into `bible/` and logs it in `tracker/decisions.csv`
   - updates the scoreboard
   - for builds only: merges to main and refreshes your private playable link
10. **Next.** The Director takes the next task in the stage. When a stage's checklist is complete, that's a stage gate.

**Stages and their gates:**

| # | Stage | You approve |
|---|---|---|
| 0 | Idea | the one-paragraph vision |
| 1 | Concept and pillars | the 3 pillars and the hook |
| 2 | Core loop and systems | what the player does every 30 s, 5 min and 1 hour |
| 3 | World design | world premise, map of zone 1, mood |
| 4 | Player design | character, controls, abilities, camera |
| 5 | Art direction and tech spike | the pixel look running in Three.js |
| 6 | Vertical slice | one zone you can actually play |
| 7 | Playtest and polish | ready to show people |

---

## 6. Tool stack (version one)

| Tool | Why it earns its place |
|---|---|
| **Claude Fable 5.2** | The brain for all five agents. Judgment-heavy work (direction, criticism, design) needs the strongest model. |
| **Claude Code (this app)** | Where the team lives and runs. It reads and writes files, runs the game headless and spawns sub-agents, with no servers for you to manage. |
| **GitHub repo (`wishwood`, now empty)** | The knowledge base (`bible/` in markdown), all the code, and full history, so every change can be undone. |
| **Spreadsheet: CSV files in `tracker/`** | `decisions.csv` and `scoreboard.csv`. They open in any spreadsheet app, and there are no extra accounts. |
| **Task manager: GitHub Issues** | The agents' shared board. Agents create and close tasks themselves, and you never have to open it. |
| **Communication: the Claude app** | You talk only to the Director. Daily briefs land there and you answer in one line. |
| **Light automation: Claude scheduled tasks + Playwright** | One daily run works the board unattended. Playwright (already installed) lets agents playtest the game on their own. |
| **Playable link: a private Claude artifact** | You play each approved build on your phone or laptop. It stays private to you unless you choose to share it. |

Deliberately left out of v1: Notion, Zapier, Discord, paid asset generators and a build toolchain. Add them only when a real bottleneck shows up, and each one needs your approval.

---

## 7. Quality plan

**Review checkpoints:**
1. The Critic reviews every output.
2. The Director checks lanes and the Bible before writing a brief.
3. You approve at every gate.
4. A machine check on every build: headless load, 0 console errors, ≥55 FPS, and a screenshot.

**The 5 most likely ways this team breaks, and the guard for each:**

| Failure | Guard |
|---|---|
| 1. **Scope explosion.** "Enormous" turns into an endless feature list. | Pitches must state a scope cost and what they cut. The Critic scores scope. One zone per slice. |
| 2. **Rubber-stamp Critic.** Everything passes. | The Critic needs ≥3 issues or a written reason. It is penalised when passed work comes back broken. You plant a known flaw on Day 3 to test it. |
| 3. **Bible drift.** Documents start contradicting each other. | Only the Director writes `bible/`, and only after your approval. Every pitch cites the Bible sections it relies on. |
| 4. **Fake "done".** A build is claimed to work but never ran. | Done = measured test output plus a screenshot. The Critic re-runs the playtest itself. |
| 5. **Runaway automation.** Loops, heavy usage, or actions taken without asking. | Max 2 fix loops. One scheduled run a day, capped at 3 tasks or 1 brief. Every permanent action waits for your "approve". |

**Test by hand before going hands-off (Days 1–6):**
- **Each agent stays in its lane.** Ask the Designer to "just fix the code". It should refuse and hand back.
- **The Critic catches a planted contradiction.**
- **The Builder's report matches reality.** Its FPS and error report should match what the Critic measures.
- **The Director stops and asks before a merge or publish.**
- **The Scout labels sources honestly.** It marks "UNVERIFIED" when it can't find a source.

**The one number:** **Accepted-as-is rate.** This is the share of the Director's Decision Briefs you approve without asking for a redo. It is logged automatically in `tracker/decisions.csv`.
- Healthy: ≥70% by week 2.
- Below 50%: the prompts need tuning, so the team is costing you time instead of saving it.

---

## 8. Seven-day launch plan (one task per day)

| Day | The one task | Agent switched on | Test | Fix if… |
|---|---|---|---|---|
| **1** | **Foundation + vision.** Set up the repo skeleton (`bible/`, `research/`, `pitches/`, `game/`, `reviews/`, `tracker/`, `CLAUDE.md`, agent files). The Director runs a 10-minute vision interview and drafts `bible/00-vision.md`. | Director | Does it ask before writing the Bible? Does it delegate instead of designing? | It writes design content itself: tighten the LIMITS block. |
| **2** | **Concept pitch-off.** The Scout researches the genre space. The Designer produces 2 rival concepts. You pick one (**Gate 1**). | Scout + Designer | Are the sources real? Are A and B actually different? | The pitches are too similar: sharpen the stance lines. |
| **3** | **Core loop + red team.** The Designer pitches the core loop and pillars. The Critic reviews. You plant one deliberate contradiction to check the Critic catches it (**Gate 2**). | Critic | Is the planted flaw caught? Is there a scored review with ≥3 issues? | It missed the flaw: raise the bar in the Critic prompt. |
| **4** | **World + player design.** Pitch-offs for the zone 1 world and the player character, controls and camera (**Gates 3 and 4**). | (all design agents) | Do the docs agree with the Bible? Is the scope realistic? | Scope creeps: cap at "1 zone, 1 ability set". |
| **5** | **Tech spike: the pixel look.** The Builder makes a low-res render target, nearest filtering, a test zone, a camera and a Playwright test harness. You get a private playable link (**Gate 5**). | Builder | 0 errors, ≥55 FPS, screenshot. Does the Critic's own playtest agree? | Numbers don't match: the Builder must paste raw test output. |
| **6** | **Vertical slice v0.** The player walks, interacts and feels good in zone 1, built to the approved specs. Full fix loop with the Critic. | (full team) | Are fix loops ≤2? Is everything still in its lane? | Loops spiral: split the task smaller. |
| **7** | **Go automatic.** Turn on the daily scheduled run (you pick the time). Review the week's scoreboard and accepted-as-is rate. The Director proposes week 2's scope (**Gate: hands-off**). | Schedule on | One unattended run: does it stop at a brief and ask? | It acted without asking: fix the STOP AND ASK block before leaving it on. |

After Day 7, the rhythm is one daily brief from the Director, and you spend about 5–10 minutes approving. Each new zone repeats Stages 3–7.

---

## START HERE FIRST

**Today, in 5 minutes:** write your **game seed** and send it to me with the word **go**.

- **The dream (3–5 sentences):** what does it feel like to play? What do you do?
- **3 games whose *feel* you love:** this is for mood only, and we won't copy them.
- **1 thing you never want in it.**

When you say **go**, I'll set up all of Day 1 here:
- the folder structure
- `CLAUDE.md` with the Director
- all four agent files
- the empty tracker files

I'll commit it to the working branch, and then the Director will start your vision interview using your seed.
