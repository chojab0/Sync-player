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
  clock_tick: ['click', 1800, 900, 0.04, 0.5],
};

/** Decode a base64 `data:` URI into an ArrayBuffer without touching fetch/network. */
function dataUriToArrayBuffer(dataUrl) {
  const comma = dataUrl.indexOf(',');
  if (comma < 0) throw new Error('bad data uri');
  const head = dataUrl.slice(0, comma);
  const body = dataUrl.slice(comma + 1);
  let bin;
  if (/;base64/i.test(head)) {
    bin = atob(body);
  } else {
    bin = decodeURIComponent(body);
  }
  const len = bin.length;
  const u8 = new Uint8Array(len);
  for (let i = 0; i < len; i++) u8[i] = bin.charCodeAt(i) & 0xff;
  return u8.buffer;
}

function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

/**
 * Web Audio (AudioBuffer) based audio manager.
 *
 * Every one-shot / loop / bed is a decoded AudioBuffer played through
 * AudioBufferSourceNode + GainNode. On iOS (Safari / WKWebView / home-screen PWA) HTMLAudioElement
 * pools get blocked with NotAllowedError when `.play()` is called outside the gesture call stack
 * (rAF / setTimeout), which used to make every sound fall back to the oscillator synth.
 * A single AudioContext unlocked inside the first user gesture keeps every later buffer playable.
 */
export class AudioManager {
  constructor() {
    this.clips = {};            // key -> { ok, buffer, duration, err }
    this.unlocked = false;
    this.ctx = null;
    this.listener = { x: 0, y: 0, z: 0 };
    this.failed = [];
    this.loops = [];
    this.masterVolume = 1.0;
    this.playingCount = 0;
    this.decodedCount = 0;
    this.synthFallbackCount = 0;
    this.activeVoices = new Set();
    this.pendingLoops = new Set();
    this.clockTick = null;
    this.flickerBed = null;
    this.chaseBed = null;
    this.endingBed = null;
    this.duckUntil = 0;         // performance.now() until which the chase bed is ducked under a monster voice line
    this.lastVoice = null;      // last monster voice line play result { name, played, gain, dist, at }
    this.lastPlayed = null;     // last one-shot actually pushed to a BufferSource { name, gain, rate, dist, at }
    this.maxVoices = 64;
    this.preloadDone = false;
    this._primed = false;
    this._gestureInstalled = false;
  }

  /* ---------- AudioContext lifecycle ---------- */

  _createContext() {
    if (this.ctx) return this.ctx;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    } catch (e) { this.ctx = null; }
    this._installGestureResume();
    return this.ctx;
  }

  _resumeCtx() {
    const ctx = this.ctx;
    if (!ctx) return null;
    const st = ctx.state;
    if (st === 'suspended' || st === 'interrupted') {
      try {
        const p = ctx.resume();
        if (p && p.then) {
          return p.then(() => { this._flushPending(); }).catch(() => {});
        }
      } catch (e) { /* ignore */ }
    }
    return null;
  }

  /** Re-resume inside any later touch/click if the OS suspended the context (interruption, app switch, ...). */
  _installGestureResume() {
    if (this._gestureInstalled || typeof window === 'undefined') return;
    this._gestureInstalled = true;
    const resume = () => { if (this.ctx && this.ctx.state !== 'running') this._resumeCtx(); };
    ['pointerdown', 'touchstart', 'touchend', 'mousedown', 'keydown', 'click'].forEach((ev) => {
      try { window.addEventListener(ev, resume, { passive: true, capture: true }); } catch (e) { /* ignore */ }
    });
    try {
      document.addEventListener('visibilitychange', () => { if (!document.hidden) resume(); });
    } catch (e) { /* ignore */ }
  }

  /* ---------- loading & decoding ---------- */

  _fetchArrayBuffer(url) {
    // data: URIs (single offline HTML) — decode locally first, fetch as a fallback path
    if (typeof url === 'string' && url.startsWith('data:')) {
      try { return Promise.resolve(dataUriToArrayBuffer(url)); } catch (e) { /* try fetch below */ }
    }
    if (typeof fetch !== 'function') return Promise.reject(new Error('no fetch'));
    return fetch(url).then((res) => {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.arrayBuffer();
    });
  }

  _decode(ctx, arrayBuffer) {
    return new Promise((resolve, reject) => {
      let p;
      try {
        p = ctx.decodeAudioData(arrayBuffer, resolve, (err) => reject(err || new Error('decode error')));
      } catch (e) { reject(e); return; }
      if (p && typeof p.then === 'function') p.then(resolve, reject);
    });
  }

  preload(onProgress) {
    const ctx = this._createContext();
    const total = SOUND_KEYS.length;
    let done = 0;
    this.decodedCount = 0;
    this.failed = [];
    this.preloadDone = false;

    const loadOne = async (key) => {
      const url = assetUrl(`assets/sounds/${key}.mp3`);
      let ok = false, buffer = null, err = null;
      if (!ctx) {
        err = 'no AudioContext';
      } else {
        try {
          const ab = await this._fetchArrayBuffer(url);
          buffer = await this._decode(ctx, ab);
          ok = !!buffer && buffer.length > 0 && buffer.duration > 0;
          if (!ok) err = 'empty buffer';
        } catch (e) {
          err = String((e && e.message) || e);
        }
      }
      this.clips[key] = { ok, buffer: ok ? buffer : null, duration: ok ? buffer.duration : 0, err };
      if (ok) this.decodedCount++; else { this.failed.push(key); console.warn('[audio] decode failed:', key, err); }
      done++;
      if (onProgress) { try { onProgress(done, total); } catch (e) { /* ignore */ } }
    };

    // small concurrency pool — keeps decode memory spikes low on iPhone
    let next = 0;
    const worker = async () => {
      while (next < total) {
        const key = SOUND_KEYS[next++];
        await loadOne(key);
      }
    };
    const workers = [];
    for (let i = 0; i < Math.min(6, total); i++) workers.push(worker());
    return Promise.all(workers).then(() => {
      this.preloadDone = true;
      this._flushPending();
      return { total, decoded: this.decodedCount, failed: this.failed.slice() };
    });
  }

  /** Must be called from a real user gesture. Resumes the AudioContext and plays a silent 1-sample buffer to unlock iOS. */
  unlock() {
    const ctx = this._createContext();
    const first = !this.unlocked;
    this.unlocked = true;
    if (ctx) {
      // synchronous unlock call inside the gesture stack
      if (!this._primed || first) {
        this._primed = true;
        try {
          const silent = ctx.createBuffer(1, 1, ctx.sampleRate || 44100);
          const s = ctx.createBufferSource();
          s.buffer = silent;
          s.connect(ctx.destination);
          s.start(0);
        } catch (e) { /* ignore */ }
      }
      this._resumeCtx();
    }
    this._flushPending();
  }

  _flushPending() {
    if (!this.ctx || this.ctx.state !== 'running') return;
    for (const h of Array.from(this.pendingLoops)) {
      if (h._pendingStart && !h.src && !h.stopped) { h._begin(h.clip); }
    }
    if (this.clockTick && !this.clockTick.src) this._beginClockTick(this.clockTick);
    if (this.flickerBed && !this.flickerBed.src) this._beginFlickerBed(this.flickerBed);
    if (this.chaseBed && !this.chaseBed.src) this._beginChaseBed(this.chaseBed);
    if (this.endingBed && !this.endingBed.src) this._beginEndingBed(this.endingBed);
    if (this.train && !this.train.src) this._beginTrain(this.train);
    if (this.wind && !this.wind.src) this._beginWind(this.wind);
  }

  setListener(x, y, z) { this.listener.x = x; this.listener.y = y; this.listener.z = z; }

  /** Public resume hook for visibility/focus return — resumes the AudioContext if the OS suspended it. */
  resume() {
    this._createContext();
    this._resumeCtx();
    this._flushPending();
  }

  /** Fade out and stop active one-shot voices of a given clip (e.g. long train ambience / brake when the train stops). */
  stopVoices(name = null, fadeSec = 0.15) {
    const ctx = this.ctx;
    for (const v of Array.from(this.activeVoices)) {
      if (name && v.name !== name) continue;
      this.activeVoices.delete(v);
      this.playingCount = Math.max(0, this.playingCount - 1);
      const src = v.src, g = v.g;
      src.onended = () => { try { g.disconnect(); } catch (e) { /* ignore */ } };
      try {
        if (ctx && fadeSec > 0) {
          const now = ctx.currentTime;
          g.gain.cancelScheduledValues(now);
          g.gain.setValueAtTime(g.gain.value, now);
          g.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
          src.stop(now + fadeSec + 0.02);
        } else {
          src.stop();
        }
      } catch (e) { /* ignore */ }
    }
  }

  _getClip(name) {
    const c = this.clips[name];
    if (!c) return { ok: false, buffer: null };
    return c;
  }

  /* ---------- one-shot playback (AudioBufferSourceNode) ---------- */

  _playBuffer(c, vol, rate, name) {
    const ctx = this.ctx;
    if (!ctx || !c || !c.ok || !c.buffer) return false;
    if (ctx.state !== 'running') this._resumeCtx();
    if (this.activeVoices.size >= this.maxVoices) return true; // throttle instead of falling back to synth
    try {
      const src = ctx.createBufferSource();
      src.buffer = c.buffer;
      src.playbackRate.value = clamp(rate, 0.55, 2.2);
      const g = ctx.createGain();
      g.gain.value = clamp(vol, 0, 1.5);
      src.connect(g); g.connect(ctx.destination);
      const voice = { src, g, name: name || null };
      this.playingCount++;
      this.activeVoices.add(voice);
      src.onended = () => {
        if (this.activeVoices.has(voice)) {
          this.playingCount = Math.max(0, this.playingCount - 1);
          this.activeVoices.delete(voice);
        }
        try { g.disconnect(); } catch (e) { /* ignore */ }
      };
      src.start(0);
      return true;
    } catch (e) {
      return false;
    }
  }

  /** Play a one-shot sound. opts: {volume, rate, pos:{x,y,z}, base, range, voice}. Returns true when it entered a playback path. */
  play(name, opts = {}) {
    if (!this.unlocked) return false;
    const volume = opts.volume !== undefined ? opts.volume : 1;
    let rate = opts.rate !== undefined ? opts.rate : 1;
    let vol = volume;
    let dist = 0;
    if (opts.pos) {
      const dx = opts.pos.x - this.listener.x, dy = opts.pos.y - this.listener.y, dz = opts.pos.z - this.listener.z;
      const d = Math.hypot(dx, dy, dz);
      dist = d;
      const range = opts.range || 20;
      if (d > range) return false;
      const k = Math.max(0, 1 - d / range);
      // voice lines stay clearly audible across their whole range (soft attenuation with a floor);
      // other 3D one-shots keep the steep falloff so distance still reads
      if (opts.voice) vol *= Math.max(0.62, Math.pow(k, 0.55));
      else vol *= Math.pow(k, 1.5);
      if (vol < 0.012) return false;
      rate *= 1 - Math.min(opts.voice ? 0.02 : 0.08, d * 0.002);
    }
    vol = Math.max(0, Math.min(1, vol * this.masterVolume));
    const c = this._getClip(name);
    if (c.ok && c.buffer) {
      const ok = this._playBuffer(c, vol, rate, name);
      if (ok) {
        this.lastPlayed = { name, gain: +vol.toFixed(3), rate: +rate.toFixed(3), dist: +dist.toFixed(2), at: this.ctx ? +this.ctx.currentTime.toFixed(2) : 0 };
        return true;
      }
    }
    // last resort only: the recording could not be decoded / context missing
    this.synthFallbackCount++;
    this.synth(name, { volume: vol, rate });
    return true;
  }

  play3d(name, pos, opts = {}) {
    this.play(name, { ...opts, pos });
  }

  /* ---------- looping beds (AudioBufferSourceNode loop=true) ---------- */

  /** Create a looping sound handle. */
  makeLoop(name, opts = {}) {
    const vol0 = opts.volume !== undefined ? opts.volume : 0.5;
    const rate = opts.rate !== undefined ? opts.rate : 1;
    const c = this._getClip(name);
    let stopped = false;
    const handle = {
      name, clip: c, src: null, gain: null,
      targetVol: 0, targetRate: rate, curVol: 0, _initialVol: vol0,
      stopped: false, started: false, _pendingStart: false,
      setVolume: (v) => { handle.targetVol = Math.max(0, Math.min(1.5, v)); },
      setRate: (r) => { handle.targetRate = r; },
      start: () => {
        if (handle.started) return; handle.started = true;
        handle._pendingStart = true;
        handle._begin(c);
      },
      stop: () => {
        stopped = true; handle.stopped = true;
        handle._pendingStart = false;
        this.pendingLoops.delete(handle);
        const src = handle.src, g = handle.gain;
        handle.src = null; handle.gain = null;
        if (src) { src.onended = null; try { src.stop(); } catch (e) { /* ignore */ } }
        if (g) { try { g.disconnect(); } catch (e) { /* ignore */ } }
      },
      update: (dt) => {
        if (stopped) return;
        if (handle._pendingStart && !handle.src) handle._begin(c);
        if (!handle.src || !handle.gain) return;
        const cur = handle.curVol;
        const v = cur + (handle.targetVol - cur) * Math.min(1, dt * 6);
        handle.curVol = v;
        try { handle.gain.gain.value = Math.max(0, Math.min(1, v * this.masterVolume)); } catch (e) { /* ignore */ }
        const r = clamp(handle.targetRate, 0.5, 2.2);
        if (Math.abs(handle.src.playbackRate.value - r) > 0.005) {
          try { handle.src.playbackRate.value = r; } catch (e) { /* ignore */ }
        }
      },
      _begin: (clip) => {
        if (handle.src || handle.stopped) return;
        // re-resolve the clip: makeLoop() is called at boot before preload() fills this.clips
        const cc = this._getClip(handle.name);
        if (cc && cc.ok) clip = cc;
        const ctx = this.ctx;
        if (!ctx || ctx.state !== 'running' || !clip || !clip.ok || !clip.buffer) {
          if (handle._pendingStart) this.pendingLoops.add(handle);
          return;
        }
        try {
          const src = ctx.createBufferSource();
          src.buffer = clip.buffer; src.loop = true;
          src.playbackRate.value = clamp(handle.targetRate, 0.5, 2.2);
          const g = ctx.createGain();
          g.gain.value = Math.max(0, Math.min(1, handle.curVol * this.masterVolume));
          src.connect(g); g.connect(ctx.destination);
          src.start(0);
          handle.src = src; handle.gain = g;
          this.pendingLoops.delete(handle);
        } catch (e) {
          if (handle._pendingStart) this.pendingLoops.add(handle);
        }
      },
    };
    this.loops.push(handle);
    return handle;
  }

  /* ---------- train ride bed ---------- */

  /** Train ride inside the car: real metro-interior recording with speed-driven volume / pitch + real rail clacks. */
  startTrainRumble() {
    if (this.train) return;
    const c = this._getClip('train_ride');
    const t = {
      clip: c, src: null, gain: null, level: 1, phase: 0, on: true,
      targetVol: 0.48, targetRate: 1.14, curVol: 0, curRate: 1,
    };
    this.train = t;
    this.setTrainSpeed(1); // targetVol = 0.48, targetRate = 1.14 (curVol stays 0 and fades in)
    this._beginTrain(t);
  }

  _beginTrain(t) {
    if (!t || t.src) return;
    if (!this.train || this.train !== t) return;
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running' || !t.clip || !t.clip.ok || !t.clip.buffer) return;
    try {
      const src = ctx.createBufferSource();
      src.buffer = t.clip.buffer; src.loop = true;
      src.playbackRate.value = clamp(t.curRate, 0.55, 2.2);
      const g = ctx.createGain();
      g.gain.value = Math.max(0, Math.min(1, t.curVol * this.masterVolume));
      src.connect(g); g.connect(ctx.destination);
      src.start(0);
      t.src = src; t.gain = g;
    } catch (e) { /* ignore */ }
  }

  setTrainSpeed(k) {
    if (!this.train) return;
    const t = this.train; k = Math.max(0, Math.min(1, k));
    t.level = k;
    t.targetVol = Math.max(0, Math.min(1, 0.05 + 0.43 * k));
    t.targetRate = 0.74 + 0.4 * k;
  }

  stopTrainRumble() {
    if (!this.train) return;
    const t = this.train;
    t.on = false; t.targetVol = 0; t.stopAt = performance.now() + 1100;
    this.train = null;
    const ctx = this.ctx;
    if (t.src && ctx) {
      const src = t.src, g = t.gain;
      t.src = null; t.gain = null;
      try {
        const now = ctx.currentTime;
        const param = g.gain;
        param.cancelScheduledValues(now);
        param.setValueAtTime(param.value, now);
        param.linearRampToValueAtTime(0.0001, now + 0.35);
        src.stop(now + 0.4);
        src.onended = () => { try { g.disconnect(); } catch (e) { /* ignore */ } };
      } catch (e) {
        try { src.stop(); } catch (e2) { /* ignore */ }
        try { g.disconnect(); } catch (e2) { /* ignore */ }
      }
    } else if (t.src) {
      try { t.src.stop(); } catch (e) { /* ignore */ }
    }
  }

  _railClack(vol) {
    if (!this.unlocked) return;
    if (!this.train || !this.train.on) return; // no stray clacks after the train has stopped
    this.play('rail_clack', { volume: Math.max(0.05, Math.min(1, vol * 1.6)), rate: 0.85 + Math.random() * 0.3 });
  }

  /* ---------- night wind bed ---------- */

  /** Open night wind at the exit stairs — real wind recording loop. */
  startWind() {
    if (this.wind) return;
    const c = this._getClip('wind_night');
    const w = { clip: c, src: null, gain: null, targetVol: 0.34, on: true, curVol: 0, stopAt: 0 };
    this.wind = w;
    this._beginWind(w);
  }

  _beginWind(w) {
    if (!w || w.src) return;
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running' || !w.clip || !w.clip.ok || !w.clip.buffer) return;
    try {
      const src = ctx.createBufferSource();
      src.buffer = w.clip.buffer; src.loop = true;
      const g = ctx.createGain();
      g.gain.value = 0;
      src.connect(g); g.connect(ctx.destination);
      src.start(0);
      w.src = src; w.gain = g;
    } catch (e) { /* ignore */ }
  }

  stopWind() {
    if (!this.wind) return;
    const w = this.wind; w.on = false; w.targetVol = 0; w.stopAt = performance.now() + 1400;
  }

  /* ---------- intro text clock ticking (real wall-clock recording, loop=true) ---------- */

  /** Start the analog clock ticking bed (real recorded tick-tock, "띡띡띡띡.."). Keeps ticking if already running. */
  startClockTick(opts = {}) {
    const vol = opts.volume !== undefined ? opts.volume : 0.55;
    if (this.clockTick) {
      this.clockTick.on = true; this.clockTick.targetVol = vol; this.clockTick.stopAt = 0;
      return;
    }
    const c = this._getClip('clock_tick');
    this.clockTick = { clip: c, src: null, gain: null, targetVol: vol, curVol: 0, on: true, stopAt: 0 };
    this._beginClockTick(this.clockTick);
  }

  _beginClockTick(tk) {
    if (!tk || tk.src) return;
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running' || !tk.clip || !tk.clip.ok || !tk.clip.buffer) return;
    try {
      const src = ctx.createBufferSource();
      src.buffer = tk.clip.buffer; src.loop = true;
      const g = ctx.createGain();
      g.gain.value = 0;
      src.connect(g); g.connect(ctx.destination);
      src.start(0);
      tk.src = src; tk.gain = g;
    } catch (e) { /* ignore */ }
  }

  /** Fade out and stop the clock ticking bed. */
  stopClockTick(immediate = false) {
    const tk = this.clockTick;
    if (!tk) return;
    tk.on = false; tk.targetVol = 0;
    tk.stopAt = immediate ? 0 : performance.now() + 600;
  }

  /* ---------- faulty fluorescent flicker bed (real tube hum/crackle loop) ---------- */

  /** Start the looping fluorescent flicker/buzz bed (real recording). Reuses it if already running. */
  startFlickerBed(opts = {}) {
    const vol = opts.volume !== undefined ? opts.volume : 0.7;
    if (this.flickerBed) {
      this.flickerBed.on = true; this.flickerBed.targetVol = vol; this.flickerBed.stopAt = 0;
      return;
    }
    const c = this._getClip('flicker');
    this.flickerBed = { clip: c, src: null, gain: null, targetVol: vol, curVol: 0, on: true, stopAt: 0 };
    this._beginFlickerBed(this.flickerBed);
  }

  _beginFlickerBed(fb) {
    if (!fb || fb.src) return;
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running' || !fb.clip || !fb.clip.ok || !fb.clip.buffer) return;
    try {
      const src = ctx.createBufferSource();
      src.buffer = fb.clip.buffer; src.loop = true;
      const g = ctx.createGain();
      g.gain.value = 0;
      src.connect(g); g.connect(ctx.destination);
      src.start(0);
      fb.src = src; fb.gain = g;
    } catch (e) { /* ignore */ }
  }

  /** Modulate the flicker bed as the lights stutter on/off (kept very low — the strike recordings carry the sound).
   *  `on` = the tubes are lit at this instant; it only changes the bed's level — the bed stays alive until stopFlickerBed(). */
  setFlickerBed(on, forcedVol) {
    const fb = this.flickerBed; if (!fb) return;
    fb.targetVol = forcedVol !== undefined ? forcedVol : (on ? 0.14 : 0.03);
  }

  stopFlickerBed(immediate = false) {
    const fb = this.flickerBed; if (!fb) return;
    fb.on = false; fb.targetVol = 0; fb.stopAt = immediate ? 0 : performance.now() + 500;
  }

  /* ---------- chase tension loop (horror chase music + heartbeat, real recording mix) ---------- */

  /** Start the chase tension bed (loops while hunted; fades out slowly once the chase is lost). */
  startChaseBed(opts = {}) {
    const vol = opts.volume !== undefined ? opts.volume : 0.0;
    if (this.chaseBed) {
      this.chaseBed.on = true; this.chaseBed.stopAt = 0;
      return;
    }
    const c = this._getClip('chase_loop');
    this.chaseBed = { clip: c, src: null, gain: null, targetVol: vol, curVol: 0, on: true, stopAt: 0 };
    this._beginChaseBed(this.chaseBed);
  }

  _beginChaseBed(cb) {
    if (!cb || cb.src) return;
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running' || !cb.clip || !cb.clip.ok || !cb.clip.buffer) return;
    try {
      const src = ctx.createBufferSource();
      src.buffer = cb.clip.buffer; src.loop = true;
      const g = ctx.createGain();
      g.gain.value = 0;
      src.connect(g); g.connect(ctx.destination);
      src.start(0);
      cb.src = src; cb.gain = g;
    } catch (e) { /* ignore */ }
  }

  /** level 0..1 — how intense the chase is (volume + slight pitch rise as it closes in). */
  setChaseBed(level) {
    const cb = this.chaseBed; if (!cb) return;
    level = Math.max(0, Math.min(1, level));
    cb.targetVol = 0.72 * level;
    if (cb.src) { try { cb.src.playbackRate.value = 0.94 + 0.14 * level; } catch (e) { /* ignore */ } }
  }

  stopChaseBed(immediate = false) {
    const cb = this.chaseBed; if (!cb) return;
    cb.on = false; cb.targetVol = 0;
    cb.stopAt = immediate ? 0 : performance.now() + 2200;
  }

  /* ---------- escape ending bed (real Japanese pedestrian-crossing signal + Tokyo street ambience) ---------- */

  /** Start the looping ending mix once the player escapes to street level. */
  startEndingBed(opts = {}) {
    const vol = opts.volume !== undefined ? opts.volume : 0.9;
    if (this.endingBed) {
      this.endingBed.on = true; this.endingBed.targetVol = vol; this.endingBed.stopAt = 0;
      return;
    }
    const c = this._getClip('ending_crossing');
    this.endingBed = { clip: c, src: null, gain: null, targetVol: vol, curVol: 0, on: true, stopAt: 0 };
    this._beginEndingBed(this.endingBed);
  }

  _beginEndingBed(eb) {
    if (!eb || eb.src) return;
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running' || !eb.clip || !eb.clip.ok || !eb.clip.buffer) return;
    try {
      const src = ctx.createBufferSource();
      src.buffer = eb.clip.buffer; src.loop = true;
      const g = ctx.createGain();
      g.gain.value = 0;
      src.connect(g); g.connect(ctx.destination);
      src.start(0);
      eb.src = src; eb.gain = g;
    } catch (e) { /* ignore */ }
  }

  stopEndingBed(immediate = false) {
    const eb = this.endingBed; if (!eb) return;
    eb.on = false; eb.targetVol = 0;
    eb.stopAt = immediate ? 0 : performance.now() + 500;
  }

  /** Play a monster voice line in the currently selected voice language (real .mp3 via AudioBuffer).
   *  Voice lines are never buried by distance or the chase loop: soft range falloff with a floor, and
   *  the chase bed ducks under the line for its duration. */
  playVoice(lang, key, pos, opts = {}) {
    const name = `v_${lang || 'ko'}_${key}`;
    const o = { volume: opts.volume !== undefined ? opts.volume : 1.3, range: opts.range || 26, rate: opts.rate || 1, voice: true };
    const ok = pos ? this.play(name, { ...o, pos }) : this.play(name, o);
    const lp = this.lastPlayed && this.lastPlayed.name === name ? this.lastPlayed : null;
    this.lastVoice = { name, played: !!ok, gain: ok && lp ? lp.gain : 0, dist: lp ? lp.dist : null, at: this.ctx ? +this.ctx.currentTime.toFixed(2) : 0 };
    if (ok) {
      const clip = this._getClip(name);
      const dur = Math.min(8, (clip && clip.duration ? clip.duration : 3.0) + 0.4);
      this.duckUntil = performance.now() + dur * 1000;
    }
    return ok;
  }

  /* ---------- WebAudio API fallback synthesizer (last resort only) ---------- */

  synth(name, opts = {}) {
    if (!this.ctx) this._createContext();
    const ctx = this.ctx; if (!ctx) return;
    if (ctx.state === 'suspended') this._resumeCtx();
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
    // train ride: real loop fades toward target volume/pitch; rhythmic real rail clacks follow the speed
    if (this.train && this.train.on) {
      const t = this.train;
      if (!t.src) this._beginTrain(t);
      if (t.src && t.gain) {
        t.curVol += (t.targetVol - t.curVol) * Math.min(1, dt * 6);
        t.curRate += (t.targetRate - t.curRate) * Math.min(1, dt * 6);
        try { t.gain.gain.value = Math.max(0, Math.min(1, t.curVol * this.masterVolume)); } catch (e) { /* ignore */ }
        try { t.src.playbackRate.value = clamp(t.curRate, 0.55, 2.2); } catch (e) { /* ignore */ }
      }
      t.phase += dt * (1.1 + 4.4 * t.level);
      if (t.phase >= 1) {
        t.phase -= 1;
        const v = (0.12 + 0.42 * t.level) * (0.85 + Math.random() * 0.3);
        if (t.level > 0.03) { this._railClack(v); }
        if (t.level > 0.25) setTimeout(() => { this._railClack(v * 0.7); }, 78);
      }
    }
    // faulty fluorescent flicker bed (real tube hum / crackle)
    if (this.flickerBed) {
      const fb = this.flickerBed;
      if (!fb.src) this._beginFlickerBed(fb);
      if (fb.src && fb.gain) {
        fb.curVol += (fb.targetVol - fb.curVol) * Math.min(1, dt * 14);
        try { fb.gain.gain.value = Math.max(0, Math.min(1, fb.curVol * this.masterVolume)); } catch (e) { /* ignore */ }
      }
      if (!fb.on && performance.now() >= (fb.stopAt || 0)) {
        if (fb.src) { fb.src.onended = null; try { fb.src.stop(); } catch (e) { /* ignore */ } }
        if (fb.gain) { try { fb.gain.disconnect(); } catch (e) { /* ignore */ } }
        this.flickerBed = null;
      }
    }
    // intro clock ticking bed (fade in/out; stops shortly after stopClockTick)
    if (this.clockTick) {
      const tk = this.clockTick;
      if (!tk.src) this._beginClockTick(tk);
      if (tk.src && tk.gain) {
        tk.curVol += (tk.targetVol - tk.curVol) * Math.min(1, dt * 8);
        try { tk.gain.gain.value = Math.max(0, Math.min(1, tk.curVol * this.masterVolume)); } catch (e) { /* ignore */ }
      }
      if (!tk.on && performance.now() >= (tk.stopAt || 0)) {
        if (tk.src) { tk.src.onended = null; try { tk.src.stop(); } catch (e) { /* ignore */ } }
        if (tk.gain) { try { tk.gain.disconnect(); } catch (e) { /* ignore */ } }
        this.clockTick = null;
      }
    }
    // chase tension bed: fast fade-in, slow fade-out once the chase is lost; ducks under monster voice lines
    if (this.chaseBed) {
      const cb = this.chaseBed;
      if (!cb.src) this._beginChaseBed(cb);
      if (cb.src && cb.gain) {
        const ducked = performance.now() < (this.duckUntil || 0);
        const target = cb.targetVol * (ducked ? 0.3 : 1);
        const rate = target > cb.curVol ? 7 : (ducked ? 5 : 0.9);
        cb.curVol += (target - cb.curVol) * Math.min(1, dt * rate);
        try { cb.gain.gain.value = Math.max(0, Math.min(1, cb.curVol * this.masterVolume)); } catch (e) { /* ignore */ }
      }
      if (!cb.on && performance.now() >= (cb.stopAt || 0) && cb.curVol < 0.004) {
        if (cb.src) { cb.src.onended = null; try { cb.src.stop(); } catch (e) { /* ignore */ } }
        if (cb.gain) { try { cb.gain.disconnect(); } catch (e) { /* ignore */ } }
        this.chaseBed = null;
      }
    }
    // escape ending bed: crossing signal + street ambience fades in over the stairs, runs through the ending screen
    if (this.endingBed) {
      const eb = this.endingBed;
      if (!eb.src) this._beginEndingBed(eb);
      if (eb.src && eb.gain) {
        eb.curVol += (eb.targetVol - eb.curVol) * Math.min(1, dt * 1.6);
        try { eb.gain.gain.value = Math.max(0, Math.min(1, eb.curVol * this.masterVolume)); } catch (e) { /* ignore */ }
      }
      if (!eb.on && performance.now() >= (eb.stopAt || 0)) {
        if (eb.src) { eb.src.onended = null; try { eb.src.stop(); } catch (e) { /* ignore */ } }
        if (eb.gain) { try { eb.gain.disconnect(); } catch (e) { /* ignore */ } }
        this.endingBed = null;
      }
    }
    // wind loop fade (in and out)
    if (this.wind) {
      const w = this.wind;
      if (!w.src) this._beginWind(w);
      if (w.src && w.gain) {
        w.curVol += (w.targetVol - w.curVol) * Math.min(1, dt * 2.5);
        try { w.gain.gain.value = Math.max(0, Math.min(1, w.curVol * this.masterVolume)); } catch (e) { /* ignore */ }
      }
      if (!w.on && performance.now() > (w.stopAt || 0)) {
        if (w.src) { w.src.onended = null; try { w.src.stop(); } catch (e) { /* ignore */ } }
        if (w.gain) { try { w.gain.disconnect(); } catch (e) { /* ignore */ } }
        this.wind = null;
      }
    }
  }
}
