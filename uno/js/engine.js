/* =========================================================
   UNO 엔진 — 순수 규칙 코어
   ---------------------------------------------------------
   · 방장(호스트) 브라우저와 '한 폰으로 하기'가 같은 코드를 쓴다
   · 카드는 { id, c, t, v }  c=색(R/Y/G/B/W) t=n|skip|rev|d2|wild|w4
   · 카드 코드(R7, GS, RA2, WC, W4)는 화면 이미지 이름과 같다
   ========================================================= */
(function (root) {
  'use strict';

  var COLORS = ['R', 'Y', 'G', 'B'];

  function code(card) {
    if (!card) return '';
    if (card.c === 'W') return card.t === 'w4' ? 'W4' : 'WC';
    var v = card.t === 'n' ? String(card.v)
      : card.t === 'skip' ? 'S'
        : card.t === 'rev' ? 'R'
          : card.t === 'd2' ? 'A2' : 'X';
    return card.c + v;
  }

  /* 카드 코드 → 속성 (클라이언트가 낼 수 있는지 판단할 때도 쓴다) */
  function parse(codeStr) {
    codeStr = String(codeStr || '');
    var c = codeStr.charAt(0), rest = codeStr.slice(1);
    if (c === 'W') return { c: 'W', t: rest === '4' ? 'w4' : 'wild', v: null };
    if (rest === 'S') return { c: c, t: 'skip', v: null };
    if (rest === 'R') return { c: c, t: 'rev', v: null };
    if (rest === 'A2') return { c: c, t: 'd2', v: null };
    return { c: c, t: 'n', v: parseInt(rest, 10) };
  }

  function makeDeck() {
    var cards = [], n = 0;
    function push(c, t, v) { cards.push({ id: c + t + (v == null ? '' : v) + '#' + (n++), c: c, t: t, v: v == null ? null : v }); }
    COLORS.forEach(function (c) {
      push(c, 'n', 0);
      for (var v = 1; v <= 9; v++) { push(c, 'n', v); push(c, 'n', v); }
      push(c, 'skip', null); push(c, 'skip', null);
      push(c, 'rev', null); push(c, 'rev', null);
      push(c, 'd2', null); push(c, 'd2', null);
    });
    for (var i = 0; i < 4; i++) { push('W', 'wild', null); push('W', 'w4', null); }
    return cards;
  }

  function shuffle(arr, rnd) {
    rnd = rnd || Math.random;
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  function topCard(st) { return st.discard[st.discard.length - 1] || null; }

  function nextIdx(st, steps) {
    var n = st.players.length;
    steps = steps == null ? 1 : steps;
    return ((st.turn + st.dir * steps) % n + n) % n;
  }

  /* ---------- 낼 수 있는 카드인지 ---------- */
  function canPlayCard(st, card) {
    var top = topCard(st);
    if (!top) return false;
    /* 공격 누적 중에는 되받아치는 카드만 */
    if (st.pending > 0) {
      if (!st.rules.stack) return false;
      if (st.pendKind === 'w4') return card.t === 'w4';
      return card.t === 'd2' || card.t === 'w4';   /* +2 위엔 +2/+4 */
    }
    if (card.c === 'W') return true;
    if (card.c === st.color) return true;
    if (top.c === 'W') return false;               /* 와일드 위엔 색으로만 */
    if (card.t === 'n' && top.t === 'n') return card.v === top.v;
    if (card.t !== 'n' && card.t === top.t) return true;
    return false;
  }

  function canPlayCode(codeStr, topCode, color, pending, pendKind, rules) {
    var card = parse(codeStr), top = parse(topCode);
    if (pending > 0) {
      if (!rules || !rules.stack) return false;
      if (pendKind === 'w4') return card.t === 'w4';
      return card.t === 'd2' || card.t === 'w4';
    }
    if (card.c === 'W') return true;
    if (card.c === color) return true;
    if (top.c === 'W') return false;
    if (card.t === 'n' && top.t === 'n') return card.v === top.v;
    if (card.t !== 'n' && card.t === top.t) return true;
    return false;
  }

  function playableList(st, idx) {
    return st.players[idx].hand.filter(function (c) { return canPlayCard(st, c); });
  }

  /* ---------- 덱/버린 더미 ---------- */
  function reshuffleIfNeeded(st) {
    if (st.deck.length > 0) return;
    if (st.discard.length <= 1) return;
    var top = st.discard.pop();
    var rest = st.discard.splice(0, st.discard.length);
    /* 와일드는 색을 정해야 하므로 덱으로 돌릴 때 R 로 초기화 */
    rest.forEach(function (c) { if (c.c === 'W') { c.c = 'W'; } });
    st.deck = shuffle(rest);
    st.discard = [top];
    st.msg = '덱을 다시 섞었어요';
  }

  function drawCards(st, idx, count) {
    var got = [];
    for (var i = 0; i < count; i++) {
      reshuffleIfNeeded(st);
      var c = st.deck.pop();
      if (!c) break;
      st.players[idx].hand.push(c);
      got.push(c);
    }
    return got;
  }

  /* ---------- 판 만들기 ---------- */
  function create(opts) {
    opts = opts || {};
    var rules = {
      confirm: opts.rules && opts.rules.confirm != null ? !!opts.rules.confirm : true,
      stack: opts.rules && opts.rules.stack != null ? !!opts.rules.stack : true,
      sevenZero: opts.rules && opts.rules.sevenZero != null ? !!opts.rules.sevenZero : false,
      drawMode: (opts.rules && opts.rules.drawMode) || 'one'
    };
    var players = (opts.players || []).map(function (p, i) {
      return {
        pid: p.pid || ('p' + i),
        name: p.name || ('플레이어' + (i + 1)),
        bot: !!p.bot,
        connected: p.connected !== false,
        hand: [],
        said: false
      };
    });
    var st = {
      players: players,
      deck: shuffle(makeDeck()),
      discard: [],
      dir: 1,
      turn: 0,
      color: 'R',
      pending: 0,
      pendKind: null,
      rules: rules,
      phase: 'play',
      drawn: null,
      uno: null,
      winner: null,
      rankings: [],
      v: 0,
      msg: '',
      ev: null
    };
    players.forEach(function (p) { drawCards(st, players.indexOf(p), 7); });

    /* 첫 카드는 와일드가 아니게 */
    var first = null;
    while (st.deck.length) {
      var c = st.deck.pop();
      if (c.c !== 'W') { first = c; break; }
      st.deck.unshift(c);
    }
    st.discard = [first];
    st.color = first.c;
    st.ev = { t: 'start' };

    /* 첫 카드 효과 */
    if (first.t === 'skip') {
      st.turn = nextIdx(st, 1);
      st.msg = players[0].name + '님은 건너뛰었어요';
    } else if (first.t === 'rev') {
      st.dir = -1;
      st.turn = ((st.turn - 1) % players.length + players.length) % players.length;
      st.msg = '처음부터 반시계 방향!';
    } else if (first.t === 'd2') {
      if (rules.stack) {
        st.pending = 2; st.pendKind = 'd2'; st.turn = 0;
        st.msg = '처음부터 +2 공격!';
      } else {
        drawCards(st, 0, 2); st.turn = 1;
        st.msg = '처음부터 +2! ' + players[0].name + '님이 2장 받았어요';
      }
    }
    return st;
  }

  function beginTurnMsg(st) {
    var p = st.players[st.turn];
    if (st.pending > 0) st.msg = p.name + '님, +' + st.pending + ' 받거나 되받아치세요';
  }

  function checkUnoAfterPlay(st, idx) {
    var p = st.players[idx];
    if (st.phase === 'over') return;
    if (p.hand.length === 1) {
      p.said = false;
      st.uno = { idx: idx, until: Date.now() + 5200 };
      st.msg = p.name + '님 1장 남았어요! UNO 외칠 시간 5초';
    } else if (p.hand.length > 1) {
      p.said = false;
    }
  }

  /* ---------- 카드 내기 ---------- */
  function playCard(st, idx, cardId, opts) {
    opts = opts || {};
    if (st.phase !== 'play') return { ok: false, err: '게임이 끝났어요' };
    if (st.turn !== idx) return { ok: false, err: '내 차례가 아니에요' };
    var p = st.players[idx];
    var ci = p.hand.findIndex(function (c) { return c.id === cardId; });
    if (ci < 0) return { ok: false, err: '손에 없는 카드예요' };
    var card = p.hand[ci];
    if (!canPlayCard(st, card)) return { ok: false, err: '지금 낼 수 없는 카드예요' };

    var chosen = null;
    if (card.c === 'W') {
      chosen = String(opts.color || '').toUpperCase();
      if (COLORS.indexOf(chosen) < 0) return { ok: false, err: '색을 골라 주세요' };
    }
    var swapTarget = null;
    if (st.rules.sevenZero && card.t === 'n' && card.v === 7) {
      var ti = opts.target;
      if (ti == null || ti === idx || !st.players[ti]) return { ok: false, err: '바꿀 사람을 골라 주세요' };
      swapTarget = ti;
    }

    p.hand.splice(ci, 1);
    st.discard.push(card);
    st.drawn = null;
    st.ev = { t: 'play', by: idx, code: code(card), color: chosen || null };
    var top = card;
    if (st.color !== st.pendKind) { /* noop */ }
    if (card.c !== 'W') st.color = card.c;
    else st.color = chosen;

    var steps = 1;
    var skipMsg = '';

    if (card.t === 'skip') {
      steps = 2;
      skipMsg = st.players[nextIdx(st, 1)].name + '님 건너뜀';
    } else if (card.t === 'rev') {
      st.dir = -st.dir;
      if (st.players.length === 2) { steps = 2; skipMsg = '리버스 — 한 번 더!'; }
      else skipMsg = st.dir > 0 ? '시계 방향으로 전환' : '반시계 방향으로 전환';
      st.ev.t = 'rev';
    } else if (card.t === 'd2' || card.t === 'w4') {
      var add = card.t === 'd2' ? 2 : 4;
      if (st.rules.stack) {
        st.pending += add;
        st.pendKind = card.t;
        steps = 1;
        skipMsg = '+' + st.pending + ' 공격';
      } else {
        var victim = nextIdx(st, 1);
        drawCards(st, victim, add);
        st.pending = 0; st.pendKind = null;
        steps = 2;
        skipMsg = st.players[victim].name + '님이 ' + add + '장 받았어요';
      }
    } else if (st.rules.sevenZero && card.t === 'n' && card.v === 0) {
      /* 0 — 모두 손패를 진행 방향으로 넘긴다 */
      var hands = st.players.map(function (pl) { return pl.hand; });
      st.players.forEach(function (pl, i) {
        var from = ((i - st.dir) % st.players.length + st.players.length) % st.players.length;
        pl.hand = hands[from];
      });
      st.ev.t = 'rotate';
      skipMsg = '0 — 모두 손패를 넘겼어요';
      st.players.forEach(function (pl) { pl.said = false; });
    } else if (st.rules.sevenZero && card.t === 'n' && card.v === 7) {
      var tmp = st.players[swapTarget].hand;
      st.players[swapTarget].hand = p.hand;
      p.hand = tmp;
      st.ev.t = 'swap';
      st.ev.target = swapTarget;
      skipMsg = p.name + ' ↔ ' + st.players[swapTarget].name + ' 손패 교환';
      st.players[swapTarget].said = false;
    }

    /* 낸 뒤 패 수 확인 (7 교환 뒤에는 교환 결과 기준) */
    if (p.hand.length === 0) {
      st.phase = 'over';
      st.winner = idx;
      st.rankings = [idx];
      st.ev = { t: 'win', by: idx, code: code(card) };
      st.msg = p.name + '님 승리!';
      st.v++;
      return { ok: true, card: card, win: true };
    }
    if (skipMsg) st.msg = skipMsg;
    checkUnoAfterPlay(st, idx);
    st.turn = nextIdx(st, steps);
    if (st.pending > 0) beginTurnMsg(st);
    st.v++;
    return { ok: true, card: card };
  }

  /* ---------- 뽑기 ---------- */
  function drawTurnCard(st, idx) {
    if (st.phase !== 'play') return { ok: false, err: '게임이 끝났어요' };
    if (st.turn !== idx) return { ok: false, err: '내 차례가 아니에요' };
    if (st.pending > 0) return takePenalty(st, idx);
    if (st.drawn) return { ok: false, err: '이미 뽑았어요' };

    var got = drawCards(st, idx, 1);
    if (!got.length) return { ok: false, err: '덱이 비었어요' };
    st.ev = { t: 'draw', by: idx, n: 1 };
    st.players[idx].said = false;

    if (st.rules.drawMode === 'until') {
      var tries = 0;
      while (!canPlayCard(st, got[got.length - 1]) && tries < 40) {
        var more = drawCards(st, idx, 1);
        if (!more.length) break;
        got = got.concat(more); tries++;
      }
    }
    var last = got[got.length - 1];
    st.drawn = { idx: idx, cardId: last.id };
    st.msg = got.length > 1 ? got.length + '장 뽑았어요 — 낼 카드가 나왔어요' : '1장 뽑았어요';
    st.v++;
    return { ok: true, count: got.length, playable: canPlayCard(st, last) };
  }

  function passTurn(st, idx) {
    if (st.phase !== 'play') return { ok: false, err: '게임이 끝났어요' };
    if (st.turn !== idx) return { ok: false, err: '내 차례가 아니에요' };
    if (st.pending > 0) return takePenalty(st, idx);
    st.drawn = null;
    st.ev = { t: 'pass', by: idx };
    st.msg = '';
    st.turn = nextIdx(st, 1);
    st.v++;
    return { ok: true };
  }

  function takePenalty(st, idx) {
    if (st.turn !== idx) return { ok: false, err: '내 차례가 아니에요' };
    var n = st.pending;
    if (!n) return { ok: false, err: '받을 공격이 없어요' };
    drawCards(st, idx, n);
    st.pending = 0; st.pendKind = null; st.drawn = null;
    st.players[idx].said = false;
    st.ev = { t: 'penalty', by: idx, n: n };
    st.msg = st.players[idx].name + '님이 ' + n + '장 받았어요';
    st.turn = nextIdx(st, 1);
    st.v++;
    return { ok: true, n: n };
  }

  /* ---------- UNO ---------- */
  function callUno(st, idx) {
    var p = st.players[idx];
    if (!p) return { ok: false, err: '없는 플레이어' };
    if (p.hand.length > 2) return { ok: false, err: 'UNO는 1장 남았을 때!' };
    p.said = true;
    if (st.uno && st.uno.idx === idx) st.uno = null;
    st.ev = { t: 'uno', by: idx };
    st.msg = p.name + ': UNO!';
    st.v++;
    return { ok: true };
  }

  function catchUno(st, catcher) {
    var win = st.uno;
    if (!win) return { ok: false, err: '지금은 잡을 수 없어요' };
    if (win.idx === catcher) return { ok: false, err: '내 UNO는 못 잡아요' };
    var p = st.players[win.idx];
    if (p.said) return { ok: false, err: '이미 외쳤어요' };
    drawCards(st, win.idx, 2);
    p.said = false;
    st.uno = null;
    st.ev = { t: 'catch', by: catcher, target: win.idx, n: 2 };
    st.msg = st.players[catcher].name + '님이 ' + p.name + '님 UNO를 잡았다! +2';
    st.v++;
    return { ok: true };
  }

  /* ---------- AI ---------- */
  function pickColor(st, idx) {
    var count = { R: 0, Y: 0, G: 0, B: 0 };
    st.players[idx].hand.forEach(function (c) { if (count[c.c] != null) count[c.c]++; });
    var best = 'R';
    COLORS.forEach(function (c) { if (count[c] > count[best]) best = c; });
    return best;
  }

  function botAction(st, idx) {
    var p = st.players[idx];
    var playable = playableList(st, idx);
    if (st.pending > 0) {
      if (playable.length) return { a: 'play', cardId: playable[0].id, color: playable[0].c === 'W' ? pickColor(st, idx) : null };
      return { a: 'penalty' };
    }
    if (playable.length) {
      /* 색 카드 먼저, 액션 카드는 아끼기, 와일드는 마지막 */
      var order = playable.slice().sort(function (a, b) {
        var sc = function (c) {
          if (c.c === 'W') return 3 + (c.t === 'w4' ? 1 : 0);
          if (c.t === 'n') return 0;
          return 1;
        };
        return sc(a) - sc(b) || (a.c === st.color ? -1 : 1);
      });
      var pick = order[0];
      var res = { a: 'play', cardId: pick.id, color: pick.c === 'W' ? pickColor(st, idx) : null };
      if (st.rules.sevenZero && pick.t === 'n' && pick.v === 7) {
        var best = null, bestLen = 1e9;
        st.players.forEach(function (pl, i) {
          if (i !== idx && pl.hand.length < bestLen) { bestLen = pl.hand.length; best = i; }
        });
        res.target = best;
      }
      return res;
    }
    if (!st.drawn) return { a: 'draw' };
    return { a: 'pass' };
  }

  /* ---------- 화면용 상태 ---------- */
  function view(st) {
    var top = topCard(st);
    return {
      v: st.v,
      turn: st.turn,
      dir: st.dir,
      color: st.color,
      deck: st.deck.length,
      pending: st.pending,
      pendKind: st.pendKind,
      phase: st.phase,
      winner: st.winner,
      rankings: st.rankings,
      rules: st.rules,
      msg: st.msg,
      ev: st.ev,
      top: code(top),
      topColor: top && top.c === 'W' ? st.color : (top ? top.c : null),
      discard: st.discard.slice(-3).map(code),
      players: st.players.map(function (p) {
        return { pid: p.pid, name: p.name, bot: p.bot, conn: p.connected !== false, cnt: p.hand.length, said: !!p.said };
      }),
      hands: st.players.map(function (p) { return p.hand.map(code); }),
      drawn: st.drawn ? { idx: st.drawn.idx, code: code(st.players[st.drawn.idx].hand.find(function (c) { return c.id === st.drawn.cardId; })) } : null,
      uno: st.uno ? { idx: st.uno.idx, until: st.uno.until } : null
    };
  }

  var API = {
    COLORS: COLORS,
    code: code,
    parse: parse,
    makeDeck: makeDeck,
    shuffle: shuffle,
    create: create,
    canPlayCard: canPlayCard,
    canPlayCode: canPlayCode,
    playableList: playableList,
    topCard: topCard,
    playCard: playCard,
    drawTurnCard: drawTurnCard,
    passTurn: passTurn,
    takePenalty: takePenalty,
    callUno: callUno,
    catchUno: catchUno,
    botAction: botAction,
    view: view
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  root.UNOEngine = API;
})(typeof window !== 'undefined' ? window : this);
