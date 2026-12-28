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
    model: {
      body: 'rifle_vandal_body', trim: 'rifle_vandal_trim',
      hands: ['hand_rifle_left', 'hand_rifle_right'], scale: 0.95,
      hip: [0.225, -0.19, -0.68], hipRot: [0.012, -0.075, -0.04],
      ads: [0.0, -0.128, -0.72], adsRot: [0, 0, 0],
      muzzle: [0.0, 0.048, -0.56], eject: [0.05, 0.02, -0.18]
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
    model: {
      body: 'rifle_phantom_body', trim: 'rifle_phantom_trim',
      hands: ['hand_rifle_left', 'hand_rifle_right'], scale: 0.93,
      hip: [0.23, -0.195, -0.68], hipRot: [0.012, -0.07, -0.035],
      ads: [0.0, -0.112, -0.72], adsRot: [0, 0, 0],
      muzzle: [0.0, 0.043, -0.955], eject: [0.05, 0.02, -0.16]
    }
  },
  {
    id: 'operator', n: 3, name: 'OPERATOR', kr: '오퍼레이터', cls: '저격소총', price: 4700,
    mode: '단발', type: 'sniper', rps: 0.6, adsRps: 0.6, adsZoom: 2.5,
    mag: 5, reserve: 10, reload: 3.7, equip: 1.15, move: 5.13,
    pen: 3, penRetention: 0.8, suppressed: false, sfx: 'gun_operator',
    bands: [{ max: Infinity, head: 255, body: 150, legs: 120 }],
    stats: { damage: 150, fire: '0.6 /s', pen: '2.5x 스코프' },
    model: {
      body: 'sniper_operator_body', trim: 'sniper_operator_trim',
      hands: ['hand_rifle_left', 'hand_rifle_right'], scale: 0.95,
      hip: [0.235, -0.19, -0.70], hipRot: [0.012, -0.07, -0.035],
      ads: [0.0, -0.145, -0.72], adsRot: [0, 0, 0],
      muzzle: [0.0, 0.04, -0.97], eject: [0.05, 0.03, -0.16]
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
    model: {
      body: 'pistol_classic_body', trim: 'pistol_classic_trim',
      hands: ['hand_pistol'], scale: 1.24,
      hip: [0.185, -0.17, -0.58], hipRot: [0.02, -0.04, 0.02],
      ads: [0.0, -0.11, -0.6], adsRot: [0, 0, 0],
      muzzle: [0.0, 0.038, -0.25], eject: [0.04, 0.04, -0.05]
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
    model: {
      body: 'revolver_sheriff_body', trim: 'revolver_sheriff_trim',
      hands: ['hand_pistol'], scale: 1.15,
      hip: [0.188, -0.17, -0.58], hipRot: [0.02, -0.04, 0.02],
      ads: [0.0, -0.104, -0.6], adsRot: [0, 0, 0],
      muzzle: [0.0, 0.045, -0.39], eject: [0.04, 0.05, -0.06]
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
    model: {
      body: 'knife_blade', trim: 'knife_handle', hands: ['hand_knife'], scale: 1.38,
      hip: [0.225, -0.21, -0.58], hipRot: [0.12, 0.34, -0.34],
      ads: [0.225, -0.215, -0.57], adsRot: [0.12, 0.34, -0.34],
      muzzle: [0, 0, -0.45], eject: [0, 0, 0]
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

export const CROSSHAIRS = [
  { id: 'cross', label: '크로스', gap: 6, len: 9, thick: 2, dot: false, color: '#ECE8E1' },
  { id: 'tight', label: '타이트', gap: 3, len: 7, thick: 2, dot: true, color: '#ECE8E1' },
  { id: 'mint', label: '민트 크로스', gap: 6, len: 9, thick: 2, dot: false, color: '#38E1B8' },
  { id: 'dot', label: '도트', gap: 0, len: 0, thick: 0, dot: true, color: '#FF4655' }
];
