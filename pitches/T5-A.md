# PITCH A · T5 Premise · "Landtender"
Designer (Pitch A: bold, stance CARETAKER) · 2026-12-05 · ready-for-review · Title originality UNVERIFIED (name search needs owner approval).

**Premise (2 sentences).** Ten giant creatures who have always looked after this land have fallen sick with a fever, and their restless dreams spill across it as monsters. You are the small new caretaker from the hearth-house in the middle valley, and you walk out to find each one where it crawled away to sleep, and break its fever in a fight.

**Hook.** Every boss you beat wakes up, gets well and goes back to work, so the world gains a giant every time you win.

- **The player:** a young, nameless, voiceless caretaker. You start with a walking staff and the hearth-house, nothing else. All later power is found gear (OD2).
- **Why the world is alive:** the Great Tenders' old work still runs. Rivers they dug and flocks that follow their paths are still there. Each region has its own wildlife (it cannot be attacked and it sleeps at night). The monsters are **frets**: fever-dream copies of the region's own creatures, made of its material (hail, salt, ash). Beaten frets burst into that material, never gore. There are more frets at night, because night is when dreams roam. The hearth is home, so frets stay away from it, and the fever burns hotter the older the Tender is. That is why **danger grows with distance from home**.
- **The 10 bosses (Great Tenders):** a hill-sized heron, a moth that carries the night, a tortoise whose shell holds a ruined village, a musk-ox, an eel that keeps the river running, a mole the size of a ridge, a lantern-jelly in the sky, a salt crab, a stag made of ember, and a sow under a hill of moss. **Why fighting is kind:** a sick animal hides in the deepest den it can find. That is why each lair is at the bottom of its region's deep interior (NN4, NN6). The fever can't be soothed away; it has to break. They never die. They have fixed stats (OD8).
- **What changes when a boss falls (never emptier):** (1) the woken Tender now **walks the overworld** on a slow loop and can be seen from hilltops, giving the region a moving landmark. (2) The fever weather becomes a *new* kind weather, not "normal" (endless hail becomes slow snow with aurora nights). (3) One new wildlife species shows up in the region. (4) Fret density in the overworld halves, and the interiors stay as they are (NN7). (5) A small living thing from that region (a bird, a glowing plant) moves into your hearth garden. Home fills up with ten regions' worth of life, with no UI.
- **Example:** *The Rimefold*: frozen terraces, blue-white with amber light. You hear ice creaking and a far-off lowing. Snow hares live there, and hail-hound frets that shatter into snowflakes. The deep interior is an ice warren behind a frozen waterfall. **Boss: Old Woolback**, a musk-ox the size of a barn. Its fever makes it charge blindly and stamp rings of ice, and you dodge them on timing (OD3). Once it wakes, it grazes the high terraces at dawn and the hares follow its tracks.

**Plays:** hilltop, then you spot a strange weather column, walk, hares scatter, a fret pack at dusk, a cave, a better blade three floors down, you find the sleeping giant, you lose, you come back geared, you win, and you watch it climb out into the light.
**Pillars:** vision NN2/NN4/NN6/NN7, OD1-3, OD8, and the dead-world anti-goal. **NEW PILLAR?** "Every win adds life to the world, never subtracts it."
**Cuts:** no taming or befriending minigame (the fight *is* the cure), no NPC villagers or dialogue, no "% restored" meter, no killing wildlife.
**Scope: L.** That is 10 bosses plus 10 calm overworld versions (the same model with a new animation set and a path loop).
**First prototype:** one region. You walk from the hearth, fight one fret, then flip `feverBroken`. The weather swaps, a new species spawns, and the Tender walks a loop. Test: do playtesters say the after-shot feels "more alive" than the before-shot?

```
HANDOFF
task:     #5 Premise pitch (Caretaker stance)
from:     Designer (Pitch A)  ->  to: Critic
status:   ready-for-review
files:    pitches/T5-A.md
summary:  "Landtender": 10 giant caretaker creatures are fever-sick; you break each fever in a boss fight in its deepest den.
          Each win ADDS life: the woken giant roams the overworld, kind weather, a new species, a gift to the hearth garden.
          Danger = distance from the hearth; frets (dream-monsters) cover NN7, and there are more of them at night.
evidence: bible/00-vision.md NN2/4/6/7, OD1-3, OD8, anti-goals; reviews/T4-concept.md B-4 (dead-world fix), A-3/B-5 (enemy roster).
open:     (1) Check the trope: "sick or corrupted guardian, cured by fighting" is a familiar genre pattern; is ours different enough?
          (2) Roaming woken giants: render and streaming cost on the T1 tech plan is unknown; they appear only AFTER a win, so they can't reveal a lair (NN4).
          (3) Halving overworld frets after a win: is that still "enemies throughout" (NN7)?
          (4) Owner: approve a title name search before any public use.
```
