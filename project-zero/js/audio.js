// Project Zero — Web Audio engine: pooled SFX, lobby BGM (Aim To Head — STEALTH), priority queue announcer.
// v0.7.2: announcer voice (TTS mp3) is OFF by default — subtitles still run through the same cue queue.

export const ANNOUNCER_CUES = [
  { id: 'round_start', file: 'announcer_00_round_start', subtitle: '라운드 시작', priority: 60, cooldown: 4, hold: 1.9 },
  { id: 'combat_start', file: 'announcer_01_combat_start', subtitle: '전투 시작', priority: 55, cooldown: 4, hold: 1.8 },
  { id: 'thirty', file: 'announcer_02_thirty_seconds', subtitle: '30초 남았습니다', priority: 40, cooldown: 8, hold: 2.1 },
  { id: 'ten', file: 'announcer_03_ten_seconds', subtitle: '10초 남았습니다', priority: 45, cooldown: 8, hold: 2.0 },
  { id: 'bomb_planted', file: 'announcer_04_bomb_planted', subtitle: '폭탄 설치됨', priority: 80, cooldown: 4, hold: 2.2 },
  { id: 'bomb_defused', file: 'announcer_05_bomb_defused', subtitle: '폭탄 해체 완료', priority: 85, cooldown: 4, hold: 2.1 },
  { id: 'last_standing', file: 'announcer_06_last_standing', subtitle: '마지막 생존자입니다', priority: 70, cooldown: 6, hold: 2.4 },
  { id: 'on_fire', file: 'announcer_07_on_fire', subtitle: '미쳐 날뛰고 있습니다!', priority: 75, cooldown: 6, hold: 2.4 },
  { id: 'attackers_win', file: 'announcer_08_attackers_win', subtitle: '공격팀 승리', priority: 50, cooldown: 2, hold: 2.2 },
  { id: 'defenders_win', file: 'announcer_09_defenders_win', subtitle: '수비팀 승리', priority: 50, cooldown: 2, hold: 2.2 }
];

const SFX_FILES = [
  'dryfire', 'footstep_01', 'footstep_02', 'footstep_03', 'footstep_04', 'gun_classic', 'gun_operator',
  'gun_phantom', 'gun_sheriff', 'gun_vandal', 'headshot', 'hitmarker', 'kill', 'knife_swing', 'land', 'reload',
  'spike_beep', 'spike_defuse', 'spike_explode', 'spike_plant', 'intro_sub'
];

export class AudioEngine {
  constructor({ announcerEnabled = false } = {}) {
    this.ctx = null;
    this.master = null;
    this.sfxGain = null;
    this.voiceGain = null;
    this.bgmGain = null;
    this.buffers = new Map();
    this.missing = [];
    this.volume = 0.8;
    this.ready = false;
    this.unlocked = false;
    this.bgmSource = null;
    this.bgmNode = null;
    this.bgmFadeTimer = null;
    this.bgmPending = false;
    this.onSubtitle = null;
    this.announcerEnabled = !!announcerEnabled; // v0.7.2: off by default
    this.announcerLoadPromise = null;
    this.currentCue = null;
    this.cueQueue = [];
    this.cueOrder = 0;
    this.lastCueTime = new Map();
    this.subtitleTimer = null;
  }

  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.volume;
    this.master.connect(this.ctx.destination);
    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = 0.9;
    this.sfxGain.connect(this.master);
    this.voiceGain = this.ctx.createGain();
    this.voiceGain.gain.value = 1.0;
    this.voiceGain.connect(this.master);
    this.bgmGain = this.ctx.createGain();
    this.bgmGain.gain.value = 0.42;
    this.bgmGain.connect(this.master);
  }

  async unlock() {
    this.init();
    if (this.ctx.state !== 'running') {
      try { await this.ctx.resume(); } catch (e) { /* stays suspended until next gesture */ }
    }
    this.unlocked = this.ctx.state === 'running';
    if (this.unlocked && this.bgmPending) {
      this.bgmPending = false;
      this.startLobbyBgm();
    }
    return this.unlocked;
  }

  setVolume(v) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.master) this.master.gain.value = this.volume;
  }

  async preloadFiles(files, onEach) {
    this.init();
    const jobs = [];
    for (const { key, url } of files) {
      jobs.push((async () => {
        try {
          const res = await fetch(url);
          if (!res.ok) throw new Error(`${res.status}`);
          const ab = await res.arrayBuffer();
          const buf = await new Promise((resolve, reject) => {
            this.ctx.decodeAudioData(ab, resolve, reject);
          });
          this.buffers.set(key, buf);
        } catch (e) {
          this.missing.push(key);
          console.warn('[audio] missing', key, e.message || e);
        }
        if (onEach) onEach();
      })());
    }
    await Promise.all(jobs);
    this.ready = true;
  }

  preload(onProgress) {
    const files = [];
    for (const k of SFX_FILES) files.push({ key: k, url: `./audio/sfx_${k}.mp3` });
    // v0.7.2: TTS announcer clips are only fetched when the announcer voice is enabled
    // (settings toggle, default OFF). Turning it on later calls loadAnnouncers().
    if (this.announcerEnabled) {
      for (const c of ANNOUNCER_CUES) files.push({ key: c.file, url: `./audio/announcer/${c.file}.mp3` });
    }
    files.push({ key: 'bgm_lobby', url: './audio/bgm_lobby.mp3' });
    let done = 0;
    return this.preloadFiles(files, () => {
      done++;
      if (onProgress) onProgress(done / files.length);
    });
  }

  // v0.7.2: announcer voice is off by default — fetch the clips (audio/announcer/*.mp3) only
  // when the user turns the voice toggle on. Recorded lines can replace these files 1:1.
  loadAnnouncers() {
    if (!this.announcerLoadPromise) {
      this.init();
      const files = ANNOUNCER_CUES
        .filter(c => !this.buffers.has(c.file))
        .map(c => ({ key: c.file, url: `./audio/announcer/${c.file}.mp3` }));
      this.announcerLoadPromise = files.length ? this.preloadFiles(files) : Promise.resolve();
    }
    return this.announcerLoadPromise;
  }

  setAnnouncerEnabled(on) {
    this.announcerEnabled = !!on;
    if (this.announcerEnabled) this.loadAnnouncers();
  }

  playSfx(key, { volume = 1, rate = 1 } = {}) {
    if (!this.ctx) return;
    const buf = this.buffers.get(key);
    if (!buf) return;
    const start = () => {
      if (!this.ctx || this.ctx.state !== 'running') return;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = rate;
      const g = this.ctx.createGain();
      g.gain.value = volume;
      src.connect(g); g.connect(this.sfxGain);
      src.start(0);
    };
    // v0.7.1: iOS Safari — if a sound is requested while the context is still suspended, resume
    // inside this gesture and start the source right after the context is actually running.
    if (this.ctx.state !== 'running') {
      this.ctx.resume().then(start).catch(() => {});
    } else {
      start();
    }
  }

  startLobbyBgm() {
    if (this.bgmSource) return;
    if (!this.ctx || !this.buffers.has('bgm_lobby')) return;
    this.bgmPending = false;
    if (this.ctx.state !== 'running') { this.bgmPending = true; return; }
    const src = this.ctx.createBufferSource();
    src.buffer = this.buffers.get('bgm_lobby');
    src.loop = true;
    const g = this.ctx.createGain();
    const now = this.ctx.currentTime;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.85, now + 1.8);
    src.connect(g); g.connect(this.bgmGain);
    src.start(0);
    this.bgmSource = src;
    this.bgmNode = g;
  }

  stopLobbyBgm(fade = 0.7) {
    this.bgmPending = false;
    if (!this.bgmSource) return;
    const src = this.bgmSource, g = this.bgmNode;
    this.bgmSource = null; this.bgmNode = null;
    if (this.ctx && g) {
      const now = this.ctx.currentTime;
      g.gain.cancelScheduledValues(now);
      g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + fade);
      try { src.stop(now + fade + 0.05); } catch (e) {}
    }
    if (this.bgmFadeTimer) clearTimeout(this.bgmFadeTimer);
    this.bgmFadeTimer = setTimeout(() => { try { src.disconnect(); } catch (e) {} }, (fade + 0.3) * 1000);
  }

  // -------------------------------------------------------------------------
  // Announcer: priority queue, no overlap, subtitles
  // -------------------------------------------------------------------------
  announce(cueId) {
    const def = ANNOUNCER_CUES.find(c => c.id === cueId);
    if (!def) return false;
    const now = performance.now();
    const last = this.lastCueTime.get(cueId) || -1e9;
    if (now - last < def.cooldown * 1000) return false;
    if (this.currentCue) {
      if (def.priority > this.currentCue.def.priority) {
        this.interruptCurrent();
      } else {
        if (!this.cueQueue.some(q => q.def.id === cueId)) {
          this.cueQueue.push({ def, order: this.cueOrder++ });
          this.cueQueue.sort((a, b) => (b.def.priority - a.def.priority) || (a.order - b.order));
        }
        return true;
      }
    }
    this.startCue(def);
    return true;
  }

  interruptCurrent() {
    const cur = this.currentCue;
    this.currentCue = null;
    if (cur && cur.fallbackTimer) clearTimeout(cur.fallbackTimer);
    if (cur && cur.source) {
      try { cur.source.onended = null; cur.source.stop(); } catch (e) {}
    }
  }

  startCue(def) {
    this.lastCueTime.set(def.id, performance.now());
    // v0.7.2: TTS voice OFF by default — subtitles stay on, only the mp3 playback is skipped.
    const voiceBuf = this.announcerEnabled ? this.buffers.get(def.file) : null;
    const dur = voiceBuf ? voiceBuf.duration : 0;
    const hold = voiceBuf ? Math.max(1.8, dur + 0.55) : (def.hold || 2.2);
    this.currentCue = { def, source: null, fallbackTimer: null };
    if (this.onSubtitle) {
      this.onSubtitle({ text: def.subtitle, cue: def.id, duration: hold });
    }
    if (voiceBuf && this.ctx && this.ctx.state === 'running') {
      const src = this.ctx.createBufferSource();
      src.buffer = voiceBuf;
      const g = this.ctx.createGain();
      g.gain.value = 1.0;
      src.connect(g); g.connect(this.voiceGain);
      src.onended = () => {
        if (this.currentCue && this.currentCue.source === src) {
          this.currentCue = null;
          setTimeout(() => this.nextCue(), 70);
        }
      };
      this.currentCue.source = src;
      src.start();
    } else {
      // Subtitle-only mode (v0.7.2 default) or suspended/no clip — hold the subtitle, then advance.
      this.currentCue.fallbackTimer = setTimeout(() => {
        if (this.currentCue) {
          this.currentCue = null;
          this.nextCue();
        }
      }, hold * 1000);
    }
  }

  nextCue() {
    if (this.cueQueue.length === 0) return;
    const next = this.cueQueue.shift();
    this.startCue(next.def);
  }

  resetQueue() {
    this.interruptCurrent();
    this.cueQueue.length = 0;
  }
}
