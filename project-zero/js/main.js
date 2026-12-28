import * as THREE from '../vendor/three.module.min.js';
import {
  WEAPONS, CROSSHAIRS, SPAWN, ROUND_TIME, PLANT_TIME, BOMB_TIME, DEFUSE_TIME,
  DEFUSE_CHECKPOINT, ROUND_RESET_DELAY, SITES
} from './config.js';
import {
  clamp, damp, lerp, rand, easeOutCubic, easeInOutQuad, formatTime, loadOBJ, makeMuzzleTexture
} from './utils.js';
import { loadWorldTextures, buildWorld, makeEnvTexture } from './world.js';
import { AudioEngine, ANNOUNCER_CUES } from './audio.js';
import { FxManager } from './fx.js';
import { BotManager } from './bots.js';
import { SpikeManager } from './spike.js';
import { WeaponSystem } from './weapons.js';
import { TouchControls } from './touch.js';

const $ = id => document.getElementById(id);

const OBJ_NAMES = [
  'rifle_vandal_body', 'rifle_vandal_trim', 'rifle_phantom_body', 'rifle_phantom_trim',
  'sniper_operator_body', 'sniper_operator_trim', 'pistol_classic_body', 'pistol_classic_trim',
  'revolver_sheriff_body', 'revolver_sheriff_trim', 'hand_knife', 'knife_handle', 'knife_blade',
  'hand_rifle_right', 'hand_rifle_left', 'hand_pistol', 'dummy_head', 'dummy_visor', 'dummy_torso',
  'dummy_arm', 'dummy_leg', 'spike_case', 'spike_core', 'crate_beveled', 'arch_4m', 'truss_6m',
  'booth_counter', 'cover_angled', 'stair_2m', 'signboard_frame'
];

// ---------------------------------------------------------------------------
// DOM refs
// ---------------------------------------------------------------------------
const dom = {
  canvas: $('game-canvas'),
  intro: $('intro'),
  lobby: $('lobby'),
  loading: $('loading'),
  loadingFill: $('loading-fill'),
  loadingPct: $('loading-pct'),
  loadingStatus: $('loading-status'),
  hud: $('hud'),
  pause: $('pause'),
  modal: $('modal'),
  modalContent: $('modal-content'),
  toast: $('toast'),
  scoreAttack: $('score-attack'),
  scoreDefense: $('score-defense'),
  roundClock: $('round-clock'),
  roundTime: $('round-time'),
  roundPhase: $('round-phase'),
  roundBanner: $('round-banner'),
  roundBannerTitle: $('round-banner-title'),
  roundBannerSub: $('round-banner-sub'),
  crosshair: $('crosshair'),
  hitmarker: $('hitmarker'),
  actionGauge: $('action-gauge'),
  actionLabel: $('action-label'),
  actionPct: $('action-pct'),
  actionFill: $('action-fill'),
  actionSub: $('action-sub'),
  hudPrompt: $('hud-prompt'),
  killfeed: $('killfeed'),
  subtitle: $('subtitle'),
  ammoBlock: $('hud-ammo'),
  ammoMag: $('ammo-mag'),
  ammoReserve: $('ammo-reserve'),
  ammoWeapon: $('ammo-weapon'),
  ammoMode: $('ammo-mode'),
  weaponRail: $('weapon-rail'),
  flash: $('flash-overlay')
};

// ---------------------------------------------------------------------------
// Persistent-ish settings
// ---------------------------------------------------------------------------
const settings = { volume: 0.8, sensitivity: 1.0, crosshair: 0 };

function loadSettings() {
  try {
    const raw = JSON.parse(localStorage.getItem('pz_settings_v1') || '{}');
    if (typeof raw.volume === 'number') settings.volume = clamp(raw.volume, 0, 1);
    if (typeof raw.sensitivity === 'number') settings.sensitivity = clamp(raw.sensitivity, 0.2, 3);
    if (Number.isInteger(raw.crosshair) && raw.crosshair >= 0 && raw.crosshair < CROSSHAIRS.length) settings.crosshair = raw.crosshair;
  } catch (e) { /* storage blocked — defaults */ }
}
function saveSettings() {
  try { localStorage.setItem('pz_settings_v1', JSON.stringify(settings)); } catch (e) {}
}
function applyCrosshair() {
  const c = CROSSHAIRS[settings.crosshair] || CROSSHAIRS[0];
  const root = dom.crosshair;
  root.style.setProperty('--ch-gap', `${c.gap}px`);
  root.style.setProperty('--ch-len', `${c.len}px`);
  root.style.setProperty('--ch-thick', `${c.thick}px`);
  root.style.setProperty('--ch-color', c.color);
  root.dataset.dot = c.dot ? '1' : '0';
  root.dataset.lines = c.len > 0 ? '1' : '0';
}

// ---------------------------------------------------------------------------
// Globals
// ---------------------------------------------------------------------------
let renderer, scene, camera, viewScene, viewCamera;
let audio, world, fx, bots, spike, weapons, touch;
let state = 'boot'; // boot | intro | lobby | loading | game | pause
let assetsReady = false, introDone = false;
let introTimers = [];
let ambientT = 0;
let lastFrame = performance.now();

let keys = {};
let yaw = SPAWN.yaw, pitch = SPAWN.pitch;
const player = {
  pos: new THREE.Vector3(SPAWN.x, SPAWN.y, SPAWN.z),
  vel: new THREE.Vector3(),
  grounded: true, radius: 0.34, eye: 1.68, height: 1.76,
  jumpLatch: false
};
let currentSpeed = 0, stepTimer = 0, camBobPhase = 0;
let viewKickPitch = 0, viewKickYaw = 0;
let shakeT = 0;

const round = {
  number: 0, time: ROUND_TIME, active: false, planted: false, nextIn: 0, elapsed: 0,
  combatAnnounced: false, a30: false, a10: false,
  scores: { attack: 0, defense: 0 }
};
const stats = { kills: 0, headshots: 0, shots: 0, hits: 0, bestStreak: 0, rounds: 0, winsAttack: 0, winsDefense: 0 };
let streak = 0, streakAnnounced = false, lastStandingAnnounced = false;
let eDefuseArmed = true;
const plantState = { active: false, t: 0, site: null };

// transient UI timers
let hitmarkerT = 0, hitmarkerMax = 0.24;
let subtitleT = 0, roundBannerT = 0, flashT = 0, toastTimer = null;
let loadT = 0, loadFadeStarted = false, loadFadeT = 0, loadingShown = false;
let lockHintDismissed = false;

// ---------------------------------------------------------------------------
// Renderer / scene
// ---------------------------------------------------------------------------
function setupRenderer() {
  renderer = new THREE.WebGLRenderer({ canvas: dom.canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.autoClear = false;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0F1923);
  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.045, 180);
  camera.rotation.order = 'YXZ';

  viewScene = new THREE.Scene();
  viewCamera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.01, 12);

  window.addEventListener('resize', onResize);
}

function onResize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setSize(w, h);
  camera.aspect = w / h; camera.updateProjectionMatrix();
  viewCamera.aspect = w / h; viewCamera.updateProjectionMatrix();
}

function render(withView) {
  renderer.clear();
  renderer.render(scene, camera);
  if (withView) {
    renderer.clearDepth();
    renderer.render(viewScene, viewCamera);
  }
}

// ---------------------------------------------------------------------------
// UI helpers
// ---------------------------------------------------------------------------
function setText(el, text) { if (el && el.textContent !== text) el.textContent = text; }

function showToast(message, ms = 2800) {
  dom.toast.textContent = message;
  dom.toast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => dom.toast.classList.remove('show'), ms);
}

function setNavActive(name) {
  document.querySelectorAll('.nav-item').forEach(btn => btn.classList.toggle('active', btn.dataset.nav === name));
}

// ---------------------------------------------------------------------------
// Intro / lobby lifecycle
// ---------------------------------------------------------------------------
function runIntro() {
  state = 'intro';
  introDone = false;
  dom.intro.classList.remove('hidden', 'fade-out', 'phase2');
  dom.intro.classList.add('run');
  // restart the line animation cleanly
  const line = dom.intro.querySelector('.intro-line i');
  if (line) { line.style.animation = 'none'; void line.offsetWidth; line.style.animation = ''; }
  introTimers.push(setTimeout(() => { if (!introDone) dom.intro.classList.add('phase2'); }, 2000));
  introTimers.push(setTimeout(() => finishIntro(), 3400));
}

function finishIntro() {
  if (introDone) return;
  introDone = true;
  introTimers.forEach(clearTimeout); introTimers = [];
  maybeOpenLobby();
}

function skipIntro() {
  if (state !== 'intro' || introDone) return;
  introDone = true;
  introTimers.forEach(clearTimeout); introTimers = [];
  maybeOpenLobby();
}

function maybeOpenLobby() {
  if (!introDone || !assetsReady || state !== 'intro') return;
  openLobby();
}

function playLobbyReveal() {
  // Restart the ~0.9s reveal animation cleanly on every lobby entry (intro finish / skip / leave game).
  const lobby = dom.lobby;
  lobby.classList.remove('reveal');
  void lobby.offsetWidth;
  lobby.classList.add('visible', 'reveal');
}

function openLobby() {
  state = 'lobby';
  if (!dom.intro.classList.contains('hidden')) {
    dom.intro.classList.add('fade-out');
    setTimeout(() => { if (state !== 'intro') dom.intro.classList.add('hidden'); }, 520);
  }
  dom.loading.classList.add('hidden');
  dom.hud.classList.add('hidden');
  dom.pause.classList.add('hidden');
  dom.modal.classList.add('hidden');
  dom.lobby.classList.remove('hidden');
  document.body.classList.remove('is-game', 'is-locked', 'is-scope', 'is-paused');
  requestAnimationFrame(() => playLobbyReveal());
  ambientT = 0;
  setNavActive('play');
  audio.startLobbyBgm();
  hideTransientUi();
}

function hideTransientUi() {
  dom.subtitle.classList.remove('show');
  dom.roundBanner.classList.remove('show');
  dom.actionGauge.classList.remove('show');
  dom.hudPrompt.classList.remove('show');
  dom.hitmarker.style.opacity = '0';
  dom.killfeed.innerHTML = '';
  dom.flash.style.opacity = '0';
  subtitleT = 0; roundBannerT = 0; hitmarkerT = 0; flashT = 0;
}

// ---------------------------------------------------------------------------
// Loading → game
// ---------------------------------------------------------------------------
function touchActive() {
  return !!(touch && touch.enabled);
}

function tryLock() {
  if (touchActive()) return; // touch layout never uses Pointer Lock
  try {
    if (document.pointerLockElement === dom.canvas) return;
    const p = dom.canvas.requestPointerLock && dom.canvas.requestPointerLock();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  } catch (e) { /* user can click the canvas to lock */ }
}

function startLoading() {
  if (state !== 'lobby') return;
  closeModal(true);
  state = 'loading';
  dom.lobby.classList.remove('visible');
  dom.lobby.classList.add('hidden');
  dom.loading.classList.remove('hidden', 'fade-out');
  dom.loadingFill.style.width = '0%';
  dom.loadingPct.textContent = '00';
  dom.loadingStatus.textContent = 'SITE-A // LIVE FIRE RANGE';
  loadT = 0; loadFadeStarted = false; loadFadeT = 0;
  document.body.classList.remove('is-game', 'is-locked', 'is-scope', 'is-paused');
  audio.stopLobbyBgm(0.45);
  audio.resetQueue();
  // new training session: fresh scores, spawn, HUD
  round.number = 0; round.scores.attack = 0; round.scores.defense = 0;
  hideTransientUi();
  if (touch) touch.reset();
  resetPlayerToSpawn();
  snapCameraToSpawn();
}

function updateLoading(dt) {
  loadT += dt;
  const p = clamp(loadT / 1.28, 0, 1);
  const eased = easeInOutQuad(p);
  dom.loadingFill.style.width = `${(eased * 100).toFixed(1)}%`;
  dom.loadingPct.textContent = String(Math.round(eased * 100)).padStart(2, '0');
  const status = p < 0.34 ? 'SITE-A // LIVE FIRE RANGE' : (p < 0.67 ? 'LOADOUT // 6 WEAPONS + SPIKE' : 'TARGETS // D-01 — D-05');
  setText(dom.loadingStatus, status);
  if (p >= 1) {
    if (!loadFadeStarted) { loadFadeStarted = true; dom.loading.classList.add('fade-out'); loadFadeT = 0.36; }
    loadFadeT -= dt;
    if (loadFadeT <= 0) {
      dom.loading.classList.add('hidden');
      enterGame();
    }
  }
}

function resetPlayerToSpawn() {
  player.pos.set(SPAWN.x, SPAWN.y, SPAWN.z);
  player.vel.set(0, 0, 0);
  player.grounded = true; player.eye = 1.68; player.height = 1.76; player.jumpLatch = false;
  yaw = SPAWN.yaw; pitch = SPAWN.pitch;
  keys = {};
  currentSpeed = 0; stepTimer = 0; camBobPhase = 0;
  viewKickPitch = 0; viewKickYaw = 0; shakeT = 0;
}

function snapCameraToSpawn() {
  camera.position.set(player.pos.x, player.pos.y + player.eye, player.pos.z);
  camera.rotation.set(pitch, yaw, 0);
  camera.fov = 75; camera.updateProjectionMatrix();
}

function enterGame() {
  state = 'game';
  document.body.classList.add('is-game');
  document.body.classList.remove('is-paused', 'is-scope');
  dom.hud.classList.remove('hidden');
  dom.loading.classList.add('hidden');
  hideTransientUi();
  if (touch) touch.reset();
  audio.unlock();
  round.number = 0;
  startRound(true);
  lastFrame = performance.now();
}

// ---------------------------------------------------------------------------
// Round flow
// ---------------------------------------------------------------------------
function startRound(first) {
  round.number = first ? 1 : round.number + 1;
  round.time = ROUND_TIME; round.active = true; round.nextIn = 0; round.elapsed = 0;
  round.planted = false; round.combatAnnounced = false; round.a30 = false; round.a10 = false;
  streak = 0; streakAnnounced = false; lastStandingAnnounced = false;
  eDefuseArmed = true;
  plantState.active = false; plantState.t = 0; plantState.site = null;
  bots.respawnAll();
  spike.reset();
  weapons.refillAll();
  if (weapons.current.id === 'spike') weapons.switchTo(0, true);
  else weapons.switchTo(weapons.currentIndex, true);
  weapons.triggerHeld = false; weapons.aiming = false;
  dom.roundBanner.classList.remove('show');
  roundBannerT = 0;
  audio.announce('round_start');
  addSystemFeed(`라운드 ${round.number} 시작 — 사격장 LIVE`);
  updateScoreHud();
}

function endRound(winner, reason) {
  if (!round.active) return;
  round.active = false;
  round.nextIn = ROUND_RESET_DELAY;
  stats.rounds++;
  if (winner === 'attack') { round.scores.attack++; stats.winsAttack++; }
  else { round.scores.defense++; stats.winsDefense++; }
  dom.roundBannerTitle.textContent = winner === 'attack' ? '공격팀 승리' : '수비팀 승리';
  dom.roundBannerSub.textContent = reason || '라운드 종료';
  dom.roundBanner.classList.add('show');
  roundBannerT = 3.3;
  audio.announce(winner === 'attack' ? 'attackers_win' : 'defenders_win');
  // stop an active spike when the round is decided by elimination etc.
  if (spike.planted && !spike.exploded && !spike.defused) {
    spike.planted = false;
    spike.visual.visible = false;
    spike.sphere.visible = false;
    spike.light.intensity = 0;
  }
  weapons.triggerHeld = false; weapons.aiming = false;
  plantState.active = false; plantState.t = 0;
  updateScoreHud();
}

function updateScoreHud() {
  setText(dom.scoreAttack, String(round.scores.attack));
  setText(dom.scoreDefense, String(round.scores.defense));
}

function updateRoundState(dt) {
  if (round.active) {
    round.elapsed += dt;
    if (!round.combatAnnounced && round.elapsed >= 1.8) {
      round.combatAnnounced = true;
      audio.announce('combat_start');
    }
    if (spike.planted && !spike.defused && !spike.exploded) {
      round.planted = true;
      round.time = spike.timeLeft;
    } else if (!spike.planted) {
      round.planted = false;
      round.time = Math.max(0, round.time - dt);
      if (round.time <= 30 && !round.a30) { round.a30 = true; audio.announce('thirty'); }
      if (round.time <= 10 && !round.a10) { round.a10 = true; audio.announce('ten'); }
      if (round.time <= 0) endRound('defense', '시간 초과');
    }
  } else {
    round.nextIn -= dt;
    if (round.nextIn <= 0) startRound(false);
  }
}

// ---------------------------------------------------------------------------
// Bot callbacks
// ---------------------------------------------------------------------------
function handleBotHit(info) {
  if (state !== 'game') return;
  stats.hits++;
  showHitmarker(info.killed, info.head || false);
  if (info.head) audio.playSfx('headshot', { volume: 0.8, rate: info.killed ? 1.05 : 1.0 });
  else audio.playSfx('hitmarker', { volume: info.killed ? 0.65 : 0.55, rate: rand(0.95, 1.06) });
}

function handleBotKill(bot, meta = {}) {
  if (state !== 'game') return;
  stats.kills++;
  if (meta.head) stats.headshots++;
  streak++;
  stats.bestStreak = Math.max(stats.bestStreak, streak);
  const tags = [];
  if (meta.head) tags.push({ text: 'HS', cls: '' });
  if (meta.melee) {
    if (meta.backstab) tags.push({ text: 'BACKSTAB', cls: 'kill-tag--bs' });
    else if (meta.heavy) tags.push({ text: 'HEAVY', cls: '' });
  }
  if (meta.penetrated) tags.push({ text: 'PEN', cls: 'kill-tag--pen' });
  addKillRow('ch_jab', meta.weapon || weapons.current.name, bot.id, tags);
  audio.playSfx('kill', { volume: 0.78, rate: meta.head ? 1.05 : 0.96 });

  if (streak === 3 && !streakAnnounced) {
    streakAnnounced = true;
    audio.announce('on_fire');
  }
  const alive = bots.aliveCount();
  if (alive === 1 && !lastStandingAnnounced && round.active) {
    lastStandingAnnounced = true;
    audio.announce('last_standing');
  }
  if (alive === 0 && round.active) {
    endRound('attack', '타깃 전멸');
  }
}

// ---------------------------------------------------------------------------
// Spike callbacks
// ---------------------------------------------------------------------------
function onSpikePlanted(site) {
  round.planted = true;
  eDefuseArmed = false;
  audio.playSfx('spike_plant', { volume: 0.85 });
  addSystemFeed(`스파이크 설치 — SITE ${site ? site.id : ''} · 45초`);
  audio.announce('bomb_planted');
  // equip the rifle after planting so the player can defend the spike immediately
  weapons.switchTo(0, false);
}

function onSpikeCheckpoint() {
  addSystemFeed('해체 체크포인트 확보 — 3.5초');
  audio.playSfx('hitmarker', { volume: 0.55, rate: 0.8 });
}

function onSpikeDefused(site) {
  endRound('defense', '스파이크 해체');
}

function onSpikeExploded(site) {
  flashT = 1.0;
  shakeT = 1.25;
  endRound('attack', '스파이크 폭발');
}

// ---------------------------------------------------------------------------
// Plant / defuse input
// ---------------------------------------------------------------------------
function nearestSite(pos) {
  for (const s of SITES) {
    const dx = pos.x - s.x, dz = pos.z - s.z;
    if (Math.hypot(dx, dz) <= s.radius) return s;
  }
  return null;
}

function updatePlantDefuse(dt) {
  if (!round.active) { plantState.active = false; plantState.t = 0; return; }
  const holdingE = !!keys['KeyE'];
  if (!spike.planted) {
    if (weapons.current.id === 'spike') {
      const site = nearestSite(player.pos);
      if (site && holdingE && player.grounded) {
        plantState.active = true; plantState.site = site;
        plantState.t += dt;
        if (plantState.t >= PLANT_TIME) {
          const fwdX = -Math.sin(yaw), fwdZ = -Math.cos(yaw);
          const p = player.pos.clone();
          p.x += fwdX * 0.55; p.z += fwdZ * 0.55; p.y = 0;
          const pSite = nearestSite(p) || site;
          if (!nearestSite(p)) { p.x = player.pos.x; p.z = player.pos.z; }
          spike.plant(p, pSite);
          plantState.active = false; plantState.t = 0; plantState.site = null;
        }
      } else {
        plantState.active = false; plantState.t = 0;
      }
    } else {
      plantState.active = false; plantState.t = 0;
    }
  } else {
    plantState.active = false; plantState.t = 0;
  }
}

// ---------------------------------------------------------------------------
// Player movement & collision
// ---------------------------------------------------------------------------
function moveAxis(axis, delta) {
  if (Math.abs(delta) < 1e-7) return;
  const r = player.radius;
  let nx = player.pos.x, nz = player.pos.z;
  if (axis === 'x') nx += delta; else nz += delta;
  const feet = player.pos.y, head = feet + player.height;
  for (const c of world.colliders) {
    if (head <= c.minY + 0.02 || feet + 0.14 >= c.maxY) continue;
    if (nx + r > c.minX && nx - r < c.maxX && nz + r > c.minZ && nz - r < c.maxZ) {
      if (axis === 'x') {
        if (delta > 0) nx = c.minX - r; else nx = c.maxX + r;
        player.vel.x = 0;
      } else {
        if (delta > 0) nz = c.minZ - r; else nz = c.maxZ + r;
        player.vel.z = 0;
      }
    }
  }
  player.pos.x = nx; player.pos.z = nz;
}

function updatePlayerMovement(dt) {
  const w = weapons.current;
  const ts = touch ? touch.state : null;
  const wantCrouch = !!(keys['ControlLeft'] || keys['ControlRight'] || (ts && ts.crouch));
  player.height = damp(player.height, wantCrouch ? 1.18 : 1.76, 16, dt);
  player.eye = damp(player.eye, wantCrouch ? 1.1 : 1.68, 16, dt);

  let f = (keys['KeyW'] ? 1 : 0) - (keys['KeyS'] ? 1 : 0);
  let r = (keys['KeyD'] ? 1 : 0) - (keys['KeyA'] ? 1 : 0);
  let touchMoving = false, touchMag = 0;
  if (ts && ts.moving && ts.mag > 0.001) {
    // Virtual stick: unit direction + analog magnitude (slight push = walk, full push = run).
    touchMoving = true; touchMag = ts.mag;
    f += ts.y / ts.mag;
    r += ts.x / ts.mag;
  }
  const fwdX = -Math.sin(yaw), fwdZ = -Math.cos(yaw);
  const rgtX = Math.cos(yaw), rgtZ = -Math.sin(yaw);
  let wx = f * fwdX + r * rgtX, wz = f * fwdZ + r * rgtZ;
  const wl = Math.hypot(wx, wz);
  if (wl > 0) { wx /= wl; wz /= wl; }

  let maxSpeed = w.move;
  if (keys['ShiftLeft'] || keys['ShiftRight']) maxSpeed *= 0.55;
  else if (ts && ts.walk) maxSpeed *= 0.55;
  else if (touchMoving && touchMag < 0.85) {
    // walk band below the run threshold (full push >= 0.85)
    maxSpeed *= 0.55 * clamp((touchMag - 0.10) / 0.32, 0.3, 1);
  }
  if (wantCrouch) maxSpeed *= 0.5;
  if (weapons.adsT > 0) maxSpeed *= lerp(1, 0.76, weapons.adsT);
  if (plantState.active || (spike.planted && spike.defusing)) maxSpeed = 0;

  const tvx = wx * maxSpeed, tvz = wz * maxSpeed;
  if (player.grounded) {
    const dot = player.vel.x * wx + player.vel.z * wz;
    const stopping = wl === 0 || dot < 0;
    const accel = stopping ? 64 : 40;  // counter-strafe: fast stop / direction reversal
    player.vel.x = damp(player.vel.x, tvx, accel, dt);
    player.vel.z = damp(player.vel.z, tvz, accel, dt);
    if (Math.abs(player.vel.x) < 0.008) player.vel.x = 0;
    if (Math.abs(player.vel.z) < 0.008) player.vel.z = 0;
  } else {
    const curSp = Math.hypot(player.vel.x, player.vel.z);
    if (wl > 0 && curSp < maxSpeed) {
      player.vel.x += wx * 9.0 * dt;
      player.vel.z += wz * 9.0 * dt;
    }
    const drag = Math.exp(-0.3 * dt);
    player.vel.x *= drag; player.vel.z *= drag;
  }

  if (keys['Space'] && player.grounded && !player.jumpLatch) {
    player.vel.y = 6.75; player.grounded = false; player.jumpLatch = true;
  }
  if (!keys['Space']) player.jumpLatch = false;

  player.vel.y -= 17.2 * dt;

  moveAxis('x', player.vel.x * dt);
  moveAxis('z', player.vel.z * dt);

  const wasGrounded = player.grounded;
  const prevY = player.pos.y;
  let newY = prevY + player.vel.y * dt;
  const rr = player.radius;

  if (player.vel.y <= 0) {
    let support = newY <= 0 ? 0 : null;
    for (const c of world.colliders) {
      if (player.pos.x + rr * 0.72 > c.minX && player.pos.x - rr * 0.72 < c.maxX &&
          player.pos.z + rr * 0.72 > c.minZ && player.pos.z - rr * 0.72 < c.maxZ) {
        if (prevY >= c.maxY - 0.07 && newY <= c.maxY + 0.02 && c.maxY > 0.15) {
          if (support === null || c.maxY > support) support = c.maxY;
        }
      }
    }
    if (support !== null) { newY = support; player.vel.y = 0; player.grounded = true; }
    else player.grounded = false;
  } else {
    player.grounded = false;
    if (newY > 7.9) { newY = 7.9; player.vel.y = 0; }
  }
  if (newY < 0) newY = 0;

  if (player.grounded && !wasGrounded && prevY > 0.06) {
    audio.playSfx('land', { volume: 0.42, rate: rand(0.94, 1.06) });
    weapons.landKick = Math.min(1, weapons.landKick + 0.65);
  }
  player.pos.y = newY;

  currentSpeed = Math.hypot(player.vel.x, player.vel.z);
  if (player.grounded && currentSpeed > 0.7) {
    camBobPhase += dt * (7.4 + currentSpeed * 0.8);
    stepTimer -= dt;
    if (stepTimer <= 0) {
      audio.playSfx('footstep', { volume: clamp(currentSpeed / 5.5, 0.3, 1) * 0.34, rate: rand(0.88, 1.12) });
      stepTimer = clamp(0.55 - currentSpeed * 0.04, 0.28, 0.5);
    }
  } else {
    stepTimer = Math.min(stepTimer, 0.08);
  }
}

// ---------------------------------------------------------------------------
// Camera
// ---------------------------------------------------------------------------
function updateAmbientCamera(dt) {
  ambientT += dt;
  camera.fov = damp(camera.fov, 58, 2.4, dt);
  camera.updateProjectionMatrix();
  // ~1.15s dolly-in when the lobby opens, then the slow ambient sway stays alive.
  const reveal = easeOutCubic(clamp(ambientT / 1.15, 0, 1));
  const dolly = (1 - reveal) * 1.3;
  camera.position.set(
    4.8 + Math.sin(ambientT * 0.055) * 2.0 + dolly * 0.35,
    3.0 + Math.sin(ambientT * 0.1) * 0.16 + dolly * 0.22,
    7.85 + Math.cos(ambientT * 0.045) * 1.1 + dolly
  );
  camera.lookAt(-0.4 + Math.sin(ambientT * 0.045) * 1.2, 1.95, -9.2);
}

function updateGameCamera(dt) {
  const w = weapons.current;
  const zoom = Math.max(1, w.adsZoom || 1);
  const targetFov = 75 / (1 + (zoom - 1) * weapons.adsT);
  camera.fov = damp(camera.fov, targetFov, 18, dt);
  camera.updateProjectionMatrix();

  const scoped = w.type === 'sniper' && weapons.adsT > 0.55;
  document.body.classList.toggle('is-scope', scoped);

  const sp = clamp(currentSpeed / 5.5, 0, 1);
  const bob = player.grounded ? Math.sin(camBobPhase) * 0.014 * sp * (1 - weapons.adsT * 0.7) : 0;
  camera.position.set(player.pos.x, player.pos.y + player.eye + bob, player.pos.z);

  let rx = pitch + viewKickPitch;
  let ry = yaw + viewKickYaw;
  if (shakeT > 0) {
    rx += (Math.random() - 0.5) * shakeT * 0.06;
    ry += (Math.random() - 0.5) * shakeT * 0.06;
    shakeT = Math.max(0, shakeT - dt * 1.6);
  }
  camera.rotation.set(rx, ry, 0);
}

// ---------------------------------------------------------------------------
// HUD / transients
// ---------------------------------------------------------------------------
function showHitmarker(killed, head) {
  hitmarkerMax = killed ? 0.42 : 0.24;
  hitmarkerT = hitmarkerMax;
  dom.hitmarker.style.setProperty('--hm-color', killed ? '#FF4655' : (head ? '#FFD447' : '#ECE8E1'));
}

function showSubtitle(text, duration = 2.0) {
  dom.subtitle.textContent = text;
  dom.subtitle.classList.add('show');
  subtitleT = duration;
  dom.subtitle.style.opacity = '1';
}

function addKillRow(killer, weapon, victim, tags = []) {
  const row = document.createElement('div');
  row.className = 'kill-row';
  const k = document.createElement('span'); k.className = 'kill-killer'; k.textContent = killer;
  row.appendChild(k);
  for (const t of tags) {
    const tg = document.createElement('span'); tg.className = 'kill-tag ' + (t.cls || ''); tg.textContent = t.text;
    row.appendChild(tg);
  }
  const wp = document.createElement('span'); wp.className = 'kill-weapon'; wp.textContent = weapon;
  row.appendChild(wp);
  const v = document.createElement('span'); v.className = 'kill-victim'; v.textContent = victim;
  row.appendChild(v);
  dom.killfeed.prepend(row);
  while (dom.killfeed.children.length > 5) dom.killfeed.lastElementChild.remove();
  setTimeout(() => {
    row.classList.add('out');
    setTimeout(() => row.remove(), 320);
  }, 4400);
}

function addSystemFeed(text) {
  const row = document.createElement('div');
  row.className = 'kill-row system';
  const k = document.createElement('span'); k.className = 'kill-killer'; k.textContent = 'SYSTEM';
  row.appendChild(k);
  const v = document.createElement('span'); v.className = 'kill-victim'; v.textContent = text;
  row.appendChild(v);
  dom.killfeed.prepend(row);
  while (dom.killfeed.children.length > 5) dom.killfeed.lastElementChild.remove();
  setTimeout(() => {
    row.classList.add('out');
    setTimeout(() => row.remove(), 320);
  }, 4200);
}

function buildWeaponRail() {
  dom.weaponRail.innerHTML = '';
  WEAPONS.forEach((w, i) => {
    const row = document.createElement('div');
    row.className = 'rail-slot';
    row.dataset.slot = String(i);
    const key = document.createElement('span'); key.className = 'rail-key'; key.textContent = String(w.n);
    const name = document.createElement('span'); name.className = 'rail-name'; name.textContent = w.name;
    row.appendChild(key); row.appendChild(name);
    dom.weaponRail.appendChild(row);
  });
}

function updateWeaponRailActive(index) {
  dom.weaponRail.querySelectorAll('.rail-slot').forEach(row => {
    row.classList.toggle('active', Number(row.dataset.slot) === index);
  });
}

function updateActionUi() {
  let showPrompt = false, promptHtml = '';
  let gaugeShow = false, gaugeDefuse = false, gaugeLabel = '', gaugePct = 0, gaugeSub = 'E 홀드 유지';

  if (state === 'game' && round.active) {
    if (!spike.planted) {
      if (weapons.current.id === 'spike') {
        const site = nearestSite(player.pos);
        if (site) {
          if (plantState.active) {
            gaugeShow = true; gaugeLabel = '스파이크 설치'; gaugePct = plantState.t / PLANT_TIME;
            gaugeSub = `SITE ${site.id} · E 홀드 유지`;
          } else {
            showPrompt = true;
            promptHtml = `<kbd>E</kbd> 홀드 — 스파이크 설치 <em>4.0초 · SITE ${site.id}</em>`;
          }
        } else {
          showPrompt = true;
          promptHtml = `<kbd>7</kbd> 스파이크 장착 — A / B 사이트에서 <kbd>E</kbd> 홀드 <em>4.0초</em>`;
        }
      }
    } else if (spike.planted && !spike.defused && !spike.exploded) {
      const d = spike.distanceToPlayer(player.pos);
      const near = d < 2.35 && player.pos.y < 1.6;
      if (near) {
        if (spike.defusing) {
          gaugeShow = true; gaugeDefuse = true; gaugeLabel = '스파이크 해체';
          gaugePct = spike.defuseProgress / DEFUSE_TIME;
          gaugeSub = spike.checkpoint ? '체크포인트 확보 · E 홀드 유지' : 'E 홀드 유지 · 3.5초 체크포인트';
        } else {
          showPrompt = true;
          promptHtml = `<kbd>E</kbd> 홀드 — 스파이크 해체 <em>7.0초${spike.checkpoint ? ' · 체크포인트 확보' : ''}</em>`;
        }
      } else {
        showPrompt = true;
        promptHtml = `스파이크 설치됨 — <em>SITE ${spike.site ? spike.site.id : ''} · 현장에서 E 홀드로 해체</em>`;
      }
    }
  }

  dom.hudPrompt.classList.toggle('show', showPrompt && !gaugeShow);
  if (showPrompt && !gaugeShow && dom.hudPrompt.dataset.html !== promptHtml) {
    dom.hudPrompt.innerHTML = promptHtml;
    dom.hudPrompt.dataset.html = promptHtml;
  }
  dom.actionGauge.classList.toggle('show', gaugeShow);
  dom.actionGauge.classList.toggle('is-defuse', gaugeDefuse);
  if (gaugeShow) {
    setText(dom.actionLabel, gaugeLabel);
    const pct = Math.floor(clamp(gaugePct, 0, 1) * 100);
    setText(dom.actionPct, `${pct}%`);
    dom.actionFill.style.width = `${(clamp(gaugePct, 0, 1) * 100).toFixed(1)}%`;
    setText(dom.actionSub, gaugeSub);
  }
}

function updateHud(dt) {
  const w = weapons.current, st = weapons.slots[weapons.currentIndex];
  const plantedActive = spike.planted && !spike.defused && !spike.exploded;
  const displayTime = plantedActive ? spike.timeLeft : round.time;
  setText(dom.roundTime, formatTime(displayTime));
  dom.roundClock.classList.toggle('danger', plantedActive);
  dom.roundClock.classList.toggle('win', !round.active && round.nextIn > 0);
  setText(dom.roundPhase, plantedActive
    ? `SPIKE ${spike.site ? spike.site.id : ''}`
    : `ROUND ${String(Math.max(1, round.number)).padStart(2, '0')}`);

  const hasAmmo = w.mag > 0;
  setText(dom.ammoMag, hasAmmo ? String(st.ammo) : '—');
  setText(dom.ammoReserve, hasAmmo ? String(st.reserve) : '—');
  setText(dom.ammoWeapon, w.name);
  let modeText;
  if (weapons.reloading) modeText = '재장전 중…';
  else if (w.type === 'melee') modeText = '근접 · 좌 50 / 우 75';
  else if (w.type === 'spike') modeText = '설치 4.0초 · 폭발 45초';
  else if (w.id === 'operator') modeText = '단발 · 0.6/s · 2.5×';
  else modeText = `${w.mode} · ${w.stats.fire}`;
  setText(dom.ammoMode, modeText);
  dom.ammoBlock.classList.toggle('is-empty', hasAmmo && st.ammo === 0 && !weapons.reloading);
  dom.ammoBlock.classList.toggle('is-reloading', weapons.reloading);

  const spread = clamp(weapons.getSpreadPx() - 2, 0, 22);
  dom.crosshair.style.setProperty('--ch-spread', `${spread.toFixed(1)}px`);
  updateActionUi();

  // transient timers
  if (hitmarkerT > 0) {
    hitmarkerT -= dt;
    const k = clamp(hitmarkerT / hitmarkerMax, 0, 1);
    dom.hitmarker.style.opacity = String(Math.min(1, k * 2.0));
    const sc = 1.18 - 0.18 * Math.min(1, k * 2);
    dom.hitmarker.style.transform = `scale(${sc.toFixed(3)})`;
    if (hitmarkerT <= 0) dom.hitmarker.style.opacity = '0';
  }
  if (subtitleT > 0) {
    subtitleT -= dt;
    if (subtitleT <= 0.22) dom.subtitle.style.opacity = '0';
    if (subtitleT <= 0) { subtitleT = 0; dom.subtitle.classList.remove('show'); dom.subtitle.style.opacity = ''; }
  }
  if (roundBannerT > 0) {
    roundBannerT -= dt;
    if (roundBannerT <= 0) dom.roundBanner.classList.remove('show');
  }
  if (flashT > 0) {
    flashT = Math.max(0, flashT - dt * 1.55);
    dom.flash.style.opacity = String(Math.min(1, flashT) * 0.95);
    if (flashT <= 0) dom.flash.style.opacity = '0';
  }

  if (touch) touch.sync(getTouchUiState());
}

// ---------------------------------------------------------------------------
// Game update
// ---------------------------------------------------------------------------
function updateGame(dt, time) {
  if (!keys['KeyE']) eDefuseArmed = true;

  updateRoundState(dt);
  updatePlantDefuse(dt);
  updatePlayerMovement(dt);
  weapons.notifyPlayer({ moveSpeed: currentSpeed, grounded: player.grounded, landing: 0 });
  weapons.update(dt, time);
  spike.update(dt, time, player.pos, !!keys['KeyE'] && eDefuseArmed);
  bots.update(dt);
  fx.update(dt);
  world.update(dt);

  // camera kick decay
  viewKickPitch = damp(viewKickPitch, 0, 17, dt);
  viewKickYaw = damp(viewKickYaw, 0, 17, dt);

  updateGameCamera(dt);
  updateHud(dt);
}

// ---------------------------------------------------------------------------
// Touch controls bridge (mobile no-skill HUD)
// ---------------------------------------------------------------------------
const TOUCH_LOOK_SENS = 0.0040;

function touchAim(dx, dy) {
  if (state !== 'game' || !weapons) return;
  const cdx = clamp(dx, -180, 180), cdy = clamp(dy, -180, 180);
  const adsScale = lerp(1, 0.72, weapons.adsT);
  const sens = TOUCH_LOOK_SENS * settings.sensitivity * adsScale;
  yaw -= cdx * sens;
  pitch = clamp(pitch - cdy * sens, -1.45, 1.45);
  weapons.addLook(cdx * 0.9, cdy * 0.9);
}

function touchAltToggle() {
  if (state !== 'game' || !weapons) return;
  const w = weapons.current;
  if (w.type === 'spike') return;
  if (w.altBurst || w.type === 'melee') {
    weapons.altDown();
    weapons.altUp();
    return;
  }
  if (weapons.aiming) weapons.altUp(); else weapons.altDown();
}

function getTouchUiState() {
  if (!weapons) return null;
  const w = weapons.current, st = weapons.slots[weapons.currentIndex];
  let eReady = false, eActive = false, eSub = '홀드';
  if (state === 'game' && round.active && spike) {
    if (!spike.planted) {
      eSub = '설치';
      if (w.id === 'spike' && nearestSite(player.pos)) {
        eReady = true;
        eActive = plantState.active;
      }
    } else if (!spike.defused && !spike.exploded) {
      eSub = '해체';
      // Objective live: keep the E button highlighted; stronger while defusing in range.
      eReady = true;
      const near = spike.distanceToPlayer(player.pos) < 2.35 && player.pos.y < 1.6;
      eActive = near && !!spike.defusing;
    }
  }
  return {
    weapon: w, aiming: !!weapons.aiming, adsT: weapons.adsT, reloading: !!weapons.reloading,
    ammo: st.ammo, mag: w.mag, eReady, eActive, eSub
  };
}

// ---------------------------------------------------------------------------
// Pause / modal / info
// ---------------------------------------------------------------------------
function enterPause() {
  if (state !== 'game') return;
  state = 'pause';
  document.body.classList.add('is-paused');
  dom.pause.classList.remove('hidden');
  weapons.triggerHeld = false; weapons.aiming = false;
  keys = {};
  if (touch) touch.reset();
  const pauseTip = document.getElementById('pause-tip');
  if (pauseTip) {
    pauseTip.innerHTML = touchActive()
      ? '터치 버튼은 다시 들어오면 그대로 나타납니다. <b>계속하기</b>를 눌러 복귀하세요.'
      : '다시 들어오면 마우스 시점을 위해 <b>화면 클릭</b>이 필요할 수 있습니다.';
  }
}

function resumeGame() {
  if (state !== 'pause') return;
  dom.modal.classList.add('hidden');
  dom.pause.classList.add('hidden');
  document.body.classList.remove('is-paused');
  state = 'game';
  keys = {};
  if (!touchActive()) tryLock();
  lastFrame = performance.now();
}

function leaveToLobby() {
  if (state !== 'pause' && state !== 'game') return;
  state = 'lobby';
  closeModal(true);
  dom.pause.classList.add('hidden');
  dom.hud.classList.add('hidden');
  document.body.classList.remove('is-game', 'is-paused', 'is-locked', 'is-scope');
  if (document.pointerLockElement === dom.canvas) { try { document.exitPointerLock(); } catch (e) {} }
  weapons.triggerHeld = false; weapons.aiming = false;
  keys = {};
  if (touch) touch.reset();
  audio.resetQueue();
  audio.startLobbyBgm();
  spike.reset();
  bots.respawnAll();
  hideTransientUi();
  dom.lobby.classList.remove('hidden');
  requestAnimationFrame(() => playLobbyReveal());
  setNavActive('play');
  ambientT = 0;
}

function openModal() {
  dom.modal.classList.remove('hidden');
}
function closeModal(silent = false) {
  if (dom.modal.classList.contains('hidden')) return;
  dom.modal.classList.add('hidden');
  dom.modalContent.innerHTML = '';
  if (!silent) setNavActive('play');
}

function renderSettingsModal() {
  const c = CROSSHAIRS[settings.crosshair] || CROSSHAIRS[0];
  dom.modalContent.innerHTML = `
    <div class="modal-eyebrow">SETTINGS</div>
    <h2 class="modal-title" id="modal-title">환경 설정</h2>
    <p class="modal-lead">훈련장 조작과 사운드를 조정합니다. 설정은 이 브라우저에 자동 저장됩니다.</p>
    <div class="setting-row">
      <label for="set-vol"><span>마스터 볼륨</span><em id="set-vol-val">${Math.round(settings.volume * 100)}</em></label>
      <input id="set-vol" type="range" min="0" max="100" step="1" value="${Math.round(settings.volume * 100)}">
    </div>
    <div class="setting-row">
      <label for="set-sens"><span>${touchActive() ? '시점 감도 (마우스 · 터치)' : '마우스 감도'}</span><em id="set-sens-val">${settings.sensitivity.toFixed(2)}</em></label>
      <input id="set-sens" type="range" min="0.20" max="3.00" step="0.05" value="${settings.sensitivity.toFixed(2)}">
    </div>
    <div class="setting-row">
      <div class="setting-label">크로스헤어</div>
      <div class="ch-options" role="group" aria-label="크로스헤어 선택">
        ${CROSSHAIRS.map((ch, i) => `<button type="button" class="ch-option${i === settings.crosshair ? ' active' : ''}" data-ch="${i}">${ch.label}</button>`).join('')}
      </div>
    </div>
    <div class="setting-note">현재 크로스헤어 — ${c.label} · 중앙 스킬 칸 없는 노스킬 HUD가 적용됩니다.</div>
  `;
  const vol = $('set-vol'), volVal = $('set-vol-val');
  const sens = $('set-sens'), sensVal = $('set-sens-val');
  vol.addEventListener('input', () => {
    settings.volume = Number(vol.value) / 100;
    volVal.textContent = vol.value;
    audio.setVolume(settings.volume);
    saveSettings();
  });
  sens.addEventListener('input', () => {
    settings.sensitivity = Number(sens.value);
    sensVal.textContent = settings.sensitivity.toFixed(2);
    saveSettings();
  });
  dom.modalContent.querySelectorAll('.ch-option').forEach(btn => {
    btn.addEventListener('click', () => {
      settings.crosshair = Number(btn.dataset.ch);
      applyCrosshair();
      saveSettings();
      dom.modalContent.querySelectorAll('.ch-option').forEach(b => b.classList.toggle('active', b === btn));
      const note = dom.modalContent.querySelector('.setting-note');
      if (note) note.textContent = `현재 크로스헤어 — ${CROSSHAIRS[settings.crosshair].label} · 중앙 스킬 칸 없는 노스킬 HUD가 적용됩니다.`;
    });
  });
}

function renderCareerModal() {
  const acc = stats.shots > 0 ? Math.round(clamp(stats.hits / stats.shots, 0, 1) * 100) : 0;
  dom.modalContent.innerHTML = `
    <div class="modal-eyebrow">CAREER</div>
    <h2 class="modal-title" id="modal-title">커리어</h2>
    <p class="modal-lead">현재 세션의 사격장 훈련 기록입니다. <b>교전 시간 0:00</b>부터 바로 기록됩니다.</p>
    <div class="stat-grid">
      <div class="stat-cell"><span>킬</span><strong>${stats.kills}</strong></div>
      <div class="stat-cell"><span>헤드샷</span><strong>${stats.headshots}</strong></div>
      <div class="stat-cell"><span>명중률</span><strong>${acc}<small>%</small></strong></div>
      <div class="stat-cell"><span>최고 연속 킬</span><strong>${stats.bestStreak}</strong></div>
      <div class="stat-cell"><span>완료 라운드</span><strong>${stats.rounds}</strong></div>
      <div class="stat-cell"><span>라운드 승리</span><strong>${stats.winsAttack + stats.winsDefense}</strong></div>
    </div>
    <p class="career-foot">공격 승리 ${stats.winsAttack} · 수비 승리 ${stats.winsDefense} — 실제 계정 랭크나 외부 매치 기록과는 연결되지 않은 프로토타입 로컬 통계입니다.</p>
  `;
}

function renderCollectionModal() {
  dom.modalContent.innerHTML = `
    <div class="modal-eyebrow">COLLECTION</div>
    <h2 class="modal-title" id="modal-title">컬렉션</h2>
    <p class="modal-lead">프로토타입 <b>훈련 로드아웃</b> — 6종 무기와 스파이크가 모두 개방되어 있습니다. 가격은 밸런스표 기준입니다.</p>
    <div class="collection-grid">
      ${WEAPONS.map(w => {
        const price = w.type === 'spike' ? '훈련 장비' : (w.price > 0 ? `${w.price.toLocaleString()} 크레딧` : '무료');
        const s = w.stats;
        return `<div class="weapon-card">
          <div class="wc-name">${w.name}<span class="wc-class">${w.kr} · ${w.cls}</span></div>
          <div class="wc-price">${price}</div>
          <div class="wc-stats"><span>피해 <b>${s.damage}</b></span><span>연사 <b>${s.fire}</b></span><span>특성 <b>${s.pen}</b></span></div>
        </div>`;
      }).join('')}
    </div>
    <p class="career-foot">모든 무기는 사격장에서 숫자키 1–7로 즉시 전환할 수 있습니다. 탄창·예비탄 수치는 상단 HUD 하단에 표시됩니다.</p>
  `;
}

function renderInfoModal({ eyebrow, title, lead, items = [], actionLabel = '확인' }) {
  dom.modalContent.innerHTML = `
    <div class="modal-eyebrow">${eyebrow || 'NOTICE'}</div>
    <h2 class="modal-title" id="modal-title">${title}</h2>
    <p class="modal-lead">${lead || ''}</p>
    ${items.length ? `<ul class="info-list">${items.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
    <div class="modal-actions"><button id="modal-ok" type="button">${actionLabel}</button></div>
  `;
  const ok = $('modal-ok');
  if (ok) ok.addEventListener('click', () => closeModal());
}

// ---------------------------------------------------------------------------
// UI event bindings
// ---------------------------------------------------------------------------
function setupUi() {
  buildWeaponRail();

  dom.intro.addEventListener('pointerdown', () => { if (state === 'intro') skipIntro(); });

  $('btn-start').addEventListener('click', () => {
    // Touch devices enter straight into the range — no blocking modal, no Pointer Lock.
    audio.unlock();
    if (!touchActive()) tryLock();
    startLoading();
  });

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const nav = btn.dataset.nav;
      if (nav === 'play') {
        closeModal(true);
        setNavActive('play');
        return;
      }
      setNavActive(nav);
      openModal();
      if (nav === 'settings') renderSettingsModal();
      else if (nav === 'career') renderCareerModal();
      else if (nav === 'collection') renderCollectionModal();
    });
  });

  document.querySelectorAll('.mode-card').forEach(card => {
    card.addEventListener('click', () => {
      const mode = card.dataset.mode;
      if (mode === 'range') {
        document.querySelectorAll('.mode-card').forEach(c => c.classList.toggle('active', c === card));
        showToast('사격장 선택됨 — 시작 버튼으로 바로 입장하세요.');
        return;
      }
      if (mode === 'unrated') {
        openModal();
        renderInfoModal({
          eyebrow: 'MODE 02 / NOT READY',
          title: '일반전',
          lead: '5 대 5 라운드제 일반전은 아직 준비 중입니다. 현재 빌드에서는 <b>사격장 훈련</b>만 플레이할 수 있습니다.',
          items: [
            '<b>이미 동작하는 것</b> — 6종 무기 밸런스(v2), 관통 벽, 무갑·경갑·중갑 타깃 봇, 스파이크 설치·해체, 라운드 아나운서.',
            '<b>준비 중인 것</b> — 봇 전투 AI, 팀 단위 라운드 진행, 매치메이킹. 온라인 기능은 연결되어 있지 않습니다.',
            '<b>지금 할 수 있는 것</b> — 사격장에서 5기 타깃을 모두 제거하거나 스파이크를 설치·해체해 라운드 승리를 테스트해 보세요.'
          ]
        });
        return;
      }
      if (mode === 'custom') {
        openModal();
        renderInfoModal({
          eyebrow: 'MODE 03 / CUSTOM 1V1',
          title: '커스텀 1v1',
          lead: '친구와 코드로 방에 입장하는 1 대 1 커스텀 모드는 아직 연결되지 않았습니다.',
          items: [
            '<b>현재 상태</b> — 로비의 친구 목록에 <b>dongjun</b>이 표시되지만, 실제 초대·방 코드·실시간 동기화 서버는 포함되어 있지 않습니다.',
            '<b>다음 단계</b> — 같은 맵에 두 플레이어가 접속하는 네트워크 세션과 방 코드가 준비되면 이 슬롯에서 바로 실행할 예정입니다.',
            '<b>솔직한 안내</b> — 지금은 이 메뉴를 눌러도 매치가 생성되지 않으며, 사격장 훈련만 제공됩니다.'
          ]
        });
      }
    });
  });

  $('btn-resume').addEventListener('click', resumeGame);
  $('btn-pause-settings').addEventListener('click', () => { openModal(); renderSettingsModal(); });
  $('btn-leave').addEventListener('click', leaveToLobby);

  $('modal-close').addEventListener('click', () => closeModal());
  dom.modal.addEventListener('pointerdown', e => { if (e.target === dom.modal) closeModal(); });

  // global first gesture unlocks WebAudio (and starts pending lobby BGM)
  // iOS Safari needs resume() inside a real touch/click gesture — listen to all of them.
  const unlockAudio = () => { if (audio) audio.unlock(); };
  window.addEventListener('pointerdown', unlockAudio, { capture: true, passive: true });
  window.addEventListener('touchstart', unlockAudio, { capture: true, passive: true });
  window.addEventListener('touchend', unlockAudio, { capture: true, passive: true });
  window.addEventListener('click', unlockAudio, { capture: true, passive: true });
  window.addEventListener('keydown', unlockAudio, { capture: true });
}

// ---------------------------------------------------------------------------
// Input
// ---------------------------------------------------------------------------
function setupInput() {
  window.addEventListener('keydown', e => {
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (state === 'intro') {
      if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); skipIntro(); }
      return;
    }
    if (e.code === 'Escape') {
      if (!dom.modal.classList.contains('hidden')) { closeModal(); e.preventDefault(); return; }
      if (state === 'pause') { resumeGame(); e.preventDefault(); return; }
      if (state === 'game' && document.pointerLockElement !== dom.canvas) { enterPause(); e.preventDefault(); return; }
      return;
    }
    if (state !== 'game') return;

    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) e.preventDefault();
    if (e.repeat) { keys[e.code] = true; return; }
    keys[e.code] = true;

    if (e.code.startsWith('Digit')) {
      const n = Number(e.code.slice(5));
      if (n >= 1 && n <= 7) weapons.switchTo(n - 1);
    } else if (e.code === 'KeyR') {
      weapons.startReload();
    } else if (e.code === 'KeyT') {
      if (round.active) {
        bots.respawnAll();
        lastStandingAnnounced = false;
        addSystemFeed('타깃 5기 리스폰 — D-01 ~ D-05');
      }
    }
  });
  window.addEventListener('keyup', e => { keys[e.code] = false; });
  window.addEventListener('blur', () => { keys = {}; if (weapons) { weapons.triggerHeld = false; weapons.aiming = false; } });

  dom.canvas.addEventListener('mousedown', e => {
    if (touchActive()) return; // touch controls own all input on touch devices
    if (state !== 'game') return;
    if (document.pointerLockElement !== dom.canvas) { tryLock(); return; }
    if (e.button === 0) weapons.triggerDown();
    else if (e.button === 2) weapons.altDown();
  });
  window.addEventListener('mouseup', e => {
    if (!weapons || touchActive()) return;
    if (e.button === 0) weapons.triggerUp();
    else if (e.button === 2) weapons.altUp();
  });
  window.addEventListener('contextmenu', e => {
    if (state === 'game' || state === 'pause') e.preventDefault();
  });
  window.addEventListener('mousemove', e => {
    if (touchActive()) return;
    if (state === 'game' && document.pointerLockElement === dom.canvas) {
      const dx = clamp(e.movementX || 0, -170, 170);
      const dy = clamp(e.movementY || 0, -170, 170);
      const sens = 0.0022 * settings.sensitivity;
      yaw -= dx * sens;
      pitch = clamp(pitch - dy * sens, -1.45, 1.45);
      weapons.addLook(dx, dy);
    }
  });

  document.addEventListener('pointerlockchange', () => {
    const locked = document.pointerLockElement === dom.canvas;
    document.body.classList.toggle('is-locked', locked);
    if (!locked && state === 'game' && !touchActive()) enterPause();
  });
  document.addEventListener('pointerlockerror', () => {
    document.body.classList.remove('is-locked');
  });
}

// ---------------------------------------------------------------------------
// Boot / asset loading
// ---------------------------------------------------------------------------
async function loadAllObjs() {
  const objs = {};
  await Promise.all(OBJ_NAMES.map(async name => {
    objs[name] = await loadOBJ(`./models/${name}.obj`);
  }));
  return objs;
}

async function boot() {
  loadSettings();
  applyCrosshair();
  setupRenderer();
  setupInput();

  audio = new AudioEngine();
  audio.setVolume(settings.volume);
  audio.onSubtitle = ({ text, duration }) => {
    if (state === 'game') showSubtitle(text, duration);
  };
  setupUi();

  touch = new TouchControls({
    root: $('touch-hud'),
    weaponRail: dom.weaponRail,
    actions: {
      isPlaying: () => state === 'game',
      fireDown: () => { if (state === 'game' && weapons) weapons.triggerDown(); },
      fireUp: () => { if (weapons) weapons.triggerUp(); },
      altToggle: touchAltToggle,
      reload: () => { if (state === 'game' && weapons) weapons.startReload(); },
      jump: down => { if (down) { if (state === 'game') keys['Space'] = true; } else keys['Space'] = false; },
      actionHold: down => { if (down) { if (state === 'game') keys['KeyE'] = true; } else keys['KeyE'] = false; },
      pause: () => { if (state === 'game') enterPause(); },
      switchWeapon: idx => { if (state === 'game' && weapons) weapons.switchTo(idx); },
      aim: touchAim
    }
  });

  // Start the intro while assets load behind it.
  runIntro();

  try {
    const [tex, objs] = await Promise.all([
      loadWorldTextures(renderer),
      loadAllObjs(),
      audio.preload()
    ]);

    const envTex = makeEnvTexture();
    const muzzleTex = makeMuzzleTexture();
    const assets = { tex, objs, envTex, muzzleTex };

    world = buildWorld(scene, envTex, assets);
    viewScene.environment = envTex;
    fx = new FxManager(scene);

    bots = new BotManager(scene, assets, { onKill: handleBotKill });
    spike = new SpikeManager(scene, audio, {
      onPlanted: onSpikePlanted,
      onCheckpoint: onSpikeCheckpoint,
      onDefused: onSpikeDefused,
      onExploded: onSpikeExploded
    });
    weapons = new WeaponSystem({
      camera, viewCamera, scene, viewScene, assets, audio, bots, world, fx,
      callbacks: {
        onSwitch: (w, idx) => { updateWeaponRailActive(idx); },
        onRecoil: (up, side) => {
          pitch = clamp(pitch + up, -1.45, 1.45);
          yaw += side;
          viewKickPitch += up * 1.9;
          viewKickYaw += side * 2.1;
        },
        onShot: (w) => { if (w.type !== 'melee' && w.type !== 'spike') stats.shots++; },
        onBotHit: handleBotHit
      }
    });
    weapons.switchTo(0, true);
    updateWeaponRailActive(0);

    assetsReady = true;
    maybeOpenLobby();
  } catch (err) {
    console.error('[Project Zero] boot failed:', err);
    const title = dom.intro.querySelector('.intro-title');
    const sub = dom.intro.querySelector('.intro-sub');
    if (title) title.textContent = '에셋 로드에 실패했습니다';
    if (sub) sub.textContent = `${err && err.message ? err.message : err} — 네트워크를 확인한 뒤 새로고침해 주세요.`;
    dom.intro.classList.add('phase2');
  }

  lastFrame = performance.now();
  requestAnimationFrame(frame);
}

// ---------------------------------------------------------------------------
// Main loop
// ---------------------------------------------------------------------------
function frame(now) {
  requestAnimationFrame(frame);
  let rawDt = (now - lastFrame) / 1000;
  lastFrame = now;
  if (!isFinite(rawDt) || rawDt <= 0) rawDt = 1 / 60;
  const uiDt = Math.min(rawDt, 0.25);       // loading/fade run on wall-clock time
  const dt = Math.min(rawDt, 0.05);         // physics/gameplay stay stable on slow frames
  const time = now / 1000;

  if (state === 'game') {
    updateGame(dt, time);
    render(true);
  } else if (state === 'pause') {
    render(true);
  } else if (state === 'loading') {
    updateLoading(uiDt);
    render(false);
  } else {
    if (world) {
      world.update(dt);
      updateAmbientCamera(dt);
    }
    render(false);
  }
}

// ---------------------------------------------------------------------------
// Dev / QA hooks (not exposed in UI)
// ---------------------------------------------------------------------------
window.__PZ = {
  snapshot() {
    return {
      state, assetsReady, introDone,
      weapon: weapons ? weapons.current.id : null,
      index: weapons ? weapons.currentIndex : -1,
      ammo: weapons ? { ...weapons.slots[weapons.currentIndex] } : null,
      reloading: weapons ? weapons.reloading : false,
      adsT: weapons ? weapons.adsT : 0,
      player: { x: player.pos.x, y: player.pos.y, z: player.pos.z, yaw, pitch, grounded: player.grounded, speed: currentSpeed },
      round: { number: round.number, active: round.active, time: round.time, planted: round.planted, nextIn: round.nextIn, scores: { ...round.scores } },
      spike: spike ? { planted: spike.planted, timeLeft: spike.timeLeft, defusing: spike.defusing, defuseProgress: spike.defuseProgress, checkpoint: spike.checkpoint, defused: spike.defused, exploded: spike.exploded, site: spike.site ? spike.site.id : null, sphereVisible: spike.sphere.visible } : null,
      bots: bots ? bots.bots.map(b => ({ id: b.id, alive: b.alive, hp: Math.round(b.hp * 100) / 100, armor: Math.round(b.armor * 100) / 100, x: b.x, z: b.z })) : [],
      stats: { ...stats }, streak,
      missingAudio: audio ? audio.missing : [],
      touch: touch ? {
        enabled: touch.enabled, moving: touch.state.moving, x: touch.state.x, y: touch.state.y, mag: touch.state.mag,
        walk: touch.state.walk, crouch: touch.state.crouch, firePointers: touch.firePointers.size, aimPointers: touch.aimPointers.size
      } : null,
      subtitle: dom.subtitle.textContent,
      loading: { active: state === 'loading', progress: loadT }
    };
  },
  forcePlay() {
    // QA shortcut: skip intro/loading and enter the range immediately.
    introTimers.forEach(clearTimeout); introTimers = [];
    introDone = true;
    dom.intro.classList.add('hidden');
    dom.lobby.classList.add('hidden');
    dom.loading.classList.add('hidden');
    dom.modal.classList.add('hidden');
    round.scores.attack = 0; round.scores.defense = 0; round.number = 0;
    resetPlayerToSpawn();
    enterGame();
  },
  skipIntro,
  finishIntro,
  startLoading,
  updateLoadingForTest(dt) { updateLoading(dt); },
  switchWeapon(n) { weapons.switchTo(n); },
  triggerDown() { weapons.triggerDown(); },
  triggerUp() { weapons.triggerUp(); },
  altDown() { weapons.altDown(); },
  altUp() { weapons.altUp(); },
  reload() { weapons.startReload(); },
  teleport(x, z, yawRad = 0, pitchRad = 0) {
    player.pos.set(x, 0, z); player.vel.set(0, 0, 0); player.grounded = true;
    yaw = yawRad; pitch = pitchRad; snapCameraToSpawn(); updateGameCamera(0.016);
  },
  aimAt(x, y, z) {
    const cx = player.pos.x, cy = player.pos.y + player.eye, cz = player.pos.z;
    const dx = x - cx, dy = y - cy, dz = z - cz;
    const hl = Math.hypot(dx, dz) || 0.0001;
    yaw = Math.atan2(-dx, -dz);
    pitch = Math.atan2(dy, hl);
    if (typeof updateGameCamera === 'function' && state === 'game') updateGameCamera(0.0001);
  },
  aimAtBot(id, part = 'body') {
    const b = bots.bots.find(x => x.id === id);
    if (!b) return;
    const y = part === 'head' ? 1.79 : part === 'legs' ? 0.5 : (part === 'shoulder' ? 1.5 : 1.26);
    const xoff = part === 'shoulder-l' ? -0.5 : part === 'shoulder-r' ? 0.5 : 0;
    this.aimAt(b.x + xoff, y, b.z);
  },
  fireBurst(n = 1, gapMs = 60) {
    let i = 0;
    const shoot = () => {
      weapons.triggerDown(); weapons.triggerUp();
      i++;
      if (i < n) setTimeout(shoot, gapMs);
    };
    shoot();
  },
  damageBot(id, dmg, zone = 'body') {
    const b = bots.bots.find(x => x.id === id);
    if (b) return bots.applyDamage(b, dmg, zone, { weapon: 'QA' });
  },
  setKey(code, down) { keys[code] = down; },
  enterPause, resumeGame, leaveToLobby, openModal, closeModal,
  openSettings: () => { openModal(); renderSettingsModal(); },
  openCareer: () => { openModal(); renderCareerModal(); },
  openCollection: () => { openModal(); renderCollectionModal(); },
  setStateForTest(s) { state = s; },
  setTimeForTest(sec) { if (round.active && !spike.planted) round.time = sec; },
  plantAt(siteId) { const s = SITES.find(x => x.id === siteId); if (s) spike.plant(new THREE.Vector3(s.x, 0, s.z), s); },
  forceDefuseComplete() { if (spike.planted) spike.completeDefuse(); },
  forceExplode() { if (spike.planted) spike.explode(); },
  setSpikeTime(t) { spike.timeLeft = t; },
  getRoundDebug() { return { active: round.active, time: round.time, elapsed: round.elapsed, botsAlive: bots.aliveCount() }; },
  // Deterministic simulation stepping for automated QA (no rendering).
  step(dt = 1 / 60, n = 1) {
    let t = performance.now() / 1000;
    for (let i = 0; i < n; i++) { t += dt; updateGame(dt, t); }
    return this.snapshot();
  },
  renderNow() { if (state === 'game' || state === 'pause') render(true); else render(false); },
  get webs() { return { weapons, bots, spike, world, audio, camera, touch }; }
};

boot();
