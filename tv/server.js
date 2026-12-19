#!/usr/bin/env node
'use strict';
/**
 * LG webOS TV 웹 리모컨 — 로컬 브리지 서버 (의존성 0, Node.js 내장 모듈만 사용)
 *
 *  아이폰 사파리 / PC 브라우저  ──HTTP+WS──▶  이 서버(:8765)  ──SSAP(ws://TV:3000)──▶  LG webOS TV
 *
 *  실행: node server.js   (또는 Windows에서 start.bat 더블클릭)
 *  옵션: --open  (브라우저 자동 열기), --port=8765, --no-auto (저장된 TV 자동 연결 안 함)
 */

const http = require('http');
const net = require('net');
const dgram = require('dgram');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFile } = require('child_process');
const { EventEmitter } = require('events');
const QR = require('./lib/qr.js');

const VERSION = '1.0.0';
const PUBLIC_DIR = path.join(__dirname, 'public');
const CONFIG_PATH = process.env.TV_REMOTE_CONFIG || path.join(__dirname, 'tv-config.json');
const WS_GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
const TV_PORT = Number(process.env.TV_REMOTE_TV_PORT) || 3000;
const DEFAULT_PORT = Number(process.env.PORT) || 8765;

// ───────────────────────────── 유틸 ─────────────────────────────

function argValue(name, fallback) {
  const prefix = `--${name}=`;
  const hit = process.argv.find((a) => a.startsWith(prefix));
  return hit ? hit.slice(prefix.length) : fallback;
}
const hasFlag = (name) => process.argv.includes(`--${name}`);
const PORT = Number(argValue('port', DEFAULT_PORT)) || DEFAULT_PORT;

function log(...args) {
  const t = new Date();
  const hh = String(t.getHours()).padStart(2, '0');
  const mm = String(t.getMinutes()).padStart(2, '0');
  const ss = String(t.getSeconds()).padStart(2, '0');
  console.log(`[${hh}:${mm}:${ss}]`, ...args);
}

function normalizeMac(input) {
  if (!input) return null;
  const raw = String(input).trim();
  let hex = '';
  if (/^[0-9a-f]{4}\.[0-9a-f]{4}\.[0-9a-f]{4}$/i.test(raw)) {
    hex = raw.replace(/\./g, '');
  } else if (/^[0-9a-f]{2}([:-][0-9a-f]{2}){5}$/i.test(raw)) {
    hex = raw.replace(/[:-]/g, '');
  } else if (/^[0-9a-f]{12}$/i.test(raw)) {
    hex = raw;
  } else {
    // 한 자리 옥텟 허용 (예: 0:1c:62:a:b:c)
    const parts = raw.split(/[:-]/);
    if (parts.length === 6 && parts.every((p) => /^[0-9a-f]{1,2}$/i.test(p))) {
      hex = parts.map((p) => p.padStart(2, '0')).join('');
    } else {
      return null;
    }
  }
  hex = hex.toUpperCase();
  if (hex === 'FFFFFFFFFFFF' || hex === '000000000000') return null;
  return hex.match(/.{2}/g).join(':');
}

function parseMac(mac) {
  const norm = normalizeMac(mac);
  if (!norm) return null;
  return norm.split(':').map((h) => parseInt(h, 16));
}

function parseArpOutput(text, ip) {
  if (!text) return null;
  const esc = String(ip).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const ipRe = new RegExp(`(^|[^0-9.])${esc}([^0-9]|$)`);
  for (const line of String(text).split(/\r?\n/)) {
    if (!ipRe.test(line)) continue;
    const a = line.match(/([0-9a-f]{1,2}(?:[:-][0-9a-f]{1,2}){5})/i);
    const b = line.match(/([0-9a-f]{4}\.[0-9a-f]{4}\.[0-9a-f]{4})/i);
    const mac = normalizeMac(a ? a[1] : b ? b[1] : null);
    if (mac) return mac;
  }
  return null;
}

function execText(cmd, args, timeout = 3000) {
  return new Promise((resolve) => {
    try {
      execFile(cmd, args, { timeout, windowsHide: true, maxBuffer: 256 * 1024 }, (err, stdout) => {
        resolve(err ? '' : String(stdout || ''));
      });
    } catch {
      resolve('');
    }
  });
}

async function lookupMacFromArp(ip) {
  if (!net.isIPv4(String(ip))) return null;
  const attempts =
    process.platform === 'win32'
      ? [
          ['arp', ['-a', ip]],
          ['arp', ['-a']],
        ]
      : process.platform === 'darwin'
        ? [
            ['arp', ['-n', ip]],
            ['arp', ['-an']],
          ]
        : [
            ['ip', ['neigh', 'show', ip]],
            ['arp', ['-n']],
            ['arp', ['-an']],
          ];
  for (const [cmd, args] of attempts) {
    const out = await execText(cmd, args);
    const mac = parseArpOutput(out, ip);
    if (mac) return mac;
  }
  return null;
}

function ipToInt(ip) {
  return ip.split('.').reduce((acc, part) => ((acc << 8) | (Number(part) & 255)) >>> 0, 0);
}
function intToIp(n) {
  return [24, 16, 8, 0].map((shift) => (n >>> shift) & 255).join('.');
}
function broadcastOf(ip, netmask) {
  try {
    const b = (ipToInt(ip) | (~ipToInt(netmask) >>> 0)) >>> 0;
    return intToIp(b);
  } catch {
    return null;
  }
}

function lanAddresses() {
  const list = [];
  const ifaces = os.networkInterfaces();
  for (const name of Object.keys(ifaces)) {
    for (const info of ifaces[name] || []) {
      if (info.family !== 'IPv4' || info.internal) continue;
      if (info.address.startsWith('169.254.')) continue;
      list.push({
        iface: name,
        ip: info.address,
        netmask: info.netmask,
        broadcast: broadcastOf(info.address, info.netmask),
      });
    }
  }
  // 사설 IP 우선, VPN·가상 어댑터는 뒤로
  const score = (a) => {
    let s = 0;
    if (a.ip.startsWith('192.168.')) s += 4;
    else if (a.ip.startsWith('10.')) s += 3;
    else if (/^172\.(1[6-9]|2\d|3[01])\./.test(a.ip)) s += 2;
    if (/docker|veth|vmware|virtualbox|vbox|tailscale|zerotier|wsl|hyper-v|loopback/i.test(a.iface)) s -= 2;
    if (/^192\.168\.56\./.test(a.ip)) s -= 1; // Windows 기본 가상 스위치 대역 흔함
    return s;
  };
  list.sort((a, b) => score(b) - score(a));
  return list;
}

function friendlyConnectError(err, ip) {
  const code = err && err.code;
  const msg = String((err && err.message) || '');
  if (code === 'ECONNREFUSED') return 'TV가 꺼져 있거나 IP가 달라요';
  if (code === 'ETIMEDOUT' || /timeout/i.test(msg)) return 'TV가 응답하지 않아요. 같은 Wi-Fi인지 확인해 주세요';
  if (code === 'EHOSTUNREACH' || code === 'ENETUNREACH') return 'TV에 닿을 수 없어요. IP 주소를 확인해 주세요';
  if (/bad handshake/i.test(msg)) return 'TV의 응답이 올바르지 않아요';
  return `TV에 연결하지 못했어요 (${code || msg || '오류'})`;
}

// ────────────────────────── Wake-on-LAN ──────────────────────────

function buildMagicPacket(mac) {
  const bytes = parseMac(mac);
  if (!bytes) return null;
  const packet = Buffer.alloc(102);
  packet.fill(0xff, 0, 6);
  for (let i = 0; i < 16; i++) {
    for (let j = 0; j < 6; j++) packet[6 + i * 6 + j] = bytes[j];
  }
  return packet;
}

/**
 * WOL 매직 패킷 전송. opts.targets(배열) · opts.port(기본 9) · opts.count(기본 3) 로 테스트 가능.
 */
function sendWOL(mac, opts = {}) {
  const packet = buildMagicPacket(mac);
  if (!packet) return Promise.reject(new Error('MAC 주소 형식이 올바르지 않아요'));
  const port = opts.port ?? 9;
  const count = opts.count ?? 3;
  let targets = opts.targets;
  if (!targets) {
    const set = new Set(['255.255.255.255']);
    for (const a of lanAddresses()) if (a.broadcast) set.add(a.broadcast);
    targets = [...set];
  }
  if (!targets.length) return Promise.reject(new Error('전송할 주소가 없어요'));
  return new Promise((resolve, reject) => {
    const sock = dgram.createSocket('udp4');
    let settled = false;
    let sent = 0;
    let failed = 0;
    const total = targets.length * count;
    const finish = () => {
      if (settled) return;
      settled = true;
      try {
        sock.close();
      } catch {}
      if (sent > 0) resolve({ targets, sent });
      else reject(new Error('WOL 패킷을 보내지 못했어요'));
    };
    sock.on('error', () => {
      failed = total;
      finish();
    });
    sock.bind(() => {
      try {
        sock.setBroadcast(true);
      } catch {}
      for (const host of targets) {
        for (let i = 0; i < count; i++) {
          sock.send(packet, 0, packet.length, port, host, (err) => {
            if (err) failed++;
            else sent++;
            if (sent + failed === total) finish();
          });
        }
      }
    });
  });
}

// ─────────────────────────── WebSocket (RFC 6455) ───────────────────────────

const MAX_FRAME = 4 * 1024 * 1024;

class WSConnection extends EventEmitter {
  /**
   * @param {net.Socket} socket
   * @param {{isServer?: boolean, maskOutgoing?: boolean, pingInterval?: number}} opts
   */
  constructor(socket, opts = {}) {
    super();
    this.socket = socket;
    this.maskOutgoing = !!opts.maskOutgoing;
    this.buffer = Buffer.alloc(0);
    this.fragments = [];
    this.fragmentOpcode = 0;
    this.closed = false;
    this.closeSent = false;
    this._closeEmitted = false;
    this._pingTimer = null;
    socket.setNoDelay(true);
    socket.on('data', (chunk) => this._onData(chunk));
    socket.on('close', () => this._emitClose());
    socket.on('end', () => {
      try {
        socket.end();
      } catch {}
    });
    socket.on('error', (err) => {
      this.emit('error', err);
      this._emitClose();
    });
    if (opts.pingInterval) {
      this._pingTimer = setInterval(() => {
        if (!this.closed) this._sendFrame(0x9, Buffer.alloc(0));
      }, opts.pingInterval);
      if (this._pingTimer.unref) this._pingTimer.unref();
    }
  }

  _emitClose() {
    if (this._closeEmitted) return;
    this._closeEmitted = true;
    this.closed = true;
    if (this._pingTimer) {
      clearInterval(this._pingTimer);
      this._pingTimer = null;
    }
    this.emit('close');
  }

  _onData(chunk) {
    if (this.closed) return;
    this.buffer = this.buffer.length ? Buffer.concat([this.buffer, chunk]) : chunk;
    for (;;) {
      const buf = this.buffer;
      if (buf.length < 2) return;
      const b0 = buf[0];
      const b1 = buf[1];
      const fin = (b0 & 0x80) !== 0;
      const opcode = b0 & 0x0f;
      const masked = (b1 & 0x80) !== 0;
      let len = b1 & 0x7f;
      let offset = 2;
      if (len === 126) {
        if (buf.length < 4) return;
        len = buf.readUInt16BE(2);
        offset = 4;
      } else if (len === 127) {
        if (buf.length < 10) return;
        const big = buf.readBigUInt64BE(2);
        if (big > BigInt(MAX_FRAME)) {
          this.close(1009, 'too big');
          return;
        }
        len = Number(big);
        offset = 10;
      }
      if (len > MAX_FRAME) {
        this.close(1009, 'too big');
        return;
      }
      let maskKey = null;
      if (masked) {
        if (buf.length < offset + 4) return;
        maskKey = buf.subarray(offset, offset + 4);
        offset += 4;
      }
      if (buf.length < offset + len) return;
      const payload = Buffer.allocUnsafe(len);
      buf.copy(payload, 0, offset, offset + len);
      if (maskKey) for (let i = 0; i < len; i++) payload[i] ^= maskKey[i & 3];
      this.buffer = buf.subarray(offset + len);
      this._handleFrame(fin, opcode, payload);
      if (this.closed) return;
    }
  }

  _handleFrame(fin, opcode, payload) {
    if (opcode === 0x8) {
      // close
      if (!this.closeSent) {
        this.closeSent = true;
        try {
          this._sendFrame(0x8, payload.subarray(0, 2));
        } catch {}
      }
      try {
        this.socket.end();
      } catch {}
      this._emitClose();
      return;
    }
    if (opcode === 0x9) {
      this._sendFrame(0xa, payload);
      return;
    }
    if (opcode === 0xa) {
      this.emit('pong');
      return;
    }
    if (opcode === 0x0) {
      if (!this.fragmentOpcode) return;
      this.fragments.push(payload);
      if (this.fragments.reduce((s, b) => s + b.length, 0) > MAX_FRAME) {
        this.close(1009, 'too big');
        return;
      }
      if (fin) {
        const full = Buffer.concat(this.fragments);
        const op = this.fragmentOpcode;
        this.fragments = [];
        this.fragmentOpcode = 0;
        this._deliver(op, full);
      }
      return;
    }
    if (opcode === 0x1 || opcode === 0x2) {
      if (!fin) {
        this.fragmentOpcode = opcode;
        this.fragments = [payload];
        return;
      }
      this._deliver(opcode, payload);
      return;
    }
    // 알 수 없는 opcode는 무시
  }

  _deliver(opcode, payload) {
    if (opcode === 0x1) this.emit('message', payload.toString('utf8'), false);
    else this.emit('message', payload, true);
  }

  _sendFrame(opcode, payload) {
    if (this.closed || this.socket.destroyed) return false;
    const len = payload.length;
    let header;
    if (len < 126) {
      header = Buffer.from([0x80 | opcode, (this.maskOutgoing ? 0x80 : 0) | len]);
    } else if (len < 65536) {
      header = Buffer.alloc(4);
      header[0] = 0x80 | opcode;
      header[1] = (this.maskOutgoing ? 0x80 : 0) | 126;
      header.writeUInt16BE(len, 2);
    } else {
      header = Buffer.alloc(10);
      header[0] = 0x80 | opcode;
      header[1] = (this.maskOutgoing ? 0x80 : 0) | 127;
      header.writeBigUInt64BE(BigInt(len), 2);
    }
    try {
      if (this.maskOutgoing) {
        const key = crypto.randomBytes(4);
        const masked = Buffer.allocUnsafe(len);
        for (let i = 0; i < len; i++) masked[i] = payload[i] ^ key[i & 3];
        this.socket.write(Buffer.concat([header, key, masked]));
      } else {
        this.socket.write(Buffer.concat([header, payload]));
      }
      return true;
    } catch {
      return false;
    }
  }

  sendText(text) {
    return this._sendFrame(0x1, Buffer.from(String(text), 'utf8'));
  }

  sendJSON(obj) {
    return this.sendText(JSON.stringify(obj));
  }

  close(code = 1000, reason = '') {
    if (this.closed) return;
    if (!this.closeSent) {
      this.closeSent = true;
      const body = Buffer.alloc(2 + Buffer.byteLength(reason));
      body.writeUInt16BE(code, 0);
      body.write(reason, 2);
      try {
        this._sendFrame(0x8, body);
      } catch {}
    }
    try {
      this.socket.end();
    } catch {}
    this._emitClose();
  }
}

/** 브라우저 말고 TV(또는 다른 WS 서버)에 접속하는 WebSocket 클라이언트 */
function wsConnect(urlStr, opts = {}) {
  return new Promise((resolve, reject) => {
    let u;
    try {
      u = new URL(urlStr);
    } catch (e) {
      reject(e);
      return;
    }
    if (u.protocol !== 'ws:' && u.protocol !== 'http:') {
      reject(new Error('지원하지 않는 주소'));
      return;
    }
    const port = Number(u.port) || 80;
    const key = crypto.randomBytes(16).toString('base64');
    const options = {
      host: u.hostname,
      port,
      path: (u.pathname || '/') + (u.search || ''),
      method: 'GET',
      agent: false,
      timeout: opts.timeout || 6000,
      headers: {
        Host: u.host,
        Connection: 'Upgrade',
        Upgrade: 'websocket',
        'Sec-WebSocket-Key': key,
        'Sec-WebSocket-Version': '13',
      },
    };
    const req = http.request(options);
    let done = false;
    const fail = (err) => {
      if (done) return;
      done = true;
      try {
        req.destroy();
      } catch {}
      reject(err);
    };
    req.on('timeout', () => fail(Object.assign(new Error('timeout'), { code: 'ETIMEDOUT' })));
    req.on('upgrade', (res, socket, head) => {
      if (done) {
        try {
          socket.destroy();
        } catch {}
        return;
      }
      done = true;
      socket.on('error', () => {});
      const expected = crypto.createHash('sha1').update(key + WS_GUID).digest('base64');
      if (res.headers['sec-websocket-accept'] !== expected) {
        try {
          socket.destroy();
        } catch {}
        reject(new Error('bad handshake'));
        return;
      }
      const conn = new WSConnection(socket, { maskOutgoing: true, pingInterval: 0 });
      if (head && head.length) conn._onData(head);
      resolve(conn);
    });
    req.on('response', (res) => {
      res.resume();
      fail(new Error('HTTP ' + res.statusCode));
    });
    req.on('error', (err) => fail(err));
    req.end();
  });
}

// ─────────────────────────── SSDP 자동 검색 ───────────────────────────

function parseSsdpHeaders(text) {
  const headers = {};
  for (const line of String(text).split(/\r?\n/).slice(1)) {
    const idx = line.indexOf(':');
    if (idx <= 0) continue;
    headers[line.slice(0, idx).trim().toLowerCase()] = line.slice(idx + 1).trim();
  }
  return headers;
}

function decodeXml(s) {
  return String(s)
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&amp;/g, '&')
    .trim();
}

function fetchDeviceDescription(location, timeout = 1800) {
  return new Promise((resolve) => {
    let u;
    try {
      u = new URL(location);
    } catch {
      resolve(null);
      return;
    }
    if (u.protocol !== 'http:') {
      resolve(null);
      return;
    }
    const req = http.get(
      { host: u.hostname, port: u.port || 80, path: u.pathname + u.search, timeout, headers: { Connection: 'close' } },
      (res) => {
        if (res.statusCode !== 200) {
          res.resume();
          resolve(null);
          return;
        }
        let data = '';
        res.setEncoding('utf8');
        res.on('data', (d) => {
          data += d;
          if (data.length > 65536) {
            req.destroy();
            finish();
          }
        });
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          const friendly = data.match(/<friendlyName>([\s\S]*?)<\/friendlyName>/i);
          const model = data.match(/<modelName>([\s\S]*?)<\/modelName>/i);
          resolve({
            name: friendly ? decodeXml(friendly[1]) : null,
            model: model ? decodeXml(model[1]) : null,
          });
        };
        res.on('end', finish);
        res.on('error', finish);
      }
    );
    req.on('timeout', () => {
      req.destroy();
      resolve(null);
    });
    req.on('error', () => resolve(null));
  });
}

function isLgSsdp(st, usn, server) {
  const s = `${st} ${usn} ${server}`.toLowerCase();
  return (
    s.includes('webos-second-screen') ||
    s.includes('webos') ||
    s.includes('lge') ||
    s.includes('lg electronics') ||
    s.includes('lg smart tv')
  );
}

/**
 * LG TV SSDP M-SEARCH. onDevice(device)는 발견될 때마다(이름이 채워질 때마다) 불린다.
 */
function ssdpDiscover({ timeout = 3500, onDevice } = {}) {
  return new Promise((resolve) => {
    const sock = dgram.createSocket({ type: 'udp4', reuseAddr: true });
    const found = new Map();
    let finished = false;
    const announce = (dev) => {
      if (typeof onDevice === 'function') {
        try {
          onDevice(dev);
        } catch {}
      }
    };
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      clearTimeout(again);
      try {
        sock.close();
      } catch {}
      resolve([...found.values()]);
    };
    const timer = setTimeout(finish, timeout);
    let again = null;
    const sendSearch = (st, mx) => {
      const msg = Buffer.from(
        'M-SEARCH * HTTP/1.1\r\n' +
          'HOST: 239.255.255.250:1900\r\n' +
          'MAN: "ssdp:discover"\r\n' +
          `MX: ${mx}\r\n` +
          `ST: ${st}\r\n` +
          'USER-AGENT: PickleWebRemote/1.0 UPnP/1.1\r\n\r\n'
      );
      try {
        sock.send(msg, 0, msg.length, 1900, '239.255.255.250');
      } catch {}
    };
    sock.on('error', finish);
    sock.on('message', (msg, rinfo) => {
      const text = msg.toString('utf8');
      if (!/^(HTTP\/1\.[01]|NOTIFY)/i.test(text)) return;
      const headers = parseSsdpHeaders(text);
      const st = headers.st || '';
      const usn = headers.usn || '';
      const server = headers.server || '';
      if (!isLgSsdp(st, usn, server)) return;
      const ip = rinfo.address;
      let dev = found.get(ip);
      if (!dev) {
        dev = { ip, name: null, model: null, location: headers.location || null, usn: usn || null, server: server || null };
        found.set(ip, dev);
        announce(dev);
        if (dev.location) {
          fetchDeviceDescription(dev.location).then((info) => {
            if (!info || finished) return;
            if (info.name) dev.name = info.name;
            if (info.model) dev.model = info.model;
            if (info.name || info.model) announce(dev);
          });
        }
      } else if (headers.location && !dev.location) {
        dev.location = headers.location;
      }
    });
    sock.bind(() => {
      try {
        sock.setBroadcast(true);
      } catch {}
      sendSearch('urn:lge-com:service:webos-second-screen:1', 2);
      sendSearch('ssdp:all', 2);
      again = setTimeout(() => {
        if (!finished) sendSearch('urn:lge-com:service:webos-second-screen:1', 1);
      }, 1000);
    });
  });
}

// ─────────────────────────── SSAP TV 클라이언트 ───────────────────────────

const REGISTER_MANIFEST = {
  manifestVersion: 1,
  appVersion: '1.1',
  signedAppId: 'com.pickle.tvremote',
  appId: 'com.pickle.tvremote',
  vendorId: 'com.pickle',
  localizedAppNames: { '': 'Pickle TV Remote' },
  localizedVendorNames: { '': 'Pickle' },
  permissions: [
    'TEST_SECURE',
    'CONTROL_INPUT_TEXT',
    'CONTROL_MOUSE_AND_KEYBOARD',
    'READ_INSTALLED_APPS',
    'READ_LGE_SDX',
    'READ_NOTIFICATIONS',
    'SEARCH',
    'WRITE_NOTIFICATIONS',
    'READ_SETTINGS',
    'WRITE_SETTINGS',
    'CONTROL_POWER',
    'READ_UPDATE_INFO',
    'UPDATE_FROM_REMOTE_APP',
    'READ_LOCAL_UUID',
    'CONTROL_INPUT_TV',
    'READ_CURRENT_CHANNEL',
    'READ_RUNNING_APPS',
    'READ_INPUT_DEVICE_LIST',
  ],
  serial: 'pickle-web-remote-0001',
  firmwareVersion: '1.0.0',
  uuid: 'pickle-web-remote-uuid',
};

const ALLOWED_BUTTONS = new Set(
  (
    'UP DOWN LEFT RIGHT ENTER BACK HOME MENU EXIT INFO PROGRAM FAVORITE ' +
    'PLAY PAUSE STOP REWIND FASTFORWARD RECORD ' +
    'VOLUMEUP VOLUMEDOWN CHANNELUP CHANNELDOWN MUTE ' +
    'RED GREEN YELLOW BLUE 0 1 2 3 4 5 6 7 8 9'
  ).split(' ')
);

class TVClient extends EventEmitter {
  constructor(config) {
    super();
    this.config = config; // { ip, clientKey, mac, name }
    this.status = 'disconnected'; // disconnected | connecting | pairing | connected
    this.lastError = null;
    this.ws = null;
    this.pointerWs = null;
    this.pointerConnecting = null;
    this.pointerQueue = [];
    this.pending = new Map();
    this.nextId = 1;
    this.connectSeq = 0;
    this.muted = null;
    this.volume = null;
    this._pairTimer = null;
  }

  snapshot() {
    return { status: this.status, lastError: this.lastError, muted: this.muted, volume: this.volume };
  }

  setStatus(status, error = null) {
    this.status = status;
    this.lastError = error;
    this.emit('status', this.snapshot());
  }

  _teardown() {
    if (this._pairTimer) {
      clearTimeout(this._pairTimer);
      this._pairTimer = null;
    }
    if (this.ws) {
      const w = this.ws;
      this.ws = null;
      try {
        w.removeAllListeners();
        w.close();
      } catch {}
    }
    if (this.pointerWs) {
      const p = this.pointerWs;
      this.pointerWs = null;
      try {
        p.removeAllListeners();
        p.close();
      } catch {}
    }
    this.pointerConnecting = null;
    this.pointerQueue.length = 0;
    for (const [, p] of this.pending) {
      clearTimeout(p.timer);
      p.reject(new Error('TV 연결이 끊어졌어요'));
    }
    this.pending.clear();
    this.muted = null;
    this.volume = null;
  }

  disconnect() {
    this.connectSeq++;
    this._teardown();
    this.setStatus('disconnected');
  }

  connect(ip) {
    const seq = ++this.connectSeq;
    this._teardown();
    this.config.ip = ip;
    this.setStatus('connecting');
    wsConnect(`ws://${ip}:${TV_PORT}/`, { timeout: 5000 })
      .then((conn) => {
        if (seq !== this.connectSeq) {
          try {
            conn.removeAllListeners();
            conn.close();
          } catch {}
          return;
        }
        this.ws = conn;
        conn.on('message', (data, isBinary) => {
          if (!isBinary && seq === this.connectSeq) this._onMessage(String(data));
        });
        conn.on('close', () => {
          if (seq === this.connectSeq) this._onWsClose();
        });
        conn.on('error', () => {});
        this._register(seq);
      })
      .catch((err) => {
        if (seq !== this.connectSeq) return;
        this._teardown();
        this.setStatus('disconnected', friendlyConnectError(err, ip));
      });
  }

  _sendRaw(obj) {
    if (!this.ws || this.ws.closed) return false;
    return this.ws.sendText(JSON.stringify(obj));
  }

  _register(seq) {
    clearTimeout(this._pairTimer);
    if (this.config.clientKey) {
      this._sendRaw({ id: 'register_0', type: 'register', payload: { 'client-key': this.config.clientKey } });
      this._pairTimer = setTimeout(() => {
        if (seq === this.connectSeq && this.status === 'connecting') {
          this._teardown();
          this.setStatus('disconnected', 'TV가 응답하지 않아요');
        }
      }, 8000);
    } else {
      this._startPairing(seq);
    }
  }

  _startPairing(seq) {
    this.setStatus('pairing');
    this._sendRaw({
      id: 'register_0',
      type: 'register',
      payload: { forcePairing: false, pairingType: 'PROMPT', manifest: REGISTER_MANIFEST },
    });
    clearTimeout(this._pairTimer);
    this._pairTimer = setTimeout(() => {
      if (seq === this.connectSeq && this.status === 'pairing') {
        this._teardown();
        this.setStatus('disconnected', '페어링 시간이 초과됐어요. 다시 시도해 주세요');
      }
    }, 60000);
  }

  _onMessage(raw) {
    let msg;
    try {
      msg = JSON.parse(raw);
    } catch {
      return;
    }
    if (!msg || typeof msg !== 'object') return;
    const type = msg.type;
    if (type === 'registered') {
      clearTimeout(this._pairTimer);
      this._pairTimer = null;
      const key = msg.payload && msg.payload['client-key'];
      if (key) {
        this.config.clientKey = key;
        this.emit('save');
      }
      this.setStatus('connected');
      this._onConnected();
      return;
    }
    if (type === 'error') {
      const err = String(msg.error || (msg.payload && msg.payload.error) || 'error');
      if (msg.id === 'register_0') {
        clearTimeout(this._pairTimer);
        this._pairTimer = null;
        const s = err.toLowerCase();
        if (
          this.config.clientKey &&
          (s.includes('401') || s.includes('unauthorized') || s.includes('invalid') || s.includes('denied') || s.includes('key'))
        ) {
          // 저장된 키가 더 이상 유효하지 않음 → 삭제하고 다시 페어링
          this.config.clientKey = null;
          this.emit('save');
          this._startPairing(this.connectSeq);
          return;
        }
        this._teardown();
        if (s.includes('reject') || s.includes('cancel') || s.includes('denied')) {
          this.setStatus('disconnected', 'TV에서 연결을 거절했어요');
        } else {
          this.setStatus('disconnected', `TV 연결에 실패했어요 (${err})`);
        }
        return;
      }
      const p = this.pending.get(msg.id);
      if (p) {
        clearTimeout(p.timer);
        this.pending.delete(msg.id);
        p.reject(new Error(err));
      }
      return;
    }
    if (type === 'response') {
      const p = this.pending.get(msg.id);
      if (p) {
        clearTimeout(p.timer);
        this.pending.delete(msg.id);
        const payload = msg.payload || {};
        if (payload.returnValue === false) p.reject(new Error(payload.error || 'TV가 요청을 거부했어요'));
        else p.resolve(payload);
      }
      return;
    }
    // hello 등 기타 메시지는 무시
  }

  _onConnected() {
    const ipAtCall = this.config.ip;
    if (!this.config.mac) {
      lookupMacFromArp(ipAtCall)
        .then((mac) => {
          if (!mac || this.config.ip !== ipAtCall || this.config.mac) return;
          this.config.mac = mac;
          this.emit('save');
          this.emit('status', this.snapshot());
        })
        .catch(() => {});
    }
    this.request('ssap://audio/getVolume')
      .then((p) => {
        const vs = p.volumeStatus || {};
        const vol = p.volume ?? vs.volume;
        const muted = p.muted ?? vs.muted;
        if (typeof vol !== 'undefined') this.volume = Number(vol);
        if (typeof muted !== 'undefined') this.muted = !!muted;
        this.emit('status', this.snapshot());
      })
      .catch(() => {});
  }

  _onWsClose() {
    const was = this.status;
    this._teardown();
    this.ws = null;
    if (was === 'pairing') this.setStatus('disconnected', 'TV에서 연결 요청이 닫혔어요');
    else if (was === 'connected') this.setStatus('disconnected', 'TV와의 연결이 끊어졌어요');
    else this.setStatus('disconnected', this.lastError);
  }

  request(uri, payload = {}, timeout = 10000) {
    if (!this.ws || this.status !== 'connected') {
      return Promise.reject(new Error('TV에 연결되어 있지 않아요'));
    }
    const id = 'req_' + this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error('TV 응답 시간 초과'));
      }, timeout);
      this.pending.set(id, { resolve, reject, timer });
      if (!this._sendRaw({ id, type: 'request', uri, payload })) {
        clearTimeout(timer);
        this.pending.delete(id);
        reject(new Error('TV에 요청을 보내지 못했어요'));
      }
    });
  }

  // ── 포인터 입력 소켓 (방향키·매직 터치패드) ──
  _ensurePointer() {
    if (this.pointerWs && !this.pointerWs.closed) return Promise.resolve(this.pointerWs);
    if (this.pointerConnecting) return this.pointerConnecting;
    this.pointerConnecting = (async () => {
      try {
        const res = await this.request('ssap://com.webos.service.networkinput/getPointerInputSocket');
        const sp = res.socketPath;
        if (!sp) throw new Error('포인터 소켓 주소를 받지 못했어요');
        const u = new URL(sp);
        if (['127.0.0.1', 'localhost', '::1', '[::1]'].includes(u.hostname)) u.hostname = this.config.ip;
        const conn = await wsConnect(u.toString(), { timeout: 5000 });
        conn.on('close', () => {
          if (this.pointerWs === conn) this.pointerWs = null;
        });
        conn.on('error', () => {});
        conn.on('message', () => {});
        this.pointerWs = conn;
        const queued = this.pointerQueue.splice(0);
        for (const m of queued) {
          try {
            conn.sendText(JSON.stringify(m));
          } catch {}
        }
        return conn;
      } finally {
        this.pointerConnecting = null;
      }
    })();
    return this.pointerConnecting;
  }

  pointerSend(msg) {
    if (this.status !== 'connected') throw new Error('TV에 연결되어 있지 않아요');
    if (this.pointerWs && !this.pointerWs.closed) {
      if (this.pointerWs.sendText(JSON.stringify(msg))) return;
      this.pointerWs = null;
    }
    if (this.pointerQueue.length < 60) this.pointerQueue.push(msg);
    this._ensurePointer().catch((err) => {
      this.pointerQueue.length = 0;
      this.emit('notice', `포인터 연결 실패: ${err.message || err}`);
    });
  }

  button(name) {
    const n = String(name || '').toUpperCase();
    if (!ALLOWED_BUTTONS.has(n) && !/^[A-Z0-9_]{1,20}$/.test(n)) throw new Error('알 수 없는 버튼이에요');
    this.pointerSend({ type: 'button', name: n });
  }
  move(dx, dy) {
    this.pointerSend({ type: 'move', dx, dy, down: 0 });
  }
  click() {
    this.pointerSend({ type: 'click' });
  }
  scroll(dx, dy) {
    this.pointerSend({ type: 'scroll', dx, dy });
  }

  // ── SSAP 명령 ──
  async turnOff() {
    return this.request('ssap://system/turnOff');
  }
  async changeVolume(delta) {
    const p = await this.request(delta > 0 ? 'ssap://audio/volumeUp' : 'ssap://audio/volumeDown');
    const vs = p.volumeStatus || {};
    const vol = p.volume ?? vs.volume;
    const muted = p.muted ?? vs.muted;
    if (typeof vol !== 'undefined') this.volume = Number(vol);
    if (typeof muted !== 'undefined') this.muted = !!muted;
    this.emit('status', this.snapshot());
    return { volume: this.volume, muted: this.muted };
  }
  async setMute(mute) {
    const next = !!mute;
    await this.request('ssap://audio/setMute', { mute: next });
    this.muted = next;
    this.emit('status', this.snapshot());
    return { muted: this.muted };
  }
  async toggleMute() {
    return this.setMute(!this.muted);
  }
  async channel(delta) {
    return this.request(delta > 0 ? 'ssap://tv/channelUp' : 'ssap://tv/channelDown');
  }
  async insertText(text, replace = 0) {
    return this.request('ssap://com.webos.service.ime/insertText', { text: String(text), replace: replace ? 1 : 0 });
  }
  async enterKey() {
    return this.request('ssap://com.webos.service.ime/sendEnterKey');
  }
  async deleteChars(count = 1) {
    const n = Math.max(1, Math.min(50, Math.round(Number(count) || 1)));
    return this.request('ssap://com.webos.service.ime/deleteCharacters', { count: n });
  }
  async listApps() {
    const p = await this.request('ssap://com.webos.applicationManager/listLaunchPoints');
    const lps = Array.isArray(p.launchPoints) ? p.launchPoints : [];
    return lps
      .filter((lp) => lp && lp.id && lp.title)
      .map((lp) => ({
        id: String(lp.id),
        title: String(lp.title),
        icon: lp.icon || null,
        bgColor: lp.bgColor || null,
        favorite: !!lp.favorite,
      }));
  }
  async listInputs() {
    const p = await this.request('ssap://tv/getExternalInputList');
    const devs = Array.isArray(p.devices) ? p.devices : [];
    return devs
      .filter((d) => d && d.id && (d.label || d.port || d.appId))
      .map((d) => ({
        id: String(d.id),
        label: String(d.label || d.id),
        port: d.port ? String(d.port) : null,
        connected: !!d.connected,
        appId: d.appId || null,
      }));
  }
  async launch(id) {
    return this.request('ssap://system.launcher/launch', { id: String(id) });
  }
  async switchInput(id) {
    return this.request('ssap://tv/switchInput', { inputId: String(id) });
  }
  async toast(message) {
    return this.request('ssap://system.toast/createToast', { message: String(message).slice(0, 120) });
  }
}

// ─────────────────────────── 설정 파일 ───────────────────────────

function loadConfig() {
  const base = { ip: null, clientKey: null, mac: null, name: null };
  try {
    const raw = fs.readFileSync(CONFIG_PATH, 'utf8');
    const obj = JSON.parse(raw);
    if (obj && typeof obj === 'object') {
      return {
        ip: typeof obj.ip === 'string' ? obj.ip : null,
        clientKey: typeof obj.clientKey === 'string' ? obj.clientKey : null,
        mac: normalizeMac(obj.mac) || null,
        name: typeof obj.name === 'string' ? obj.name : null,
      };
    }
  } catch {}
  return base;
}

function saveConfigFile(cfg) {
  try {
    fs.writeFileSync(CONFIG_PATH, JSON.stringify(cfg, null, 2) + '\n', 'utf8');
    return true;
  } catch (err) {
    log('설정 저장 실패:', err.message);
    return false;
  }
}

// ─────────────────────────── HTTP + WS 서버 ───────────────────────────

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
};

function createRemoteServer(opts = {}) {
  const config = loadConfig();
  const tv = new TVClient(config);
  const clients = new Set();
  const discovery = { scanning: false, devices: [] };
  const appsCache = { at: 0, value: null };
  let wakeTimers = [];

  const persist = () => saveConfigFile(tv.config);

  function snapshot() {
    return {
      type: 'state',
      app: 'lg-tv-remote',
      version: VERSION,
      tv: {
        ip: tv.config.ip || null,
        name: tv.config.name || null,
        mac: tv.config.mac || null,
        hasKey: !!tv.config.clientKey,
      },
      status: tv.status,
      lastError: tv.lastError,
      volume: tv.volume,
      muted: tv.muted,
      scanning: discovery.scanning,
      devices: discovery.devices,
      urls: lanAddresses().map((a) => `http://${a.ip}:${PORT}/`),
      localUrl: `http://localhost:${PORT}/`,
      port: PORT,
      host: os.hostname(),
    };
  }

  function broadcast(obj) {
    const text = JSON.stringify(obj);
    for (const c of clients) {
      try {
        c.sendText(text);
      } catch {}
    }
  }

  function broadcastState() {
    broadcast(snapshot());
  }

  function notify(text, level = 'info') {
    broadcast({ type: 'notice', text, level });
  }

  function clearWakeTimers() {
    wakeTimers.forEach(clearTimeout);
    wakeTimers = [];
  }

  let lastLoggedStatus = 'disconnected';
  tv.on('status', (snap) => {
    if (snap.status === 'connected' || snap.status === 'pairing') clearWakeTimers();
    // 상태가 실제로 바뀔 때만 콘솔에 기록 (볼륨/음소거 변화마다 찍히지 않게)
    if (snap.status !== lastLoggedStatus) {
      if (snap.status === 'connected') log(`TV 연결됨: ${tv.config.ip}${tv.config.mac ? ` (${tv.config.mac})` : ''}`);
      else if (snap.status === 'pairing') log('TV 화면에 뜬 연결 요청을 리모컨으로 "예/허용" 해 주세요…');
      else if (snap.status === 'connecting') log(`TV에 연결 시도: ${tv.config.ip}`);
      else if (snap.status === 'disconnected' && snap.lastError) log(`TV 연결 끊김/실패: ${snap.lastError}`);
      lastLoggedStatus = snap.status;
    }
    broadcastState();
  });
  tv.on('save', persist);
  tv.on('notice', (text) => notify(text, 'warn'));

  function scheduleWakeRetries() {
    clearWakeTimers();
    if (!tv.config.ip || !tv.config.clientKey) return;
    let t = 0;
    for (let i = 0; i < 6; i++) {
      t += 5000;
      const timer = setTimeout(() => {
        if (tv.status === 'disconnected') tv.connect(tv.config.ip);
      }, t);
      wakeTimers.push(timer);
    }
  }

  function startScan() {
    if (discovery.scanning) return;
    discovery.scanning = true;
    discovery.devices = [];
    broadcastState();
    const upsert = (dev) => {
      const idx = discovery.devices.findIndex((d) => d.ip === dev.ip);
      const entry = {
        ip: dev.ip,
        name: dev.name || null,
        model: dev.model || null,
        server: dev.server || null,
      };
      if (idx >= 0) discovery.devices[idx] = { ...discovery.devices[idx], ...entry };
      else discovery.devices.push(entry);
      broadcastState();
    };
    ssdpDiscover({ timeout: 3500, onDevice: upsert })
      .then((list) => {
        discovery.devices = list.map((d) => ({ ip: d.ip, name: d.name || null, model: d.model || null, server: d.server || null }));
        log(`TV 검색 완료: ${discovery.devices.length}대 발견`);
      })
      .catch((err) => log('TV 검색 오류:', err.message))
      .finally(() => {
        discovery.scanning = false;
        broadcastState();
      });
  }

  async function handleClientMessage(conn, raw) {
    let msg;
    try {
      msg = JSON.parse(raw);
    } catch {
      return;
    }
    if (!msg || typeof msg !== 'object') return;
    const id = msg.rid; // 브라우저 요청 상관용 id (payload의 id와 충돌하지 않게 rid 사용)
    const reply = (extra = {}) => {
      if (id !== undefined) conn.sendJSON({ type: 'reply', id, ok: true, ...extra });
    };
    const fail = (err, code) => {
      if (id !== undefined) {
        conn.sendJSON({ type: 'reply', id, ok: false, error: String((err && err.message) || err || '오류'), code: code || null });
      }
    };
    const action = msg.action;
    try {
      switch (action) {
        case 'state':
          conn.sendJSON(snapshot());
          reply();
          return;

        case 'ping':
          reply();
          return;

        case 'scan':
          startScan();
          reply();
          return;

        case 'connect': {
          const ip = String(msg.ip || '').trim();
          if (!net.isIPv4(ip)) throw new Error('IP 주소 형식이 올바르지 않아요 (예: 192.168.0.25)');
          const changed = tv.config.ip !== ip;
          if (changed) {
            tv.config.clientKey = null;
            tv.config.mac = null;
            tv.config.name = null;
          }
          if (msg.mac) {
            const mac = normalizeMac(msg.mac);
            if (!mac) throw new Error('MAC 주소 형식이 올바르지 않아요 (예: AA:BB:CC:DD:EE:FF)');
            tv.config.mac = mac;
          }
          if (msg.name) tv.config.name = String(msg.name).slice(0, 80);
          tv.config.ip = ip;
          persist();
          tv.connect(ip);
          reply();
          return;
        }

        case 'disconnect':
          clearWakeTimers();
          tv.disconnect();
          reply();
          return;

        case 'forget':
          clearWakeTimers();
          tv.disconnect();
          tv.config = { ip: null, clientKey: null, mac: null, name: null };
          persist();
          broadcastState();
          reply();
          return;

        case 'setMac': {
          const mac = normalizeMac(msg.mac);
          if (!mac) throw new Error('MAC 주소 형식이 올바르지 않아요 (예: AA:BB:CC:DD:EE:FF)');
          tv.config.mac = mac;
          persist();
          broadcastState();
          reply({ mac });
          return;
        }

        case 'power': {
          if (msg.on === true) {
            if (!tv.config.mac) {
              throw new Error('TV MAC 주소를 몰라서 켤 수 없어요. TV에 한 번 연결하거나 설정에서 MAC 주소를 넣어 주세요');
            }
            if (!tv.config.ip) throw new Error('먼저 TV IP 주소를 설정해 주세요');
            await sendWOL(tv.config.mac);
            log(`WOL 매직 패킷 전송 → ${tv.config.mac}`);
            notify('TV에 전원 신호를 보냈어요. 켜지는 데 10~20초 걸려요', 'info');
            scheduleWakeRetries();
            reply();
            return;
          }
          if (msg.on === false) {
            await tv.turnOff();
            log('TV 전원 끄기 요청');
            reply();
            return;
          }
          throw new Error('power 옵션이 올바르지 않아요');
        }

        case 'volume': {
          const delta = Number(msg.delta) < 0 ? -1 : 1;
          const res = await tv.changeVolume(delta);
          reply(res);
          return;
        }

        case 'mute': {
          const res = typeof msg.mute === 'boolean' ? await tv.setMute(msg.mute) : await tv.toggleMute();
          reply(res);
          return;
        }

        case 'channel': {
          const delta = Number(msg.delta) < 0 ? -1 : 1;
          await tv.channel(delta);
          reply();
          return;
        }

        case 'button': {
          tv.button(msg.name);
          reply();
          return;
        }

        case 'move': {
          const dx = Math.max(-500, Math.min(500, Math.round(Number(msg.dx) || 0)));
          const dy = Math.max(-500, Math.min(500, Math.round(Number(msg.dy) || 0)));
          if (dx === 0 && dy === 0) return;
          tv.move(dx, dy);
          return; // 이동은 응답 없음 (고빈도)
        }

        case 'click': {
          tv.click();
          reply();
          return;
        }

        case 'scroll': {
          const dx = Math.max(-1000, Math.min(1000, Math.round(Number(msg.dx) || 0)));
          const dy = Math.max(-1000, Math.min(1000, Math.round(Number(msg.dy) || 0)));
          if (dx === 0 && dy === 0) return;
          tv.scroll(dx, dy);
          return;
        }

        case 'text': {
          const text = String(msg.text ?? '');
          if (!text) throw new Error('보낼 글자가 없어요');
          if (text.length > 1000) throw new Error('글자가 너무 길어요');
          await tv.insertText(text, msg.replace ? 1 : 0);
          reply();
          return;
        }

        case 'enter': {
          await tv.enterKey();
          reply();
          return;
        }

        case 'delete': {
          const count = Number(msg.count) || 1;
          await tv.deleteChars(count);
          reply();
          return;
        }

        case 'apps': {
          if (msg.refresh || !appsCache.value || Date.now() - appsCache.at > 60000) {
            const apps = await tv.listApps();
            let inputs = [];
            try {
              inputs = await tv.listInputs();
            } catch {}
            appsCache.value = { apps, inputs };
            appsCache.at = Date.now();
          }
          reply({ ...appsCache.value });
          return;
        }

        case 'launch': {
          if (!msg.id) throw new Error('앱 id가 없어요');
          await tv.launch(msg.id);
          reply();
          return;
        }

        case 'input': {
          if (!msg.inputId) throw new Error('입력 id가 없어요');
          await tv.switchInput(msg.inputId);
          reply();
          return;
        }

        case 'toast': {
          await tv.toast(msg.message || '');
          reply();
          return;
        }

        default:
          throw new Error('알 수 없는 요청이에요');
      }
    } catch (err) {
      fail(err);
    }
  }

  // ── HTTP ──
  const server = http.createServer((req, res) => {
    let url;
    try {
      url = new URL(req.url, 'http://localhost');
    } catch {
      res.writeHead(400);
      res.end('Bad Request');
      return;
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405);
      res.end('Method Not Allowed');
      return;
    }
    if (url.pathname === '/api/info') {
      const body = JSON.stringify({ ...snapshot(), wsClients: clients.size });
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(body);
      return;
    }
    if (url.pathname === '/api/qr.svg') {
      const text = url.searchParams.get('text') || snapshot().urls[0] || snapshot().localUrl;
      if (text.length > 120) {
        res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('text too long');
        return;
      }
      try {
        const svg = QR.toSVG(text, { margin: 2, scale: 8 });
        res.writeHead(200, { 'Content-Type': 'image/svg+xml; charset=utf-8', 'Cache-Control': 'no-store' });
        res.end(svg);
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(String(err.message || err));
      }
      return;
    }
    let rel = decodeURIComponent(url.pathname);
    if (rel === '/') rel = '/index.html';
    if (rel === '/favicon.ico') rel = '/icon.svg';
    const filePath = path.normalize(path.join(PUBLIC_DIR, rel));
    if (!filePath.startsWith(PUBLIC_DIR + path.sep) && filePath !== PUBLIC_DIR) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not Found');
        return;
      }
      const type = MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
      const headers = { 'Content-Type': type, 'Cache-Control': 'no-store' };
      res.writeHead(200, headers);
      if (req.method === 'HEAD') res.end();
      else res.end(data);
    });
  });

  server.on('clientError', (err, socket) => {
    try {
      socket.end('HTTP/1.1 400 Bad Request\r\n\r\n');
    } catch {}
  });

  server.on('upgrade', (req, socket, head) => {
    socket.on('error', () => {});
    let url;
    try {
      url = new URL(req.url, 'http://localhost');
    } catch {
      socket.destroy();
      return;
    }
    const key = req.headers['sec-websocket-key'];
    const upgrade = String(req.headers.upgrade || '').toLowerCase();
    if (url.pathname !== '/ws' || !key || upgrade !== 'websocket') {
      try {
        socket.write('HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n');
      } catch {}
      socket.destroy();
      return;
    }
    const accept = crypto.createHash('sha1').update(key + WS_GUID).digest('base64');
    socket.write(
      'HTTP/1.1 101 Switching Protocols\r\n' +
        'Upgrade: websocket\r\n' +
        'Connection: Upgrade\r\n' +
        `Sec-WebSocket-Accept: ${accept}\r\n\r\n`
    );
    const conn = new WSConnection(socket, { pingInterval: 25000 });
    conn.on('error', () => {});
    conn.on('message', (data, isBinary) => {
      if (!isBinary) handleClientMessage(conn, String(data));
    });
    conn.on('close', () => clients.delete(conn));
    clients.add(conn);
    if (head && head.length) conn._onData(head);
    conn.sendJSON(snapshot());
  });

  function start() {
    return new Promise((resolve, reject) => {
      server.once('error', reject);
      server.listen(PORT, '0.0.0.0', () => {
        server.removeListener('error', reject);
        resolve();
      });
    });
  }

  function stop() {
    clearWakeTimers();
    tv.disconnect();
    for (const c of clients) {
      try {
        c.close();
      } catch {}
    }
    clients.clear();
    return new Promise((resolve) => server.close(() => resolve()));
  }

  // 부팅 시 저장된 TV가 있으면 자동 연결
  if (!opts.noAuto && tv.config.ip && tv.config.clientKey && !hasFlag('no-auto')) {
    setTimeout(() => {
      if (tv.status === 'disconnected') tv.connect(tv.config.ip);
    }, 300);
  }

  return { server, tv, clients, start, stop, snapshot, startScan };
}

function printBanner() {
  const urls = lanAddresses().map((a) => `http://${a.ip}:${PORT}/`);
  const local = `http://localhost:${PORT}/`;
  const primary = urls[0] || local;
  const line = '─'.repeat(58);
  console.log('');
  console.log('┌' + line + '┐');
  console.log('│  📺  LG webOS TV 웹 리모컨  v' + VERSION + ' '.repeat(Math.max(0, 26 - VERSION.length)) + '│');
  console.log('└' + line + '┘');
  console.log('');
  console.log('  이 PC에서 열기 :  ' + local);
  console.log('  아이폰에서 열기 :  ' + (urls.length ? urls.join('\n                    ') : '(LAN IP를 찾지 못했어요 — Wi-Fi 연결 확인)'));
  console.log('');
  console.log('  📱 아이폰 카메라로 아래 QR 코드를 찍으면 바로 열려요 (같은 Wi-Fi)');
  console.log('');
  try {
    const qrText = QR.toTerminal(primary, {});
    console.log(qrText.split('\n').map((l) => '  ' + l).join('\n'));
  } catch (err) {
    console.log('  (QR 생성 실패: ' + err.message + ')');
  }
  console.log('');
  console.log('  · 같은 Wi-Fi에 있는 기기에서만 접속할 수 있어요.');
  console.log('  · 종료하려면 이 창에서 Ctrl+C 를 누르면 돼요.');
  console.log('');
}

function main() {
  const app = createRemoteServer({});
  app
    .start()
    .then(() => {
      printBanner();
      if (hasFlag('open')) {
        const url = `http://localhost:${PORT}/`;
        try {
          if (process.platform === 'win32') execFile('cmd', ['/c', 'start', '', url], { windowsHide: true }, () => {});
          else if (process.platform === 'darwin') execFile('open', [url], () => {});
          else execFile('xdg-open', [url], () => {});
        } catch {}
      }
    })
    .catch((err) => {
      if (err && err.code === 'EADDRINUSE') {
        console.error(`\n포트 ${PORT}이(가) 이미 사용 중이에요. 다른 리모컨 서버가 켜져 있는지 확인해 주세요.`);
        console.error(`(다른 포트로 실행하려면: node server.js --port=8766)\n`);
      } else {
        console.error('서버를 시작하지 못했어요:', err);
      }
      process.exit(1);
    });
  const shutdown = () => {
    console.log('\n리모컨 서버를 종료할게요…');
    app.stop().then(() => process.exit(0));
    setTimeout(() => process.exit(0), 800);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

if (require.main === module) main();

module.exports = {
  WSConnection,
  wsConnect,
  TVClient,
  createRemoteServer,
  normalizeMac,
  parseMac,
  parseArpOutput,
  buildMagicPacket,
  sendWOL,
  parseSsdpHeaders,
  ssdpDiscover,
  lanAddresses,
  QR,
  VERSION,
};
