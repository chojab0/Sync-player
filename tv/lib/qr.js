'use strict';
/**
 * 아주 작은 QR 코드 인코더 (의존성 0)
 * - QR Code Model 2, 바이트 모드, 오류정정 레벨 M
 * - 버전 1~6 (최대 106바이트) → http://192.168.0.10:8765 같은 LAN 주소에 충분
 * 사용법:
 *   const qr = require('./lib/qr.js');
 *   const { size, modules, version } = qr.encode('http://192.168.0.10:8765');
 *   qr.toSVG(text)   → SVG 문자열
 *   qr.toTerminal(text) → 반 블록 문자 + ANSI 색으로 터미널에 찍을 문자열
 */

// [블록 수, 블록당 전체 코드워드 수, 블록당 데이터 코드워드 수]
const RS_BLOCKS_M = {
  1: [[1, 26, 16]],
  2: [[1, 44, 28]],
  3: [[1, 70, 44]],
  4: [[2, 50, 32]],
  5: [[2, 67, 43]],
  6: [[4, 43, 27]],
};
const ALIGN = { 1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30], 6: [6, 34] };
const MAX_VERSION = 6;
const ECC_LEVEL_BITS = 0; // M = 00

// ---------- GF(256) ----------
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(function buildGF() {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
})();

function gfMul(a, b) {
  if (!a || !b) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGenerator(ecLen) {
  let g = [1];
  for (let i = 0; i < ecLen; i++) {
    const next = new Array(g.length + 1).fill(0);
    for (let j = 0; j < g.length; j++) {
      next[j] ^= g[j];
      next[j + 1] ^= gfMul(g[j], GF_EXP[i]);
    }
    g = next;
  }
  return g;
}

function rsEncode(data, ecLen) {
  const gen = rsGenerator(ecLen);
  const res = new Uint8Array(ecLen);
  for (const byte of data) {
    const factor = byte ^ res[0];
    res.copyWithin(0, 1);
    res[ecLen - 1] = 0;
    if (factor) {
      for (let i = 0; i < ecLen; i++) res[i] ^= gfMul(gen[i + 1], factor);
    }
  }
  return res;
}

// ---------- 데이터 코드워드 ----------
function totalDataCodewords(version) {
  return RS_BLOCKS_M[version].reduce((sum, [count, , d]) => sum + count * d, 0);
}

function pickVersion(byteLength) {
  for (let v = 1; v <= MAX_VERSION; v++) {
    const capBits = totalDataCodewords(v) * 8;
    const needBits = 4 + 8 + byteLength * 8;
    if (needBits <= capBits) return v;
  }
  throw new Error('QR 데이터가 너무 길어요 (최대 106바이트)');
}

function buildDataCodewords(bytes, version) {
  const totalData = totalDataCodewords(version);
  const capBits = totalData * 8;
  const bits = [];
  const push = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };
  push(0b0100, 4); // 바이트 모드
  push(bytes.length, 8); // 버전 1~9: 8비트 길이
  for (const b of bytes) push(b, 8);
  for (let i = 0; i < 4 && bits.length < capBits; i++) bits.push(0); // 종료자
  while (bits.length % 8 !== 0) bits.push(0);
  const out = [];
  for (let i = 0; i < bits.length; i += 8) {
    let v = 0;
    for (let j = 0; j < 8; j++) v = (v << 1) | bits[i + j];
    out.push(v);
  }
  const pad = [0xec, 0x11];
  let p = 0;
  while (out.length < totalData) out.push(pad[p++ % 2]);
  return out;
}

function interleave(data, version) {
  const spec = RS_BLOCKS_M[version];
  const blocks = [];
  let pos = 0;
  for (const [count, total, dlen] of spec) {
    for (let i = 0; i < count; i++) {
      const d = data.slice(pos, pos + dlen);
      pos += dlen;
      blocks.push({ d, e: rsEncode(d, total - dlen) });
    }
  }
  const out = [];
  const maxD = Math.max(...blocks.map((b) => b.d.length));
  for (let i = 0; i < maxD; i++) for (const b of blocks) if (i < b.d.length) out.push(b.d[i]);
  const maxE = Math.max(...blocks.map((b) => b.e.length));
  for (let i = 0; i < maxE; i++) for (const b of blocks) if (i < b.e.length) out.push(b.e[i]);
  return out;
}

// ---------- 행렬 ----------
const MASKS = [
  (r, c) => (r + c) % 2 === 0,
  (r) => r % 2 === 0,
  (r, c) => c % 3 === 0,
  (r, c) => (r + c) % 3 === 0,
  (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
  (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
  (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
  (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
];

function makeBaseMatrix(version) {
  const size = version * 4 + 17;
  const m = Array.from({ length: size }, () => new Uint8Array(size));
  const fn = Array.from({ length: size }, () => new Uint8Array(size));
  const set = (r, c, v) => {
    m[r][c] = v ? 1 : 0;
    fn[r][c] = 1;
  };

  const finder = (r0, c0) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = r0 + dr;
        const c = c0 + dc;
        if (r < 0 || c < 0 || r >= size || c >= size) continue;
        let dark = 0;
        if (dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6) {
          const d = Math.min(dr, 6 - dr, dc, 6 - dc);
          dark = d !== 1 ? 1 : 0;
        }
        set(r, c, dark);
      }
    }
  };
  finder(0, 0);
  finder(0, size - 7);
  finder(size - 7, 0);

  // 타이밍 패턴
  for (let i = 8; i <= size - 9; i++) {
    if (!fn[6][i]) set(6, i, i % 2 === 0);
    if (!fn[i][6]) set(i, 6, i % 2 === 0);
  }

  // 얼라인먼트 패턴
  const pos = ALIGN[version];
  for (const r of pos) {
    for (const c of pos) {
      if (fn[r][c]) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const d = Math.max(Math.abs(dr), Math.abs(dc));
          set(r + dr, c + dc, d === 0 || d === 2 ? 1 : 0);
        }
      }
    }
  }

  // 포맷 정보 영역 예약
  for (let i = 0; i <= 8; i++) {
    fn[8][i] = 1;
    fn[i][8] = 1;
  }
  for (let i = size - 8; i < size; i++) {
    fn[8][i] = 1;
    fn[i][8] = 1;
  }
  fn[size - 8][8] = 1; // 항상 검은 모듈

  return { size, m, fn };
}

function placeData(base, codewords, version, maskIdx) {
  const { size, m, fn } = base;
  const bits = [];
  for (const cw of codewords) for (let i = 7; i >= 0; i--) bits.push((cw >>> i) & 1);
  // 남는 비트(remainder bits)는 0
  const mask = MASKS[maskIdx];
  let bi = 0;
  let up = true;
  for (let col = size - 1; col >= 1; col -= 2) {
    if (col === 6) col--;
    for (let i = 0; i < size; i++) {
      const row = up ? size - 1 - i : i;
      for (const c of [col, col - 1]) {
        if (fn[row][c]) continue;
        let bit = bi < bits.length ? bits[bi++] : 0;
        if (mask(row, c)) bit ^= 1;
        m[row][c] = bit;
      }
    }
    up = !up;
  }
}

function drawFormatInfo(base, maskIdx) {
  const { size, m, fn } = base;
  const data = (ECC_LEVEL_BITS << 3) | maskIdx;
  let d = data << 10;
  for (let i = 14; i >= 10; i--) {
    if ((d >>> i) & 1) d ^= 0x537 << (i - 10);
  }
  const fmt = ((data << 10) | d) ^ 0x5412;
  for (let i = 0; i < 15; i++) {
    const bit = (fmt >>> i) & 1;
    let r;
    let c;
    if (i < 6) {
      r = i;
      c = 8;
    } else if (i < 8) {
      r = i + 1;
      c = 8;
    } else {
      r = size - 15 + i;
      c = 8;
    }
    m[r][c] = bit;
    fn[r][c] = 1;
    if (i < 8) {
      r = 8;
      c = size - 1 - i;
    } else if (i === 8) {
      r = 8;
      c = 7;
    } else {
      r = 8;
      c = 15 - i - 1;
    }
    m[r][c] = bit;
    fn[r][c] = 1;
  }
  m[size - 8][8] = 1; // 다크 모듈
}

function penalty(m) {
  const n = m.length;
  let score = 0;
  // 규칙 1: 같은 색 5개 이상 연속
  for (let i = 0; i < n; i++) {
    let runRow = 1;
    let runCol = 1;
    for (let j = 1; j < n; j++) {
      if (m[i][j] === m[i][j - 1]) {
        runRow++;
      } else {
        if (runRow >= 5) score += 3 + (runRow - 5);
        runRow = 1;
      }
      if (m[j][i] === m[j - 1][i]) {
        runCol++;
      } else {
        if (runCol >= 5) score += 3 + (runCol - 5);
        runCol = 1;
      }
    }
    if (runRow >= 5) score += 3 + (runRow - 5);
    if (runCol >= 5) score += 3 + (runCol - 5);
  }
  // 규칙 2: 2x2 같은 색 블록
  for (let r = 0; r < n - 1; r++) {
    for (let c = 0; c < n - 1; c++) {
      const v = m[r][c];
      if (v === m[r][c + 1] && v === m[r + 1][c] && v === m[r + 1][c + 1]) score += 3;
    }
  }
  // 규칙 3: 파인더 유사 패턴
  const p1 = '10111010000';
  const p2 = '00001011101';
  for (let i = 0; i < n; i++) {
    let row = '';
    let col = '';
    for (let j = 0; j < n; j++) {
      row += m[i][j] ? '1' : '0';
      col += m[j][i] ? '1' : '0';
    }
    for (let k = 0; k <= n - 11; k++) {
      const rw = row.slice(k, k + 11);
      const cl = col.slice(k, k + 11);
      if (rw === p1 || rw === p2) score += 40;
      if (cl === p1 || cl === p2) score += 40;
    }
  }
  // 규칙 4: 검은 모듈 비율
  let dark = 0;
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) dark += m[r][c];
  const percent = (dark * 100) / (n * n);
  const k = Math.floor(Math.abs(percent - 50) / 5);
  score += k * 10;
  return score;
}

function encode(text) {
  const bytes = Buffer.from(String(text), 'utf8');
  const version = pickVersion(bytes.length);
  const data = buildDataCodewords(bytes, version);
  const codewords = interleave(data, version);
  let best = null;
  for (let maskIdx = 0; maskIdx < 8; maskIdx++) {
    const base = makeBaseMatrix(version);
    placeData(base, codewords, version, maskIdx);
    drawFormatInfo(base, maskIdx);
    const score = penalty(base.m);
    if (!best || score < best.score) best = { score, maskIdx, base };
  }
  const modules = best.base.m.map((row) => Array.from(row, (v) => v === 1));
  return { size: best.base.size, modules, version, mask: best.maskIdx };
}

function toSVG(text, opts = {}) {
  const { size, modules } = encode(text);
  const margin = opts.margin ?? 2;
  const scale = opts.scale ?? 6;
  const total = (size + margin * 2) * scale;
  const dark = opts.dark || '#111111';
  const light = opts.light || '#ffffff';
  const parts = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (modules[r][c]) parts.push(`M${(c + margin) * scale},${(r + margin) * scale}h${scale}v${scale}h-${scale}z`);
    }
  }
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges">` +
    `<rect width="${total}" height="${total}" fill="${light}"/>` +
    `<path d="${parts.join('')}" fill="${dark}"/>` +
    `</svg>`
  );
}

/**
 * 터미널 출력용: 반 블록 문자 + ANSI 256색(검정/흰색)으로 QR을 그린다.
 * 터미널 테마가 밝든 어둡든 상관없이 올바른 흑백 극성이 나온다.
 */
function toTerminal(text, opts = {}) {
  const { size, modules } = encode(text);
  const margin = 2;
  const n = size + margin * 2;
  const darkAt = (r, c) => (r >= margin && c >= margin && r < margin + size && c < margin + size ? modules[r - margin][c - margin] : false);
  const lines = [];
  const ESC = '\x1b[';
  for (let r = 0; r < n; r += 2) {
    let line = '';
    let curFg = null;
    let curBg = null;
    for (let c = 0; c < n; c++) {
      const topDark = darkAt(r, c);
      const botDark = r + 1 < n ? darkAt(r + 1, c) : false;
      // '▀' 위쪽 절반은 전경색, 아래쪽 절반은 배경색
      const fg = topDark ? 16 : 231;
      const bg = botDark ? 16 : 231;
      if (fg !== curFg || bg !== curBg) {
        line += `${ESC}38;5;${fg};48;5;${bg}m`;
        curFg = fg;
        curBg = bg;
      }
      line += '▀';
    }
    line += `${ESC}0m`;
    lines.push(line);
  }
  return lines.join('\n');
}

module.exports = { encode, toSVG, toTerminal };
