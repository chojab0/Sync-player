/* =========================================================================
   시계 · 소리 — Apple(iOS) 시계 앱의 실제 알람·벨소리 음원을 그대로 튼다.
   · sounds/*.m4a : iPhone Library/Ringtones 안의 Apple 원본 (AAC 112k 로 경량화)
   · 원본이 없는 이름은 예전처럼 Web Audio API 합성음으로 폴백
   기본 10종 + 클래식 26종 = 36종 (그중 33종이 Apple 오리지널 음원)
   ========================================================================= */
(function (global) {
  'use strict';

  /* ---------------------------- 엔진 상태 ---------------------------- */
  let ctx = null, master = null, IR = null, noiseBuf = null;
  let S = null;                 // 현재 세션(출력 버스 + 리버브)
  let timer = null;             // 룩어헤드 스케줄러 타이머
  let token = 0;                // 재생 세대 — 늦게 도착한 예약을 버린다
  let currentId = null;

  /* ------------------- 음원 파일 재생기(HTMLAudioElement) ------------------- */
  const AU = new Map();         // id -> <audio>; 첫 제스처 때 만들어 두면 타이머 재생이 막히지 않는다
  let au = null;                // 지금 울리고 있는 엘리먼트
  let previewSeq = 0;           // 미리듣기 예약 취소용
  const SILENT = 'data:audio/wav;base64,UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YZABAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA';

  function boot() {
    if (ctx) return ctx;
    const AC = global.AudioContext || global.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC({ latencyHint: 'interactive' });
    master = ctx.createGain();
    master.gain.value = 0.9;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -15; comp.knee.value = 22; comp.ratio.value = 2.6;
    comp.attack.value = 0.004; comp.release.value = 0.25;
    master.connect(comp);
    comp.connect(ctx.destination);
    IR = makeIR(2.9, 3.0);
    noiseBuf = makeNoise(2.6);
    return ctx;
  }

  function unlock() {
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(function () {});
    primeMedia();
  }

  // 사파리는 사용자 제스처가 있어야 스크립트가 소리를 틀 수 있다.
  // 첫 터치/키 입력 때 조용한 소리를 한 번 재생해 페이지의 미디어 잠금을 열어 둔다.
  let primed = false;
  function primeMedia() {
    if (primed) return;
    primed = true;
    try {
      const a = new Audio(SILENT);
      a.volume = 0.001;
      const p = a.play();
      if (p && p.catch) p.catch(function () {});
      setTimeout(function () { try { a.pause(); } catch (e) {} }, 80);
    } catch (e) { /* 열지 못해도 합성음은 난다 */ }
  }

  function audioFor(s) {
    let a = AU.get(s.id);
    if (a) return a;
    a = new Audio();
    a.src = s.src;
    a.preload = 'auto';
    a.playsInline = true;
    a.loop = true;
    a.volume = 1;
    AU.set(s.id, a);
    return a;
  }

  // 미리 받아 두기 + 무음으로 한 번 재생해 잠금을 풀어 두기(알람이 제때 울리도록)
  function warm(id) {
    const s = BY_ID[id];
    if (!s || !s.src) return;
    const a = audioFor(s);
    try {
      a.muted = true;
      const p = a.play();
      const back = function () {
        try { a.muted = false; } catch (e) {}
        if (au === a) return;              // 이미 미리듣기·알람이 쓰고 있으면 건드리지 않는다
        try { a.pause(); a.currentTime = 0; } catch (e) {}
      };
      if (p && p.then) p.then(back).catch(function () { try { a.muted = false; } catch (e) {} });
      else back();
    } catch (e) { try { a.muted = false; } catch (e2) {} }
  }

  // 엘리먼트마다 페이드 세대를 따로 둔다 — 다른 소리로 넘어갈 때 앞 엘리먼트의 페이드아웃이 끊기지 않도록
  function bumpFade(a) { a.__fade = (a.__fade || 0) + 1; return a.__fade; }

  function fadeIn(a, dur) {
    const my = bumpFade(a), t0 = Date.now();
    a.volume = 0.0001;
    (function step() {
      if (a.__fade !== my) return;
      const k = Math.min(1, (Date.now() - t0) / (dur * 1000));
      try { a.volume = Math.max(0.0001, k); } catch (e) { return; }
      if (k < 1) setTimeout(step, 16);
    })();
  }

  function stopAudio(fade) {
    const a = au;
    au = null;
    if (!a) return;
    const f = fade == null ? 0.35 : fade;
    if (f <= 0.03) {
      bumpFade(a);
      try { a.pause(); a.currentTime = 0; a.volume = 1; } catch (e) {}
      return;
    }
    const my = bumpFade(a), from = a.volume, t0 = Date.now();
    (function step() {
      if (a.__fade !== my) return;
      const k = Math.min(1, (Date.now() - t0) / (f * 1000));
      try { a.volume = Math.max(0.0001, from * (1 - k)); } catch (e) { return; }
      if (k < 1) { setTimeout(step, 16); return; }
      try { a.pause(); a.currentTime = 0; a.volume = 1; } catch (e) {}
    })();
  }

  function makeIR(dur, decay) {
    const rate = ctx.sampleRate, len = Math.floor(rate * dur);
    const buf = ctx.createBuffer(2, len, rate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const n = Math.random() * 2 - 1;
        lp = lp * 0.55 + n * 0.45;                     // 살짝 부드럽게
        const fadeIn = Math.min(1, i / (rate * 0.008));
        d[i] = lp * Math.pow(1 - t, decay) * fadeIn;
      }
    }
    return buf;
  }

  function makeNoise(dur) {
    const rate = ctx.sampleRate, len = Math.floor(rate * dur);
    const buf = ctx.createBuffer(1, len, rate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  function newSession() {
    const t = ctx.currentTime;
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, t);
    out.gain.exponentialRampToValueAtTime(1, t + 0.12);
    out.connect(master);

    const dryG = ctx.createGain();
    dryG.gain.value = 1;
    dryG.connect(out);

    const conv = ctx.createConvolver();
    conv.buffer = IR;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 5000;
    const wetG = ctx.createGain();
    wetG.gain.value = 0.85;
    conv.connect(lp); lp.connect(wetG); wetG.connect(out);

    return { out: out, dry: dryG, conv: conv };
  }

  /* ---------------------------- 연결 도우미 ---------------------------- */
  function dest(node, pan, send) {
    let n = node;
    if (pan) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, pan));
      n.connect(p); n = p;
    }
    if (S) {
      n.connect(S.dry);
      if (send) {
        const g = ctx.createGain();
        g.gain.value = send;
        n.connect(g); g.connect(S.conv);
      }
    }
  }

  function osc(type, f, t, dur) {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    o.start(t);
    o.stop(t + Math.max(0.02, dur));
    return o;
  }

  /* ---------------------------- 악기(보이스) ---------------------------- */
  // FM 벨 — 비정수 배음으로 유리·금속의 반짝임
  function bell(t, f, o) {
    o = o || {};
    const dur = o.dur || 1.9, gain = o.gain || 0.28, pan = o.pan || 0, send = o.send == null ? 0.5 : o.send;
    const car = osc('sine', f, t, dur + 0.06);
    const mod = osc('sine', f * (o.ratio || 3.01), t, dur + 0.06);
    const mg = ctx.createGain();
    const idx = o.index == null ? f * 2.4 : o.index;
    mg.gain.setValueAtTime(idx, t);
    mg.gain.exponentialRampToValueAtTime(Math.max(0.2, idx * 0.03), t + dur * 0.5);
    mod.connect(mg); mg.connect(car.frequency);

    const a = ctx.createGain();
    a.gain.setValueAtTime(0.0001, t);
    a.gain.linearRampToValueAtTime(gain, t + 0.006);
    a.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    car.connect(a);
    dest(a, pan, send);

    const br = o.bright == null ? 0.18 : o.bright;
    if (br > 0) {
      const s = osc('sine', f * 2.76, t, dur * 0.6);
      const sg = ctx.createGain();
      sg.gain.setValueAtTime(0.0001, t);
      sg.gain.linearRampToValueAtTime(gain * br, t + 0.004);
      sg.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.55);
      s.connect(sg);
      dest(sg, pan * 0.7, send * 1.2);
    }
  }

  // 목관 타악 — 마림바/실로폰
  function marimba(t, f, o) {
    o = o || {};
    const dur = o.dur || 0.8, gain = o.gain || 0.3, pan = o.pan || 0,
          send = o.send == null ? 0.22 : o.send, hard = o.hard == null ? 1 : o.hard;

    const a = ctx.createGain();
    a.gain.setValueAtTime(0.0001, t);
    a.gain.linearRampToValueAtTime(gain, t + 0.004);
    a.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc('sine', f, t, dur + 0.03).connect(a);

    const a2 = ctx.createGain();
    a2.gain.setValueAtTime(0.0001, t);
    a2.gain.linearRampToValueAtTime(gain * 0.4 * hard, t + 0.003);
    a2.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.22);
    osc('sine', f * 3.99, t, dur * 0.3).connect(a2);
    dest(a2, pan * 0.8, send * 0.4);
    dest(a, pan, send);
    if (hard > 0.35) tick(t, { freq: f * 3.2, gain: 0.045 * hard, pan: pan });
  }

  // 나무·돌 클릭
  function tick(t, o) {
    o = o || {};
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = o.freq || 2400;
    bp.Q.value = o.q || 4;
    const g = ctx.createGain();
    const d = o.dur || 0.035;
    g.gain.setValueAtTime(o.gain == null ? 0.08 : o.gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    src.connect(bp); bp.connect(g);
    dest(g, o.pan || 0, 0.12);
    src.start(t, Math.random() * 1.4, d + 0.02);
  }

  // 뜯는 소리 — 하프/칼림바
  function pluck(t, f, o) {
    o = o || {};
    const dur = o.dur || 1.0, gain = o.gain || 0.26, pan = o.pan || 0, send = o.send == null ? 0.4 : o.send;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(Math.min(13000, f * (o.bright || 9)), t);
    lp.frequency.exponentialRampToValueAtTime(Math.max(200, f * 2.2), t + dur * 0.9);
    osc('triangle', f, t, dur + 0.05).connect(lp);
    lp.connect(g);
    dest(g, pan, send);
  }

  // 맑은 사인 — 종·플루트·스윕
  function tone(t, f, o) {
    o = o || {};
    const dur = o.dur || 1, gain = o.gain || 0.2, attack = o.attack || 0.005,
          pan = o.pan || 0, send = o.send == null ? 0.3 : o.send;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const o1 = osc(o.type || 'sine', f, t, dur + 0.05);
    if (o.to) o1.frequency.exponentialRampToValueAtTime(Math.max(20, o.to), t + dur);
    o1.connect(g);
    dest(g, pan, send);
  }

  // 사각파 비프 — 알람/신호
  function beep(t, f, o) {
    o = o || {};
    const dur = o.dur || 0.11, gain = o.gain || 0.12, pan = o.pan || 0;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.004);
    g.gain.setValueAtTime(gain, t + dur * 0.72);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const o1 = osc(o.type || 'square', f, t, dur + 0.02);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = o.lp || 3200;
    o1.connect(lp); lp.connect(g);
    dest(g, pan, o.send == null ? 0.12 : o.send);
  }

  // 패드 — 부드러운 화음
  function pad(t, f, o) {
    o = o || {};
    const dur = o.dur || 3, gain = o.gain || 0.1, attack = o.attack || 0.6,
          pan = o.pan || 0, send = o.send == null ? 0.6 : o.send;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.setValueAtTime(gain, t + Math.max(attack, dur - 0.5));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = o.cut || 1400;
    lp.Q.value = 0.4;
    const det = o.detune == null ? 5 : o.detune;
    [-det, det].forEach(function (c) {
      const o1 = osc(o.type || 'sine', f, t, dur + 0.1);
      o1.detune.setValueAtTime(c, t);
      o1.connect(lp);
    });
    lp.connect(g);
    dest(g, pan, send);
  }

  // 낮은 쿵 — 심장 박동 같은 바닥
  function thump(t, o) {
    o = o || {};
    const dur = o.dur || 0.45, gain = o.gain || 0.3, pan = o.pan || 0;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const o1 = osc('sine', o.f0 || 110, t, dur + 0.05);
    o1.frequency.exponentialRampToValueAtTime(o.f1 || 46, t + dur * 0.8);
    o1.connect(g);
    dest(g, pan, 0.15);
  }

  // 바람·파도 — 여과된 노이즈 스웰
  function air(t, o) {
    o = o || {};
    const dur = o.dur || 2.4, gain = o.gain || 0.05, pan = o.pan || 0,
          attack = o.attack == null ? dur * 0.5 : o.attack;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    src.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = o.q || 1.1;
    bp.frequency.setValueAtTime(o.f0 || 500, t);
    bp.frequency.exponentialRampToValueAtTime(o.f1 || 1400, t + dur * 0.6);
    bp.frequency.exponentialRampToValueAtTime(o.f0 || 500, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(bp); bp.connect(g);
    dest(g, pan, o.send == null ? 0.3 : o.send);
    src.start(t); src.stop(t + dur + 0.06);
  }

  // 부엉이 울음 — 비브라토가 붙은 낮은 사인
  function hoot(t, o) {
    o = o || {};
    const dur = o.dur || 0.55, gain = o.gain || 0.15, pan = o.pan || 0, f = o.f || 360;
    const o1 = osc('sine', f, t, dur + 0.06);
    o1.frequency.setValueAtTime(f, t);
    o1.frequency.exponentialRampToValueAtTime(f * 0.82, t + dur);
    const vib = ctx.createOscillator();
    vib.frequency.value = 5.5;
    const vg = ctx.createGain();
    vg.gain.value = f * 0.02;
    vib.connect(vg); vg.connect(o1.frequency);
    vib.start(t); vib.stop(t + dur + 0.02);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.07);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o1.connect(g);
    dest(g, pan, 0.45);
  }

  // 물방울
  function drop(t, f, o) {
    o = o || {};
    tone(t, f, { dur: o.dur || 0.34, gain: o.gain || 0.22, to: f * 0.45,
                 send: 0.55, pan: o.pan || 0, attack: 0.003 });
    tick(t, { freq: f * 1.4, gain: 0.025, pan: o.pan || 0 });
  }

  /* ============================ 사운드 목록 ============================ */
  /* 기본 — iOS 시계의 기본 알람 묶음 */
  const SOUNDS = [
    { id: 'radial', name: '래디얼', group: 'base', note: '기본 설정', loop: 1.82, src: 'sounds/radial.m4a',
      phrase: function (t) {
        thump(t, { gain: 0.34, f0: 120, f1: 52, dur: 0.5 });
        tone(t + 0.01, 440, { dur: 0.95, gain: 0.14, attack: 0.012, send: 0.5 });
        tone(t + 0.02, 880, { dur: 0.6, gain: 0.06, attack: 0.008, send: 0.55 });
        tone(t + 0.30, 659.25, { dur: 0.95, gain: 0.10, attack: 0.012, send: 0.5 });
        pad(t, 220, { dur: 1.75, gain: 0.06, attack: 0.5, send: 0.5 });
      } },

    { id: 'reflection', name: '반향', group: 'base', loop: 2.9, src: 'sounds/reflection.m4a',
      phrase: function (t) {
        [659.25, 987.77, 830.61, 1318.51].forEach(function (f, i) {
          pluck(t + i * 0.17, f, { dur: 1.6, gain: 0.2, pan: i % 2 ? 0.35 : -0.35, send: 0.6 });
        });
        bell(t + 0.72, 1046.5, { dur: 1.9, gain: 0.11, send: 0.7 });
        pad(t, 329.63, { dur: 2.6, gain: 0.05, attack: 0.9 });
      } },

    { id: 'steps', name: '걸음', group: 'base', loop: 2.4, src: 'sounds/steps.m4a',
      phrase: function (t) {
        [[0, 196], [0.30, 261.63], [0.60, 196], [0.90, 329.63], [1.20, 196], [1.50, 293.66]]
          .forEach(function (p, i) {
            marimba(t + p[0], p[1], { dur: 0.55, gain: 0.26, pan: i % 2 ? 0.2 : -0.2, send: 0.18, hard: 0.7 });
            thump(t + p[0], { gain: 0.12, f0: 150, f1: 70, dur: 0.22 });
          });
      } },

    { id: 'early-riser', name: '기상', group: 'base', loop: 2.8, src: 'sounds/early-riser.m4a',
      phrase: function (t) {
        [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
          marimba(t + i * 0.13, f, { dur: 0.7, gain: 0.24, pan: (i - 1.5) * 0.2 });
        });
        bell(t + 0.58, 1046.5, { dur: 1.6, gain: 0.16 });
        [659.25, 783.99, 987.77, 1318.51].forEach(function (f, i) {
          marimba(t + 1.15 + i * 0.12, f, { dur: 0.7, gain: 0.19, pan: (i - 1.5) * 0.2 });
        });
      } },

    { id: 'droplets', name: '물방울', group: 'base', loop: 3.2, src: 'sounds/droplets.m4a',
      phrase: function (t) {
        drop(t, 1240, { gain: 0.24 });
        drop(t + 0.44, 1660, { gain: 0.18, pan: 0.3 });
        drop(t + 0.98, 930, { gain: 0.22, pan: -0.3 });
        drop(t + 1.52, 1420, { gain: 0.17, pan: 0.2 });
        drop(t + 2.20, 1100, { gain: 0.2 });
        pad(t, 523.25, { dur: 3, gain: 0.035, attack: 1.2, send: 0.7 });
      } },

    { id: 'breeze', name: '산들바람', group: 'base', loop: 4.0, note: '합성음 · Apple 원본 없음',
      phrase: function (t) {
        air(t, { dur: 3.2, gain: 0.06, f0: 420, f1: 1200, q: 1.0, attack: 1.4 });
        pad(t, 440, { dur: 3.6, gain: 0.05, attack: 1.4, send: 0.7 });
        pad(t + 0.2, 659.25, { dur: 3.2, gain: 0.033, attack: 1.6, send: 0.7 });
        bell(t + 1.4, 1318.51, { dur: 2.2, gain: 0.06, send: 0.85, bright: 0.3 });
      } },

    { id: 'pebbles', name: '조약돌', group: 'base', loop: 2.6, note: '합성음 · Apple 원본 없음',
      phrase: function (t) {
        [[0, 2100], [0.16, 2600], [0.42, 1750], [0.58, 3000], [0.76, 2300], [1.02, 1950], [1.24, 2750]]
          .forEach(function (p, i) { tick(t + p[0], { freq: p[1], gain: 0.11, pan: i % 2 ? 0.3 : -0.3 }); });
        marimba(t, 196, { dur: 0.6, gain: 0.18, hard: 0.5 });
        marimba(t + 0.9, 246.94, { dur: 0.6, gain: 0.15, hard: 0.5 });
      } },

    { id: 'silk', name: '실크', group: 'base', loop: 3.9, src: 'sounds/silk.m4a',
      phrase: function (t) {
        [261.63, 329.63, 392].forEach(function (f, i) {
          pad(t, f, { dur: 2.2, gain: 0.06, attack: 0.7, send: 0.6, pan: (i - 1) * 0.2 });
        });
        [293.66, 349.23, 440].forEach(function (f, i) {
          pad(t + 1.9, f, { dur: 2.2, gain: 0.055, attack: 0.7, send: 0.6, pan: (i - 1) * 0.2 });
        });
        bell(t + 0.3, 1046.5, { dur: 2.4, gain: 0.055, send: 0.8, bright: 0.35 });
      } },

    { id: 'leap', name: '도약', group: 'base', loop: 2.4, note: '합성음 · Apple 원본 없음',
      phrase: function (t) {
        tone(t, 261.63, { dur: 0.26, gain: 0.15, to: 523.25, send: 0.3 });
        tone(t + 0.02, 523.25, { dur: 0.5, gain: 0.09, send: 0.4 });
        tone(t + 0.55, 392, { dur: 0.26, gain: 0.15, to: 783.99, send: 0.3 });
        tone(t + 0.57, 783.99, { dur: 0.5, gain: 0.09, send: 0.4 });
        bell(t + 1.1, 1046.5, { dur: 1.2, gain: 0.11 });
      } },

    { id: 'milky-way', name: '은하수', group: 'base', loop: 4.4, src: 'sounds/milky-way.m4a',
      phrase: function (t) {
        [[0, 1046.5, -0.4], [0.28, 1567.98, 0.35], [0.62, 1318.51, -0.2],
         [1.0, 1975.53, 0.45], [1.5, 1174.66, -0.5], [1.9, 1760, 0.3]]
          .forEach(function (p) {
            bell(t + p[0], p[1], { dur: 2.4, gain: 0.1, pan: p[2], send: 0.8, bright: 0.35 });
          });
        pad(t, 261.63, { dur: 4, gain: 0.05, attack: 1.4 });
        pad(t + 0.4, 392, { dur: 3.6, gain: 0.038, attack: 1.5 });
      } },

    /* ---------------- 클래식 ---------------- */
    { id: 'radar', name: '레이더', group: 'classic', loop: 2.0, src: 'sounds/radar.m4a',
      phrase: function (t) {
        [0, 0.18, 0.36, 0.54].forEach(function (d) {
          bell(t + d, 880, { dur: 0.42, gain: 0.2, ratio: 2.01, index: 700, bright: 0.1, send: 0.55 });
        });
        bell(t + 0.78, 1318.51, { dur: 1.1, gain: 0.16, ratio: 2.01, index: 900, bright: 0.1, send: 0.6 });
      } },

    { id: 'peak', name: '정점', group: 'classic', loop: 3.0, src: 'sounds/peak.m4a',
      phrase: function (t) {
        tone(t, 220, { dur: 0.6, gain: 0.11, to: 880, send: 0.5, attack: 0.05 });
        thump(t + 0.55, { gain: 0.3, f0: 140, f1: 50, dur: 0.6 });
        bell(t + 0.55, 1046.5, { dur: 2.4, gain: 0.19, send: 0.7 });
        bell(t + 0.58, 1567.98, { dur: 2, gain: 0.09, send: 0.7 });
      } },

    { id: 'traffic', name: '신호등', group: 'classic', loop: 1.8, src: 'sounds/traffic.m4a',
      phrase: function (t) {
        [[0, 880], [0.16, 880], [0.62, 659.25], [0.78, 659.25]].forEach(function (p) {
          beep(t + p[0], p[1], { dur: 0.12, gain: 0.1, type: 'triangle', send: 0.18 });
        });
      } },

    { id: 'circuit', name: '회로', group: 'classic', loop: 2.2, src: 'sounds/circuit.m4a',
      phrase: function (t) {
        [[0, 1318.51], [0.09, 987.77], [0.18, 1567.98], [0.27, 880],
         [0.42, 1174.66], [0.51, 1760]].forEach(function (p) {
          beep(t + p[0], p[1], { dur: 0.055, gain: 0.055, type: 'square', lp: 4200, send: 0.1 });
        });
        thump(t, { gain: 0.12, f0: 180, f1: 90, dur: 0.25 });
      } },

    { id: 'constellation', name: '성좌', group: 'classic', loop: 3.6, src: 'sounds/constellation.m4a',
      phrase: function (t) {
        [[0, 880, -0.5], [0.46, 1318.51, 0.45], [1.0, 987.77, -0.2],
         [1.66, 1567.98, 0.5], [2.2, 1174.66, -0.45]].forEach(function (p) {
          bell(t + p[0], p[1], { dur: 2.6, gain: 0.095, pan: p[2], send: 0.85, bright: 0.4, ratio: 2.76 });
        });
      } },

    { id: 'cosmic', name: '코스믹', group: 'classic', loop: 5.0, src: 'sounds/cosmic.m4a',
      phrase: function (t) {
        pad(t, 65.41, { dur: 5, gain: 0.12, attack: 1.2, cut: 600, send: 0.5 });
        pad(t, 130.81, { dur: 4.6, gain: 0.06, attack: 1.4, cut: 900 });
        bell(t + 0.5, 523.25, { dur: 3.4, gain: 0.09, send: 0.9 });
        bell(t + 2.0, 783.99, { dur: 3, gain: 0.085, send: 0.9 });
      } },

    { id: 'crystal', name: '크리스탈', group: 'classic', loop: 2.6, src: 'sounds/crystal.m4a',
      phrase: function (t) {
        [[0, 3135.96], [0.1, 2637.02], [0.2, 2093], [0.3, 1567.98]].forEach(function (p, i) {
          bell(t + p[0], p[1], { dur: 1.5, gain: 0.115, bright: 0.5, send: 0.8, pan: (i - 1.5) * 0.25 });
        });
        bell(t + 0.5, 1046.5, { dur: 2, gain: 0.07, send: 0.8 });
      } },

    { id: 'hill', name: '언덕', group: 'classic', loop: 2.8, src: 'sounds/hill.m4a',
      phrase: function (t) {
        [[0, 392], [0.36, 440], [0.72, 493.88], [1.08, 587.33], [1.44, 493.88]]
          .forEach(function (p) {
            tone(t + p[0], p[1], { dur: 0.5, gain: 0.12, attack: 0.05, send: 0.5 });
          });
        air(t, { dur: 1.9, gain: 0.02, f0: 900, f1: 1600, attack: 0.8 });
      } },

    { id: 'illuminate', name: '일루미네이트', group: 'classic', loop: 3.6, src: 'sounds/illuminate.m4a',
      phrase: function (t) {
        [261.63, 329.63, 392].forEach(function (f, i) {
          pad(t, f, { dur: 3.2, gain: 0.07, attack: 1.2, pan: (i - 1) * 0.2, send: 0.7 });
        });
        bell(t + 0.6, 1046.5, { dur: 2.2, gain: 0.1, send: 0.8 });
        bell(t + 1.3, 1318.51, { dur: 2, gain: 0.085, send: 0.8 });
        bell(t + 1.9, 1567.98, { dur: 1.8, gain: 0.075, send: 0.8 });
      } },

    { id: 'night-owl', name: '나이트 아울', group: 'classic', loop: 4.0, src: 'sounds/night-owl.m4a',
      phrase: function (t) {
        hoot(t, { f: 392, dur: 0.5, gain: 0.13 });
        hoot(t + 0.68, { f: 370, dur: 0.62, gain: 0.11 });
        pad(t, 98, { dur: 4, gain: 0.05, attack: 1.6, cut: 500 });
        tick(t + 0.3, { freq: 6000, gain: 0.012 });
      } },

    { id: 'overture', name: '개막', group: 'classic', loop: 3.0, src: 'sounds/overture.m4a',
      phrase: function (t) {
        [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
          marimba(t + i * 0.11, f, { dur: 0.6, gain: 0.22, pan: (i - 1.5) * 0.2 });
        });
        bell(t + 0.5, 1046.5, { dur: 2, gain: 0.15, send: 0.6 });
        bell(t + 0.52, 1567.98, { dur: 1.8, gain: 0.09, send: 0.6 });
        thump(t + 0.5, { gain: 0.15, f0: 120, f1: 60 });
      } },

    { id: 'playtime', name: '놀이 시간', group: 'classic', loop: 2.2, src: 'sounds/playtime.m4a',
      phrase: function (t) {
        [[0, 523.25], [0.14, 659.25], [0.30, 783.99], [0.44, 659.25], [0.62, 1046.5], [0.86, 783.99]]
          .forEach(function (p, i) {
            marimba(t + p[0], p[1], { dur: 0.5, gain: 0.21, pan: i % 2 ? 0.22 : -0.22, hard: 0.9 });
          });
      } },

    { id: 'presto', name: '프레스토', group: 'classic', loop: 1.6, src: 'sounds/presto.m4a',
      phrase: function (t) {
        [523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77, 1174.66, 987.77, 880, 783.99, 659.25]
          .forEach(function (f, i) {
            pluck(t + i * 0.07, f, { dur: 0.5, gain: 0.15, send: 0.35, pan: Math.sin(i) * 0.3 });
          });
      } },

    { id: 'wave', name: '물결', group: 'classic', loop: 3.8, src: 'sounds/wave.m4a',
      phrase: function (t) {
        air(t, { dur: 3.0, gain: 0.05, f0: 300, f1: 1100, attack: 1.2 });
        air(t + 1.9, { dur: 1.9, gain: 0.033, f0: 500, f1: 900, attack: 0.7 });
        bell(t + 1.1, 880, { dur: 2.2, gain: 0.065, send: 0.85 });
      } },

    { id: 'sencha', name: '센차', group: 'classic', loop: 3.0, src: 'sounds/sencha.m4a',
      phrase: function (t) {
        [[0, 440], [0.3, 523.25], [0.6, 659.25]].forEach(function (p, i) {
          marimba(t + p[0], p[1], { dur: 0.9, gain: 0.24, pan: (i - 1) * 0.2, send: 0.2, hard: 0.6 });
        });
        marimba(t + 0.95, 392, { dur: 1.2, gain: 0.15, hard: 0.4 });
      } },

    { id: 'signal', name: '신호', group: 'classic', loop: 1.4, src: 'sounds/signal.m4a',
      phrase: function (t) {
        beep(t, 1760, { dur: 0.08, gain: 0.075, type: 'square', lp: 5200 });
        beep(t + 0.13, 1760, { dur: 0.08, gain: 0.075, type: 'square', lp: 5200 });
        tone(t + 0.3, 1318.51, { dur: 0.25, gain: 0.045, send: 0.4 });
      } },

    { id: 'slow-rise', name: '느린 상승', group: 'classic', loop: 4.2, src: 'sounds/slow-rise.m4a',
      phrase: function (t) {
        tone(t, 261.63, { dur: 2.8, gain: 0.09, to: 1046.5, attack: 0.8, send: 0.7 });
        pad(t, 130.81, { dur: 3.4, gain: 0.06, attack: 1.2 });
        bell(t + 2.4, 1046.5, { dur: 2, gain: 0.085, send: 0.85 });
      } },

    { id: 'starlight', name: '별빛', group: 'classic', loop: 3.4, src: 'sounds/starlight.m4a',
      phrase: function (t) {
        const fs = [1567.98, 2093, 2637.02, 1760, 2349.32, 1975.53, 2793.83];
        fs.forEach(function (f, i) {
          bell(t + i * 0.42 + (i % 3) * 0.07, f, {
            dur: 1.8, gain: 0.07, pan: (i % 2 ? 1 : -1) * (0.2 + (i * 0.13) % 0.6), send: 0.9, bright: 0.5
          });
        });
        pad(t, 392, { dur: 3.4, gain: 0.03, attack: 1.2 });
      } },

    { id: 'summit', name: '정상', group: 'classic', loop: 3.2, src: 'sounds/summit.m4a',
      phrase: function (t) {
        [[0, [523.25, 659.25, 783.99]], [0.55, [587.33, 698.46, 880]],
         [1.1, [659.25, 783.99, 987.77]], [1.65, [1046.5, 1318.51, 1567.98]]]
          .forEach(function (p) {
            p[1].forEach(function (f, i) {
              bell(t + p[0], f, { dur: 1.8, gain: 0.075, send: 0.7, pan: (i - 1) * 0.22 });
            });
          });
      } },

    { id: 'twinkle', name: '반짝임', group: 'classic', loop: 2.0, src: 'sounds/twinkle.m4a',
      phrase: function (t) {
        for (let i = 0; i < 8; i++) {
          bell(t + i * 0.13, 2093 * Math.pow(2, (i % 4) / 12), {
            dur: 0.7, gain: 0.07, send: 0.7, bright: 0.5, pan: i % 2 ? 0.3 : -0.3
          });
        }
      } },

    { id: 'soar', name: '고양', group: 'classic', loop: 3.6, src: 'sounds/soar.m4a',
      phrase: function (t) {
        pad(t, 220, { dur: 3.4, gain: 0.08, attack: 1.0, cut: 1200 });
        pad(t + 0.6, 329.63, { dur: 2.6, gain: 0.06, attack: 0.9, cut: 1600 });
        tone(t + 0.9, 440, { dur: 1.8, gain: 0.055, to: 880, send: 0.7 });
        bell(t + 1.6, 1318.51, { dur: 1.8, gain: 0.085, send: 0.8 });
      } },

    { id: 'surf', name: '파도', group: 'classic', loop: 4.0, src: 'sounds/surf.m4a',
      phrase: function (t) {
        air(t, { dur: 3.2, gain: 0.06, f0: 250, f1: 900, attack: 1.5 });
        thump(t + 1.5, { gain: 0.16, f0: 90, f1: 45, dur: 0.7 });
        bell(t + 1.6, 659.25, { dur: 2, gain: 0.055, send: 0.85 });
      } },

    { id: 'marimba', name: '마림바', group: 'classic', loop: 2.6, src: 'sounds/marimba.m4a',
      phrase: function (t) {
        [[0, 523.25], [0.22, 587.33], [0.44, 659.25], [0.66, 783.99], [0.9, 659.25], [1.12, 587.33]]
          .forEach(function (p, i) {
            marimba(t + p[0], p[1], { dur: 0.7, gain: 0.235, pan: i % 2 ? 0.25 : -0.25, hard: 1 });
          });
      } },

    { id: 'harp', name: '하프', group: 'classic', loop: 3.0, src: 'sounds/harp.m4a',
      phrase: function (t) {
        const scale = [261.63, 293.66, 329.63, 392, 440, 523.25, 587.33, 659.25, 783.99, 880, 1046.5];
        scale.forEach(function (f, i) {
          pluck(t + i * 0.065, f, {
            dur: 1.4, gain: 0.155, send: 0.6, pan: (i / scale.length - 0.5) * 0.6, bright: 14
          });
        });
        bell(t + 0.75, 1046.5, { dur: 2, gain: 0.08, send: 0.8 });
      } },

    { id: 'xylophone', name: '실로폰', group: 'classic', loop: 2.4, src: 'sounds/xylophone.m4a',
      phrase: function (t) {
        [[0, 1046.5], [0.12, 1174.66], [0.24, 1318.51], [0.4, 1567.98], [0.56, 1760], [0.72, 1567.98]]
          .forEach(function (p, i) {
            marimba(t + p[0], p[1], { dur: 0.35, gain: 0.19, hard: 1.6, pan: i % 2 ? 0.3 : -0.3 });
          });
      } },

    { id: 'beep', name: '알람(비프)', group: 'classic', loop: 1.2, src: 'sounds/beep.m4a',
      phrase: function (t) {
        [[0, 880], [0.22, 880], [0.44, 880]].forEach(function (p) {
          beep(t + p[0], p[1], { dur: 0.1, gain: 0.1, type: 'square', lp: 3000 });
        });
        beep(t + 0.72, 659.25, { dur: 0.14, gain: 0.09, type: 'square', lp: 2600 });
      } }
  ];

  const BY_ID = {};
  SOUNDS.forEach(function (s) { BY_ID[s.id] = s; });

  /* ---------------------------- 재생 제어 ---------------------------- */
  function stopPlaying(fade) {
    token++;
    previewSeq++;
    if (timer) { clearTimeout(timer); timer = null; }
    currentId = null;
    stopAudio(fade);
    const old = S;
    S = null;
    if (!old || !ctx) return;
    const t = ctx.currentTime;
    try {
      old.out.gain.cancelScheduledValues(t);
      old.out.gain.setValueAtTime(Math.max(0.0001, old.out.gain.value), t);
      old.out.gain.exponentialRampToValueAtTime(0.0001, t + (fade || 0.35));
    } catch (e) { /* 무시 */ }
    setTimeout(function () {
      try { old.out.disconnect(); } catch (e) {}
      try { old.conv.disconnect(); } catch (e) {}
    }, ((fade || 0.35) + 3.4) * 1000);
  }

  function play(id, opts) {
    unlock();
    const s = BY_ID[id] || BY_ID.radial;
    stopPlaying(0.08);
    const loop = !(opts && opts.loop === false);
    currentId = s.id;

    /* Apple 원본 음원 */
    if (s.src) {
      const a = audioFor(s);
      au = a;
      try { a.currentTime = 0; } catch (e) {}
      a.loop = loop;
      a.muted = false;
      a.onended = loop ? null : function () { if (au === a) { au = null; currentId = null; } };
      const p = a.play();
      if (p && p.catch) p.catch(function () { /* 자동재생이 막히면 조용히 실패 */ });
      fadeIn(a, 0.25);
      return { id: s.id, loop: loop, src: s.src };
    }

    /* 합성음 폴백 */
    if (!boot()) return null;
    S = newSession();
    const my = ++token;
    let next = ctx.currentTime + 0.07;
    (function pump() {
      if (my !== token || !ctx) return;
      const horizon = ctx.currentTime + 1.0;
      let guard = 0;
      while (next < horizon && guard++ < 6) {
        try { s.phrase(next); } catch (e) { /* 한 소절 실패는 넘어간다 */ }
        next += s.loop;
        if (!loop) break;
      }
      if (loop) timer = setTimeout(pump, 240);
    })();
    return { id: s.id, loop: loop };
  }

  function preview(id) {
    unlock();
    const s = BY_ID[id] || BY_ID.radial;
    stopPlaying(0.1);
    currentId = s.id;

    /* Apple 원본 음원 — 한 번만 끝까지 */
    if (s.src) {
      const a = audioFor(s);
      au = a;
      try { a.currentTime = 0; } catch (e) {}
      a.loop = false;
      a.muted = false;
      a.onended = function () { if (au === a) { au = null; currentId = null; } };
      const p = a.play();
      if (p && p.catch) p.catch(function () {});
      fadeIn(a, 0.15);
      // 긴 음원(기상·물방울처럼 1분짜리)이 목록을 닫은 뒤에도 계속 울리지 않게 15초에서 자른다
      const seq = previewSeq;
      setTimeout(function () {
        if (seq === previewSeq && au === a) stopPlaying(0.6);
      }, 15000);
      return;
    }

    /* 합성음 폴백 */
    if (!boot()) return;
    S = newSession();
    const my = ++token;
    const t0 = ctx.currentTime + 0.06;
    try { s.phrase(t0); } catch (e) {}
    if (s.loop > 2.2) { try { s.phrase(t0 + s.loop); } catch (e) {} }
    const dur = Math.min(s.loop * (s.loop > 2.2 ? 2 : 1), 4.2);
    setTimeout(function () { if (my === token) stopPlaying(0.7); }, dur * 1000);
  }

  global.ClockSound = {
    sounds: SOUNDS,
    boot: boot,
    unlock: unlock,
    play: play,
    preview: preview,
    warm: warm,
    stop: stopPlaying,
    playingId: function () { return currentId; },
    state: function () { return ctx ? ctx.state : 'none'; },
    nameOf: function (id) { return (BY_ID[id] || BY_ID.radial).name; },
    has: function (id) { return !!BY_ID[id]; },
    // 어떤 사운드가 Apple 원본 음원이고 어떤 것이 합성음인지
    isOriginal: function (id) { return !!(BY_ID[id] && BY_ID[id].src); },
    sourceOf: function (id) { const s = BY_ID[id]; return s ? (s.src || null) : null; },
    // 지금 재생 중인 파일의 상태(확인·디버깅용)
    playing: function () {
      if (!au) return null;
      return {
        id: currentId, src: au.currentSrc || au.src, paused: au.paused,
        t: Math.round(au.currentTime * 100) / 100, duration: au.duration,
        loop: au.loop, volume: Math.round(au.volume * 100) / 100, muted: au.muted
      };
    }
  };
})(window);
