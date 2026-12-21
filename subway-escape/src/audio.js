import { assetUrl, SOUND_KEYS } from './assets.js';

const SYNTH_CFG = {
  // name: [type, freqA, freqB, dur, volume, noiseMix]
  footsteps: ['noiseThump', 140, 60, 0.11, 0.5],
  footsteps_alt: ['noiseThump', 120, 55, 0.11, 0.5],
  jump: ['sweep', 180, 340, 0.18, 0.25],
  land: ['thump', 110, 45, 0.18, 0.9],
  thud_low: ['thump', 70, 32, 0.35, 1.0],
  thud_knock: ['knock', 90, 45, 0.28, 0.9],
  pipe_thud: ['knock', 130, 70, 0.5, 0.8],
  train_door: ['hiss', 900, 300, 1.2, 0.4],
  chime: ['chime', 660, 880, 1.6, 0.35],
  vending_drop: ['drop', 160, 55, 0.5, 0.9],
  vend_coin: ['chime', 1200, 1500, 0.25, 0.3],
  vend_coins: ['coins', 900, 400, 0.8, 0.5],
  breath_heavy: ['breath', 0.5, 0.0, 1.4, 0.5],
  breath_panic: ['breath', 0.65, 0.0, 1.0, 0.55],
  breath_heavy2: ['breath', 0.5, 0.0, 1.4, 0.5],
  monster_breath: ['breath', 0.22, 0.0, 1.8, 0.6],
  heartbeat: ['heartbeat', 0, 0, 0.9, 0.8],
  metal_creak: ['creak', 320, 180, 1.4, 0.5],
  metal_creak2: ['creak', 420, 220, 1.0, 0.5],
  metal_scrape: ['creak', 700, 260, 1.2, 0.45],
  flicker: ['flicker', 0, 0, 0.9, 0.5],
  flicker_on: ['flicker', 0, 0, 0.7, 0.5],
  fluorescent_hum: ['hum', 100, 0, 2.0, 0.25],
  metal_bang: ['bang', 170, 70, 0.5, 0.9],
  door_bang: ['bang', 120, 50, 0.45, 0.9],
  gate_hit: ['bang', 240, 90, 0.4, 0.8],
  bang_echo: ['bang', 140, 60, 0.9, 0.9],
  power_cut: ['powerdown', 220, 40, 0.9, 0.8],
  power_down: ['powerdown', 260, 45, 0.9, 0.8],
  switch_click: ['click', 1500, 600, 0.07, 0.6],
  monster_growl: ['growl', 95, 55, 1.2, 0.7],
  monster_growl2: ['growl', 80, 48, 1.4, 0.7],
  monster_growl3: ['growl', 110, 60, 0.9, 0.7],
  monster_growl_long: ['growl', 70, 38, 2.6, 0.85],
  ambience_station: ['hum', 55, 0, 3.0, 0.35],
  train_arrive: ['rumble', 70, 35, 3.0, 0.5],
  brake: ['creak', 950, 420, 2.0, 0.4],
  jumpscare: ['scream', 520, 1300, 0.9, 0.9],
  // real recorded clips (synth entries below are last-resort fallbacks only)
  train_ride: ['rumble', 70, 35, 3.0, 0.5],
  rail_clack: ['knock', 420, 180, 0.18, 0.55],
  wind_night: ['hiss', 520, 300, 2.0, 0.35],
  ui_beep: ['chime', 880, 1320, 0.25, 0.35],
  ui_click: ['click', 1200, 600, 0.08, 0.45],
  booth_door: ['creak', 380, 180, 0.9, 0.5],
  heart_thump: ['heartbeat', 0, 0, 0.65, 0.85],
  breath_gasp: ['breath', 0.6, 0.0, 1.2, 0.55],
};

export class AudioManager {
  constructor() {
    this.clips = {};
    this.pools = {};
    this.unlocked = false;
    this.ctx = null;
    this.listener = { x: 0, y: 0, z: 0 };
    this.failed = [];
    this.loops = [];
    this.masterVolume = 1.0;
    this.playingCount = 0;
  }

  preload(onProgress) {
    let done = 0;
    const total = SOUND_KEYS.length;
    const jobs = SOUND_KEYS.map((key) => new Promise((resolve) => {
      const url = assetUrl(`assets/sounds/${key}.mp3`);
      const el = new Audio();
      el.preload = 'auto';
      let settled = false;
      const finish = (ok) => {
        if (settled) return; settled = true;
        this.clips[key] = { ok, el, pool: [] };
        if (!ok) this.failed.push(key);
        done++; onProgress && onProgress(done, total);
        resolve();
      };
      el.addEventListener('canplaythrough', () => finish(true), { once: true });
      el.addEventListener('error', () => finish(false), { once: true });
      el.src = url;
      try { el.load(); } catch (e) { /* ignore */ }
      setTimeout(() => finish(!el.error && el.readyState >= 1), 6000);
    }));
    return Promise.all(jobs);
  }

  unlock() {
    if (this.unlocked) { return; }
    this.unlocked = true;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    } catch (e) { this.ctx = null; }
    // warm up each pool element on iOS
    for (const key of Object.keys(this.clips)) {
      const c = this.clips[key];
      if (!c.ok) continue;
      for (let i = 0; i < 4; i++) {
        const a = new Audio();
        a.preload = 'auto'; a.src = c.el.src;
        try { a.load(); } catch (e) {}
        c.pool.push(a);
      }
      c.idx = 0;
    }
    // (the old constant WebAudio ventilation hum was removed — ambience is the real station recording loop)
  }

  setListener(x, y, z) { this.listener.x = x; this.listener.y = y; this.listener.z = z; }

  /* ---------- synthesized continuous layers (no extra asset needed) ---------- */
  _ensureCtx() {
    if (!this.ctx) {
      try { const AC = window.AudioContext || window.webkitAudioContext; if (AC) this.ctx = new AC(); } catch (e) { return null; }
    }
    if (this.ctx && this.ctx.state === 'suspended') { try { this.ctx.resume(); } catch (e) {} }
    return this.ctx;
  }

  /* ---------- real recorded continuous layers (HTMLAudio loops of the included mp3s) ---------- */

  /** Train ride inside the car: real metro-interior recording with speed-driven volume / pitch + real rail clacks. */
  startTrainRumble() {
    if (this.train) return;
    const c = this._getClip('train_ride');
    let el = null;
    if (c.ok && c.el) {
      el = new Audio(c.el.src); el.loop = true; el.preload = 'auto'; el.volume = 0; el.playbackRate = 1;
      try { el.play().catch(() => {}); } catch (e) {}
    }
    this.train = { el, level: 1, phase: 0, on: true, targetVol: 0.48 };
    this.setTrainSpeed(1);
  }

  setTrainSpeed(k) {
    if (!this.train) return;
    const t = this.train; k = Math.max(0, Math.min(1, k));
    t.level = k;
    t.targetVol = Math.max(0, Math.min(1, 0.05 + 0.43 * k));
    if (t.el) {
      const rate = 0.74 + 0.4 * k;
      if (Math.abs(t.el.playbackRate - rate) > 0.01) { try { t.el.playbackRate = rate; } catch (e) {} }
    }
  }

  stopTrainRumble() {
    if (!this.train) return;
    const t = this.train; t.on = false; t.targetVol = 0; t.stopAt = performance.now() + 1100;
    this.train = null;
    // keep fading/pausing the detached element
    const fade = () => {
      if (!t.el) return;
      try { t.el.volume = Math.max(0, t.el.volume - 0.07); } catch (e) {}
      if (t.el.volume > 0.01 && performance.now() < t.stopAt) setTimeout(fade, 45);
      else { try { t.el.pause(); } catch (e) {} }
    };
    fade();
  }

  _railClack(vol) {
    if (!this.unlocked) return;
    this.play('rail_clack', { volume: Math.max(0.05, Math.min(1, vol * 1.6)), rate: 0.85 + Math.random() * 0.3 });
  }

  /** Open night wind at the exit stairs — real wind recording loop. */
  startWind() {
    if (this.wind) return;
    const c = this._getClip('wind_night');
    let el = null;
    if (c.ok && c.el) {
      el = new Audio(c.el.src); el.loop = true; el.preload = 'auto'; el.volume = 0;
      try { el.play().catch(() => {}); } catch (e) {}
    }
    this.wind = { el, targetVol: 0.34, on: true };
  }

  stopWind() {
    if (!this.wind) return;
    const w = this.wind; w.on = false; w.targetVol = 0; w.stopAt = performance.now() + 1400;
  }

  _getClip(name) {
    let c = this.clips[name];
    if (!c) { c = { ok: false, el: null, pool: [], idx: 0 }; this.clips[name] = c; }
    return c;
  }

  /** Play a one-shot sound. opts: {volume, rate, pos:{x,y,z}, base, range} */
  play(name, opts = {}) {
    if (!this.unlocked) return;
    const volume = opts.volume !== undefined ? opts.volume : 1;
    let rate = opts.rate !== undefined ? opts.rate : 1;
    let vol = volume;
    if (opts.pos) {
      const dx = opts.pos.x - this.listener.x, dy = opts.pos.y - this.listener.y, dz = opts.pos.z - this.listener.z;
      const d = Math.hypot(dx, dy, dz);
      const range = opts.range || 20;
      if (d > range) return;
      const k = Math.max(0, 1 - d / range);
      vol *= Math.pow(k, 1.5);
      if (vol < 0.012) return;
      rate *= 1 - Math.min(0.08, d * 0.002);
    }
    vol = Math.max(0, Math.min(1, vol * this.masterVolume));
    const c = this._getClip(name);
    if (c.ok && c.pool && c.pool.length) {
      // pick a free element from the pool
      let el = null;
      for (let i = 0; i < c.pool.length; i++) {
        const cand = c.pool[(c.idx + i) % c.pool.length];
        if (cand.paused || cand.ended) { el = cand; c.idx = (c.idx + i + 1) % c.pool.length; break; }
      }
      if (!el) { el = c.pool[c.idx]; c.idx = (c.idx + 1) % c.pool.length; }
      try {
        el.pause();
        el.currentTime = 0.001;
        el.volume = vol;
        el.playbackRate = Math.max(0.55, Math.min(2.2, rate));
        const p = el.play();
        if (p && p.catch) p.catch(() => { this.synth(name, { volume: vol, rate }); });
        return;
      } catch (e) { /* fall through to synth */ }
    }
    this.synth(name, { volume: vol, rate });
  }

  play3d(name, pos, opts = {}) {
    this.play(name, { ...opts, pos });
  }

  /** Create a looping sound handle. */
  makeLoop(name, opts = {}) {
    const volume = opts.volume !== undefined ? opts.volume : 0.5;
    const rate = opts.rate !== undefined ? opts.rate : 1;
    const c = this._getClip(name);
    let el = null, stopped = false;
    if (c.ok) {
      el = new Audio(c.el.src);
      el.loop = true; el.preload = 'auto';
      el.volume = 0; el.playbackRate = rate;
      c.loopEl = c.loopEl || [];
      c.loopEl.push(el);
      try { el.load(); } catch (e) {}
    }
    const handle = {
      name, targetVol: 0, targetRate: rate, el, stopped: false,
      started: false,
      setVolume: (v) => { handle.targetVol = Math.max(0, Math.min(1.5, v)); },
      setRate: (r) => { handle.targetRate = r; },
      start: () => {
        if (handle.started) return; handle.started = true;
        if (el) { try { el.volume = 0.001; el.play().catch(() => {}); } catch (e) {} }
      },
      stop: () => {
        stopped = true; handle.stopped = true;
        if (el) { try { el.pause(); } catch (e) {} }
      },
      update: (dt) => {
        if (stopped) return;
        const cur = el ? el.volume : 0;
        const v = cur + (handle.targetVol - cur) * Math.min(1, dt * 6);
        if (el) {
          el.volume = Math.max(0, Math.min(1, v * this.masterVolume));
          if (Math.abs(el.playbackRate - handle.targetRate) > 0.01) {
            el.playbackRate = Math.max(0.5, Math.min(2.2, handle.targetRate));
          }
        }
        handle.curVol = v;
      },
    };
    this.loops.push(handle);
    return handle;
  }

  /** WebAudio API fallback synthesizer (also used when a clip fails to load). */
  synth(name, opts = {}) {
    if (!this.ctx) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      } catch (e) { return; }
    }
    const ctx = this.ctx; if (!ctx) return;
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
    const cfg = SYNTH_CFG[name] || ['thump', 120, 60, 0.2, 0.5];
    const [type, fa, fb, dur, baseVol] = cfg;
    const vol = Math.max(0, Math.min(1, baseVol * (opts.volume !== undefined ? Math.min(1, opts.volume) : 1) * 0.5));
    const rate = opts.rate || 1;
    const t0 = ctx.currentTime;
    try {
      if (type === 'chime') {
        [0, 0.28, 0.56].forEach((off, i) => {
          const o = ctx.createOscillator(); const g = ctx.createGain();
          o.type = 'sine'; o.frequency.value = [fa, fb, fa * 1.25][i];
          g.gain.setValueAtTime(0.0001, t0 + off);
          g.gain.exponentialRampToValueAtTime(vol * 0.5, t0 + off + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + off + 0.7);
          o.connect(g); g.connect(ctx.destination); o.start(t0 + off); o.stop(t0 + off + 0.75);
        });
        return;
      }
      if (type === 'heartbeat') {
        [0, 0.24].forEach((off, i) => {
          const o = ctx.createOscillator(); const g = ctx.createGain();
          o.type = 'sine'; o.frequency.setValueAtTime(i ? 52 : 62, t0 + off);
          o.frequency.exponentialRampToValueAtTime(34, t0 + off + 0.16);
          g.gain.setValueAtTime(0.0001, t0 + off);
          g.gain.exponentialRampToValueAtTime(vol * (i ? 0.65 : 1), t0 + off + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + off + 0.2);
          o.connect(g); g.connect(ctx.destination); o.start(t0 + off); o.stop(t0 + off + 0.22);
        });
        return;
      }
      if (type === 'noiseThump' || type === 'thump' || type === 'knock' || type === 'bang' || type === 'drop' || type === 'click' || type === 'hiss' || type === 'rumble' || type === 'flicker' || type === 'breath' || type === 'scream' || type === 'powerdown' || type === 'coins') {
        // filtered noise burst
        const len = Math.ceil(ctx.sampleRate * dur);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          const t = i / len;
          const env = type === 'breath' ? Math.sin(Math.PI * t) * (0.6 + 0.4 * Math.sin(t * 20)) :
            type === 'flicker' ? (Math.random() > 0.55 ? 1 : 0.1) * (1 - t) :
            type === 'scream' ? (t < 0.1 ? t * 10 : Math.max(0, 1 - t)) : Math.exp(-t * (type === 'bang' || type === 'knock' ? 7 : 16));
          d[i] = (Math.random() * 2 - 1) * env;
        }
        const src = ctx.createBufferSource(); src.buffer = buf; src.playbackRate.value = rate;
        const f = ctx.createBiquadFilter();
        f.type = (type === 'hiss' || type === 'breath' || type === 'flicker' || type === 'scream') ? 'bandpass' : 'lowpass';
        f.frequency.value = type === 'hiss' ? 2200 : type === 'breath' ? fa * 700 : type === 'rumble' ? 140 : type === 'knock' ? 520 : type === 'bang' ? 320 : (type === 'click' ? 2400 : 360);
        f.Q.value = 1.2;
        const g = ctx.createGain(); g.gain.value = vol;
        src.connect(f); f.connect(g); g.connect(ctx.destination); src.start(t0);
        // add tonal body
        if (['noiseThump', 'thump', 'knock', 'bang', 'drop', 'powerdown'].includes(type)) {
          const o = ctx.createOscillator(); const g2 = ctx.createGain();
          o.type = 'sine'; o.frequency.setValueAtTime(fa * rate, t0);
          o.frequency.exponentialRampToValueAtTime(Math.max(20, fb * rate), t0 + dur * 0.9);
          g2.gain.setValueAtTime(vol * 0.9, t0);
          g2.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
          o.connect(g2); g2.connect(ctx.destination); o.start(t0); o.stop(t0 + dur + 0.02);
        }
        if (type === 'drop') {
          const t1 = t0 + 0.12;
          const o = ctx.createOscillator(); const g3 = ctx.createGain();
          o.type = 'triangle'; o.frequency.setValueAtTime(fa, t1);
          o.frequency.exponentialRampToValueAtTime(fb, t1 + 0.18);
          g3.gain.setValueAtTime(vol, t1); g3.gain.exponentialRampToValueAtTime(0.0001, t1 + 0.25);
          o.connect(g3); g3.connect(ctx.destination); o.start(t1); o.stop(t1 + 0.28);
        }
        if (type === 'coins') {
          for (let k = 0; k < 5; k++) {
            const tt = t0 + k * 0.09 + Math.random() * 0.03;
            const o = ctx.createOscillator(); const g4 = ctx.createGain();
            o.type = 'square'; o.frequency.value = 1600 + Math.random() * 2200;
            g4.gain.setValueAtTime(vol * 0.35, tt); g4.gain.exponentialRampToValueAtTime(0.0001, tt + 0.09);
            o.connect(g4); g4.connect(ctx.destination); o.start(tt); o.stop(tt + 0.1);
          }
        }
        return;
      }
      // generic oscillator sweep / growl / creak / hum / sweep
      const o = ctx.createOscillator(); const g = ctx.createGain();
      if (type === 'growl') {
        o.type = 'sawtooth'; o.frequency.setValueAtTime(fa * rate, t0);
        o.frequency.linearRampToValueAtTime(fb * rate, t0 + dur);
        const lfo = ctx.createOscillator(); const lg = ctx.createGain();
        lfo.frequency.value = 18; lg.gain.value = 16; lfo.connect(lg); lg.connect(o.frequency); lfo.start(t0); lfo.stop(t0 + dur);
        const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 480;
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.08);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o.connect(f); f.connect(g); g.connect(ctx.destination);
      } else if (type === 'creak') {
        o.type = 'sawtooth'; o.frequency.setValueAtTime(fa * rate, t0);
        o.frequency.linearRampToValueAtTime(fb * rate, t0 + dur);
        const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1100; f.Q.value = 6;
        g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol * 0.5, t0 + dur * 0.2);
        g.gain.linearRampToValueAtTime(0.0001, t0 + dur);
        o.connect(f); f.connect(g); g.connect(ctx.destination);
      } else { // sweep / hum
        o.type = 'sine'; o.frequency.setValueAtTime(fa * rate, t0);
        o.frequency.linearRampToValueAtTime(fb * rate || fa, t0 + dur);
        g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.05, dur * 0.3));
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o.connect(g); g.connect(ctx.destination);
      }
      o.start(t0); o.stop(t0 + dur + 0.05);
    } catch (e) { /* ignore */ }
  }

  /** UI beeps now play real recorded clips (ui_click / ui_beep) instead of an oscillator. */
  uiBeep(freq = 880, dur = 0.08, vol = 0.15) {
    if (!this.unlocked) return;
    const v = Math.max(0.05, Math.min(1, vol * 5.5));
    if (freq <= 300) this.play('ui_click', { volume: v * 0.85, rate: 0.72 });
    else if (freq < 1200) this.play('ui_beep', { volume: v, rate: Math.max(0.7, Math.min(1.35, freq / 880)) });
    else this.play('ui_beep', { volume: v * 0.9, rate: Math.min(1.6, freq / 1100) });
  }

  update(dt) {
    for (const l of this.loops) l.update(dt);
    // train ride: real loop fades toward target volume; rhythmic real rail clacks follow the speed
    if (this.train && this.train.on) {
      const t = this.train;
      if (t.el) {
        const cur = t.el.volume;
        try { t.el.volume = Math.max(0, Math.min(1, cur + (t.targetVol - cur) * Math.min(1, dt * 6))); } catch (e) {}
      }
      t.phase += dt * (1.1 + 4.4 * t.level);
      if (t.phase >= 1) {
        t.phase -= 1;
        const v = (0.12 + 0.42 * t.level) * (0.85 + Math.random() * 0.3);
        if (t.level > 0.03) { this._railClack(v); }
        if (t.level > 0.25) setTimeout(() => { this._railClack(v * 0.7); }, 78);
      }
    }
    // wind loop fade (in and out)
    if (this.wind) {
      const w = this.wind;
      if (w.el) {
        const cur = w.el.volume;
        try { w.el.volume = Math.max(0, Math.min(1, cur + (w.targetVol - cur) * Math.min(1, dt * 2.5))); } catch (e) {}
      }
      if (!w.on && performance.now() > (w.stopAt || 0)) {
        if (w.el) { try { w.el.pause(); } catch (e) {} }
        this.wind = null;
      }
    }
  }
}
