# Evidence Pack — T7 · Phones from day one: controls and performance

Author: Scout · Date: 2026-12-05 · Status: ready-for-review
Builds on: `research/T1-tech.md` (desktop-focused tech pack). Things T1 already covers (chunk
streaming, floating origin, the 100–200 draw-call low-end figure, instancing, texture memory maths,
pixel shimmer) are not repeated here. This pack adds only what changes when phones are a target
(owner decision 10).

> **How this was researched.** Web search, plus page fetches where the network allowed them.
> **Only `developer.apple.com` could be fetched.** These hosts were **blocked by this session's
> network settings**: gamedeveloper.com, ea.com, developer.playcanvas.com, bugs.webkit.org,
> caniuse.com, en.uesp.net, support.google.com, w3.org, web.dev. threejs.org and
> discourse.threejs.org were not retried (blocked in T1). Claims from blocked hosts rest on search
> excerpts. They are still linked so the Critic or the owner can check them. Every claim tagged
> **[read]** was checked against the page itself. Every claim tagged **[excerpt]** rests on a search
> excerpt. **UNVERIFIED** means I found no source. **(my inference)** marks my own reasoning.
> No numbers below are mine unless marked.

## Question
What does supporting phones from day one mean for a first-person, open-world, pixel-art Three.js
browser game, for controls and for performance, and what should we design around?

---

## Finding 1: Phone FPS controls have a settled pattern (left stick to move, drag the right side to look). Expect fewer buttons, aim help, and settings players can change.

**Claim.**
- **Layout.** The usual pattern is a virtual stick at the bottom left for movement, with a swipe
  anywhere else on the screen to look. Giant Bomb credits an early iPhone FPS with popularising it
  [excerpt]. Microsoft's touch-layout guide for game streaming recommends an *absolute* (non-relative)
  left stick for games where you control a character, and explains that "relative" means the stick
  measures movement from where the touch began [excerpt].
- **Portrait vs landscape.** In a first-person mobile RPG, a guide reports that portrait mode moves
  only by tap-to-move (no stick). Landscape mode offers tap-to-move or a *floating* stick on the left
  side [excerpt, TouchArcade 2019]. A review says tap-to-move suits players who want to play
  one-handed [excerpt, TapSmart].
- **Why players struggle, and what helps.** A two-part Game Developer series (2016) says touch input
  and small screens make the learning curve of FPS games, which already demand precision and speed,
  "even steeper". It says aim assist and auto-shoot reduce the burden of tracking targets, that no
  single scheme suits everyone, and (part 2) that developers rely on extensive control settings
  [excerpt].
- **Fewer on-screen controls.** Apple's game-controls guidelines recommend replacing on-screen
  controls that cover the game with in-game gestures where possible, and showing controls only when
  the context needs them [excerpt]. (I fetched the page, but its text did not come through, so this
  is still an excerpt.)
- **Tilt or gyro look** can supplement touch. A York University study found tilt control comparable
  to touch in a shooter, as a supplement rather than a replacement [excerpt]. On iOS, motion sensors
  need `DeviceOrientationEvent.requestPermission()`, called from a user gesture over HTTPS (MDN)
  [excerpt].
- **Touch target size.** Apple: at least 44×44 points. Google/Material: 48×48 dp, or 7–10 mm
  physical [excerpt, several secondary sources. Primary pages not fetched].
- **Controllers on phones.** caniuse lists the Gamepad API as supported in Safari on iOS. WebKit bug
  reports note gaps: some buttons are missing, and the D-pad sometimes reads as axes [excerpt].
- **What players "tolerate".** I found no study that measures tolerance directly (**UNVERIFIED**).
  The evidence above shows what shipped games *do*, not what players rate.

**Sources.**
- Giant Bomb, Virtual Joystick: https://giantbomb.com/wiki/Concepts/Virtual_Joystick
- Microsoft GDK, touch layout designer's guide: https://learn.microsoft.com/en-us/gaming/gdk/docs/features/common/game-streaming/building-touch-layouts/game-streaming-tak-designers-guide
- TouchArcade, Blades guide: https://toucharcade.com/2019/03/30/the-elder-scrolls-blades-guide-what-you-need-to-know-to-play-for-free/
- TapSmart review: https://www.tapsmart.com/games/role-playing/elder-scrolls-blades-epic-fantasy-series-goes-freemium/?amp=1
- Game Developer, "UX Deep Dive: Painful reality of building FPS experiences on mobile", part 1: https://www.gamedeveloper.com/game-platforms/ux-deep-dive-painful-reality-of-building-fps-experiences-on-mobile-part-1 ; part 2: https://www.gamedeveloper.com/business/ux-deep-dive-painful-reality-of-building-fps-experiences-on-mobile-part-2
- Apple HIG, Game controls: https://developer.apple.com/design/human-interface-guidelines/game-controls
- York University tilt-vs-touch study: https://www.yorku.ca/mack/ec2017.html
- MDN, DeviceOrientationEvent.requestPermission(): https://developer.mozilla.org/en-US/docs/Web/API/DeviceOrientationEvent/requestPermission_static
- Google, Touch target size: https://support.google.com/accessibility/android/answer/7101858
- NN/g, Touch target size: https://www.nngroup.com/articles/touch-target-size/
- caniuse, Gamepad API: https://caniuse.com/gamepad
- WebKit bug 212933 (controller mapping gaps): https://bugs.webkit.org/show_bug.cgi?id=212933

**What it means for us.** Walking and looking on a phone is a solved pattern: a left stick plus
dragging on the right half. The harder part is that **every extra verb costs screen space and thumb
reach**. Each action the design adds (attack, block, dodge, interact, use item, jump, sprint) has to
fit into the space one right thumb can reach. Optional gyro look and controller support are cheap
extras. Expect players to want sensitivity and layout settings (my inference).

---

## Finding 2: Deliberate melee with stamina and dodge has shipped on touch, but only with gestures and a very small button budget

**Claim.**
- **A first-person melee game on phones.** In a first-person mobile RPG built for phones, players
  **attack by holding a finger on the screen until a ring fills, then releasing**. This makes timing
  the core skill [excerpt, gamepressure guide]. A preview says a swipe changes the angle of the
  strike [excerpt, Massively OP]. **Block** is an on-screen shield icon that you hold. A well-timed
  high block stuns the attacker. **Dodge** is a special ability, not a free button. Turning is a
  left/right swipe [excerpt]. Its fights are mostly one-on-one (Wikipedia, excerpt).
- **Dodge as a gesture.** A mobile action game reviewed well by TouchArcade (4.5 stars) makes the
  dodge roll a **swipe**. A commenter says swipe gestures beat an emulated analog stick [excerpt].
- **Button budget.** A review of a mobile spin-off of a console action series notes a dodge that
  turns into an attack, "because you can't squeeze that many buttons onto a touch screen" [excerpt].
- **Fingers on the screen.** One player reports being unable to dodge every attack when their
  finger is on the screen "80% of the time" [excerpt]. In other words, holding to attack or block
  competes with the thumb you need for dodging.
- **Prompts near the action.** A design write-up for a mobile melee game argues that buttons at the
  bottom of the screen sit away from the action and from the player's focus. It shows the place to
  tap on screen as part of the action itself [excerpt, Game Developer].
- **Auto-lock / soft targeting** reduces aiming work on touch (Finding 1). A console guide warns that
  automatic lock-on in group melee makes it hard to pick the enemy you want [excerpt, loose analogy
  only].

**Sources.**
- Gamepressure, Blades combat basics: https://www.gamepressure.com/the-elder-scrolls-blades/combat-basics/zdc4db
- Massively OP, PAX West 2018 preview: https://massivelyop.com/2018/09/07/pax-west-2018-every-mobile-game-should-play-like-elder-scrolls-blades/
- Wikipedia, The Elder Scrolls: Blades: https://wikipedia.com/wiki/The_Elder_Scrolls:_Blades
- TouchArcade, Bleak Sword review: https://toucharcade.com/2019/11/01/apple-arcade-bleak-sword-review/
- Kotaku, Bleak Sword: https://kotaku.com/bleak-sword-does-action-better-than-a-mobile-game-shoul-1838457507
- SI Videogames, DMC mobile: https://videogames.si.com/features/devil-may-cry-mobile-games-fun
- Game Developer, Warhammer 40,000: Freeblade touch design: https://www.gamedeveloper.com/design/warhammer-40-000-freeblade-touching-the-grim-dark-future
- gamedev.net, designing touch combat: https://gamedev.net/blogs/entry/607-designing-touch-combat-without-overloading-the-pla/

(Shipped games are named only as evidence of mechanics. Nothing from them is to be copied.)

**What it means for us.** Owner decision 3 (deliberate melee, stamina, dodge, timing) **is
compatible with touch, but on touch it shrinks to about 3–4 verbs**, such as attack, block/guard,
dodge, and one contextual action (my inference from the button-budget evidence). Hold, release and
swipe gestures carry timing better than many buttons. Some kind of soft target-lock on touch looks
close to required. Free movement *while* fighting and holding a block at the same time is the
weakest point on touch. Boss move sets should be readable with that limited set of verbs.

---

## Finding 3: The phone budget is set by heat and fill rate, not peak speed. WebGPU now ships on iOS 26+, but WebGL 2 stays the baseline.

**Claim.**
- **Draw calls.** T1 gave 100–200 for low-end mobile (PlayCanvas). Additional sources: an Android 3D
  SDK guide says fewer than 100 per frame on mobile [excerpt]. One Three.js write-up reports going
  from 387 to 42 draw calls, with mobile FPS rising from about 10 to about 30 (device not stated,
  anecdotal) [excerpt]. A vendor test on an iPhone 16 showed 309 render calls and about 700k
  triangles, described as "heavy" [excerpt]. No official Three.js budget exists (**UNVERIFIED**).
- **Heat (thermal throttling).** Phones slow down after sustained load. An arXiv study measured one
  game dropping from 35 to 23 FPS (−34%) under throttling, with temperatures diverging after about
  80 s [excerpt]. A GSMArena test found most flagships lost frames or lowered quality once hot, and
  only two held performance for an hour [excerpt, 2019]. Android case studies: one studio scaled
  **resolution by thermal state** to steady an FPS that swung between about 40 and 56. Another
  **lowered its target frame rate** when temperature rose quickly [excerpt].
- **Browser has no thermal signal (UNVERIFIED).** I found no cross-browser web API that reports
  thermal state. The browser equivalent is to watch frame time and lower the render scale (my
  inference). A Three.js forum thread discusses changing pixel ratio from measured FPS [excerpt].
- **Fragment-bound vs other limits.** Arm says to find out whether a frame is CPU-, vertex- or
  fragment-bound before optimising. Lowering the resolution helps the fragment-bound case most, and
  helps a CPU-bound case mainly in battery, not frame rate [excerpt].
- **WebGPU on iPhone.** Several sources report that WebGPU shipped in Safari 26 on iOS/iPadOS 26
  (released 15 Sep 2025), with `navigator.gpu` only on iOS 26 or later [excerpt]. There is an early
  WebGPU canvas flicker bug report on iOS 26.0.1 [excerpt]. Older iPhones that cannot run iOS 26
  have WebGL only (my inference from the version requirement).

**Sources.**
- SceneView performance guide: https://sceneview.github.io/performance
- Hyperyond blog (387→42 draw calls): https://hyperyond-website.pages.dev/blog/webgl-performance-optimization-2025
- Soft8Soft (iPhone 16 example): https://www.soft8soft.com/?p=84978
- arXiv 1904.09814, power and thermal analysis of mobile platforms: https://arxiv.org/pdf/1904.09814
- GSMArena throttling test: https://www.gsmarena.com/gaming_phones_throttling_performance-review-1957p4.php
- Android developers, Netmarble ADPF case study: https://developer.android.com/stories/games/netmarble-got-adpf
- Samsung developers, Call of Duty Mobile thermal blog: https://developer.samsung.com/galaxy-gamedev/gamedev-blog/cod.html
- Three.js forum, changing pixelRatio based on FPS: https://discourse.threejs.org/t/changing-pixelratio-based-on-fps-good-or-bad-idea/34563
- Arm, ASR introduction (bottleneck types): https://developer.arm.com/community/arm-community-blogs/b/mobile-graphics-and-gaming-blog/posts/introducing-arm-accuracy-super-resolution
- Arm, GPU Best Practices guide (PDF): https://documentation-service.arm.com/static/67a62b17091bfc3e0a947695
- Apple, Safari 26 release notes: https://developer.apple.com/documentation/safari-release-notes/safari-26-release-notes
- web.dev, WebGPU supported in major browsers: https://web.dev/blog/webgpu-supported-major-browsers
- WebKit bug 301627 (WebGPU flicker iOS 26.0.1): https://bugs.webkit.org/show_bug.cgi?id=301627

**What it means for us.** Budget for the phone **after 10+ minutes of play, not the first minute**.
Hours-long exploration sessions (vision) are exactly the case where throttling bites. Build a
**dynamic quality knob** (render scale, view distance, scenery density) driven by frame time, from
the first prototype. Target WebGL 2 as the floor. Treat WebGPU as an optional faster path, not a
requirement. Real budgets still have to be measured on a real mid-range phone.

---

## Finding 4: The low-res pixel target is the phone's best friend for fill rate, but phone browsers break several desktop FPS assumptions

**Claim.**
- **Fill rate.** Phone screens have high device pixel ratios. A common Three.js tip caps pixel ratio
  at 2 (some use 1.5). Going from DPR 3 to 2 cuts fragment work by about 56% ((2/3)² ≈ 0.44, my
  arithmetic) [excerpt]. A forum user saw about 40 fps on iOS with a *single mesh* at the full device
  pixel ratio [excerpt]. The Three.js manual says a heavy app will probably want a capped resolution
  [excerpt].
- **Pixel look = fixed small render target.** (my inference) If the game renders at a fixed low
  resolution and upscales with nearest filtering (T1, Finding 3), shading cost no longer depends on
  the phone's DPR. Only the final upscale pass touches every screen pixel. On a fragment-bound phone
  this is the single biggest saving available, and it comes with the art style. Pitfall
  (**UNVERIFIED**, no source found): non-integer upscale factors make some "pixels" wider than
  others. Phone aspect ratios vary widely, so the render size must be chosen per screen.
- **No pointer lock on iOS.** caniuse marks the Pointer Lock API unsupported on Safari for iOS
  through 26.x, and a WebKit bug (2024) says it is not supported on iOS or iPadOS [excerpt]. Mouse-
  look code must therefore have a separate touch path. It cannot simply be "ported".
- **No element fullscreen on iPhone.** On the Apple developer forum (Dec 2024), a developer reports
  fullscreen "works on all devices and browsers apart from on iPhone". The Apple Frameworks Engineer
  replied, "There's no supported way for you to do this with the APIs currently available" [read].
  Fullscreen works on iPad [excerpt]. A WebKit comment says nothing changed in the Safari 27 beta
  notes [excerpt].
- **Orientation lock is unreliable.** caniuse pages disagree. A WebKit bug says `lock()` only works
  in fullscreen, which the iPhone lacks [excerpt]. Assume portrait/landscape cannot be forced on
  iPhone (my inference).
- **Resize churn.** The Safari address bar grows and shrinks while scrolling, which changes the
  viewport height and moves canvases [excerpt]. Resizing a WebGL canvas on iOS has been linked to
  memory growth and jetsam kills (see Finding 5) [excerpt].
- **Browser gestures.** Safari ignores the viewport tag's zoom-blocking flags since iOS 10 (WebKit).
  `touch-action: none` on the canvas covers pinch and double-tap. The edge-swipe "back" gesture has no
  reliable fix in a Safari tab [excerpt]. "Add to Home Screen" web apps behave differently (excerpt).

**Sources.**
- Salivity, Three.js limit device pixel ratio: https://salivity.github.io/three.js/article/three-js-mobile-performance-limit-device-pixel-ratio
- Three.js forum, low FPS on iOS with full devicePixelRatio: https://discourse.threejs.org/t/low-fps-on-ios-mobile-with-pixel-ration-set-as-window-devicepixelratio/4963
- Three.js manual, Responsive design: https://threejs.org/manual/en/responsive
- caniuse, Pointer Lock: https://caniuse.com/pointerlock
- WebKit bug 272168 (Pointer Lock not on iOS): https://lists.webkit.org/pipermail/webkit-unassigned/2024-April/1158537.html
- Apple developer forum, "Fullscreen API… missing on iPhone": https://developer.apple.com/forums/thread/770080
- Apple developer forum, Fullscreen on non-video element: https://developer.apple.com/forums/thread/133248
- caniuse, Screen orientation lock: https://caniuse.com/mdn-api_screenorientation_lock
- WebKit bug 257695 (orientation lock): https://bugs.webkit.org/show_bug.cgi?id=257695
- WebKit bug 266835 (dvh / address bar): https://bugs.webkit.org/show_bug.cgi?id=266835
- Three.js forum, canvas jumps when the address bar hides: https://discourse.threejs.org/t/three-js-canvas-jumps-on-mobile-when-address-bar-hides-shows-100vh-issue/87435
- WebKit blog, New interaction behaviours in iOS 10: https://webkit.org/?p=7367
- MDN, touch-action: https://developer.mozilla.org/Web/CSS/touch-action
- W3C thread on edge-swipe back: https://lists.w3.org/Archives/Public/public-css-archive/2021Mar/0867.html

**What it means for us.** The pixel-art choice is a real performance asset on phones. Design the
**phone experience as "landscape, inside a browser tab, with browser bars visible"**, because
fullscreen and orientation lock cannot be relied on for iPhone. The HUD and touch controls must fit
inside a changing safe area. Pointer lock is desktop-only, so input must be built as two front ends
(mouse/keyboard and touch) driving one set of game actions.

---

## Finding 5: iOS kills a tab that uses too much memory, with no fixed limit and no reliable warning. Streaming must be memory-first, and the first load must be small.

**Claim.**
- **The memory limit is not a fixed number and cannot be raised.** An Apple Frameworks Engineer,
  answering about WKWebView: "It is not possible to increase the limit." and "'The memory limit' is
  not a set number. It depends on things like total device RAM, current system load, etc. You
  *should* get a memory pressure warning as you approach/surpass the limit, though." A later poster
  in the same thread reports crashes with **no** warning [read]. (The thread is about WKWebView, not
  Safari itself.)
- **Reported ranges.** WebKit bug reports describe Safari allowing about 1.5 GB on an iPhone 12 Pro
  and about 3 GB on iPhone 15 Pro models, with the limit falling over time as other processes add
  memory pressure [excerpt]. One Three.js developer reports a reload part-way through loading a
  "light" scene [read, Apple forum 741624, no replies].
- **What happens.** The tab is killed by iOS (jetsam) and Safari reloads it, sometimes in a loop.
  "Total canvas memory use exceeds the maximum limit" is a separate canvas limit. Resizing canvases
  has repeatedly been reported as a trigger [excerpt].
- **WebGL context loss.** Backgrounding Safari or locking the phone can lose the WebGL context
  (iOS 16.7/17 reports). The Khronos spec requires `preventDefault()` on `webglcontextlost` for the
  context to be restorable [excerpt].
- **First download.** Poki's 2019 analysis of 174 *desktop* web games found that a 10 MB initial
  download already corresponded to about 80% conversion-to-play in the US, and lost almost half of
  players in some countries [excerpt]. Facebook Instant Games recommends an initial bundle under
  5 MB (ideal under 3 MB) and under 5 s to play on 3G [excerpt]. No mobile-specific study was found
  (**UNVERIFIED** for phones).

**Sources.**
- Apple developer forum, WKWebView memory limit (Frameworks Engineer answer): https://developer.apple.com/forums/thread/133449
- Apple developer forum, browser memory limit on iOS (three.js reload): https://developer.apple.com/forums/thread/741624
- Apple developer forum, inconsistent memory in Safari on iPhone 12 Pro: https://developer.apple.com/forums/thread/761666
- WebKit bug 300782 (jetsam on iPhone 17 Pro): https://bugs.webkit.org/show_bug.cgi?id=300782
- WebKit bug 195325 (canvas memory limit): https://bugs.webkit.org/show_bug.cgi?id=195325
- Apple developer forum, canvas resize memory leak: https://developer.apple.com/forums/thread/668999
- Apple developer forum, WebGL context lost on backgrounding: https://developer.apple.com/forums/thread/737042
- Khronos, WEBGL_lose_context: https://registry.khronos.org/webgl/extensions/WEBGL_lose_context
- W3C Games Workshop 2018, "Size Matters" (Poki): https://www.w3.org/2018/12/games-workshop/papers/size-matters.html
- Facebook Instant Games, game performance: https://developers.facebook.com/docs/games/build/instant-games/game-performance

**What it means for us.** On phones, "huge world" is limited by **how much is resident at once**,
not by how big the world is. The chunk streamer (T1) must **unload as aggressively as it loads**,
under a fixed memory ceiling chosen on the weakest target phone. Deep interiors as separate scenes
(T1, Finding 4) help, because the outdoors can be dropped while inside. Small pixel-art textures
are a big advantage here. **Save progress often and automatically**, because iOS can kill and
reload the tab at any time (backgrounding, a phone call, memory pressure). A long session lost to a
silent reload would be the worst possible phone bug for an hours-long exploration game. Keep the
first download small and stream the rest.

---

## Risks
1. **Source depth.** Most hosts were blocked (list at top). Only developer.apple.com could be read,
   so most claims rest on search excerpts. The control-scheme evidence comes from reviews, guides and
   a 2016 blog series, not controlled studies.
2. **Touch melee vs desktop melee.** Designing for one combat feel on two input types risks a combat
   that is either too simple on desktop or too hard on touch. No source shows a game solving both
   with a *first-person, free-movement* melee boss fight on touch (**UNVERIFIED**, none found).
3. **Throttling over long sessions.** Hours of play is the worst case for phone heat and battery.
   No browser API reports thermal state (UNVERIFIED), so adaptation has to be reactive.
4. **iOS memory is a moving target.** The limit changes with device, iOS version and other apps.
   Budgets set on one phone may still crash on another. Reload loops are reported with no confirmed fix.
5. **iPhone browser restrictions** (no fullscreen, no pointer lock, no reliable orientation lock,
   edge-swipe back) could change in a future Safari, or not. Feature-detect, never assume.
6. **Budgets are still anecdotal.** Draw-call and triangle numbers vary a lot by source (Finding 3).
   The only reliable budget is one measured on a real target phone during the Stage 5 tech spike.

## So what (for the Designer)
Phones shrink combat to about 3–4 gesture-friendly verbs with soft targeting, and cap how much world
can be in memory at once. Pitch a combat and world that still shine within those limits. The
pixel-art low-res look is our biggest phone performance asset.

---

```
HANDOFF
task:     #7 Evidence Pack — phones from day one: controls and performance
from:     Scout  ->  to: Designer + Director
status:   ready-for-review
files:    research/T7-phones.md
summary:  Touch = left stick + drag-look; melee works on touch only with ~3-4 gesture verbs + soft lock.
          Phones are limited by heat (budget for minute 10+), fill rate (pixel low-res target helps a lot)
          and iOS tab memory kills (no fixed limit) -> stream with a memory ceiling, autosave often.
evidence: ~50 source links inline. Only developer.apple.com fetchable; gamedeveloper.com, ea.com,
          playcanvas, bugs.webkit.org, caniuse, uesp, support.google.com, w3.org, web.dev blocked
          (claims marked [excerpt]). Apple engineer quotes on memory limit and fullscreen read directly.
open:     (1) Which phones are the minimum target (e.g. oldest iPhone / a mid-range Android)? Budgets
              need one real device to measure on.
          (2) Is landscape-only on phones acceptable (portrait not supported)?
          (3) Allow the blocked hosts in network settings if word-for-word source checks are wanted.
```
