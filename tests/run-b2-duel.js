// B2 duel test: serves game/, drives ?scene=duel in headless Chromium on desktop (mouse + keyboard,
// real pointer lock) and phone landscape (CDP touch on the real buttons), prints a raw JSON report
// and saves screenshots to tests/out/duel-*.png.
//   node tests/run-b2-duel.js
// Debug hooks (?debug=1) are used only to SET UP situations (place the player, force a move, set
// the giant's HP). Every verb under test goes through the real input path.
// NOTE: headless Chromium renders WebGL in SOFTWARE (SwiftShader). FPS here is measured-in-headless
// and is NOT representative of real desktops or phones.
const fs = require('fs');
const path = require('path');
const { chromium, devices } = require('playwright');
const { start } = require('./serve.js');

const OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function watch(page) {
  const log = { errors: [], warnings: [] };
  page.on('console', (m) => {
    if (m.type() === 'error') log.errors.push(m.text());
    else if (m.type() === 'warning') log.warnings.push(m.text());
  });
  page.on('pageerror', (e) => log.errors.push('pageerror: ' + e.message));
  page.on('requestfailed', (r) => log.errors.push('requestfailed: ' + r.url()));
  page.on('response', (r) => { if (r.status() >= 400) log.errors.push(`http ${r.status()}: ${r.url()}`); });
  return log;
}

const S = (page) => page.evaluate(() => window.__wishwood.getStats());
const D = (page, fn, arg) => page.evaluate(([f, a]) => window.__wishwood.duel[f](a), [fn, arg]);
const waitReady = (page) => page.waitForFunction(() => window.__wishwood && window.__wishwood.getStats().frames > 20, null, { timeout: 60000 });

function measureFps(page, ms) {
  return page.evaluate((ms) => new Promise((resolve) => {
    let n = 0; const t0 = performance.now(); let prev = t0; let worst = 0;
    function f(t) {
      n++; worst = Math.max(worst, t - prev); prev = t;
      if (t - t0 < ms) requestAnimationFrame(f);
      else resolve({ frames: n, seconds: +((t - t0) / 1000).toFixed(3), fps: +(n / ((t - t0) / 1000)).toFixed(1), worstFrameMs: +worst.toFixed(1) });
    }
    requestAnimationFrame(f);
  }), ms);
}

// Count frames in which game time did not advance (hit-stop), over `ms`.
function startFreezeProbe(page) {
  return page.evaluate(() => {
    const p = window.__freeze = { frozen: 0, frames: 0, maxHitstop: 0, run: true };
    let lastT = window.__wishwood.getStats().gameTime;
    (function f() {
      if (!p.run) return;
      const s = window.__wishwood.getStats();
      p.frames++;
      if (s.hitstop > 0) p.maxHitstop = Math.max(p.maxHitstop, s.hitstop);
      if (s.gameTime === lastT && !s.paused) p.frozen++;
      lastT = s.gameTime;
      requestAnimationFrame(f);
    })();
  });
}
const stopFreezeProbe = (page) => page.evaluate(() => { window.__freeze.run = false; return window.__freeze; });

// Sample the current tell: tell-bone height and angle from view centre while >= 0.5 s from impact.
function sampleTell(page) {
  return page.evaluate(() => {
    const d = window.__wishwood.duel;
    const b = d.tellBone(), c = d.camera(), tti = d.timeToImpact();
    if (!b || tti === null) return null;
    const fx = -Math.sin(c.yaw) * Math.cos(c.pitch), fy = Math.sin(c.pitch), fz = -Math.cos(c.yaw) * Math.cos(c.pitch);
    const dx = b.x - c.x, dy = b.y - c.y, dz = b.z - c.z, L = Math.hypot(dx, dy, dz);
    const ang = Math.acos(Math.max(-1, Math.min(1, (dx * fx + dy * fy + dz * fz) / L))) * 180 / Math.PI;
    return { part: b.part, y: +b.y.toFixed(3), angDeg: +ang.toFixed(2), dist: +Math.hypot(dx, dz).toFixed(2), tti: +tti.toFixed(3) };
  });
}

async function waitAttackDone(page, kind, sinceCount, timeoutMs = 8000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) {
    const ev = await D(page, 'events');
    const hit = ev.slice(sinceCount).find((e) => e.kind === kind);
    if (hit) return hit;
    await sleep(25);
  }
  return null;
}

// Watch a tell: sample the eye band until impact is < 0.5 s, then call `answer` when
// timeToImpact <= fireAt. Returns { samples, firedAtTti }.
async function runTell(page, fireAt, answer) {
  const samples = [];
  let firedAtTti = null;
  const t0 = Date.now();
  while (Date.now() - t0 < 6000) {
    const s = await sampleTell(page);
    const tti = await D(page, 'timeToImpact');
    if (s && s.tti >= 0.5) samples.push(s);
    if (tti === null) break;
    if (answer && firedAtTti === null && tti <= fireAt) { firedAtTti = +tti.toFixed(3); await answer(); }
    if (tti <= 0.0 && firedAtTti !== null) break;
    if (!answer && tti <= 0.05) break;
    await sleep(5);
  }
  return { samples, firedAtTti };
}

const bandOk = (samples) => samples.length > 0 && samples.every((s) => s.y >= 1.0 && s.y <= 2.2 && s.angDeg <= 25);
const summarize = (samples) => samples.length ? {
  n: samples.length, part: samples[0].part,
  yMin: Math.min(...samples.map((s) => s.y)), yMax: Math.max(...samples.map((s) => s.y)),
  angMaxDeg: Math.max(...samples.map((s) => s.angDeg)), dist: samples[0].dist,
} : { n: 0 };

// Put the player in front of an awake, idle giant with AI off.
async function setupFront(page, { dist = -0.9, health = 100, stamina = 100, sips } = {}) {
  await page.evaluate(([x, h, st, sips]) => {
    const d = window.__wishwood.duel;
    d.wakeGiant(); d.giantAI(false); d.placeGiant(4, 0, -Math.PI / 2);
    const o = { x, z: 0, health: h, stamina: st };
    if (sips !== undefined) o.sips = sips;
    d.setPlayer(o); d.faceGiant();
  }, [dist, health, stamina, sips]);
  await sleep(400);
}

// ---------------------------------------------------------------- verbs per front end
// Desktop: keyboard verbs are real key presses. Strike / heavy / guard are mouse buttons, which
// only work under pointer lock, and headless Chromium drops to ~2 fps while pointer-locked (same on
// the B1 scene; see report.notes). So the real mouse path is checked in a short locked section in
// runDesktop, and here the mouse verbs drive the same Input action layer the mouse handlers call.
function desktopVerbs(page) {
  const inp = (fn) => page.evaluate(fn);
  return {
    name: 'desktop',
    strike: async () => { await inp(() => window.__wishwood.input.strikeDown()); await sleep(60); await inp(() => window.__wishwood.input.strikeUp('test')); },
    heavy: async () => { await inp(() => window.__wishwood.input.strikeDown()); await sleep(650); await inp(() => window.__wishwood.input.strikeUp('test')); },
    guardDown: () => inp(() => window.__wishwood.input.emit('guard-start', 'test')),
    guardUp: () => inp(() => window.__wishwood.input.emit('guard-end', 'test')),
    dodge: () => page.keyboard.press('Space'),
    dodgeRight: async () => { await page.keyboard.down('KeyD'); await page.keyboard.press('Space'); await sleep(450); await page.keyboard.up('KeyD'); },
    sip: () => page.keyboard.press('KeyQ'),
    use: () => page.keyboard.press('KeyE'),
    pack: () => page.keyboard.press('Tab'),
    walkBack: async (ms) => { await page.keyboard.down('KeyS'); await sleep(ms); await page.keyboard.up('KeyS'); },
    afterLoad: async () => {},
  };
}

function phoneVerbs(page, cdp, B) {
  const active = new Map();
  const send = (type) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: [...active.values()].map((p) => ({ ...p, radiusX: 4, radiusY: 4, force: 1 })) });
  const down = async (id, x, y) => { active.set(id, { id, x, y }); await send('touchStart'); };
  const move = async (id, x, y) => { active.set(id, { id, x, y }); await send('touchMove'); };
  // CDP: touchEnd carries no points and ends them all; to lift one finger of several, send a
  // touchMove listing only the fingers still down.
  const up = async (id) => { active.delete(id); await send(active.size ? 'touchMove' : 'touchEnd'); };
  const tap = async (id, b, ms = 60) => { await down(id, b.cx, b.cy); await sleep(ms); await up(id); };
  return {
    name: 'phone',
    strike: () => tap(10, B.strike),
    heavy: () => tap(10, B.strike, 650),
    guardDown: () => down(11, B.guard.cx, B.guard.cy),
    guardUp: () => up(11),
    dodge: () => tap(12, B.dodge, 40),
    dodgeRight: async () => {
      const sx = 160, sy = B.dodge.cy - 40;
      await down(13, sx, sy); await move(13, sx + 45, sy); await sleep(30);
      await tap(12, B.dodge, 40); await sleep(420); await up(13);
    },
    sip: () => tap(14, B.sip),
    use: () => tap(15, B.use),
    pack: () => tap(16, B.pack),
    walkBack: async (ms) => { const sx = 160, sy = B.dodge.cy - 40; await down(13, sx, sy); await move(13, sx, sy + 50); await sleep(ms); await up(13); },
    afterLoad: async () => { await tap(20, { cx: 600, cy: 120 }); await sleep(200); }, // first touch brings the touch UI back
    down, move, up,
  };
}

// ---------------------------------------------------------------- the scripted duel checks
async function duelChecks(page, V, url, prefix, r) {
  r.trace = [];
  const trace = async (label) => { const s = await S(page); r.trace.push(`${label}: fps ${s.fps.toFixed(1)} t ${s.gameTime.toFixed(1)}`); };
  const shot = async (n) => { await trace('before shot ' + n); await page.screenshot({ path: path.join(OUT, `${prefix}-${n}.png`) }); await trace('after shot ' + n); };

  // --- Camp + Use (D-010) ---
  await page.evaluate(() => window.__wishwood.duel.setPlayer({ x: -38.6, z: 0, yaw: Math.PI / 2, health: 60, sips: 1 }));
  await sleep(300);
  let s = await S(page);
  r.camp = { useTarget: s.player.useTarget };
  r.checks.useTargetAtCampFire = s.player.useTarget === 'camp';
  await shot('camp');
  await V.use();
  await sleep(300);
  const kneelStarted = (await S(page)).player.kneeling;
  await page.waitForFunction(() => !window.__wishwood.getStats().player.kneeling, null, { timeout: 8000 }).catch(() => {});
  s = await S(page);
  r.camp.afterRest = { kneelStarted, health: s.player.health, sips: s.player.sips, sipCap: s.player.sipCap, log: (await D(page, 'log')).slice(-2) };
  r.checks.useRestsAtCamp = s.player.health === 100 && s.player.sips === 3;

  await trace('after camp');
  // --- Strikes reduce plates (flake every 5 % = 20 HP of 400) + hit-stop ---
  await setupFront(page);
  s = await S(page);
  r.strike = { lockBefore: s.player.lock && s.player.lock.id, distToSurface: +s.giant.distToSurface.toFixed(2) };
  await startFreezeProbe(page);
  const idle = () => page.waitForFunction(() => { const s = window.__wishwood.getStats(); return !s.player.acting && s.hitstop === 0; }, null, { timeout: 5000 });
  const st0 = (await S(page)).player.stats;
  await trace('before strikes');
  for (let i = 0; i < 10; i++) { await V.strike(); await sleep(80); await idle(); await sleep(450); }
  const fz = await stopFreezeProbe(page);
  s = await S(page);
  r.strike.after10 = { hp: s.giant.hp, flaked: s.giant.flaked, hits: s.player.stats.hits - st0.hits, whiffs: s.player.stats.whiffs - st0.whiffs, stamina: +s.player.stamina.toFixed(1) };
  r.strike.hitstop = { frozenFrames: fz.frozen, maxHitstopS: +fz.maxHitstop.toFixed(3), framesSampled: fz.frames };
  r.checks.softLockOnGiant = r.strike.lockBefore === 'chest';
  r.checks.strikesReducePlates = s.giant.hp === 300 && s.giant.flaked === 5 && r.strike.after10.hits === 10;
  r.checks.hitStopFreezesFrames = fz.frozen >= 10 && fz.maxHitstop > 0;
  await V.heavy();
  await sleep(300); await idle(); await sleep(700);
  s = await S(page);
  r.strike.afterHeavy = { hp: s.giant.hp, flaked: s.giant.flaked };
  r.checks.heavyDeals18 = s.giant.hp === 282 && s.giant.flaked === 5;
  await shot('flaked');

  // --- Guard: plate shed (guard-move) ---
  await setupFront(page);
  let n0 = (await D(page, 'events')).length;
  await D(page, 'forceMove', 'shed');
  await V.guardDown();
  const shedTell = await runTell(page, 0, null);
  await shot('shed-tell-guarding');
  let ev = await waitAttackDone(page, 'shed', n0);
  s = await S(page);
  await V.guardUp();
  r.guard = { shedGuarded: { result: ev && ev.result, health: s.player.health, stamina: +s.player.stamina.toFixed(1) }, shedTell: summarize(shedTell.samples) };
  r.checks.guardBlocksShed = !!ev && ev.result === 'guarded' && s.player.health === 100 && Math.abs(s.player.stamina - 80) < 0.5;
  r.checks.shedTellInEyeBand = bandOk(shedTell.samples);

  await setupFront(page);
  n0 = (await D(page, 'events')).length;
  await D(page, 'forceMove', 'shed');
  ev = await waitAttackDone(page, 'shed', n0);
  await sleep(100);
  s = await S(page);
  r.guard.shedUnguarded = { result: ev && ev.result, health: s.player.health };
  r.checks.unguardedShedHits40 = !!ev && ev.result === 'hit' && s.player.health === 60;
  r.checks.guardReducesDamage = r.checks.guardBlocksShed && r.checks.unguardedShedHits40;

  // Exactly one answer: guarding a dodge-move (rear-slam) breaks the guard, full damage.
  await setupFront(page);
  n0 = (await D(page, 'events')).length;
  await D(page, 'forceMove', 'slam');
  await V.guardDown();
  ev = await waitAttackDone(page, 'slam', n0);
  await V.guardUp();
  await sleep(100);
  s = await S(page);
  r.guard.slamGuarded = { result: ev && ev.result, health: s.player.health };
  r.checks.guardingDodgeMoveBreaks = !!ev && ev.result === 'guardbreak' && s.player.health === 60;

  // --- Dodge: i-frames through the rear-slam (backstep stays inside the strip, so only i-frames save) ---
  await setupFront(page);
  n0 = (await D(page, 'events')).length;
  await D(page, 'forceMove', 'slam');
  const slamTell = await runTell(page, 0.2, V.dodge);
  ev = await waitAttackDone(page, 'slam', n0);
  await sleep(100);
  s = await S(page);
  const sfx = await D(page, 'sfxLog');
  const tellSnd = sfx.filter((x) => x.name === 'tellSlam').pop();
  r.dodge = { slamIframes: { result: ev && ev.result, health: s.player.health, firedAtTti: slamTell.firedAtTti, dodges: s.player.stats.dodges },
    slamTell: summarize(slamTell.samples), slamSoundLeadS: tellSnd && ev ? +(ev.t - tellSnd.t).toFixed(3) : null };
  r.checks.dodgeIframesAvoidSlam = !!ev && ev.result === 'iframe' && s.player.health === 100;
  r.checks.slamTellInEyeBand = bandOk(slamTell.samples);
  r.checks.slamSoundLeadAtLeast05s = r.dodge.slamSoundLeadS !== null && r.dodge.slamSoundLeadS >= 0.5;
  await shot('slam-impact');

  // Control: same slam, no dodge = hit 40.
  await setupFront(page);
  n0 = (await D(page, 'events')).length;
  await D(page, 'forceMove', 'slam');
  await page.waitForTimeout(700);
  await shot('slam-tell');
  ev = await waitAttackDone(page, 'slam', n0);
  await sleep(100);
  s = await S(page);
  r.dodge.slamNoDodge = { result: ev && ev.result, health: s.player.health };
  r.checks.slamWithoutDodgeHits40 = !!ev && ev.result === 'hit' && s.player.health === 60;

  // Ring-roll from 7 m: side dodge toward the stick / D key.
  await setupFront(page, { dist: -3 });
  n0 = (await D(page, 'events')).length;
  await D(page, 'forceMove', 'roll');
  await sleep(500);
  await shot('roll-tell');
  const rollTell = await runTell(page, 0.45, V.dodgeRight);   // window 0.24-0.61 s (see config.js); polling lag lands it ~0.3-0.4
  ev = await waitAttackDone(page, 'roll', n0);
  await sleep(100);
  s = await S(page);
  const tellRollSnd = (await D(page, 'sfxLog')).filter((x) => x.name === 'tellRoll').pop();
  r.dodge.roll = { result: ev && ev.result, health: s.player.health, firedAtTti: rollTell.firedAtTti, tell: summarize(rollTell.samples),
    soundLeadS: tellRollSnd && ev ? +(ev.t - tellRollSnd.t).toFixed(3) : null };
  r.checks.dodgeAvoidsRoll = !!ev && (ev.result === 'iframe' || ev.result === 'miss') && s.player.health === 100;
  r.checks.rollTellInEyeBand = bandOk(rollTell.samples);

  // --- Sip heals 50 over 1 s ---
  await setupFront(page, { health: 40, sips: 3 });
  await V.sip();
  await sleep(250);
  const mid = await S(page);
  await sleep(1200);
  s = await S(page);
  r.sip = { midDrink: { health: +mid.player.health.toFixed(1), drinking: mid.player.drinking }, after: { health: s.player.health, sips: s.player.sips } };
  r.checks.sipHeals50 = Math.abs(s.player.health - 90) < 0.01 && s.player.sips === 2 && mid.player.drinking;

  // --- Pack pauses ---
  await V.pack(); await sleep(200);
  const pz = (await S(page)).paused;
  await V.pack(); await sleep(200);
  r.checks.packPauses = pz === true && (await S(page)).paused === false;

  // --- HUD has no numbers (damage numbers off) ---
  const hudText = await page.evaluate(() => document.getElementById('duel-hud').innerText);
  r.checks.noNumbersOnHud = !/\d/.test(hudText) && (await S(page)).damageNumbers === false;

  // --- Death -> saved at once -> respawn at camp with a cracked flask ---
  await setupFront(page, { health: 30, sips: 3 });
  n0 = (await D(page, 'events')).length;
  await D(page, 'forceMove', 'slam');
  await page.waitForFunction(() => window.__wishwood.getStats().player.dying, null, { timeout: 5000 });
  const savedAtDeath = await D(page, 'saved');
  const dyingStats = await S(page);
  await sleep(900);
  await shot('death-fade');
  await sleep(1700);
  s = await S(page);
  r.death = { savedAtDeath: { dead: savedAtDeath.dead, health: savedAtDeath.health, crack: savedAtDeath.crack, reason: savedAtDeath.reason },
    sinceDeathS: null, after: { x: +s.player.x.toFixed(2), health: s.player.health, sips: s.player.sips, sipCap: s.player.sipCap, crack: s.player.crack, giant: s.giant.state, giantHp: s.giant.hp } };
  r.checks.deathSavedImmediately = savedAtDeath.dead === true && savedAtDeath.crack === 1 && savedAtDeath.health === 0 && dyingStats.player.dying;
  r.checks.respawnAtCampCracked = s.player.x < -30 && s.player.health === 100 && s.player.sips === 2 && s.player.sipCap === 2 && s.player.crack === 1 && !s.player.dying;
  r.checks.giantResetOnDeath = s.giant.state === 'sleep' && s.giant.hp === 400;
  await sleep(600);
  await shot('respawn-camp');
  await page.goto(url);   // reload with the save (no ?fresh)
  await waitReady(page);
  await V.afterLoad();
  s = await S(page);
  r.death.afterReload = { loadedAs: s.loadedAs, sips: s.player.sips, sipCap: s.player.sipCap, crack: s.player.crack };
  r.checks.crackPersistsOverReload = s.player.crack === 1 && s.player.sipCap === 2 && s.player.sips === 2;

  // A reload in the middle of the death animation still counts as a death (T15 r43).
  await page.goto(url + '&fresh=1');
  await waitReady(page);
  await V.afterLoad();
  await setupFront(page, { health: 30 });
  await D(page, 'forceMove', 'slam');
  await page.waitForFunction(() => window.__wishwood.getStats().player.dying, null, { timeout: 5000 });
  await page.goto(url);          // no ?fresh: reload with the save
  await waitReady(page);
  s = await S(page);
  r.death.reloadDuringDeath = { loadedAs: s.loadedAs, x: +s.player.x.toFixed(2), crack: s.player.crack, sips: s.player.sips, deaths: s.player.deaths };
  r.checks.reloadAfterLethalHitIsDeath = s.loadedAs === 'death' && s.player.crack === 1 && s.player.sips === 2 && s.player.x < -30;

  // Living retry (T15 r11): walk back over the threshold and an awake giant resets to full.
  await setupFront(page);
  await page.evaluate(() => { const d = window.__wishwood.duel; d.setGiantHp(250); d.setPlayer({ x: -19.2, z: 0, yaw: -Math.PI / 2 }); });
  await sleep(200);
  await V.walkBack(900);
  await sleep(200);
  s = await S(page);
  r.retry = { giant: s.giant.state, hp: s.giant.hp, playerX: +s.player.x.toFixed(2), inLair: s.player.inLair };
  r.checks.livingRetryResetsGiant = !s.player.inLair && s.giant.state === 'sleep' && s.giant.hp === 400;

  // --- Yield at 0: she bows and stops, never dies ---
  await page.goto(url + '&fresh=1');
  await waitReady(page);
  await V.afterLoad();
  await setupFront(page);
  await page.evaluate(() => { const d = window.__wishwood.duel; d.setGiantHp(5); d.giantAI(true); });
  await V.strike();
  await sleep(700);
  s = await S(page);
  const yieldEvents0 = (await D(page, 'events')).length;
  const h0 = s.player.health;
  await sleep(4000);
  const s2 = await S(page);
  const evAfter = (await D(page, 'events')).slice(yieldEvents0);
  r.yield = { state: s.giant.state, hp: s.giant.hp, flaked: s.giant.flaked, stateAfter4s: s2.giant.state, eventsAfter: evAfter.length, playerHealth: [h0, s2.player.health], crack: s2.player.crack };
  r.checks.yieldAtZero = s.giant.state === 'yield' && s.giant.hp === 0 && s.giant.flaked === 20 && s.giant.yielded;
  r.checks.yieldStopsAttacking = s2.giant.state === 'yield' && evAfter.length === 0 && s2.player.health === h0;
  await shot('yield');
  await page.goto(url);
  await waitReady(page);
  s = await S(page);
  r.checks.yieldPersists = s.giant.state === 'yield' && s.giant.yielded === true;

  // --- FPS during a live fight (AI on), fresh save ---
  await page.goto(url + '&fresh=1');
  await waitReady(page);
  await page.evaluate(() => { const d = window.__wishwood.duel; d.setPlayer({ x: -8, z: 0 }); d.faceGiant(); });
  await sleep(2500);
  r.fpsLiveFight = await measureFps(page, 6000);
  s = await S(page);
  r.fpsLiveFight.drawCalls = s.drawCalls; r.fpsLiveFight.triangles = s.triangles;
  r.fpsLiveFight.render = `${s.lowW}x${s.lowH} -> ${s.canvasW}x${s.canvasH} @dpr ${s.dpr}`;
  r.fpsLiveFight.giantEvents = (await D(page, 'events')).map((e) => `${e.kind}:${e.result}`);
  await shot('live');
}

// ---------------------------------------------------------------- desktop
async function runDesktop(browser, base) {
  const url = base + '?scene=duel&debug=1';
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const log = watch(page);
  const r = { name: 'duel desktop-1280x720', checks: {} };
  await page.goto(url + '&fresh=1');
  await waitReady(page);
  let s = await S(page);
  r.checks.defaultSceneIsDuel = s.scene === 'duel';
  r.checks.touchUiHidden = s.touchUi === false;
  await page.mouse.click(640, 360);   // pointer lock (mouse path)
  await sleep(300);
  r.checks.pointerLockOnClick = (await S(page)).pointerLocked === true;
  // Headless Chromium's pointer lock reports absolute coordinates as movement (paired +x/-x on
  // moves, unpaired on clicks), so real mouse motion cannot be measured here. We check that
  // (a) a real mouse drag + click leaves the camera steady (spike guard), and (b) a mousemove
  // event with movementX = 100 turns the camera by 100 x sensitivity.
  const yaw0 = (await S(page)).player.yaw;
  await page.mouse.move(740, 360, { steps: 5 });
  await page.mouse.down(); await page.mouse.up();
  await sleep(150);
  const yaw1 = (await S(page)).player.yaw;
  await page.evaluate(() => document.dispatchEvent(new MouseEvent('mousemove', { movementX: 100, movementY: 0 })));
  await sleep(150);
  const yaw2 = (await S(page)).player.yaw;
  r.mouseLook = { realMouseYawDelta: +(yaw1 - yaw0).toFixed(4), syntheticMovementX100YawDelta: +(yaw2 - yaw1).toFixed(4), expected: -0.22 };
  r.checks.mouseClickSpikesIgnored = Math.abs(yaw1 - yaw0) < 0.05;
  r.checks.mouseLookTurns = Math.abs((yaw2 - yaw1) + 0.22) < 0.01;

  // Real mouse path under pointer lock: LMB strikes hit, RMB guard blocks a plate shed.
  // (Slow: headless runs at ~1-4 fps while locked, so generous timeouts.)
  r.fpsPointerLocked = await measureFps(page, 3000);
  try {
    await setupFront(page);
    const hp0 = (await S(page)).giant.hp;
    for (let i = 0; i < 2; i++) {
      await page.mouse.down({ button: 'left' }); await sleep(60); await page.mouse.up({ button: 'left' });
      await sleep(300);
      await page.waitForFunction(() => !window.__wishwood.getStats().player.acting, null, { timeout: 60000, polling: 250 });
    }
    s = await S(page);
    r.mouseUnderLock = { strikes: s.player.stats.strikes, heavies: s.player.stats.heavies, giantHpDrop: hp0 - s.giant.hp };
    r.checks.mouseLmbStrikesHit = s.giant.hp < hp0 && s.player.stats.hits >= 1;
    const n0 = (await D(page, 'events')).length;
    await D(page, 'forceMove', 'shed');
    await page.mouse.down({ button: 'right' });
    const ev = await waitAttackDone(page, 'shed', n0, 90000);
    s = await S(page);
    await page.mouse.up({ button: 'right' });
    r.mouseUnderLock.shed = { result: ev && ev.result, health: s.player.health };
    r.checks.mouseRmbGuardBlocks = !!ev && ev.result === 'guarded' && s.player.health === 100;
  } catch (e) {
    r.mouseUnderLockError = String(e.message || e).split('\n')[0];
    r.checks.mouseLmbStrikesHit = r.checks.mouseLmbStrikesHit || false;
    r.checks.mouseRmbGuardBlocks = false;
  }

  // S-5: Guard ends on pointer-lock exit.
  await page.mouse.down({ button: 'right' });
  await sleep(200);
  const gStart = (await S(page)).actionCounts['guard-start'] || 0, gEnd = (await S(page)).actionCounts['guard-end'] || 0;
  await page.evaluate(() => document.exitPointerLock());
  await sleep(300);
  s = await S(page);
  r.guardOnUnlock = { guardHeldBefore: gStart - gEnd === 1, guardEndAfterUnlock: (s.actionCounts['guard-end'] || 0) - gEnd };
  await page.mouse.up({ button: 'right' });
  r.checks.guardEndsOnPointerUnlock = r.guardOnUnlock.guardHeldBefore && r.guardOnUnlock.guardEndAfterUnlock === 1;
  r.fpsUnlocked = await measureFps(page, 3000);
  await page.goto(url + '&fresh=1');
  await waitReady(page);

  try { await duelChecks(page, desktopVerbs(page), url, 'duel-desktop', r); }
  catch (e) { r.error = String(e.stack || e).split('\n').slice(0, 3).join(' | '); r.checks.completedScript = false; r.lastStats = await S(page).catch(() => null); }
  // The giant's yield + live-fight runs reload; re-lock not needed for the remaining checks.
  r.consoleErrors = log.errors;
  r.consoleWarnings = [...new Set(log.warnings)].slice(0, 10);
  r.checks.zeroConsoleErrors = log.errors.length === 0;
  await ctx.close();
  return r;
}

// ---------------------------------------------------------------- phone
async function runPhone(browser, base, deviceName, prefix) {
  const url = base + '?scene=duel&debug=1';
  const d = { ...devices[deviceName] }; delete d.defaultBrowserType;
  const ctx = await browser.newContext(d);
  const page = await ctx.newPage();
  const log = watch(page);
  const cdp = await ctx.newCDPSession(page);
  const r = { name: 'duel ' + deviceName, viewport: d.viewport, checks: {} };
  await page.goto(url + '&fresh=1');
  await waitReady(page);
  r.checks.touchUiHiddenBeforeFirstTouch = (await S(page)).touchUi === false;
  // First real touch (a look drag on the right half) brings up the touch UI (B1 review M-2).
  const W = d.viewport.width, H = d.viewport.height;
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ id: 1, x: W * 0.6, y: H * 0.4 }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await sleep(300);
  r.checks.touchUiAfterFirstTouch = (await S(page)).touchUi === true;
  const B = await page.evaluate(() => {
    const out = {};
    for (const id of ['strike', 'guard', 'dodge', 'use', 'sip', 'pack']) {
      const b = document.getElementById('btn-' + id).getBoundingClientRect();
      out[id] = { cx: b.left + b.width / 2, cy: b.top + b.height / 2, w: b.width, visible: b.width > 0 && getComputedStyle(document.getElementById('btn-' + id)).visibility !== 'hidden' };
    }
    return out;
  });
  r.checks.useButtonAlwaysVisible = B.use.visible;
  const V = phoneVerbs(page, cdp, B);

  // D-010: Use highlights only at the camp fire under the crosshair; elsewhere it stays visible, plain.
  await page.evaluate(() => window.__wishwood.duel.setPlayer({ x: -10, z: 0, yaw: -Math.PI / 2 }));
  await sleep(200);
  const plain = await page.evaluate(() => ({ cls: document.getElementById('btn-use').className, vis: getComputedStyle(document.getElementById('btn-use')).display }));
  await page.evaluate(() => window.__wishwood.duel.setPlayer({ x: -38.6, z: 0, yaw: Math.PI / 2 }));
  await sleep(200);
  const lit = await page.evaluate(() => document.getElementById('btn-use').className);
  r.useButton = { awayFromFire: plain, atFire: lit };
  r.checks.useHighlightsOnlyOnVisibleTarget = !plain.cls.includes('ready') && plain.vis !== 'none' && lit.includes('ready');

  try { await duelChecks(page, V, url, prefix, r); }
  catch (e) { r.error = String(e.stack || e).split('\n').slice(0, 3).join(' | '); r.checks.completedScript = false; r.lastStats = await S(page).catch(() => null); }
  r.stuckButtons = await page.evaluate(() => [...document.querySelectorAll('.tbtn.down')].map((b) => b.id));
  r.checks.noTouchButtonStuckDown = r.stuckButtons.length === 0;
  r.consoleErrors = log.errors;
  r.consoleWarnings = [...new Set(log.warnings)].slice(0, 10);
  r.checks.zeroConsoleErrors = log.errors.length === 0;
  await ctx.close();
  return r;
}

(async () => {
  const { server, url } = await start(0);
  const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const report = {
    test: 'B2 duel (?scene=duel)', when: new Date().toISOString(), playwrightChromium: browser.version(),
    note: 'Headless Chromium renders WebGL in software (SwiftShader). FPS here is measured-in-headless and NOT representative of real devices.',
    runs: [],
  };
  const only = process.argv[2];
  try {
    if (!only || only === 'desktop') report.runs.push(await runDesktop(browser, url));
    if (!only || only === 'phone') report.runs.push(await runPhone(browser, url, 'iPhone 13 landscape', 'duel-phone'));
  } catch (e) {
    report.fatal = String(e && e.stack || e);
  }
  await browser.close();
  server.close();
  const failed = [];
  let total = 0;
  for (const run of report.runs) for (const [k, v] of Object.entries(run.checks)) { total++; if (!v) failed.push(`${run.name}: ${k}`); }
  report.checksTotal = total;
  report.checksPassed = total - failed.length;
  report.failedChecks = failed;
  report.pass = !report.fatal && failed.length === 0;
  fs.writeFileSync(path.join(OUT, 'report-b2-duel.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
  process.exit(report.pass ? 0 : 1);
})();
