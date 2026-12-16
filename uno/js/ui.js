/* =========================================================
   화면 — 게임 테이블 렌더링 · 손패 부채꼴 · 카드 애니메이션
   ========================================================= */
var UI = (function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var S = {
    view: null,
    myIdx: 0,
    mode: 'host',
    sound: true,
    prevTop: null,
    prevCount: -1,
    handBusy: false,
    onTapCard: null,
    pendingColorCb: null
  };
  var COL = { R: '#e8493a', Y: '#f7bc2b', G: '#2fae57', B: '#3a76dd' };
  var COLNAME = { R: '빨강', Y: '노랑', G: '초록', B: '파랑' };

  /* ---------------- 화면 ---------------- */
  function show(id) {
    ['home', 'create', 'join', 'local', 'lobby', 'game'].forEach(function (k) {
      var el = $('scr-' + k);
      if (el) el.classList.toggle('on', k === id);
    });
  }

  /* ---------------- 소리 ---------------- */
  var actx = null;
  function ac() {
    if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } }
    if (actx && actx.state === 'suspended') actx.resume();
    return actx;
  }
  function tone(freq, dur, type, vol, delay, slideTo) {
    if (!S.sound) return;
    var a = ac(); if (!a) return;
    var t0 = a.currentTime + (delay || 0);
    var o = a.createOscillator(), g = a.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol || 0.07, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(a.destination);
    o.start(t0); o.stop(t0 + dur + 0.02);
  }
  var sfx = {
    tap: function () { tone(520, 0.05, 'sine', 0.045); },
    pick: function () { tone(660, 0.07, 'sine', 0.05); tone(990, 0.06, 'sine', 0.03, 0.04); },
    play: function () { tone(420, 0.09, 'triangle', 0.06, 0, 300); tone(720, 0.08, 'sine', 0.035, 0.05); },
    draw: function () { tone(300, 0.09, 'sawtooth', 0.03, 0, 180); },
    bad: function () { tone(180, 0.16, 'square', 0.04, 0, 120); },
    uno: function () { tone(700, 0.1, 'sine', 0.07); tone(1050, 0.14, 'sine', 0.06, 0.08); },
    win: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.18, 'triangle', 0.06, i * 0.1); }); },
    turn: function () { tone(880, 0.05, 'sine', 0.03); }
  };

  /* ---------------- 토스트 ---------------- */
  var toastT = null;
  function toast(msg, ms) {
    if (!msg) return;
    var el = $('toast');
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { el.classList.remove('on'); }, ms || 2000);
  }

  /* ---------------- 초기화 ---------------- */
  function init(opts) {
    S.onTapCard = opts.onTapCard;

    /* 모달 공통 */
    document.querySelectorAll('[data-close]').forEach(function (b) {
      b.addEventListener('click', function () { closeSheets(); });
    });
    $('veil').addEventListener('click', function () { closeSheets(); });

    $('btn-uno').addEventListener('click', function () {
      if (!S.view) return;
      sfx.uno();
      if (opts.onUno) opts.onUno();
    });
    $('btn-catch').addEventListener('click', function () {
      if (opts.onCatch) opts.onCatch();
    });
    $('deck').addEventListener('click', function () {
      if (opts.onDeck) opts.onDeck();
    });
    window.addEventListener('resize', function () { if (S.view) layoutHand(); });
  }

  function openSheet(id) {
    $('veil').classList.remove('hidden');
    var el = $(id);
    el.classList.remove('hidden');
    requestAnimationFrame(function () {
      $('veil').classList.add('on');
      el.classList.add('on');
    });
  }
  function closeSheets() {
    ['m-color', 'm-confirm', 'm-swap', 'm-win', 'm-settings', 'm-exit'].forEach(function (id) {
      var el = $(id); if (!el) return;
      el.classList.remove('on');
      setTimeout(function () { if (!el.classList.contains('on')) el.classList.add('hidden'); }, 220);
    });
    $('veil').classList.remove('on');
    setTimeout(function () { $('veil').classList.add('hidden'); }, 220);
    S.pendingColorCb = null;
  }

  /* ---------------- 색 선택 ---------------- */
  function openColor(cb) {
    S.pendingColorCb = cb;
    openSheet('m-color');
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-color]');
    if (!b) return;
    var c = b.getAttribute('data-color');
    var cb = S.pendingColorCb;
    S.pendingColorCb = null;
    closeSheets();
    if (cb) cb(c);
  });

  /* ---------------- 확인 시트 ---------------- */
  var confirmCb = null;
  function openConfirm(codeStr, cb, label) {
    $('confirm-img').src = 'cards/' + codeStr + '.png';
    $('confirm-sub').textContent = label || '확인을 누르면 바로 낼게요';
    confirmCb = cb;
    openSheet('m-confirm');
  }
  $('btn-confirm-yes').addEventListener('click', function () {
    var cb = confirmCb; confirmCb = null; closeSheets();
    if (cb) cb();
  });
  $('btn-confirm-no').addEventListener('click', function () {
    confirmCb = null; closeSheets(); sfx.tap();
  });

  /* ---------------- 7 교환 대상 ---------------- */
  var swapCb = null;
  function openSwap(cands, cb) {
    var box = $('swap-list');
    box.innerHTML = '';
    cands.forEach(function (p) {
      var b = document.createElement('button');
      b.className = 'swap-item';
      b.type = 'button';
      b.innerHTML = '<span class="av" style="background:' + avColor(p.idx) + '">' + esc(p.name.charAt(0)) + '</span>' +
        '<span class="nm">' + esc(p.name) + '</span><span class="ct">' + p.cnt + '장</span>';
      b.addEventListener('click', function () {
        var f = swapCb; swapCb = null; closeSheets();
        if (f) f(p.idx);
      });
      box.appendChild(b);
    });
    swapCb = cb;
    openSheet('m-swap');
  }

  /* ---------------- 설정 ---------------- */
  function openSettings(view, handlers) {
    $('set-sub').textContent = '방 코드 ' + (handlers.code || '----');
    var rules = view ? view.rules : {};
    ['confirm', 'stack', 'sevenZero'].forEach(function (k) {
      var sw = document.querySelector('#m-settings [data-rule="' + k + '"]');
      if (sw) sw.classList.toggle('on', !!rules[k]);
    });
    $('set-dir').textContent = view && view.dir < 0 ? '반시계 방향' : '시계 방향';
    $('set-sound').classList.toggle('on', S.sound);
    openSheet('m-settings');
  }

  /* ---------------- 승리 ---------------- */
  function showWin(view, myIdx) {
    var w = view.players[view.winner];
    var mine = view.winner === myIdx;
    $('win-name').textContent = mine ? '내가 이겼다!' : w.name + ' 승리!';
    $('win-sub').textContent = mine ? '손패를 다 내고 1등!' : '손패를 다 냈어요';
    var ranks = $('win-ranks');
    var order = view.players.map(function (p, i) { return { p: p, i: i }; })
      .sort(function (a, b) { return a.p.cnt - b.p.cnt; });
    ranks.innerHTML = order.map(function (o, r) {
      return '<div class="rank-row"><b>' + (r + 1) + '</b><span>' + esc(o.p.name) + '</span>' +
        '<span class="sp"></span><span class="ct">' + o.p.cnt + '장 남음</span></div>';
    }).join('');
    openSheet('m-win');
  }
  function hideWin() { closeSheets(); }

  /* ---------------- 로비 ---------------- */
  function avatarColor(i) { return ['#ff6a4d', '#ffc23d', '#43c46a', '#4a86e8'][i % 4]; }
  function avColor(i) { return 'linear-gradient(160deg,' + avatarColor(i) + ',rgba(255,255,255,.25))'; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }

  function renderLobby(roster, code, isHost, inviteUrl) {
    $('lobby-code').textContent = code;
    $('qr-box').innerHTML = QRCODE.svg(inviteUrl, 240);
    $('qr-hint').innerHTML = 'QR을 찍거나 링크를 보내면<br>바로 이 방으로 들어와요';
    var box = $('lobby-players');
    box.innerHTML = roster.map(function (p, i) {
      return '<div class="pl"><span class="av" style="background:' + avColor(i) + '">' + esc(p.name.charAt(0)) + '</span>' +
        '<span class="nm">' + esc(p.name) + '</span>' +
        (p.bot ? '<span class="tag">AI</span>' : (i === 0 ? '<span class="tag">방장</span>' : '')) + '</div>';
    }).join('') + (roster.length < 5 ? '<div class="pl" style="opacity:.4;border-style:dashed"><span class="av" style="background:rgba(255,255,255,.14)">＋</span><span class="nm">친구를 기다리는 중…</span></div>' : '');
    $('btn-add-bot').classList.toggle('hidden', !isHost || roster.length >= 5);
    $('btn-start').classList.toggle('hidden', !isHost);
    $('btn-start').disabled = roster.length < 2;
    $('btn-start').textContent = roster.length < 2 ? '친구를 기다리는 중' : '게임 시작 (' + roster.length + '명)';
  }

  /* ---------------- 테이블 ---------------- */
  function applyColor(color) {
    var hex = COL[color] || COL.Y;
    var t = $('table');
    t.style.setProperty('--glow', hexA(hex, 0.46));
    t.style.setProperty('--ring-col', hex);
  }
  function hexA(hex, a) {
    var r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }

  function oppSlots(n) {
    if (n === 1) return ['top'];
    if (n === 2) return ['left', 'right'];
    return ['left', 'top', 'right'];
  }

  function renderOpps(view) {
    var n = view.players.length - 1;
    var slots = oppSlots(n);
    var box = $('opps');
    var order = [];
    for (var k = 1; k < view.players.length; k++) order.push((S.myIdx + k) % view.players.length);
    var html = order.map(function (pi, j) {
      var p = view.players[pi];
      var show = Math.min(p.cnt, 8);
      var cards = '';
      for (var i = 0; i < show; i++) {
        var t = show > 1 ? (i - (show - 1) / 2) : 0;
        var rot = t * (show > 4 ? 7 : 9);
        var y = Math.abs(t) * 1.1;
        cards += '<i style="transform:rotate(' + rot.toFixed(1) + 'deg) translateY(' + y.toFixed(1) + 'px);z-index:' + (10 - Math.abs(t)) + '"></i>';
      }
      if (p.cnt === 0) cards = '';
      var active = view.turn === pi && view.phase === 'play';
      return '<div class="opp' + (active ? ' active' : '') + (p.conn === false ? ' off' : '') + '" data-slot="' + slots[j % slots.length] + '" data-pi="' + pi + '">' +
        '<div class="av" style="background:' + avColor(pi) + '">' + esc(p.name.charAt(0)) +
        (p.cnt === 1 && !p.said ? '<span class="uno-flag">UNO</span>' : '') + '</div>' +
        '<div class="meta"><span class="nm">' + esc(p.name) + (p.bot ? ' · AI' : '') + '</span>' +
        '<span class="cnt">' + p.cnt + '<i>장</i></span></div>' +
        '<div class="ofan">' + cards + '</div></div>';
    }).join('');
    box.innerHTML = html;
  }

  function renderPiles(view) {
    var codes = view.discard || [];
    var d = $('discard');
    var changed = view.top !== S.prevTop;
    var html = codes.map(function (c, i) {
      var isTop = i === codes.length - 1;
      var rot = isTop ? 0 : [-4.5, 3.5, -2.5, 5][i % 4];
      var dx = isTop ? 0 : [2, -3, 2, -2][i % 4];
      var dy = isTop ? 0 : (i - codes.length + 1) * -1.2;
      return '<div class="dc' + (isTop && changed ? ' top' : '') + '" style="transform:translate(' + dx + 'px,' + dy + 'px) rotate(' + rot + 'deg);z-index:' + (i + 1) + '">' +
        '<img src="cards/' + c + '.png" alt="' + c + '"></div>';
    }).join('');
    d.innerHTML = html;
    $('deck-count').textContent = view.deck;

    /* 방향 링 */
    var ring = $('ring');
    ring.classList.toggle('rev', view.dir < 0);
    applyColor(view.color);

    /* 턴 배지 */
    var tb = $('turn-badge');
    var cur = view.players[view.turn];
    tb.innerHTML = '<span class="dir-ic">' + (view.dir > 0 ? '⟳' : '⟲') + '</span>' +
      (view.turn === S.myIdx ? '<b>내 차례</b>' : '<b>' + esc(cur.name) + '</b> 차례') +
      (view.pending > 0 ? ' · <b>+' + view.pending + '</b>' : '');
    tb.classList.toggle('hidden', view.phase === 'over');
  }

  /* ---------------- 손패 ---------------- */
  function renderHand(view) {
    var handEl = $('hand');
    var codes = view.hands[S.myIdx] || [];
    var rules = view.rules || {};
    var isMyTurn = view.turn === S.myIdx && view.phase === 'play';
    var grew = codes.length > S.prevCount && S.prevCount >= 0;
    handEl.innerHTML = codes.map(function (c, i) {
      var ok = isMyTurn && UNOEngine.canPlayCode(c, view.top, view.color, view.pending, view.pendKind, rules);
      var cls = 'hcard' + (ok ? ' ok' : (isMyTurn ? ' dim' : ' dim')) + (grew && i >= S.prevCount ? ' enter' : '');
      return '<div class="' + cls + '" data-code="' + c + '" data-i="' + i + '"><span class="in"><img src="cards/' + c + '.png" alt="' + c + '" draggable="false"></span></div>';
    }).join('');
    layoutHand();
    Array.prototype.forEach.call(handEl.children, function (el) {
      bindCard(el, view, isMyTurn);
      var im = el.querySelector('img');
      if (im && !im.complete) im.addEventListener('load', relayoutSoon);
    });
    S.prevCount = codes.length;

    /* 내 정보 */
    var me = view.players[S.myIdx];
    $('me-av').textContent = me.name.charAt(0);
    $('me-av').style.background = avColor(S.myIdx);
    $('me-nm').textContent = me.name;
    $('myinfo').classList.toggle('active', isMyTurn);
  }

  var relayoutT = null;
  function relayoutSoon() {
    clearTimeout(relayoutT);
    relayoutT = setTimeout(function () { if (S.view) layoutHand(); }, 40);
  }

  function bindCard(el, view, isMyTurn) {
    var code = el.getAttribute('data-code');
    var pressed = false;
    function up() {
      el.classList.remove('press');
      if (!pressed) return;
      pressed = false;
    }
    el.addEventListener('pointerdown', function (e) {
      if (!isMyTurn || S.handBusy) return;
      if (!el.classList.contains('ok')) {
        sfx.bad(); toast('지금은 낼 수 없는 카드예요', 1200);
        return;
      }
      pressed = true;
      el.classList.add('press');
      sfx.pick();
    });
    el.addEventListener('pointerup', function (e) {
      var was = pressed; up();
      if (!was) return;
      if (S.onTapCard) S.onTapCard(code);
    });
    el.addEventListener('pointercancel', up);
    el.addEventListener('pointerleave', function () {
      if (pressed) { /* keep until up */ }
    });
  }

  function layoutHand() {
    var handEl = $('hand');
    var cards = Array.prototype.slice.call(handEl.children);
    var n = cards.length;
    if (!n) return;
    var W = handEl.clientWidth || window.innerWidth;
    var rightRail = 64;                       /* 오른쪽 UNO 버튼 자리 */
    var maxW = W > 700 ? 150 : 108;
    var byHeight = (handEl.clientHeight - 40) / 1.5;      /* 손패 영역 높이에 맞춤 */
    var cardW = Math.min(maxW, Math.max(56, Math.min(W * 0.25, byHeight)));
    var angStep = Math.max(1.6, Math.min(4.0, 26 / Math.max(n, 1)));
    var step = 0, x0 = 0, guard = 0;

    handEl.classList.add('lay');            /* 측정 중에는 transition 끔 */

    function place() {
      step = n > 1 ? Math.min(cardW * 0.5, Math.max(0, (W - 26 - rightRail - cardW) / (n - 1))) : 0;
      var totalW = cardW + step * (n - 1);
      x0 = Math.max(8, (W - rightRail - totalW) / 2);
      handEl.style.setProperty('--hw', cardW + 'px');
      cards.forEach(function (el, i) {
        var t = n > 1 ? i - (n - 1) / 2 : 0;
        var rot = t * angStep;
        el.style.width = cardW + 'px';
        el.style.left = (x0 + i * step) + 'px';
        el.style.transform = 'rotate(' + rot.toFixed(2) + 'deg)';
        el.style.zIndex = String(100 - Math.round(Math.abs(t) * 2));
      });
    }

    for (guard = 0; guard < 10; guard++) {
      place();
      var rects = cards.map(function (c) { return c.getBoundingClientRect(); });
      var minX = Math.min.apply(null, rects.map(function (r) { return r.left; }));
      var maxX = Math.max.apply(null, rects.map(function (r) { return r.right; }));
      var room = W - rightRail + 8;
      if (maxX - minX > room) { cardW -= 5; continue; }          /* 회전까지 넣으면 넘침 → 카드 줄임 */
      if (minX < 4) { x0 += 4 - minX; }
      else if (maxX > room) { x0 -= maxX - room; }
      else if (maxX < room - 12 && n > 1) { /* 남으면 조금 더 펼침 */ }
      else break;
      cards.forEach(function (el, i) { el.style.left = (x0 + i * step) + 'px'; });
      break;
    }
    requestAnimationFrame(function () { handEl.classList.remove('lay'); });
  }

  /* ---------------- 힌트 / 버튼 ---------------- */
  function renderControls(view) {
    var isMyTurn = view.turn === S.myIdx && view.phase === 'play';
    var me = view.players[S.myIdx];
    var rules = view.rules || {};
    var hint = $('hint');
    var deck = $('deck');
    var playable = (view.hands[S.myIdx] || []).filter(function (c) {
      return UNOEngine.canPlayCode(c, view.top, view.color, view.pending, view.pendKind, rules);
    });

    var drawable = isMyTurn && !view.drawn && playable.length === 0;
    deck.classList.toggle('can-draw', !!drawable);
    var oldHint = deck.querySelector('.deck-hint');
    if (oldHint) oldHint.remove();
    if (drawable) {
      var dh = document.createElement('span');
      dh.className = 'deck-hint';
      dh.textContent = view.pending > 0 ? '+' + view.pending + ' 받기' : '뽑기';
      deck.appendChild(dh);
    }

    if (view.phase === 'over') { hint.innerHTML = ''; }
    else if (isMyTurn && view.pending > 0) {
      hint.innerHTML = '<button class="pill" data-act="penalty" type="button">+' + view.pending + ' 받기</button>';
    } else if (isMyTurn && view.drawn) {
      var canPlayDrawn = UNOEngine.canPlayCode(view.drawn.code, view.top, view.color, view.pending, view.pendKind, rules);
      hint.innerHTML = (canPlayDrawn ? '<button class="pill" data-act="play-drawn" type="button">뽑은 카드 내기</button>' : '') +
        '<button class="pill soft" data-act="pass" type="button">넘기기</button>';
    } else if (isMyTurn && playable.length === 0) {
      hint.innerHTML = '<button class="pill" data-act="draw" type="button">카드 뽑기</button>';
    } else if (!isMyTurn) {
      hint.innerHTML = '<span class="pill soft">' + esc(view.players[view.turn].name) + '님 차례…</span>';
    } else {
      hint.innerHTML = '';
    }

    /* UNO 버튼 */
    var unoBtn = $('btn-uno');
    var canUno = me.cnt <= 2 && !me.said && view.phase === 'play';
    unoBtn.classList.toggle('hot', canUno);
    unoBtn.disabled = !canUno;

    /* 잡기 */
    var catchBtn = $('btn-catch');
    var target = view.uno ? view.uno.idx : -1;
    var showCatch = view.phase === 'play' && target >= 0 && target !== S.myIdx && !view.players[target].said;
    catchBtn.classList.toggle('hidden', !showCatch);
    if (showCatch) {
      catchBtn.innerHTML = esc(view.players[target].name) + ' UNO! <b>잡기 +2</b>';
    }
  }

  /* ---------------- 카드 비행 ---------------- */
  function rectOf(el) {
    if (!el) return null;
    var handEl = el.closest ? el.closest('.hcard') : null;
    var r = (handEl || el).getBoundingClientRect();
    return { left: r.left, top: r.top, width: r.width, height: r.height };
  }
  function flyCard(codeStr, fromRect, toRect, delay) {
    /* codeStr: 카드 코드 또는 'back' */
    if (!fromRect || !toRect) return;
    var el = document.createElement('div');
    el.className = 'fly';
    el.style.left = fromRect.left + 'px';
    el.style.top = fromRect.top + 'px';
    el.style.width = fromRect.width + 'px';
    el.style.height = fromRect.height + 'px';
    var src = codeStr === 'back' ? 'cards/back.svg' : 'cards/' + codeStr + '.png';
    el.innerHTML = '<img src="' + src + '" alt="">';
    document.body.appendChild(el);
    var dx = toRect.left - fromRect.left, dy = toRect.top - fromRect.top;
    var sc = toRect.width / fromRect.width;
    setTimeout(function () {
      requestAnimationFrame(function () {
        el.style.transition = 'transform .4s cubic-bezier(.2,.75,.25,1), opacity .4s';
        el.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(' + sc + ') rotate(' + (dx > 0 ? 22 : -22) + 'deg)';
      });
    }, delay || 0);
    setTimeout(function () { el.remove(); }, (delay || 0) + 470);
  }

  /* ---------------- 메인 렌더 ---------------- */
  function render(view, meta) {
    var prev = S.view;
    S.view = view;
    var isFirst = !prev;

    renderOpps(view);
    var changedTop = view.top !== S.prevTop;
    var ev = view.ev;

    /* 상대가 낸 카드 → 버린 더미로 날아가는 연출 */
    if (!isFirst && changedTop && ev && ev.t === 'play' && ev.by !== S.myIdx && !S.skipFly) {
      var oppEl = document.querySelector('.opp[data-pi="' + ev.by + '"] .ofan');
      var target = $('discard').getBoundingClientRect();
      if (oppEl) {
        var r = oppEl.getBoundingClientRect();
        flyCard(ev.code, { left: r.left + r.width / 2 - 24, top: r.top + 4, width: 48, height: 72 },
          { left: target.left, top: target.top, width: target.width, height: target.height });
      }
    }
    S.skipFly = false;

    /* 뽑기 연출 */
    if (!isFirst && ev && (ev.t === 'draw' || ev.t === 'penalty') && ev.by !== S.myIdx) {
      var oppFan = document.querySelector('.opp[data-pi="' + ev.by + '"] .ofan');
      var deckR = $('deck').getBoundingClientRect();
      if (oppFan) {
        var or = oppFan.getBoundingClientRect();
        var n = Math.min(ev.n || 1, 4);
        for (var i = 0; i < n; i++) {
          flyCard('back', { left: deckR.left, top: deckR.top, width: deckR.width, height: deckR.height },
            { left: or.left + or.width / 2 - 14, top: or.top + 6, width: 28, height: 42 }, i * 90);
        }
      }
    }

    renderPiles(view);
    renderHand(view);
    renderControls(view);
    S.prevTop = view.top;

    if (view.msg && view.msg !== (prev && prev.msg)) { /* 메시지는 토스트로 대신 */ }
    if (view.phase === 'over' && (!prev || prev.phase !== 'over')) {
      sfx.win();
      setTimeout(function () { showWin(view, S.myIdx); }, 700);
    }
  }

  /* ---------------- 가림막 (한 폰 모드) ---------------- */
  function showPass(name, cb) {
    var v = $('pass-veil');
    $('pass-who').innerHTML = '<b>' + esc(name) + '</b>님 차례';
    v.classList.add('on');
    $('btn-pass-ok').onclick = function () {
      v.classList.remove('on');
      sfx.tap();
      if (cb) cb();
    };
  }
  function hidePass() { $('pass-veil').classList.remove('on'); }

  return {
    init: init,
    show: show,
    render: render,
    renderLobby: renderLobby,
    layoutHand: layoutHand,
    toast: toast,
    sfx: sfx,
    openColor: openColor,
    openConfirm: openConfirm,
    openSwap: openSwap,
    openSettings: openSettings,
    showWin: showWin,
    hideWin: hideWin,
    closeSheets: closeSheets,
    showPass: showPass,
    hidePass: hidePass,
    setSound: function (v) { S.sound = !!v; },
    isSound: function () { return S.sound; },
    me: function () { return S.myIdx; },
    setMe: function (i) { S.myIdx = i; S.prevCount = -1; },
    reset: function () { S.prevTop = null; S.prevCount = -1; S.view = null; S.skipFly = false; },
    setHandBusy: function (b) { S.handBusy = !!b; },
    flyCard: flyCard,
    COLNAME: COLNAME,
    COL: COL
  };
})();
