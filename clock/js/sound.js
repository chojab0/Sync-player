/* =========================================================================
   시계 · 소리 — iOS 시계 앱의 실제 알람·벨소리 원본을 그대로 튼다.
   · sounds/*.m4a : iPhone Library/Ringtones · ToneLibrary.framework 원본을
                    다시 인코딩하지 않고(-c copy) 그대로 담았다.
   · 목록·이름·순서는 iOS 26 한국어판 시계 앱의 사운드 목록과 같다.
     (기본 26행 + 반향 하위 7종, 클래식 52종)
   ========================================================================= */
(function (global) {
  'use strict';

  /* ---------------------------- 재생기 상태 ---------------------------- */
  const AU = new Map();         // id -> <audio>; 첫 제스처 때 만들어 두면 타이머 재생이 막히지 않는다
  let au = null;                // 지금 울리고 있는 엘리먼트
  let currentId = null;         // 지금 울리고 있는 사운드 id
  let previewSeq = 0;           // 미리듣기 예약 취소용

  // 사파리는 사용자 제스처가 있어야 스크립트가 소리를 틀 수 있다.
  // 첫 터치/키 입력 때 조용한 소리를 한 번 재생해 페이지의 미디어 잠금을 열어 둔다.
  const SILENT = 'data:audio/wav;base64,UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YZABAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA';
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

  function unlock() { primeMedia(); }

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

  /* ---------------------------- 오디오 엘리먼트 ---------------------------- */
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
    const s = BY_ID[resolve(id) || ''];
    if (!s) return;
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

  /* ---------------------------- 재생 제어 ---------------------------- */
  function stopPlaying(fade) {
    previewSeq++;
    currentId = null;
    stopAudio(fade);
  }

  function play(id, opts) {
    unlock();
    const s = BY_ID[resolve(id) || 'radial'];
    if (!s) return null;
    stopPlaying(0.08);
    const loop = !(opts && opts.loop === false);
    currentId = s.id;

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

  function preview(id) {
    unlock();
    const s = BY_ID[resolve(id) || 'radial'];
    if (!s) return;
    stopPlaying(0.1);
    currentId = s.id;

    const a = audioFor(s);
    au = a;
    try { a.currentTime = 0; } catch (e) {}
    a.loop = false;
    a.muted = false;
    a.onended = function () { if (au === a) { au = null; currentId = null; } };
    const p = a.play();
    if (p && p.catch) p.catch(function () {});
    fadeIn(a, 0.15);
    // 긴 음원(여정·아르페지오처럼 1분 가까운 것)이 목록을 닫은 뒤에도 계속 울리지 않게 15초에서 자른다
    const seq = previewSeq;
    setTimeout(function () {
      if (seq === previewSeq && au === a) stopPlaying(0.6);
    }, 15000);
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
