/* =========================================================
   QR 코드 — 외부 CDN 없이 이 파일 안에서 직접 만든다
   바이트 모드 · 버전 1~5 · 오류정정 L
   ========================================================= */
var QRCODE = (function () {
  'use strict';
  var EXP = new Array(512), LOG = new Array(256), i, x = 1;
  for (i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11d; }
  for (i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  function mul(a, b) { return (a === 0 || b === 0) ? 0 : EXP[LOG[a] + LOG[b]]; }
  function genPoly(n) {
    var g = [1], a, b, ng;
    for (a = 0; a < n; a++) {
      ng = [];
      for (b = 0; b <= g.length; b++) ng[b] = 0;
      for (b = 0; b < g.length; b++) { ng[b] ^= g[b]; ng[b + 1] ^= mul(g[b], EXP[a]); }
      g = ng;
    }
    return g;
  }
  function ecc(data, n) {
    var g = genPoly(n), res = [], a, b, f;
    for (a = 0; a < n; a++) res[a] = 0;
    for (a = 0; a < data.length; a++) {
      f = data[a] ^ res[0];
      res.shift(); res.push(0);
      if (f !== 0) for (b = 0; b < n; b++) res[b] ^= mul(g[b + 1], f);
    }
    return res;
  }
  var DATA = [19, 34, 55, 80, 108];
  var ECCN = [7, 10, 15, 20, 26];
  var ALIGN = [[], [6, 18], [6, 22], [6, 26], [6, 30]];

  function utf8Bytes(s) {
    var out = [], j, c;
    s = String(s);
    for (j = 0; j < s.length; j++) {
      c = s.charCodeAt(j);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
      else if (c >= 0xd800 && c <= 0xdbff && j + 1 < s.length) {
        var c2 = s.charCodeAt(++j);
        var cp = 0x10000 + ((c - 0xd800) << 10) + (c2 - 0xdc00);
        out.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 63), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63));
      } else out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    }
    return out;
  }

  function matrix(text) {
    var bytes = utf8Bytes(text), ver = 0, a;
    for (a = 1; a <= 5; a++) if (4 + 8 + bytes.length * 8 <= DATA[a - 1] * 8) { ver = a; break; }
    if (!ver) { ver = 5; bytes = bytes.slice(0, DATA[4] - 2); }
    var capBits = DATA[ver - 1] * 8;
    var bits = [];
    function push(v, n) { for (var b = n - 1; b >= 0; b--) bits.push((v >>> b) & 1); }
    push(4, 4);
    push(bytes.length, 8);
    for (a = 0; a < bytes.length; a++) push(bytes[a], 8);
    var term = Math.min(4, capBits - bits.length);
    push(0, term);
    while (bits.length % 8) bits.push(0);
    var pads = [0xec, 0x11], pi = 0;
    while (bits.length < capBits) push(pads[pi++ % 2], 8);
    var data = [];
    for (a = 0; a < bits.length; a += 8) {
      var v = 0;
      for (var b = 0; b < 8; b++) v = (v << 1) | bits[a + b];
      data.push(v);
    }
    var ec = ecc(data, ECCN[ver - 1]);
    var all = data.concat(ec);

    var size = 17 + ver * 4;
    var m = [], fn = [], r, c;
    for (r = 0; r < size; r++) { m[r] = []; fn[r] = []; for (c = 0; c < size; c++) { m[r][c] = false; fn[r][c] = false; } }
    function set(rr, cc, on) { if (rr >= 0 && rr < size && cc >= 0 && cc < size) { m[rr][cc] = !!on; fn[rr][cc] = true; } }

    var finds = [[0, 0], [0, size - 7], [size - 7, 0]];
    for (a = 0; a < 3; a++) {
      var fr = finds[a][0], fc = finds[a][1];
      for (r = -1; r <= 7; r++) for (c = -1; c <= 7; c++) {
        var on = (r >= 0 && r <= 6 && (c === 0 || c === 6)) ||
          (c >= 0 && c <= 6 && (r === 0 || r === 6)) ||
          (r >= 2 && r <= 4 && c >= 2 && c <= 4);
        set(fr + r, fc + c, on);
      }
    }
    for (a = 8; a < size - 8; a++) { set(6, a, a % 2 === 0); set(a, 6, a % 2 === 0); }
    var pos = ALIGN[ver - 1], pi2, pj;
    for (pi2 = 0; pi2 < pos.length; pi2++) for (pj = 0; pj < pos.length; pj++) {
      var ar = pos[pi2], ac = pos[pj];
      if ((ar <= 8 && ac <= 8) || (ar <= 8 && ac >= size - 9) || (ar >= size - 9 && ac <= 8)) continue;
      for (r = -2; r <= 2; r++) for (c = -2; c <= 2; c++) set(ar + r, ac + c, Math.max(Math.abs(r), Math.abs(c)) !== 1);
    }
    for (a = 0; a <= 8; a++) { if (a === 6) continue; set(a, 8, false); set(8, a, false); }
    for (a = 0; a < 8; a++) { set(size - 1 - a, 8, false); set(8, size - 1 - a, false); }

    var totalBits = all.length * 8, bit = 0, inc = -1, row = size - 1;
    for (var col = size - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (;;) {
        for (c = 0; c < 2; c++) {
          if (!fn[row][col - c]) {
            var dark = false;
            if (bit < totalBits) dark = ((all[bit >> 3] >> (7 - (bit & 7))) & 1) === 1;
            m[row][col - c] = dark;
            bit++;
          }
        }
        row += inc;
        if (row < 0 || row >= size) { row -= inc; inc = -inc; break; }
      }
    }

    function maskAt(k, i2, j2) {
      switch (k) {
        case 0: return (i2 + j2) % 2 === 0;
        case 1: return i2 % 2 === 0;
        case 2: return j2 % 3 === 0;
        case 3: return (i2 + j2) % 3 === 0;
        case 4: return (Math.floor(i2 / 2) + Math.floor(j2 / 3)) % 2 === 0;
        case 5: return ((i2 * j2) % 2) + ((i2 * j2) % 3) === 0;
        case 6: return (((i2 * j2) % 2) + ((i2 * j2) % 3)) % 2 === 0;
        default: return (((i2 + j2) % 2) + ((i2 * j2) % 3)) % 2 === 0;
      }
    }
    function formatBits(mask) {
      var d2 = (1 << 3) | mask, rem = d2, k;
      for (k = 0; k < 10; k++) rem = (rem << 1) ^ (((rem >>> 9) & 1) * 0x537);
      return ((d2 << 10) | rem) ^ 0x5412;
    }
    function applyMask(k) {
      for (var rr = 0; rr < size; rr++) for (var cc = 0; cc < size; cc++) {
        if (!fn[rr][cc] && maskAt(k, rr, cc)) m[rr][cc] = !m[rr][cc];
      }
    }
    function putFormat(k) {
      var f = formatBits(k);
      function gb(n) { return ((f >>> n) & 1) === 1; }
      for (var t = 0; t <= 5; t++) set(t, 8, gb(t));
      set(7, 8, gb(6)); set(8, 8, gb(7)); set(8, 7, gb(8));
      for (t = 9; t < 15; t++) set(8, 14 - t, gb(t));
      for (t = 0; t < 8; t++) set(8, size - 1 - t, gb(t));
      for (t = 8; t < 15; t++) set(size - 15 + t, 8, gb(t));
      set(size - 8, 8, true);
    }
    function penalty() {
      var p = 0, rr, cc, run, prev;
      for (rr = 0; rr < size; rr++) {
        run = 1; prev = m[rr][0];
        for (cc = 1; cc < size; cc++) {
          if (m[rr][cc] === prev) run++;
          else { if (run >= 5) p += 3 + (run - 5); run = 1; prev = m[rr][cc]; }
        }
        if (run >= 5) p += 3 + (run - 5);
      }
      for (cc = 0; cc < size; cc++) {
        run = 1; prev = m[0][cc];
        for (rr = 1; rr < size; rr++) {
          if (m[rr][cc] === prev) run++;
          else { if (run >= 5) p += 3 + (run - 5); run = 1; prev = m[rr][cc]; }
        }
        if (run >= 5) p += 3 + (run - 5);
      }
      for (rr = 0; rr < size - 1; rr++) for (cc = 0; cc < size - 1; cc++) {
        var v = m[rr][cc];
        if (v === m[rr][cc + 1] && v === m[rr + 1][cc] && v === m[rr + 1][cc + 1]) p += 3;
      }
      var dark = 0;
      for (rr = 0; rr < size; rr++) for (cc = 0; cc < size; cc++) if (m[rr][cc]) dark++;
      var pct = dark * 100 / (size * size);
      p += Math.floor(Math.abs(pct - 50) / 5) * 10;
      return p;
    }
    var best = 0, bestP = Infinity, k, base = [], rr2, cc2;
    for (rr2 = 0; rr2 < size; rr2++) { base[rr2] = []; for (cc2 = 0; cc2 < size; cc2++) base[rr2][cc2] = m[rr2][cc2]; }
    for (k = 0; k < 8; k++) {
      for (rr2 = 0; rr2 < size; rr2++) for (cc2 = 0; cc2 < size; cc2++) m[rr2][cc2] = base[rr2][cc2];
      applyMask(k); putFormat(k);
      var pn = penalty();
      if (pn < bestP) { bestP = pn; best = k; }
    }
    for (rr2 = 0; rr2 < size; rr2++) for (cc2 = 0; cc2 < size; cc2++) m[rr2][cc2] = base[rr2][cc2];
    applyMask(best); putFormat(best);
    return m;
  }

  function svg(text, px) {
    var m = matrix(text), n = m.length, quiet = 4, total = n + quiet * 2;
    var d = '', r, c;
    for (r = 0; r < n; r++) for (c = 0; c < n; c++) if (m[r][c]) d += 'M' + (c + quiet) + ' ' + (r + quiet) + 'h1v1h-1z';
    var size = px || 220;
    return '<svg class="qr-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + total + ' ' + total + '" width="' + size + '" height="' + size + '" shape-rendering="crispEdges" role="img" aria-label="초대 QR 코드">' +
      '<rect width="' + total + '" height="' + total + '" fill="#fff"/><path d="' + d + '" fill="#000"/></svg>';
  }
  return { matrix: matrix, svg: svg };
})();
