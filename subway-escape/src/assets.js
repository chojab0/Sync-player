import * as THREE from 'three';

export const IS_FILE = typeof location !== 'undefined' && location.protocol === 'file:';
export const EMBED = (typeof window !== 'undefined' && window.__SE_EMBEDDED__) || null;

/** Resolve an asset relative path (e.g. "assets/sounds/jump.mp3"). On file:// with embedded pack, returns data URI. */
export function assetUrl(rel) {
  if (IS_FILE && EMBED && EMBED.files && EMBED.files[rel]) return EMBED.files[rel];
  return './' + rel;
}

export const PBR_KEYS = [
  'concourse_floor', 'platform_wall', 'wall_white_tiles', 'restroom_tiles', 'tactile_tiles',
  'ceiling', 'concrete_wall', 'metal_plate', 'rust_metal', 'shutter', 'seat_fabric',
  'moquette', 'tunnel_wet',
];

export const IMG_KEYS = ['vending_red', 'vending_blue', 'poster_platform', 'poster_train', 'poster_lasttrain'];

export const SOUND_KEYS = [
  'footsteps', 'footsteps_alt', 'jump', 'land', 'train_door', 'chime', 'vending_drop', 'vend_coin', 'vend_coins',
  'breath_heavy', 'breath_panic', 'breath_heavy2', 'monster_breath', 'heartbeat', 'metal_creak', 'metal_creak2',
  'metal_scrape', 'thud_knock', 'thud_low', 'pipe_thud', 'flicker', 'flicker_on', 'fluorescent_hum',
  'metal_bang', 'door_bang', 'gate_hit', 'bang_echo', 'power_cut', 'power_down', 'switch_click',
  'monster_growl', 'monster_growl2', 'monster_growl3', 'monster_growl_long', 'ambience_station', 'train_arrive',
  'brake', 'jumpscare',
  // real recorded replacements for the old WebAudio synth layers + new phone-booth / minigame sounds
  'train_ride', 'rail_clack', 'wind_night', 'ui_beep', 'ui_click', 'booth_door', 'heart_thump', 'breath_gasp',
  // real analog wall-clock tick-tock (intro text ticking, "띡띡띡띡..")
  'clock_tick',
  // escape ending: real Japanese pedestrian-crossing signal (piyo-piyo) + Tokyo street ambience mix
  'ending_crossing',
  // 3D clown monster: real recorded laughs (Freesound CC0), chase tension loop (music + heartbeat), low sting
  'laugh1', 'laugh2', 'laugh3', 'chase_loop', 'chase_sting',
];

/* Monster voice lines — real neural-TTS recordings in 3 languages (v_{lang}_{key}.mp3) */
export const VOICE_LANGS = ['ko', 'ja', 'en'];
export const VOICE_LINE_KEYS = [
  'chase1', 'chase2', 'chase3', 'chase4', 'chase5', 'chase6',
  'hide', 'vend', 'flash', 'train', 'search', 'blocked',
];
for (const _l of VOICE_LANGS) for (const _k of VOICE_LINE_KEYS) SOUND_KEYS.push(`v_${_l}_${_k}`);

/* ------------------------------------------------------------------ */
/* Procedural fallback texture generators (guarantee: never pink/black) */
/* ------------------------------------------------------------------ */
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const FALLBACK_STYLES = {
  concourse_floor: { base: [128, 128, 124], style: 'tile', grout: [72, 72, 70], tile: 4, rough: 0.82 },
  platform_wall: { base: [150, 150, 146], style: 'tile', grout: [90, 90, 88], tile: 3, rough: 0.86 },
  wall_white_tiles: { base: [210, 210, 205], style: 'tile', grout: [120, 122, 120], tile: 3, rough: 0.55 },
  restroom_tiles: { base: [140, 102, 90], style: 'tile', grout: [64, 48, 44], tile: 4, rough: 0.6 },
  tactile_tiles: { base: [205, 168, 40], style: 'stud', grout: [110, 92, 30], tile: 3, rough: 0.75 },
  ceiling: { base: [190, 190, 184], style: 'concrete', grout: [150, 150, 146], tile: 2, rough: 0.9 },
  concrete_wall: { base: [128, 128, 122], style: 'concrete', grout: [80, 80, 76], tile: 2, rough: 0.92 },
  metal_plate: { base: [165, 170, 174], style: 'metal', grout: [120, 124, 128], tile: 3, rough: 0.45 },
  rust_metal: { base: [132, 92, 62], style: 'concrete', grout: [70, 48, 32], tile: 2, rough: 0.8 },
  shutter: { base: [150, 154, 156], style: 'metal', grout: [100, 104, 106], tile: 2, rough: 0.55 },
  seat_fabric: { base: [48, 122, 82], style: 'fabric', grout: [30, 80, 54], tile: 4, rough: 0.92 },
  moquette: { base: [128, 128, 130], style: 'fabric', grout: [80, 80, 84], tile: 4, rough: 0.93 },
  tunnel_wet: { base: [70, 76, 72], style: 'concrete', grout: [40, 46, 42], tile: 2, rough: 0.55 },
};

function makeFallbackMaps(key) {
  const cfg = FALLBACK_STYLES[key] || { base: [128, 128, 128], style: 'concrete', grout: [80, 80, 80], tile: 2, rough: 0.8 };
  const size = 256;
  const rnd = mulberry32(key.split('').reduce((a, c) => a + c.charCodeAt(0), 7));
  const hMap = new Float32Array(size * size);
  const makeCanvas = (draw) => {
    const c = document.createElement('canvas'); c.width = c.height = size;
    const ctx = c.getContext('2d'); draw(ctx, c); return c;
  };
  let diff, rough, nor;
  if (cfg.style === 'tile' || cfg.style === 'stud') {
    const n = cfg.tile;
    const diffC = makeCanvas((ctx) => {
      ctx.fillStyle = `rgb(${cfg.grout.join(',')})`; ctx.fillRect(0, 0, size, size);
      const cell = size / n;
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const v = (rnd() - 0.5) * 16;
        ctx.fillStyle = `rgb(${cfg.base.map((c) => Math.max(0, Math.min(255, c + v))).join(',')})`;
        ctx.fillRect(x * cell + 2, y * cell + 2, cell - 4, cell - 4);
        if (cfg.style === 'stud') {
          for (let sy = 0; sy < 4; sy++) for (let sx = 0; sx < 4; sx++) {
            ctx.fillStyle = 'rgba(255,255,255,0.25)';
            ctx.beginPath();
            ctx.arc(x * cell + cell * (0.25 + sx * 0.17), y * cell + cell * (0.25 + sy * 0.17), cell * 0.045, 0, 6.3);
            ctx.fill();
          }
        }
      }
      // grime
      for (let i = 0; i < 500; i++) {
        ctx.fillStyle = `rgba(0,0,0,${rnd() * 0.06})`;
        ctx.fillRect(rnd() * size, rnd() * size, rnd() * 20, rnd() * 20);
      }
    });
    diff = diffC;
    rough = makeCanvas((ctx) => {
      ctx.fillStyle = `rgb(${Math.round(cfg.rough * 255)},${Math.round(cfg.rough * 255)},${Math.round(cfg.rough * 255)})`;
      ctx.fillRect(0, 0, size, size);
      const cell = size / n;
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const v = cfg.rough + (rnd() - 0.5) * 0.15; const g = Math.round(Math.max(0, Math.min(1, v)) * 255);
        ctx.fillStyle = `rgb(${g},${g},${g})`;
        ctx.fillRect(x * cell + 3, y * cell + 3, cell - 6, cell - 6);
        hMap[(y * cell + cell / 2) * size + (x * cell + cell / 2)] = 1;
      }
    });
    // height: tiles raised
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const fx = (x % (size / n)) / (size / n), fy = (y % (size / n)) / (size / n);
      const edge = Math.min(fx, 1 - fx, fy, 1 - fy);
      hMap[y * size + x] = edge > 0.04 ? 0.8 + rnd() * 0.15 : 0.2;
    }
    nor = makeCanvas((ctx) => {
      const img = ctx.createImageData(size, size);
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
        const l = hMap[y * size + ((x - 1 + size) % size)], r = hMap[y * size + ((x + 1) % size)];
        const u = hMap[((y - 1 + size) % size) * size + x], d = hMap[((y + 1) % size) * size + x];
        const nx = (l - r) * 2.2, ny = (u - d) * 2.2, nz = 1;
        const len = Math.hypot(nx, ny, nz);
        const idx = (y * size + x) * 4;
        img.data[idx] = Math.round((nx / len * 0.5 + 0.5) * 255);
        img.data[idx + 1] = Math.round((ny / len * 0.5 + 0.5) * 255);
        img.data[idx + 2] = Math.round((nz / len * 0.5 + 0.5) * 255);
        img.data[idx + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
    });
  } else if (cfg.style === 'metal' || cfg.style === 'fabric') {
    diff = makeCanvas((ctx, cv) => {
      ctx.fillStyle = `rgb(${cfg.base.join(',')})`; ctx.fillRect(0, 0, size, size);
      for (let i = 0; i < (cfg.style === 'metal' ? 900 : 3000); i++) {
        const a = rnd() * (cfg.style === 'metal' ? 0.1 : 0.16);
        ctx.fillStyle = (rnd() > 0.5 ? 'rgba(255,255,255,' : 'rgba(0,0,0,') + a + ')';
        if (cfg.style === 'metal') ctx.fillRect(0, rnd() * size, size, 1 + rnd() * 1.5);
        else ctx.fillRect(rnd() * size, rnd() * size, 2 + rnd() * 5, 1 + rnd() * 3);
      }
    });
    rough = makeCanvas((ctx) => {
      ctx.fillStyle = `rgb(${Math.round(cfg.rough * 255)},${Math.round(cfg.rough * 255)},${Math.round(cfg.rough * 255)})`;
      ctx.fillRect(0, 0, size, size);
      for (let i = 0; i < 1200; i++) {
        const g = Math.round(Math.max(0, Math.min(1, cfg.rough + (rnd() - 0.5) * 0.25)) * 255);
        ctx.fillStyle = `rgb(${g},${g},${g})`; ctx.fillRect(rnd() * size, rnd() * size, 3, 1);
      }
    });
    nor = makeCanvas((ctx) => {
      ctx.fillStyle = 'rgb(128,128,255)'; ctx.fillRect(0, 0, size, size);
      for (let i = 0; i < 900; i++) {
        const g = 128 + Math.round((rnd() - 0.5) * 60);
        ctx.fillStyle = `rgb(${g},${g},255)`;
        if (cfg.style === 'metal') ctx.fillRect(0, rnd() * size, size, 1);
        else ctx.fillRect(rnd() * size, rnd() * size, 4, 2);
      }
    });
  } else {
    // concrete / ceiling
    diff = makeCanvas((ctx) => {
      ctx.fillStyle = `rgb(${cfg.base.join(',')})`; ctx.fillRect(0, 0, size, size);
      for (let i = 0; i < 9000; i++) {
        const v = rnd() > 0.5 ? 255 : 0; const a = rnd() * 0.07;
        ctx.fillStyle = `rgba(${v},${v},${v},${a})`;
        const s = 1 + rnd() * 14; ctx.fillRect(rnd() * size, rnd() * size, s, s);
      }
      for (let i = 0; i < 26; i++) {
        ctx.strokeStyle = `rgba(0,0,0,${0.05 + rnd() * 0.08})`; ctx.lineWidth = 1 + rnd() * 2;
        ctx.beginPath(); const x = rnd() * size, y = rnd() * size;
        ctx.moveTo(x, y); ctx.lineTo(x + (rnd() - 0.5) * 60, y + rnd() * 90); ctx.stroke();
      }
    });
    rough = makeCanvas((ctx) => {
      ctx.fillStyle = `rgb(${Math.round(cfg.rough * 255)},${Math.round(cfg.rough * 255)},${Math.round(cfg.rough * 255)})`;
      ctx.fillRect(0, 0, size, size);
      for (let i = 0; i < 4000; i++) {
        const g = Math.round(Math.max(0, Math.min(1, cfg.rough + (rnd() - 0.5) * 0.3)) * 255);
        ctx.fillStyle = `rgb(${g},${g},${g})`; ctx.fillRect(rnd() * size, rnd() * size, 3 + rnd() * 6, 3 + rnd() * 6);
      }
    });
    for (let i = 0; i < size * size; i++) hMap[i] = rnd();
    // smooth height
    const sm = new Float32Array(size * size);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      let s = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) s += hMap[((y + dy + size) % size) * size + ((x + dx + size) % size)];
      sm[y * size + x] = s / 9;
    }
    nor = makeCanvas((ctx) => {
      const img = ctx.createImageData(size, size);
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
        const l = sm[y * size + ((x - 1 + size) % size)], r = sm[y * size + ((x + 1) % size)];
        const u = sm[((y - 1 + size) % size) * size + x], d = sm[((y + 1) % size) * size + x];
        const nx = (l - r) * 6, ny = (u - d) * 6, nz = 1; const len = Math.hypot(nx, ny, nz);
        const idx = (y * size + x) * 4;
        img.data[idx] = Math.round((nx / len * 0.5 + 0.5) * 255);
        img.data[idx + 1] = Math.round((ny / len * 0.5 + 0.5) * 255);
        img.data[idx + 2] = Math.round((nz / len * 0.5 + 0.5) * 255);
        img.data[idx + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
    });
  }
  return { diff, nor, rough };
}

function makeFallbackSingle(key) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 768;
  const ctx = c.getContext('2d');
  if (key.startsWith('vending')) {
    const blue = key === 'vending_blue';
    ctx.fillStyle = blue ? '#1c3f9e' : '#c21b1b'; ctx.fillRect(0, 0, 512, 768);
    ctx.fillStyle = '#f2f4f8'; ctx.fillRect(46, 44, 420, 300);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) {
      ctx.fillStyle = ['#d22', '#2a6', '#29c', '#e90', '#333', '#6ac'][Math.floor(Math.random() * 6)];
      ctx.fillRect(58 + i * 33, 80 + r * 86, 24, 62);
    }
    ctx.fillStyle = '#1b1d24'; ctx.fillRect(46, 520, 420, 110);
    ctx.fillStyle = '#e8e8ee'; ctx.font = 'bold 34px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('DRINK  つめた〜い', 256, 400);
  } else {
    const g = ctx.createLinearGradient(0, 0, 0, 768);
    g.addColorStop(0, '#1b2733'); g.addColorStop(0.55, '#0e141b'); g.addColorStop(1, '#05070a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 512, 768);
    ctx.strokeStyle = '#3c4d5e'; ctx.lineWidth = 3;
    for (let i = 0; i < 24; i++) { ctx.beginPath(); ctx.moveTo(0, 180 + i * 22); ctx.lineTo(512, 220 + i * 22); ctx.stroke(); }
    ctx.fillStyle = '#f0f0ea'; ctx.font = 'bold 46px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(key === 'poster_platform' ? '아오바역 青葉駅' : key === 'poster_train' ? '地下鉄の安全' : '終電 LAST TRAIN', 256, 640);
  }
  return c;
}

/* ------------------------------------------------------------------ */
export class TextureBank {
  constructor(renderer) {
    this.renderer = renderer;
    this.maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    this.tex = {}; // key -> {diff, nor, rough}
    this.single = {}; // key -> THREE.Texture
    this.loaded = 0;
    this.total = PBR_KEYS.length * 3 + IMG_KEYS.length;
    this.failed = [];
    this._pending = [];
  }

  _configure(t, srgb) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = this.maxAniso;
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    t.needsUpdate = true;
  }

  init(onProgress) {
    const loader = new THREE.TextureLoader();
    const jobs = [];
    for (const key of PBR_KEYS) {
      const fb = makeFallbackMaps(key);
      const entry = {};
      for (const suffix of ['diff', 'nor', 'rough']) {
        const t = new THREE.CanvasTexture(fb[suffix]);
        this._configure(t, suffix === 'diff');
        entry[suffix] = t;
        const url = assetUrl(`assets/textures/${key}_${suffix}.jpg`);
        jobs.push(new Promise((resolve) => {
          loader.load(url, (imgTex) => {
            t.image = imgTex.image;
            t.needsUpdate = true;
            this.loaded++; onProgress && onProgress(this.loaded, this.total);
            resolve(true);
          }, undefined, () => {
            this.failed.push(`${key}_${suffix}`);
            this.loaded++; onProgress && onProgress(this.loaded, this.total);
            resolve(false);
          });
        }));
      }
      this.tex[key] = entry;
    }
    for (const key of IMG_KEYS) {
      const fbCanvas = makeFallbackSingle(key);
      const t = new THREE.CanvasTexture(fbCanvas);
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = this.maxAniso; t.needsUpdate = true;
      this.single[key] = t;
      const url = assetUrl(`assets/img/${key}.jpg`);
      jobs.push(new Promise((resolve) => {
        loader.load(url, (imgTex) => {
          t.image = imgTex.image;
          t.needsUpdate = true;
          this.loaded++; onProgress && onProgress(this.loaded, this.total);
          resolve(true);
        }, undefined, () => {
          this.failed.push(key);
          this.loaded++; onProgress && onProgress(this.loaded, this.total);
          resolve(false);
        });
      }));
    }
    return Promise.all(jobs);
  }
}
