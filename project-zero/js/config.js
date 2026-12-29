// Project Zero — weapon tuning, viewmodel poses, armour tiers.
// Values follow the v2 balance sheet in the brief exactly.

export const WEAPONS = [
  {
    id: 'vandal', n: 1, name: 'VANDAL', kr: '밴달', cls: '소총', price: 2900,
    mode: '자동', type: 'rifle', rps: 9.75, adsRps: 8.8, adsZoom: 1.25,
    mag: 25, reserve: 50, reload: 2.5, equip: 0.9, move: 5.4,
    pen: 2, penRetention: 0.65, suppressed: false, sfx: 'gun_vandal',
    bands: [{ max: Infinity, head: 160, body: 40, legs: 34 }],
    stats: { damage: 40, fire: '9.75 /s', pen: '중형 관통' },
    spread: { base: 0.10, adsBase: 0.035, walk: 0.26, run: 1.15, air: 2.1, bloom: 0.62, adsMul: 0.32, recovery: 3.4 },
    model: {
      body: 'v6_vandal_body', trim: 'v6_vandal_trim',
      glove: 'rifle_right', gloveLeft: 'rifle_left', scale: 1.15, mountScale: [1.15, 1.15, 0.80],
      hip: [0.195, -0.170, -0.56], hipRot: [0.015, -0.075, -0.035],
      ads: [0.0, -0.0705, -0.64], adsRot: [0, 0, 0],
      muzzle: [0.0, 0.024, -0.690], eject: [0.037, 0.025, -0.088],
      glb: { key: 'vandal', length: 0.86, anchor: [-0.02, -0.12, 0], anchorAt: [0, -0.085, -0.02], muzzle: [3.817, 0.660, 0], eject: [0.80, 0.55, 0.10], sightY: 0.86 }
    }
  },
  {
    id: 'phantom', n: 2, name: 'PHANTOM', kr: '팬텀', cls: '소총', price: 2900,
    mode: '자동', type: 'rifle', rps: 11, adsRps: 9.9, adsZoom: 1.25,
    mag: 30, reserve: 60, reload: 2.5, equip: 0.9, move: 5.4,
    pen: 2, penRetention: 0.65, suppressed: true, sfx: 'gun_phantom',
    bands: [
      { max: 20, head: 156, body: 39, legs: 33 },
      { max: Infinity, head: 140, body: 35, legs: 29 }
    ],
    stats: { damage: 39, fire: '11 /s', pen: '중형 관통 · 소음기' },
    spread: { base: 0.10, adsBase: 0.03, walk: 0.24, run: 1.05, air: 1.95, bloom: 0.56, adsMul: 0.32, recovery: 3.6 },
    model: {
      body: 'v6_phantom_body', trim: 'v6_phantom_trim',
      glove: 'rifle_right', gloveLeft: 'rifle_left', scale: 1.0, mountScale: [1.15, 1.15, 0.78],
      hip: [0.20, -0.172, -0.56], hipRot: [0.015, -0.07, -0.032],
      ads: [0.0, -0.098, -0.64], adsRot: [0, 0, 0],
      muzzle: [0.0, 0.030, -0.860], eject: [0.036, 0.025, -0.094],
      glb: { key: 'phantom', length: 0.86, anchor: [-0.22, -0.10, 0], anchorAt: [0, -0.085, -0.02], muzzle: [3.609, 0.640, 0], eject: [0.15, 0.62, 0.12], sightY: 1.00, silencer: { key: 'phantomSilencer', rel: 0.60, overlap: 0.08 } }
    }
  },
  {
    id: 'operator', n: 3, name: 'OPERATOR', kr: '오퍼레이터', cls: '저격소총', price: 4700,
    mode: '단발', type: 'sniper', rps: 0.6, adsRps: 0.6, adsZoom: 2.5,
    mag: 5, reserve: 10, reload: 3.7, equip: 1.15, move: 5.13,
    pen: 3, penRetention: 0.8, suppressed: false, sfx: 'gun_operator',
    bands: [{ max: Infinity, head: 255, body: 150, legs: 120 }],
    stats: { damage: 150, fire: '0.6 /s', pen: '2.5x 스코프' },
    spread: { base: 1.15, adsBase: 0.015, walk: 0.55, run: 2.2, air: 3.6, bloom: 1.6, adsMul: 0.08, recovery: 2.6 },
    model: {
      body: 'v6_operator_body', trim: 'v6_operator_trim',
      glove: 'rifle_right', gloveLeft: 'rifle_left', scale: 1.0, mountScale: [1.15, 1.15, 0.76],
      hip: [0.205, -0.170, -0.58], hipRot: [0.015, -0.07, -0.032],
      ads: [0.0, -0.039, -0.64], adsRot: [0, 0, 0],
      muzzle: [0.0, 0.026, -0.880], eject: [0.035, 0.023, -0.045],
      glb: { key: 'operator', length: 1.10, anchor: [0.00, -0.14, 0], anchorAt: [0, -0.085, -0.02], muzzle: [5.311, 0.403, 0], eject: [0.55, 0.42, 0.14], sightY: 0.675 }
    }
  },
  {
    id: 'classic', n: 4, name: 'CLASSIC', kr: '클래식', cls: '권총', price: 0,
    mode: '단발 · 3점사', type: 'pistol', rps: 6.75, adsRps: 6.75, adsZoom: 1.15,
    mag: 12, reserve: 36, reload: 1.75, equip: 0.75, move: 5.73,
    pen: 0, penRetention: 1, suppressed: false, sfx: 'gun_classic', altBurst: 3,
    bands: [
      { max: 30, head: 78, body: 26, legs: 22 },
      { max: Infinity, head: 66, body: 22, legs: 18 }
    ],
    stats: { damage: 26, fire: '6.75 /s', pen: '우클릭 3점사' },
    spread: { base: 0.22, adsBase: 0.08, walk: 0.42, run: 1.5, air: 2.4, bloom: 0.9, adsMul: 0.45, recovery: 3.8 },
    model: {
      body: 'v6_classic_body', trim: 'v6_classic_trim',
      glove: 'pistol', scale: 1.25, mountScale: [1.25, 1.25, 1.25],
      hip: [0.165, -0.150, -0.50], hipRot: [0.02, -0.05, 0.02],
      ads: [0.0, -0.0528, -0.52], adsRot: [0, 0, 0],
      muzzle: [0.0, 0.100, -0.210], eject: [0.019, 0.100, -0.026],
      glb: { key: 'classic', length: 0.25, anchor: [-0.08, -0.15, 0], anchorAt: [0, -0.085, -0.02], muzzle: [1.505, 0.600, 0], eject: [0.35, 0.72, 0.12], sightY: 0.867 }
    }
  },
  {
    id: 'sheriff', n: 5, name: 'SHERIFF', kr: '셰리프', cls: '권총', price: 800,
    mode: '단발', type: 'pistol', rps: 4.0, adsRps: 4.0, adsZoom: 1.15,
    mag: 6, reserve: 24, reload: 2.25, equip: 0.8, move: 5.4,
    pen: 1, penRetention: 0.55, suppressed: false, sfx: 'gun_sheriff',
    bands: [
      { max: 30, head: 159, body: 55, legs: 46 },
      { max: Infinity, head: 145, body: 50, legs: 42 }
    ],
    stats: { damage: 55, fire: '4.0 /s', pen: '약한 관통' },
    spread: { base: 0.55, adsBase: 0.14, walk: 0.6, run: 1.9, air: 2.8, bloom: 1.3, adsMul: 0.42, recovery: 3.0 },
    model: {
      body: 'v6_sheriff_body', trim: 'v6_sheriff_trim',
      glove: 'pistol', scale: 1.2, mountScale: [1.2, 1.2, 1.1],
      hip: [0.170, -0.148, -0.50], hipRot: [0.02, -0.05, 0.02],
      ads: [0.0, -0.0379, -0.52], adsRot: [0, 0, 0],
      muzzle: [0.0, 0.084, -0.345], eject: [0.020, 0.060, -0.022],
      glb: { key: 'sheriff', length: 0.31, anchor: [0.02, -0.14, 0], anchorAt: [0, -0.085, -0.02], muzzle: [1.772, 0.444, 0], eject: [0.42, 0.42, 0.10], sightY: 0.647 }
    }
  },
  {
    id: 'knife', n: 6, name: 'KNIFE', kr: '나이프', cls: '근접', price: 0,
    mode: '근접', type: 'melee', rps: 6.75, adsRps: 6.75, adsZoom: 1,
    mag: 0, reserve: 0, reload: 0, equip: 0.6, move: 6.75,
    pen: 0, penRetention: 1, suppressed: true, sfx: null,
    light: 50, heavy: 75, backstab: 2, heavyCooldown: 1.0,
    bands: [{ max: Infinity, head: 50, body: 50, legs: 50 }],
    stats: { damage: '좌 50 / 우 75', fire: '백스탭 2배', pen: '근접' },
    spread: { base: 0, adsBase: 0, walk: 0, run: 0, air: 0, bloom: 0, adsMul: 1, recovery: 4 },
    model: {
      body: 'knife_blade', trim: 'knife_handle', glove: 'knife', scale: 1.38, mountScale: [1.38, 1.38, 1.38],
      hip: [0.20, -0.165, -0.47], hipRot: [0.12, 0.34, -0.34],
      ads: [0.20, -0.17, -0.46], adsRot: [0.12, 0.34, -0.34],
      muzzle: [0, 0, -0.45], eject: [0, 0, 0],
      glb: { key: 'knife', length: 0.40, anchor: [0.00, -0.02, 0], anchorAt: [0, -0.085, 0.02], muzzle: [0.955, 0.004, 0], eject: null, sightY: 0.10 }
    }
  },
  {
    id: 'spike', n: 7, name: 'SPIKE', kr: '스파이크', cls: '폭발물', price: 0,
    mode: '설치', type: 'spike', rps: 1, adsRps: 1, adsZoom: 1,
    mag: 0, reserve: 0, reload: 0, equip: 0.65, move: 5.73,
    pen: 0, penRetention: 1, suppressed: true, sfx: null,
    bands: [{ max: Infinity, head: 0, body: 0, legs: 0 }],
    stats: { damage: '—', fire: '설치 4.0초', pen: '폭발 45초' },
    model: {
      scale: 1,
      hip: [0.185, -0.22, -0.62], hipRot: [0.08, 0.2, 0.02],
      ads: [0.185, -0.22, -0.62], adsRot: [0.08, 0.2, 0.02],
      muzzle: [0, 0, -0.5], eject: [0, 0, 0]
    }
  }
];

export const ARMOR_TIERS = {
  none: { key: 'none', label: '무갑', armor: 0, accent: 0xffb347, body: 0x4b545d, plate: 0x8f8575 },
  light: { key: 'light', label: '경갑', armor: 25, accent: 0x38e1b8, body: 0x434d57, plate: 0xab9674 },
  medium: { key: 'medium', label: '중갑', armor: 50, accent: 0xff4655, body: 0x35404a, plate: 0x8d8579 }
};

export const BOT_ROSTER = [
  { id: 'D-01', x: -7.4, z: -10.1, tier: 'none', speed: 0.95, range: 1.25 },
  { id: 'D-02', x: -4.8, z: -9.7, tier: 'light', speed: 0.7, range: 1.0 },
  { id: 'D-03', x: 0.0, z: -13.3, tier: 'medium', speed: 0.55, range: 1.6 },
  { id: 'D-04', x: 4.8, z: -9.7, tier: 'light', speed: 0.8, range: 1.0 },
  { id: 'D-05', x: 7.4, z: -10.1, tier: 'medium', speed: 0.65, range: 1.25 }
];

// Site circles on the range floor.
export const SITES = [
  { id: 'A', x: -10.2, z: -10.2, radius: 3.35, color: 0xff4655 },
  { id: 'B', x: 10.2, z: -10.2, radius: 3.35, color: 0x38e1b8 }
];

export const SPAWN = { x: 2.0, z: 14.15, y: 0, yaw: 0, pitch: -0.015 };
export const ROUND_TIME = 100;
export const PLANT_TIME = 4.0;
export const BOMB_TIME = 45.0;
export const DEFUSE_TIME = 7.0;
export const DEFUSE_CHECKPOINT = 3.5;
export const ROUND_RESET_DELAY = 5.5;

// v0.7.2: the TTS announcer voice is OFF by default (subtitles + SFX stay on).
// audio/announcer/*.mp3 slots stay in place so recorded lines can replace them 1:1 later.
export const ANNOUNCER_DEFAULT_ENABLED = false;

export const CROSSHAIRS = [
  { id: 'cross', label: '크로스', gap: 6, len: 9, thick: 2, dot: false, color: '#ECE8E1' },
  { id: 'tight', label: '타이트', gap: 3, len: 7, thick: 2, dot: true, color: '#ECE8E1' },
  { id: 'mint', label: '민트 크로스', gap: 6, len: 9, thick: 2, dot: false, color: '#38E1B8' },
  { id: 'dot', label: '도트', gap: 0, len: 0, thick: 0, dot: true, color: '#FF4655' }
];
