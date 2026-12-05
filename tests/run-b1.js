// B1 engine skeleton test: serves game/, drives headless Chromium with Playwright, prints a raw
// JSON report and saves screenshots to tests/out/.
//   node tests/run-b1.js
// B2 update: pages load with ?debug=1 (the hook is gated, B1 review S-2), the touch UI appears on
// the first real touch (M-2), walk speed is 3.0 m/s (D-011), and regression tests for the B1
// review fixes (M-1, M-2, S-1, S-2, S-5, N-1, N-3) are added.
// NOTE: headless Chromium here renders WebGL in SOFTWARE (SwiftShader). FPS numbers measured here
// are NOT representative of real desktops or phones; they are reported as measured-in-headless.
const fs = require('fs');
const path = require('path');
const { chromium, devices } = require('playwright');
const { start } = require('./serve.js');

const OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function watch(page) {
  const log = { errors: [], warnings: [], actions: [], world: [] };
  page.on('console', (m) => {
    const t = m.type();
    if (t === 'error') log.errors.push(m.text());
    else if (t === 'warning') log.warnings.push(m.text());
    else if (m.text().startsWith('[action]')) log.actions.push(m.text());
    else if (m.text().startsWith('[world]')) log.world.push(m.text());
  });
  page.on('pageerror', (e) => log.errors.push('pageerror: ' + e.message));
  page.on('requestfailed', (r) => log.errors.push('requestfailed: ' + r.url() + ' ' + (r.failure() || {}).errorText));
  page.on('response', (r) => { if (r.status() >= 400) log.errors.push(`http ${r.status()}: ${r.url()}`); });
  return log;
}

async function waitReady(page) {
  await page.waitForFunction(() => window.__wishwood && window.__wishwood.getStats().frames > 30, null, { timeout: 60000 });
}

const stats = (page) => page.evaluate(() => window.__wishwood.getStats());

// rAF counting over `ms` milliseconds, in the page.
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

function glInfo(page) {
  return page.evaluate(() => {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2');
    if (!gl) return { webgl2: false };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    return { webgl2: true, renderer: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER) };
  });
}

function pick(s) {
  return {
    drawCalls: s.drawCalls, triangles: s.triangles, chunks: s.chunks, chunkQueue: s.chunkQueue,
    chunkBuilds: s.chunkBuilds, chunkUnloads: s.chunkUnloads, maxChunkBuildMs: s.maxChunkBuildMs,
    pos: { x: +s.pos.x.toFixed(2), y: +s.pos.y.toFixed(2), z: +s.pos.z.toFixed(2) },
    feetMinusGround: +(s.pos.y - s.groundAtPlayer).toFixed(4), grounded: s.grounded,
    distanceWalked: +s.distanceWalked.toFixed(2), origin: s.origin, originShifts: s.originShifts,
    clock: s.clock, render: `${s.lowW}x${s.lowH} -> ${s.canvasW}x${s.canvasH} @dpr ${s.dpr}`,
    landmarkDistance: +s.landmarkDistance.toFixed(1), gameFpsCounter: +s.fps.toFixed(1),
  };
}

// ---------------- Desktop ----------------
async function runDesktop(browser, url) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const log = watch(page);
  const r = { name: 'desktop-1280x720', checks: {} };
  await page.goto(url + '?debug=1');
  await waitReady(page);
  r.gl = await glInfo(page);
  const s0 = await stats(page);
  r.checks.touchUiHidden = s0.touchUi === false;

  // D-011: walk speed 3.0 m/s; FOV stays 65 deg vertical.
  const cfg = await page.evaluate(() => ({ walk: window.__wishwood.config.WALK_SPEED, fov: window.__wishwood.config.FOV_Y_DEG, day: window.__wishwood.config.DAY_LENGTH_S, dayFrac: window.__wishwood.config.DAY_FRACTION }));
  const w0 = (await stats(page)).distanceWalked;
  await page.keyboard.down('KeyW'); await sleep(2000); await page.keyboard.up('KeyW');
  const w1 = (await stats(page)).distanceWalked;
  // Game time per real second is ~1 when frames are < 100 ms; measure against the game's own time.
  r.walkSpeed = { config: cfg.walk, fovY: cfg.fov, metresIn2sKeyHold: +(w1 - w0).toFixed(2) };
  r.checks.walkSpeed3 = cfg.walk === 3 && cfg.fov === 65 && (w1 - w0) > 4.5 && (w1 - w0) < 6.3;

  // S-1: 36 min day, 24 day / 12 night. Sample the sun at 36 evenly spaced times of day.
  let up = 0;
  for (let i = 0; i < 36; i++) {
    await page.evaluate((t) => window.__wishwood.setTimeOfDay(t), (i + 0.5) / 36);
    await page.waitForFunction((t) => Math.abs(window.__wishwood.getStats().timeOfDay - t) < 0.01, (i + 0.5) / 36);
    await sleep(40);
    if ((await stats(page)).sunElevation > 0) up++;
  }
  await page.evaluate(() => window.__wishwood.setTimeOfDay(0.33));
  r.dayNight = { dayLengthS: cfg.day, dayFraction: cfg.dayFrac, sunUpSamplesOf36: up };
  r.checks.dayLength36minSplit24_12 = cfg.day === 2160 && up === 24;

  // Debug overlay toggles with backquote.
  await page.keyboard.press('Backquote');
  await sleep(400);
  const overlayText = await page.locator('#debug').innerText();
  r.checks.debugOverlayToggles = (await page.locator('#debug').isVisible()) &&
    ['FPS', 'draws', 'tris', 'chunks', 'pos'].every((k) => overlayText.includes(k));
  r.debugOverlayText = overlayText;

  // Walk forward ~10 s; measure FPS over the last 5 s while walking.
  await page.keyboard.down('KeyW');
  await sleep(5000);
  r.fpsWhileWalking = await measureFps(page, 5000);
  await page.keyboard.up('KeyW');
  const s1 = await stats(page);
  r.afterWalk = pick(s1);
  r.checks.walkedForward = s1.distanceWalked > 20;   // ~10 s at 3.0 m/s (D-011)
  r.checks.onGround = Math.abs(s1.pos.y - s1.groundAtPlayer) < 0.05 && s1.grounded;

  // Dodge (Space): short dash.
  const before = await stats(page);
  await page.keyboard.press('Space');
  await sleep(600);
  const after = await stats(page);
  const dashed = Math.hypot(after.pos.x - before.pos.x, after.pos.z - before.pos.z);
  r.dodge = { dodges: after.dodges, dashMetres: +dashed.toFixed(2) };
  r.checks.dodgeDash = after.dodges === 1 && dashed > 3;

  // N-1: rapid Dodge taps: only real dashes are reported (toast/flash/log).
  const c0 = (await stats(page)).actionCounts.dodge || 0, d0 = (await stats(page)).dodges;
  for (let i = 0; i < 10; i++) { await page.keyboard.press('Space'); await sleep(90); }
  await sleep(600);
  const sN = await stats(page);
  r.dodgeSpam = { dashes: sN.dodges - d0, reported: (sN.actionCounts.dodge || 0) - c0 };
  r.checks.dodgeReportsOnlyRealDashes = r.dodgeSpam.dashes === r.dodgeSpam.reported && r.dodgeSpam.dashes < 10;

  // S-5: a held Guard (RMB) ends on pointer-lock exit, on window blur and when the tab is hidden.
  const ge = async () => (await stats(page)).actionCounts['guard-end'] || 0;
  const gs = async () => (await stats(page)).actionCounts['guard-start'] || 0;
  const holdGuardThen = async (release) => {
    await sleep(1200);                                  // Chrome refuses an immediate re-lock
    await page.mouse.click(640, 360); await sleep(300);
    const locked = await page.evaluate(() => document.pointerLockElement === document.getElementById('view'));
    const s0g = await gs(), e0g = await ge();
    await page.mouse.down({ button: 'right' }); await sleep(100);
    await release(); await sleep(150);
    const res = { locked, guardStart: (await gs()) - s0g, guardEndBeforeMouseUp: (await ge()) - e0g };
    await page.mouse.up({ button: 'right' }); await sleep(100);
    res.guardEndTotal = (await ge()) - e0g;
    return res;
  };
  r.guardRelease = {
    unlock: await holdGuardThen(() => page.evaluate(() => document.exitPointerLock())),
    blur: await holdGuardThen(() => page.evaluate(() => window.dispatchEvent(new Event('blur')))),
    hidden: await holdGuardThen(() => page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
      document.dispatchEvent(new Event('visibilitychange'));
      delete document.hidden;
    })),
  };
  const ok = (x) => x.locked && x.guardStart === 1 && x.guardEndBeforeMouseUp === 1 && x.guardEndTotal === 1;
  r.checks.guardEndsOnUnlock = ok(r.guardRelease.unlock);
  r.checks.guardEndsOnBlur = ok(r.guardRelease.blur);
  r.checks.guardEndsOnHidden = ok(r.guardRelease.hidden);
  await page.evaluate(() => document.exitPointerLock && document.exitPointerLock());

  // Placeholder actions log (Q sip, E use, Tab pack).
  for (const k of ['KeyQ', 'KeyE', 'Tab']) await page.keyboard.press(k);
  await sleep(200);
  r.checks.placeholderActionsLog = ['sip', 'use', 'pack'].every((a) => log.actions.some((l) => l.includes(`] ${a} `)));

  await page.screenshot({ path: path.join(OUT, 'desktop.png') });
  await page.keyboard.press('Backquote');
  await sleep(300);
  await page.screenshot({ path: path.join(OUT, 'desktop-clean.png') });

  // Night (day/night cycle): jump the clock to 01:00 and screenshot.
  await page.evaluate(() => window.__wishwood.setTimeOfDay(0.04));
  await sleep(500);
  await page.screenshot({ path: path.join(OUT, 'desktop-night.png') });
  const night = await stats(page);
  r.checks.dayNightCycle = night.sunElevation < 0 && s1.sunElevation > 0;
  await page.evaluate(() => window.__wishwood.setTimeOfDay(0.33));

  // Floating origin: teleport 2.3 km east and walk; the world must shift and keep streaming.
  await page.evaluate(() => window.__wishwood.teleport(2300, 40));
  await sleep(1500);
  await page.keyboard.down('KeyW');
  await sleep(2000);
  await page.keyboard.up('KeyW');
  await sleep(1500);
  const s2 = await stats(page);
  r.afterTeleport = pick(s2);
  r.afterTeleport.cameraScenePos = { x: +s2.cameraScenePos.x.toFixed(2), z: +s2.cameraScenePos.z.toFixed(2) };
  r.checks.floatingOriginShift = s2.originShifts >= 1 && s2.origin.x !== 0 &&
    Math.hypot(s2.cameraScenePos.x, s2.cameraScenePos.z) < 200;
  r.checks.chunksStreamAfterShift = s2.chunks > 20 && s2.chunkQueue === 0 && s2.chunkUnloads > 0;
  r.checks.onGroundAfterShift = Math.abs(s2.pos.y - s2.groundAtPlayer) < 0.05;
  await page.screenshot({ path: path.join(OUT, 'desktop-far.png') });

  r.consoleErrors = log.errors;
  r.consoleWarnings = log.warnings;
  r.worldLog = log.world;
  r.checks.zeroConsoleErrors = log.errors.length === 0;
  await ctx.close();
  return r;
}

// ---------------- Phone (touch, landscape) ----------------
async function runPhone(browser, url, deviceName, shot) {
  const d = { ...devices[deviceName] };
  delete d.defaultBrowserType;
  const ctx = await browser.newContext(d);
  const page = await ctx.newPage();
  const log = watch(page);
  const cdp = await ctx.newCDPSession(page);
  const r = { name: deviceName, viewport: d.viewport, deviceScaleFactor: d.deviceScaleFactor, checks: {} };

  // Try to emulate a notch's safe-area insets (newer Chromium only). Reported either way.
  const insets = { top: 0, left: 47, right: 47, bottom: 21 };
  try {
    await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets });
    r.safeAreaEmulation = { supported: true, insets };
  } catch (e) {
    r.safeAreaEmulation = { supported: false, reason: e.message.split('\n')[0] };
  }

  await page.goto(url + '?debug=1');
  await waitReady(page);
  r.gl = await glInfo(page);
  r.checks.touchUiHiddenBeforeFirstTouch = (await stats(page)).touchUi === false;
  // M-2: the touch UI appears on the first real touch.
  {
    const vp = d.viewport;
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ id: 9, x: vp.width * 0.7, y: vp.height * 0.3 }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await sleep(300);
  }
  const s0 = await stats(page);
  r.checks.touchUiShown = s0.touchUi === true && s0.inputEnabled === true;
  r.checks.rotateOverlayHiddenInLandscape = !(await page.locator('#rotate').isVisible());

  // Button sizes and safe-area margins.
  const layout = await page.evaluate(() => {
    const probe = getComputedStyle(document.getElementById('safe-probe'));
    const safe = { l: parseFloat(probe.paddingLeft), r: parseFloat(probe.paddingRight), t: parseFloat(probe.paddingTop), b: parseFloat(probe.paddingBottom) };
    const out = { safe, vw: innerWidth, vh: innerHeight, buttons: {} };
    for (const id of ['strike', 'guard', 'dodge', 'use', 'sip', 'pack']) {
      const b = document.getElementById('btn-' + id).getBoundingClientRect();
      out.buttons[id] = { w: b.width, h: b.height, cx: b.left + b.width / 2, cy: b.top + b.height / 2,
        marginRight: +(innerWidth - safe.r - b.right).toFixed(1), marginBottom: +(innerHeight - safe.b - b.bottom).toFixed(1),
        marginTop: +(b.top - safe.t).toFixed(1), marginLeft: +(b.left - safe.l).toFixed(1) };
    }
    return out;
  });
  r.layout = layout;
  const B = layout.buttons;
  const gap = (a, b) => Math.hypot(a.cx - b.cx, a.cy - b.cy) - a.w / 2 - b.w / 2;
  r.sipEdgeGaps = { dodge: +gap(B.sip, B.dodge).toFixed(1), guard: +gap(B.sip, B.guard).toFixed(1), use: +gap(B.sip, B.use).toFixed(1) };
  r.checks.buttonsAtLeast48 = Object.values(B).every((b) => b.w >= 48 && b.h >= 48);
  r.checks.buttonSizesMatchT15 = B.strike.w === 64 && B.guard.w === 56 && B.dodge.w === 56 && B.use.w === 48 && B.sip.w === 48 && B.pack.w === 48;
  r.checks.buttonsInsideSafeArea24 = Object.values(B).every((b) => Math.min(b.marginRight, b.marginBottom, b.marginTop, b.marginLeft) >= 24);
  r.checks.sipAtLeast56FromDodgeGuardUse = Object.values(r.sipEdgeGaps).every((g) => g >= 56);

  const W = layout.vw, H = layout.vh;
  const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map((p) => ({ x: p.x, y: p.y, id: p.id, radiusX: 4, radiusY: 4, force: 1 })) });

  // M-1: a thumb resting in the bottom-left corner (outside the stick's clamp zone) for 1 s
  // must not move the player.
  {
    const p0 = await stats(page);
    const corner = { id: 7, x: Math.round(layout.safe.l + 8), y: Math.round(H - layout.safe.b - 8) };
    await touch('touchStart', [corner]);
    await sleep(1000);
    const p1 = await stats(page);
    const knob = await page.evaluate(() => document.getElementById('stick-knob').style.transform);
    await touch('touchEnd', []);
    await sleep(100);
    r.restingThumb = { at: corner, metresIn1s: +Math.hypot(p1.pos.x - p0.pos.x, p1.pos.z - p0.pos.z).toFixed(3), knob };
    r.checks.restingThumbInCornerDoesNotMove = r.restingThumb.metresIn1s < 0.1;
  }

  // Debug overlay on (keyboard backquote still works on an emulated phone).
  await page.keyboard.press('Backquote');

  // Phase 1: hold the floating stick forward (left half) + drag to look on the right half, ~10 s.
  const stickStart = { id: 1, x: Math.round(W * 0.22), y: Math.round(H * 0.6) };
  const stickFwd = { id: 1, x: stickStart.x, y: stickStart.y - 60 };
  const lookA = { id: 2, x: Math.round(W * 0.55), y: Math.round(H * 0.45) };
  const yaw0 = (await page.evaluate(() => window.__wishwood.getStats().yaw));
  await touch('touchStart', [stickStart]);
  await touch('touchMove', [stickFwd]);
  await touch('touchStart', [stickFwd, lookA]);
  for (let i = 1; i <= 8; i++) { await touch('touchMove', [stickFwd, { ...lookA, x: lookA.x + i * 5 }]); await sleep(30); }
  await touch('touchMove', [stickFwd]); // lift the look finger, keep the stick
  const yaw1 = (await page.evaluate(() => window.__wishwood.getStats().yaw));
  r.lookDragYawChange = +(yaw1 - yaw0).toFixed(4);
  r.checks.dragToLook = yaw1 < yaw0 - 0.05;  // drag right = turn right (yaw decreases)
  await sleep(4500);
  r.fpsWhileWalking = await measureFps(page, 5000);

  // Phase 2: tap Dodge with the stick still held (multi-touch): dash toward the stick.
  const before = await stats(page);
  await touch('touchStart', [stickFwd, { id: 3, x: B.dodge.cx, y: B.dodge.cy }]);
  await sleep(60);
  await touch('touchMove', [stickFwd]);
  await sleep(600);
  const after = await stats(page);
  await touch('touchEnd', []);
  const s1 = await stats(page);
  r.afterWalk = pick(s1);
  r.checks.stickWalkedForward = s1.distanceWalked > 20;
  r.checks.onGround = Math.abs(s1.pos.y - s1.groundAtPlayer) < 0.05;
  r.dodge = { dodges: after.dodges, metresIn600ms: +Math.hypot(after.pos.x - before.pos.x, after.pos.z - before.pos.z).toFixed(2) };
  r.checks.touchDodgeDash = after.dodges === 1 && r.dodge.metresIn600ms > 4.5; // walk alone would be ~2.7 m

  // Phase 3: a touch that starts on a button never becomes look.
  const yawB = (await stats(page)).yaw;
  await touch('touchStart', [{ id: 4, x: B.strike.cx, y: B.strike.cy }]);
  for (let i = 1; i <= 6; i++) { await touch('touchMove', [{ id: 4, x: B.strike.cx - i * 20, y: B.strike.cy - i * 10 }]); await sleep(20); }
  await touch('touchEnd', []);
  await sleep(150);
  const sB = await stats(page);
  r.checks.buttonTouchNeverLooks = sB.yaw === yawB;

  // Phase 4: tap each placeholder button; each must log + flash.
  for (const id of ['strike', 'guard', 'use', 'sip', 'pack']) {
    await touch('touchStart', [{ id: 5, x: B[id].cx, y: B[id].cy }]);
    await sleep(80);
    await touch('touchEnd', []);
    await sleep(120);
  }
  const counts = (await stats(page)).actionCounts;
  r.actionCounts = counts;
  r.checks.placeholderButtonsLog = ['strike', 'guard-start', 'guard-end', 'use', 'sip', 'pack'].every((a) => counts[a] >= 1);
  r.checks.flashOnPress = await page.locator('#btn-pack.flash').count() === 1;

  await sleep(300);
  await page.screenshot({ path: path.join(OUT, shot + '.png') });

  r.consoleErrors = log.errors;
  r.consoleWarnings = log.warnings;
  r.checks.zeroConsoleErrors = log.errors.length === 0;
  await ctx.close();
  return r;
}

// ---------------- Variant: ?upscale=1 (canvas backing = low-res target, CSS pixelated stretch) ----
async function runUpscaleVariant(browser, url, label, ctxOpts, shot) {
  const ctx = await browser.newContext(ctxOpts);
  const page = await ctx.newPage();
  const log = watch(page);
  const r = { name: label + ' ?upscale=1', checks: {} };
  await page.goto(url + '?debug=1&upscale=1');
  await waitReady(page);
  await page.keyboard.down('KeyW');
  await sleep(5000);
  r.fpsWhileWalking = await measureFps(page, 5000);
  await page.keyboard.up('KeyW');
  const s = await stats(page);
  r.afterWalk = pick(s);
  r.cssImageRendering = await page.evaluate(() => getComputedStyle(document.getElementById('view')).imageRendering);
  r.checks.cssPixelatedApplied = r.cssImageRendering === 'pixelated';
  r.checks.walkedForward = s.distanceWalked > 20;
  await page.screenshot({ path: path.join(OUT, shot + '.png') });
  r.consoleErrors = log.errors;
  r.checks.zeroConsoleErrors = log.errors.length === 0;
  await ctx.close();
  return r;
}

// ---------------- Phone portrait: rotate overlay ----------------
async function runPortrait(browser, url) {
  const d = { ...devices['iPhone 13'] };
  delete d.defaultBrowserType;
  const ctx = await browser.newContext(d);
  const page = await ctx.newPage();
  const log = watch(page);
  await page.goto(url + '?debug=1');
  await waitReady(page);
  const s = await stats(page);
  const r = { name: 'iPhone 13 (portrait)', checks: {} };
  r.checks.rotateOverlayShown = await page.locator('#rotate').isVisible();
  r.checks.inputDisabledInPortrait = s.inputEnabled === false;
  r.checks.buttonsHiddenInPortrait = !(await page.locator('#btn-strike').isVisible());
  await page.screenshot({ path: path.join(OUT, 'phone-portrait.png') });
  // Rotate to landscape at runtime: overlay must go away and input come back.
  await page.setViewportSize({ width: 844, height: 390 });
  await sleep(500);
  r.checks.rotateToLandscapeRecovers = !(await page.locator('#rotate').isVisible()) && (await stats(page)).inputEnabled === true;
  const s2 = await stats(page);
  r.afterRotate = { render: `${s2.lowW}x${s2.lowH} -> ${s2.canvasW}x${s2.canvasH} @dpr ${s2.dpr}` };
  r.consoleErrors = log.errors;
  r.checks.zeroConsoleErrors = log.errors.length === 0;
  await ctx.close();
  return r;
}

// ---------------- S-2 (debug gated) + N-3 (seed 0) ----------------
async function runGating(browser, url) {
  const ctx = await browser.newContext({ viewport: { width: 960, height: 540 } });
  const page = await ctx.newPage();
  const log = watch(page);
  const r = { name: 'debug gating + seed 0', checks: {} };
  await page.goto(url);
  await page.waitForFunction(() => document.body.classList.contains('ready'), null, { timeout: 60000 });
  await sleep(1500);
  await page.keyboard.press('Backquote');
  await sleep(300);
  r.noDebug = await page.evaluate(() => ({ hook: typeof window.__wishwood, overlay: !!document.getElementById('debug') }));
  r.checks.noHookWithoutDebugFlag = r.noDebug.hook === 'undefined';
  r.checks.noOverlayWithoutDebugFlag = r.noDebug.overlay === false;
  await page.goto(url + '?debug=1&seed=0');
  await waitReady(page);
  r.seed0 = (await stats(page)).seed;
  r.checks.seedZeroIsValid = r.seed0 === 0;
  r.consoleErrors = log.errors;
  r.checks.zeroConsoleErrors = log.errors.length === 0;
  await ctx.close();
  return r;
}

// ---------------- M-2: touchscreen laptop (mouse + touch on one machine) ----------------
async function runTouchLaptop(browser, url) {
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, hasTouch: true, isMobile: false, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const log = watch(page);
  const cdp = await ctx.newCDPSession(page);
  const r = { name: 'touchscreen laptop 1366x768 hasTouch', checks: {} };
  await page.goto(url + '?debug=1');
  await waitReady(page);
  r.maxTouchPoints = await page.evaluate(() => navigator.maxTouchPoints);
  r.checks.touchUiHiddenUntilTouched = (await stats(page)).touchUi === false;
  // Playwright's hasTouch emulation may report a coarse-only pointer (no 'any-pointer: fine'),
  // which the game treats as phone-like (hint hidden, landscape guard). A real touchscreen
  // laptop reports a fine pointer. Record what the emulation says; check the hint accordingly.
  r.media = await page.evaluate(() => ({ coarse: matchMedia('(pointer: coarse)').matches, anyFine: matchMedia('(any-pointer: fine)').matches, phoneLike: document.body.classList.contains('phone') }));
  r.hintVisible = await page.locator('#hint').isVisible();
  r.checks.hintMatchesPointerType = r.hintVisible === !r.media.phoneLike;
  r.elementAtCentre = await page.evaluate(() => document.elementFromPoint(683, 384).id);
  r.checks.canvasGetsMouse = r.elementAtCentre === 'view';
  // Mouse click -> pointer lock path.
  await page.mouse.click(683, 384);
  await sleep(300);
  r.checks.mouseClickPointerLock = await page.evaluate(() => document.pointerLockElement === document.getElementById('view'));
  // Mouse look under lock. Headless Chromium reports absolute coordinates as pointer-lock movement,
  // so a real drag is recorded but the check uses a mousemove with movementX = 100 (Critic's method).
  const y0 = (await stats(page)).yaw;
  await page.mouse.move(783, 384, { steps: 5 });
  await sleep(150);
  const y1 = (await stats(page)).yaw;
  await page.evaluate(() => document.dispatchEvent(new MouseEvent('mousemove', { movementX: 100, movementY: 0 })));
  await sleep(150);
  const y2 = (await stats(page)).yaw;
  r.mouseLook = { realDragYawDelta: +(y1 - y0).toFixed(4), syntheticMovementX100YawDelta: +(y2 - y1).toFixed(4), expected: -0.22 };
  r.checks.mouseDragTurnsCamera = Math.abs((y2 - y1) + 0.22) < 0.01;
  await page.evaluate(() => document.exitPointerLock());
  await sleep(1200);
  // A real touch brings up the touch UI; the mouse still reaches the canvas and still locks.
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ id: 1, x: 1000, y: 300 }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ id: 1, x: 1040, y: 300 }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await sleep(300);
  r.checks.touchUiAfterRealTouch = (await stats(page)).touchUi === true;
  r.elementAtCentreAfterTouch = await page.evaluate(() => document.elementFromPoint(683, 384).id);
  await page.mouse.click(683, 384);
  await sleep(300);
  r.checks.mouseStillLocksAfterTouchUi = await page.evaluate(() => document.pointerLockElement === document.getElementById('view'));
  await page.screenshot({ path: path.join(OUT, 'touch-laptop.png') });
  r.consoleErrors = log.errors;
  r.checks.zeroConsoleErrors = log.errors.length === 0;
  await ctx.close();
  return r;
}

(async () => {
  const { server, url } = await start(0);
  const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const report = {
    test: 'B1 engine skeleton', when: new Date().toISOString(), playwrightChromium: browser.version(),
    note: 'Headless Chromium renders WebGL in software (SwiftShader). FPS here is measured-in-headless and NOT representative of real devices.',
    runs: [],
  };
  try {
    report.runs.push(await runDesktop(browser, url));
    report.runs.push(await runPhone(browser, url, 'iPhone 13 landscape', 'phone'));
    report.runs.push(await runPhone(browser, url, 'Pixel 7 landscape', 'phone-pixel7'));
    report.runs.push(await runPortrait(browser, url));
    report.runs.push(await runGating(browser, url));
    report.runs.push(await runTouchLaptop(browser, url));
    const iphone = { ...devices['iPhone 13 landscape'] }; delete iphone.defaultBrowserType;
    report.runs.push(await runUpscaleVariant(browser, url, 'desktop-1280x720', { viewport: { width: 1280, height: 720 } }, 'desktop-upscale1'));
    report.runs.push(await runUpscaleVariant(browser, url, 'iPhone 13 landscape', iphone, 'phone-upscale1'));
  } catch (e) {
    report.fatal = String(e && e.stack || e);
  }
  await browser.close();
  server.close();
  const failed = [];
  for (const run of report.runs) for (const [k, v] of Object.entries(run.checks)) if (!v) failed.push(`${run.name}: ${k}`);
  report.failedChecks = failed;
  report.checksTotal = report.runs.reduce((n, run) => n + Object.keys(run.checks).length, 0);
  report.checksPassed = report.checksTotal - failed.length;
  report.pass = !report.fatal && failed.length === 0;
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
  process.exit(report.pass ? 0 : 1);
})();
