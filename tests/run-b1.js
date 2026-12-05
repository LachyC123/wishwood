// B1 engine skeleton test: serves game/, drives headless Chromium with Playwright, prints a raw
// JSON report and saves screenshots to tests/out/.
//   node tests/run-b1.js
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
  await page.goto(url);
  await waitReady(page);
  r.gl = await glInfo(page);
  const s0 = await stats(page);
  r.checks.touchUiHidden = s0.touchUi === false;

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
  r.checks.walkedForward = s1.distanceWalked > 30;
  r.checks.onGround = Math.abs(s1.pos.y - s1.groundAtPlayer) < 0.05 && s1.grounded;

  // Dodge (Space): short dash.
  const before = await stats(page);
  await page.keyboard.press('Space');
  await sleep(600);
  const after = await stats(page);
  const dashed = Math.hypot(after.pos.x - before.pos.x, after.pos.z - before.pos.z);
  r.dodge = { dodges: after.dodges, dashMetres: +dashed.toFixed(2) };
  r.checks.dodgeDash = after.dodges === 1 && dashed > 3;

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

  await page.goto(url);
  await waitReady(page);
  r.gl = await glInfo(page);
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
  r.checks.stickWalkedForward = s1.distanceWalked > 30;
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
  await page.goto(url + '?upscale=1');
  await waitReady(page);
  await page.keyboard.down('KeyW');
  await sleep(5000);
  r.fpsWhileWalking = await measureFps(page, 5000);
  await page.keyboard.up('KeyW');
  const s = await stats(page);
  r.afterWalk = pick(s);
  r.cssImageRendering = await page.evaluate(() => getComputedStyle(document.getElementById('view')).imageRendering);
  r.checks.cssPixelatedApplied = r.cssImageRendering === 'pixelated';
  r.checks.walkedForward = s.distanceWalked > 30;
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
  await page.goto(url);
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
  report.pass = !report.fatal && failed.length === 0;
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
  process.exit(report.pass ? 0 : 1);
})();
