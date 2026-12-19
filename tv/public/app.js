(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // ───────────── 상태 ─────────────
  let ws = null;
  let wsOpen = false;
  let serverState = null;
  let reqId = 1;
  const pending = new Map();
  let reconnectTimer = null;
  let stateProbeTimer = null;

  let activeTab = 'remote';
  let remoteMode = 'touch';
  let playing = false;
  let powerMenuOpen = false;
  let sheetOpen = false;

  let appList = [];
  let inputList = [];
  let appsLoaded = false;
  let appsLoading = false;

  let kbSynced = '';
  let kbComposing = false;
  let kbChain = Promise.resolve();
  let syncTimer = null;

  let toastTimer = null;

  // ───────────── WebSocket (PC 서버 ↔ 브라우저) ─────────────
  function connectWs() {
    if (ws && (ws.readyState === 0 || ws.readyState === 1)) return;
    clearTimeout(reconnectTimer);
    const proto = location.protocol === 'https:' ? 'wss' : 'ws';
    let sock;
    try {
      sock = new WebSocket(`${proto}://${location.host}/ws`);
    } catch {
      scheduleReconnect();
      return;
    }
    ws = sock;
    sock.onopen = () => {
      if (ws !== sock) return;
      wsOpen = true;
      clearTimeout(stateProbeTimer);
      wsSend({ action: 'state' });
      render();
    };
    sock.onmessage = (ev) => {
      if (ws !== sock) return;
      let msg;
      try {
        msg = JSON.parse(ev.data);
      } catch {
        return;
      }
      handleMessage(msg);
    };
    sock.onclose = () => {
      if (ws !== sock) return;
      wsOpen = false;
      ws = null;
      failAllPending('서버 연결이 끊어졌어요');
      render();
      scheduleReconnect();
    };
    sock.onerror = () => {};
  }

  function scheduleReconnect() {
    clearTimeout(reconnectTimer);
    reconnectTimer = setTimeout(connectWs, 1200);
  }

  function probeState() {
    if (!ws || ws.readyState !== 1) {
      connectWs();
      return;
    }
    wsSend({ action: 'state' });
    clearTimeout(stateProbeTimer);
    stateProbeTimer = setTimeout(() => {
      // 응답이 없으면 좀비 소켓으로 보고 닫아서 재연결 유도
      if (ws && ws.readyState === 1) {
        try {
          ws.close();
        } catch {}
      }
    }, 3000);
  }

  function wsSend(obj) {
    if (!ws || ws.readyState !== 1) return false;
    try {
      ws.send(JSON.stringify(obj));
      return true;
    } catch {
      return false;
    }
  }

  function request(action, payload = {}, timeout = 10000) {
    return new Promise((resolve, reject) => {
      if (!ws || ws.readyState !== 1) {
        reject(new Error('PC 리모컨 서버와 연결이 끊겼어요'));
        return;
      }
      const id = reqId++;
      const timer = setTimeout(() => {
        pending.delete(id);
        reject(new Error('응답이 너무 늦어요. TV 상태를 확인해 주세요'));
      }, timeout);
      pending.set(id, { resolve, reject, timer });
      try {
        ws.send(JSON.stringify({ ...payload, rid: id, action }));
      } catch {
        clearTimeout(timer);
        pending.delete(id);
        reject(new Error('요청을 보내지 못했어요'));
      }
    });
  }

  function failAllPending(reason) {
    for (const [, p] of pending) {
      clearTimeout(p.timer);
      p.reject(new Error(reason));
    }
    pending.clear();
  }

  function handleMessage(msg) {
    if (!msg || typeof msg !== 'object') return;
    if (msg.type === 'state') {
      clearTimeout(stateProbeTimer);
      const prev = serverState;
      serverState = msg;
      if (msg.status === 'connected' && (!prev || prev.status !== 'connected')) {
        appsLoaded = false;
        if (activeTab === 'apps') loadApps(false);
        // '연결하는 중…' 안내 토스트는 연결되면 바로 치운다
        const t = $('toast');
        if (t.classList.contains('show') && /연결하는 중/.test(t.textContent)) t.classList.remove('show');
      }
      render();
      return;
    }
    if (msg.type === 'reply') {
      const p = pending.get(msg.id);
      if (p) {
        pending.delete(msg.id);
        clearTimeout(p.timer);
        if (msg.ok) p.resolve(msg);
        else p.reject(new Error(msg.error || '요청이 실패했어요'));
      }
      return;
    }
    if (msg.type === 'notice') {
      if (msg.text) toast(msg.text);
    }
  }

  // ───────────── 공용 도우미 ─────────────
  function toast(text, ms = 2300) {
    const el = $('toast');
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), ms);
  }

  function haptic(ms = 8) {
    try {
      if (navigator.vibrate) navigator.vibrate(ms);
    } catch {}
  }

  function isConnected() {
    return !!(serverState && serverState.status === 'connected');
  }

  function requireTv() {
    if (!ws || ws.readyState !== 1) {
      toast('PC 리모컨 서버와 연결이 끊겼어요');
      return false;
    }
    if (!isConnected()) {
      toast(
        serverState && serverState.status === 'pairing'
          ? 'TV 화면에 뜬 연결 요청을 허용해 주세요'
          : 'TV에 연결되어 있지 않아요'
      );
      return false;
    }
    return true;
  }

  // ───────────── 렌더링 ─────────────
  function render() {
    renderStatus();
    renderBanner();
    renderMute();
    if (sheetOpen) renderSheet(false);
    updatePowerMenu();
  }

  function renderStatus() {
    const pill = $('statusPill');
    const main = $('statusMain');
    const sub = $('statusSub');
    let cls = 'disconnected';
    let m = '연결 안 됨';
    let s = '';
    if (!serverState) {
      cls = 'connecting';
      m = '서버 연결 중…';
    } else if (!wsOpen) {
      cls = 'connecting';
      m = '서버 다시 연결 중…';
      s = 'PC의 리모컨 서버가 켜져 있는지 확인해 주세요';
    } else {
      const st = serverState.status;
      const tv = serverState.tv || {};
      if (st === 'connected') {
        cls = 'connected';
        m = '연결됨';
        s = (tv.name || 'LG webOS TV') + (tv.ip ? ` · ${tv.ip}` : '');
      } else if (st === 'connecting') {
        cls = 'connecting';
        m = 'TV 연결 중…';
        s = tv.ip || '';
      } else if (st === 'pairing') {
        cls = 'pairing';
        m = '페어링 대기';
        s = 'TV 화면에서 허용을 눌러 주세요';
      } else if (serverState.scanning) {
        cls = 'scanning';
        m = 'TV 찾는 중…';
        s = '같은 Wi-Fi의 LG TV 검색';
      } else {
        cls = 'disconnected';
        m = '연결 안 됨';
        s = tv.ip ? `${tv.ip}${tv.name ? ' · ' + tv.name : ''}` : '설정에서 TV를 연결하세요';
      }
    }
    pill.className = 'status-pill glass ' + cls;
    main.textContent = m;
    sub.textContent = s;
  }

  function renderBanner() {
    const b = $('banner');
    const txt = $('bannerText');
    const btn = $('bannerBtn');
    const sp = $('bannerSpinner');
    if (!serverState) {
      b.className = 'banner hidden';
      return;
    }
    const st = serverState.status;
    const tv = serverState.tv || {};
    let kind = null;
    let text = '';
    let btnText = '';
    let btnAct = '';
    let spin = false;

    if (wsOpen === false) {
      kind = 'warn';
      text = 'PC 리모컨 서버와 연결이 끊겼어요. 다시 연결하는 중…';
      spin = true;
    } else if (st === 'pairing') {
      kind = 'pairing';
      text = 'TV 화면에 뜬 연결 요청을 TV 리모컨으로 ‘예/허용’을 눌러 주세요.';
      spin = true;
    } else if (st === 'connecting') {
      kind = 'info';
      text = 'TV에 연결하는 중…';
      spin = true;
    } else if (serverState.scanning && st !== 'connected') {
      kind = 'info';
      text = '같은 Wi-Fi에서 LG TV를 찾는 중…';
      spin = true;
    } else if (st === 'disconnected' && tv.ip && serverState.lastError) {
      kind = 'error';
      text = serverState.lastError;
      btnText = '다시 연결';
      btnAct = 'reconnect';
    } else if (st === 'disconnected' && !tv.ip) {
      kind = 'info';
      text = '아직 TV를 연결하지 않았어요.';
      btnText = 'TV 찾기';
      btnAct = 'settings';
    }

    if (!kind) {
      b.className = 'banner hidden';
      return;
    }
    b.className = 'banner ' + kind;
    txt.textContent = text;
    sp.classList.toggle('hidden', !spin);
    btn.classList.toggle('hidden', !btnText);
    if (btnText) {
      btn.textContent = btnText;
      btn.dataset.act = btnAct;
    }
  }

  function renderMute() {
    const muted = !!(serverState && serverState.muted);
    const btn = $('muteBtn');
    btn.classList.toggle('muted', muted);
    const use = $('muteIcon').querySelector('use');
    use.setAttribute('href', muted ? '#i-mute' : '#i-volume');
    btn.setAttribute('aria-label', muted ? '음소거 해제' : '음소거');
  }

  function updatePlayUi() {
    $('playIcon').querySelector('use').setAttribute('href', playing ? '#i-pause' : '#i-play');
    $('playLabel').textContent = playing ? '일시정지' : '재생';
    $('playBtn').classList.toggle('active', playing);
  }

  function updatePowerMenu() {
    const menu = $('powerMenu');
    if (!powerMenuOpen) {
      menu.classList.add('hidden');
      return;
    }
    menu.classList.remove('hidden');
    const tv = (serverState && serverState.tv) || {};
    const off = $('powerOffItem');
    const on = $('powerOnItem');
    off.disabled = !isConnected();
    on.disabled = !(tv.ip && tv.mac);
  }

  // ───────────── 탭 / 모드 전환 ─────────────
  function setTab(tab) {
    activeTab = tab;
    $$('.tab').forEach((b) => {
      const on = b.dataset.tab === tab;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    $$('.view').forEach((v) => v.classList.toggle('active', v.dataset.view === tab));
    if (tab === 'apps' && isConnected() && !appsLoaded) loadApps(false);
    haptic(4);
  }

  $$('.tab').forEach((b) => b.addEventListener('click', () => setTab(b.dataset.tab)));

  // 좌우 스와이프로 탭 전환
  (() => {
    const views = $('views');
    let start = null;
    views.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length !== 1) {
          start = null;
          return;
        }
        if (e.target.closest('.no-swipe, input, button, .app-grid, .input-list')) {
          start = null;
          return;
        }
        const t = e.touches[0];
        start = { x: t.clientX, y: t.clientY, t: Date.now() };
      },
      { passive: true }
    );
    views.addEventListener(
      'touchend',
      (e) => {
        if (!start) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - start.x;
        const dy = t.clientY - start.y;
        const dt = Date.now() - start.t;
        start = null;
        if (dt > 650 || Math.abs(dx) < 64 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
        const order = ['remote', 'apps', 'keyboard'];
        const i = order.indexOf(activeTab);
        const ni = dx < 0 ? i + 1 : i - 1;
        if (ni >= 0 && ni < order.length) setTab(order[ni]);
      },
      { passive: true }
    );
  })();

  function setMode(mode) {
    remoteMode = mode;
    $('modeTouch').classList.toggle('hidden', mode !== 'touch');
    $('modeDpad').classList.toggle('hidden', mode !== 'dpad');
    $$('.mode-toggle .seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
    haptic(4);
  }
  $$('.mode-toggle .seg-btn').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));

  // ───────────── 버튼 입력 ─────────────
  function pressButton(name) {
    if (!requireTv()) return;
    haptic(7);
    request('button', { name }).catch((err) => toast(err.message));
  }

  function togglePlay() {
    if (!requireTv()) return;
    haptic(8);
    const next = !playing;
    playing = next;
    updatePlayUi();
    request('button', { name: next ? 'PLAY' : 'PAUSE' }).catch((err) => toast(err.message));
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-button]');
    if (btn) {
      pressButton(btn.dataset.button);
      return;
    }
    const act = e.target.closest('[data-action]');
    if (act) {
      const action = act.dataset.action;
      if (!requireTv()) return;
      haptic(7);
      if (action === 'volume') {
        const delta = Number(act.dataset.delta) < 0 ? -1 : 1;
        request('volume', { delta }).catch((err) => toast(err.message));
      } else if (action === 'mute') {
        request('mute').catch((err) => toast(err.message));
      } else if (action === 'channel') {
        const delta = Number(act.dataset.delta) < 0 ? -1 : 1;
        request('channel', { delta }).catch((err) => toast(err.message));
      }
    }
  });

  $('playBtn').addEventListener('click', togglePlay);

  // ───────────── 터치패드 (매직 리모컨) ─────────────
  const pad = $('touchpad');
  const padCursor = $('touchCursor');
  const pointers = new Map();
  let padTap = null;
  let twoFingerY = null;
  let moveAccX = 0;
  let moveAccY = 0;
  let moveRaf = null;
  let scrollAcc = 0;
  let scrollRaf = null;
  const PAD_SENS = 1.15;

  function flushMove() {
    moveRaf = null;
    const dx = Math.trunc(moveAccX);
    const dy = Math.trunc(moveAccY);
    moveAccX -= dx;
    moveAccY -= dy;
    if ((dx || dy) && isConnected()) wsSend({ action: 'move', dx, dy });
  }
  function queueMove(dx, dy) {
    moveAccX += dx * PAD_SENS;
    moveAccY += dy * PAD_SENS;
    if (!moveRaf) moveRaf = requestAnimationFrame(flushMove);
  }
  function flushScroll() {
    scrollRaf = null;
    const v = Math.trunc(scrollAcc);
    scrollAcc -= v;
    if (v && isConnected()) wsSend({ action: 'scroll', dx: 0, dy: v });
  }
  function queueScroll(dy) {
    scrollAcc += dy;
    if (!scrollRaf) scrollRaf = requestAnimationFrame(flushScroll);
  }
  function avgY() {
    let s = 0;
    let n = 0;
    for (const p of pointers.values()) {
      s += p.y;
      n++;
    }
    return n ? s / n : 0;
  }
  function positionCursor(x, y) {
    const r = pad.getBoundingClientRect();
    padCursor.style.left = x - r.left + 'px';
    padCursor.style.top = y - r.top + 'px';
  }

  function doPadTap() {
    if (!isConnected()) return;
    haptic(10);
    pad.classList.add('tap-flash');
    setTimeout(() => pad.classList.remove('tap-flash'), 150);
    request('click').catch((err) => toast(err.message));
  }

  pad.addEventListener('pointerdown', (e) => {
    if (e.target.closest('#scrollRail')) return;
    if (!requireTv()) return;
    e.preventDefault();
    try {
      pad.setPointerCapture(e.pointerId);
    } catch {}
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    pad.classList.add('used', 'pressed');
    padCursor.classList.add('on');
    positionCursor(e.clientX, e.clientY);
    if (pointers.size === 1) {
      padTap = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), moved: false };
      twoFingerY = null;
    } else {
      padTap = null;
      twoFingerY = avgY();
    }
  });

  pad.addEventListener('pointermove', (e) => {
    const p = pointers.get(e.pointerId);
    if (!p) return;
    e.preventDefault();
    const prevX = p.x;
    const prevY = p.y;
    p.x = e.clientX;
    p.y = e.clientY;
    positionCursor(p.x, p.y);
    if (pointers.size === 1 && padTap) {
      const dx = p.x - prevX;
      const dy = p.y - prevY;
      if (!padTap.moved && Math.hypot(p.x - padTap.x, p.y - padTap.y) > 9) padTap.moved = true;
      if (padTap.moved) queueMove(dx, dy);
    } else if (pointers.size >= 2) {
      const ay = avgY();
      if (twoFingerY != null) {
        const d = ay - twoFingerY; // 손가락을 위로 밀면 음수 → 스크롤 다운(양수)
        queueScroll(-d * 1.6);
      }
      twoFingerY = ay;
    }
  });

  function endPadPointer(e) {
    const p = pointers.get(e.pointerId);
    if (!p) return;
    pointers.delete(e.pointerId);
    try {
      pad.releasePointerCapture(e.pointerId);
    } catch {}
    if (pointers.size === 0) {
      pad.classList.remove('pressed');
      padCursor.classList.remove('on');
      twoFingerY = null;
      if (
        e.type === 'pointerup' &&
        padTap &&
        padTap.id === e.pointerId &&
        !padTap.moved &&
        performance.now() - padTap.t < 420
      ) {
        doPadTap();
      }
      padTap = null;
    } else if (pointers.size === 1) {
      // 두 손가락 중 하나만 남은 경우: 이어서 커서가 튀지 않게 탭/무브 추적 중단
      twoFingerY = null;
      padTap = null;
    } else {
      twoFingerY = null;
    }
  }
  pad.addEventListener('pointerup', endPadPointer);
  pad.addEventListener('pointercancel', endPadPointer);

  // 데스크톱 마우스 휠 → 스크롤
  pad.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      if (!isConnected()) return;
      if (e.target.closest('#scrollRail')) return;
      queueScroll(e.deltaY * 0.65);
    },
    { passive: false }
  );

  // 우측 스크롤 바
  (() => {
    const rail = $('scrollRail');
    const thumb = $('scrollThumb');
    let railState = null;
    const setThumb = (clientY) => {
      const r = rail.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (clientY - r.top) / r.height));
      thumb.style.top = ratio * 70 + '%';
    };
    rail.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!requireTv()) return;
      try {
        rail.setPointerCapture(e.pointerId);
      } catch {}
      rail.classList.add('active');
      setThumb(e.clientY);
      railState = { id: e.pointerId, lastY: e.clientY };
      haptic(5);
    });
    rail.addEventListener('pointermove', (e) => {
      if (!railState || e.pointerId !== railState.id) return;
      e.preventDefault();
      e.stopPropagation();
      const dy = e.clientY - railState.lastY;
      railState.lastY = e.clientY;
      setThumb(e.clientY);
      queueScroll(dy * 3.4);
    });
    const end = (e) => {
      if (!railState || e.pointerId !== railState.id) return;
      railState = null;
      rail.classList.remove('active');
    };
    rail.addEventListener('pointerup', end);
    rail.addEventListener('pointercancel', end);
  })();

  // 데스크톱 키보드 → TV 방향키 (리모컨 탭에서만)
  window.addEventListener('keydown', (e) => {
    const t = e.target;
    const tag = (t && t.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || (t && t.isContentEditable)) return;

    if (e.key === 'Escape') {
      if (powerMenuOpen) {
        powerMenuOpen = false;
        updatePowerMenu();
        return;
      }
      if (sheetOpen) {
        closeSheet();
        return;
      }
    }
    if (activeTab !== 'remote' || sheetOpen || powerMenuOpen) return;
    if (!isConnected()) return;
    const map = {
      ArrowUp: 'UP',
      ArrowDown: 'DOWN',
      ArrowLeft: 'LEFT',
      ArrowRight: 'RIGHT',
      Enter: 'ENTER',
      Backspace: 'BACK',
    };
    if (e.key === ' ') {
      e.preventDefault();
      togglePlay();
      return;
    }
    const name = map[e.key];
    if (name) {
      e.preventDefault();
      pressButton(name);
    }
  });

  // ───────────── 키보드 입력 (폰 → TV) ─────────────
  const kbInput = $('kbInput');
  const kbSync = $('kbSync');

  function flashSync() {
    kbSync.classList.add('on');
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => kbSync.classList.remove('on'), 700);
  }

  async function syncTextTo(next) {
    if (next === kbSynced) return;
    if (!isConnected()) {
      kbSynced = next;
      toast('TV에 연결되어 있지 않아요');
      return;
    }
    const prev = kbSynced;
    let i = 0;
    const min = Math.min(prev.length, next.length);
    while (i < min && prev.charCodeAt(i) === next.charCodeAt(i)) i++;
    const del = prev.length - i;
    const add = next.slice(i);
    if (del > 0) await request('delete', { count: Math.min(del, 50) });
    if (del > 50) {
      // 50자를 넘게 줄인 경우는 여러 번 나눠 지운다
      let rest = del - 50;
      while (rest > 0) {
        const n = Math.min(rest, 50);
        await request('delete', { count: n });
        rest -= n;
      }
    }
    if (add) await request('text', { text: add });
    kbSynced = next;
    flashSync();
  }

  function queueKbSync(next) {
    kbChain = kbChain.then(() => syncTextTo(next)).catch((err) => toast(err.message));
  }

  kbInput.addEventListener('compositionstart', () => {
    kbComposing = true;
  });
  kbInput.addEventListener('compositionend', () => {
    kbComposing = false;
    queueKbSync(kbInput.value);
  });
  kbInput.addEventListener('input', (e) => {
    if (kbComposing || (e && e.isComposing)) return;
    queueKbSync(kbInput.value);
  });
  kbInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.isComposing) {
      e.preventDefault();
      kbEnter();
    }
  });
  $('kbForm').addEventListener('submit', (e) => {
    e.preventDefault();
    kbEnter();
  });

  function kbEnter() {
    if (!isConnected()) {
      toast('TV에 연결되어 있지 않아요');
      return;
    }
    if (kbComposing) return;
    const valueAtEnter = kbInput.value;
    kbChain = kbChain
      .then(async () => {
        await syncTextTo(valueAtEnter);
        await request('enter');
        kbSynced = '';
        kbInput.value = '';
        flashSync();
        kbInput.blur();
        haptic(10);
      })
      .catch((err) => toast(err.message));
  }

  $('kbEnter').addEventListener('click', kbEnter);
  $('kbBackspace').addEventListener('click', () => {
    haptic(6);
    if (kbInput.value.length > 0) {
      kbInput.value = kbInput.value.slice(0, -1);
      queueKbSync(kbInput.value);
    } else if (isConnected()) {
      kbChain = kbChain.then(() => request('delete', { count: 1 })).catch((err) => toast(err.message));
      flashSync();
    } else {
      toast('TV에 연결되어 있지 않아요');
    }
  });

  // ───────────── 앱 · 입력 ─────────────
  function emptyEl(text, small) {
    const d = document.createElement('div');
    d.className = 'empty' + (small ? ' small' : '');
    d.textContent = text;
    return d;
  }

  function resolveTvUrl(url) {
    if (!url || typeof url !== 'string') return null;
    if (/^https?:\/\//i.test(url)) return url;
    if (url.startsWith('//')) return 'http:' + url;
    if (url.startsWith('/')) {
      const ip = serverState && serverState.tv && serverState.tv.ip;
      return ip ? `http://${ip}:3008${url}` : null;
    }
    return null;
  }

  function shortPort(inp) {
    const src = `${inp.port || ''} ${inp.id || ''} ${inp.label || ''}`;
    const m = src.match(/HDMI[\s_-]?(\d)/i);
    if (m) return `HDMI${m[1]}`;
    if (/tv|antenna|live/i.test(src)) return 'TV';
    return String(inp.port || inp.id || 'IN').replace(/[_-]/g, ' ').slice(0, 6).toUpperCase();
  }

  async function loadApps(refresh) {
    if (!isConnected()) {
      if (!appsLoaded) renderAppsEmpty('TV에 연결되면 설치된 앱 목록이 여기에 보여요');
      return;
    }
    if (appsLoading) return;
    appsLoading = true;
    $('refreshAppsBtn').classList.add('spinning');
    try {
      const res = await request('apps', { refresh: !!refresh }, 12000);
      appList = Array.isArray(res.apps) ? res.apps : [];
      inputList = Array.isArray(res.inputs) ? res.inputs : [];
      appsLoaded = true;
      renderApps();
    } catch (err) {
      if (!appsLoaded) renderAppsEmpty('앱 목록을 불러오지 못했어요 — ' + (err.message || ''));
      else toast('새로고침 실패: ' + (err.message || ''));
    } finally {
      appsLoading = false;
      $('refreshAppsBtn').classList.remove('spinning');
    }
  }

  function renderAppsEmpty(text) {
    const grid = $('appGrid');
    grid.textContent = '';
    grid.appendChild(emptyEl(text));
    const list = $('inputList');
    list.textContent = '';
    list.appendChild(emptyEl('HDMI 등 외부 입력이 여기에 보여요', true));
  }

  function renderApps() {
    const grid = $('appGrid');
    grid.textContent = '';
    if (!appList.length) {
      grid.appendChild(emptyEl('TV에서 앱 목록을 받지 못했어요'));
    }
    for (const app of appList) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'app-tile';
      const icon = document.createElement('div');
      icon.className = 'app-icon';
      if (app.bgColor && /^#[0-9a-f]{3,8}$/i.test(app.bgColor)) icon.style.background = app.bgColor;
      const fallback = document.createElement('span');
      fallback.textContent = Array.from(String(app.title || '?'))[0] || '?';
      icon.appendChild(fallback);
      const url = resolveTvUrl(app.icon);
      if (url) {
        const img = document.createElement('img');
        img.alt = '';
        img.loading = 'lazy';
        img.decoding = 'async';
        img.src = url;
        img.addEventListener('load', () => {
          fallback.style.display = 'none';
        });
        img.addEventListener('error', () => img.remove());
        icon.appendChild(img);
      }
      const name = document.createElement('span');
      name.className = 'app-name';
      name.textContent = app.title;
      btn.append(icon, name);
      btn.addEventListener('click', () => launchApp(app));
      grid.appendChild(btn);
    }

    const list = $('inputList');
    list.textContent = '';
    if (!inputList.length) list.appendChild(emptyEl('HDMI 등 외부 입력이 여기에 보여요', true));
    for (const inp of inputList) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'glass input-row' + (inp.connected ? ' connected' : '');
      const badge = document.createElement('span');
      badge.className = 'input-badge';
      badge.textContent = shortPort(inp);
      const meta = document.createElement('span');
      meta.className = 'input-meta';
      const label = document.createElement('span');
      label.className = 'input-label';
      label.textContent = inp.label || inp.id;
      const sub = document.createElement('span');
      sub.className = 'input-sub';
      sub.textContent = inp.connected ? '연결됨' : '연결된 기기 없음';
      meta.append(label, sub);
      const dot = document.createElement('span');
      dot.className = 'input-dot';
      btn.append(badge, meta, dot);
      btn.addEventListener('click', () => switchInput(inp));
      list.appendChild(btn);
    }
  }

  function launchApp(app) {
    if (!requireTv()) return;
    haptic(10);
    request('launch', { id: app.id })
      .then(() => toast(`${app.title} 실행`))
      .catch((err) => toast(err.message));
  }

  function switchInput(inp) {
    if (!requireTv()) return;
    haptic(10);
    request('input', { inputId: inp.id })
      .then(() => {
        toast(`${inp.label || inp.id}(으)로 전환`);
        setTimeout(() => loadApps(true), 1600);
      })
      .catch((err) => toast(err.message));
  }

  $('refreshAppsBtn').addEventListener('click', () => {
    haptic(5);
    loadApps(true);
  });

  // ───────────── 설정 시트 ─────────────
  function addTvLine(parent, k, v, cls) {
    const row = document.createElement('div');
    row.className = 'tv-line';
    const kk = document.createElement('span');
    kk.className = 'k';
    kk.textContent = k;
    const vv = document.createElement('span');
    vv.className = 'v' + (cls ? ' ' + cls : '');
    vv.textContent = v;
    row.append(kk, vv);
    parent.appendChild(row);
  }

  function renderSheet(fillInputs) {
    if (!serverState) return;
    const tv = serverState.tv || {};
    const info = $('currentTvInfo');
    info.textContent = '';
    if (!tv.ip) {
      const d = document.createElement('div');
      d.className = 'tv-info-empty';
      d.textContent = '아직 연결된 TV가 없어요';
      info.appendChild(d);
    } else {
      addTvLine(info, 'IP 주소', tv.ip);
      addTvLine(info, '이름', tv.name || 'LG TV');
      addTvLine(info, 'MAC 주소', tv.mac || '아직 몰라요', tv.mac ? '' : 'warn');
      const st = serverState.status;
      const stTxt =
        st === 'connected'
          ? '연결됨'
          : st === 'connecting'
            ? '연결 중…'
            : st === 'pairing'
              ? '페어링 대기 중 — TV 화면에서 허용'
              : '연결 안 됨';
      addTvLine(info, '상태', stTxt, st === 'connected' ? 'ok' : st === 'connecting' || st === 'pairing' ? 'warn' : 'bad');
      if (serverState.lastError && st !== 'connected') addTvLine(info, '최근 오류', serverState.lastError, 'bad');
    }
    $('btnReconnect').classList.toggle('hidden', !(tv.ip && serverState.status !== 'connected' && serverState.status !== 'pairing'));
    $('btnDisconnect').classList.toggle('hidden', !(tv.ip && serverState.status !== 'disconnected'));

    // 자동 검색 목록
    const dl = $('deviceList');
    dl.textContent = '';
    const devices = serverState.devices || [];
    for (const d of devices) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'device-row';
      const ico = document.createElement('span');
      ico.className = 'device-ico';
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'ic');
      const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
      use.setAttribute('href', '#i-remote');
      svg.appendChild(use);
      ico.appendChild(svg);
      const txt = document.createElement('span');
      txt.className = 'device-txt';
      const nm = document.createElement('span');
      nm.className = 'device-name';
      nm.textContent = d.name || 'LG webOS TV';
      const sb = document.createElement('span');
      sb.className = 'device-sub';
      sb.textContent = d.ip + (d.model && d.model !== d.name ? ` · ${d.model}` : '');
      txt.append(nm, sb);
      const go = document.createElement('span');
      go.className = 'device-go';
      go.textContent = d.ip === tv.ip && serverState.status === 'connected' ? '연결됨' : '연결';
      btn.append(ico, txt, go);
      btn.addEventListener('click', () => connectTo(d.ip, { name: d.name }));
      dl.appendChild(btn);
    }
    const scanning = !!serverState.scanning;
    const scanBtn = $('scanBtn');
    scanBtn.disabled = scanning;
    scanBtn.textContent = scanning ? 'TV를 찾는 중…' : '같은 Wi-Fi에서 TV 찾기';
    $('scanStatus').textContent = scanning
      ? 'LG TV를 찾고 있어요… (최대 4초)'
      : devices.length
        ? 'TV를 누르면 바로 연결해요.'
        : ''

    // QR · URL
    const urls = Array.isArray(serverState.urls) ? serverState.urls : [];
    const primary = urls[0] || serverState.localUrl || '';
    const qr = $('qrImg');
    if (primary) {
      const want = '/api/qr.svg?text=' + encodeURIComponent(primary);
      if (qr.getAttribute('src') !== want) qr.setAttribute('src', want);
    }
    const ul = $('urlList');
    ul.textContent = '';
    const shown = urls.length ? urls : serverState.localUrl ? [serverState.localUrl] : [];
    for (const u of shown) {
      const d = document.createElement('div');
      d.className = 'url-item';
      d.textContent = u;
      ul.appendChild(d);
    }
    if (!urls.length) {
      const d = document.createElement('div');
      d.className = 'hint';
      d.style.textAlign = 'center';
      d.textContent = 'LAN IP를 찾지 못했어요. PC가 Wi-Fi/공유기에 연결돼 있는지 확인해 주세요.';
      ul.appendChild(d);
    }
    if (fillInputs) {
      $('ipInput').value = tv.ip || '';
      $('macInput').value = tv.mac || '';
    }
  }

  function openSheet() {
    sheetOpen = true;
    $('sheet').classList.remove('hidden');
    $('sheetBackdrop').classList.remove('hidden');
    renderSheet(true);
    if (wsOpen) wsSend({ action: 'state' });
    haptic(5);
  }
  function closeSheet() {
    sheetOpen = false;
    $('sheet').classList.add('hidden');
    $('sheetBackdrop').classList.add('hidden');
  }

  $('settingsBtn').addEventListener('click', openSheet);
  $('statusPill').addEventListener('click', openSheet);
  $('sheetClose').addEventListener('click', closeSheet);
  $('sheetBackdrop').addEventListener('click', closeSheet);

  function connectTo(ip, opts = {}) {
    const clean = String(ip || '').trim();
    if (!/^\d{1,3}(\.\d{1,3}){3}$/.test(clean)) {
      toast('IP 주소 형식이 올바르지 않아요 (예: 192.168.0.25)');
      return;
    }
    const payload = { ip: clean };
    if (opts.name) payload.name = opts.name;
    if (opts.mac) payload.mac = opts.mac;
    request('connect', payload)
      .then(() => {
        closeSheet();
        toast('TV에 연결하는 중…');
      })
      .catch((err) => toast(err.message));
  }

  $('connectBtn').addEventListener('click', () => {
    const ip = $('ipInput').value.trim();
    const mac = $('macInput').value.trim();
    if (!ip) {
      toast('TV IP 주소를 입력해 주세요');
      $('ipInput').focus();
      return;
    }
    connectTo(ip, mac ? { mac } : {});
  });
  $('ipInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      $('connectBtn').click();
    }
  });
  $('macInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      $('connectBtn').click();
    }
  });

  $('scanBtn').addEventListener('click', () => {
    haptic(5);
    request('scan')
      .then(() => {
        $('scanStatus').textContent = 'LG TV를 찾고 있어요… (최대 4초)';
      })
      .catch((err) => toast(err.message));
  });

  $('btnReconnect').addEventListener('click', () => {
    if (!serverState || !serverState.tv.ip) return;
    request('connect', { ip: serverState.tv.ip })
      .then(() => toast('TV에 다시 연결하는 중…'))
      .catch((err) => toast(err.message));
  });

  $('btnDisconnect').addEventListener('click', () => {
    request('disconnect')
      .then(() => toast('TV 연결을 해제했어요'))
      .catch((err) => toast(err.message));
  });

  $('bannerBtn').addEventListener('click', () => {
    const act = $('bannerBtn').dataset.act;
    if (act === 'reconnect' && serverState && serverState.tv && serverState.tv.ip && wsOpen) {
      request('connect', { ip: serverState.tv.ip }).catch((err) => toast(err.message));
    } else if (act === 'settings') {
      openSheet();
    }
  });

  // ───────────── 전원 메뉴 ─────────────
  function togglePowerMenu() {
    powerMenuOpen = !powerMenuOpen;
    updatePowerMenu();
  }
  $('powerBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    togglePowerMenu();
    haptic(6);
  });
  document.addEventListener('click', (e) => {
    if (!powerMenuOpen) return;
    if (e.target.closest('#powerMenu') || e.target.closest('#powerBtn')) return;
    powerMenuOpen = false;
    updatePowerMenu();
  });

  $('powerOffItem').addEventListener('click', () => {
    powerMenuOpen = false;
    updatePowerMenu();
    if (!isConnected()) {
      toast('TV가 이미 꺼져 있거나 연결되어 있지 않아요');
      return;
    }
    request('power', { on: false })
      .then(() => toast('TV를 껐어요'))
      .catch((err) => toast(err.message));
  });

  $('powerOnItem').addEventListener('click', () => {
    powerMenuOpen = false;
    updatePowerMenu();
    const tv = (serverState && serverState.tv) || {};
    if (!tv.ip) {
      toast('먼저 TV를 연결하거나 IP 주소를 설정해 주세요');
      openSheet();
      return;
    }
    if (!tv.mac) {
      toast('TV MAC 주소를 알아야 켤 수 있어요. 설정에서 입력해 주세요');
      openSheet();
      return;
    }
    request('power', { on: true }, 6000).catch((err) => toast(err.message));
  });

  // ───────────── 수명주기 ─────────────
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      probeState();
    }
  });
  window.addEventListener('pageshow', () => probeState());
  window.addEventListener('online', () => probeState());
  window.addEventListener('offline', () => toast('네트워크 연결이 끊겼어요'));

  // 시작
  updatePlayUi();
  render();
  connectWs();
})();
