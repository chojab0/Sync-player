/* =========================================================
   앱 — 방 만들기/들어가기/한 폰 모드 · 방장 권위 진행 · ntfy 통신
   ========================================================= */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };

  var Rand = {
    id: function (n) {
      var s = '', a = 'abcdefghijkmnpqrstuvwxyz23456789';
      for (var i = 0; i < n; i++) s += a.charAt(Math.floor(Math.random() * a.length));
      return s;
    }
  };

  var A = {
    mode: null,          /* host | guest | local */
    code: null,
    cid: Rand.id(6),
    myPid: 'p0',
    myIdx: 0,
    nickname: '준우',
    st: null,            /* 방장(또는 한 폰) 규칙 상태 */
    view: null,
    roster: [],
    started: false,
    rules: { confirm: true, stack: true, sevenZero: false, drawMode: 'one' },
    timers: { bot: null, uno: null, botUno: null, broadcast: null, join: null },
    pendingFly: null,
    suppressTop: false,
    round: null,          /* 판(라운드) 식별자 — 늦게 온 옛 상태 무시 */
    roundSeen: null,
    lastV: null,
    waitingWelcome: null
  };

  /* ============ 저장 ============ */
  function ls(k, v) {
    try {
      if (v == null) return localStorage.getItem('uno.' + k);
      localStorage.setItem('uno.' + k, v);
    } catch (e) { return null; }
  }

  function nickname(defaultName) {
    return (ls('name') || defaultName || '준우').slice(0, 8);
  }

  /* ============ 화면 이동 ============ */
  function go(name) { UI.show(name); }

  /* ============ 방장: 상태 전파 ============ */
  function broadcast() {
    if (A.mode !== 'host' || !A.st) return;
    var view = UNOEngine.view(A.st);
    Net.send({ k: 'st', s: Date.now(), r: A.round, view: view });
  }
  function broadcastSoon() {
    clearTimeout(A.timers.broadcast);
    A.timers.broadcast = setTimeout(broadcast, 40);
  }

  function afterChange(opts) {
    opts = opts || {};
    if (!A.st) return;
    A.view = UNOEngine.view(A.st);
    if (A.mode === 'host') {
      broadcast();
      UI.render(A.view, { ownPlay: opts.ownPlay });
      scheduleBot();
      watchUno();
    } else if (A.mode === 'local') {
      UI.render(A.view, { ownPlay: opts.ownPlay });
      localTurnGuard();
      scheduleBot();
      watchUno();
    }
  }

  /* ============ UNO 창 감시 ============ */
  function watchUno() {
    var st = A.st;
    if (!st || !st.uno) return;
    var idx = st.uno.idx;
    clearTimeout(A.timers.uno);
    A.timers.uno = setTimeout(function () {
      if (A.st && A.st.uno && A.st.uno.idx === idx) { A.st.uno = null; afterChange(); }
    }, Math.max(0, st.uno.until - Date.now()));

    /* 봇이 사람의 UNO를 잡는다 */
    var bots = st.players.map(function (p, i) { return p.bot && i !== idx ? i : -1; }).filter(function (i) { return i >= 0; });
    clearTimeout(A.timers.botUno);
    if (bots.length && !st.players[idx].bot) {
      A.timers.botUno = setTimeout(function () {
        if (A.st && A.st.uno && A.st.uno.idx === idx && !A.st.players[idx].said) {
          UNOEngine.catchUno(A.st, bots[0]);
          A.st.msg = A.st.players[bots[0]].name + '(AI)가 UNO를 잡았어요!';
          afterChange();
          if (A.mode === 'host') UI.toast(A.st.msg, 2200);
        }
      }, 2400);
    }
  }

  /* ============ 봇 진행 ============ */
  function scheduleBot() {
    clearTimeout(A.timers.bot);
    var st = A.st;
    if (!st || st.phase !== 'play') return;
    var p = st.players[st.turn];
    if (!p.bot) return;
    A.timers.bot = setTimeout(botStep, 760 + Math.random() * 620);
  }

  function botStep() {
    var st = A.st;
    if (!st || st.phase !== 'play') return;
    var p = st.players[st.turn];
    if (!p.bot) return;
    var act = UNOEngine.botAction(st, st.turn);
    var res;
    if (act.a === 'play') res = UNOEngine.playCard(st, st.turn, act.cardId, { color: act.color, target: act.target });
    else if (act.a === 'draw') res = UNOEngine.drawTurnCard(st, st.turn);
    else if (act.a === 'penalty') res = UNOEngine.takePenalty(st, st.turn);
    else res = UNOEngine.passTurn(st, st.turn);
    if (!res.ok) { /* 안전장치: 강제 한 장 뽑고 넘김 */ UNOEngine.drawTurnCard(st, st.turn); UNOEngine.passTurn(st, st.turn); }
    if (st.uno && st.players[st.uno.idx].bot) {
      setTimeout(function () { if (A.st && A.st.uno) { UNOEngine.callUno(A.st, A.st.uno.idx); afterChange(); } }, 420);
    }
    afterChange();
  }

  /* ============ 내 카드 내기 ============ */
  function tapCard(code) {
    var v = A.view;
    if (!v || v.phase !== 'play' || v.turn !== A.myIdx) return;
    var card = UNOEngine.parse(code);
    var rules = v.rules;
    var needColor = card.c === 'W';
    var needTarget = rules.sevenZero && card.t === 'n' && card.v === 7;

    var send = function (color, target) { doPlay(code, color, target); };
    var step2 = function () {
      if (needTarget) {
        var cands = v.players.map(function (p, i) { return { idx: i, name: p.name, cnt: p.cnt }; })
          .filter(function (p) { return p.idx !== A.myIdx; });
        UI.openSwap(cands, function (ti) {
          if (needColor) UI.openColor(function (c) { send(c, ti); });
          else send(null, ti);
        });
      } else if (needColor) {
        UI.openColor(function (c) { send(c); });
      } else send();
    };

    if (rules.confirm) UI.openConfirm(code, step2);
    else step2();
  }

  function handRectFor(code) {
    var el = document.querySelector('.hcard[data-code="' + code + '"]');
    if (!el) return null;
    var r = el.getBoundingClientRect();
    return { left: r.left, top: r.top, width: r.width, height: r.height };
  }

  function doPlay(code, color, target) {
    var from = handRectFor(code);
    var dEl = $('discard');
    var to = dEl.getBoundingClientRect();
    var toRect = { left: to.left, top: to.top, width: to.width, height: to.height };
    UI.sfx.play();
    if (from) UI.flyCard(code, from, toRect);
    A.suppressTop = true;

    if (A.mode === 'guest') {
      Net.send({ k: 'act', cid: A.cid, pid: A.myPid, a: 'play', code: code, color: color, target: target });
      return;
    }
    var st = A.st;
    var idx = st.turn;
    var card = st.players[idx].hand.filter(function (c) { return UNOEngine.code(c) === code; })[0];
    if (!card) return;
    var res = UNOEngine.playCard(st, idx, card.id, { color: color, target: target });
    if (!res.ok) { UI.toast(res.err, 1600); UI.sfx.bad(); return; }
    afterChange({ ownPlay: code });
  }

  /* ============ 뽑기/넘기기/받기 ============ */
  function actDraw() {
    if (A.mode === 'guest') { UI.sfx.draw(); Net.send({ k: 'act', cid: A.cid, pid: A.myPid, a: 'draw' }); return; }
    var res = UNOEngine.drawTurnCard(A.st, A.st.turn);
    if (!res.ok) { UI.toast(res.err, 1400); return; }
    UI.sfx.draw();
    flyDeckToMe(res.count);
    afterChange();
  }
  function actPenalty() {
    if (A.mode === 'guest') { Net.send({ k: 'act', cid: A.cid, pid: A.myPid, a: 'penalty' }); return; }
    var n = A.st.pending;
    var res = UNOEngine.takePenalty(A.st, A.st.turn);
    if (!res.ok) { UI.toast(res.err, 1400); return; }
    UI.sfx.draw();
    flyDeckToMe(n);
    afterChange();
  }
  function actPass() {
    if (A.mode === 'guest') { Net.send({ k: 'act', cid: A.cid, pid: A.myPid, a: 'pass' }); return; }
    UNOEngine.passTurn(A.st, A.st.turn);
    afterChange();
  }
  function flyDeckToMe(n) {
    var deck = $('deck').getBoundingClientRect();
    var hand = $('hand').getBoundingClientRect();
    n = Math.min(n || 1, 4);
    for (var i = 0; i < n; i++) {
      UI.flyCard('back', { left: deck.left, top: deck.top, width: deck.width, height: deck.height },
        { left: hand.left + hand.width / 2 + (i - (n - 1) / 2) * 26, top: hand.top + hand.height * 0.34, width: hand.width * 0.2, height: hand.width * 0.3 }, i * 80);
    }
  }

  function actUno() {
    if (A.mode === 'guest') { Net.send({ k: 'act', cid: A.cid, pid: A.myPid, a: 'uno' }); UI.toast('UNO!'); return; }
    var res = UNOEngine.callUno(A.st, A.myIdx);
    if (res.ok) { UI.toast('UNO!'); afterChange(); }
    else UI.toast(res.err, 1400);
  }
  function actCatch() {
    if (!A.view || !A.view.uno) return;
    if (A.mode === 'guest') {
      Net.send({ k: 'act', cid: A.cid, pid: A.myPid, a: 'catch' });
      UI.toast('잡았다!');
      return;
    }
    var res = UNOEngine.catchUno(A.st, A.myIdx);
    if (res.ok) { UI.sfx.uno(); afterChange(); UI.toast(A.st.msg, 1800); }
    else UI.toast(res.err, 1400);
  }

  /* ============ 방 만들기 ============ */
  function readRules(rootSel) {
    var r = { confirm: true, stack: true, sevenZero: false, drawMode: 'one' };
    document.querySelectorAll(rootSel + ' [data-rule]').forEach(function (b) {
      r[b.getAttribute('data-rule')] = b.classList.contains('on');
    });
    var seg = document.querySelector(rootSel + ' #seg-draw');
    if (seg) {
      var on = seg.querySelector('button.on');
      if (on) r.drawMode = on.getAttribute('data-draw');
    }
    return r;
  }

  function createRoom() {
    var name = ($('in-host-name').value || '준우').trim().slice(0, 8) || '준우';
    A.nickname = name;
    ls('name', name);
    A.rules = readRules('#scr-create');
    A.mode = 'host';
    A.started = false;
    A.myPid = 'p0';
    A.myIdx = 0;
    A.code = String(1000 + Math.floor(Math.random() * 9000));
    A.roster = [{ pid: 'p0', name: name, bot: false, conn: true }];

    Net.open(A.code, onHostMsg);
    renderLobbyScreen();
    go('lobby');
  }

  function inviteUrl() {
    var base = location.origin + location.pathname;
    if (location.protocol === 'file:') base = location.href.replace(/[?#].*$/, '');
    return base + '?room=' + A.code;
  }

  function renderLobbyScreen() {
    UI.renderLobby(A.roster, A.code, true, inviteUrl());
  }

  function onHostMsg(msg) {
    if (!msg || msg.k === 'st') return;
    if (msg.k === 'hello') {
      if (A.started) {
        Net.send({ k: 'deny', to: msg.cid, why: '이미 시작한 방이에요' });
        return;
      }
      var found = A.roster.filter(function (p) { return p.pid === msg.pid || p.name === msg.name; })[0];
      var pid;
      if (found && msg.pid) { pid = found.pid; found.conn = true; found.name = msg.name || found.name; }
      else {
        if (A.roster.length >= 5) { Net.send({ k: 'deny', to: msg.cid, why: '방이 가득 찼어요 (최대 5명)' }); return; }
        pid = 'p' + A.roster.length;
        A.roster.push({ pid: pid, name: msg.name || '친구', bot: false, conn: true });
      }
      Net.send({ k: 'welcome', to: msg.cid, pid: pid, code: A.code });
      Net.send({ k: 'lobby', roster: A.roster, code: A.code });
      renderLobbyScreen();
      UI.toast((msg.name || '친구') + '님이 들어왔어요', 1600);
      UI.sfx.turn();
      return;
    }
    if (msg.k === 'want') { broadcast(); Net.send({ k: 'lobby', roster: A.roster, code: A.code }); return; }
    if (msg.k === 'bye') {
      A.roster = A.roster.map(function (p) {
        if (p.name === msg.name) p.conn = false;
        return p;
      });
      if (A.started && A.st) {
        var i = A.st.players.findIndex(function (p) { return p.pid === msg.pid; });
        if (i >= 0) { A.st.players[i].connected = false; broadcast(); }
      } else renderLobbyScreen();
      return;
    }
    if (msg.k === 'act') {
      if (!A.st || A.st.phase !== 'play') return;
      var idx = A.st.players.findIndex(function (p) { return p.pid === msg.pid; });
      if (idx < 0) return;
      var res = null;
      if (msg.a === 'play') {
        var card = A.st.players[idx].hand.filter(function (c) { return UNOEngine.code(c) === msg.code; })[0];
        if (!card) return;
        res = UNOEngine.playCard(A.st, idx, card.id, { color: msg.color, target: msg.target });
      } else if (msg.a === 'draw') res = UNOEngine.drawTurnCard(A.st, idx);
      else if (msg.a === 'penalty') res = UNOEngine.takePenalty(A.st, idx);
      else if (msg.a === 'pass') res = UNOEngine.passTurn(A.st, idx);
      else if (msg.a === 'uno') res = UNOEngine.callUno(A.st, idx);
      else if (msg.a === 'catch') res = UNOEngine.catchUno(A.st, idx);
      else if (msg.a === 'again') { restart(); return; }
      if (res && !res.ok) Net.send({ k: 'err', to: msg.cid, msg: res.err });
      afterChange();
      return;
    }
  }

  /* ============ 게임 시작 ============ */
  function startGame() {
    if (A.roster.length < 2) { UI.toast('친구를 한 명 더 기다려요', 1600); return; }
    A.st = UNOEngine.create({
      players: A.roster.map(function (p) { return { pid: p.pid, name: p.name, bot: p.bot, connected: true }; }),
      rules: A.rules
    });
    A.started = true;
    A.round = Rand.id(5);
    A.myIdx = A.st.players.findIndex(function (p) { return p.pid === A.myPid; });
    UI.reset();
    UI.setMe(A.myIdx);
    go('game');
    $('hud-room').textContent = '#' + A.code;
    afterChange();
    UI.toast('게임 시작!', 1400);
  }

  function restart() {
    if (!A.st) return;
    var names = A.st.players.map(function (p) { return { pid: p.pid, name: p.name, bot: p.bot }; });
    A.st = UNOEngine.create({ players: names, rules: A.rules });
    A.round = Rand.id(5);
    UI.hideWin();
    UI.reset();
    A.myIdx = A.st.players.findIndex(function (p) { return p.pid === A.myPid; });
    UI.setMe(A.myIdx);
    go('game');
    afterChange();
  }

  /* ============ 게스트 ============ */
  function joinRoom(code, name) {
    A.mode = 'guest';
    A.code = code;
    A.nickname = name;
    ls('name', name);
    A.started = false;
    A.myPid = null;
    UI.reset();
    Net.open(code, onGuestMsg);
    go('join');
    $('join-err').textContent = '';
    Net.send({ k: 'hello', cid: A.cid, name: name });

    clearTimeout(A.timers.join);
    A.timers.join = setTimeout(function () {
      if (!A.myPid) {
        $('join-err').textContent = '방을 찾지 못했어요. 코드를 확인하거나 방장에게 다시 물어봐 주세요';
        Net.close();
        UI.toast('방을 찾지 못했어요', 2200);
      }
    }, 6000);
  }

  function onGuestMsg(msg) {
    if (msg.to && msg.to !== A.cid) return;
    if (msg.k === 'welcome') {
      clearTimeout(A.timers.join);
      A.myPid = msg.pid;
      UI.toast('방에 들어왔어요', 1400);
      go('lobby');
      $('lobby-code').textContent = A.code;
      $('btn-start').classList.add('hidden');
      $('btn-add-bot').classList.add('hidden');
      return;
    }
    if (msg.k === 'lobby') {
      A.roster = msg.roster;
      var meIdx = A.roster.findIndex(function (p) { return p.pid === A.myPid; });
      UI.renderLobby(A.roster, A.code, false, inviteUrl());
      $('lobby-note').textContent = '방장이 시작하면 바로 게임이 열려요';
      return;
    }
    if (msg.k === 'deny') {
      clearTimeout(A.timers.join);
      $('join-err').textContent = msg.why || '들어갈 수 없어요';
      UI.toast(msg.why || '들어갈 수 없어요', 2200);
      Net.close();
      go('join');
      return;
    }
    if (msg.k === 'err') { UI.toast(msg.msg || '할 수 없는 동작이에요', 1600); UI.sfx.bad(); return; }
    if (msg.k === 'st') {
      var v = msg.view;
      if (!v) return;
      /* 늦게 도착한 옛 상태는 버린다 (stateVer) */
      if (msg.r && A.roundSeen === msg.r && A.lastV != null && v.v <= A.lastV) return;
      if (msg.r && A.roundSeen !== msg.r) { A.roundSeen = msg.r; A.lastV = null; }
      if (msg.r) A.lastV = v.v;
      A.view = v;
      if (v && v.players) {
        var idx = v.players.findIndex(function (p) { return p.pid === A.myPid; });
        if (idx >= 0) A.myIdx = idx;
      }
      if (!A.started) {
        A.started = true;
        UI.reset();
        UI.setMe(A.myIdx);
        go('game');
        $('hud-room').textContent = '#' + A.code;
      }
      UI.setMe(A.myIdx);
      UI.render(v, { ownPlay: A.suppressTop ? A.suppressCode : null });
      A.suppressTop = false;
      if (v.ev && v.ev.t === 'catch' && v.players[v.ev.target].pid === A.myPid) UI.sfx.bad();
      return;
    }
  }

  /* ============ 한 폰 모드 ============ */
  function startLocal() {
    var names = [];
    document.querySelectorAll('[data-local-name]').forEach(function (inp) {
      var n = (inp.value || '').trim().slice(0, 8);
      names.push(n);
    });
    var players = names.filter(function (n) { return n; }).map(function (n) {
      return { pid: 'p' + n, name: n, bot: n === 'AI' ? true : false };
    });
    if (players.length < 2) { UI.toast('이름을 두 명 이상 넣어 주세요', 1800); return; }
    A.mode = 'local';
    A.rules = readRules('#scr-local');
    A.myIdx = 0;
    A.myPid = players[0].pid;
    A.st = UNOEngine.create({ players: players, rules: A.rules });
    UI.reset();
    UI.setMe(0);
    go('game');
    $('hud-room').textContent = '한 폰';
    afterChange();
  }

  function localTurnGuard() {
    var st = A.st;
    if (!st || st.phase !== 'play') return;
    var p = st.players[st.turn];
    if (p.bot) return;
    if (st.turn !== A.myIdx) {
      A.myIdx = st.turn;
      UI.setMe(st.turn);
      UI.render(UNOEngine.view(st));
      UI.showPass(p.name, function () { UI.render(UNOEngine.view(st)); });
    }
  }

  /* ============ 네트워크 → 상태 ============ */
  Net.onMessage = function (msg) {
    if (A.mode === 'host') onHostMsg(msg);
    else if (A.mode === 'guest') onGuestMsg(msg);
  };
  Net.onOpen = function () {
    if (A.mode === 'guest' && A.myPid) Net.send({ k: 'want', cid: A.cid });
    if (A.mode === 'host' && A.started) broadcast();
  };

  /* ============ 나가기 ============ */
  function leaveRoom() {
    try { Net.send({ k: 'bye', cid: A.cid, pid: A.myPid, name: A.nickname }); } catch (e) { }
    Net.close();
    A.mode = null; A.st = null; A.started = false; A.view = null;
    clearTimeout(A.timers.bot); clearTimeout(A.timers.uno); clearTimeout(A.timers.botUno);
    UI.reset();
    UI.closeSheets();
    UI.hidePass();
    go('home');
  }

  /* ============ 이벤트 연결 ============ */
  function bind() {
    /* 홈 */
    $('btn-create').onclick = function () { UI.sfx.tap(); $('in-host-name').value = nickname(); go('create'); };
    $('btn-join').onclick = function () { UI.sfx.tap(); $('in-guest-name').value = nickname(); go('join'); setTimeout(function () { $('code-in').children[0].focus(); }, 240); };
    $('btn-local').onclick = function () { UI.sfx.tap(); go('local'); };
    document.querySelectorAll('[data-back]').forEach(function (b) {
      b.onclick = function () { UI.sfx.tap(); go(b.getAttribute('data-back')); };
    });

    /* 스위치 (방 만들기/한 폰 설정/게임 설정) */
    document.querySelectorAll('.sw[data-rule]').forEach(function (sw) {
      sw.addEventListener('click', function () {
        if (sw.closest('#m-settings')) { UI.toast('게임 중에는 바꿀 수 없어요', 1500); return; }
        sw.classList.toggle('on');
        sw.setAttribute('aria-pressed', sw.classList.contains('on') ? 'true' : 'false');
        UI.sfx.tap();
      });
    });
    document.querySelectorAll('#seg-draw button').forEach(function (b) {
      b.addEventListener('click', function () {
        b.parentNode.querySelectorAll('button').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        UI.sfx.tap();
      });
    });

    /* 코드 입력 */
    var inputs = Array.prototype.slice.call($('code-in').children);
    inputs.forEach(function (inp, i) {
      inp.addEventListener('input', function () {
        inp.value = inp.value.replace(/[^0-9]/g, '').slice(0, 1);
        if (inp.value && i < 3) inputs[i + 1].focus();
        if (i === 3 && inp.value) $('btn-join-go').focus();
      });
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Backspace' && !inp.value && i > 0) { inputs[i - 1].focus(); inputs[i - 1].value = ''; e.preventDefault(); }
      });
      inp.addEventListener('paste', function (e) {
        var t = (e.clipboardData || window.clipboardData).getData('text').replace(/[^0-9]/g, '');
        if (!t) return;
        e.preventDefault();
        t.split('').slice(0, 4).forEach(function (ch, j) { if (inputs[j]) inputs[j].value = ch; });
        inputs[Math.min(t.length, 3)].focus();
      });
    });

    $('btn-host-go').onclick = function () { UI.sfx.tap(); createRoom(); };
    $('btn-join-go').onclick = function () {
      var code = inputs.map(function (i) { return i.value; }).join('');
      if (code.length !== 4) { $('join-err').textContent = '4자리 코드를 다 넣어 주세요'; return; }
      var name = ($('in-guest-name').value || '준우').trim().slice(0, 8) || '준우';
      UI.sfx.tap();
      joinRoom(code, name);
    };
    $('btn-local-go').onclick = function () { UI.sfx.tap(); startLocal(); };

    /* 로비 */
    $('lobby-back').onclick = function () { leaveRoom(); };
    $('btn-add-bot').onclick = function () {
      if (A.roster.length >= 5) return;
      var bots = ['봇 민지', '봇 서준', '봇 하늘', '봇 지우'];
      var name = bots[(A.roster.length - 1) % bots.length];
      A.roster.push({ pid: 'p' + A.roster.length, name: name, bot: true, conn: true });
      renderLobbyScreen();
      Net.send({ k: 'lobby', roster: A.roster, code: A.code });
      UI.sfx.pick();
    };
    $('btn-start').onclick = function () { UI.sfx.tap(); startGame(); };
    $('btn-copy').onclick = function () {
      var url = inviteUrl();
      var done = function () { UI.toast('링크를 복사했어요', 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, function () { fallbackCopy(url, done); });
      } else fallbackCopy(url, done);
    };
    $('btn-share').onclick = function () {
      var url = inviteUrl();
      if (navigator.share) navigator.share({ title: 'UNO 같이 하자', text: '방 코드 ' + A.code, url: url }).catch(function () { });
      else { fallbackCopy(url, function () { UI.toast('링크를 복사했어요', 1600); }); }
    };

    /* 게임 헤더 */
    $('btn-exit').onclick = function () {
      UI.sfx.tap();
      $('exit-sub').textContent = A.mode === 'host' ? '방장이 나가면 방이 닫혀요' : '지금 나가면 이 판에서 빠져요';
      UI.openSheetPublic('m-exit');
    };
    $('btn-exit-ok').onclick = function () { leaveRoom(); };
    $('btn-sound').onclick = function () {
      UI.setSound(!UI.isSound());
      ls('sound', UI.isSound() ? '1' : '0');
      UI.sfx.tap();
      UI.toast(UI.isSound() ? '소리 켜짐' : '소리 꺼짐', 1200);
    };
    $('btn-settings').onclick = function () {
      UI.sfx.tap();
      UI.openSettings(A.view, { code: A.code });
      $('set-sound').classList.toggle('on', UI.isSound());
    };
    $('set-sound').onclick = function () {
      UI.setSound(!UI.isSound());
      ls('sound', UI.isSound() ? '1' : '0');
      $('set-sound').classList.toggle('on', UI.isSound());
      UI.sfx.tap();
    };

    /* 승리 시트 */
    $('btn-win-again').onclick = function () {
      UI.sfx.tap();
      if (A.mode === 'guest') Net.send({ k: 'act', cid: A.cid, pid: A.myPid, a: 'again' });
      else restart();
      UI.hideWin();
    };
    $('btn-win-leave').onclick = function () { leaveRoom(); };

    /* 힌트 pill (이벤트 위임) */
    $('hint').addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]');
      if (!b) return;
      UI.sfx.tap();
      var a = b.getAttribute('data-act');
      if (a === 'draw') actDraw();
      else if (a === 'penalty') actPenalty();
      else if (a === 'pass') actPass();
      else if (a === 'play-drawn') {
        var code = A.view && A.view.drawn ? A.view.drawn.code : null;
        if (code) tapCard(code);
      }
    });

    /* 키보드 (PC 편의) */
    document.addEventListener('keydown', function (e) {
      if (e.target && /input|textarea/i.test(e.target.tagName)) return;
      if (e.key === 'u' || e.key === 'U') actUno();
    });
  }

  function fallbackCopy(text, cb) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); cb && cb(); } catch (e) { UI.toast('복사가 안 됐어요 — 링크를 길게 눌러 복사해 주세요', 2400); }
    ta.remove();
  }

  /* ============ 시작 ============ */
  function boot() {
    UI.init({
      onTapCard: tapCard,
      onUno: actUno,
      onCatch: actCatch,
      onDeck: function () {
        var v = A.view;
        if (!v || v.turn !== A.myIdx) return;
        if (v.pending > 0) actPenalty();
        else if (!v.drawn) actDraw();
      }
    });
    if (ls('sound') === '0') UI.setSound(false);
    bind();

    var params = new URLSearchParams(location.search);
    var room = (params.get('room') || '').replace(/[^0-9]/g, '').slice(0, 4);
    if (room.length === 4) {
      var inputs = Array.prototype.slice.call($('code-in').children);
      room.split('').forEach(function (ch, i) { inputs[i].value = ch; });
      var nm = ls('name') || ('친구' + (10 + Math.floor(Math.random() * 89)));
      $('in-guest-name').value = nm;
      go('join');
      setTimeout(function () { joinRoom(room, nm); }, 350);
    }
  }

  /* UI 쪽에서 시트 열기 (exit) */
  UI.openSheetPublic = function (id) {
    var veil = document.getElementById('veil');
    veil.classList.remove('hidden');
    var el = document.getElementById(id);
    el.classList.remove('hidden');
    requestAnimationFrame(function () { veil.classList.add('on'); el.classList.add('on'); });
  };

  window.addEventListener('load', boot);
  window.addEventListener('beforeunload', function () {
    if (A.mode === 'host' || A.mode === 'guest') {
      try { Net.send({ k: 'bye', cid: A.cid, pid: A.myPid, name: A.nickname }); } catch (e) { }
    }
  });
})();
