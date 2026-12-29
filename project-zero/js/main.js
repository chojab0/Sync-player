import * as THREE from '../vendor/three.module.min.js';
import {
  WEAPONS, CROSSHAIRS, SPAWN, ROUND_TIME, PLANT_TIME, BOMB_TIME, DEFUSE_TIME,
  DEFUSE_CHECKPOINT, ROUND_RESET_DELAY, SITES, ANNOUNCER_DEFAULT_ENABLED
} from './config.js?v=0.7.2';
import {
  clamp, damp, lerp, rand, easeOutCubic, easeInOutQuad, formatTime, loadOBJ, makeMuzzleTexture
} from './utils.js';
import { loadWorldTextures, buildWorld, makeEnvTexture } from './world.js';
import { AudioEngine, ANNOUNCER_CUES } from './audio.js?v=0.7.2';
import { FxManager } from './fx.js';
import { BotManager } from './bots.js';
import { SpikeManager } from './spike.js';
import { WeaponSystem } from './weapons.js?v=0.7.2';
import { TouchControls } from './touch.js';
import { Minimap } from './minimap.js';
import { GLTFLoader } from '../vendor/GLTFLoader.js';

const $ = id => document.getElementById(id);

const OBJ_NAMES = [
  'v6_vandal_body', 'v6_vandal_trim', 'v6_phantom_body', 'v6_phantom_trim',
  'v6_operator_body', 'v6_operator_trim', 'v6_classic_body', 'v6_classic_trim',
  'v6_sheriff_body', 'v6_sheriff_trim', 'hand_knife', 'knife_handle', 'knife_blade',
  'spike_case', 'spike_core', 'crate_beveled', 'arch_4m', 'truss_6m',
  'booth_counter', 'cover_angled', 'stair_2m', 'signboard_frame'
];

// v0.7.0: real 3D firearm models (Quaternius CC0 1.0) served locally — no CDN
const GLB_FILES = {
  vandal: './models/glb/vandal.glb',
  phantom: './models/glb/phantom.glb',
  phantomSilencer: './models/glb/phantom_silencer.glb',
  operator: './models/glb/operator.glb',
  classic: './models/glb/classic.glb',
  sheriff: './models/glb/sheriff.glb',
  knife: './models/glb/knife.glb'
};

// ---------------------------------------------------------------------------
// DOM refs
// ---------------------------------------------------------------------------
const dom = {
  app: $('app'),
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
  flash: $('flash-overlay'),
  minimapCanvas: $('minimap'),
  socialRail: $('social-rail'),
  friendsTab: $('friends-tab'),
  friendsList: $('friends-list'),
  friendMenu: $('friend-menu'),
  partyInvites: $('party-invites'),
  friendsCount: $('friends-count')
};

// ---------------------------------------------------------------------------
// Persistent-ish settings
// ---------------------------------------------------------------------------
// v0.7.2: announcer voice (TTS mp3) defaults to OFF — subtitles & SFX always stay on.
const settings = { volume: 0.8, sensitivity: 1.0, crosshair: 0, announcer: ANNOUNCER_DEFAULT_ENABLED };

function loadSettings() {
  try {
    const raw = JSON.parse(localStorage.getItem('pz_settings_v1') || '{}');
    if (typeof raw.volume === 'number') settings.volume = clamp(raw.volume, 0, 1);
    if (typeof raw.sensitivity === 'number') settings.sensitivity = clamp(raw.sensitivity, 0.2, 3);
    if (Number.isInteger(raw.crosshair) && raw.crosshair >= 0 && raw.crosshair < CROSSHAIRS.length) settings.crosshair = raw.crosshair;
    if (typeof raw.announcer === 'boolean') settings.announcer = raw.announcer;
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
let audio, world, fx, bots, spike, weapons, touch, minimap;

// v0.6 recoil recovery pool (aim returns toward the pre-spray point when the trigger rests)
let recoilPoolPitch = 0, recoilPoolYaw = 0;
// v0.6 footstep state (phase-locked to the viewmodel bob)
let footstepsPlayed = 0, footstepsSilent = 0, lastFootstepClip = -1, lastFootstepTime = -10, lastFootstepPhase = null;
// v0.6 friends drawer state
let friendsOpen = false;
let selectedFriendId = null;
let friendsList = [
  { id: 'dongjun', name: 'dongjun', letter: 'D', online: true, activity: '온라인 · 사격장', role: '듀얼리스트', level: 14, added: false }
];
let partyInvites = [];
let state = 'boot'; // boot | intro | lobby | loading | game | pause
let assetsReady = false, introDone = false;
let introTimers = [];
let introBoomPlayed = false;
let glbLoadErrors = [];
let ambientT = 0;
let lastFrame = performance.now();
let simFrozen = false;   // QA hook: freeze simulation while still rendering frames

let keys = {};
let yaw = SPAWN.yaw, pitch = SPAWN.pitch;
const player = {
  pos: new THREE.Vector3(SPAWN.x, SPAWN.y, SPAWN.z),
  vel: new THREE.Vector3(),
  grounded: true, radius: 0.34, eye: 1.68, height: 1.76,
  jumpLatch: false
};
let currentSpeed = 0, camBobPhase = 0, playerWalking = false, playerCrouching = false;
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
const MAX_DPR = 1.75;
const sizeTmp = new THREE.Vector2();

// v0.6.1 (iOS Safari half-canvas fix): the drawing buffer has to match the CSS box the bitmap is
// stretched onto. #app is `position:fixed; inset:0` and #game-canvas is `width:100%; height:100%`,
// so the canvas' own client size is the ground truth — never a stale inline style from setSize().
function getViewportSize() {
  const canvasEl = dom.canvas, appEl = dom.app;
  let w = canvasEl ? Math.round(canvasEl.clientWidth || 0) : 0;
  let h = canvasEl ? Math.round(canvasEl.clientHeight || 0) : 0;
  if (!(w >= 1) || !(h >= 1)) {
    const rect = appEl ? appEl.getBoundingClientRect() : null;
    w = rect ? Math.round(rect.width) : 0;
    h = rect ? Math.round(rect.height) : 0;
  }
  // v0.7.1: while #app is pinned to the visual viewport (see syncViewportShell), the canvas box
  // already equals the visible viewport — use the same rounded numbers for buffer and aspect.
  const vv = window.visualViewport;
  if (appEl && appEl.classList.contains('vv-pinned') && vv && vv.width >= 1 && vv.height >= 1) {
    w = Math.round(vv.width); h = Math.round(vv.height);
  }
  // iOS Safari can keep the layout box in the old orientation for a few frames after rotating —
  // if the visual viewport already flipped orientation, follow it immediately.
  if (vv && vv.width >= 1 && vv.height >= 1 && w >= 1 && h >= 1) {
    const vw = Math.round(vv.width), vh = Math.round(vv.height);
    if ((w > h) !== (vw > vh)) { w = vw; h = vh; }
  }
  if (!(w >= 1)) w = Math.round(window.innerWidth || 0);
  if (!(h >= 1)) h = Math.round(window.innerHeight || 0);
  return { w: Math.max(1, w), h: Math.max(1, h) };
}

function currentDpr() {
  return Math.min(window.devicePixelRatio || 1, MAX_DPR);
}

function setupRenderer() {
  renderer = new THREE.WebGLRenderer({ canvas: dom.canvas, antialias: true, powerPreference: 'high-performance' });
  const { w, h } = getViewportSize();
  renderer.setPixelRatio(currentDpr());
  // updateStyle = false: Three.js must never write inline width/height onto the canvas. Inline px
  // sizing used to beat CSS `width:100%; height:100%` and froze the canvas at the old portrait
  // width (~440px) when iOS Safari rotated to landscape — the right half stayed #0F1923.
  renderer.setSize(w, h, false);
  dom.canvas.style.width = '';
  dom.canvas.style.height = '';
  renderer.autoClear = false;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.16;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0F1923);
  camera = new THREE.PerspectiveCamera(75, w / h, 0.045, 180);
  camera.rotation.order = 'YXZ';

  viewScene = new THREE.Scene();
  viewCamera = new THREE.PerspectiveCamera(55, w / h, 0.01, 12);

  // v0.6.1: iOS Safari drops or delays `resize` on rotation / address-bar collapse / app switch,
  // so re-measure from several signals and again after the rotation settles.
  const onRotate = () => { onResize(); setTimeout(onResize, 120); setTimeout(onResize, 350); };
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', onRotate);
  window.addEventListener('pageshow', onResize);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) onResize(); });
  if (window.visualViewport) window.visualViewport.addEventListener('resize', onResize);
  if (window.screen && window.screen.orientation && window.screen.orientation.addEventListener) {
    window.screen.orientation.addEventListener('change', onRotate);
  }
}

function onResize() {
  updateViewportEnvironment();
  if (!renderer || !camera || !viewCamera) return;
  const { w, h } = getViewportSize();
  renderer.setPixelRatio(currentDpr());
  renderer.setSize(w, h, false); // CSS 100% stays in charge — no inline style (iOS half-canvas fix)
  renderer.setViewport(0, 0, w, h);
  renderer.setScissorTest(false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
  viewCamera.aspect = w / h; viewCamera.updateProjectionMatrix();
}

// True when the drawing buffer no longer matches the container (rotation, toolbar, DPR change).
function viewportStale() {
  const { w, h } = getViewportSize();
  renderer.getSize(sizeTmp);
  if (Math.round(sizeTmp.x) !== w || Math.round(sizeTmp.y) !== h) return true;
  return Math.abs(renderer.getPixelRatio() - currentDpr()) > 0.001;
}

// ---------------------------------------------------------------------------
// v0.7.1 — iOS Safari viewport guard ("위에가 잘렸어" hotfix)
//   iOS 26 Safari on Dynamic Island iPhones can (a) seat the web viewport below the landscape
//   browser strip while the portrait safe-area value is still cached in :root custom properties,
//   or (b) displace the visual viewport from the layout viewport (fixed boxes then sit off the
//   visible screen). Either way the whole game — 3D canvas + #hud — gets pushed down and a
//   #0F1923 band shows at the top. This guard:
//     * re-reads env(safe-area-inset-*) through a fresh probe and writes px values to --safe-*,
//     * pins #app to the visual viewport rect whenever the native fixed box does not match it,
//     * on iPhone Safari landscape with the browser bars still showing, lets the page scroll a
//       little and shows a tiny "밀면 전체 화면" pill so the bars can collapse (then re-locks).
// ---------------------------------------------------------------------------
const UA_STRING = navigator.userAgent || '';
const IS_IOS_DEVICE = /iP(hone|ad|od)/.test(UA_STRING) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const IS_IOS_SAFARI = IS_IOS_DEVICE && /Safari\//.test(UA_STRING) &&
  !/(CriOS|FxiOS|Edgios|EdgiOS|OPiOS|GSA\/|KAKAOTALK|NAVER|DaumApps|Instagram|FBAN|FBAV|Line\/|Discord)/i.test(UA_STRING);

let safeAreaProbe = null;
let fsAssistOn = false;
let fsAssistEls = null;
let lastShellKey = '';

function syncSafeAreaVars() {
  const root = document.documentElement;
  if (!root) return;
  if (!safeAreaProbe || !safeAreaProbe.isConnected) {
    safeAreaProbe = document.createElement('div');
    safeAreaProbe.id = 'safe-area-probe';
    safeAreaProbe.setAttribute('aria-hidden', 'true');
    safeAreaProbe.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);';
    document.body.appendChild(safeAreaProbe);
  }
  // Toggle display to force a fresh style recalc (Safari can keep stale env() in :root vars).
  safeAreaProbe.style.display = 'none';
  void safeAreaProbe.offsetWidth;
  safeAreaProbe.style.display = '';
  const cs = getComputedStyle(safeAreaProbe);
  const t = parseFloat(cs.paddingTop) || 0;
  const r = parseFloat(cs.paddingRight) || 0;
  const b = parseFloat(cs.paddingBottom) || 0;
  const l = parseFloat(cs.paddingLeft) || 0;
  root.style.setProperty('--safe-t', `${t}px`);
  root.style.setProperty('--safe-r', `${r}px`);
  root.style.setProperty('--safe-b', `${b}px`);
  root.style.setProperty('--safe-l', `${l}px`);
}

function clearViewportPin(appEl) {
  if (!appEl || !appEl.classList.contains('vv-pinned')) return;
  appEl.style.left = ''; appEl.style.top = ''; appEl.style.width = ''; appEl.style.height = '';
  appEl.style.right = ''; appEl.style.bottom = '';
  appEl.classList.remove('vv-pinned');
}

// Lock #app to the visible (visual) viewport whenever Safari's fixed box is off from it.
function syncViewportShell() {
  const appEl = dom.app;
  if (!appEl) return;
  if (fsAssistOn) { clearViewportPin(appEl); return; }
  const vv = window.visualViewport;
  if (!vv || !(vv.width >= 1) || !(vv.height >= 1)) { clearViewportPin(appEl); return; }
  const iw = Math.round(window.innerWidth || 0), ih = Math.round(window.innerHeight || 0);
  const l = Math.max(0, Math.round(vv.offsetLeft || 0));
  const t = Math.max(0, Math.round(vv.offsetTop || 0));
  const w = Math.max(1, Math.round(vv.width));
  const h = Math.max(1, Math.round(vv.height));
  const displaced = l > 0 || t > 0 || Math.abs(w - iw) > 1 || Math.abs(h - ih) > 1;
  if (!displaced) { clearViewportPin(appEl); return; }
  appEl.style.right = 'auto'; appEl.style.bottom = 'auto';
  appEl.style.left = `${l}px`; appEl.style.top = `${t}px`;
  appEl.style.width = `${w}px`; appEl.style.height = `${h}px`;
  appEl.classList.add('vv-pinned');
}

function mountFsAssist() {
  if (!fsAssistEls) {
    const spacer = document.createElement('div');
    spacer.id = 'fs-spacer';
    spacer.setAttribute('aria-hidden', 'true');
    const hint = document.createElement('button');
    hint.id = 'fs-hint';
    hint.type = 'button';
    hint.setAttribute('aria-label', '화면을 위로 밀어 전체 화면으로 보기');
    hint.innerHTML = '<span class="fs-hint-arrow" aria-hidden="true">↑</span><span>밀면 전체 화면</span>';
    hint.addEventListener('click', () => { try { window.scrollBy(0, 120); } catch (e) {} });
    fsAssistEls = { spacer, hint };
  }
  if (!fsAssistEls.spacer.isConnected) document.body.appendChild(fsAssistEls.spacer);
  if (!fsAssistEls.hint.isConnected) document.body.appendChild(fsAssistEls.hint);
  try { window.scrollTo(0, 1); } catch (e) { /* gesture-driven scroll usually required */ }
}

function unmountFsAssist() {
  if (fsAssistEls) {
    if (fsAssistEls.spacer.parentNode) fsAssistEls.spacer.parentNode.removeChild(fsAssistEls.spacer);
    if (fsAssistEls.hint.parentNode) fsAssistEls.hint.parentNode.removeChild(fsAssistEls.hint);
  }
  try { window.scrollTo(0, 0); } catch (e) {}
}

// iPhone Safari landscape: if the visual viewport is still shorter than the screen's short side
// by more than 24px, the tab/address bars are occupying the screen. Enable the scroll assist.
function updateSafariChromeAssist() {
  if (!IS_IOS_SAFARI) { if (fsAssistOn) { fsAssistOn = false; document.documentElement.classList.remove('fs-assist'); unmountFsAssist(); } return; }
  const iw = window.innerWidth || 0, ih = window.innerHeight || 0;
  const landscape = iw > ih;
  const sw = window.screen ? window.screen.width : 0, sh = window.screen ? window.screen.height : 0;
  const shortSide = Math.round(Math.min(sw || 0, sh || 0));
  const vv = window.visualViewport;
  const vvH = vv && vv.height >= 1 ? vv.height : ih;
  const vvTop = vv ? Math.max(0, vv.offsetTop || 0) : 0;
  const barsVisible = landscape && shortSide >= 300 && (vvH + vvTop) < shortSide - 24;
  if (barsVisible === fsAssistOn) return;
  fsAssistOn = barsVisible;
  document.documentElement.classList.toggle('fs-assist', fsAssistOn);
  if (fsAssistOn) mountFsAssist(); else unmountFsAssist();
}

function viewportShellKey() {
  const vv = window.visualViewport;
  const vvPart = vv ? `${Math.round(vv.offsetLeft || 0)},${Math.round(vv.offsetTop || 0)},${Math.round(vv.width || 0)},${Math.round(vv.height || 0)}` : '-';
  return `${vvPart}|${window.innerWidth}|${window.innerHeight}|${fsAssistOn ? 1 : 0}`;
}

function updateViewportEnvironment() {
  syncSafeAreaVars();
  updateSafariChromeAssist();
  syncViewportShell();
  lastShellKey = viewportShellKey();
}

function viewportShellStale() {
  const k = viewportShellKey();
  if (k === lastShellKey) return false;
  return true; // do not overwrite lastShellKey here — onResize() does after syncing
}

function setupViewportGuard() {
  updateViewportEnvironment();
  if (window.visualViewport) {
    window.visualViewport.addEventListener('scroll', onResize, { passive: true });
    window.visualViewport.addEventListener('resize', onResize, { passive: true });
  }
  window.addEventListener('scroll', onResize, { passive: true });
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
  introBoomPlayed = false;
  boomPending = false; boomPendingForce = false;
  dom.intro.classList.remove('hidden', 'fade-out', 'phase2', 'error');
  dom.intro.classList.add('run');
  // restart the line animation cleanly
  const line = dom.intro.querySelector('.intro-line i');
  if (line) { line.style.animation = 'none'; void line.offsetWidth; line.style.animation = ''; }
  // v0.7.0: NC logo (phase 1) → 12세 이용가 + 폭력성 rating card (phase 2) → lobby
  introTimers.push(setTimeout(() => { if (!introDone) dom.intro.classList.add('phase2'); }, 1700));
  introTimers.push(setTimeout(() => finishIntro(), 5600));
  // already-unlocked audio (e.g. reloaded with autoplay allowed): play the sub-bass boom right away
  introTimers.push(setTimeout(() => playIntroBoom(), 160));
}

// v0.7.1: "우웅—" cinematic D-minor synth drop (audio/sfx_intro_sub.mp3).
// iOS Safari starts with AudioContext suspended until the first real gesture. The old code called
// playIntroBoom(true) synchronously right after audio.unlock() (not awaited), so ctx.state was still
// 'suspended' and the loading boom was silently skipped — "우웅 소리가 안나". Now a request while
// suspended is queued and played the moment unlock() resolves (first touch/click/skip or 시작).
let boomPending = false;
let boomPendingForce = false;

function doPlayIntroBoom(force = false) {
  if (!audio || !audio.ctx) return false;
  if (!force && introBoomPlayed) return false;
  if (!audio.buffers.has('intro_sub')) return false;
  if (audio.ctx.state !== 'running') return false;
  audio.playSfx('intro_sub', { volume: force ? 0.85 : 0.95 });
  introBoomPlayed = true;
  return true;
}

function playIntroBoom(force = false) {
  if (!audio || !audio.ctx) return false;
  if (!force && introBoomPlayed) return false;
  if (doPlayIntroBoom(force)) { boomPending = false; boomPendingForce = false; return true; }
  // Either the buffer is still loading or the context is suspended — remember and retry on unlock/preload.
  boomPending = true;
  boomPendingForce = boomPendingForce || force;
  if (audio.buffers.has('intro_sub')) {
    audio.unlock().then(() => flushPendingIntroBoom());
  }
  return false;
}

function flushPendingIntroBoom() {
  if (!boomPending) return false;
  if (!audio || !audio.buffers.has('intro_sub')) return false;
  const f = boomPendingForce;
  if (!doPlayIntroBoom(f)) return false;
  boomPending = false; boomPendingForce = false;
  return true;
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
  // Restart the ~0.8s reveal animation cleanly on every lobby entry (intro finish / skip / leave game).
  const lobby = dom.lobby;
  lobby.classList.remove('reveal');
  void lobby.offsetWidth;
  lobby.classList.add('visible', 'reveal');
}

// v0.6.1: the reveal is held back a beat while the intro fades out (0.18s CSS) so the diagonal
// shutters and block cuts actually play in plain sight instead of finishing behind the intro.
let lobbyRevealTimer = 0;
function scheduleLobbyReveal(delayMs) {
  if (lobbyRevealTimer) { clearTimeout(lobbyRevealTimer); lobbyRevealTimer = 0; }
  if (delayMs > 0) {
    lobbyRevealTimer = setTimeout(() => { lobbyRevealTimer = 0; if (state === 'lobby') playLobbyReveal(); }, delayMs);
  } else {
    requestAnimationFrame(() => { if (state === 'lobby') playLobbyReveal(); });
  }
}

function openLobby() {
  state = 'lobby';
  onResize();
  let introFading = false;
  if (!dom.intro.classList.contains('hidden')) {
    introFading = true;
    dom.intro.classList.add('fade-out');
    setTimeout(() => { if (state !== 'intro') dom.intro.classList.add('hidden'); }, 220);
  }
  dom.loading.classList.add('hidden');
  dom.hud.classList.add('hidden');
  dom.pause.classList.add('hidden');
  dom.modal.classList.add('hidden');
  dom.lobby.classList.remove('hidden');
  document.body.classList.remove('is-game', 'is-locked', 'is-scope', 'is-hex', 'is-paused');
  scheduleLobbyReveal(introFading ? 110 : 0);
  ambientT = 0;
  setNavActive('play');
  setFriendsOpen(false);
  renderFriends();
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
  onResize();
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
  // v0.7.1: loading screen entry always re-plays the boom — queued until AudioContext.resume() resolves
  playIntroBoom(true);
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
  currentSpeed = 0; camBobPhase = 0; playerWalking = false; playerCrouching = false;
  viewKickPitch = 0; viewKickYaw = 0; shakeT = 0;
  recoilPoolPitch = 0; recoilPoolYaw = 0;
}

function snapCameraToSpawn() {
  camera.position.set(player.pos.x, player.pos.y + player.eye, player.pos.z);
  camera.rotation.set(pitch, yaw, 0);
  camera.fov = 75; camera.updateProjectionMatrix();
}

function enterGame() {
  onResize();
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
  weapons.bloom = 0; weapons.burstRemaining = 0; weapons.fireQueued = false;
  recoilPoolPitch = 0; recoilPoolYaw = 0;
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

// ---------------------------------------------------------------------------
// v0.6 footsteps — triggered from WeaponSystem at the viewmodel bob's lowest point
// ---------------------------------------------------------------------------
function handleFootstep({ speed, walking, crouching, phase }) {
  if (state !== 'game') return;
  lastFootstepPhase = phase;
  if (walking) {
    // Shift / touch 걷기 = 완전 무음
    footstepsSilent++;
    lastFootstepTime = performance.now();
    return;
  }
  // 4 distinct CC0 concrete steps — never repeat the same clip twice in a row
  let idx = Math.floor(Math.random() * 4);
  if (idx === lastFootstepClip) idx = (idx + 1 + Math.floor(Math.random() * 3)) % 4;
  lastFootstepClip = idx;
  const vol = clamp(speed / 5.5, 0.28, 1) * (crouching ? 0.22 : 0.42);
  audio.playSfx(`footstep_0${idx + 1}`, { volume: vol, rate: rand(0.94, 1.06) });
  footstepsPlayed++;
  lastFootstepTime = performance.now();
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
  const shiftWalk = !!(keys['ShiftLeft'] || keys['ShiftRight']);
  playerWalking = false;
  if (shiftWalk) { maxSpeed *= 0.55; playerWalking = true; }
  else if (ts && ts.walk) { maxSpeed *= 0.55; playerWalking = true; }
  else if (touchMoving && touchMag < 0.85) {
    // walk band below the run threshold (full push >= 0.85)
    maxSpeed *= 0.55 * clamp((touchMag - 0.10) / 0.32, 0.3, 1);
    playerWalking = true;
  }
  playerCrouching = !!wantCrouch;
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
  // v0.6: footsteps are no longer timed here — they are phase-locked to the viewmodel
  // bob inside WeaponSystem (callbacks.onFootstep -> handleFootstep).
  if (player.grounded && currentSpeed > 0.7 && !playerWalking && !playerCrouching) {
    camBobPhase += dt * (7.4 + currentSpeed * 0.8);
  }
}

// ---------------------------------------------------------------------------
// Camera
// ---------------------------------------------------------------------------
function updateAmbientCamera(dt) {
  ambientT += dt;
  // v0.7.0: the 3D range camera starts slightly pulled back and settles into place in 0.55s ease-out.
  camera.fov = damp(camera.fov, 58, 9, dt);
  camera.updateProjectionMatrix();
  const reveal = easeOutCubic(clamp(ambientT / 0.55, 0, 1));
  const dolly = (1 - reveal) * 0.78;
  const sway = 1 - reveal * 0.85;
  camera.position.set(
    4.8 + Math.sin(ambientT * 0.055) * 2.0 * sway + dolly * 0.3,
    3.0 + Math.sin(ambientT * 0.1) * 0.16 * sway + dolly * 0.22,
    7.85 + Math.cos(ambientT * 0.045) * 1.1 * sway + dolly
  );
  camera.lookAt(-0.4 + Math.sin(ambientT * 0.045) * 1.2 * sway, 1.95, -9.2);
}

function updateGameCamera(dt) {
  const w = weapons.current;
  const zoom = Math.max(1, w.adsZoom || 1);
  const targetFov = 75 / (1 + (zoom - 1) * weapons.adsT);
  camera.fov = damp(camera.fov, targetFov, 18, dt);
  camera.updateProjectionMatrix();

  const scoped = w.type === 'sniper' && weapons.adsT > 0.55;
  document.body.classList.toggle('is-scope', scoped);
  // v0.6: Phantom ADS yellow hexagon holo frame
  document.body.classList.toggle('is-hex', w.id === 'phantom' && weapons.adsT > 0.6 && !weapons.reloading);

  const sp = clamp(currentSpeed / 5.5, 0, 1);
  // v0.6.2: restrained camera bob (0.0052 m at full run, down from 0.014) and scaled by the
  // damped bobWeight so the camera eases in/out with the viewmodel instead of popping on start/stop.
  const camBobW = weapons ? weapons.bobWeight : sp;
  const bob = player.grounded ? Math.sin(weapons ? weapons.bobPhase : camBobPhase) * 0.0052 * sp * camBobW * (1 - weapons.adsT * 0.78) : 0;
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
  if (world && world.setScoreboard) {
    world.setScoreboard(String(bots.aliveCount()).padStart(2, '0'), String(Math.max(0, Math.ceil(displayTime))));
  }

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

  const spread = clamp(weapons.getSpreadPx(), 0, 46);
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
  if (minimap) {
    const now = performance.now();
    minimap.draw(dtForMinimap, {
      player: { x: player.pos.x, z: player.pos.z, yaw },
      bots: bots ? bots.bots : [],
      spike,
      time: now / 1000,
      footstep: {
        running: state === 'game' && player.grounded && currentSpeed > 1.2 && !playerWalking,
        silent: playerWalking,
        age: (now - lastFootstepTime) / 1000
      }
    });
  }
}

let dtForMinimap = 1 / 60;

// ---------------------------------------------------------------------------
// Game update
// ---------------------------------------------------------------------------
function updateGame(dt, time) {
  dtForMinimap = dt;
  if (!keys['KeyE']) eDefuseArmed = true;

  updateRoundState(dt);
  updatePlantDefuse(dt);
  updatePlayerMovement(dt);
  weapons.notifyPlayer({ moveSpeed: currentSpeed, grounded: player.grounded, landing: 0, walking: playerWalking, crouching: playerCrouching });
  weapons.update(dt, time);

  // v0.6 recoil recovery: once the trigger rests, the muzzle climbs back down toward the pre-spray point
  if (weapons.timeSinceFire > 0.105 && recoilPoolPitch > 0) {
    const step = Math.min(recoilPoolPitch, Math.max(1.6, 3.2 + recoilPoolPitch * 26) * dt);
    pitch = clamp(pitch - step, -1.45, 1.45);
    recoilPoolPitch -= step;
    if (Math.abs(recoilPoolYaw) > 0.00001) {
      const sgn = Math.sign(recoilPoolYaw);
      const yawStep = Math.min(Math.abs(recoilPoolYaw), 2.2 * dt);
      yaw -= sgn * yawStep;
      recoilPoolYaw -= sgn * yawStep;
    }
  }
  spike.update(dt, time, player.pos, !!keys['KeyE'] && eDefuseArmed);
  bots.update(dt, time);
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
  if (w.type === 'sniper') { weapons.altDown(); return; }   // v0.6: single toggle per tap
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
  document.body.classList.remove('is-game', 'is-paused', 'is-locked', 'is-scope', 'is-hex');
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
  onResize();
  scheduleLobbyReveal(0);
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
    <p class="modal-lead">사운드와 조작 설정</p>
    <div class="setting-row">
      <label for="set-vol"><span>마스터 볼륨</span><em id="set-vol-val">${Math.round(settings.volume * 100)}</em></label>
      <input id="set-vol" type="range" min="0" max="100" step="1" value="${Math.round(settings.volume * 100)}">
    </div>
    <div class="setting-row">
      <label for="set-announcer"><span>아나운서 음성</span></label>
      <div class="toggle-row">
        <button id="set-announcer" type="button" class="toggle-switch${settings.announcer ? ' on' : ''}" role="switch" aria-checked="${settings.announcer}" aria-label="아나운서 음성"><i></i></button>
        <span class="toggle-state" id="set-announcer-val">${settings.announcer ? '켜짐' : '꺼짐 · 자막만 표시'}</span>
      </div>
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
    <div class="setting-note">크로스헤어 — ${c.label}</div>
  `;
  const vol = $('set-vol'), volVal = $('set-vol-val');
  const sens = $('set-sens'), sensVal = $('set-sens-val');
  const ann = $('set-announcer'), annVal = $('set-announcer-val');
  vol.addEventListener('input', () => {
    settings.volume = Number(vol.value) / 100;
    volVal.textContent = vol.value;
    audio.setVolume(settings.volume);
    saveSettings();
  });
  ann.addEventListener('click', async () => {
    settings.announcer = !settings.announcer;
    ann.classList.toggle('on', settings.announcer);
    ann.setAttribute('aria-checked', String(settings.announcer));
    annVal.textContent = settings.announcer ? '켜짐' : '꺼짐 · 자막만 표시';
    saveSettings();
    audio.setAnnouncerEnabled(settings.announcer);
    if (settings.announcer) {
      annVal.textContent = '불러오는 중…';
      await audio.loadAnnouncers();
      if (settings.announcer) annVal.textContent = '켜짐';
    }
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
      if (note) note.textContent = `크로스헤어 — ${CROSSHAIRS[settings.crosshair].label}`;
    });
  });
}

function renderCareerModal() {
  const acc = stats.shots > 0 ? Math.round(clamp(stats.hits / stats.shots, 0, 1) * 100) : 0;
  dom.modalContent.innerHTML = `
    <div class="modal-eyebrow">CAREER</div>
    <h2 class="modal-title" id="modal-title">커리어</h2>
    <p class="modal-lead">세션 훈련 기록</p>
    <div class="stat-grid">
      <div class="stat-cell"><span>킬</span><strong>${stats.kills}</strong></div>
      <div class="stat-cell"><span>헤드샷</span><strong>${stats.headshots}</strong></div>
      <div class="stat-cell"><span>명중률</span><strong>${acc}<small>%</small></strong></div>
      <div class="stat-cell"><span>최고 연속 킬</span><strong>${stats.bestStreak}</strong></div>
      <div class="stat-cell"><span>완료 라운드</span><strong>${stats.rounds}</strong></div>
      <div class="stat-cell"><span>라운드 승리</span><strong>${stats.winsAttack + stats.winsDefense}</strong></div>
    </div>
    <p class="career-foot">공격 승리 ${stats.winsAttack} · 수비 승리 ${stats.winsDefense}</p>
  `;
}

function renderCollectionModal() {
  dom.modalContent.innerHTML = `
    <div class="modal-eyebrow">COLLECTION</div>
    <h2 class="modal-title" id="modal-title">컬렉션</h2>
    <p class="modal-lead">무기 6종 · 스파이크</p>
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
// v0.6 Friends drawer (closed by default, hover-peek + click-open on PC, tap toggle on mobile)
// ---------------------------------------------------------------------------
let friendMenuMode = null; // null | 'add'

function setFriendsOpen(open) {
  friendsOpen = !!open;
  if (!dom.socialRail) return;
  dom.socialRail.dataset.open = friendsOpen ? 'true' : 'false';
  if (dom.lobby) dom.lobby.classList.toggle('friends-open', friendsOpen);
  if (dom.friendsTab) dom.friendsTab.setAttribute('aria-expanded', friendsOpen ? 'true' : 'false');
  if (!friendsOpen) { selectedFriendId = null; friendMenuMode = null; renderFriendMenu(); renderFriends(); }
}

function renderPartyInvites() {
  if (!dom.partyInvites) return;
  if (!partyInvites.length) {
    dom.partyInvites.innerHTML = '<div class="social-empty">대기 중인 초대 없음</div>';
    return;
  }
  dom.partyInvites.innerHTML = partyInvites.map(inv => `
    <div class="invite-row"><span class="invite-dot"></span><span class="invite-copy"><strong>${inv.name}</strong><em>${inv.label}</em></span></div>`).join('');
}

function renderFriends() {
  if (!dom.friendsList) return;
  dom.friendsList.innerHTML = friendsList.map(f => `
    <button class="friend-row${selectedFriendId === f.id ? ' is-selected' : ''}" type="button" data-friend-id="${f.id}" aria-expanded="${selectedFriendId === f.id}">
      <span class="friend-avatar${f.online ? '' : ' is-offline'}"><span>${f.letter}</span></span>
      <span class="friend-copy"><strong>${f.name}</strong><em><i></i>${f.online ? f.activity : '오프라인'}</em></span>
      <span class="friend-chevron">${selectedFriendId === f.id ? '\u25B4' : '\u25BE'}</span>
    </button>`).join('');
  if (dom.friendsCount) dom.friendsCount.textContent = String(friendsList.filter(f => f.online).length);
  const fo = $('friends-online');
  if (fo) fo.textContent = String(friendsList.filter(f => f.online).length);
  renderFriendMenu();
  renderPartyInvites();
}

function renderFriendMenu() {
  if (!dom.friendMenu) return;
  const f = friendsList.find(x => x.id === selectedFriendId);
  if (!f) { dom.friendMenu.innerHTML = ''; dom.friendMenu.classList.remove('is-open'); return; }
  dom.friendMenu.classList.add('is-open');
  const addOpen = friendMenuMode === 'add';
  dom.friendMenu.innerHTML = `
    <div class="friend-menu-head"><span>${f.name.toUpperCase()}</span><em>${f.online ? '온라인' : '오프라인'}</em></div>
    <div class="friend-menu-grid">
      <button type="button" class="friend-action" data-friend-action="record"><b>전적 보기</b></button>
      <button type="button" class="friend-action" data-friend-action="invite"><b>파티 초대</b></button>
      <button type="button" class="friend-action" data-friend-action="duel"><b>1v1 신청</b></button>
      <button type="button" class="friend-action${addOpen ? ' is-active' : ''}" data-friend-action="add"><b>친구 추가</b></button>
    </div>
    <form class="friend-add-form${addOpen ? ' is-open' : ''}" id="friend-add-form" autocomplete="off">
      <label for="friend-add-input">닉네임</label>
      <div class="friend-add-row">
        <input id="friend-add-input" type="text" maxlength="18" placeholder="친구 닉네임 입력" aria-label="추가할 친구 닉네임">
        <button type="submit">추가</button>
      </div>
      
    </form>`;
  const form = $('friend-add-form');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const input = $('friend-add-input');
    const name = (input && input.value || '').trim();
    if (!name) { showToast('친구 닉네임을 입력해 주세요.'); return; }
    if (friendsList.some(x => x.name.toLowerCase() === name.toLowerCase())) { showToast(`${name} 님은 이미 친구 목록에 있습니다.`); return; }
    const nf = { id: 'u' + Date.now(), name, letter: name[0].toUpperCase(), online: false, activity: '오프라인', role: '신규', level: 1, added: true };
    friendsList.push(nf);
    selectedFriendId = nf.id; friendMenuMode = null;
    renderFriends();
    showToast(`${name} 님을 친구 목록에 추가했습니다`);
  });
}

function renderFriendRecordModal(f) {
  const seed = f.id === 'dongjun' ? { k: 34, hs: 12, acc: 41, streak: 5, rounds: 7, wins: 5 } : { k: 0, hs: 0, acc: 0, streak: 0, rounds: 0, wins: 0 };
  dom.modalContent.innerHTML = `
    <div class="modal-eyebrow">CAREER · ${f.name.toUpperCase()}</div>
    <h2 class="modal-title" id="modal-title">전적 보기</h2>
    <p class="modal-lead"><b>${f.name}</b> · 데모 기록</p>
    <div class="stat-grid">
      <div class="stat-cell"><span>킬</span><strong>${seed.k}</strong></div>
      <div class="stat-cell"><span>헤드샷</span><strong>${seed.hs}</strong></div>
      <div class="stat-cell"><span>명중률</span><strong>${seed.acc}<small>%</small></strong></div>
      <div class="stat-cell"><span>최고 연속 킬</span><strong>${seed.streak}</strong></div>
      <div class="stat-cell"><span>완료 라운드</span><strong>${seed.rounds}</strong></div>
      <div class="stat-cell"><span>라운드 승리</span><strong>${seed.wins}</strong></div>
    </div>
    `;
}

function handleFriendAction(action) {
  const f = friendsList.find(x => x.id === selectedFriendId);
  if (!f) return;
  if (action === 'record') {
    openModal();
    renderFriendRecordModal(f);
  } else if (action === 'invite') {
    if (!partyInvites.some(i => i.id === f.id + ':party')) partyInvites.push({ id: f.id + ':party', name: f.name, label: '파티 초대 보냄 · 응답 대기' });
    renderPartyInvites();
    showToast(`${f.name} 님에게 파티 초대를 보냈습니다`);
  } else if (action === 'duel') {
    if (!partyInvites.some(i => i.id === f.id + ':duel')) partyInvites.push({ id: f.id + ':duel', name: f.name, label: '1v1 신청 보냄 · 응답 대기' });
    renderPartyInvites();
    showToast(`${f.name} 님에게 1v1를 신청했습니다`);
  } else if (action === 'add') {
    friendMenuMode = friendMenuMode === 'add' ? null : 'add';
    renderFriendMenu();
    const input = $('friend-add-input');
    if (input && friendMenuMode === 'add') setTimeout(() => input.focus(), 30);
  }
}

function setupFriendsUi() {
  if (!dom.socialRail) return;
  dom.socialRail.dataset.open = 'false';
  renderFriends();
  // never let clicks inside the drawer bubble out to the lobby / outside-click closer
  dom.socialRail.addEventListener('pointerdown', e => e.stopPropagation());
  dom.socialRail.addEventListener('click', e => e.stopPropagation());
  if (dom.friendsTab) dom.friendsTab.addEventListener('click', e => { e.stopPropagation(); setFriendsOpen(!friendsOpen); });
  if (dom.friendsList) dom.friendsList.addEventListener('click', e => {
    e.stopPropagation();
    const row = e.target.closest ? e.target.closest('[data-friend-id]') : null;
    if (!row) return;
    const id = row.dataset.friendId;
    selectedFriendId = selectedFriendId === id ? null : id;
    friendMenuMode = null;
    renderFriends();
  });
  if (dom.friendMenu) dom.friendMenu.addEventListener('click', e => {
    e.stopPropagation();
    const btn = e.target.closest ? e.target.closest('[data-friend-action]') : null;
    if (!btn) return;
    handleFriendAction(btn.dataset.friendAction);
  });
  document.addEventListener('pointerdown', e => {
    if (!friendsOpen || !dom.socialRail) return;
    if (dom.socialRail.contains(e.target)) return;
    if (dom.modal && dom.modal.contains(e.target)) return;   // modal interactions keep the friends drawer open behind the dialog
    if (dom.friendsTab && dom.friendsTab.contains(e.target)) return;
    setFriendsOpen(false);
  });
}

// ---------------------------------------------------------------------------
// UI event bindings
// ---------------------------------------------------------------------------
function setupUi() {
  setupFriendsUi();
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
        showToast('사격장 선택됨');
        return;
      }
      if (mode === 'unrated') {
        openModal();
        renderInfoModal({
          eyebrow: 'MODE 02',
          title: '일반전',
          lead: '준비 중입니다. 현재는 <b>사격장</b>만 플레이할 수 있습니다.',
          items: ['5 대 5 라운드제 · 온라인 매치메이킹 미연결']
        });
        return;
      }
      if (mode === 'custom') {
        openModal();
        renderInfoModal({
          eyebrow: 'MODE 03',
          title: '커스텀 1v1',
          lead: '준비 중입니다. 방 코드·실시간 네트워크 미연결.',
          items: []
        });
      }
    });
  });

  $('btn-resume').addEventListener('click', resumeGame);
  $('btn-pause-settings').addEventListener('click', () => { openModal(); renderSettingsModal(); });
  $('btn-leave').addEventListener('click', leaveToLobby);

  $('modal-close').addEventListener('click', () => closeModal());
  dom.modal.addEventListener('pointerdown', e => { if (e.target === dom.modal) closeModal(); });

  // global first gesture unlocks WebAudio (and starts pending lobby BGM / intro boom)
  // iOS Safari needs resume() inside a real touch/click gesture — listen to all of them.
  const unlockAudio = () => {
    if (!audio) return;
    const fromIntro = state === 'intro';
    audio.unlock().then(() => {
      if (boomPending) flushPendingIntroBoom();
      else if (fromIntro) playIntroBoom();
    });
  };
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
      if (e.code === 'Space' || e.code === 'Enter' || e.code === 'Escape') { e.preventDefault(); skipIntro(); }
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

  // v0.6.2: Valorant-style mouse-wheel weapon cycle — scroll down = next slot, up = previous.
  // Wheel notches are normalised to pixels first (deltaMode 0: ±100/120, deltaMode 1: ±3 lines,
  // deltaMode 2: ±1 page) so the 4px dead-zone ignores trackpad jitter without dropping a real
  // notch; a 130 ms lock-out keeps a fast spin or trackpad flick to a single slot. preventDefault
  // only runs while actually playing, so lobby / modal scrolling is untouched.
  let wheelLockUntil = 0;
  window.addEventListener('wheel', e => {
    if (state !== 'game' || !weapons) return;
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    e.preventDefault(); // block page scroll / pinch-zoom while playing
    if (e.ctrlKey) return; // never turn a pinch-zoom gesture into a weapon swap
    const dy = e.deltaY * (e.deltaMode === 1 ? 33 : (e.deltaMode === 2 ? 100 : 1));
    if (Math.abs(dy) < 4) return;
    const now = performance.now();
    if (now < wheelLockUntil) return;
    wheelLockUntil = now + 130;
    const n = WEAPONS.length;
    const next = (weapons.currentIndex + (dy > 0 ? 1 : -1) + n) % n;
    weapons.switchTo(next);
  }, { passive: false });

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

// v0.7.0: load the 7 local GLB files (6 firearms + Phantom suppressor) with the vendored r160 GLTFLoader
async function loadWeaponGlbs() {
  const loader = new GLTFLoader();
  const out = {};
  await Promise.all(Object.entries(GLB_FILES).map(async ([key, url]) => {
    try {
      out[key] = await loader.loadAsync(url);
    } catch (e) {
      glbLoadErrors.push(key);
      console.warn('[glb] load failed — legacy OBJ fallback will be used for', key, e && e.message ? e.message : e);
    }
  }));
  return out;
}

async function boot() {
  loadSettings();
  applyCrosshair();
  setupViewportGuard();
  setupRenderer();
  setupInput();

  audio = new AudioEngine({ announcerEnabled: settings.announcer });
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
    const [tex, objs, , glbs] = await Promise.all([
      loadWorldTextures(renderer),
      loadAllObjs(),
      audio.preload(),
      loadWeaponGlbs()
    ]);

    const envTex = makeEnvTexture();
    const muzzleTex = makeMuzzleTexture();
    const assets = { tex, objs, envTex, muzzleTex, glbs };
    if (state === 'intro') playIntroBoom();
    flushPendingIntroBoom();

    world = buildWorld(scene, envTex, assets);
    viewScene.environment = envTex;
    fx = new FxManager(scene);
    minimap = new Minimap(dom.minimapCanvas, world);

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
          recoilPoolPitch = Math.min(0.22, recoilPoolPitch + up * 0.86);
          recoilPoolYaw = clamp(recoilPoolYaw + side * 0.72, -0.07, 0.07);
        },
        onShot: (w) => { if (w.type !== 'melee' && w.type !== 'spike') stats.shots++; },
        onBotHit: handleBotHit,
        onFootstep: handleFootstep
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
    dom.intro.classList.add('phase2', 'error');
    dom.intro.classList.remove('run');
  }

  lastFrame = performance.now();
  requestAnimationFrame(frame);
}

// ---------------------------------------------------------------------------
// Main loop
// ---------------------------------------------------------------------------
function frame(now) {
  requestAnimationFrame(frame);
  // v0.6.1: last line of defence — if the container changed size behind iOS Safari's back
  // (rotation, fullscreen, address bar), re-fit the buffer before drawing this frame.
  if (renderer && (viewportStale() || viewportShellStale())) onResize();
  let rawDt = (now - lastFrame) / 1000;
  lastFrame = now;
  if (!isFinite(rawDt) || rawDt <= 0) rawDt = 1 / 60;
  const uiDt = Math.min(rawDt, 0.25);       // loading/fade run on wall-clock time
  const dt = Math.min(rawDt, 0.05);         // physics/gameplay stay stable on slow frames
  const time = now / 1000;

  if (state === 'game') {
    if (!simFrozen) updateGame(dt, time);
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
      spread: weapons ? { visualDeg: weapons.spreadVisual, targetDeg: weapons.spreadTarget, px: weapons.getSpreadPx(), bloom: weapons.bloom, cssSpread: dom.crosshair.style.getPropertyValue('--ch-spread') } : null,
      fire: weapons ? { cooldown: weapons.fireCooldown, shots: weapons.shotsFired, shotLog: [...weapons.shotLog], burst: weapons.burstRemaining } : null,
      aim: weapons ? { aiming: weapons.aiming, adsT: weapons.adsT } : null,
      footstep: weapons ? {
        played: footstepsPlayed, silent: footstepsSilent, lastClip: lastFootstepClip, triggers: weapons.footstepTriggers,
        lastPhase: lastFootstepPhase, bobPhase: weapons.bobPhase, bobWeight: weapons.bobWeight,
        walking: playerWalking, crouching: playerCrouching
      } : null,
      friends: { open: friendsOpen, selected: selectedFriendId, count: friendsList.length, invites: partyInvites.length },
      minimap: !!minimap,
      touch: touch ? {
        enabled: touch.enabled, moving: touch.state.moving, x: touch.state.x, y: touch.state.y, mag: touch.state.mag,
        walk: touch.state.walk, crouch: touch.state.crouch, firePointers: touch.firePointers.size, aimPointers: touch.aimPointers.size
      } : null,
      subtitle: dom.subtitle.textContent,
      announcerEnabled: audio ? audio.announcerEnabled : false,
      announcer: audio ? {
        enabled: audio.announcerEnabled,
        buffered: ANNOUNCER_CUES.filter(c => audio.buffers.has(c.file)).length,
        current: audio.currentCue ? audio.currentCue.def.id : null,
        queued: audio.cueQueue.map(q => q.def.id),
        speaking: !!(audio.currentCue && audio.currentCue.source)
      } : null,
      loading: { active: state === 'loading', progress: loadT },
      glb: weapons ? weapons.glbInfo() : null,
      glbLoadErrors: [...glbLoadErrors],
      intro: { boomPlayed: introBoomPlayed, boomPending, phase2: dom.intro.classList.contains('phase2') },
      audioState: audio && audio.ctx ? audio.ctx.state : null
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
  // v0.7.0 QA hook: freeze the intro on a specific stage ('logo' | 'rating') for screenshots
  introPhase(phase = 'logo') {
    introTimers.forEach(clearTimeout); introTimers = [];
    state = 'intro'; introDone = false; introBoomPlayed = false; boomPending = false; boomPendingForce = false;
    dom.lobby.classList.add('hidden');
    dom.loading.classList.add('hidden');
    dom.intro.classList.remove('hidden', 'fade-out', 'error', 'phase2');
    void dom.intro.offsetWidth;
    dom.intro.classList.add('run');
    if (phase === 'rating') dom.intro.classList.add('phase2');
    return state;
  },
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
  setAnnouncerEnabled(v) { settings.announcer = !!v; audio.setAnnouncerEnabled(settings.announcer); saveSettings(); },
  openCareer: () => { openModal(); renderCareerModal(); },
  openCollection: () => { openModal(); renderCollectionModal(); },
  setStateForTest(s) { state = s; },
  setTimeForTest(sec) { if (round.active && !spike.planted) round.time = sec; },
  // v0.6 QA helpers
  setFriendsOpen(open) { setFriendsOpen(open); },
  clickFriend(id) { const before = selectedFriendId; selectedFriendId = selectedFriendId === id ? null : id; friendMenuMode = null; renderFriends(); return { before, after: selectedFriendId, open: friendsOpen }; },
  friendAction(action) { handleFriendAction(action); },
  setWalking(w) { playerWalking = !!w; },
  getFriendsState() { return { open: friendsOpen, selected: selectedFriendId, people: friendsList.map(f => ({ id: f.id, name: f.name, online: f.online })), invites: partyInvites.map(i => i.label) }; },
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
  freeze(v) { simFrozen = !!v; },
  // v0.6.1 QA: viewport / canvas sizing snapshot + manual re-fit
  viewport() {
    const v = getViewportSize();
    renderer.getSize(sizeTmp);
    return {
      w: v.w, h: v.h, sizeW: sizeTmp.x, sizeH: sizeTmp.y, dpr: renderer.getPixelRatio(),
      bufferW: dom.canvas.width, bufferH: dom.canvas.height,
      cssW: dom.canvas.clientWidth, cssH: dom.canvas.clientHeight,
      rectW: dom.canvas.getBoundingClientRect().width, rectH: dom.canvas.getBoundingClientRect().height,
      inlineW: dom.canvas.style.width, inlineH: dom.canvas.style.height,
      aspect: camera.aspect, viewAspect: viewCamera.aspect,
      appRect: (() => { const r = dom.app.getBoundingClientRect(); return { left: Math.round(r.left), top: Math.round(r.top), width: Math.round(r.width), height: Math.round(r.height) }; })(),
      pinned: dom.app.classList.contains('vv-pinned'),
      vv: window.visualViewport ? { offsetLeft: Math.round(window.visualViewport.offsetLeft), offsetTop: Math.round(window.visualViewport.offsetTop), width: Math.round(window.visualViewport.width), height: Math.round(window.visualViewport.height) } : null,
      innerW: window.innerWidth, innerH: window.innerHeight,
      safe: { t: getComputedStyle(document.documentElement).getPropertyValue('--safe-t').trim(), r: getComputedStyle(document.documentElement).getPropertyValue('--safe-r').trim(), b: getComputedStyle(document.documentElement).getPropertyValue('--safe-b').trim(), l: getComputedStyle(document.documentElement).getPropertyValue('--safe-l').trim() },
      fsAssist: fsAssistOn,
      isIosSafari: IS_IOS_SAFARI
    };
  },
  resizeNow: onResize,
  viewportSync: () => { onResize(); return window.__PZ.viewport(); },
  get webs() { return { weapons, bots, spike, world, audio, camera, touch }; }
};

boot();
