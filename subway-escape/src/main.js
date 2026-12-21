import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { TextureBank, assetUrl, SOUND_KEYS } from './assets.js';
import { AudioManager } from './audio.js';
import { PostFX } from './postfx.js';
import { buildWorld, floorY, collideMove, IS_MOBILE_GPU } from './world.js';
import { Monster, setMonsterModel, hasMonsterModel } from './monsters.js';
import { t, getUiLang, getVoiceLang, setUiLang, setVoiceLang, onLangChange, bindLangSelectors, monsterLine, CHASE_LINE_KEYS, MONSTER_LINES as MONSTER_LINES_MAP, LANGS as LANGS_ALL } from './i18n.js';

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (cur, target, rate, dt) => cur + (target - cur) * Math.min(1, dt * rate);
const rand = (a, b) => a + Math.random() * (b - a);
const $ = (id) => document.getElementById(id);
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
const easeInOut = (t) => { t = clamp(t, 0, 1); return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };
function fmtTime(sec) {
  sec = Math.max(0, Math.floor(sec));
  const m = Math.floor(sec / 60), s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/* ---------------- monster voice lines + subtitles ---------------- */
const sub = { until: 0 };
let sprintVoiceCd = 0, trainVoiceCd = 0;
const rndPick = (arr) => arr[Math.floor(Math.random() * arr.length)];
function showMonsterSub(key, lang) {
  const el = $('monster-sub'); if (!el) return;
  const main = $('monster-sub-main'), tr = $('monster-sub-tr');
  if (main) main.textContent = monsterLine(key, lang);
  if (tr) tr.textContent = (lang !== getUiLang()) ? monsterLine(key, getUiLang()) : '';
  el.classList.add('on');
  const name = `v_${lang}_${key}`;
  const clip = audio && audio.clips ? audio.clips[name] : null;
  const dur = Math.min(8, (clip && clip.duration ? clip.duration : 3.0) + 0.5);
  sub.until = time + dur;
}
function hideMonsterSub() { const el = $('monster-sub'); if (el) el.classList.remove('on'); sub.until = 0; }
/** A monster speaks (or laughs) with 3D distance attenuation + subtitle. */
function monsterSpeak(monster, key, opts = {}) {
  if (state !== 'playing') return;
  const lang = getVoiceLang();
  const range = opts.range || 30;
  if (monster) {
    const d = Math.hypot(monster.x - player.x, monster.z - player.z);
    if (d > range) return;
    // voice: soft falloff + gain floor inside audio.play(), and the chase bed ducks under the line
    audio.playVoice(lang, key, { x: monster.x, y: monster.y + (monster.guardian ? 2.4 : 2.1), z: monster.z }, { volume: opts.volume !== undefined ? opts.volume : 1.3, range });
  } else {
    audio.playVoice(lang, key, null, { volume: opts.volume !== undefined ? opts.volume : 1.0 });
  }
  showMonsterSub(key, lang);
}
function monsterLaugh(monster, range = 26) {
  if (state !== 'playing') return;
  const n = rndPick(['laugh1', 'laugh2', 'laugh3']);
  audio.play3d(n, { x: monster.x, y: monster.y + 2.2, z: monster.z }, { volume: 1.1, range, rate: rand(0.92, 1.04) });
}
function nearestRoamerTo(x, z, maxD = 30) {
  let best = null, bd = maxD;
  for (const m of monsters) {
    if (m.guardian) continue;
    const d = Math.hypot(m.x - x, m.z - z);
    if (d < bd) { bd = d; best = m; }
  }
  return best;
}

const WALK_SPEED = 3.35;
const SPRINT_SPEED = 6.7;
const BUFF_MULT = 1.5;
const GRAVITY = 20;
const JUMP_V = 6.3;
const EYE_HEIGHT = 1.65;
const P_RADIUS = 0.36;
const P_HEIGHT = 1.8;
const STAMINA_MAX = 150;
const STAMINA_DRAIN = 9;
const STAMINA_REGEN = 34;
const HP_MAX = 100;
const VEND_COOLDOWN = 60;
const VEND_BUFF_TIME = 10;
const BASE_FOV = 74;
// Portrait phones get a wider vertical FOV so the narrow screen does not feel cramped
// (a 390x844 viewport at 74° sees only ~38° horizontally; 84° brings that to ~45°).
const PORTRAIT_FOV = 84;
const PORTRAIT_ASPECT = 0.46;
// Mobile / touch GPU budget: lower DPR cap, smaller internal PostFX buffer and fewer blur taps.
// (Fixes frame drops in iOS Safari standalone AND the Pickle WKWebView app.)
const MAX_PIXEL_RATIO = IS_MOBILE_GPU ? 1.5 : 2;
const POSTFX_PRESET = IS_MOBILE_GPU
  ? { minShort: 540, maxLong: 1080, taps: 3 }
  : { minShort: 720, maxLong: 1560, taps: 6 }; // 390x844 -> 500x1080 on mobile, 720x1558 on desktop
let baseFov = BASE_FOV;
function computeBaseFov(aspect) {
  if (aspect >= 1) return BASE_FOV;
  const t = clamp((1 - aspect) / (1 - PORTRAIT_ASPECT), 0, 1);
  return BASE_FOV + (PORTRAIT_FOV - BASE_FOV) * t;
}

/* intro timeline (seconds of introT) — a long, smooth 5-second platform approach & stop */
const INTRO = { BRAKE: 1.6, STOP: 6.6, CHIME: 6.9, DOOR: 7.7, UNLOCK: 8.2, TIMEOUT: 99999 };
/** Train speed during the intro: full speed until BRAKE, then a smooth S-curve deceleration over BRAKE→STOP (5 s). */
function introSpeed(t) {
  if (t < INTRO.BRAKE) return 27;
  if (t >= INTRO.STOP) return 0;
  const k = clamp((t - INTRO.BRAKE) / (INTRO.STOP - INTRO.BRAKE), 0, 1);
  const rem = 1 - (k * k * (3 - 2 * k)); // 1 − smoothstep(k): gentle onset, zero speed at STOP
  return 27 * rem;
}

/* ------------------------------------------------------------------ */
/* core setup                                                          */
/* ------------------------------------------------------------------ */
const canvas = $('gl');
// keep the page alive through a GPU context loss and re-upload canvas textures afterwards
canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); });
canvas.addEventListener('webglcontextrestored', () => {
  try {
    scene.traverse((o) => {
      const mats = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      for (const m of mats) for (const k of ['map', 'emissiveMap']) {
        const t = m[k]; if (t && t.image && typeof t.image.getContext === 'function') t.needsUpdate = true;
      }
    });
  } catch (e) { /* ignore */ }
});
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
// Retina sharpness capped at 2x (crisp on iPhone/Android while keeping fill rate sane).
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;
renderer.autoClear = true;

/* small PMREM environment (warm strip lights in a dark station) → real reflections on steel/metal PBR */
function buildEnvMap() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 32;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 32);
  g.addColorStop(0, '#10151c'); g.addColorStop(0.42, '#232c36'); g.addColorStop(0.5, '#4a5866'); g.addColorStop(0.56, '#0e1216'); g.addColorStop(1, '#04060a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 32);
  ctx.fillStyle = 'rgba(255,226,180,0.95)';
  for (const x of [5, 21, 39, 55]) ctx.fillRect(x, 4, 8, 2);
  ctx.fillStyle = 'rgba(255,150,60,0.9)';
  for (const x of [13, 31, 49]) ctx.fillRect(x, 24, 6, 2);
  ctx.fillStyle = 'rgba(160,200,255,0.55)';
  for (const x of [0, 22, 44]) ctx.fillRect(x, 15, 6, 1.5);
  const tex = new THREE.CanvasTexture(c); tex.mapping = THREE.EquirectangularReflectionMapping; tex.colorSpace = THREE.SRGBColorSpace;
  try {
    const pm = new THREE.PMREMGenerator(renderer);
    pm.compileEquirectangularShader();
    const env = pm.fromEquirectangular(tex).texture;
    pm.dispose(); tex.dispose();
    return env;
  } catch (e) { return null; }
}
const envMap = buildEnvMap();

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x020304);
scene.fog = new THREE.FogExp2(0x04060a, 0.017);

const camera = new THREE.PerspectiveCamera(computeBaseFov(window.innerWidth / Math.max(1, window.innerHeight)), window.innerWidth / Math.max(1, window.innerHeight), 0.05, 110);
camera.rotation.order = 'YXZ';
scene.add(camera);

// flashlight attached to camera
const flashlight = new THREE.SpotLight(0xffe9c8, 30, 28, Math.PI / 5.6, 0.62, 1.45);
flashlight.position.set(0.22, -0.16, 0.05);
flashlight.target.position.set(0, -0.1, -6);
camera.add(flashlight);
camera.add(flashlight.target);
const fillLight = new THREE.PointLight(0xffe6cc, 0.55, 4.5, 2);
fillLight.position.set(0, 0, 0.1);
camera.add(fillLight);

const postfx = new PostFX(renderer, POSTFX_PRESET);
const bank = new TextureBank(renderer);
const audio = new AudioManager();

function resize() {
  const w = Math.max(1, window.innerWidth), h = Math.max(1, window.innerHeight);
  const aspect = w / h;
  camera.aspect = aspect;
  baseFov = computeBaseFov(aspect);
  camera.fov = baseFov;
  camera.updateProjectionMatrix();
  const dpr = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
  if (renderer.getPixelRatio() !== dpr) renderer.setPixelRatio(dpr);
  postfx.setSize(w, h);
  postfx.resetHistory();
}
window.addEventListener('resize', resize);
// iOS fires orientationchange before the new innerWidth/innerHeight settle — recalc both then and shortly after.
window.addEventListener('orientationchange', () => { resize(); setTimeout(resize, 180); });
window.addEventListener('pageshow', () => resize());
resize();

/* ------------------------------------------------------------------ */
/* game state                                                          */
/* ------------------------------------------------------------------ */
let state = 'loading'; // loading | title | intro | playing | dead | win
let paused = false;
let time = 0, dt = 0, lastFrame = performance.now() / 1000;
let world = null;
let monsters = [];
let exitMonsterIds = new Set();
let exitMap = {};
let isTouch = false;
let invincible = false;
let gameTimers = [];
let stats = { startTime: 0, blockedFound: 0, vendUses: 0, escapeTime: 0, escapeExit: 0, escapeHp: 100, escapeMaxHp: 100 };
let jumpscare = { active: false, monster: null, t: 0 };
let winSeq = { active: false, exit: null, fromX: 0, fromY: 0, fromZ: 0, yaw: 0, dirX: 0, dirZ: 0 };

const player = {
  x: 0, y: 0, z: -1.05, vx: 0, vz: 0, vy: 0, yaw: Math.PI, pitch: 0,
  onGround: true, hp: HP_MAX, maxHp: HP_MAX, stamina: STAMINA_MAX, maxStamina: STAMINA_MAX,
  exhausted: false, buffUntil: 0, sprinting: false, bob: 0, bobAmt: 0,
  dmgFlash: 0, shake: 0, lastDamageT: -100, footT: 0,
  yawVel: 0, pitchVel: 0, prevYaw: Math.PI, prevPitch: 0,
  exhaustFx: 0, speedCur: 0,
  rollZ: 0, fallV: 0, deadT: 0, winT: 0, introT: 0, introSway: 1,
  deadYaw: 0, deadPitch: 0,
};

const power = {
  mode: 'on', // on | flicker | off | restore
  nextOutage: 24,
  flickerSeq: [], flickerIdx: 0, flickerTimer: 0, flickerOn: true,
  offT: 0, restoreT: 0, restoreDur: 2.6,
  factor: { platform: 1, concourse: 1, wing: 1, restroom: 1, stair: 1, booth: 1, train: 1, emergency: 1 },
  lampRestoreDelay: new Map(),
  blackoutSmoothed: 0,
  restoreTick: 0,
};

const fx = {
  time: 0, chroma: 0, blurX: 0, blurY: 0, radial: 0, trail: 0,
  danger: 0, chase: 0, heart: 0, exhaust: 0, flash: 0, buff: 0, glitch: 0, white: 0, black: 0, power: 0, exposure: 1.0,
};
let dangerSmoothed = 0, glitchFx = 0, whiteFade = 0, blackFade = 0;
let chaseSmoothed = 0, heartPhase = 0; // first-person "being hunted" state + heartbeat phase

/* phone-booth hiding + heartbeat/breath-hold rhythm minigame */
const RHYTHM = { need: 4, period: 1.05, winStart: 0.70, winEnd: 1.08 };
const hide = {
  active: false, booth: null, baseYaw: 0, search: null, mini: null,
  safeUntil: 0, cooldownUntil: 0, uiMode: 'idle',
};
let nearbyBooth = null;

/* ---------------- input ---------------- */
const keys = {};
const joy = { x: 0, y: 0 };
let touchSprint = false;
let touchReset = null; // set by setupTouch — clears joystick / look-drag touch ids & vectors
let pointerLocked = false;
const MOUSE_SENS = 0.0022;

function clearInputState() {
  for (const k in keys) keys[k] = false;
  joy.x = 0; joy.y = 0; touchSprint = false;
  if (touchReset) { try { touchReset(); } catch (e) { /* ignore */ } }
}

window.addEventListener('keydown', (e) => {
  if (e.code === 'Space') e.preventDefault();
  if (e.code === 'Space' && hide.mini && hide.mini.active) { rhythmTap(); return; }
  keys[e.code] = true;
  if (e.code === 'KeyE') tryInteract();
});
// tap / click anywhere while the rhythm minigame is running (mouse, touch, pen — capture phase so overlays can't swallow it)
window.addEventListener('pointerdown', (e) => {
  if (hide.mini && hide.mini.active) { if (e.cancelable) e.preventDefault(); rhythmTap(); }
}, true);
window.addEventListener('touchstart', (e) => {
  if (hide.mini && hide.mini.active) { if (e.cancelable) e.preventDefault(); rhythmTap(); }
}, { capture: true, passive: false });
window.addEventListener('click', (e) => {
  if (hide.mini && hide.mini.active) { e.preventDefault(); rhythmTap(); }
}, true);
window.addEventListener('keyup', (e) => { keys[e.code] = false; });

/* Put the mouse back into the game after an alt-tab / window switch: one click on the screen relocks the pointer. */
function resumeFromPointerUnlock() {
  audio.unlock();
  if (isTouch) { setPaused(false); return; }
  setPaused(false);
  if (state === 'playing' || state === 'intro') requestLock();
}
function onReturnToGame() {
  clearInputState();
  if (!world) return;
  audio.resume();
  if (!isTouch && (state === 'playing' || state === 'intro') && !pointerLocked) {
    // pointer lock was dropped while we were away — show the pause card; a single click anywhere re-enters play
    setPaused(true);
  }
}

window.addEventListener('blur', () => { clearInputState(); });
window.addEventListener('pagehide', () => { clearInputState(); });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { clearInputState(); }
  else { onReturnToGame(); }
});
window.addEventListener('focus', () => { onReturnToGame(); });

document.addEventListener('pointerlockchange', () => {
  pointerLocked = document.pointerLockElement === canvas;
  if (!isTouch && state === 'playing') {
    if (!pointerLocked) setPaused(true);
    else setPaused(false);
  }
});
document.addEventListener('pointerlockerror', () => { /* keep the pause card up; the next click retries requestLock() */ });

canvas.addEventListener('click', () => {
  if (document.hidden) return;
  audio.resume();
  if (!isTouch && (state === 'playing' || state === 'intro') && !pointerLocked && !paused) requestLock();
});
// mobile: touching the canvas after returning from another app also re-unlocks audio
canvas.addEventListener('touchstart', () => { if (!document.hidden) audio.resume(); }, { passive: true });

document.addEventListener('mousemove', (e) => {
  if (!pointerLocked) return;
  if (state !== 'playing' && state !== 'intro') return;
  player.yaw -= e.movementX * MOUSE_SENS;
  player.pitch -= e.movementY * MOUSE_SENS;
  player.pitch = clamp(player.pitch, -1.45, 1.45);
});

function requestLock() {
  if (isTouch) return;
  if (window.__SE_NOLOCK__) return; // headless test harnesses only
  try {
    const p = canvas.requestPointerLock && canvas.requestPointerLock();
    if (p && p.catch) p.catch(() => {});
  } catch (e) { /* ignore */ }
}

/* ---------------- timers / toast ---------------- */
function after(sec, fn) { gameTimers.push({ t: time + sec, fn }); }

let toastCount = 0;
function toast(msg, dur = 3.2, cls = '') {
  const wrap = $('toast-wrap');
  if (!wrap) return;
  const el = document.createElement('div');
  el.className = 'toast ' + cls;
  el.textContent = msg;
  wrap.appendChild(el);
  toastCount++;
  while (wrap.children.length > 4) wrap.removeChild(wrap.firstChild);
  gameTimers.push({ t: time + dur, fn: () => { el.classList.add('out'); setTimeout(() => el.remove(), 500); } });
}

function renderStats(elId, rows) {
  const el = $(elId); if (!el) return;
  el.innerHTML = rows.map(([k, v]) => `<div class="row"><span>${k}</span><b>${v}</b></div>`).join('');
}

/* ------------------------------------------------------------------ */
/* spawning & run lifecycle                                            */
/* ------------------------------------------------------------------ */
function resetExits() {
  exitMonsterIds = new Set();
  for (const ex of world.exits) {
    ex.hasMonster = false; ex.blocked = false; ex.discovered = false;
    ex.signMat.map = ex.texGreen; ex.signMat.needsUpdate = true;
    ex.lampMat.emissive.setHex(0xc8ffd8); ex.lampMat.emissiveIntensity = ex.lampBaseEmissive;
  }
  const ids = [1, 2, 3, 4, 5];
  for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
  for (let i = 0; i < 3; i++) {
    exitMonsterIds.add(ids[i]);
    const ex = exitMap[ids[i]];
    ex.hasMonster = true;
  }
}

function spawnMonsters() {
  for (const m of monsters) scene.remove(m.mesh);
  monsters = [];
  for (const ex of world.exits) {
    if (!ex.hasMonster) continue;
    const g = new Monster(scene, world, { kind: 'guardian', exit: ex });
    g.exitIndex = ex.id;
    ex.guardian = g;
    monsters.push(g);
  }
  // roamers start in the concourse and at the platform ENDS — never right in front of the train doors
  // 3 roamers (was 5): fewer but bigger, faster clowns — one at each platform end and one mid-concourse
  const spawnNodes = [46, 20, 47];
  for (const node of spawnNodes) {
    const m = new Monster(scene, world, { kind: 'roamer', startNode: node });
    monsters.push(m);
  }
}

function resetHUD() {
  $('death').classList.remove('on'); $('win').classList.remove('on');
  $('pause').classList.remove('on'); $('title').classList.remove('on');
  const tracker = $('exit-tracker');
  if (tracker) {
    tracker.innerHTML = '';
    for (let i = 1; i <= 5; i++) {
      const d = document.createElement('span');
      d.className = 'exit-chip'; d.id = 'exit-chip-' + i; d.textContent = i;
      tracker.appendChild(d);
    }
  }
  const lb = $('letterbox'); if (lb) lb.classList.remove('on');
}

function resetRunState(keepPosition) {
  audio.stopTrainRumble();
  audio.stopWind();
  audio.stopEndingBed(true);
  audio.stopClockTick(true);
  audio.stopFlickerBed(true);
  audio.stopVoices(null, 0.08);
  audio.stopChaseBed(true);
  hideMonsterSub();
  player.hp = HP_MAX; player.maxHp = HP_MAX;
  player.stamina = STAMINA_MAX; player.maxStamina = STAMINA_MAX;
  player.exhausted = false; player.buffUntil = 0; player.sprinting = false;
  player.vx = player.vz = player.vy = 0; player.onGround = true;
  player.dmgFlash = 0; player.shake = 0; player.lastDamageT = -100;
  player.exhaustFx = 0; player.deadT = 0; player.winT = 0; player.introT = 0; player.introSway = 1;
  player.pitch = 0; player.rollZ = 0;
  if (!keepPosition) {
    // stand slightly in front of the car's centre pole (the pole passes through x≈0, z≈-1.45)
    player.x = 0; player.y = 0; player.z = -1.05; player.yaw = Math.PI;
  }
  camera.fov = baseFov; camera.updateProjectionMatrix();
  gameTimers = [];
  power.mode = 'on'; power.nextOutage = time + 24;
  power.flickerSeq = []; power.flickerIdx = 0; power.flickerTimer = 0; power.flickerOn = true;
  power.offT = 0; power.restoreT = 0;
  power.factor = { platform: 1, concourse: 1, wing: 1, restroom: 1, stair: 1, booth: 1, train: 1, emergency: 1 };
  power.blackoutSmoothed = 0;
  dangerSmoothed = 0; glitchFx = 0; whiteFade = 0; blackFade = 0;
  chaseSmoothed = 0; heartPhase = 0; fx.chase = 0; fx.heart = 0;
  jumpscare = { active: false, monster: null, t: 0 };
  winSeq.active = false;
  stats.startTime = 0; stats.blockedFound = 0; stats.vendUses = 0;
  for (const v of world.vending) {
    v.cooldownUntil = 0; v.can.visible = false; v.dispenseAnim = 0;
    if (v.flap) v.flap.rotation.x = 0;
  }
  lastVendMachine = null;
  world.doorCollider.enabled = true;
  world.trainDoor.open = 0; world.trainDoor.target = 0; world.trainDoor.openAmount = 0;
  world.trainDoor.left.position.x = -0.475; world.trainDoor.right.position.x = 0.475;
  if (world.tunnel) {
    world.tunnel.tex.offset.x = 0;
    world.tunnel.mat.color.setScalar(0.18);
    for (const m of (world.tunnel.doorMats || [])) m.color.setScalar(0.18);
  }
  if (world.mirror) world.mirror.visible = true;
  $('toast-wrap').innerHTML = '';
  hideIntroText();
  const lb = $('letterbox'); if (lb) lb.classList.remove('on');
  $('buff-bar').classList.remove('on');
  $('vend-bar').classList.remove('on');
  $('prompt').classList.remove('on');
  // reset booth-hiding state
  if (hide.active) endHideInstant();
  hide.search = null; hide.mini = null; hide.safeUntil = 0; hide.cooldownUntil = 0; hide.uiMode = 'idle';
  const hui0 = $('hide-ui'); if (hui0) { hui0.classList.remove('on'); hui0.classList.remove('rhythm-on'); }
  document.body.classList.remove('hiding');
  const stBox = $('stamina-box'); if (stBox) { stBox.classList.add('is-full'); stBox.classList.remove('exhausted'); }
}

function endHideInstant() {
  hide.active = false; hide.booth = null; hide.mini = null; hide.search = null;
  document.body.classList.remove('hiding');
  const hui = $('hide-ui'); if (hui) { hui.classList.remove('on'); hui.classList.remove('rhythm-on'); hui.classList.remove('safe'); }
  const rh = $('rhythm'); if (rh) rh.classList.remove('hitflash');
  const ub = $('btn-use'); if (ub) { ub.textContent = t('btn.use'); ub.classList.remove('ready'); }
}

function enterTitle() {
  state = 'title';
  $('loading').classList.remove('on');
  $('title').classList.add('on');
  $('hud').classList.remove('on');
  $('touch-ui').classList.remove('on');
  if (world.mirror) world.mirror.visible = true; // title camera sits inside the train
  postfx.resetHistory();
}

function startFromTitle() {
  audio.unlock();
  audio.uiBeep(660, 0.1);
  resetHUD();
  resetRunState(false);
  resetExits();
  spawnMonsters();
  state = 'intro';
  player.introT = 0;
  blackFade = 1;
  $('title').classList.remove('on');
  $('hud').classList.add('on');
  if (isTouch) $('touch-ui').classList.add('on');
  requestLock();

  // ---------- cinematic train ride intro ----------
  const lb = $('letterbox'); if (lb) lb.classList.add('on');
  audio.play('train_arrive', { volume: 0.55 });
  if (!(window.__SE_DBG__ || {}).noAudio) audio.startTrainRumble();
  if (world.trainLight) world.trainLight.intensity = 3.4;
  showIntroText(t('intro1.main'), t('intro1.sub'), 2.7);
  after(2.9, () => showIntroText(t('intro2.main'), t('intro2.sub'), 3.5));
  after(INTRO.BRAKE, () => audio.play('brake', { volume: 0.68 }));
  after(INTRO.STOP, () => {
    audio.stopTrainRumble();
    audio.stopVoices('brake', 0.4);        // braking squeal ends as the train comes to rest
    audio.stopVoices('train_arrive', 0.8); // long station ambience fades out with the stop
    // (arrival chime removed — the intro text now ticks like a real clock: 띡띡띡띡..)
    showIntroText(t('intro3.main'), t('intro3.sub'), 2.0);
  });
  after(INTRO.DOOR, () => {
    world.trainDoor.setOpen(1);
    world.doorCollider.enabled = false;
    audio.play('train_door', { volume: 0.95 }); // real pneumatic door opening
    glitchFx = 0.22;
    if (lb) lb.classList.remove('on');
    showIntroText(t('intro4.main'), t('intro4.sub'), 4.2);
  });
}

let introTextSeq = 0;
function showIntroText(main, sub, dur) {
  const m = $('intro-main'), s = $('intro-sub'), box = $('intro-text');
  if (!m) return;
  m.textContent = main; s.textContent = sub || '';
  box.classList.add('on');
  // real analog clock ticking while the intro text is on screen (띡띡띡띡..)
  audio.startClockTick({ volume: 0.55 });
  const seq = ++introTextSeq;
  after(dur || 3, () => {
    if (seq !== introTextSeq) return;
    if (box.classList.contains('on')) box.classList.remove('on');
    audio.stopClockTick();
  });
}
function hideIntroText() {
  const b = $('intro-text'); if (b) b.classList.remove('on');
  introTextSeq++;
  audio.stopClockTick();
}

function startPlayingFromTitleDebug() {
  audio.unlock();
  resetHUD(); resetRunState(false); resetExits(); spawnMonsters();
  state = 'playing';
  player.x = 0; player.y = 0; player.z = 2.4; player.yaw = Math.PI;
  world.doorCollider.enabled = false;
  world.trainDoor.open = 1; world.trainDoor.target = 1; world.trainDoor.openAmount = 1;
  world.trainDoor.left.position.x = -0.475 - 0.95; world.trainDoor.right.position.x = 0.475 + 0.95;
  blackFade = 0;
  if (world.tunnel) {
    world.tunnel.mat.color.setScalar(0.18);
    for (const m of (world.tunnel.doorMats || [])) m.color.setScalar(0.18);
  }
  $('title').classList.remove('on'); $('hud').classList.add('on');
  if (isTouch) $('touch-ui').classList.add('on');
}

function restartRun() {
  audio.unlock();
  resetHUD();
  resetRunState(false);
  resetExits();
  spawnMonsters();
  state = 'playing';
  player.x = 0; player.y = 0; player.z = 2.4; player.yaw = Math.PI;
  world.doorCollider.enabled = false;
  world.trainDoor.open = 1; world.trainDoor.target = 1; world.trainDoor.openAmount = 1;
  world.trainDoor.left.position.x = -0.475 - 0.95; world.trainDoor.right.position.x = 0.475 + 0.95;
  if (world.tunnel) {
    world.tunnel.mat.color.setScalar(0.18);
    for (const m of (world.tunnel.doorMats || [])) m.color.setScalar(0.18);
  }
  blackFade = 0.8;
  stats.startTime = time;
  $('hud').classList.add('on');
  if (isTouch) $('touch-ui').classList.add('on');
  requestLock();
  setObjective('hud.objective');
  toast(t('toast.restart'), 4);
}

function setPaused(p) {
  if (state !== 'playing' && state !== 'intro') { paused = false; return; }
  paused = p;
  $('pause').classList.toggle('on', p);
}

/* ---------------- death (with jumpscare cut) ---------------- */
function die(cause, monster) {
  if (state !== 'playing' && state !== 'intro') return;
  // never leave the rhythm ring / hiding UI behind the death screen
  if (hide.active || hide.mini || hide.search) endHideInstant();
  state = 'dead';
  player.deadT = 0;
  $('hud').classList.remove('on');
  glitchFx = 0.6; player.dmgFlash = 1;
  audio.play('jumpscare', { volume: 1.0 });
  audio.play('power_down', { volume: 0.55 });
  audio.stopChaseBed();
  try { document.exitPointerLock && document.exitPointerLock(); } catch (e) {}
  const secs = time - (stats.startTime || time);
  renderStats('stats-death', [
    [t('stats.survive'), fmtTime(secs)],
    [t('stats.blocked'), t('stats.blockedV', { n: stats.blockedFound })],
    [t('stats.vend'), t('stats.vendV', { n: stats.vendUses })],
  ]);
  jumpscare = { active: false, monster: null, t: 0 };
  if (monster && monster.mesh) {
    // pull the creature right in front of the lens and freeze it in a full scare pose
    const dx = player.x - monster.x, dz = player.z - monster.z;
    const d = Math.hypot(dx, dz) || 1;
    const nx = dx / d, nz = dz / d;
    monster.yaw = Math.atan2(nx, nz);
    monster.mesh.rotation.y = monster.yaw;
    monster.mesh.position.set(monster.x, monster.y, monster.z);
    monster.scare();
    // face close-up: distance derived from the rigged clown's real head position
    const hp = monster.headWorld();
    const ex = hp.x - player.x, ez = hp.z - player.z;
    let distH = Math.hypot(ex, ez);
    // place the face ~0.95m from the lens (scaled for the bigger 2.65m/2.95m bodies)
    const want = monster.guardian ? 1.02 : 0.92;
    const pull = distH - want;
    if (Math.abs(pull) > 0.01) { monster.x += nx * pull; monster.z += nz * pull; monster.mesh.position.set(monster.x, monster.y, monster.z); monster.mesh.updateMatrixWorld(true); }
    // level the face with the lens (the guardian is 2.5m tall; without this the camera stares up at the ceiling)
    const hpA = monster.headWorld();
    monster.y = (player.y + EYE_HEIGHT) - (hpA.y - monster.y) - 0.05;
    monster.mesh.position.set(monster.x, monster.y, monster.z);
    monster.mesh.updateMatrixWorld(true);
    const hp2 = monster.headWorld();
    const ex2 = hp2.x - player.x, ez2 = hp2.z - player.z;
    const distH2 = Math.hypot(ex2, ez2) || 0.3;
    player.deadYaw = Math.atan2(-ex2, -ez2);
    player.deadPitch = Math.atan2(hp2.y - (player.y + EYE_HEIGHT), distH2);
    jumpscare = { active: true, monster, t: 0 };
  } else {
    player.deadYaw = player.yaw; player.deadPitch = player.pitch;
  }
  $('death').classList.remove('on');
}

function updateDead(dt) {
  player.deadT += dt;
  const jc = jumpscare;
  if (jc.active && jc.monster) {
    jc.t += dt;
    const m = jc.monster;
    // drag the creature even closer during the scare
    const k = clamp(jc.t / 0.5, 0, 1);
    const dx = player.x - m.x, dz = player.z - m.z;
    const d = Math.hypot(dx, dz) || 1;
    const nx = dx / d, nz = dz / d;
    if (jc.t < 1.05) {
      m.x += nx * dt * 0.34; m.z += nz * dt * 0.34;
      m.mesh.position.set(m.x, m.y, m.z);
      m.mesh.rotation.y = Math.atan2(nx, nz);
      m.update(dt, { player: { x: player.x, y: player.y, z: player.z }, cb: {} });
      m.mesh.position.set(m.x, m.y, m.z);
      m.mesh.rotation.y = Math.atan2(nx, nz);
      // keep the lens locked on the clown's actual face (rigged Head bone)
      const hp = m.headWorld();
      const ex = hp.x - player.x, ez = hp.z - player.z;
      const distH = Math.hypot(ex, ez) || 0.3;
      player.deadYaw = Math.atan2(-ex, -ez);
      player.deadPitch = Math.atan2(hp.y - (player.y + EYE_HEIGHT), distH);
      glitchFx = Math.max(glitchFx, 0.55 + 0.35 * Math.sin(jc.t * 31));
      player.dmgFlash = Math.max(player.dmgFlash, jc.t < 0.14 ? 1 : 0.25 + 0.2 * Math.sin(jc.t * 27));
    } else {
      m.mesh.visible = false;
    }
  }
  // camera: locked on the creature with violent shake, then slumps
  const camY = player.y + EYE_HEIGHT - Math.min(1.25, Math.max(0, player.deadT - 1.0) * 1.9);
  let shakeX = 0, shakeY = 0, roll = 0;
  if (jumpscare.active && jumpscare.t < 1.1) {
    const s = 1 - Math.max(0, jumpscare.t - 0.7) / 0.4;
    shakeX = (Math.random() - 0.5) * 0.16 * s;
    shakeY = (Math.random() - 0.5) * 0.14 * s;
    roll = (Math.random() - 0.5) * 0.12 * s;
    const zoom = clamp(jumpscare.t * 7, 0, 1);
    camera.fov = baseFov - 26 * zoom; // face close-up zoom
  } else {
    camera.fov = baseFov;
  }
  camera.updateProjectionMatrix();
  camera.position.set(player.x + shakeX, camY + shakeY, player.z);
  camera.rotation.set(player.deadPitch, player.deadYaw + (jumpscare.active && jumpscare.t < 1.1 ? (Math.random() - 0.5) * 0.08 : 0), roll);
  if (player.deadT > 1.55 && !$('death').classList.contains('on')) $('death').classList.add('on');
}

/* ---------------- win (escape cinematic) ---------------- */
function win(exitId) {
  if (state !== 'playing') return;
  if (hide.active || hide.mini || hide.search) endHideInstant();
  state = 'win';
  player.winT = 0;
  $('hud').classList.remove('on');
  glitchFx = 0.25;
  try { document.exitPointerLock && document.exitPointerLock(); } catch (e) {}
  const ex = exitMap[exitId];
  stats.escapeTime = time - (stats.startTime || time);
  stats.escapeExit = exitId;
  stats.escapeHp = Math.ceil(player.hp);
  stats.escapeMaxHp = Math.round(player.maxHp);
  const sx = ex.cx + (ex.axis === 'x' ? ex.dir * 1.0 : 0);
  const sz = ex.cz + (ex.axis === 'z' ? ex.dir * 1.0 : 0);
  winSeq = { active: true, exit: ex, fromX: sx, fromY: 5, fromZ: sz, yaw: player.yaw, dirX: ex.axis === 'x' ? ex.dir : 0, dirZ: ex.axis === 'z' ? ex.dir : 0 };
  // escape: the street of the real night city — real Japanese pedestrian-crossing signal (piyo-piyo) + Tokyo street ambience
  audio.startEndingBed();
  // face down the stairs: camera forward = (-sin yaw, -cos yaw) should equal (dirX, dirZ)
  player.yaw = Math.atan2(-winSeq.dirX, -winSeq.dirZ);
  winSeq.yaw = player.yaw;
  player.pitch = 0.1;
  audio.stopChaseBed();
  renderStats('stats-win', [
    [t('stats.time'), fmtTime(stats.escapeTime)],
    [t('stats.exit'), t('stats.exitV', { n: exitId })],
    [t('stats.vend'), t('stats.vendV', { n: stats.vendUses })],
    [t('stats.hp'), `${stats.escapeHp} / ${stats.escapeMaxHp}`],
    [t('stats.blocked'), t('stats.blockedV', { n: stats.blockedFound })],
  ]);
  $('win').classList.remove('on');
}

function updateWin(dt) {
  player.winT += dt;
  const t = player.winT;
  const ex = winSeq.exit;
  if (winSeq.active && ex) {
    const k = easeOutCubic(clamp(t / 2.1, 0, 1));
    // climb the first steps while staying under the corridor ceiling, gazing up toward the night air
    const travel = 1.55 * k;
    const rise = Math.min(5, travel / 7 * 5);
    const camX = winSeq.fromX + winSeq.dirX * travel;
    const camZ = winSeq.fromZ + winSeq.dirZ * travel;
    const bob = Math.sin(t * 13.5) * 0.035 * (1 - 0.5 * k);
    camera.position.set(camX, 5 + EYE_HEIGHT + rise + bob, camZ);
    camera.rotation.set(0.06 + 0.30 * k + Math.sin(t * 2.2) * 0.025, winSeq.yaw, Math.sin(t * 7.5) * 0.018 * (1 - k));
    camera.fov = baseFov + 9 * k;
    camera.updateProjectionMatrix();
    if (t < 2.1 && Math.floor((t - dt) / 0.3) !== Math.floor(t / 0.3)) {
      audio.play('footsteps', { volume: 0.34, rate: rand(0.88, 1.04) });
    }
  }
  if (t > 2.35 && !$('win').classList.contains('on')) $('win').classList.add('on');
}

/* ------------------------------------------------------------------ */
/* power / blackout (flicker synced to ballast & relay sounds)         */
/* ------------------------------------------------------------------ */
function triggerOutage() {
  if (power.mode !== 'on') return;
  power.mode = 'flicker';
  // build a deterministic on/off sequence (~1.5s) so light & sound stay in sync
  const seq = []; let total = 0; let guard = 0;
  while (total < 1.5 && guard++ < 30) {
    const on = rand(0.035, 0.13) + (seq.length > 4 ? 0.02 : 0.05);
    const off = rand(0.045, 0.16) + (seq.length > 8 ? 0.08 : 0);
    seq.push({ on: true, d: on }, { on: false, d: off });
    total += on + off;
  }
  power.flickerSeq = seq; power.flickerIdx = 0; power.flickerTimer = seq[0].d; power.flickerOn = true; power.sparkCd = 0;
  audio.play('flicker_on', { volume: 0.42 }); // real faulty fluorescent strike + crackle: carries the flicker
  audio.startFlickerBed({ volume: 0.12 });    // only a faint tube hum underneath (was 0.78 — the loop buzzed over the strike)
  // no text — the stuttering lights, sound and the blackout itself carry the moment
}

function updatePower(dt) {
  const gf = power.factor;
  if (state === 'playing' || state === 'intro') {
    if (power.mode === 'on') {
      if (state === 'playing' && time > power.nextOutage) triggerOutage();
    } else if (power.mode === 'flicker') {
      power.flickerTimer -= dt;
      if (power.flickerTimer <= 0) {
        power.flickerIdx++;
        if (power.flickerIdx >= power.flickerSeq.length) {
          power.mode = 'off';
          power.offT = rand(8.5, 13.5);
          power.flickerOn = false;
          audio.stopFlickerBed();                    // tube hum cuts out with the lights
          audio.play('power_cut', { volume: 1.0 });  // real electrical panel breaker clunk
          audio.play('power_down', { volume: 0.7 }); // real electricity-meter power outage switch
          glitchFx = 0.4;
          chaseSmoothed = Math.max(chaseSmoothed, 0.35); // tension spike, purely visual/sound
        } else {
          const st = power.flickerSeq[power.flickerIdx];
          power.flickerOn = st.on;
          power.flickerTimer = st.d;
          // faint tube hum follows the light; each snap back on gets a short contact tick instead of a loud buzz
          audio.setFlickerBed(st.on, st.on ? rand(0.1, 0.16) : rand(0.02, 0.04));
          if (st.on && time > (power.sparkCd || 0)) {
            power.sparkCd = time + rand(0.07, 0.17);
            audio.play('switch_click', { volume: rand(0.09, 0.18), rate: rand(1.15, 1.55) });
          }
          glitchFx = Math.max(glitchFx, 0.08);
        }
      }
    } else if (power.mode === 'off') {
      power.offT -= dt;
      if (power.offT <= 0) {
        power.mode = 'restore';
        power.restoreT = 0;
        power.restoreDur = 2.7;
        power.restoreTick = 0;
        power.lampRestoreDelay = new Map();
        for (const lamp of world.lamps) power.lampRestoreDelay.set(lamp, rand(0, 1.9));
        audio.play('flicker_on', { volume: 0.55 });
        audio.startFlickerBed({ volume: 0.1 });
      }
    } else if (power.mode === 'restore') {
      power.restoreT += dt;
      power.restoreTick -= dt;
      if (power.restoreTick <= 0) {
        power.restoreTick = 0.16;
        // relay ticks as lamp groups come back online
        let up = 0;
        for (const lamp of world.lamps) {
          const dly = power.lampRestoreDelay.get(lamp) ?? 0.5;
          if (power.restoreT >= dly && power.restoreT < dly + 0.18) up++;
        }
        if (up > 0 && Math.random() < 0.8) audio.play('switch_click', { volume: 0.22, rate: rand(0.9, 1.1) });
      }
      if (power.restoreT > power.restoreDur) {
        power.mode = 'on';
        power.nextOutage = time + rand(20, 36);
        audio.stopFlickerBed();
      }
    }
  }
  // group factors
  if (power.mode === 'off') {
    gf.platform = gf.concourse = gf.wing = gf.restroom = gf.stair = gf.booth = 0;
  } else if (power.mode === 'flicker') {
    const on = power.flickerOn ? 1 : 0.012;
    gf.platform = gf.concourse = gf.wing = gf.restroom = gf.stair = gf.booth = on;
  } else if (power.mode === 'restore') {
    gf.platform = gf.concourse = gf.wing = gf.restroom = gf.stair = gf.booth = 0;
  } else {
    gf.platform = gf.concourse = gf.wing = gf.restroom = gf.stair = gf.booth = 1;
  }
  gf.train = 1;
  gf.emergency = 1;

  // apply to lamps
  for (const lamp of world.lamps) {
    let f;
    if (lamp.group === 'emergency') {
      f = power.mode === 'flicker' ? (power.flickerOn ? 1 : 0.35) : 1;
    } else if (lamp.group === 'train') {
      f = 1;
    } else if (power.mode === 'restore') {
      const delay = power.lampRestoreDelay.get(lamp) ?? 0.5;
      if (power.restoreT < delay) f = 0;
      else f = (Math.sin(time * 83 + delay * 31) > 0.15 || power.restoreT > delay + 0.55) ? 1 : 0.08;
    } else if (power.mode === 'flicker') {
      f = power.flickerOn ? 1 : 0.012;
      if (f > 0.5 && Math.random() < 0.05) f *= 0.35; // tiny per-tube stutter
      // restarting tubes blink at slightly different phases
      if (power.flickerOn && Math.sin(time * 47 + lamp.name.length * 2.3) < -0.86) f = 0.25;
    } else {
      f = gf[lamp.group] ?? 1;
    }
    // random local fluorescent stutter (normal operation)
    if (lamp.localFlicker > 0) {
      lamp.localFlicker -= dt;
      if (Math.random() > 0.55) f *= 0.15;
    } else if (state === 'playing' && power.mode === 'on' && lamp.flickerProne && Math.random() < dt * 0.32) {
      lamp.localFlicker = rand(0.15, 0.5);
      // a lamp-local contact tick at the fixture itself (was played at the world origin)
      const lm = /@(-?[\d.]+),(-?[\d.]+)/.exec(lamp.name || '');
      const lp = lamp.light ? lamp.light.position : (lm ? { x: +lm[1], y: 4, z: +lm[2] } : null);
      if (lp) audio.play3d('switch_click', lp, { volume: rand(0.08, 0.16), range: 8, rate: rand(1.1, 1.5) });
    }
    if (lamp.light) lamp.light.intensity = lamp.baseIntensity * f;
    lamp.mat.emissiveIntensity = Math.max(0.03, lamp.baseEmissive * f);
  }
  // exit corridor lamps follow power (red when blocked stays dimly visible)
  for (const ex of world.exits) {
    if (ex.blocked) {
      ex.lampMat.emissive.setHex(0xff3a20);
      ex.lampMat.emissiveIntensity = 1.6 + (power.mode === 'off' ? -0.4 : 0);
      if (ex.portalMat) ex.portalMat.color.setHex(0x7a2118);
    } else {
      ex.lampMat.emissiveIntensity = ex.lampBaseEmissive * Math.max(0.08, gf.concourse);
      if (ex.portalMat) ex.portalMat.color.setHex(0xcfe0f2);
    }
  }
  // emergency point lights (dim normally, brighter in blackout)
  const darkTarget = (power.mode === 'off') ? 1 : (power.mode === 'flicker' ? 0.55 : (power.mode === 'restore' ? Math.max(0, 0.6 - power.restoreT * 0.35) : 0));
  power.blackoutSmoothed = damp(power.blackoutSmoothed, darkTarget, 8, dt);
  const blackout = power.blackoutSmoothed;
  for (const el of (world.emergencyLights || [])) {
    let f = 0.3 + blackout * 1.0;
    if (power.mode === 'flicker') f *= (power.flickerOn ? 1 : 0.45);
    el.light.intensity = el.base * f;
  }
  // flashlight gets stronger in blackout — dimmed in the death close-up, off while hiding in a booth
  flashlight.intensity = (30 + blackout * 20) * (state === 'dead' ? 0.45 : (state === 'intro' || state === 'title') ? 0.55 : 1);
  fillLight.intensity = 0.6 + blackout * 0.3;
  flashlight.visible = !hide.active;
  fillLight.visible = true;
}

/* ------------------------------------------------------------------ */
/* zone-gated real-time lights (only the player's current area stays lit) */
/* ------------------------------------------------------------------ */
function applyLightGating(x, y, z, st) {
  if (!world || !world.gatedLights) return;
  const playing = st === 'playing' || st === 'dead';
  const inTrain = st === 'title' || st === 'intro';
  for (const gl of world.gatedLights) {
    let on = true;
    switch (gl.zone) {
      case 'platform': on = inTrain || (playing && z < 14); break;
      case 'concourse': on = playing && z > 11; break;
      case 'wing': on = playing && x > 27 && z < 32; break;
      case 'restroom': on = playing && x < -18 && z > 27; break;
      case 'stair': on = inTrain || (playing && z < 17); break;
      case 'emergency': on = power.blackoutSmoothed > 0.15 && playing; break;
      case 'train': on = inTrain; break;
      default: on = true;
    }
    gl.light.visible = on;
  }
}
function updateLightGating() { applyLightGating(player.x, player.y, player.z, state); }

/* ------------------------------------------------------------------ */
/* intro ride update                                                   */
/* ------------------------------------------------------------------ */
function updateIntro(dt) {
  if (state !== 'intro') return;
  const t = player.introT;
  const v = introSpeed(t);
  const tun = world.tunnel;
  const DBG = window.__SE_DBG__ || {};
  if (!DBG.noAudio) audio.setTrainSpeed(v / 27);
  if (tun && !DBG.noScroll) {
    tun.tex.offset.x = (tun.tex.offset.x + v * dt * 0.052) % 1;
  }
  if (tun && !DBG.noColor) {
    const targetBright = t < INTRO.STOP ? (0.72 + 0.28 * Math.min(1, v / 27)) : 0.17;
    tun.bright = damp(tun.bright === undefined ? targetBright : tun.bright, targetBright, 4, dt);
    tun.mat.color.setScalar(tun.bright);
    for (const m of (tun.doorMats || [])) m.color.setScalar(tun.bright);
  }
  // train interior strip light flicker during the ride
  if (DBG.noLamp) return;
  for (const l of world.lamps) {
    if (l.group !== 'train') continue;
    let f = 1;
    if (t < INTRO.STOP) {
      f = 0.78 + 0.22 * Math.sin(time * 31) * Math.sin(time * 7.3);
      if (Math.random() < dt * 2.4) f = 0.18;
      if (t > INTRO.BRAKE + 0.3 && t < INTRO.STOP) f *= (Math.random() > 0.45 ? 1 : 0.28);
    } else if (t < INTRO.DOOR + 0.8) {
      f = 0.9 + 0.1 * Math.sin(time * 9);
    }
    l.mat.emissiveIntensity = l.baseEmissive * Math.max(0.1, f);
    if (world.trainLight) world.trainLight.intensity = (state === 'intro' ? 3.3 : 2.8) * (0.6 + 0.4 * f);
  }
}

/* ------------------------------------------------------------------ */
/* vending machines                                                    */
/* ------------------------------------------------------------------ */
let nearbyMachine = null;
let lastVendMachine = null;

function updateMachines(dt) {
  const powerOff = power.mode === 'off' || (power.mode === 'flicker' && !power.flickerOn) || (power.mode === 'restore' && power.restoreT < 1.0);
  for (const v of world.vending) {
    const buff = time < player.buffUntil;
    // showcase glow pulse
    if (v.showcaseLight) v.showcaseLight.intensity = (powerOff ? 0.9 : 2.3) + Math.sin(time * 2.1 + v.x) * 0.16 + (buff ? 0.35 * Math.sin(time * 7) : 0);
    if (v.lightPanelMat) v.lightPanelMat.color.setScalar(powerOff ? 0.28 : 0.66);
    if (v.topMat) v.topMat.emissiveIntensity = (powerOff ? 0.9 : 2.0) + (buff ? 0.4 * Math.sin(time * 9) : 0);
    if (v.glowMat) v.glowMat.opacity = (powerOff ? 0.26 : 0.40) + (buff ? 0.14 * Math.sin(time * 7) : 0) + Math.sin(time * 2.3 + v.x) * 0.04;
    if (v.frontMat) v.frontMat.emissiveIntensity = powerOff ? 0.05 : 0.16;
    // can drop animation (2.7s total)
    if (v.dispenseAnim > 0) {
      v.dispenseAnim = Math.max(0, v.dispenseAnim - dt);
      const et = 2.7 - v.dispenseAnim; // elapsed since use
      if (et >= 0.38) {
        v.can.visible = true;
        if (et < 0.80) {
          const f = (et - 0.38) / 0.42;
          v.can.position.set(0, 0.80 - 0.52 * f * f, 0.40);
          v.can.rotation.set(f * 0.25, 0, Math.sin(et * 42) * 0.07);
        } else if (et < 1.08) {
          const bt = (et - 0.80) / 0.28;
          v.can.position.set(0, 0.285 + Math.sin(bt * Math.PI) * 0.048, 0.425);
          v.can.rotation.set(0.15 * Math.sin(bt * Math.PI) * (1 - bt), 0, 0.2 * (1 - bt));
        } else {
          v.can.position.set(0, 0.285, 0.435);
          v.can.rotation.set(0, 0, 0.16);
        }
      }
      // tray flap lifts while the can drops
      if (v.flap) {
        const open = clamp(1 - Math.abs(et - 0.62) / 0.36, 0, 1);
        v.flap.rotation.x = open * 1.15;
      }
      if (v.dispenseAnim <= 0) {
        v.can.visible = false;
        if (v.flap) v.flap.rotation.x = 0;
      }
    } else if (v.flap && v.flap.rotation.x !== 0) {
      v.flap.rotation.x = 0;
    }
  }
  // find nearby interactable machine / phone booth (playing only)
  nearbyMachine = null; nearbyBooth = null;
  const prompt = $('prompt');
  const useBtn = $('btn-use');
  if (state !== 'playing' || !player.onGround) {
    prompt.classList.remove('on'); if (useBtn) useBtn.classList.remove('ready');
    updateVendBar();
    return;
  }
  if (hide.active) {
    // hidden in a booth — nearbyMachine stays null; prompt becomes the exit / hold-breath hint
    updateHidePrompt();
    updateVendBar();
    return;
  }
  const fwdX = -Math.sin(player.yaw), fwdZ = -Math.cos(player.yaw);
  let best = null, bestD = 2.7;
  for (const v of world.vending) {
    if (Math.abs(player.y - v.y) > 1.2) continue;
    const dx = v.frontX - player.x, dz = v.frontZ - player.z;
    const d = Math.hypot(dx, dz);
    if (d < bestD) {
      const dot = (dx / (d || 1)) * fwdX + (dz / (d || 1)) * fwdZ;
      if (dot > 0.2 || d < 1.15) { best = v; bestD = d; }
    }
  }
  nearbyMachine = best;
  if (!best) {
    // hiding spot? (phone booth / toilet stall / coin locker)
    let bBest = null, bD = 1.7;
    if (time >= hide.cooldownUntil) {
      for (const b of world.hideSpots) {
        if (Math.abs(player.y - 5) > 1.2) continue;
        const dx = b.frontX - player.x, dz = b.frontZ - player.z;
        const d = Math.hypot(dx, dz);
        if (d < bD) {
          const dot = (dx / (d || 1)) * fwdX + (dz / (d || 1)) * fwdZ;
          if (dot > -0.1 || d < 1.0) { bBest = b; bD = d; }
        }
      }
    }
    nearbyBooth = bBest;
  }
  if (best) {
    const cd = best.cooldownUntil - time;
    prompt.classList.add('on');
    if (cd > 0) {
      prompt.innerHTML = t('prompt.vendCool', { n: Math.ceil(cd) }) + `<span class="cdwrap"><i style="width:${clamp(cd / VEND_COOLDOWN * 100, 0, 100)}%"></i></span>`;
      prompt.classList.remove('ready');
    } else {
      prompt.innerHTML = `${t('prompt.vendUse')} <span class="hint">${best.variant === 'red' ? 'つめた〜い' : 'DRINK'} · ¥130</span>`;
      prompt.classList.add('ready');
    }
    if (useBtn) useBtn.classList.toggle('ready', cd <= 0);
  } else if (nearbyBooth) {
    const hk = nearbyBooth.type === 'stall' ? ['prompt.hideStall', 'prompt.hintHideStall'] : nearbyBooth.type === 'locker' ? ['prompt.hideLocker', 'prompt.hintHideLocker'] : ['prompt.hidePhone', 'prompt.hintHidePhone'];
    prompt.innerHTML = `${t(hk[0])} <span class="hint">${t(hk[1])}</span>`;
    prompt.classList.add('on', 'ready');
    if (useBtn) useBtn.classList.add('ready');
  } else {
    prompt.classList.remove('on');
    if (useBtn) useBtn.classList.remove('ready');
  }
  updateVendBar();
}

/* ------------------------------------------------------------------ */
/* phone-booth hiding + heartbeat / breath-hold rhythm minigame        */
/* ------------------------------------------------------------------ */
function updateHidePrompt() {
  const prompt = $('prompt'); const useBtn = $('btn-use');
  if (!prompt) return;
  if (hide.mini && hide.mini.active) {
    prompt.classList.remove('on');
    if (useBtn) { useBtn.textContent = t('btn.hold'); useBtn.classList.add('ready'); }
  } else if (hide.search) {
    prompt.innerHTML = `${t('prompt.hideBreathe')} <span class="hint">${t('prompt.hideApproach')}</span>`;
    prompt.classList.add('on'); prompt.classList.remove('ready');
    if (useBtn) { useBtn.textContent = t('btn.use'); useBtn.classList.remove('ready'); }
  } else {
    prompt.innerHTML = `${t('prompt.leave')} <span class="hint">${t('prompt.hintLeave')}</span>`;
    prompt.classList.add('on', 'ready');
    if (useBtn) { useBtn.textContent = t('btn.leave'); useBtn.classList.add('ready'); }
  }
}

function enterBooth(b) {
  hide.active = true; hide.booth = b; hide.baseYaw = b.insideYaw; hide.search = null; hide.mini = null; hide.uiMode = 'hidden';
  player.x = b.insideX; player.z = b.insideZ; player.y = 5;
  player.yaw = hide.baseYaw; player.pitch = 0; player.vx = player.vz = player.vy = 0; player.onGround = true; player.sprinting = false;
  // hunted, or a roamer close by on the concourse → it comes over to search the booth
  let best = null, bestD = 99;
  for (const m of monsters) {
    if (m.guardian) continue;
    const d = Math.hypot(m.x - b.x, m.z - b.z);
    const hunting = (m.state === 'chase' || m.state === 'search') && d < 22;
    const near = d < 8.5 && Math.abs((m.y || 5) - 5) < 2.5;
    if ((hunting || near) && d < bestD) { bestD = d; best = m; }
  }
  if (best) {
    hide.search = { monster: best, started: false };
    best.beginSearch(b);
    audio.play('monster_growl', { volume: 0.9, rate: 0.82 });
    // "어디 숨었나~ 숨소리 다 들리는데~" (real voice in the selected monster language)
    after(0.45, () => { if (hide.active && hide.search && hide.search.monster === best) monsterSpeak(best, 'hide', { range: 30 }); });
  } else {
    hide.safeUntil = time + 5;
    // even when nobody is right there, the clown gloats nearby
    const near = nearestRoamerTo(b.x, b.z, 22);
    if (near) after(0.5, () => { if (hide.active && !hide.search) { monsterLaugh(near, 20); } });
  }
  if (b.type === 'locker') { audio.play('gate_hit', { volume: 0.55, rate: 1.35 }); audio.play('switch_click', { volume: 0.6, rate: 0.8 }); }
  else audio.play('booth_door', { volume: 0.85, rate: b.type === 'stall' ? 1.05 : 1.0 });
  glitchFx = Math.max(glitchFx, 0.16);
  document.body.classList.add('hiding');
  const hui = $('hide-ui'); if (hui) { hui.classList.add('on'); hui.classList.remove('rhythm-on'); }
  const ub = $('btn-use'); if (ub) ub.textContent = t('btn.leave');
  updateHidePrompt();
}

function exitBooth() {
  if (!hide.active) return;
  const b = hide.booth;
  hide.active = false; hide.booth = null; hide.mini = null; hide.search = null;
  hide.cooldownUntil = time + 1.2;
  const fx2 = Math.sin(b.yaw), fz2 = Math.cos(b.yaw);
  player.x = b.frontX + fx2 * 0.28; player.z = b.frontZ + fz2 * 0.28; player.y = 5;
  player.yaw = b.yaw + Math.PI; player.pitch = 0;
  document.body.classList.remove('hiding');
  const hui = $('hide-ui'); if (hui) { hui.classList.remove('on'); hui.classList.remove('rhythm-on'); }
  const ub = $('btn-use'); if (ub) { ub.textContent = t('btn.use'); }
  audio.play('booth_door', { volume: b.type === 'locker' ? 0.35 : 0.75, rate: b.type === 'locker' ? 1.25 : 0.92 });
  glitchFx = Math.max(glitchFx, 0.1);
}

function startMini() {
  hide.mini = { hits: 0, phase: 0, active: true, resultT: 0, result: '' };
  hide.search.started = true;
  audio.play('heart_thump', { volume: 1.0, rate: 0.92 });
  const hui = $('hide-ui'); if (hui) { hui.classList.add('rhythm-on'); hui.classList.remove('fail'); }
  const ub = $('btn-use'); if (ub) { ub.textContent = t('btn.hold'); ub.classList.add('ready'); }
  updateHidePrompt();
  updateRhythmUi();
}

function updateRhythmUi() {
  const mg = hide.mini; if (!mg) return;
  const ring = $('rhythm-ring');
  const tgt = $('rhythm-target');
  const hot = mg.phase >= RHYTHM.winStart && mg.phase < RHYTHM.winEnd;
  if (ring) {
    // ring shrinks from outer (1.78x) to the target circle (1.0x) over one beat
    const ph = Math.min(1, mg.phase);
    const sc = 1.78 - 0.78 * ph;
    ring.style.transform = `translate(-50%,-50%) scale(${sc.toFixed(3)})`;
    ring.classList.toggle('hot', hot);
  }
  if (tgt) tgt.classList.toggle('hot', hot);
  const dots = document.querySelectorAll('#rhythm-dots i');
  for (let i = 0; i < dots.length; i++) dots[i].classList.toggle('on', i < mg.hits);
  const bar = $('rhythm-fill'); if (bar) bar.style.width = (mg.hits / RHYTHM.need * 100) + '%';
  const core = $('rhythm-core');
  if (core) core.classList.toggle('beat', mg.phase < 0.16 || mg.resultT > 0);
  const rh = $('rhythm'); if (rh) rh.classList.toggle('hitflash', mg.resultT > 0.02 && mg.result === 'hit');
}

let lastRhythmTapMs = 0;
function rhythmTap() {
  const mg = hide.mini; if (!mg || !mg.active) return;
  // one physical tap can reach us as pointerdown + touchstart + click: count it once
  const nowMs = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  if (nowMs - lastRhythmTapMs < 45) return;
  lastRhythmTapMs = nowMs;
  if (mg.phase >= RHYTHM.winStart && mg.phase < RHYTHM.winEnd) {
    mg.hits++; mg.phase = 0; mg.resultT = 0.22; mg.result = 'hit';
    audio.play('heart_thump', { volume: 0.95, rate: 1.08 });
    if (mg.hits >= RHYTHM.need) { miniSuccess(); return; }
    updateRhythmUi();
  } else {
    miniFail(); // too early — the held breath leaks out
  }
}

function miniSuccess() {
  const mg = hide.mini; if (!mg || !mg.active) return;
  mg.active = false; hide.mini = null;
  const s = hide.search; hide.search = null;
  if (s && s.monster) s.monster.endSearch(true);
  hide.safeUntil = time + 10; hide.cooldownUntil = time + 7;
  audio.play('breath_heavy', { volume: 0.55, rate: 0.95 }); // shaky exhale — real recording
  const hui = $('hide-ui'); if (hui) { hui.classList.remove('rhythm-on'); hui.classList.add('safe'); }
  const ub = $('btn-use'); if (ub) { ub.textContent = t('btn.leave'); ub.classList.remove('ready'); }
  updateHidePrompt();
}

function miniFail() {
  const mg = hide.mini; if (!mg || !mg.active) return;
  mg.active = false; hide.mini = null;
  const s = hide.search; const m = s && s.monster;
  hide.search = null;
  const b = hide.booth;
  audio.play('breath_gasp', { volume: 1.0, rate: 1.05 }); // real gasp — the breath escapes
  hide.active = false; hide.booth = null;
  document.body.classList.remove('hiding');
  const hui = $('hide-ui'); if (hui) { hui.classList.remove('on'); hui.classList.remove('rhythm-on'); hui.classList.add('fail'); setTimeout(() => hui.classList.remove('fail'), 700); }
  const ub = $('btn-use'); if (ub) { ub.textContent = t('btn.use'); ub.classList.remove('ready'); }
  if (m) m.endSearch(false);
  if (b) {
    const fx2 = Math.sin(b.yaw), fz2 = Math.cos(b.yaw);
    player.x = b.frontX + fx2 * 0.6; player.z = b.frontZ + fz2 * 0.6; player.y = 5; player.onGround = true;
    player.yaw = b.yaw; player.vx = -fx2 * 3.5; player.vz = -fz2 * 3.5;
  }
  glitchFx = 1.0;
  const dirx = m ? (player.x - m.x) : 0, dirz = m ? (player.z - m.z) : 1;
  const dl = Math.hypot(dirx, dirz) || 1;
  if (m) { m.state = 'lunge'; m.lungeT = 1.3; m.lungeCd = 2.0; m.alerted = true; }
  hide.cooldownUntil = time + 2.0;
  applyDamage(60, dirx / dl, dirz / dl, 'roamer', m);
  if (state === 'playing' && m) { m.state = 'chase'; m.lostT = 0; }
}

function updateHideSearch(dt) {
  const s = hide.search; if (!s) return;
  const m = s.monster;
  if (!m || !m.search) { hide.search = null; updateHidePrompt(); return; }
  const ph = m.search.phase;
  if (ph === 'inspect' && !s.started && !hide.mini) { startMini(); monsterSpeak(m, 'search', { range: 24 }); }
  if (ph === 'leave') {
    // monster gave up and walks away
    hide.search = null;
    hide.safeUntil = time + 10; hide.cooldownUntil = time + 7;
    updateHidePrompt();
  }
}

function updateVendBar() {
  const bar = $('vend-bar'); if (!bar) return;
  // show nearest machine's cooldown, otherwise the last used machine's cooldown
  const cand = nearbyMachine || lastVendMachine;
  const rem = cand ? cand.cooldownUntil - time : 0;
  if (rem > 0) {
    bar.classList.add('on');
    $('vend-fill').style.width = clamp(rem / VEND_COOLDOWN * 100, 0, 100) + '%';
    $('vend-text').textContent = `${Math.ceil(rem)}s`;
  } else bar.classList.remove('on');
}

function tryInteract() {
  if (state !== 'playing' || paused) return;
  if (hide.active) {
    if (hide.mini && hide.mini.active) { rhythmTap(); return; }
    if (hide.search) return; // can't leave while a monster is searching the booth
    exitBooth(); return;
  }
  if (nearbyBooth && !nearbyMachine) { enterBooth(nearbyBooth); return; }
  if (!nearbyMachine) return;
  const v = nearbyMachine;
  if (time < v.cooldownUntil) {
    audio.uiBeep(180, 0.14, 0.18);
    toast(t('toast.vendCool', { n: Math.ceil(v.cooldownUntil - time) }), 1.4);
    return;
  }
  v.cooldownUntil = time + VEND_COOLDOWN;
  lastVendMachine = v;
  stats.vendUses++;
  const pos = { x: v.frontX, y: v.y + 1.2, z: v.frontZ };
  audio.play3d('vend_coin', pos, { volume: 0.95, range: 14 });
  audio.uiBeep(980, 0.07, 0.12);
  after(0.32, () => audio.play3d('vend_coins', pos, { volume: 0.5, range: 14, rate: 1.2 }));
  after(0.58, () => audio.play3d('switch_click', pos, { volume: 0.5, range: 10, rate: 0.8 }));
  after(0.72, () => { audio.play3d('vending_drop', pos, { volume: 1.0, range: 18 }); glitchFx = Math.max(glitchFx, 0.1); });
  after(1.02, () => audio.play3d('thud_low', pos, { volume: 0.78, range: 12 }));
  // start 3D can drop animation (can falls at elapsed 0.38..0.80, hits the tray right on the "clank")
  v.can.visible = true; v.can.position.set(0, 0.80, 0.375); v.can.rotation.set(0, 0, 0);
  v.dispenseAnim = 2.7;
  // buff
  player.buffUntil = time + VEND_BUFF_TIME;
  player.maxHp = HP_MAX * BUFF_MULT;
  player.maxStamina = STAMINA_MAX * BUFF_MULT;
  player.hp = Math.min(player.maxHp, player.hp + 32);
  player.stamina = player.maxStamina;
  player.exhausted = false;
  player.exhaustFx = 0;
  toast(t('toast.vendBuff'), 3.2, 'buff');
  // "목마른가 보네~ 천천히 마셔~" — a nearby clown comments on your drink
  const vNear = nearestRoamerTo(v.x, v.z, 24);
  if (vNear) after(1.5, () => monsterSpeak(vNear, 'vend', { range: 26 }));
  audio.uiBeep(1320, 0.16, 0.14);
  after(0.12, () => audio.uiBeep(1760, 0.2, 0.14));
}

/* ------------------------------------------------------------------ */
/* monster callbacks & player damage                                   */
/* ------------------------------------------------------------------ */
function applyDamage(dmg, dirx, dirz, kind, monster) {
  if (state !== 'playing' || invincible) return;
  // while hidden in a booth / stall / locker NOTHING can hurt the player: the only hit allowed is miniFail(),
  // which leaves the hiding spot (hide.active = false) before calling applyDamage.
  if (hide.active) return;
  player.hp -= dmg;
  player.lastDamageT = time;
  player.dmgFlash = 1;
  player.shake = 1;
  glitchFx = Math.max(glitchFx, 0.36);
  player.exhaustFx = Math.max(player.exhaustFx, 0.7);
  const kb = kind === 'guardian' ? 9.5 : 6.2;
  player.vx = dirx * kb; player.vz = dirz * kb;
  if (player.onGround) { player.vy = 2.4; player.onGround = false; }
  audio.play(kind === 'guardian' ? 'gate_hit' : 'thud_low', { volume: 1.0 });
  audio.play('thud_low', { volume: 0.85 });
  if (monster && state === 'playing' && Math.random() < 0.7) monsterSpeak(monster, 'chase2', { range: 24 });
  if (player.hp <= 0) { player.hp = 0; die(kind, monster); }
  else if (kind === 'guardian') { /* guardian bellows when it swats you */ monsterSpeak(monster, 'blocked', { range: 16 }); }
}

function monsterAttack(dmg, dirx, dirz, kind, monster) {
  if (hide.active) return; // hidden → no monster (including the exit guardian) can land a hit
  applyDamage(dmg, dirx, dirz, kind, monster);
  // no text warning — the hit flash, camera shake and glitch carry the attack
}

function monsterBlocked(exit) {
  if (exit.blocked) return;
  exit.blocked = true; exit.discovered = true;
  exit.signMat.map = exit.texRed; exit.signMat.needsUpdate = true;
  exit.lampMat.emissive.setHex(0xff3a20); exit.lampMat.emissiveIntensity = 1.8;
  const chip = $('exit-chip-' + exit.id);
  if (chip) { chip.classList.add('blocked'); chip.textContent = exit.id + '✕'; }
  stats.blockedFound++;
  glitchFx = Math.max(glitchFx, 0.3);
  // "꺼져...!" from the exit guardian
  const gm = exit.guardian;
  if (gm) { monsterSpeak(gm, 'blocked', { range: 22 }); audio.play3d('laugh3', { x: gm.x, y: gm.y + 2.3, z: gm.z }, { volume: 0.9, range: 20, rate: 0.9 }); }
  // the red sign/lamp and the blocked exit chip show it — no text toast
}

function monsterGrowl(monster, isLong) {
  if (state !== 'playing') return;
  const dist = Math.hypot(monster.x - player.x, monster.z - player.z);
  if (monster.search && monster.search.phase === 'inspect') {
    // peering into the hiding spot: taunting voice line
    if (Math.random() < 0.65) monsterSpeak(monster, 'search', { range: 22 });
    else monsterLaugh(monster, 16);
    if (dist < 9) glitchFx = Math.max(glitchFx, 0.18);
    return;
  }
  if (monster.state === 'chase' || monster.state === 'lunge') {
    // hunted: grotesque clown laugh or a random chase line (real voice in the selected language)
    if (isLong) { monsterLaugh(monster, 28); monsterSpeak(monster, rndPick(CHASE_LINE_KEYS), { range: 34 }); }
    else if (Math.random() < 0.45) monsterLaugh(monster, 26);
    else monsterSpeak(monster, rndPick(CHASE_LINE_KEYS), { range: 30 });
    if (dist < 9) glitchFx = Math.max(glitchFx, 0.22);
    return;
  }
  if (isLong) audio.play3d('monster_growl_long', { x: monster.x, y: monster.y + 2.0, z: monster.z }, { volume: 1.0, range: 26 });
  else {
    const name = ['monster_growl', 'monster_growl2', 'monster_growl3'][Math.floor(Math.random() * 3)];
    audio.play3d(name, { x: monster.x, y: monster.y + 2.0, z: monster.z }, { volume: 0.85, range: 22, rate: rand(0.85, 1.1) });
  }
  if (dist < 9) glitchFx = Math.max(glitchFx, isLong ? 0.3 : 0.14);
}

/** Called when a roamer spots the player and starts chasing. */
function monsterChaseStart(monster) {
  if (state !== 'playing') return;
  monsterLaugh(monster, 28);
  const line = rndPick(CHASE_LINE_KEYS);
  after(0.55, () => { if (state === 'playing' && monster.state === 'chase') monsterSpeak(monster, line, { range: 32 }); });
}

function monsterFootstep(monster) {
  audio.play3d('thud_low', { x: monster.x, y: monster.y, z: monster.z }, { volume: monster.guardian ? 1.0 : 0.8, range: 15, rate: rand(0.75, 1.0) });
}

function monsterBang(monster) {
  audio.play3d('door_bang', { x: monster.x, y: monster.y + 1.2, z: monster.z }, { volume: 0.8, range: 18, rate: rand(0.8, 1.1) });
  player.shake = Math.max(player.shake, 0.25);
}

/* ------------------------------------------------------------------ */
/* random scary ambient events                                         */
/* ------------------------------------------------------------------ */
let nextAmbient = 8;
let nextMonsterBreath = 4;
function updateAmbientEvents(dt) {
  if (state !== 'playing') return;
  nextAmbient -= dt;
  if (nextAmbient <= 0) {
    nextAmbient = rand(7, 15);
    const kind = ['creak', 'knock', 'bang', 'dada'][Math.floor(Math.random() * 4)];
    const ang = Math.random() * Math.PI * 2;
    const dist = rand(8, 20);
    const rx = player.x + Math.cos(ang) * dist, rz = player.z + Math.sin(ang) * dist;
    const ry = rz < 8 ? 0 : (rz < 16 ? floorY(world, clamp(rx, -27, -20), 12) : 5);
    const pos = { x: rx, y: ry + 1.2, z: rz };
    if (kind === 'creak') {
      const n = ['metal_creak', 'metal_creak2', 'metal_scrape'][Math.floor(Math.random() * 3)];
      audio.play3d(n, pos, { volume: 0.95, range: 28, rate: rand(0.8, 1.15) });
    } else if (kind === 'knock') {
      for (let i = 0; i < 3; i++) after(i * 0.26, () => audio.play3d('thud_knock', pos, { volume: 1.0, range: 30, rate: rand(0.75, 0.95) }));
      after(0.02, () => audio.play3d('pipe_thud', pos, { volume: 0.55, range: 26, rate: rand(0.7, 0.9) }));
    } else if (kind === 'bang') {
      const n = ['metal_bang', 'door_bang', 'bang_echo', 'gate_hit'][Math.floor(Math.random() * 4)];
      for (let i = 0; i < 2; i++) after(i * 0.34, () => audio.play3d(n, pos, { volume: 1.0, range: 30, rate: rand(0.8, 1.05) }));
    } else {
      const n = ['flicker', 'flicker_on'][Math.floor(Math.random() * 2)];
      audio.play3d(n, pos, { volume: 0.5, range: 20, rate: rand(0.9, 1.3) });
      after(0.3, () => audio.play3d('fluorescent_hum', pos, { volume: 0.25, range: 16 }));
      for (const lamp of world.lamps) {
        if (lamp.group === 'train' || lamp.group === 'emergency') continue;
        if (Math.hypot(lamp.light ? lamp.light.position.x - player.x : 999, lamp.light ? lamp.light.position.z - player.z : 999) < 12 && Math.random() < 0.6) {
          lamp.localFlicker = rand(0.4, 1.1);
        }
      }
    }
  }
  nextMonsterBreath -= dt;
  if (nextMonsterBreath <= 0) {
    nextMonsterBreath = rand(2.5, 5.5);
    let nearest = null, nd = 11;
    for (const m of monsters) {
      const d = Math.hypot(m.x - player.x, m.z - player.z);
      if (d < nd) { nd = d; nearest = m; }
    }
    if (nearest) audio.play3d('monster_breath', { x: nearest.x, y: nearest.y + 1.9, z: nearest.z }, { volume: 0.8, range: 13 });
  }
}

/* ------------------------------------------------------------------ */
/* player update                                                       */
/* ------------------------------------------------------------------ */
let footstepToggle = false;
function controlEnabled() {
  return state === 'playing' || (state === 'intro' && player.introT > INTRO.UNLOCK);
}

function updatePlayer(dt) {
  const ctrl = controlEnabled() && !paused && !hide.active;
  // ---- input axes ----
  let mf = 0, ms = 0;
  if (ctrl) {
    mf = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0);
    ms = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0);
    if (isTouch) { mf += -joy.y; ms += joy.x; }
  }
  const mLen = Math.hypot(mf, ms);
  if (mLen > 1) { mf /= mLen; ms /= mLen; }

  const wantSprint = ctrl && (keys.ShiftLeft || keys.ShiftRight || touchSprint) && mLen > 0.15;
  const buff = time < player.buffUntil;
  const mult = buff ? BUFF_MULT : 1;
  player.maxStamina = STAMINA_MAX * mult;
  player.maxHp = HP_MAX * mult;
  if (player.hp > player.maxHp) player.hp = player.maxHp;

  // ---- stamina / exhaustion ----
  if (player.exhausted && player.stamina >= player.maxStamina - 0.01) {
    player.exhausted = false;
    toast(t('toast.recovered'), 1.6);
  }
  player.sprinting = wantSprint && !player.exhausted && player.stamina > 0;
  if (player.sprinting) {
    player.stamina -= STAMINA_DRAIN * dt;
    if (player.stamina <= 0) {
      player.stamina = 0;
      player.exhausted = true;
      player.sprinting = false;
      player.exhaustFx = 1;
      glitchFx = Math.max(glitchFx, 0.55);
      audio.play('breath_panic', { volume: 0.9 });
      toast(t('toast.exhausted'), 2.6, 'danger');
    }
  } else {
    player.stamina = Math.min(player.maxStamina, player.stamina + STAMINA_REGEN * mult * dt);
  }
  player.stamina = clamp(player.stamina, 0, player.maxStamina);

  // ---- health regen ----
  if (player.hp < player.maxHp) {
    if (time - player.lastDamageT > 8 && state === 'playing') player.hp = Math.min(player.maxHp, player.hp + 1.1 * mult * dt);
  }

  // ---- movement ----
  const speedTarget = player.sprinting ? SPRINT_SPEED * mult : WALK_SPEED * (buff ? 1.15 : 1);
  const fwdX = -Math.sin(player.yaw), fwdZ = -Math.cos(player.yaw);
  const rightX = Math.cos(player.yaw), rightZ = -Math.sin(player.yaw);
  let dxDir = fwdX * mf + rightX * ms, dzDir = fwdZ * mf + rightZ * ms;
  const dLen = Math.hypot(dxDir, dzDir);
  if (dLen > 1e-4) { dxDir /= dLen; dzDir /= dLen; } else { dxDir = 0; dzDir = 0; }
  const accel = player.onGround ? 13 : 3.5;
  player.vx = damp(player.vx, dxDir * speedTarget, accel, dt);
  player.vz = damp(player.vz, dzDir * speedTarget, accel, dt);
  if (dLen < 0.01 && player.onGround) {
    player.vx = damp(player.vx, 0, 6, dt);
    player.vz = damp(player.vz, 0, 6, dt);
  }

  // jump
  if (ctrl && player.onGround && (keys.Space || keys.KeyJ)) {
    player.vy = JUMP_V; player.onGround = false;
    audio.play('jump', { volume: 0.5, rate: rand(0.95, 1.08) });
    keys.Space = false;
  }
  // vertical
  const fyBefore = floorY(world, player.x, player.z);
  if (!player.onGround) {
    player.vy -= GRAVITY * dt;
    player.y += player.vy * dt;
    if (player.y <= fyBefore) {
      const impact = Math.abs(player.vy);
      player.y = fyBefore; player.vy = 0; player.onGround = true;
      audio.play('land', { volume: clamp(impact / 9, 0.25, 0.8) });
      if (impact > 5) { audio.play('thud_low', { volume: 0.35 }); player.shake = Math.max(player.shake, 0.2); }
    }
  } else {
    const fyNow = floorY(world, player.x, player.z);
    if (Math.abs(fyNow - player.y) < 1.2) player.y = fyNow;
  }
  // horizontal collision
  const pos = { x: player.x, z: player.z };
  collideMove(world, pos, player.vx * dt, player.vz * dt, P_RADIUS, P_HEIGHT, player.y);
  player.x = clamp(pos.x, -43.2, 43.2);
  player.z = clamp(pos.z, -2.85, 56.5);
  if (player.onGround) player.y = floorY(world, player.x, player.z);

  // ---- head bob & footsteps ----
  const planarSpeed = Math.hypot(player.vx, player.vz);
  player.speedCur = planarSpeed;
  const moving = planarSpeed > 0.6 && player.onGround;
  player.bobAmt = damp(player.bobAmt, moving ? 1 : 0, 8, dt);
  if (moving) {
    player.bob += dt * (player.sprinting ? 11.5 : 7.6) * clamp(planarSpeed / 3.3, 0.5, 1.6);
    player.footT -= dt;
    if (player.footT <= 0) {
      player.footT = player.sprinting ? 0.305 : 0.5;
      footstepToggle = !footstepToggle;
      const inTrain = player.z < 0.05;
      const vol = (player.sprinting ? 0.62 : 0.4) * (inTrain ? 0.7 : 1);
      audio.play(footstepToggle ? 'footsteps' : 'footsteps_alt', { volume: vol, rate: rand(0.86, 1.15) * (player.sprinting ? 1.06 : 1) });
    }
  } else { player.footT = 0; }

  // ---- hidden in a phone booth: pin position, limited peek, run rhythm beat clock ----
  if (hide.active) {
    const b = hide.booth;
    player.x = b.insideX; player.z = b.insideZ; player.y = 5;
    player.vx = 0; player.vz = 0; player.vy = 0; player.onGround = true; player.sprinting = false;
    let dyaw = wrapAngle(player.yaw - hide.baseYaw);
    dyaw = clamp(dyaw, -0.56, 0.56);            // peek left / right through the glass
    player.yaw = hide.baseYaw + dyaw;
    player.pitch = clamp(player.pitch, -0.32, 0.36);
    if (hide.mini && hide.mini.active) {
      hide.mini.phase += dt / RHYTHM.period;
      hide.mini.resultT = Math.max(0, hide.mini.resultT - dt);
      if (hide.mini.phase >= RHYTHM.winEnd) { miniFail(); }
      else updateRhythmUi();
    }
  }

  // ---- intro: ride cinematic lock + end ----
  if (state === 'intro') {
    player.introT += dt;
    if (player.introT < INTRO.UNLOCK) {
      // gently pull the view toward the doors while the train rides in
      if (!(window.__SE_DBG__ || {}).noLock) {
        player.yaw = damp(player.yaw, Math.PI, 2.2, dt);
        player.pitch = damp(player.pitch, 0.02, 2.2, dt);
      }
    }
    if (player.introT > INTRO.UNLOCK) {
      // intro hands control to the player — the player stays inside the train until they walk out on their own
      state = 'playing';
      stats.startTime = time;
      hideIntroText();
      setObjective('hud.objective');
      toast(t('toast.introEnd'), 4.8);
    }
  }

  // ---- camera ----
  const yawDelta = wrapAngle(player.yaw - player.prevYaw);
  const pitchDelta = player.pitch - player.prevPitch;
  player.yawVel = damp(player.yawVel, yawDelta / Math.max(dt, 0.001), 12, dt);
  player.pitchVel = damp(player.pitchVel, pitchDelta / Math.max(dt, 0.001), 12, dt);
  player.prevYaw = player.yaw; player.prevPitch = player.pitch;

  const bobY = Math.sin(player.bob * 2) * 0.032 * player.bobAmt;
  const bobX = Math.cos(player.bob) * 0.022 * player.bobAmt;
  let camX = player.x + rightX * bobX, camZ = player.z + rightZ * bobX;
  let camY = player.y + EYE_HEIGHT + bobY;
  let roll = -ms * 0.012 - (player.sprinting ? Math.sin(player.bob) * 0.004 : 0);

  // intro train ride rattle & lurch
  let camPitchExtra = 0;
  if (state === 'intro' && !(window.__SE_DBG__ || {}).noRattle) {
    const t = player.introT;
    const ride = introSpeed(t) / 27; // rattle fades exactly with the real train speed
    const settle = t >= INTRO.STOP ? Math.max(0, 1 - (t - INTRO.STOP) / 1.3) : 0;
    camX += Math.sin(time * 41) * 0.010 * ride + (Math.random() - 0.5) * 0.007 * ride + Math.sin(time * 2.1) * 0.014 * settle;
    camY += Math.sin(time * 33.5) * 0.015 * ride + Math.sin(time * 2.8) * 0.02 * settle;
    roll += Math.sin(time * 19.3) * 0.011 * ride + Math.sin(time * 3.3) * 0.006 * settle;
    // subtle inertia nod as the train comes to a complete stop: a small forward lurch that settles back
    const lu = t - INTRO.STOP;
    if (lu > -0.05 && lu < 1.2) {
      const u = Math.max(0, lu);
      const lurch = Math.exp(-u * 3.4) * Math.sin(u * 8.5);
      camX += fwdX * 0.07 * lurch; camZ += fwdZ * 0.07 * lurch;
      camY -= 0.010 * Math.abs(lurch);
      roll += 0.010 * lurch;
      camPitchExtra = 0.026 * lurch; // brief nod forward, then back to rest
    }
  }
  // hunted / chased: heartbeat-locked first-person tremble & jolt (no on-screen text)
  const chaseK = (state === 'playing') ? (fx.chase || 0) : 0;
  const heartK = (state === 'playing') ? Math.min(1.25, fx.heart || 0) : 0;
  if (chaseK > 0.04) {
    const tremX = Math.sin(time * 37.3) * 0.6 + Math.sin(time * 23.1 + 1.3) * 0.4;
    camX += tremX * 0.009 * chaseK + (Math.random() - 0.5) * 0.0075 * chaseK;
    camY += (Math.sin(time * 21.7) * 0.007 + heartK * 0.03) * chaseK;
    roll += (Math.sin(time * 13.9) * 0.007 + Math.sin(time * 31.1 + 0.6) * 0.004 * heartK) * chaseK;
  }
  // breathless heave while sprinting / exhausted
  const breathAmt = (state === 'playing' || state === 'intro')
    ? clamp((player.sprinting ? 0.55 : 0) + (player.exhausted ? 1 : Math.max(0, player.exhaustFx || 0) * 0.5), 0, 1) : 0;
  if (breathAmt > 0.01) {
    const bt = time * (player.exhausted ? 8.4 : 11.2);
    camY += Math.sin(bt) * 0.017 * breathAmt;
    camX += Math.sin(bt * 0.5 + 0.7) * 0.008 * breathAmt;
    roll += Math.sin(bt * 0.5) * 0.007 * breathAmt;
  }
  // damage shake
  if (player.shake > 0) {
    player.shake = Math.max(0, player.shake - dt * 2.8);
    const s = player.shake * player.shake;
    camX += (Math.random() - 0.5) * 0.13 * s;
    camY += (Math.random() - 0.5) * 0.11 * s;
    roll += (Math.random() - 0.5) * 0.055 * s;
  }
  camera.position.set(camX, camY, camZ);
  camera.rotation.set(player.pitch + camPitchExtra, player.yaw, roll);

  // FOV: chase WIDENS the view (wide-angle rush, up to +14° on top of the base) — sprint adds a small kick; hiding narrows slightly
  const chaseK2 = (state === 'playing') ? clamp(fx.chase || 0, 0, 1) : 0;
  const fovTarget = baseFov + (player.sprinting ? 3.5 : 0) + chaseK2 * 14
    - (hide.active ? 3.5 : 0);
  if (Math.abs(camera.fov - fovTarget) > 0.05) { camera.fov = damp(camera.fov, fovTarget, 5.5, dt); camera.updateProjectionMatrix(); }

  // ---- situational clown reactions (real voice lines) ----
  if (state === 'playing') {
    if (sprintVoiceCd > 0) sprintVoiceCd -= dt;
    if (trainVoiceCd > 0) trainVoiceCd -= dt;
    const chasedBy = [];
    for (const m of monsters) {
      if (m.guardian) continue;
      if (m.state === 'chase' || m.state === 'search') chasedBy.push(m);
      // flashlight shining right at the clown → "눈부시네~"
      if (m.flashCd === undefined) m.flashCd = 4 + Math.random() * 6;
      if (m.flashCd > 0) m.flashCd -= dt;
      const dx = m.x - player.x, dz = m.z - player.z;
      const d = Math.hypot(dx, dz);
      if (m.flashCd <= 0 && d < 11 && d > 0.5 && !m.search) {
        const fwdX2 = -Math.sin(player.yaw), fwdZ2 = -Math.cos(player.yaw);
        const dot = (dx / d) * fwdX2 + (dz / d) * fwdZ2;
        if (dot > 0.86) { m.flashCd = 14 + Math.random() * 8; monsterSpeak(m, 'flash', { range: 14 }); }
      }
    }
    // sprinting away from a pursuer → "뛰어봤자 내 손바닥 안이야!"
    if (player.sprinting && chasedBy.length && sprintVoiceCd <= 0) {
      sprintVoiceCd = 12 + Math.random() * 6;
      const m = chasedBy[0];
      monsterSpeak(m, 'chase6', { range: 28 });
    }
    // diving into the train's safe zone while hunted → "거기 숨으면 못 찾을 줄 알았지?"
    const inTrainSafe = player.z < 2.0 && player.y < 1.0;
    if (inTrainSafe && chasedBy.length && trainVoiceCd <= 0) {
      trainVoiceCd = 20;
      const m = chasedBy[0];
      after(0.4, () => { if (state === 'playing') monsterSpeak(m, 'train', { range: 30 }); });
    }
  }

  // hiding-spot doors (toilet stall / coin locker) swing shut while you hide
  if (world && world.hideSpots) {
    for (const hb of world.hideSpots) {
      if (!hb.door) continue;
      const tgt = (hide.active && hide.booth === hb) ? hb.door.closed : hb.door.open;
      if (Math.abs(hb.door.cur - tgt) > 0.002) {
        hb.door.cur = damp(hb.door.cur, tgt, 7, dt);
        hb.door.pivot.rotation.y = hb.door.cur;
      }
    }
  }

  // flashlight slight lag/sway
  flashlight.target.position.set(Math.sin(player.bob) * 0.08, -0.1 + Math.sin(time * 1.3) * 0.03, -6);

  // player body proxy (seen only in the restroom mirror)
  if (world.proxy) {
    const pr = world.proxy;
    pr.group.position.set(player.x, player.y, player.z);
    pr.group.rotation.y = player.yaw + Math.PI; // model faces its local +Z; camera forward is (-sin yaw, -cos yaw)
    pr.armL.rotation.x = Math.sin(player.bob) * 0.35 * player.bobAmt;
    pr.armR.rotation.x = -Math.sin(player.bob) * 0.12 * player.bobAmt;
    pr.head.rotation.x = player.pitch * 0.6;
    pr.torso.rotation.x = player.sprinting ? 0.12 : 0.03 + Math.sin(player.bob * 2) * 0.02 * player.bobAmt;
    pr.group.visible = !hide.active;
  }
}

function wrapAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

/* ---------------- train doors animation ---------------- */
function updateTrainDoor(dt) {
  const d = world.trainDoor;
  if (d.open < d.target) {
    d.open = Math.min(d.target, d.open + dt / 2.2);
    const e = d.open < 0.5 ? 2 * d.open * d.open : 1 - Math.pow(-2 * d.open + 2, 2) / 2;
    d.left.position.x = -0.475 - e * 0.95;
    d.right.position.x = 0.475 + e * 0.95;
  }
}

/* ---------------- exit checks & monsters ---------------- */
function updateExits(dt) {
  if (state !== 'playing') return;
  for (const ex of world.exits) {
    const t = ex.trigger;
    if (player.x > t.minX && player.x < t.maxX && player.z > t.minZ && player.z < t.maxZ && player.y > 4.0) {
      if (ex.hasMonster) {
        const g = ex.guardian;
        if (g && g.lungeCd <= 0 && g.attackCd <= 0.5) {
          g.alerted = true;
          monsterBlocked(ex);
          if (g.state !== 'lunge') { g.state = 'lunge'; g.lungeT = 1.2; g.lungeCd = 2.4; g.lungeAnim = 1.0; }
        }
      } else {
        win(ex.id);
      }
    }
  }
}

function updateMonsters(dt) {
  if (state !== 'playing' && !(state === 'intro' && player.introT > INTRO.UNLOCK)) return;
  if (paused) return;
  const ctx = {
    player: { x: player.x, y: player.y, z: player.z, sprinting: player.sprinting, exhausted: player.exhausted, hidden: hide.active },
    dark: power.blackoutSmoothed,
    cb: {
      onAttack: monsterAttack, onBlocked: monsterBlocked, onGrowl: monsterGrowl,
      onFootstep: monsterFootstep, onBang: monsterBang, onChaseStart: monsterChaseStart,
    },
  };
  for (const m of monsters) m.update(dt, ctx);
}

function nearestMonsterDist() {
  let nd = 999;
  for (const m of monsters) {
    const d = Math.hypot(m.x - player.x, m.z - player.z);
    if (d < nd) nd = d;
  }
  return nd;
}

/* ------------------------------------------------------------------ */
/* loops / audio beds                                                  */
/* ------------------------------------------------------------------ */
let loAmb = null, loHeart = null, loBreath = null;

function initLoops() {
  loAmb = audio.makeLoop('ambience_station', { volume: 0.3 });
  loHeart = audio.makeLoop('heartbeat', { volume: 0 });
  loBreath = audio.makeLoop('breath_panic', { volume: 0 });
  loAmb.start(); loHeart.start(); loBreath.start();
}

function updateBeds(dt) {
  const nd = nearestMonsterDist();
  let danger = clamp(1 - (nd - 1.8) / 11.5, 0, 1);
  if (state === 'title') danger = 0;
  const chasing = monsters.some((m) => !m.guardian && (m.state === 'chase' || m.state === 'search'));
  if (chasing) danger = Math.max(danger, 0.75);
  dangerSmoothed = damp(dangerSmoothed, danger, 3.5, dt);

  const ex = player.exhausted ? 1 : clamp((1 - player.stamina / player.maxStamina) * 0.7, 0, 0.55);
  fx.exhaust = damp(fx.exhaust, ex, 5, dt);

  // heartbeat
  const lowHp = clamp(1 - player.hp / (player.maxHp * 0.45), 0, 1);
  const hbVol = state === 'playing' ? clamp(Math.max(dangerSmoothed * 1.0, (player.exhausted ? 0.85 : 0), lowHp * 0.65), 0, 1) : 0;
  loHeart.setVolume(hbVol);
  loHeart.setRate(0.85 + dangerSmoothed * 0.75 + (player.exhausted ? 0.35 : 0));
  // exhausted / terrified breathing
  const brVol = state === 'playing' ? (player.exhausted ? 1.0 : (player.stamina < player.maxStamina * 0.4 ? 0.42 : (dangerSmoothed > 0.6 ? 0.35 : 0))) : 0;
  loBreath.setVolume(brVol);
  loBreath.setRate(0.95 + (player.exhausted ? 0.2 : 0));
  // station ambience (silent during the escape ending — the street-level crossing mix takes over)
  if (loAmb) {
    loAmb.setVolume(state === 'win' ? 0 : (power.mode === 'off' ? 0.5 : 0.3));
    loAmb.setRate(power.mode === 'off' ? 0.86 : 1);
  }
  // chase tension loop (heartbeat + horror chase music): swells while hunted, fades out slowly once the chase is lost
  if (state === 'playing') {
    const chased = monsters.some((m) => !m.guardian && (m.state === 'chase' || m.state === 'lunge'));
    const lvl = clamp(Math.max((fx.chase || 0) * (chased ? 1.12 : 0.35), chased ? 0.55 : 0), 0, 1);
    if (lvl > 0.03) { audio.startChaseBed(); audio.setChaseBed(lvl); }
    else audio.setChaseBed(0);
  } else {
    audio.setChaseBed(0);
  }
}

/* ------------------------------------------------------------------ */
/* HUD                                                                 */
/* ------------------------------------------------------------------ */
let objectiveKey = 'hud.objective';
function setObjective(key) { objectiveKey = key; const el = $('objective'); if (el) el.textContent = t(key); }

let hudAcc = 0;
function updateHUD(dt) {
  hudAcc += dt;
  if (hudAcc < 0.05) return;
  hudAcc = 0;
  // VHS timestamp 2004.08.17 00:17:xx
  const fakeSec = 17 * 60 + Math.floor(state === 'title' ? 0 : (time % 3600));
  const hh = String(Math.floor(fakeSec / 3600) % 24).padStart(2, '0');
  const mm = String(Math.floor(fakeSec / 60) % 60).padStart(2, '0');
  const ss = String(fakeSec % 60).padStart(2, '0');
  const rt = $('rec-time'); if (rt) rt.textContent = `2004.08.17  ${hh}:${mm}:${ss}`;

  const hpPct = clamp(player.hp / player.maxHp * 100, 0, 100);
  const stPct = clamp(player.stamina / player.maxStamina * 100, 0, 100);
  const hpFill = $('hp-fill'); if (hpFill) hpFill.style.width = hpPct + '%';
  const hpText = $('hp-text'); if (hpText) hpText.textContent = `${Math.ceil(player.hp)} / ${Math.round(player.maxHp)}`;
  const stFill = $('st-fill'); if (stFill) { stFill.style.width = stPct + '%'; stFill.classList.toggle('low', player.exhausted || stPct < 25); stFill.classList.toggle('buff', time < player.buffUntil); }
  const stText = $('st-text');
  if (stText) stText.textContent = player.exhausted ? t('hud.exhausted') : (player.sprinting ? t('hud.sprinting') : `${Math.round(player.stamina)} / ${Math.round(player.maxStamina)}`);
  const stBox = $('stamina-box');
  if (stBox) {
    stBox.classList.toggle('exhausted', player.exhausted);
    // stamina row hides while full (and not exhausted) and fades in as soon as it drains
    stBox.classList.toggle('is-full', !player.exhausted && player.stamina >= player.maxStamina - 0.01);
  }

  const buffBar = $('buff-bar');
  if (buffBar) {
    const rem = player.buffUntil - time;
    if (rem > 0) {
      buffBar.classList.add('on');
      $('buff-fill').style.width = clamp(rem / VEND_BUFF_TIME * 100, 0, 100) + '%';
      $('buff-text').textContent = `${rem.toFixed(1)}s`;
    } else buffBar.classList.remove('on');
  }
  // exit chip nearest highlight
  if (state === 'playing') {
    let nearId = 0, nd = 999;
    for (const ex of world.exits) {
      const d = Math.hypot(ex.cx - player.x, ex.cz - player.z);
      if (d < nd) { nd = d; nearId = ex.id; }
    }
    for (let i = 1; i <= 5; i++) {
      const chip = $('exit-chip-' + i);
      if (chip) chip.classList.toggle('near', i === nearId && nd < 9 && !chip.classList.contains('blocked'));
    }
  }
  // crosshair hide during intro/title
  const ch = $('crosshair'); if (ch) ch.classList.toggle('on', state === 'playing');
  // monster subtitle auto-hide
  const subEl = $('monster-sub');
  if (subEl && subEl.classList.contains('on') && (state !== 'playing' || time > sub.until)) subEl.classList.remove('on');
}

/* ------------------------------------------------------------------ */
/* FX post-processing params                                           */
/* ------------------------------------------------------------------ */
function updateFX(dt) {
  const buff = time < player.buffUntil;
  // ---- hunted / chased meter: proximity + active pursuit + blackout tension ----
  let pursued = false, pursuerDist = 99;
  if (state === 'playing') {
    for (const m of monsters) {
      if (!m.guardian && (m.state === 'chase' || m.state === 'search')) { pursued = true; pursuerDist = Math.min(pursuerDist, Math.hypot(m.x - player.x, m.z - player.z)); }
      else if (m.guardian && (m.state === 'lunge' || (m.state === 'guard' && m.alerted))) { pursued = true; pursuerDist = Math.min(pursuerDist, Math.hypot(m.x - player.x, m.z - player.z)); }
    }
  }
  const chaseTarget = (state !== 'playing') ? 0
    : clamp(Math.max(dangerSmoothed * 1.05, pursued ? 0.72 + (1 - clamp(pursuerDist / 12, 0, 1)) * 0.28 : 0, power.blackoutSmoothed * 0.3), 0, 1);
  chaseSmoothed = damp(chaseSmoothed, chaseTarget, 4.5, dt);
  const c = chaseSmoothed;
  // heartbeat: double-thump (lub-dub) that speeds up the more hunted you are
  if (state === 'playing') heartPhase += dt * (0.95 + c * 0.85 + (player.exhausted ? 0.3 : 0) + (player.sprinting ? 0.22 : 0));
  const hph = heartPhase - Math.floor(heartPhase);
  const hb = Math.exp(-(hph * hph) / 0.0026) + 0.55 * Math.exp(-((hph - 0.23) * (hph - 0.23)) / 0.0032);
  fx.chase = c;
  fx.heart = clamp(hb * clamp(c * 1.25 + (player.exhausted ? 0.3 : 0) + (player.sprinting ? 0.22 : 0), 0, 1), 0, 1.3);

  // exhaustion chromatic aberration (controlled but unmistakable) + hunted tension flicker
  const exh = fx.exhaust;
  const exhPulse = player.exhausted ? 1 : clamp(player.exhaustFx, 0, 1);
  const chromaTarget = exhPulse * (0.0062 + 0.0026 * Math.sin(time * 9.5)) + (player.exhaustFx > 0 ? player.exhaustFx * 0.0045 : 0) + c * (0.0014 + 0.002 * fx.heart);
  fx.chroma = damp(fx.chroma, Math.max(chromaTarget, 0), 10, dt);
  player.exhaustFx = Math.max(0, player.exhaustFx - dt * 0.9);

  // motion blur from camera rotation + movement (+ heartbeat tunnel squeeze when hunted)
  const angSpeed = Math.hypot(player.yawVel, player.pitchVel);
  const blurTX = clamp(-player.yawVel * 0.0075, -0.05, 0.05);
  const blurTY = clamp(player.pitchVel * 0.0075, -0.04, 0.04);
  fx.blurX = damp(fx.blurX, blurTX, 14, dt);
  fx.blurY = damp(fx.blurY, blurTY, 14, dt);
  const sp = player.speedCur || 0;
  const radialTarget = clamp((player.sprinting ? (sp - 2) * 0.005 : Math.max(0, (sp - 1.5) * 0.003)), 0, 0.032) + c * fx.heart * 0.011;
  fx.radial = damp(fx.radial, Math.max(0, radialTarget), 10, dt);
  const trailTarget = clamp(angSpeed * 0.05 + (player.sprinting ? 0.12 : Math.max(0, sp - 2) * 0.028), 0, 0.46);
  fx.trail = damp(fx.trail, trailTarget, trailTarget > fx.trail ? 18 : 7, dt);

  // glitch & flashes
  glitchFx = Math.max(0, glitchFx - dt * 1.8);
  let chaseGlitch = 0;
  for (const m of monsters) {
    if (!m.guardian && (m.state === 'chase' || m.state === 'search')) {
      const d = Math.hypot(m.x - player.x, m.z - player.z);
      if (d < 7) chaseGlitch = Math.max(chaseGlitch, (1 - d / 7) * 0.22);
    }
  }
  fx.glitch = clamp(glitchFx + chaseGlitch + c * fx.heart * 0.07 + (power.mode === 'flicker' ? 0.10 * Math.random() : 0), 0, 1);
  player.dmgFlash = Math.max(0, player.dmgFlash - dt * 3.6);
  fx.flash = damp(fx.flash, player.dmgFlash, 20, dt);
  fx.buff = damp(fx.buff, buff ? 0.75 : 0, 6, dt);
  fx.danger = dangerSmoothed;
  fx.power = power.blackoutSmoothed;
  fx.time = time;

  // black / white fades
  let blackTarget = 0, whiteTarget = 0;
  if (state === 'title') { blackTarget = 0; }
  else if (state === 'intro') { blackTarget = (window.__SE_DBG__ || {}).noBlack ? 0 : (player.introT < 1.0 ? 1 - player.introT / 1.0 : 0); }
  else if (state === 'dead') { blackTarget = clamp((player.deadT - 1.15) * 1.1, 0, 0.82); }
  else if (state === 'win') { whiteTarget = clamp((player.winT - 0.95) / 1.0, 0, 1); }
  blackFade = damp(blackFade, blackTarget, state === 'dead' ? 9 : 10, dt);
  whiteFade = damp(whiteFade, whiteTarget, 5, dt);
  fx.black = blackFade;
  fx.white = whiteFade;
  fx.exposure = 1.05 + fx.power * 0.05;
}

/* ------------------------------------------------------------------ */
/* touch controls                                                      */
/* ------------------------------------------------------------------ */
function setupTouch() {
  isTouch = (('ontouchstart' in window) || navigator.maxTouchPoints > 0) && window.matchMedia('(pointer: coarse)').matches;
  window.addEventListener('touchstart', () => { if (!isTouch && state !== 'loading') { isTouch = true; $('touch-ui').classList.add('on'); } }, { once: true, passive: true });

  const joyZone = $('joy-zone'), joyKnob = $('joy-knob'), joyBase = $('joy-base');
  let joyId = null, jcx = 0, jcy = 0;
  const joyStart = (e) => {
    const t = e.changedTouches ? e.changedTouches[0] : e;
    joyId = t.identifier !== undefined ? t.identifier : 'mouse';
    const r = joyBase.getBoundingClientRect();
    jcx = r.left + r.width / 2; jcy = r.top + r.height / 2;
    joyMove(e);
  };
  const joyMove = (e) => {
    if (joyId === null) return;
    let t = null;
    if (e.changedTouches) { for (const tt of e.changedTouches) if (tt.identifier === joyId) t = tt; }
    else t = e;
    if (!t) return;
    let dx = t.clientX - jcx, dy = t.clientY - jcy;
    const max = 46; const len = Math.hypot(dx, dy);
    if (len > max) { dx = dx / len * max; dy = dy / len * max; }
    joy.x = dx / max; joy.y = dy / max;
    joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
    e.preventDefault && e.preventDefault();
  };
  const joyEnd = (e) => {
    if (e.changedTouches) {
      let found = false; for (const tt of e.changedTouches) if (tt.identifier === joyId) found = true;
      if (!found) return;
    }
    joyId = null; joy.x = 0; joy.y = 0; joyKnob.style.transform = 'translate(0px,0px)';
  };
  joyZone.addEventListener('touchstart', joyStart, { passive: false });
  joyZone.addEventListener('touchmove', joyMove, { passive: false });
  joyZone.addEventListener('touchend', joyEnd);
  joyZone.addEventListener('touchcancel', joyEnd);

  const look = $('look-zone');
  let lookId = null, lx = 0, ly = 0;
  look.addEventListener('touchstart', (e) => {
    const t = e.changedTouches[0]; lookId = t.identifier; lx = t.clientX; ly = t.clientY;
  }, { passive: true });
  look.addEventListener('touchmove', (e) => {
    let t = null; for (const tt of e.changedTouches) if (tt.identifier === lookId) t = tt;
    if (!t) return;
    const dx = t.clientX - lx, dy = t.clientY - ly; lx = t.clientX; ly = t.clientY;
    if (state === 'playing' || (state === 'intro' && player.introT > INTRO.UNLOCK)) {
      player.yaw -= dx * 0.0046; player.pitch -= dy * 0.0042;
      player.pitch = clamp(player.pitch, -1.45, 1.45);
    }
    e.preventDefault();
  }, { passive: false });
  look.addEventListener('touchend', (e) => { for (const tt of e.changedTouches) if (tt.identifier === lookId) lookId = null; });
  look.addEventListener('touchcancel', () => { lookId = null; });
  // called from clearInputState() on blur / app switch so returning touches immediately work again
  touchReset = () => {
    joyId = null; joy.x = 0; joy.y = 0; joyKnob.style.transform = 'translate(0px,0px)';
    lookId = null; lx = 0; ly = 0;
  };

  const bindBtn = (id, down, up) => {
    const el = $(id); if (!el) return;
    el.addEventListener('touchstart', (e) => { e.preventDefault(); e.stopPropagation(); down && down(); }, { passive: false });
    el.addEventListener('touchend', (e) => { e.preventDefault(); e.stopPropagation(); up && up(); });
    el.addEventListener('touchcancel', (e) => { up && up(); });
    el.addEventListener('click', (e) => { e.preventDefault(); down && down(); up && up(); });
  };
  bindBtn('btn-jump', () => { keys.Space = true; }, null);
  bindBtn('btn-sprint', () => { touchSprint = true; }, () => { touchSprint = false; });
  bindBtn('btn-use', () => { tryInteract(); }, null);

  // direct taps on the rhythm ring and the canvas also count (window capture listeners above handle the rest; rhythmTap dedupes)
  const rhythmEl = $('rhythm'), glEl = $('gl');
  [rhythmEl, glEl].forEach((el) => {
    if (!el) return;
    el.addEventListener('pointerdown', (e) => { if (hide.mini && hide.mini.active) { if (e.cancelable) e.preventDefault(); rhythmTap(); } });
    el.addEventListener('touchstart', (e) => { if (hide.mini && hide.mini.active) { if (e.cancelable) e.preventDefault(); rhythmTap(); } }, { passive: false });
  });
}

/* ------------------------------------------------------------------ */
/* main frame                                                          */
/* ------------------------------------------------------------------ */
function frame() {
  requestAnimationFrame(frame);
  const now = performance.now() / 1000;
  let d = now - lastFrame; lastFrame = now;
  if (d > 0.08) d = 0.08;
  const ts = (window.__SE_DBG__ && window.__SE_DBG__.timeScale) || 1; // test harness only: speeds up game time on slow software GL
d = d * ts;
  dt = d; if (!paused) time += dt; // pause freezes game time so timers / intro / buffs never drift

  // process timers
  if (gameTimers.length) {
    const due = [];
    gameTimers = gameTimers.filter((t) => { if (t.t <= time) { due.push(t); return false; } return true; });
    for (const t of due) { try { t.fn(); } catch (e) { /* ignore */ } }
  }

  if (world) {
    if (state !== 'loading') {
      if (!paused) {
        if (state !== 'dead' && state !== 'win') {
          updatePower(dt);
          updateTrainDoor(dt);
          updateIntro(dt);
          updatePlayer(dt);
          if (state === 'playing') {
            updateMonsters(dt);
            if (hide.active) updateHideSearch(dt);
            updateExits(dt);
            updateMachines(dt);
            updateAmbientEvents(dt);
          } else {
            if (hide.active) updateHideSearch(dt);
          }
        } else {
          updatePower(dt);
          if (state === 'dead') updateDead(dt);
          if (state === 'win') updateWin(dt);
        }
      }
      updateBeds(dt);
      audio.setListener(player.x, player.y + EYE_HEIGHT, player.z); // 3D audio is heard from the player's camera, not the world origin
      audio.update(dt);
      updateFX(dt);
      updateHUD(dt);
      updateLightGating();
      // monsters: hidden during title / train intro, distance-culled during play (big draw-call saving)
      for (const m of monsters) {
        let vis = false;
        if (m.scareT > 0) vis = true;
        else if (state === 'playing') {
          const md = Math.hypot(m.x - player.x, m.z - player.z);
          vis = md < 28 && Math.abs((m.y || 0) - player.y) < 12;
        }
        m.mesh.visible = vis;
      }
      // tunnel scrims only while sitting inside the train before the doors open
      if (world.trainScrims) {
        const scrimVis = state === 'title' || (state === 'intro' && player.introT < INTRO.DOOR && !paused);
        for (const s of world.trainScrims) s.visible = scrimVis;
      }
      // hanging straps sway with the ride
      if (world.trainStraps) {
        const ride = state === 'intro' ? introSpeed(player.introT) / 27 : 0;
        for (const st of world.trainStraps) {
          st.pivot.rotation.x = Math.sin(time * 2.3 + st.phase) * (0.035 + ride * 0.2) + Math.sin(time * 7.1 + st.phase * 2) * ride * 0.06;
          st.pivot.rotation.z = Math.sin(time * 1.7 + st.phase * 1.3) * (0.02 + ride * 0.08);
        }
      }
      // strict Reflector gating: only in the owning zone while actually in play (never title / intro / dead / win)
      const inPlay = state === 'playing';
      const inRestroom = player.x < -20.5 && player.z > 29;
      if (world.mirror) {
        world.mirror.visible = inPlay && player.x < -17.5 && player.z > 28 && player.z < 45;
        world.mirror.material.uniforms.uTime.value = time;
      }
      if (world.wetFloor) {
        world.wetFloor.visible = inPlay && player.y > 4.5 && player.z > 16.6 && player.z < 43.6 && !inRestroom;
        world.wetFloor.material.uniforms.uTime.value = time;
      }
      postfx.render(scene, camera, fx);
    }
  }
}

/* ------------------------------------------------------------------ */
/* debug / test API                                                    */
/* ------------------------------------------------------------------ */
window.__SE__ = {
  get state() { return state; },
  get paused() { return paused; },
  player, power, fx, stats,
  get world() { return world; },
  get monsters() { return monsters; },
  get exitMonsterIds() { return exitMonsterIds; },
  get postfx() { return postfx; },
  get camera() { return camera; },
  get renderer() { return renderer; },
  get audio() { return audio; },
  get hide() { return hide; },
  get nearbyBooth() { return nearbyBooth; },
  get uiLang() { return getUiLang(); },
  get voiceLang() { return getVoiceLang(); },
  setUiLang, setVoiceLang,
  speak: (key, opts = {}) => {
    const m = opts.monster || monsters.find((mm) => !mm.guardian) || null;
    monsterSpeak(m, key || 'chase1', opts);
  },
  laugh: (i = 0) => { audio.play(['laugh1', 'laugh2', 'laugh3'][i % 3], { volume: 1 }); },
  get subtitle() { return { main: ($('monster-sub-main') || {}).textContent || '', tr: ($('monster-sub-tr') || {}).textContent || '', on: !!($('monster-sub') && $('monster-sub').classList.contains('on')), until: sub.until }; },
  perf: () => {
    let lights = 0; scene.traverse((o) => { if (o.isLight && o.visible) lights++; });
    // measure one raw scene pass (postfx resets renderer.info each pass)
    const prevAuto = renderer.info.autoReset; renderer.info.autoReset = false; renderer.info.reset();
    renderer.setRenderTarget(null); renderer.render(scene, camera);
    const calls = renderer.info.render.calls, tris = renderer.info.render.triangles;
    renderer.info.autoReset = prevAuto;
    return { calls, tris, lights, programs: renderer.info.programs ? renderer.info.programs.length : 0, ure: [postfx.lowW, postfx.lowH], dpr: renderer.getPixelRatio(), mobile: IS_MOBILE_GPU, taps: postfx.taps };
  },
  get time() { return time; },
  get rhythm() { return RHYTHM; },
  get jumpscare() { return jumpscare; },
  get winSeq() { return winSeq; },
  startDebug: () => startPlayingFromTitleDebug(),
  startTitleFlow: () => { $('title').classList.remove('on'); startFromTitle(); },
  teleport: (x, y, z, yaw, pitch = 0) => { player.x = x; player.y = y; player.z = z; if (yaw !== undefined) { player.yaw = yaw; player.prevYaw = yaw; } player.pitch = pitch; player.vx = player.vz = player.vy = 0; },
  pick: (nx, ny, maxDist = 12) => {
    const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(nx, ny), camera);
    const hits = rc.intersectObjects(scene.children, true).filter((h) => h.object.visible && (h.object.layers.mask & 1) !== 0 && h.distance < maxDist);
    return hits.slice(0, 8).map((h) => ({
      name: h.object.name || null, chain: (() => { let p = h.object, a = []; while (p && a.length < 3) { a.push(p.name || p.type); p = p.parent; } return a.join('<'); })(),
      mat: h.object.material && (h.object.material.name || h.object.material.type), color: h.object.material && h.object.material.color && h.object.material.color.getHexString(), map: !!(h.object.material && h.object.material.map),
      dist: +h.distance.toFixed(2), point: h.point.toArray().map((n) => +n.toFixed(2)), side: h.object.material && h.object.material.side,
    }));
  },
  triggerOutage: () => { power.nextOutage = 0; triggerOutage(); },
  setPowerMode: (mode) => { power.mode = mode; if (mode === 'off') power.offT = 999; if (mode === 'on') power.flickerOn = true; },
  setPaused: (p, silent) => { paused = !!p; if (!silent) $('pause').classList.toggle('on', !!p); },
  setState: (s) => { state = s; },
  setIntroT: (t) => { player.introT = t; },
  setInvincible: (v) => { invincible = !!v; },
  win: (id) => win(id || 1),
  die: () => die('debug', null),
  dieBy: (idx = 0) => { const m = monsters[idx] || monsters[0]; if (m) die(m.guardian ? 'guardian' : 'roamer', m); },
  restart: () => restartRun(),
  interact: () => tryInteract(),
  tapRhythm: () => rhythmTap(),
  clearMonsters: () => { for (const m of monsters) scene.remove(m.mesh); monsters = []; },
  spawnAt: (x, z, opts = {}) => {
    const m = new Monster(scene, world, opts.kind === 'guardian' ? { kind: 'guardian', exit: world.exits[0] } : { kind: 'roamer', startNode: 20 });
    m.x = x; m.z = z; m.y = floorY(world, x, z); m.mesh.position.set(m.x, m.y, m.z);
    if (opts.yaw !== undefined) { m.yaw = opts.yaw; m.mesh.rotation.y = m.yaw; }
    if (opts.state) m.state = opts.state;
    if (opts.speed !== undefined) m.speed = opts.speed;
    if (opts.jaw !== undefined) { m.jawCur = opts.jaw; }
    if (opts.alerted !== undefined) m.alerted = opts.alerted;
    if (opts.scare) m.scare();
    if (opts.freeze) { m.frozen = true; }
    monsters.push(m); return m;
  },
  pose: (m, opts = {}) => {
    if (opts.x !== undefined) m.x = opts.x; if (opts.z !== undefined) m.z = opts.z;
    m.y = floorY(world, m.x, m.z); if (opts.yaw !== undefined) m.yaw = opts.yaw;
    if (opts.state) m.state = opts.state; if (opts.speed !== undefined) m.speed = opts.speed;
    if (opts.jaw !== undefined) m.jawCur = opts.jaw; if (opts.alerted !== undefined) m.alerted = opts.alerted;
    if (opts.scare) m.scare();
    m.mesh.position.set(m.x, m.y, m.z); m.mesh.rotation.y = m.yaw;
  },
};

/* ------------------------------------------------------------------ */
/* boot                                                                */
/* ------------------------------------------------------------------ */
function onLanguageChanged() {
  // re-render dynamic HUD strings that are not plain data-i18n nodes
  const ob = $('objective'); if (ob) ob.textContent = t(objectiveKey);
  const ub = $('btn-use');
  if (ub) ub.textContent = (hide.active ? (hide.mini && hide.mini.active ? t('btn.hold') : t('btn.leave')) : t('btn.use'));
  // if a monster subtitle is on screen right now, refresh it in the new language
  const subEl = $('monster-sub');
  if (subEl && subEl.classList.contains('on')) {
    const mainTxt = $('monster-sub-main') ? $('monster-sub-main').textContent : '';
    const key = Object.keys(MONSTER_LINES_MAP).find((k) => LANGS_ALL.some((l) => monsterLine(k, l) === mainTxt));
    if (key) {
      const vl = getVoiceLang();
      if ($('monster-sub-main')) $('monster-sub-main').textContent = monsterLine(key, vl);
      if ($('monster-sub-tr')) $('monster-sub-tr').textContent = vl !== getUiLang() ? monsterLine(key, getUiLang()) : '';
    }
  }
  // refresh death / win stats cards if visible
  if (state === 'dead') {
    const secs = time - (stats.startTime || time);
    renderStats('stats-death', [
      [t('stats.survive'), fmtTime(secs)],
      [t('stats.blocked'), t('stats.blockedV', { n: stats.blockedFound })],
      [t('stats.vend'), t('stats.vendV', { n: stats.vendUses })],
    ]);
  } else if (state === 'win') {
    renderStats('stats-win', [
      [t('stats.time'), fmtTime(stats.escapeTime)],
      [t('stats.exit'), t('stats.exitV', { n: stats.escapeExit })],
      [t('stats.vend'), t('stats.vendV', { n: stats.vendUses })],
      [t('stats.hp'), `${stats.escapeHp} / ${stats.escapeMaxHp}`],
      [t('stats.blocked'), t('stats.blockedV', { n: stats.blockedFound })],
    ]);
  }
}

function boot() {
  setupTouch();
  initLoops();
  bindLangSelectors();
  onLangChange(onLanguageChanged);
  window.__SE_UI_BEEP__ = () => { audio.uiBeep(880, 0.06, 0.08); };
  const bar = $('loading-bar');
  let texDone = 0, sndDone = 0;
  const sndTotal = SOUND_KEYS.length || 46;
  const totalEst = 44 + sndTotal;
  const prog = () => {
    const p = Math.min(100, Math.round((texDone + sndDone) / totalEst * 100));
    if (bar) bar.style.width = p + '%';
  };
  const texP = bank.init((d, t) => { texDone = t * (d / t); prog(); });
  const sndP = audio.preload((d) => { sndDone = Math.round(d / sndTotal * sndTotal); prog(); });
  Promise.all([texP, sndP]).then(async () => {
    try {
      await new Promise((r) => setTimeout(r, 30));
      // real CC0 metro-car model (tevy.dev "Metro Train Car" LOD1, converted to plain GLB); procedural fallback if it fails
      let trainGltf = null, clownGltf = null;
      try {
        const gl = new GLTFLoader();
        [trainGltf, clownGltf] = await Promise.all([
          gl.loadAsync(assetUrl('assets/models/metro_train.glb')).catch((e) => { console.warn('train GLB unavailable, using procedural train', e); return null; }),
          gl.loadAsync(assetUrl('assets/models/clown_monster.glb')).catch((e) => { console.warn('clown GLB unavailable, using stand-in monster', e); return null; }),
        ]);
        if (clownGltf) setMonsterModel(clownGltf);
      } catch (e) { console.warn('model load failed', e); }
      world = buildWorld(scene, bank, trainGltf, envMap);
      for (const ex of world.exits) exitMap[ex.id] = ex;
      // the restroom mirror should also see the layer-1 player body proxy
      if (world.mirror && world.mirror.camera) world.mirror.camera.layers.enable(1);
      // Pre-compile every shader program and warm up textures during loading so the intro never hitches.
      await new Promise((r) => setTimeout(r, 30));
      resize();
      // temporarily spawn the creatures so their materials are compiled during the warm-up as well
      try {
        resetExits(); spawnMonsters();
        if (monsters[0]) { monsters[0].x = -0.9; monsters[0].z = 28.5; monsters[0].y = 5; monsters[0].mesh.position.set(-0.9, 5, 28.5); monsters[0].mesh.rotation.y = 0; }
        if (monsters[3]) { monsters[3].x = 1.1; monsters[3].z = 30.5; monsters[3].y = 5; monsters[3].mesh.position.set(1.1, 5, 30.5); monsters[3].mesh.rotation.y = 0; }
      } catch (e) { /* ignore */ }
      try {
        applyLightGating(0, 5, 20, 'playing');
        camera.position.set(0, 5.4, 13.5); camera.lookAt(0, 5.5, 44);
        if (typeof renderer.compileAsync === 'function') await renderer.compileAsync(scene, camera);
        else renderer.compile(scene, camera);
      } catch (e) { /* ignore compile warm-up errors */ }
      // warm-up renders (hidden under the loading screen) — binds textures, compiles each light-count variant
      try {
        const warmFx = { time: 0, chroma: 0, blurX: 0, blurY: 0, radial: 0, trail: 0, danger: 0, chase: 0, heart: 0, exhaust: 0, flash: 0, buff: 0, glitch: 0, white: 0, black: 1, power: 0, exposure: 1.0 };
        const warmViews = [
          [[0, 1.65, -1.4], [0, 1.6, 6], false, false, 'title'],     // inside the train (title / intro lighting)
          [[0, 5.4, 13.5], [0, 5.4, 44], true, false, 'playing'],      // concourse looking south (exits)
          [[0, 5.4, 37], [0, 5.2, 16], true, false, 'playing'],        // concourse looking north (booths, ticket machines)
          [[0, 1.65, 2.2], [0, 1.5, 8], false, false, 'playing'],      // platform looking at south wall / stairs / vending
          [[-8, 1.65, 4], [-28, 1.2, 7], false, false, 'playing'],     // platform looking west
          [[-24.5, 6.65, 36.5], [-29.8, 6.5, 36.5], false, true, 'playing'], // restroom + mirror
          [[0, 6.4, 24], [0.5, 6.6, 30.5], true, false, 'playing'],    // monsters (temporary warm-up copies)
        ];
        for (const [pos, look, floorOn, mirrorOn, vstate] of warmViews) {
          if (world.wetFloor) world.wetFloor.visible = floorOn;
          if (world.mirror) world.mirror.visible = mirrorOn;
          applyLightGating(pos[0], pos[1], pos[2], vstate);
          camera.position.set(pos[0], pos[1], pos[2]); camera.lookAt(look[0], look[1], look[2]);
          postfx.render(scene, camera, warmFx);
        }
        if (world.wetFloor) world.wetFloor.visible = false;
        if (world.mirror) world.mirror.visible = false;
        for (const m of monsters) scene.remove(m.mesh);
        monsters = [];
      } catch (e) { /* ignore warm-up errors */ }
      postfx.resetHistory();
      applyLightGating(0, 0, -1.5, 'title');
      enterTitle();
    } catch (err) {
      console.error('world build failed', err);
      window.__SE_ERROR__ = String(err && err.stack || err);
    }
  });
  $('btn-start')?.addEventListener('click', () => { startFromTitle(); });
  $('btn-retry')?.addEventListener('click', () => { restartRun(); });
  $('btn-again')?.addEventListener('click', () => { restartRun(); });
  $('pause-resume')?.addEventListener('click', () => { resumeFromPointerUnlock(); });
  $('pause')?.addEventListener('click', (e) => { if (e.target && e.target.id === 'pause') resumeFromPointerUnlock(); });
  $('pause-restart')?.addEventListener('click', () => { setPaused(false); restartRun(); });
  $('btn-pause')?.addEventListener('click', () => { if (state === 'playing' || state === 'intro') setPaused(!paused); });
  lastFrame = performance.now() / 1000;
  requestAnimationFrame(frame);
}

boot();
