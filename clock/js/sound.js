/* =========================================================================
   시계 · 소리 — iOS 시계 앱의 실제 알람·벨소리 원본을 그대로 튼다.
   · sounds/*.m4a : iPhone Library/Ringtones · ToneLibrary.framework 원본을
                    다시 인코딩하지 않고(-c copy) 그대로 담았다.
   · 목록·이름·순서는 iOS 26 한국어판 시계 앱의 사운드 목록과 같다.
     (기본 26행 + 반향 하위 7종, 클래식 52종)

   재생 엔진 (2026-12-17)
   · AudioContext + decodeAudioData + AudioBufferSourceNode(loop=true) 로
     '완전 갭리스' 반복 재생을 한다. <audio loop> 는 AAC 앞뒤 패딩 때문에
     한 바퀴마다 40~50ms 씩 끊기므로 1순위 엔진에서 밀어냈다.
   · 디코딩한 버퍼에서 파일 앞의 인코더 프라이밍 무음(2112 샘플 ≈ 48ms)만
     잘라 낸다. 원본 파일은 손대지 않는다(Apple 원본 스트림 유지).
   · 디코딩·AudioContext 를 못 쓰는 브라우저에서만 <audio> 로 폴백한다.
   ========================================================================= */
(function (global) {
  'use strict';

  /* ---------------------------- 재생기 상태 ---------------------------- */
  const AU = new Map();         // id -> <audio> : 폴백 전용 (디코딩이 안 될 때)
  const BUF = new Map();        // id -> Promise<{ buffer, trim }> : 갭리스 재생용 디코딩 결과
  let actx = null;              // AudioContext — 첫 손가락 터치에서 만들고 연다
  let master = null;            // 전체 음량 노드
  let cur = null;               // 지금 울리고 있는 소리
  let currentId = null;         // 지금 울리고 있는 사운드 id
  let playSeq = 0;              // 재생 세대 — 늦게 도착한 디코딩 결과를 버린다
  let previewTimer = null;      // 미리듣기 안전 타임아웃
  const PREVIEW_MAX = 30000;    // 미리듣기는 이만큼(30초)만 — 시트를 닫으면 바로 멈춘다

  // 사파리는 사용자 제스처가 있어야 스크립트가 소리를 틀 수 있다.
  // 첫 터치/키 입력 때 조용한 소리를 한 번 재생해 페이지의 미디어 잠금을 열어 둔다.
  const SILENT = 'data:audio/wav;base64,UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YZABAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA';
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
    } catch (e) { /* 열지 못해도 그냥 간다 */ }
  }

  /* ---------------------------- AudioContext ---------------------------- */
  function makeCtx() {
    if (actx) return actx;
    const AC = global.AudioContext || global.webkitAudioContext;
    if (!AC) return null;
    try { actx = new AC({ latencyHint: 'interactive' }); }
    catch (e) {
      try { actx = new AC(); } catch (e2) { actx = null; }
    }
    if (!actx) return null;
    try {
      master = actx.createGain();
      master.gain.value = 1;
      master.connect(actx.destination);
    } catch (e) { master = null; }
    if (actx.addEventListener) {
      actx.addEventListener('statechange', function () {
        // 화면을 껐다 켜거나 다른 앱을 다녀오면 iOS 가 컨텍스트를 잠근다 — 풀어 준다
        if (actx && actx.state === 'suspended' && !document.hidden) {
          const p = actx.resume();
          if (p && p.catch) p.catch(function () {});
        }
      });
    }
    return actx;
  }

  // 제스처(터치·키) 안에서 부른다 — 잠긴 컨텍스트를 연다
  function openCtx() {
    const c = makeCtx();
    if (!c) return null;
    if (c.state !== 'running' && c.resume) {
      const p = c.resume();
      if (p && p.catch) p.catch(function () {});
    }
    return c;
  }

  function unlock() {
    primeMedia();                  // 폴백(<audio>) 쪽 잠금 해제
    const c = openCtx();
    if (!c) return;
    try {
      // iOS 는 제스처 안에서 실제로 소리를 한 번 내야 컨텍스트가 확실히 열린다
      const b = c.createBuffer(1, 1, c.sampleRate || 44100);
      const n = c.createBufferSource();
      n.buffer = b;
      n.connect(c.destination);
      n.start(0);
    } catch (e) { /* 열리면 그만 */ }
  }

  // 예전 이름(합성음 시절 id 등)을 지금 id로 옮겨 준다.
  const ALIAS = {
    breeze: 'valley', pebbles: 'dollop', leap: 'daybreak',
    peak: 'apex', traffic: 'beacon', crystal: 'crystals', hill: 'hillside',
    overture: 'opening', wave: 'ripples', surf: 'waves',
    starlight: 'stargaze', soar: 'uplift', beep: 'alarm'
  };

  /* ============================ 사운드 목록 ============================ */
  /* 기본 — iOS 시계 앱 사운드 목록의 위쪽 묶음 */
  const BASE = [
    { id: 'radial', name: '래디얼(기본 설정)', src: 'sounds/radial.m4a' },
    { id: 'steps', name: '걸음', src: 'sounds/steps.m4a' },
    { id: 'valley', name: '골짜기', src: 'sounds/valley.m4a' },
    { id: 'dollop', name: '돌롭', src: 'sounds/dollop.m4a' },
    { id: 'mercury', name: '머큐리', src: 'sounds/mercury.m4a' },
    { id: 'seedling', name: '묘목', src: 'sounds/seedling.m4a' },
    { id: 'chalet', name: '샬레', src: 'sounds/chalet.m4a' },
    { id: 'breaking', name: '속보', src: 'sounds/breaking.m4a' },
    { id: 'shelter', name: '쉘터', src: 'sounds/shelter.m4a' },
    { id: 'scavenger', name: '스캐빈저', src: 'sounds/scavenger.m4a' },
    { id: 'storytime', name: '스토리타임', src: 'sounds/storytime.m4a' },
    { id: 'sprinkles', name: '스프링클스', src: 'sounds/sprinkles.m4a' },
    { id: 'arpeggio', name: '아르페지오', src: 'sounds/arpeggio.m4a' },
    { id: 'unfold', name: '언폴드', src: 'sounds/unfold.m4a' },
    { id: 'journey', name: '여정', src: 'sounds/journey.m4a' },
    { id: 'milky-way', name: '은하수', src: 'sounds/milky-way.m4a' },
    { id: 'little-bird', name: '작은새', src: 'sounds/little-bird.m4a' },
    { id: 'chirp', name: '지저귐', src: 'sounds/chirp.m4a' },
    { id: 'departure', name: '출발', src: 'sounds/departure.m4a' },
    { id: 'canopy', name: '캐노피', src: 'sounds/canopy.m4a' },
    { id: 'kettle', name: '케틀', src: 'sounds/kettle.m4a' },
    { id: 'quad', name: '쿼드', src: 'sounds/quad.m4a' },
    { id: 'tease', name: '티저', src: 'sounds/tease.m4a' },
    { id: 'tilt', name: '틸트', src: 'sounds/tilt.m4a' },
    { id: 'daybreak', name: '해뜰녘', src: 'sounds/daybreak.m4a' }
  ];

  /* 반향 — iOS 처럼 한 줄을 펼치면 하위 버전이 나온다 */
  const REFLECTION = [
    { id: 'reflection', name: '기본 설정', src: 'sounds/reflection.m4a' },
    { id: 'reflection-surge', name: '고조', src: 'sounds/reflection-surge.m4a' },
    { id: 'reflection-buoyant', name: '떠오름', src: 'sounds/reflection-buoyant.m4a' },
    { id: 'reflection-dreamer', name: '몽상가', src: 'sounds/reflection-dreamer.m4a' },
    { id: 'reflection-pond', name: '연못', src: 'sounds/reflection-pond.m4a' },
    { id: 'reflection-echo', name: '울림', src: 'sounds/reflection-echo.m4a' },
    { id: 'reflection-pop', name: '팝', src: 'sounds/reflection-pop.m4a' }
  ];

  /* 클래식 — iOS 한국어판 이름 순서 그대로 */
  const CLASSIC = [
    { id: 'bark', name: '개 짖는 소리', src: 'sounds/bark.m4a' },
    { id: 'alarm', name: '경보기', src: 'sounds/alarm.m4a' },
    { id: 'boing', name: '공 튀기는 소리', src: 'sounds/boing.m4a' },
    { id: 'sci-fi', name: '공상과학', src: 'sounds/sci-fi.m4a' },
    { id: 'stargaze', name: '공상음', src: 'sounds/stargaze.m4a' },
    { id: 'bulletin', name: '공지음', src: 'sounds/bulletin.m4a' },
    { id: 'old-car-horn', name: '구식 자동차 경적', src: 'sounds/old-car-horn.m4a' },
    { id: 'crickets', name: '귀뚜라미 소리', src: 'sounds/crickets.m4a' },
    { id: 'digital', name: '기계음', src: 'sounds/digital.m4a' },
    { id: 'strum', name: '기타', src: 'sounds/strum.m4a' },
    { id: 'sencha', name: '녹차', src: 'sounds/sencha.m4a' },
    { id: 'playtime', name: '놀이 시간', src: 'sounds/playtime.m4a' },
    { id: 'slow-rise', name: '느린 상승', src: 'sounds/slow-rise.m4a' },
    { id: 'opening', name: '도입음', src: 'sounds/opening.m4a' },
    { id: 'robot', name: '로보트 소리', src: 'sounds/robot.m4a' },
    { id: 'marimba', name: '마림바', src: 'sounds/marimba.m4a' },
    { id: 'waves', name: '물결', src: 'sounds/waves.m4a' },
    { id: 'twinkle', name: '반짝반짝', src: 'sounds/twinkle.m4a' },
    { id: 'radiate', name: '발산', src: 'sounds/radiate.m4a' },
    { id: 'night-owl', name: '밤부엉이', src: 'sounds/night-owl.m4a' },
    { id: 'constellation', name: '별자리', src: 'sounds/constellation.m4a' },
    { id: 'blues', name: '블루스', src: 'sounds/blues.m4a' },
    { id: 'hillside', name: '산비탈', src: 'sounds/hillside.m4a' },
    { id: 'uplift', name: '상승음', src: 'sounds/uplift.m4a' },
    { id: 'sonar', name: '수중 음파 탐지기', src: 'sounds/sonar.m4a' },
    { id: 'circuit', name: '순환음', src: 'sounds/circuit.m4a' },
    { id: 'time-passing', name: '시계바늘 움직임', src: 'sounds/time-passing.m4a' },
    { id: 'signal', name: '신호', src: 'sounds/signal.m4a' },
    { id: 'beacon', name: '신호음', src: 'sounds/beacon.m4a' },
    { id: 'xylophone', name: '실로폰', src: 'sounds/xylophone.m4a' },
    { id: 'silk', name: '실크', src: 'sounds/silk.m4a' },
    { id: 'duck', name: '오리 소리', src: 'sounds/duck.m4a' },
    { id: 'motorcycle', name: '오토바이', src: 'sounds/motorcycle.m4a' },
    { id: 'cosmic', name: '우주', src: 'sounds/cosmic.m4a' },
    { id: 'illuminate', name: '일루미네이트', src: 'sounds/illuminate.m4a' },
    { id: 'radar', name: '전파 탐지기', src: 'sounds/radar.m4a' },
    { id: 'old-phone', name: '전화 벨소리', src: 'sounds/old-phone.m4a' },
    { id: 'apex', name: '절정', src: 'sounds/apex.m4a' },
    { id: 'summit', name: '정점', src: 'sounds/summit.m4a' },
    { id: 'bell-tower', name: '종탑 소리', src: 'sounds/bell-tower.m4a' },
    { id: 'chimes', name: '차임벨', src: 'sounds/chimes.m4a' },
    { id: 'doorbell', name: '초인종 소리', src: 'sounds/doorbell.m4a' },
    { id: 'crystals', name: '크리스탈', src: 'sounds/crystals.m4a' },
    { id: 'timba', name: '타악기', src: 'sounds/timba.m4a' },
    { id: 'trill', name: '트릴', src: 'sounds/trill.m4a' },
    { id: 'ripples', name: '파장', src: 'sounds/ripples.m4a' },
    { id: 'presto', name: '프레스토', src: 'sounds/presto.m4a' },
    { id: 'piano-riff', name: '피아노 연주', src: 'sounds/piano-riff.m4a' },
    { id: 'pinball', name: '핀볼 소리', src: 'sounds/pinball.m4a' },
    { id: 'harp', name: '하프', src: 'sounds/harp.m4a' },
    { id: 'by-the-seaside', name: '해변가', src: 'sounds/by-the-seaside.m4a' },
    { id: 'ascending', name: '희망', src: 'sounds/ascending.m4a' }
  ];

  /* 수면 알람(깨우기) — 아이폰의 'Wake Up' 묶음. 알람 목록에는 없지만 실제 Apple 음원이라 남겨 둔다. */
  const WAKE = [
    { id: 'early-riser', name: '기상', src: 'sounds/early-riser.m4a' },
    { id: 'droplets', name: '물방울', src: 'sounds/droplets.m4a' }
  ];

  // 화면에 그릴 구조 — 반향은 하위 목록을 가진 한 줄로 들어간다.
  const GROUPS = [
    {
      title: '기본',
      items: BASE.slice(0, 6)
        .concat([{ id: 'reflection-group', name: '반향', children: REFLECTION }])
        .concat(BASE.slice(6))
        .concat(WAKE)
    },
    { title: '클래식', items: CLASSIC }
  ];

  // 평평한 목록(찾기·이름·개수 확인용)
  const SOUNDS = [];
  const BY_ID = {};
  GROUPS.forEach(function (g) {
    g.items.forEach(function (it) {
      if (it.children) {
        it.children.forEach(function (c) { c.group = g.title; c.parentName = it.name; SOUNDS.push(c); BY_ID[c.id] = c; });
      } else {
        it.group = g.title; SOUNDS.push(it); BY_ID[it.id] = it;
      }
    });
  });

  function resolve(id) {
    if (!id) return null;
    if (BY_ID[id]) return id;
    const a = ALIAS[id];
    return a && BY_ID[a] ? a : null;
  }

  function nameOf(id) {
    const s = BY_ID[resolve(id) || 'radial'];
    if (!s) return '';
    return s.parentName ? s.parentName + ' · ' + s.name : s.name;
  }

  /* ---------------------------- 디코딩 + 앞 무음 다듬기 ---------------------------- */
  // AAC(.m4a) 파일은 앞머리에 인코더 프라이밍(2112 샘플 ≈ 48ms)이 무음으로 붙어 있다.
  // 이걸 그대로 두고 반복하면 한 바퀴마다 48ms 씩 끊겨 박자가 밀린다(실제로 86개
  // 파일 모두 앞 무음 18.6~47.9ms, 중간값 47.9ms). 원본 파일은 건드리지 않고
  // 디코딩한 버퍼에서 앞쪽 무음만 덜어 낸다.
  //   · 300ms 안에서 첫 소리가 나는 지점을 찾으면 거기까지 자른다.
  //   · 그 안에서 못 찾으면(아주 조용하게 시작하는 곡) 프라이밍 2112 샘플만 덜어 낸다.
  //     → 원래의 숨 고르는 구간은 그대로 두고, 반복할 때 생기는 이음매만 없앤다.
  const TRIM_MAX = 0.30;        // 살펴볼 최대 길이(초)
  const TRIM_AMP = 0.0012;      // ≈ -58 dBFS
  const PRIMING = 2112;         // AAC 인코더 프라이밍 샘플 수(44.1kHz 에서 47.9ms)

  function trimHead(buf) {
    const sr = buf.sampleRate;
    const chs = buf.numberOfChannels;
    const data = [];
    for (let c = 0; c < chs; c++) data.push(buf.getChannelData(c));
    const scan = Math.min(buf.length - 1, Math.round(sr * TRIM_MAX));
    let start = -1;
    for (let i = 0; i < scan; i++) {
      let amp = 0;
      for (let c = 0; c < chs; c++) {
        const v = data[c][i];
        const a = v < 0 ? -v : v;
        if (a > amp) amp = a;
      }
      if (amp > TRIM_AMP) { start = i; break; }
    }
    if (start < 0) {
      // 앞이 통째로 조용하다 — 프라이밍만 덜어 낸다(원래의 조용한 도입은 유지)
      const n = Math.min(PRIMING, buf.length - 1);
      let loud = false;
      for (let i = 0; i < n && !loud; i++) {
        for (let c = 0; c < chs; c++) { if (Math.abs(data[c][i]) > 0.01) { loud = true; break; } }
      }
      start = loud ? 0 : n;
    }
    if (start < 8) return { buffer: buf, trim: 0 };
    const len = buf.length - start;
    const out = actx.createBuffer(chs, len, sr);
    const fade = Math.min(Math.round(sr * 0.0012), len >> 1);   // 남은 딱딱한 시작을 살짝 눅인다
    for (let c = 0; c < chs; c++) {
      const dst = out.getChannelData(c);
      dst.set(data[c].subarray(start));
      for (let i = 0; i < fade; i++) dst[i] *= (i + 1) / (fade + 1);
    }
    return { buffer: out, trim: start / sr };
  }

  // 한 번 받아 두면 계속 쓴다. 실패하면 캐시에서 지워 다음에 다시 시도한다.
  function decode(id) {
    const s = BY_ID[resolve(id) || ''];
    if (!s) return Promise.reject(new Error('unknown sound: ' + id));
    const hit = BUF.get(s.id);
    if (hit) return hit;
    const p = new Promise(function (ok, no) {
      const c = makeCtx();
      if (!c) { no(new Error('no AudioContext')); return; }
      fetch(s.src, { credentials: 'same-origin' }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.arrayBuffer();
      }).then(function (ab) {
        return new Promise(function (okBuf, noBuf) {
          // 최신 브라우저는 프로미스를, 옛 사파리는 콜백을 쓴다 — 둘 다 받아 둔다
          const r = c.decodeAudioData(ab, okBuf, noBuf);
          if (r && r.then) r.then(okBuf, noBuf);
        });
      }).then(function (buf) {
        ok(trimHead(buf));
      }).catch(no);
    });
    BUF.set(s.id, p);
    p.catch(function () { if (BUF.get(s.id) === p) BUF.delete(s.id); });
    return p;
  }

  /* ---------------------------- <audio> 폴백 ---------------------------- */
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

  // 폴백 엘리먼트를 미리 받아 두고 무음으로 한 번 재생해 잠금을 풀어 둔다
  function warmElement(s) {
    const a = audioFor(s);
    try {
      a.muted = true;
      const p = a.play();
      const back = function () {
        try { a.muted = false; } catch (e) {}
        const c = cur;
        if (c && c.el === a) return;                 // 이미 쓰고 있으면 건드리지 않는다
        try { a.pause(); a.currentTime = 0; } catch (e) {}
      };
      if (p && p.then) p.then(back).catch(function () { try { a.muted = false; } catch (e) {} });
      else back();
    } catch (e) { try { a.muted = false; } catch (e2) {} }
  }

  // 엘리먼트마다 페이드 세대를 따로 둔다 — 다른 소리로 넘어갈 때 앞 페이드아웃이 끊기지 않도록
  function bumpFade(a) { a.__fade = (a.__fade || 0) + 1; return a.__fade; }

  function fadeEl(a, from, to, dur, done) {
    const my = bumpFade(a);
    const t0 = Date.now();
    const d = Math.max(0.02, dur || 0.2);
    (function step() {
      if (a.__fade !== my) return;
      const k = Math.min(1, (Date.now() - t0) / (d * 1000));
      try { a.volume = Math.max(0.0001, from + (to - from) * k); } catch (e) { return; }
      if (k < 1) { setTimeout(step, 16); return; }
      if (done) done();
    })();
  }

  /* ---------------------------- 재생 ---------------------------- */
  function startBuffer(s, r, my, fadeIn) {
    const c = openCtx();
    if (!c) return false;
    const node = c.createBufferSource();
    node.buffer = r.buffer;
    node.loop = my.loop;
    if (my.loop) { node.loopStart = 0; node.loopEnd = r.buffer.duration; }
    const g = c.createGain();
    node.connect(g);
    g.connect(master || c.destination);
    const t0 = c.currentTime + 0.004;
    const f = Math.max(0.005, fadeIn == null ? 0.15 : fadeIn);
    try {
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(1, t0 + f);
    } catch (e) { try { g.gain.value = 1; } catch (e2) {} }

    my.engine = 'buffer';
    my.ctx = c;
    my.node = node;
    my.gain = g;
    my.startedAt = t0;
    my.duration = r.buffer.duration;
    my.trim = r.trim || 0;
    node.onended = function () {
      if (cur === my) { cur = null; currentId = null; }
      try { node.disconnect(); } catch (e) {}
      try { g.disconnect(); } catch (e) {}
    };
    try { node.start(t0); } catch (e) { return false; }
    return true;
  }

  function startElement(s, my, fadeIn) {
    const a = audioFor(s);
    my.engine = 'element';
    my.el = a;
    try { a.currentTime = 0; } catch (e) {}
    a.loop = my.loop;
    a.muted = false;
    try { a.volume = 0.0001; } catch (e) {}
    a.onended = function () {
      if (cur === my && !my.loop) { cur = null; currentId = null; }
    };
    const p = a.play();
    if (p && p.catch) p.catch(function () {});
    fadeEl(a, 0.0001, 1, Math.max(0.03, fadeIn == null ? 0.15 : fadeIn));
    my.duration = a.duration || 0;
    my.startedAt = 0;
  }

  // 디코딩을 기다렸다가(수십 ms) 버퍼로 울린다. 실패하면 <audio> 로.
  function start(s, loop, fadeIn) {
    const seq = ++playSeq;
    stopNow(0.08);
    currentId = s.id;
    const my = {
      id: s.id, src: s.src, loop: !!loop, engine: null,
      duration: 0, startedAt: 0, trim: 0, node: null, gain: null, ctx: null, el: null
    };
    cur = my;
    decode(s.id).then(function (r) {
      if (seq !== playSeq || cur !== my) return;    // 그 사이에 다른 소리로 넘어갔으면 버린다
      if (!startBuffer(s, r, my, fadeIn)) startElement(s, my, fadeIn);
    }).catch(function () {
      if (seq !== playSeq || cur !== my) return;
      startElement(s, my, fadeIn);
    });
    return my;
  }

  function stopNow(fade) {
    const c = cur;
    cur = null;
    if (!c) return;
    const f = fade == null ? 0.35 : fade;

    if (c.engine === 'buffer' && c.ctx && c.gain && c.node) {
      const t = c.ctx.currentTime;
      const d = Math.max(0.012, f);
      try {
        const gp = c.gain.gain;
        if (gp.cancelAndHoldAtTime) gp.cancelAndHoldAtTime(t);
        else { gp.cancelScheduledValues(t); gp.setValueAtTime(Math.max(0.0001, gp.value || 1), t); }
        gp.exponentialRampToValueAtTime(0.0001, t + d);
        c.node.stop(t + d + 0.03);
      } catch (e) {
        try { c.node.stop(); } catch (e2) {}
      }
      return;
    }

    if (c.el) {
      const a = c.el;
      const from = a.volume || 1;
      fadeEl(a, from, 0, f, function () {
        try { a.pause(); a.currentTime = 0; a.volume = 1; } catch (e) {}
      });
    }
  }

  function clearPreviewTimer() {
    if (previewTimer) { clearTimeout(previewTimer); previewTimer = null; }
  }

  function stopPlaying(fade) {
    playSeq++;
    currentId = null;
    clearPreviewTimer();
    stopNow(fade);
  }

  /* ---------------------------- 공개 API ---------------------------- */
  // 알람·타이머 — loop 기본값은 계속 반복
  function play(id, opts) {
    unlock();
    const s = BY_ID[resolve(id) || 'radial'];
    if (!s) return null;
    clearPreviewTimer();
    const loop = !(opts && opts.loop === false);
    const my = start(s, loop, 0.25);
    return { id: s.id, loop: loop, src: s.src, engine: my.engine || 'buffer' };
  }

  // 미리듣기 — 아이폰 사운드 선택 창처럼 누르면 계속 반복한다.
  // 다른 소리를 누르거나 시트를 닫으면 멈추고, 만약을 위해 30초에서도 끊는다.
  function preview(id) {
    unlock();
    const s = BY_ID[resolve(id) || 'radial'];
    if (!s) return;
    clearPreviewTimer();
    const my = start(s, true, 0.12);
    const seq = playSeq;
    previewTimer = setTimeout(function () {
      previewTimer = null;
      if (seq === playSeq) stopPlaying(0.6);
    }, PREVIEW_MAX);
    return my && my.id;
  }

  // 알람이 제때 울리도록 미리 받아·디코딩해 둔다
  function warm(id) {
    const s = BY_ID[resolve(id) || ''];
    if (!s) return;
    if (!makeCtx()) { warmElement(s); return; }
    decode(s.id).catch(function () { warmElement(s); });
  }

  global.ClockSound = {
    sounds: SOUNDS,
    groups: GROUPS,
    unlock: unlock,
    play: play,
    preview: preview,
    warm: warm,
    stop: stopPlaying,
    resolve: resolve,
    playingId: function () { return currentId; },
    nameOf: nameOf,
    has: function (id) { return !!resolve(id); },
    sourceOf: function (id) { const s = BY_ID[resolve(id) || '']; return s ? s.src : null; },
    // 확인·디버깅용
    engine: function () { return actx ? 'webaudio' : 'element'; },
    contextState: function () { return actx ? actx.state : null; },
    // 디코딩 결과(앞 무음 다듬은 길이)를 미리 볼 때 — 테스트·확인용
    inspect: function (id) {
      return decode(id).then(function (r) {
        return { id: resolve(id), duration: r.buffer.duration, trimMs: Math.round(r.trim * 1000), sampleRate: r.buffer.sampleRate };
      });
    },
    // 지금 재생 중인 상태
    playing: function showing() {
      const c = cur;
      if (!c) return null;
      if (c.engine === 'buffer' && c.ctx) {
        const now = c.ctx.currentTime;
        const el = Math.max(0, now - c.startedAt);
        const d = c.duration || 0;
        const t = c.loop && d ? el % d : Math.min(el, d);
        return {
          id: c.id, src: c.src, engine: 'buffer', loop: c.loop,
          state: c.ctx.state, paused: c.ctx.state !== 'running',
          t: Math.round(t * 1000) / 1000,
          duration: Math.round(d * 1000) / 1000,
          elapsed: Math.round(el * 1000) / 1000,
          loops: c.loop && d ? Math.floor(el / d) : 0,
          trimMs: Math.round((c.trim || 0) * 1000)
        };
      }
      if (c.el) {
        return {
          id: c.id, src: c.el.currentSrc || c.el.src, engine: 'element', loop: c.el.loop,
          state: c.el.paused ? 'paused' : 'running', paused: c.el.paused,
          t: Math.round(c.el.currentTime * 100) / 100,
          duration: c.el.duration,
          loops: c.el.loop && c.el.duration ? Math.floor(c.el.currentTime / c.el.duration) : 0,
          volume: Math.round(c.el.volume * 100) / 100, muted: c.el.muted
        };
      }
      return { id: c.id, src: c.src, engine: 'loading', loop: c.loop, state: 'loading' };
    }
  };
})(window);
