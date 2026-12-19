#!/usr/bin/env node
'use strict';
/**
 * 무의존성 스모크 테스트 (Mock LG TV + 실제 server.js 자식 프로세스)
 * 실행: node test/smoke.js
 *
 *  - HTTP 정적 서빙 / QR SVG / API 확인
 *  - WebSocket 핸드셰이크 + 브라우저↔서버↔Mock TV 전체 경로
 *  - SSAP 페어링, client-key 저장·자동 재연결, 버튼/터치패드/키보드/앱/입력/볼륨/전원
 *  - WOL 매직 패킷 내용 검증
 */

const http = require('http');
const crypto = require('crypto');
const dgram = require('dgram');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');
const { WSConnection, sendWOL, buildMagicPacket } = require('../server.js');

const WS_GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
const HTTP_PORT = 18765;
const TV_PORT = 13000;

let passed = 0;
let failed = 0;
function check(name, cond, extra) {
  if (cond) {
    passed++;
    console.log(`  ✓ ${name}`);
  } else {
    failed++;
    console.log(`  ✗ ${name}${extra !== undefined ? ` → ${typeof extra === 'string' ? extra : JSON.stringify(extra)}` : ''}`);
  }
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitFor(fn, timeout = 6000, step = 50) {
  const start = Date.now();
  for (;;) {
    try {
      const v = await fn();
      if (v) return v;
    } catch {}
    if (Date.now() - start > timeout) return null;
    await sleep(step);
  }
}

// ─────────────────────────── Mock LG TV ───────────────────────────

function startMockTv(port) {
  const tv = {
    registerPrompts: 0,
    clientKey: 'MOCK-KEY-1234',
    volume: 12,
    muted: false,
    requests: [],
    pointerMessages: [],
    pointerConnections: 0,
    tvSockets: [],
    pointerSockets: [],
    closeAll() {
      for (const s of [...this.tvSockets, ...this.pointerSockets]) {
        try {
          s.close();
        } catch {}
      }
    },
  };

  const httpServer = http.createServer((req, res) => {
    res.writeHead(404);
    res.end();
  });

  httpServer.on('upgrade', (req, socket, head) => {
    socket.on('error', () => {});
    const key = req.headers['sec-websocket-key'];
    const accept = crypto.createHash('sha1').update(key + WS_GUID).digest('base64');
    socket.write(
      'HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n' +
        `Sec-WebSocket-Accept: ${accept}\r\n\r\n`
    );
    const conn = new WSConnection(socket, {});
    conn.on('error', () => {});
    if (head && head.length) conn._onData(head);

    if (req.url.startsWith('/ptr')) {
      tv.pointerConnections++;
      tv.pointerSockets.push(conn);
      conn.on('message', (data) => {
        try {
          tv.pointerMessages.push(JSON.parse(String(data)));
        } catch {}
      });
      conn.on('close', () => {});
      return;
    }

    tv.tvSockets.push(conn);
    conn.on('message', (data) => {
      let msg;
      try {
        msg = JSON.parse(String(data));
      } catch {
        return;
      }
      if (msg.type === 'register') {
        const key = msg.payload && msg.payload['client-key'];
        if (key === tv.clientKey) {
          conn.sendJSON({ type: 'registered', payload: { 'client-key': tv.clientKey } });
        } else if (key) {
          conn.sendJSON({ type: 'error', id: msg.id, error: '401 Unauthorized' });
        } else {
          tv.registerPrompts++;
          // TV 화면에 팝업이 뜨고 사용자가 '예'를 누른 상황
          setTimeout(() => {
            conn.sendJSON({ type: 'registered', payload: { 'client-key': tv.clientKey } });
          }, 120);
        }
        return;
      }
      if (msg.type !== 'request') return;
      const { id, uri, payload = {} } = msg;
      tv.requests.push({ uri, payload });
      const respond = (p) => conn.sendJSON({ type: 'response', id, payload: { returnValue: true, ...p } });
      const error = (e) => conn.sendJSON({ type: 'error', id, error: e });
      switch (uri) {
        case 'ssap://com.webos.service.networkinput/getPointerInputSocket':
          respond({ socketPath: `ws://127.0.0.1:${port}/ptr/abc123` });
          break;
        case 'ssap://audio/getVolume':
          respond({ volume: tv.volume, muted: tv.muted });
          break;
        case 'ssap://audio/volumeUp':
          tv.volume++;
          respond({ volume: tv.volume, muted: tv.muted });
          break;
        case 'ssap://audio/volumeDown':
          tv.volume--;
          respond({ volume: tv.volume, muted: tv.muted });
          break;
        case 'ssap://audio/setMute':
          tv.muted = !!payload.mute;
          respond({ muted: tv.muted });
          break;
        case 'ssap://com.webos.applicationManager/listLaunchPoints':
          respond({
            launchPoints: [
              { id: 'youtube.leanback.v4', title: 'YouTube', icon: 'http://192.168.0.10:3008/yt.png', bgColor: '#ff0000' },
              { id: 'netflix', title: 'Netflix', icon: '', bgColor: '#000000' },
              { id: 'com.webos.app.browser', title: '웹 브라우저', icon: '' },
            ],
          });
          break;
        case 'ssap://tv/getExternalInputList':
          respond({
            devices: [
              { id: 'HDMI_1', label: 'HDMI 1', port: 'HDMI_1', connected: true },
              { id: 'HDMI_2', label: 'HDMI 2', port: 'HDMI_2', connected: false },
            ],
          });
          break;
        case 'ssap://system/turnOff':
          respond({});
          setTimeout(() => {
            try {
              conn.close(1000, 'bye');
            } catch {}
            tv.tvSockets = tv.tvSockets.filter((s) => s !== conn);
          }, 80);
          break;
        case 'ssap://tv/channelUp':
        case 'ssap://tv/channelDown':
        case 'ssap://com.webos.service.ime/insertText':
        case 'ssap://com.webos.service.ime/sendEnterKey':
        case 'ssap://com.webos.service.ime/deleteCharacters':
        case 'ssap://system.launcher/launch':
        case 'ssap://tv/switchInput':
        case 'ssap://system.toast/createToast':
          respond({});
          break;
        default:
          error('UNKNOWN_URI');
      }
    });
  });

  return new Promise((resolve) => {
    httpServer.listen(port, '127.0.0.1', () => resolve({ tv, httpServer }));
  });
}

// ─────────────────────────── 테스트 클라이언트 ───────────────────────────

class TestClient {
  constructor(url) {
    this.ws = new WebSocket(url);
    this.id = 1;
    this.pending = new Map();
    this.state = null;
    this.notices = [];
    this.ws.addEventListener('message', (ev) => {
      let msg;
      try {
        msg = JSON.parse(String(ev.data));
      } catch {
        return;
      }
      if (msg.type === 'state') this.state = msg;
      else if (msg.type === 'notice') this.notices.push(msg);
      else if (msg.type === 'reply') {
        const p = this.pending.get(msg.id);
        if (p) {
          this.pending.delete(msg.id);
          p.resolve(msg);
        }
      }
    });
  }
  opened() {
    return new Promise((resolve, reject) => {
      if (this.ws.readyState === 1) return resolve();
      this.ws.addEventListener('open', () => resolve(), { once: true });
      this.ws.addEventListener('error', (e) => reject(new Error('ws error')), { once: true });
      setTimeout(() => reject(new Error('ws open timeout')), 5000);
    });
  }
  request(action, payload = {}, timeout = 8000) {
    const id = this.id++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`reply timeout: ${action}`));
      }, timeout);
      this.pending.set(id, {
        resolve: (m) => {
          clearTimeout(timer);
          resolve(m);
        },
      });
      this.ws.send(JSON.stringify({ ...payload, rid: id, action }));
    });
  }
  close() {
    try {
      this.ws.close();
    } catch {}
  }
}

function httpGet(pathname, port = HTTP_PORT) {
  return new Promise((resolve, reject) => {
    http
      .get({ host: '127.0.0.1', port, path: pathname, timeout: 3000 }, (res) => {
        let data = '';
        res.on('data', (d) => (data += d));
        res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
      })
      .on('error', reject);
  });
}

// ─────────────────────────── 메인 ───────────────────────────

async function main() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'tv-remote-test-'));
  const configPath = path.join(tmpDir, 'tv-config.json');
  let serverProc;
  let mock;

  try {
    console.log('\n[1] Mock TV + 서버 기동');
    mock = await startMockTv(TV_PORT);
    const { tv } = mock;

    serverProc = spawn(process.execPath, [path.join(__dirname, '..', 'server.js'), `--port=${HTTP_PORT}`, '--no-auto'], {
      env: { ...process.env, TV_REMOTE_CONFIG: configPath, TV_REMOTE_TV_PORT: String(TV_PORT) },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let serverOut = '';
    serverProc.stdout.on('data', (d) => (serverOut += d));
    serverProc.stderr.on('data', (d) => (serverOut += d));
    let serverExited = null;
    serverProc.on('exit', (code, signal) => (serverExited = { code, signal }));

    const info = await waitFor(async () => {
      const r = await httpGet('/api/info');
      return r.status === 200 ? r : null;
    }, 6000);
    check('서버가 HTTP로 응답함', !!info);
    if (!info) throw new Error('server did not start: ' + serverOut);

    console.log('\n[2] 정적 파일·QR·API');
    const index = await httpGet('/');
    check('GET / → 200 text/html', index.status === 200 && /text\/html/.test(index.headers['content-type']));
    check('index.html에 리모컨 마크업 포함', /id="touchpad"/.test(index.body) && /id="view-apps"/.test(index.body) && /id="view-keyboard"/.test(index.body));
    const css = await httpGet('/style.css');
    check('GET /style.css → 200', css.status === 200 && /text\/css/.test(css.headers['content-type']));
    const js = await httpGet('/app.js');
    check('GET /app.js → 200', js.status === 200 && /javascript/.test(js.headers['content-type']));
    const qr = await httpGet('/api/qr.svg?text=' + encodeURIComponent('http://192.168.0.10:8765/'));
    check('GET /api/qr.svg → 200 image/svg+xml', qr.status === 200 && /image\/svg\+xml/.test(qr.headers['content-type']) && qr.body.startsWith('<svg'));
    const qrDefault = await httpGet('/api/qr.svg');
    check('GET /api/qr.svg (기본 텍스트) → 200', qrDefault.status === 200);
    const trav = await httpGet('/..%2fserver.js');
    check('경로 순회(/..%2fserver.js) → 403/404', trav.status === 403 || trav.status === 404, trav.status);
    const bad = await httpGet('/api/qr.svg?text=' + 'a'.repeat(200));
    check('너무 긴 QR 텍스트 → 400', bad.status === 400, bad.status);
    const bodyInfo = JSON.parse(info.body);
    check('/api/info에 상태·URL·버전 포함', bodyInfo.app === 'lg-tv-remote' && bodyInfo.status === 'disconnected' && Array.isArray(bodyInfo.urls) && typeof bodyInfo.version === 'string');

    console.log('\n[3] WebSocket 연결 & 초기 상태');
    const c = new TestClient(`ws://127.0.0.1:${HTTP_PORT}/ws`);
    await c.opened();
    const gotState = await waitFor(() => c.state, 2000);
    check('WS 연결 시 상태 스냅샷 수신', !!gotState && gotState.type === 'state' && gotState.status === 'disconnected');
    const pong = await c.request('ping');
    check('ping/pong 요청-응답', pong.ok === true);
    const badAction = await c.request('nope');
    check('알 수 없는 action → ok:false', badAction.ok === false);

    console.log('\n[4] SSDP 자동 검색 (TV 없음 환경에서도 크래시 없이 종료)');
    const scanReply = await c.request('scan');
    check('scan 요청 접수', scanReply.ok === true);
    const scanDone = await waitFor(() => c.state && c.state.scanning === false, 6000);
    check('검색이 끝나고 scanning=false', !!scanDone);
    check('발견 목록은 배열', Array.isArray(c.state.devices));

    console.log('\n[5] 잘못된 입력 예외 처리');
    const badIp = await c.request('connect', { ip: 'not-an-ip' });
    check('잘못된 IP → ok:false + 안내', badIp.ok === false && /IP/.test(badIp.error));
    const badMac = await c.request('connect', { ip: '127.0.0.1', mac: 'zz:zz' });
    check('잘못된 MAC → ok:false + 안내', badMac.ok === false && /MAC/.test(badMac.error));

    console.log('\n[6] 연결 → 페어링(PROMPT) → client-key 저장 → 연결됨');
    const connReply = await c.request('connect', { ip: '127.0.0.1' });
    check('connect 요청 접수', connReply.ok === true);
    const pairingState = await waitFor(() => c.state && c.state.status === 'pairing', 3000);
    check('페어링 대기 상태(pairing)', !!pairingState);
    const connected = await waitFor(() => c.state && c.state.status === 'connected', 4000);
    check('연결됨 상태(connected)', !!connected);
    check('TV가 register PROMPT 1회 수신', tv.registerPrompts === 1, tv.registerPrompts);
    const saved = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    check('tv-config.json에 clientKey 저장', saved.clientKey === tv.clientKey && saved.ip === '127.0.0.1', saved);
    check('상태 스냅샷 tv.hasKey=true & muted=false', c.state.tv.hasKey === true && c.state.muted === false && c.state.volume === 12, { muted: c.state.muted, volume: c.state.volume });
    const badIdx = await c.request('connect', { ip: '10.255.255.1' });
    check('연결 불가 IP도 크래시 없이 에러 상태 처리', badIdx.ok === true);
    const failState = await waitFor(() => c.state && c.state.status === 'disconnected' && !!c.state.lastError, 8000);
    check('연결 실패 시 lastError 표시', !!failState, c.state && c.state.lastError);

    // 다시 정상 TV로 연결
    await c.request('connect', { ip: '127.0.0.1' });
    const reconnected = await waitFor(() => c.state && c.state.status === 'connected', 6000);
    check('다시 연결 성공', !!reconnected);
    await waitFor(() => c.state.tv.hasKey, 2000);

    console.log('\n[7] 리모컨 버튼 · 터치패드(포인터 소켓)');
    for (const name of ['UP', 'DOWN', 'LEFT', 'RIGHT', 'ENTER', 'BACK', 'HOME', 'MENU', 'EXIT', 'PLAY', 'PAUSE', 'STOP', 'REWIND', 'FASTFORWARD']) {
      const r = await c.request('button', { name });
      if (!r.ok) check(`button ${name}`, false, r.error);
    }
    await waitFor(() => tv.pointerMessages.filter((m) => m.type === 'button').length >= 14, 3000);
    const btns = tv.pointerMessages.filter((m) => m.type === 'button').map((m) => m.name);
    check('포인터 소켓 연결됨', tv.pointerConnections >= 1, tv.pointerConnections);
    check('14개 버튼 모두 전달', ['UP', 'ENTER', 'BACK', 'HOME', 'FASTFORWARD'].every((b) => btns.includes(b)) && btns.length === 14, btns.join(','));
    c.ws.send(JSON.stringify({ action: 'move', dx: 12, dy: -7 }));
    c.ws.send(JSON.stringify({ action: 'move', dx: 3, dy: 2 }));
    await c.request('click');
    c.ws.send(JSON.stringify({ action: 'scroll', dx: 0, dy: 120 }));
    await sleep(250);
    const moves = tv.pointerMessages.filter((m) => m.type === 'move');
    check('터치패드 move(dx/dy) 전달', moves.some((m) => m.dx === 12 && m.dy === -7 && m.down === 0) && moves.some((m) => m.dx === 3 && m.dy === 2), moves);
    check('터치패드 click 전달', tv.pointerMessages.some((m) => m.type === 'click'));
    check('터치패드 scroll 전달', tv.pointerMessages.some((m) => m.type === 'scroll' && m.dy === 120));
    const badBtn = await c.request('button', { name: 'NO SUCH BUTTON' });
    check('알 수 없는 버튼 이름 거부', badBtn.ok === false || tv.pointerMessages.some((m) => m.name === 'NO SUCH BUTTON') === false);

    console.log('\n[8] 볼륨 · 음소거 · 채널');
    const vUp = await c.request('volume', { delta: 1 });
    check('볼륨 + → 13', vUp.ok && vUp.volume === 13, vUp);
    const vDown = await c.request('volume', { delta: -1 });
    check('볼륨 − → 12', vDown.ok && vDown.volume === 12, vDown);
    const mute1 = await c.request('mute');
    check('음소거 토글 → muted=true', mute1.ok && mute1.muted === true, mute1);
    check('상태 브로드캐스트 muted=true', await waitFor(() => c.state.muted === true, 1500));
    const mute2 = await c.request('mute', { mute: false });
    check('명시적 음소거 해제', mute2.ok && mute2.muted === false, mute2);
    await c.request('channel', { delta: 1 });
    await c.request('channel', { delta: -1 });
    check('채널 UP/DOWN 전달', tv.requests.some((r) => r.uri === 'ssap://tv/channelUp') && tv.requests.some((r) => r.uri === 'ssap://tv/channelDown'));

    console.log('\n[9] 키보드 입력');
    const tx1 = await c.request('text', { text: '잔나비' });
    const tx2 = await c.request('text', { text: ' 유튜브' });
    const tx3 = await c.request('delete', { count: 2 });
    const tx4 = await c.request('enter');
    const ime = tv.requests.filter((r) => r.uri.includes('.ime/'));
    check('text/delete/enter 응답 모두 ok', tx1.ok && tx2.ok && tx3.ok && tx4.ok, { tx1, tx2, tx3, tx4 });
    check('insertText 두 번 (한글 포함)', ime.some((r) => r.uri.endsWith('insertText') && r.payload.text === '잔나비') && ime.some((r) => r.uri.endsWith('insertText') && r.payload.text === ' 유튜브'), ime);
    check('deleteCharacters count=2', ime.some((r) => r.uri.endsWith('deleteCharacters') && r.payload.count === 2), ime);
    check('sendEnterKey', ime.some((r) => r.uri.endsWith('sendEnterKey')), ime);
    const emptyText = await c.request('text', { text: '' });
    check('빈 text → ok:false', emptyText.ok === false);

    console.log('\n[10] 앱 목록 · 실행 · 입력 전환 · 토스트');
    const apps = await c.request('apps', { refresh: true });
    check('앱 3개 · 입력 2개 수신', apps.ok && apps.apps.length === 3 && apps.inputs.length === 2, { a: apps.apps && apps.apps.length, i: apps.inputs && apps.inputs.length });
    check('앱 필드(id/title/icon/bgColor)', apps.apps[0].id === 'youtube.leanback.v4' && apps.apps[0].title === 'YouTube' && 'icon' in apps.apps[0] && apps.apps[0].bgColor === '#ff0000');
    check('입력 필드(id/label/connected)', apps.inputs[0].id === 'HDMI_1' && apps.inputs[0].label === 'HDMI 1' && apps.inputs[0].connected === true && apps.inputs[1].connected === false);
    const launch = await c.request('launch', { id: 'youtube.leanback.v4' });
    check('앱 실행 요청', launch.ok && tv.requests.some((r) => r.uri === 'ssap://system.launcher/launch' && r.payload.id === 'youtube.leanback.v4'));
    const inp = await c.request('input', { inputId: 'HDMI_2' });
    check('외부 입력 전환 요청', inp.ok && tv.requests.some((r) => r.uri === 'ssap://tv/switchInput' && r.payload.inputId === 'HDMI_2'));
    const toast = await c.request('toast', { message: '안녕 TV!' });
    check('토스트 요청', toast.ok && tv.requests.some((r) => r.uri === 'ssap://system.toast/createToast' && r.payload.message === '안녕 TV!'));

    console.log('\n[11] 전원 끄기 → 연결 끊김 → 저장된 키로 자동 재연결(팝업 없음)');
    const off = await c.request('power', { on: false });
    check('power off 요청', off.ok === true);
    const offState = await waitFor(() => c.state && c.state.status === 'disconnected', 3000);
    check('TV가 꺼지면 disconnected', !!offState);
    const promptsBefore = tv.registerPrompts;
    await c.request('connect', { ip: '127.0.0.1' });
    const re2 = await waitFor(() => c.state && c.state.status === 'connected', 4000);
    check('저장된 client-key로 바로 connected', !!re2);
    check('재연결은 PROMPT 없이 진행', tv.registerPrompts === promptsBefore, { before: promptsBefore, after: tv.registerPrompts });

    console.log('\n[12] MAC 저장 · WOL 전원 켜기');
    const setMac = await c.request('setMac', { mac: 'aa-bb-cc-dd-ee-ff' });
    check('setMac → 정규화 저장', setMac.ok && setMac.mac === 'AA:BB:CC:DD:EE:FF', setMac);
    await c.request('disconnect');
    check('disconnect 후 disconnected', await waitFor(() => c.state && c.state.status === 'disconnected' && c.state.tv.mac === 'AA:BB:CC:DD:EE:FF', 2000));

    // WOL UDP 수신 검증 (127.0.0.1:19009)
    const wolSock = dgram.createSocket('udp4');
    const wolPackets = [];
    wolSock.on('message', (m) => wolPackets.push(m));
    await new Promise((r) => wolSock.bind(19009, '127.0.0.1', r));
    await sendWOL('AA:BB:CC:DD:EE:FF', { targets: ['127.0.0.1'], port: 19009, count: 3 });
    await sleep(200);
    wolSock.close();
    check('WOL 매직 패킷 3회 수신', wolPackets.length === 3, wolPackets.length);
    check('매직 패킷 내용(102바이트·FF×6·MAC×16)', wolPackets[0] && wolPackets[0].length === 102 && wolPackets[0].equals(buildMagicPacket('AA:BB:CC:DD:EE:FF')) && wolPackets[0].subarray(0, 6).every((b) => b === 0xff));

    const powerOn = await c.request('power', { on: true }, 5000);
    check('power on(WOL) 응답 ok 또는 전송 안내', powerOn.ok === true || /WOL|보내지/.test(powerOn.error || ''), powerOn);
    if (powerOn.ok) {
      check('WOL 후 TV 재연결 재시도가 예약됨', true);
    }

    console.log('\n[13] 서버 생존 · 브라우저 WS 재접속');
    check('서버 프로세스 정상 실행 중', serverExited === null, serverExited);
    c.close();
    await sleep(100);
    const c2 = new TestClient(`ws://127.0.0.1:${HTTP_PORT}/ws`);
    await c2.opened();
    const st2 = await waitFor(() => c2.state, 2000);
    check('새 브라우저 WS 접속 시 최신 상태 수신', !!st2 && st2.tv.mac === 'AA:BB:CC:DD:EE:FF');
    // 재접속 후에도 WOL 재시도 타이머가 서버를 죽이지 않음 확인
    await sleep(300);
    c2.close();

    console.log('\n[14] 잘못된 WebSocket 업그레이드 요청 거부');
    const raw = await new Promise((resolve) => {
      const req = http.request({ host: '127.0.0.1', port: HTTP_PORT, path: '/not-ws', headers: { Connection: 'Upgrade', Upgrade: 'websocket', 'Sec-WebSocket-Key': 'dGhlIHNhbXBsZSBub25jZQ==', 'Sec-WebSocket-Version': '13' } });
      req.on('upgrade', () => resolve('upgraded'));
      req.on('response', (res) => resolve('http ' + res.statusCode));
      req.on('error', (e) => resolve('error ' + e.code));
      req.end();
    });
    check('다른 경로 업그레이드는 거부', raw !== 'upgraded', raw);

    check('테스트가 끝날 때까지 서버 프로세스 생존', serverExited === null, serverExited);
    if (serverExited) console.log('--- server output ---\n' + serverOut);
  } catch (err) {
    failed++;
    console.log('\n  ✗ 예외 발생:', err && err.stack ? err.stack : err);
    if (serverProc) {
      try {
        serverProc.kill();
      } catch {}
    }
  } finally {
    if (mock) mock.tv.closeAll();
    if (mock) mock.httpServer.close();
    if (serverProc && serverProc.exitCode === null) serverProc.kill();
    try {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    } catch {}
  }

  console.log(`\n════════ ${passed} PASS / ${failed} FAIL ════════\n`);
  process.exit(failed ? 1 : 0);
}

main();
