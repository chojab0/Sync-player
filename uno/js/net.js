/* =========================================================
   통신 — 실시간 채널 (WebSocket) + ntfy.sh 폴백
   ---------------------------------------------------------
   · 기본: Supabase Realtime 브로드캐스트 채널 (무료·무로그인, WSS)
     - 방 하나가 채널 하나(uno-XXXX)이고, 방장은 상태(st),
       게스트는 행동(act)만 주고받는다
   · 폴백: ntfy.sh JSON Pub/Sub + SSE
     - 무료 공용 서버는 발행이 분당 몇 건으로 제한돼서(429)
       실시간 대전에는 부족하다. 채널 연결이 안 될 때만 쓴다
   ========================================================= */
var Net = (function () {
  'use strict';
  var SB_HOST = 'gjvvdmbhuontdniedzbk.supabase.co';
  var SB_KEY = 'sb_publishable_WZN_zJ063NP8pI4b8PrG0w_d9RsGeJg';
  var NTFY = 'https://ntfy.sh';
  var NTFY_PREFIX = 'pickle-uno-v1-room-';

  var P = {
    provider: null,      /* 'ws' | 'ntfy' */
    topic: null,         /* uno-1234 */
    closed: true,
    ws: null,
    ref: 0,
    joined: false,
    queue: [],
    hb: null,
    tries: 0,
    es: null,
    sending: false,
    seen: Object.create(null),
    order: [],
    lastPost: 0
  };

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* ---------------- 공통 ---------------- */
  function open(code, onMessage) {
    close();
    P.closed = false;
    P.topic = 'uno-' + String(code).replace(/[^0-9]/g, '');
    Net.onMessage = onMessage;
    tryWs();
  }

  function close() {
    P.closed = true;
    P.provider = null;
    P.joined = false;
    P.queue.length = 0;
    clearInterval(P.hb);
    if (P.ws) { try { P.ws.close(); } catch (e) { } P.ws = null; }
    if (P.es) { try { P.es.close(); } catch (e) { } P.es = null; }
    P.es = null;
    P.sending = false;
  }

  function send(msg) {
    if (P.closed) return;
    if (P.provider === 'ws') sendWs(msg);
    else if (P.provider === 'ntfy') pushNtfy(msg);
    else P.queue.push(msg);           /* 아직 채널이 안 열렸으면 대기 */
  }

  function flush() {
    var q = P.queue.splice(0, P.queue.length);
    q.forEach(function (m) { send(m); });
  }

  /* ---------------- 1) WebSocket 채널 ---------------- */
  function wsUrl() {
    return 'wss://' + SB_HOST + '/realtime/v1/websocket?apikey=' + encodeURIComponent(SB_KEY) + '&vsn=1.0.0';
  }

  function tryWs() {
    if (P.closed) return;
    var ws;
    try { ws = new WebSocket(wsUrl()); } catch (e) { useNtfy(); return; }
    P.ws = ws;
    var settled = false;
    var timer = setTimeout(function () {
      if (settled) return;
      settled = true;
      try { ws.close(); } catch (e) { }
      if (P.ws === ws) P.ws = null;
      useNtfy();
    }, 4500);

    ws.onopen = function () {
      ws.send(JSON.stringify({
        topic: 'realtime:' + P.topic,
        event: 'phx_join',
        payload: { config: { broadcast: { self: false }, presence: { key: '' } }, access_token: SB_KEY },
        ref: 'j' + (++P.ref)
      }));
    };

    ws.onmessage = function (ev) {
      var d;
      try { d = JSON.parse(ev.data); } catch (e) { return; }
      if (d.event === 'phx_reply' && d.payload) {
        var st = d.payload.status;
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          if (st === 'ok') {
            P.provider = 'ws';
            P.joined = true;
            P.tries = 0;
            startHeartbeat();
            flush();
            if (Net.onOpen) Net.onOpen();
          } else {
            try { ws.close(); } catch (e) { }
            useNtfy();
          }
        }
        return;
      }
      if (d.event === 'broadcast' && d.payload && d.payload.event === 'msg') {
        var m = d.payload.payload;
        if (typeof m === 'string') { try { m = JSON.parse(m); } catch (e) { return; } }
        if (m && Net.onMessage) Net.onMessage(m);
        return;
      }
      if (d.event === 'phx_error' || d.event === 'phx_close') {
        try { ws.close(); } catch (e) { }
      }
    };

    ws.onclose = function () {
      clearTimeout(timer);
      clearInterval(P.hb);
      if (P.closed) return;
      if (!settled) { settled = true; useNtfy(); return; }
      if (P.provider === 'ws') {
        P.provider = null;
        P.joined = false;
        var wait = Math.min(7000, 500 * Math.pow(2, Math.min(P.tries++, 4)));
        setTimeout(function () { if (!P.closed) tryWs(); }, wait);
      }
    };
  }

  function startHeartbeat() {
    clearInterval(P.hb);
    P.hb = setInterval(function () {
      if (P.ws && P.ws.readyState === 1) {
        try {
          P.ws.send(JSON.stringify({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: 'h' + (++P.ref) }));
        } catch (e) { }
      }
    }, 22000);
  }

  function sendWs(msg) {
    if (!P.ws || P.ws.readyState !== 1 || !P.joined) { P.queue.push(msg); return; }
    var body = JSON.stringify({
      topic: 'realtime:' + P.topic,
      event: 'broadcast',
      payload: { type: 'broadcast', event: 'msg', payload: msg },
      ref: 'm' + (++P.ref)
    });
    if (body.length > 200000) return;
    try { P.ws.send(body); } catch (e) { P.queue.push(msg); }
  }

  /* ---------------- 2) ntfy.sh 폴백 ---------------- */
  function useNtfy() {
    if (P.closed) return;
    P.provider = 'ntfy';
    var topic = NTFY_PREFIX + P.topic.replace(/^uno-/, '');
    try { P.es = new EventSource(NTFY + '/' + topic + '/sse'); } catch (e) { return; }
    P.es.onopen = function () { flush(); if (Net.onOpen) Net.onOpen(); };
    P.es.onmessage = function (e) {
      var data;
      try { data = JSON.parse(e.data); } catch (err) { return; }
      if (!data || data.event !== 'message') return;
      if (data.id) {
        if (P.seen[data.id]) return;
        P.seen[data.id] = 1;
        P.order.push(data.id);
        if (P.order.length > 300) delete P.seen[P.order.shift()];
      }
      var msg;
      try { msg = JSON.parse(data.message); } catch (err) { return; }
      if (msg && Net.onMessage) Net.onMessage(msg);
    };
    flush();
  }

  function pushNtfy(msg) {
    if (msg.k === 'st') {
      for (var i = P.queue.length - 1; i >= 0; i--) if (P.queue[i].k === 'st') P.queue.splice(i, 1);
    }
    P.queue.push(msg);
    if (P.queue.length > 30) P.queue.shift();
    drainNtfy();
  }

  function drainNtfy() {
    if (P.sending || P.closed || P.provider !== 'ntfy') return;
    if (!P.queue.length) return;
    P.sending = true;
    var msg = P.queue[0];
    var topic = NTFY + '/' + NTFY_PREFIX + P.topic.replace(/^uno-/, '');
    var gap = Math.max(0, 260 - (Date.now() - P.lastPost));
    sleep(gap).then(function () {
      P.lastPost = Date.now();
      return fetch(topic, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(msg) });
    }).then(function (res) {
      if (res.status === 429) {
        var ra = parseInt(res.headers.get('retry-after') || '5', 10);
        return sleep(Math.min(isFinite(ra) ? ra : 5, 20) * 1000).then(function () { throw { retry: true }; });
      }
      if (!res.ok) throw { retry: false };
      P.queue.shift();
    }).catch(function () { P.queue.shift(); }).then(function () {
      P.sending = false;
      if (P.queue.length) setTimeout(drainNtfy, 120);
    });
  }

  return {
    open: open,
    close: close,
    send: send,
    provider: function () { return P.provider; },
    isOpen: function () { return !P.closed && !!P.provider; },
    onMessage: null,
    onOpen: null
  };
})();
