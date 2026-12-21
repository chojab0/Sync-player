import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/** Coarse-pointer / touch devices (iPhone, Android) — used to pick the light GPU presets. */
export const IS_MOBILE_GPU = typeof window !== 'undefined' && typeof navigator !== 'undefined' &&
  (((window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || (navigator.maxTouchPoints || 0) > 0));

/** Merge a list of {geo,x,y,z,rx,ry,rz,sx,sy,sz} into one mesh (cuts static draw calls). */
function mergedMesh(parent, parts, mat) {
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  const p = new THREE.Vector3(), s = new THREE.Vector3();
  const geos = parts.map((it) => {
    const g = it.geo;
    e.set(it.rx || 0, it.ry || 0, it.rz || 0); q.setFromEuler(e);
    p.set(it.x || 0, it.y || 0, it.z || 0); s.set(it.sx || 1, it.sy || 1, it.sz || 1);
    m4.compose(p, q, s); g.applyMatrix4(m4);
    return g;
  });
  const merged = geos.length === 1 ? geos[0] : mergeGeometries(geos, false);
  if (geos.length > 1) for (const g of geos) g.dispose();
  const mesh = new THREE.Mesh(merged, mat);
  parent.add(mesh);
  return mesh;
}

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */
function scaleUV(geom, su, sv) {
  const uv = geom.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv);
  return geom;
}
function quad(w, h, tileW = 1, tileH = 1) {
  const g = new THREE.PlaneGeometry(w, h);
  return scaleUV(g, w / tileW, h / tileH);
}
function boxGeo(w, h, d, tile = 1) {
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) {
    const [su, sv] = dims[f];
    for (let k = 0; k < 4; k++) {
      const i = f * 4 + k;
      uv.setXY(i, uv.getX(i) * su / tile, uv.getY(i) * sv / tile);
    }
  }
  return g;
}

export function makeCanvasTexture(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  // non-power-of-two canvases: skip mipmaps (some GPUs / software renderers collapse them to a flat colour)
  const isPOT = (n) => (n & (n - 1)) === 0;
  if (!isPOT(w) || !isPOT(h)) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; }
  return t;
}

const FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic","Hiragino Sans",sans-serif';

function rng(seed) {
  let a = seed | 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ------------------------------------------------------------------ */
/* canvas textures                                                     */
/* ------------------------------------------------------------------ */
function exitSignTex(num, mode) {
  const green = mode === 'green';
  const main = green ? '#3dff8a' : '#ff3b30';
  const bg = green ? '#04140b' : '#1c0505';
  return makeCanvasTexture(512, 160, (ctx, w, h) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = main; ctx.fillRect(0, 0, w, 10); ctx.fillRect(0, h - 10, w, 10);
    ctx.beginPath(); ctx.arc(84, 80, 52, 0, 6.3);
    ctx.fillStyle = main; ctx.fill();
    ctx.fillStyle = bg; ctx.font = `900 66px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(num), 84, 84);
    ctx.fillStyle = main; ctx.textAlign = 'left';
    ctx.font = `900 50px ${FONT}`;
    ctx.fillText(mode === 'red' ? '出口 封鎖' : '出口  EXIT', 158, 56);
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 42px ${FONT}`;
    ctx.fillText(mode === 'red' ? `${num}번 출구 봉쇄` : `${num}번 출구`, 158, 112);
  });
}

function stationSignTex() {
  return makeCanvasTexture(1024, 220, (ctx, w, h) => {
    ctx.fillStyle = '#0c1630'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1fa85c'; ctx.fillRect(0, h - 44, w, 22);
    ctx.fillStyle = '#ffd54a'; ctx.fillRect(0, h - 22, w, 8);
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = `900 78px ${FONT}`;
    ctx.fillText('아오바역', 48, 86);
    ctx.font = `700 44px ${FONT}`; ctx.fillStyle = '#dfe8ff';
    ctx.fillText('青葉駅  AOBA STATION', 420, 78);
    ctx.font = `600 32px ${FONT}`; ctx.fillStyle = '#9fb4d8';
    ctx.fillText('M-12  ·  SUBWAY LINE', 48, 152);
  });
}

function dirSignTex(kor, jp) {
  return makeCanvasTexture(1024, 150, (ctx, w, h) => {
    ctx.fillStyle = '#101418'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#2c343c'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.fillStyle = '#f5f5f0'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `800 54px ${FONT}`; ctx.fillText(kor, w / 2, 56);
    ctx.fillStyle = '#a9c7e8'; ctx.font = `600 34px ${FONT}`; ctx.fillText(jp, w / 2, 112);
  });
}

function clockTex() {
  return makeCanvasTexture(256, 256, (ctx, w) => {
    ctx.clearRect(0, 0, w, w);
    ctx.beginPath(); ctx.arc(128, 128, 120, 0, 6.3); ctx.fillStyle = '#e9e7df'; ctx.fill();
    ctx.lineWidth = 10; ctx.strokeStyle = '#15181c'; ctx.stroke();
    ctx.fillStyle = '#15181c';
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2;
      ctx.beginPath(); ctx.arc(128 + Math.sin(a) * 98, 128 - Math.cos(a) * 98, i % 3 === 0 ? 8 : 4, 0, 6.3); ctx.fill();
    }
    const drawHand = (angle, len, wid) => {
      ctx.save(); ctx.translate(128, 128); ctx.rotate(angle);
      ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(0, -len); ctx.lineWidth = wid; ctx.lineCap = 'round'; ctx.strokeStyle = '#15181c'; ctx.stroke(); ctx.restore();
    };
    drawHand((0.28 / 12) * Math.PI * 2, 58, 10);
    drawHand((17 / 60) * Math.PI * 2, 88, 6);
    ctx.beginPath(); ctx.arc(128, 128, 9, 0, 6.3); ctx.fillStyle = '#b32020'; ctx.fill();
  });
}

function glowTex(color) {
  return makeCanvasTexture(128, 128, (ctx, w) => {
    const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
    g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, w);
  });
}

function hazardTex() {
  const t = makeCanvasTexture(256, 64, (ctx, w, h) => {
    ctx.fillStyle = '#16140c'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d9b21c';
    for (let x = -64; x < w + 64; x += 48) {
      ctx.beginPath(); ctx.moveTo(x, h); ctx.lineTo(x + 24, h); ctx.lineTo(x + 24 + 32, 0); ctx.lineTo(x + 32, 0); ctx.closePath(); ctx.fill();
    }
    // wear
    for (let i = 0; i < 160; i++) {
      ctx.fillStyle = `rgba(10,10,8,${0.15 + Math.random() * 0.35})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 6, 1 + Math.random() * 3);
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/* Tunnel view seen through the train windows while the car is moving. */
function tunnelTex() {
  const r = rng(20040817);
  const t = makeCanvasTexture(1024, 256, (ctx, w, h) => {
    // deep tunnel gradient
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#070a0f'); g.addColorStop(0.5, '#10161d'); g.addColorStop(1, '#05070a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    // soft concrete pillars whipping past (4 per tile, blurred)
    for (let i = 0; i < 4; i++) {
      const x = i * 256 + 52;
      const pg = ctx.createLinearGradient(x - 40, 0, x + 70, 0);
      pg.addColorStop(0, 'rgba(60,68,78,0)'); pg.addColorStop(0.5, 'rgba(105,116,128,0.55)'); pg.addColorStop(1, 'rgba(30,36,44,0)');
      ctx.fillStyle = pg; ctx.fillRect(x - 40, 0, 110, h);
      ctx.fillStyle = 'rgba(170,184,196,0.28)'; ctx.fillRect(x + 4, 20, 4, h - 40);
    }
    // cable runs along the ceiling
    for (let k = 0; k < 5; k++) {
      ctx.fillStyle = `rgba(${70 + k * 16},${78 + k * 16},${86 + k * 16},0.65)`;
      ctx.fillRect(0, 14 + k * 8, w, 2 + (k % 2));
    }
    // horizontal speed streaks filling the texture
    for (let i = 0; i < 90; i++) {
      const y = 24 + r() * (h - 60);
      const len = 90 + r() * 260, x = r() * w;
      const a = 0.04 + r() * 0.12;
      const gr = ctx.createLinearGradient(x, 0, x + len, 0);
      gr.addColorStop(0, 'rgba(190,205,220,0)'); gr.addColorStop(0.7, `rgba(190,205,220,${a})`); gr.addColorStop(1, 'rgba(190,205,220,0)');
      ctx.fillStyle = gr; ctx.fillRect(x, y, len, 1 + r() * 2);
    }
    // streaking lights — the classic "휙휙" passing lamps
    const drawLight = (x, y, len, hgt, col, alpha) => {
      for (const ox of [0, -w, w]) {
        const lg = ctx.createLinearGradient(x + ox - len, 0, x + ox + len * 0.35, 0);
        lg.addColorStop(0, 'rgba(0,0,0,0)'); lg.addColorStop(0.78, col.replace('A', String(alpha))); lg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = lg; ctx.fillRect(x + ox - len, y, len * 1.35, hgt);
        const rg = ctx.createRadialGradient(x + ox, y + hgt / 2, 1, x + ox, y + hgt / 2, hgt * 5);
        rg.addColorStop(0, col.replace('A', String(alpha))); rg.addColorStop(0.4, col.replace('A', String(alpha * 0.45))); rg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = rg; ctx.fillRect(x + ox - hgt * 5, y + hgt / 2 - hgt * 5, hgt * 10, hgt * 10);
      }
    };
    for (let i = 0; i < 9; i++) {
      drawLight(Math.floor(r() * w), 20 + r() * 56, 110 + r() * 150, 7 + r() * 8, r() > 0.35 ? 'rgba(205,224,242,A)' : 'rgba(255,214,150,A)', 0.95);
    }
    for (let i = 0; i < 4; i++) drawLight(Math.floor(r() * w), 150 + r() * 44, 70 + r() * 80, 8, 'rgba(255,186,120,A)', 0.55);
    // a red signal lamp
    drawLight(420, 68, 130, 12, 'rgba(255,70,50,A)', 1.0);
    // rail glint at the bottom
    const rail = ctx.createLinearGradient(0, 0, w, 0);
    rail.addColorStop(0, 'rgba(150,160,170,0.08)'); rail.addColorStop(0.5, 'rgba(205,216,228,0.6)'); rail.addColorStop(1, 'rgba(150,160,170,0.08)');
    ctx.fillStyle = rail; ctx.fillRect(0, 220, w, 3);
    ctx.fillStyle = 'rgba(140,150,162,0.28)'; ctx.fillRect(0, 238, w, 4);
  });
  t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

/* Japanese drink can labels (side wrap) */
const CAN_DEFS = [
  { name: 'COLA', c1: '#c81f1f', c2: '#f4f4f0', fg: '#ffffff' },
  { name: 'METRIC', c1: '#e9e4d2', c2: '#b32020', fg: '#1c1c1c' },
  { name: '緑茶', c1: '#2f7a3c', c2: '#d6e9b8', fg: '#f4f4e6' },
  { name: 'COFFEE', c1: '#2a1a12', c2: '#c9a15a', fg: '#f4e2b8' },
  { name: 'AQUA', c1: '#1f6fc8', c2: '#d9f0ff', fg: '#ffffff' },
  { name: 'ENERGY', c1: '#c8b21c', c2: '#191919', fg: '#ffffff' },
  { name: 'ORANGE', c1: '#e07a1a', c2: '#ffe7b8', fg: '#ffffff' },
  { name: 'CIDER', c1: '#1f9a8a', c2: '#eaf6f0', fg: '#ffffff' },
];
function canLabelTex(i) {
  const d = CAN_DEFS[i % CAN_DEFS.length];
  return makeCanvasTexture(128, 128, (ctx, w, h) => {
    ctx.fillStyle = d.c1; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = d.c2; ctx.fillRect(0, 14, w, 12); ctx.fillRect(0, h - 22, w, 10);
    // aluminium top / bottom rims
    ctx.fillStyle = '#c4c8cc'; ctx.fillRect(0, 0, w, 12); ctx.fillRect(0, h - 12, w, 12);
    ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(0, 11, w, 2); ctx.fillRect(0, h - 14, w, 2);
    ctx.fillStyle = d.c1; ctx.fillRect(w * 0.42, 18, w * 0.16, h - 40);
    ctx.fillStyle = d.fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `900 ${d.name.length > 5 ? 19 : 25}px ${FONT}`;
    ctx.save(); ctx.translate(w / 2, h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(d.name, 0, 0); ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(10, 12, 9, h - 24);
    ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(w - 16, 12, 16, h - 24);
  });
}

/* unique CCTV monitor views for the station office */
function cctvTex(camId, title, figure) {
  const r = rng(900 + camId * 77);
  return makeCanvasTexture(256, 200, (ctx, w, h) => {
    ctx.fillStyle = '#0a161c'; ctx.fillRect(0, 0, w, h);
    // perspective corridor
    const vx = w * (0.38 + r() * 0.24), vy = h * 0.48;
    ctx.fillStyle = '#1a2c34'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w, 0); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#263e46'; ctx.beginPath(); ctx.moveTo(0, h * 0.08); ctx.lineTo(vx - 26, vy - 16); ctx.lineTo(vx + 26, vy - 16); ctx.lineTo(w, h * 0.08); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#16272e'; ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(w, h); ctx.lineTo(vx + 26, vy + 22); ctx.lineTo(vx - 26, vy + 22); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#33505a'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(vx - 26, vy - 16); ctx.lineTo(vx - 26, vy + 22); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#20353d'; ctx.beginPath(); ctx.moveTo(w, 0); ctx.lineTo(vx + 26, vy - 16); ctx.lineTo(vx + 26, vy + 22); ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
    // far light & floor reflection
    ctx.fillStyle = '#e8f2ee'; ctx.fillRect(vx - 18, vy - 14, 36, 11);
    ctx.fillStyle = 'rgba(210,232,232,0.35)'; ctx.fillRect(vx - 30, vy - 1, 60, 24);
    ctx.strokeStyle = 'rgba(170,205,205,0.25)'; ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath(); ctx.moveTo(vx - 26 - i * 8, vy + 22 + i * 22); ctx.lineTo(vx + 26 + i * 8, vy + 22 + i * 22); ctx.stroke();
    }
    if (figure) {
      ctx.fillStyle = 'rgba(232,236,228,0.92)';
      ctx.beginPath(); ctx.ellipse(vx + 4, vy + 16, 8, 18, 0, 0, 6.3); ctx.fill();
      ctx.beginPath(); ctx.arc(vx + 4, vy, 6, 0, 6.3); ctx.fill();
      ctx.fillStyle = 'rgba(255,70,50,0.9)'; ctx.beginPath(); ctx.arc(vx + 2, vy - 1, 1.6, 0, 6.3); ctx.fill(); ctx.beginPath(); ctx.arc(vx + 6, vy - 1, 1.6, 0, 6.3); ctx.fill();
    }
    for (let y = 0; y < h; y += 3) { ctx.fillStyle = 'rgba(0,0,0,0.16)'; ctx.fillRect(0, y, w, 1); }
    for (let i = 0; i < 300; i++) { ctx.fillStyle = `rgba(210,240,240,${r() * 0.1})`; ctx.fillRect(r() * w, r() * h, 2, 1); }
    // OSD
    ctx.fillStyle = '#e4f2f2'; ctx.font = '700 13px monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.fillText(`CAM 0${camId} ${title}`, 8, 6);
    ctx.textAlign = 'right'; ctx.fillStyle = '#cfe2e4';
    ctx.fillText('00:17:0' + (camId % 9), w - 8, 6);
    ctx.fillStyle = '#ff6150'; ctx.beginPath(); ctx.arc(10, h - 11, 4, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#e4f2f2'; ctx.textAlign = 'left'; ctx.font = '700 11px monospace';
    ctx.fillText('REC', 18, h - 17);
    ctx.strokeStyle = 'rgba(190,225,230,0.5)'; ctx.lineWidth = 2; ctx.strokeRect(1, 1, w - 2, h - 2);
  });
}

function routeMapTex() {
  const r = rng(1200);
  return makeCanvasTexture(1024, 512, (ctx, w, h) => {
    ctx.fillStyle = '#eceae2'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#0f1a2c'; ctx.fillRect(0, 0, w, 84);
    ctx.fillStyle = '#ffffff'; ctx.font = `900 40px ${FONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText('노선도  ROUTE MAP', 28, 44);
    ctx.font = `700 22px ${FONT}`; ctx.fillStyle = '#9fc0e8';
    ctx.fillText('아오바 시영 지하철  ·  AOBA MUNICIPAL SUBWAY', 400, 46);
    const lines = [
      { col: '#1f9a5c', pts: [[70, 150], [250, 150], [330, 230], [560, 230], [650, 310], [940, 310]] },
      { col: '#c83030', pts: [[90, 400], [220, 400], [300, 320], [520, 320], [600, 230], [860, 230], [940, 150]] },
      { col: '#2860c8', pts: [[88, 250], [330, 250], [420, 170], [700, 170], [780, 250], [950, 250]] },
      { col: '#d3901c', pts: [[160, 460], [330, 460], [420, 370], [640, 370], [720, 430], [930, 430]] },
    ];
    for (const ln of lines) {
      ctx.strokeStyle = ln.col; ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.beginPath(); ln.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
      for (const [x, y] of ln.pts) {
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x, y, 9, 0, 6.3); ctx.fill();
        ctx.strokeStyle = ln.col; ctx.lineWidth = 4; ctx.stroke();
        ctx.fillStyle = '#1b1b1b'; ctx.font = `600 15px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText(['아오바', '미도리', '사쿠라', '니시', '히가시', '키타', '미나미', '추오'][Math.floor(r() * 8)], x, y - 18);
      }
    }
    ctx.fillStyle = '#c83030'; ctx.beginPath(); ctx.arc(560, 230, 17, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#191919'; ctx.font = `900 24px ${FONT}`; ctx.textAlign = 'left';
    ctx.fillText('← 현재 위치  아오바역 (Aoba)', 590, 262);
    ctx.strokeStyle = '#b9b6ac'; ctx.lineWidth = 3; ctx.strokeRect(8, 8, w - 16, h - 16);
  });
}

function ticketFrontTex(i) {
  const names = ['きっぷ 券売機', '定期券 うりば', 'チャージ Charges'];
  return makeCanvasTexture(256, 384, (ctx, w, h) => {
    ctx.fillStyle = i === 1 ? '#1c2b48' : '#1a2a3a'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#0b1622'; ctx.fillRect(18, 20, w - 36, 150);
    ctx.fillStyle = '#79c8e8'; ctx.font = `800 20px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.fillText(names[i], w / 2, 30);
    // mini map on screen
    for (let k = 0; k < 4; k++) {
      ctx.strokeStyle = ['#3dff8a', '#ff8a5a', '#5aa8ff', '#ffd24a'][k]; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(32, 78 + k * 18); ctx.lineTo(w - 32, 64 + k * 22); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(18, 20, w - 36, 60);
    // fare buttons
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      ctx.fillStyle = '#26405c'; ctx.fillRect(20 + c * 76, 188 + r * 44, 64, 34);
      ctx.fillStyle = '#cfe3f2'; ctx.font = `700 16px Consolas,monospace`; ctx.textAlign = 'center';
      ctx.fillText(['¥130', '¥210', '¥320', '¥160', '¥260', '¥380', '¥200', '¥300', '¥450'][r * 3 + c], 52 + c * 76, 198 + r * 44);
    }
    ctx.fillStyle = '#0a0f16'; ctx.fillRect(26, 336, 86, 26);
    ctx.fillStyle = '#ff9a4a'; ctx.font = '700 16px Consolas,monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('¥ 000', 69, 350);
    ctx.fillStyle = '#9aa3ad'; ctx.fillRect(178, 330, 48, 8); ctx.fillStyle = '#111'; ctx.fillRect(180, 340, 44, 4);
    ctx.strokeStyle = 'rgba(180,220,240,0.35)'; ctx.lineWidth = 2; ctx.strokeRect(6, 6, w - 12, h - 12);
  });
}

function shutterSignTex(main, sub, accent) {
  return makeCanvasTexture(512, 128, (ctx, w, h) => {
    ctx.fillStyle = '#15171a'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = accent || '#6b7a84'; ctx.lineWidth = 5; ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#e8e6de'; ctx.font = `900 50px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(main, w / 2, 46);
    ctx.fillStyle = accent || '#9fb0ba'; ctx.font = `600 26px ${FONT}`;
    ctx.fillText(sub, w / 2, 98);
  });
}

function graffitiTex() {
  return makeCanvasTexture(512, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(228,226,214,0.72)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.font = `900 92px ${FONT}`; ctx.fillStyle = 'rgba(228,226,214,0.72)';
    ctx.save(); ctx.translate(52, 130); ctx.rotate(-0.1); ctx.fillText('帰れ', 0, 0); ctx.restore();
    ctx.font = `900 52px ${FONT}`; ctx.save(); ctx.translate(232, 196); ctx.rotate(-0.06); ctx.fillText('HELP ME', 0, 0); ctx.restore();
    // arrow + tally marks
    ctx.beginPath(); ctx.moveTo(390, 66); ctx.lineTo(462, 96); ctx.lineTo(394, 122); ctx.stroke();
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(60 + i * 24, 188); ctx.lineTo(70 + i * 24, 232); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(46, 218); ctx.lineTo(190, 198); ctx.stroke();
    // smear
    ctx.fillStyle = 'rgba(140,20,16,0.35)';
    for (let i = 0; i < 7; i++) ctx.fillRect(250 + i * 16, 128 + i * 9, 6, 70 - i * 7);
  });
}

function wetFloorSignTex() {
  return makeCanvasTexture(256, 384, (ctx, w, h) => {
    ctx.fillStyle = '#d8b21c'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#17150d'; ctx.fillRect(0, 0, w, 62);
    ctx.fillStyle = '#d8b21c'; ctx.font = `900 32px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('CAUTION', w / 2, 32);
    // slip pictogram
    ctx.strokeStyle = '#17150d'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(140, 122, 17, 0, 6.3); ctx.fillStyle = '#17150d'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(134, 146); ctx.lineTo(112, 208); ctx.lineTo(150, 236); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(130, 164); ctx.lineTo(182, 168); ctx.moveTo(126, 176); ctx.lineTo(78, 196); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(112, 210); ctx.lineTo(72, 252); ctx.stroke();
    ctx.fillStyle = '#17150d'; ctx.font = `900 44px ${FONT}`; ctx.fillText('足元注意', w / 2, 302);
    ctx.font = `700 22px ${FONT}`; ctx.fillText('WET FLOOR · 미끄럼 주의', w / 2, 344);
  });
}

function timetableTex() {
  return makeCanvasTexture(512, 384, (ctx, w, h) => {
    ctx.fillStyle = '#e9e7df'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#172230'; ctx.fillRect(0, 0, w, 60);
    ctx.fillStyle = '#ffffff'; ctx.font = `800 26px ${FONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText('時刻表  TIMETABLE · 아오바역', 18, 31);
    ctx.fillStyle = '#1f9a5c'; ctx.fillRect(0, 60, w, 6);
    const rows = ['17', '18', '19', '20', '21', '22', '23', '00'];
    for (let i = 0; i < rows.length; i++) {
      const y = 92 + i * 32;
      ctx.fillStyle = i === 7 ? '#a02a22' : '#333a42';
      ctx.font = '700 20px monospace'; ctx.textAlign = 'left'; ctx.fillText(rows[i], 20, y);
      ctx.fillStyle = i === 7 ? '#a02a22' : '#3c444c';
      ctx.font = '600 17px monospace';
      ctx.fillText(i === 7 ? '17' : ['06 19 31 44 52', '04 18 29 41 55', '03 17 28 39 51', '05 20 34 47 58', '06 21 36 49 57', '02 16 30 45 54', '01 15 28 43 56'][i], 70, y);
      ctx.fillStyle = 'rgba(60,70,80,0.25)'; ctx.fillRect(16, y + 17, w - 32, 1);
    }
    ctx.fillStyle = '#a02a22'; ctx.font = `800 19px ${FONT}`; ctx.textAlign = 'left';
    ctx.fillText('※ 00:17 최종 열차 — 이후 운행 없음', 18, h - 22);
  });
}

/* ------------------------------------------------------------------ */
/* custom reflector shaders                                            */
/* ------------------------------------------------------------------ */
const WET_FLOOR_SHADER = {
  name: 'WetFloorShader',
  uniforms: {
    color: { value: null },
    tDiffuse: { value: null },
    textureMatrix: { value: null },
    uTime: { value: 0 },
    uTileUv: { value: new THREE.Vector2(25, 28 / 2.4) },
  },
  vertexShader: /* glsl */`
    uniform mat4 textureMatrix;
    varying vec4 vUv;
    varying vec2 vPlaneUv;
    varying vec3 vWorld;
    void main() {
      vUv = textureMatrix * vec4(position, 1.0);
      vPlaneUv = uv;
      vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: /* glsl */`
    precision highp float;
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    uniform float uTime;
    varying vec4 vUv;
    varying vec2 vPlaneUv;
    varying vec3 vWorld;

    float hash(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 34.7); return fract(p.x * p.y); }
    float vnoise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    float fbm(vec2 p) {
      float s = 0.0, a = 0.5;
      for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 11.7; a *= 0.5; }
      return s;
    }

    void main() {
      vec2 wp = vWorld.xz;
      // puddle mask — large damp patches + fine wet film
      float big = fbm(wp * 0.13 + vec2(3.1, 7.3));
      float wet = smoothstep(0.38, 0.66, big);
      float film = 0.35 + 0.25 * vnoise(wp * 0.9);
      float wetness = clamp(wet + film * 0.5, 0.0, 1.0);

      // reflection with subtle ripple distortion (stronger inside puddles)
      vec2 ruv = vUv.xy / vUv.w;
      float rip = (0.0012 + 0.0022 * wetness);
      ruv.x += (sin(wp.y * 2.1 + uTime * 0.8) + sin(wp.x * 1.3 - uTime * 0.5)) * rip;
      ruv.y += (cos(wp.x * 1.8 + uTime * 0.6) + sin((wp.x + wp.y) * 1.1 + uTime * 0.4)) * rip * 0.8;
      vec3 refl = texture2D(tDiffuse, clamp(ruv, 0.002, 0.998)).rgb;

      // dark wet concrete base so the floor never reads as a pure mirror
      vec3 base = vec3(0.035, 0.040, 0.046) * (0.65 + 0.35 * vnoise(wp * 2.2));
      // reflection strength: puddles mirror strongly, damp film softly
      float k = mix(0.16, 0.78, wet) * (0.55 + 0.45 * wetness);
      vec3 col = base + refl * color * k;

      // faint fluorescent shimmer band across the puddles
      float shimmer = smoothstep(0.72, 0.98, wet) * 0.05 * (0.5 + 0.5 * sin(wp.x * 3.0 + uTime * 1.3));
      col += vec3(0.7, 0.78, 0.85) * shimmer;

      gl_FragColor = vec4(col, 1.0);
    }`,
};

const MIRROR_SHADER = {
  name: 'DirtyMirrorShader',
  uniforms: {
    color: { value: null },
    tDiffuse: { value: null },
    textureMatrix: { value: null },
    uTime: { value: 0 },
  },
  vertexShader: /* glsl */`
    uniform mat4 textureMatrix;
    varying vec4 vUv;
    varying vec2 vPlaneUv;
    void main() {
      vUv = textureMatrix * vec4(position, 1.0);
      vPlaneUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: /* glsl */`
    precision highp float;
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    uniform float uTime;
    varying vec4 vUv;
    varying vec2 vPlaneUv;
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    void main() {
      vec2 uv = vUv.xy / vUv.w;
      uv.x += sin(uv.y * 90.0 + uTime * 0.7) * 0.0005;
      uv.y += sin(uv.x * 70.0 - uTime * 0.5) * 0.0004;
      vec3 refl = texture2D(tDiffuse, clamp(uv, 0.002, 0.998)).rgb;
      vec3 col = refl * color * 1.18;
      // water spots & grime
      float spots = hash(floor(vPlaneUv * vec2(130.0, 58.0))) * 0.55 + hash(floor(vPlaneUv * vec2(26.0, 12.0))) * 0.45;
      float grime = smoothstep(0.66, 0.94, spots);
      col = mix(col, col * 0.6 + vec3(0.012), grime * 0.22);
      // darker, stained edges
      float ex = smoothstep(0.0, 0.05, vPlaneUv.x) * smoothstep(0.0, 0.05, 1.0 - vPlaneUv.x);
      float ey = smoothstep(0.0, 0.10, vPlaneUv.y) * smoothstep(0.0, 0.10, 1.0 - vPlaneUv.y);
      col *= mix(0.72, 1.0, ex * ey);
      gl_FragColor = vec4(col, 1.0);
    }`,
};

/* ------------------------------------------------------------------ */
/* main world builder                                                  */
/* ------------------------------------------------------------------ */
export function buildWorld(scene, bank, trainGltf, envTex) {
  const world = {
    colliders: [],
    lamps: [],
    vending: [],
    exits: [],
    waypoints: [],
    graph: [],
    phoneBooths: [],
    hideSpots: [],
    gatedLights: [],
    restroom: { minX: -29.9, maxX: -21.2, minZ: 30.2, maxZ: 43.0 },
    mirror: null,
    wetFloor: null,
    tunnel: null,
    trainDoor: null,
    doorCollider: null,
    stationSignMat: null,
    proxy: null,
    monitorMats: [],
    exitPortalMats: [],
  };

  const addCollider = (minX, maxX, minY, maxY, minZ, maxZ, tag) => {
    const c = { minX, maxX, minY, maxY, minZ, maxZ, enabled: true, tag: tag || '' };
    world.colliders.push(c);
    return c;
  };

  /* ---------------- materials ---------------- */
  const pbr = (name, o = {}) => {
    const mat = new THREE.MeshStandardMaterial({
      map: bank.tex[name].diff, normalMap: bank.tex[name].nor, roughnessMap: bank.tex[name].rough,
      color: o.color !== undefined ? o.color : 0xffffff,
      roughness: o.roughness !== undefined ? o.roughness : 1.0,
      metalness: o.metalness !== undefined ? o.metalness : 0.04,
      normalScale: new THREE.Vector2(o.normalScale || 1, o.normalScale || 1),
      side: o.side !== undefined ? o.side : THREE.FrontSide,
    });
    if (o.env && envTex) { mat.envMap = envTex; mat.envMapIntensity = o.env; }
    return mat;
  };
  const M = {
    floorConcourse: pbr('concourse_floor', { color: 0xb9b8b2, roughness: 0.9 }),
    floorPlatform: pbr('platform_wall', { color: 0x9c9b96, roughness: 0.62, metalness: 0.18, normalScale: 1.2 }),
    wallWhite: pbr('wall_white_tiles', { color: 0xc9c6be, roughness: 0.72 }),
    wallWainscot: pbr('restroom_tiles', { color: 0x4e555c, roughness: 0.55, metalness: 0.1 }),
    restroomTile: pbr('restroom_tiles', { color: 0x9aa0a4, roughness: 0.6 }),
    tactile: pbr('tactile_tiles', { color: 0xf2c236, roughness: 0.8 }),
    ceiling: pbr('ceiling', { color: 0x8f8d88, roughness: 1.0 }),
    ceilingDark: pbr('ceiling', { color: 0x4a4c4e, roughness: 1.0 }),
    concrete: pbr('concrete_wall', { color: 0x8a8984, roughness: 1.0 }),
    concreteDark: pbr('concrete_wall', { color: 0x3f4040, roughness: 1.0 }),
    metal: pbr('metal_plate', { color: 0xa2a8ad, roughness: 0.42, metalness: 0.86, env: 0.9 }),
    metalDark: pbr('metal_plate', { color: 0x33383d, roughness: 0.46, metalness: 0.78, env: 0.7 }),
    metalGreen: pbr('metal_plate', { color: 0x2c8460, roughness: 0.45, metalness: 0.6, env: 0.7 }),
    rust: pbr('rust_metal', { color: 0x8e7a66, roughness: 0.95, metalness: 0.3 }),
    rustDark: pbr('rust_metal', { color: 0x54463a, roughness: 0.95, metalness: 0.3 }),
    shutter: pbr('shutter', { color: 0x8c9296, roughness: 0.5, metalness: 0.6, env: 0.6 }),
    shutterRust: pbr('shutter', { color: 0x7a5c48, roughness: 0.8, metalness: 0.35 }),
    seat: pbr('moquette', { color: 0x2b7a5c, roughness: 0.96, metalness: 0.0, normalScale: 1.7 }),
    seatRed: pbr('moquette', { color: 0x9a3a3c, roughness: 0.96, metalness: 0.0, normalScale: 1.7 }),
    moquette: pbr('moquette', { color: 0x2a6e58, roughness: 0.96, metalness: 0.0, normalScale: 1.8 }),
    moquetteRed: pbr('moquette', { color: 0x8f3438, roughness: 0.96, metalness: 0.0, normalScale: 1.8 }),
    tunnelWet: pbr('tunnel_wet', { color: 0x9aa69e, roughness: 0.62, metalness: 0.14, normalScale: 1.35 }),
    pillarMetal: pbr('metal_plate', { color: 0x9aa2a8, roughness: 0.30, metalness: 0.90, env: 0.95, normalScale: 0.7 }),
    trainBody: pbr('metal_plate', { color: 0xc7cdd2, roughness: 0.30, metalness: 0.88, env: 0.95 }),
    trainFloor: new THREE.MeshStandardMaterial({ color: 0x23272b, roughness: 0.45, metalness: 0.25 }),
    trainCeil: new THREE.MeshStandardMaterial({ color: 0xcbcdd0, roughness: 0.7, metalness: 0.05 }),
    trainPanel: new THREE.MeshStandardMaterial({ color: 0x9a9ea3, roughness: 0.55, metalness: 0.15 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x060708, roughness: 1 }),
    glass: new THREE.MeshStandardMaterial({ color: 0xa8d2dc, transparent: true, opacity: 0.13, roughness: 0.05, metalness: 0.2, side: THREE.DoubleSide, depthWrite: false }),
    trainGlass: new THREE.MeshStandardMaterial({ color: 0x0c1a26, roughness: 0.15, metalness: 0.5, emissive: 0x0a1520, emissiveIntensity: 0.6 }),
    white: new THREE.MeshStandardMaterial({ color: 0xdcddd8, roughness: 0.45, metalness: 0.05 }),
    yellowLine: new THREE.MeshStandardMaterial({ color: 0xd8a91c, roughness: 0.8 }),
    ceramic: new THREE.MeshStandardMaterial({ color: 0xe4e4e2, roughness: 0.2, metalness: 0.02 }),
    redPaint: new THREE.MeshStandardMaterial({ color: 0xa3221e, roughness: 0.55, metalness: 0.2 }),
    frame: new THREE.MeshStandardMaterial({ color: 0x181b1f, roughness: 0.5, metalness: 0.55 }),
    greenPaint: new THREE.MeshStandardMaterial({ color: 0x1f5e46, roughness: 0.55, metalness: 0.3 }),
    puddle: new THREE.MeshStandardMaterial({ color: 0x05070a, roughness: 0.05, metalness: 0.9, transparent: true, opacity: 0.55 }),
  };

  const addMesh = (geom, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = scene) => {
    const m = new THREE.Mesh(geom, mat);
    m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
    parent.add(m);
    return m;
  };
  const tex = (t) => new THREE.MeshBasicMaterial({ map: t, toneMapped: false, side: THREE.DoubleSide });

  /* ================================================================ */
  /* PLATFORM (Y = 0)                                                 */
  /* ================================================================ */
  addMesh(quad(88, 8, 2.0, 2.0), M.floorPlatform, 0, 0, 4, -Math.PI / 2);
  addMesh(quad(88, 0.7, 0.7, 0.7), M.tactile, 0, 0.013, 0.85, -Math.PI / 2);
  addMesh(quad(88, 0.14, 0.14, 0.14), M.yellowLine, 0, 0.016, 0.3, -Math.PI / 2);
  // wet puddles along platform
  for (const [px, pz, pw, pd, rot] of [[-12.5, 3.3, 2.6, 1.4, 0.3], [6.5, 5.2, 3.2, 1.6, -0.2], [18.5, 2.9, 2.2, 1.2, 0.1], [-24, 5.4, 2.0, 1.1, -0.4], [-37.5, 4.8, 2.8, 1.5, -0.3], [36.2, 3.4, 2.4, 1.3, 0.2], [41.0, 5.6, 1.8, 1.0, 0.1]]) {
    addMesh(new THREE.CircleGeometry(1, 20), M.puddle, px, 0.018, pz, -Math.PI / 2, 0, rot).scale.set(pw / 2, pd / 2, 1);
  }
  // platform ceiling
  addMesh(quad(88, 8, 2.4, 2.4), M.ceiling, 0, 5.0, 4, Math.PI / 2);
  // ceiling beams (merged: 11 meshes → 1)
  mergedMesh(scene, (() => { const a = []; for (let bx = -42; bx <= 42; bx += 6) a.push({ geo: new THREE.BoxGeometry(0.28, 0.34, 8), x: bx, y: 4.8, z: 4 }); return a; })(), M.concreteDark);
  // ceiling pipes (platform)
  for (const [pz, py, pr, pm] of [[7.25, 4.84, 0.075, M.rust], [6.85, 4.86, 0.05, M.metalDark], [6.5, 4.84, 0.11, M.rustDark], [2.2, 4.86, 0.05, M.metalDark]]) {
    addMesh(new THREE.CylinderGeometry(pr, pr, 87, 10), pm, 0, py, pz, 0, 0, Math.PI / 2);
  }
  mergedMesh(scene, (() => { const a = []; for (let px = -40; px <= 40; px += 4) { a.push({ geo: new THREE.BoxGeometry(0.06, 0.24, 0.24), x: px, y: 4.9, z: 7.25 }); a.push({ geo: new THREE.BoxGeometry(0.06, 0.3, 0.3), x: px, y: 4.9, z: 6.5 }); } return a; })(), M.metalDark);
  // south wall at Z=8 facing -Z, with stair openings
  const wallSegsZ = [[-44, -27.5], [-20, 20], [27.5, 44]];
  for (const [x0, x1] of wallSegsZ) {
    const w = x1 - x0, cx = (x0 + x1) / 2;
    addMesh(quad(w, 5, 2.2, 2.2), M.wallWhite, cx, 2.5, 7.94, 0, Math.PI);
    addMesh(quad(w, 1.05, 1.6, 1.05), M.wallWainscot, cx, 0.53, 7.92, 0, Math.PI);
    addMesh(new THREE.BoxGeometry(w, 0.06, 0.05), M.metalDark, cx, 1.07, 7.91);
    addCollider(x0, x1, 0, 5, 7.76, 8.2);
  }
  // platform end walls
  addMesh(quad(8, 5, 2.4, 2.4), M.tunnelWet, -43.94, 2.5, 4, 0, Math.PI / 2);
  addMesh(quad(8, 5, 2.4, 2.4), M.tunnelWet, 43.94, 2.5, 4, 0, -Math.PI / 2);
  addCollider(-44.4, -43.9, 0, 5, 0, 8);
  addCollider(43.9, 44.4, 0, 5, 0, 8);
  addCollider(-44, -14.5, 0, 5, -0.6, -0.05, 'edge');
  addCollider(14.5, 44, 0, 5, -0.6, -0.05, 'edge');

  // track pit
  addMesh(quad(88, 4.6, 2.4, 2.4), M.concreteDark, 0, -1.15, -2.25, -Math.PI / 2);
  addMesh(quad(88, 4.6, 2.4, 2.4), M.dark, 0, 5.0, -2.25, Math.PI / 2);
  addMesh(quad(88, 6.4, 3.2, 3.2), M.tunnelWet, 0, 1.9, -4.5, 0, 0);
  for (const rz of [-1.05, -2.35]) addMesh(new THREE.BoxGeometry(87, 0.14, 0.1), M.metalDark, 0, -0.86, rz);
  for (let i = 0; i < 44; i++) addMesh(new THREE.BoxGeometry(3.2, 0.1, 0.24), M.concreteDark, -43 + i * 2.0, -1.06, -1.7);
  // wet concrete bands + sodium wall lamps + cable runs (horror tunnel mood, ref photo)
  buildTunnelScenery(scene, M, world, addMesh, addCollider);

  /* ---------------- TRAIN ---------------- */
  // Real CC0 metro-car GLB (tevy.dev "Metro Train Car" LOD1) when it loaded; procedural car as fallback.
  if (trainGltf) buildTrainGLB(scene, M, bank, world, trainGltf, addMesh, addCollider, quad, boxGeo, tex);
  else buildTrain(scene, M, bank, world, addMesh, addCollider, quad, boxGeo, tex);

  /* ---------------- STAIRS ---------------- */
  buildStairs(scene, M, world, addMesh, addCollider, quad, boxGeo, -23.75);
  buildStairs(scene, M, world, addMesh, addCollider, quad, boxGeo, 23.75);

  /* ================================================================ */
  /* CONCOURSE (Y = 5)                                                */
  /* ================================================================ */
  // --- wet reflective floor: Reflector pass underneath + lit transparent tile overlay
  addMesh(quad(60, 28, 2.4, 2.4), M.floorConcourse, 0, 4.985, 30, -Math.PI / 2);
  buildWetFloor(scene, bank, world);
  const floorOverlay = addMesh(quad(60, 28, 2.4, 2.4), new THREE.MeshStandardMaterial({
    map: bank.tex.concourse_floor.diff, normalMap: bank.tex.concourse_floor.nor, roughnessMap: bank.tex.concourse_floor.rough,
    color: 0x9298a0, roughness: 0.42, metalness: 0.3, transparent: true, opacity: 0.6, depthWrite: false,
  }), 0, 5.012, 30, -Math.PI / 2);
  floorOverlay.renderOrder = 1;

  addMesh(quad(60, 28, 2.4, 2.4), M.ceilingDark, 0, 10.2, 30, Math.PI / 2);
  addMesh(quad(7.6, 8, 2.4, 2.4), M.ceilingDark, -23.75, 10.2, 12, Math.PI / 2);
  addMesh(quad(7.6, 8, 2.4, 2.4), M.ceilingDark, 23.75, 10.2, 12, Math.PI / 2);
  // ceiling concrete ribs (merged: 8 meshes → 1)
  mergedMesh(scene, [
    ...[-24, -12, 0, 12, 24].map((cx) => ({ geo: new THREE.BoxGeometry(0.35, 0.4, 28), x: cx, y: 10.0, z: 30 })),
    ...[20, 29, 38].map((cz) => ({ geo: new THREE.BoxGeometry(60, 0.32, 0.35), x: 0, y: 10.02, z: cz })),
  ], M.concreteDark);

  // north wall Z=16 facing +Z (stair openings)
  for (const [x0, x1] of [[-30, -27.5], [-20, 20], [27.5, 30]]) {
    const w = x1 - x0, cx = (x0 + x1) / 2;
    addMesh(quad(w, 5.2, 2.2, 2.2), M.wallWhite, cx, 7.6, 16.06);
    addMesh(quad(w, 1.25, 1.6, 1.25), M.wallWainscot, cx, 5.62, 16.04);
    addMesh(new THREE.BoxGeometry(w, 0.07, 0.06), M.metalDark, cx, 6.26, 16.02);
    addCollider(x0, x1, 5, 10.2, 15.8, 16.25);
  }
  // south wall Z=44 facing -Z (exit openings -15..-11, -2..2, 11..15)
  for (const [x0, x1] of [[-30, -15], [-11, -2], [2, 11], [15, 30]]) {
    const w = x1 - x0, cx = (x0 + x1) / 2;
    addMesh(quad(w, 5.2, 2.2, 2.2), M.wallWhite, cx, 7.6, 43.94, 0, Math.PI);
    addMesh(quad(w, 1.25, 1.6, 1.25), M.wallWainscot, cx, 5.62, 43.92, 0, Math.PI);
    addMesh(new THREE.BoxGeometry(w, 0.07, 0.06), M.metalDark, cx, 6.26, 43.90);
    addCollider(x0, x1, 5, 10.2, 43.75, 44.2);
  }
  // west wall X=-30 facing +X (exit1 opening Z 22..26)
  for (const [z0, z1] of [[16, 22], [26, 44]]) {
    const w = z1 - z0, cz = (z0 + z1) / 2;
    addMesh(quad(w, 5.2, 2.2, 2.2), M.wallWhite, -29.94, 7.6, cz, 0, Math.PI / 2);
    addMesh(quad(w, 1.25, 1.6, 1.25), M.wallWainscot, -29.92, 5.62, cz, 0, Math.PI / 2);
    addMesh(new THREE.BoxGeometry(0.06, 0.07, w), M.metalDark, -29.90, 6.26, cz);
    addCollider(-30.2, -29.75, 5, 10.2, z0, z1);
  }
  // east wall X=30 facing -X (exit5 opening Z 32..36; Z 16..30 opens into the ticket-gate east wing)
  for (const [z0, z1] of [[30, 32], [36, 44]]) {
    const w = z1 - z0, cz = (z0 + z1) / 2;
    addMesh(quad(w, 5.2, 2.2, 2.2), M.wallWhite, 29.94, 7.6, cz, 0, -Math.PI / 2);
    addMesh(quad(w, 1.25, 1.6, 1.25), M.wallWainscot, 29.92, 5.62, cz, 0, -Math.PI / 2);
    addMesh(new THREE.BoxGeometry(0.06, 0.07, w), M.metalDark, 29.90, 6.26, cz);
    addCollider(29.75, 30.2, 5, 10.2, z0, z1);
  }

  // ceiling pipes — dense service run along north & south edges + cross pipes
  const pipeX = (z, y, r, mat) => addMesh(new THREE.CylinderGeometry(r, r, 59.4, 10), mat, 0, y, z, 0, 0, Math.PI / 2);
  pipeX(16.55, 9.80, 0.085, M.rust); pipeX(16.95, 9.86, 0.055, M.metalDark); pipeX(17.35, 9.84, 0.05, M.metal); pipeX(17.75, 9.82, 0.12, M.rustDark);
  pipeX(43.4, 9.80, 0.09, M.rustDark); pipeX(42.95, 9.86, 0.055, M.metal); pipeX(42.55, 9.84, 0.045, M.redPaint);
  const pipeZ = (x, y, r, mat) => addMesh(new THREE.CylinderGeometry(r, r, 27.4, 10), mat, x, y, 30, Math.PI / 2, 0, 0);
  pipeZ(-28.9, 9.84, 0.07, M.rust); pipeZ(28.9, 9.84, 0.07, M.rust); pipeZ(-6.1, 9.88, 0.05, M.metalDark); pipeZ(6.1, 9.88, 0.05, M.metalDark);
  // pipe brackets, flanges & cable-tray hangers (merged: ~50 meshes → 1)
  {
    const parts = [];
    for (let px = -27; px <= 27; px += 4.5) {
      parts.push({ geo: new THREE.BoxGeometry(0.07, 0.3, 0.7), x: px, y: 9.9, z: 17.15 });
      parts.push({ geo: new THREE.BoxGeometry(0.07, 0.3, 0.55), x: px, y: 9.9, z: 42.95 });
      parts.push({ geo: new THREE.CylinderGeometry(0.14, 0.14, 0.07, 10), x: px + 1.7, y: 9.82, z: 17.75, rz: Math.PI / 2 });
      parts.push({ geo: new THREE.BoxGeometry(0.04, 0.34, 0.04), x: Math.max(-28, Math.min(28, Math.round(px / 7) * 7)), y: 9.86, z: 29.2 });
    }
    mergedMesh(scene, parts, M.metalDark);
  }
  // hanging cable tray
  addMesh(new THREE.BoxGeometry(59, 0.06, 0.36), M.metalDark, 0, 9.72, 29.2);

  /* ---------------- PILLARS ---------------- */
  const hazMat = new THREE.MeshStandardMaterial({ map: hazardTex(), roughness: 0.7, metalness: 0.15 });
  for (const px of [-18, -11.5, 11.5, 18]) {
    for (const pz of [24, 35]) {
      addMesh(boxGeo(0.9, 4.1, 0.9, 1.4), M.pillarMetal, px, 8.15, pz);
      addMesh(new THREE.BoxGeometry(0.94, 0.72, 0.94), hazMat, px, 5.52, pz);
      addMesh(boxGeo(1.0, 0.95, 1.0, 1.4), M.metalDark, px, 6.38, pz);
      addMesh(boxGeo(1.08, 0.26, 1.08, 1.0), M.metalDark, px, 5.13, pz);
      addMesh(boxGeo(1.08, 0.24, 1.08, 1.0), M.metalDark, px, 10.02, pz);
      addMesh(boxGeo(0.94, 0.22, 0.94, 1.0), M.metalDark, px, 8.2, pz);
      addCollider(px - 0.5, px + 0.5, 5, 10.2, pz - 0.5, pz + 0.5);
    }
  }

  /* ---------------- RESTROOM + MIRROR ---------------- */
  buildRestroom(scene, M, bank, world, addMesh, addCollider, quad, boxGeo, tex, graffitiTex);

  /* ---------------- EAST WING: ticket gates + coin locker corridor ---------------- */
  buildEastWing(scene, M, bank, world, addMesh, addCollider, quad, boxGeo, tex);

  /* ---------------- EXITS 1~5 ---------------- */
  const exitDefs = [
    { id: 1, axis: 'x', dir: -1, c: 24, guard: { x: -32.6, z: 24, yaw: Math.PI / 2 } },
    { id: 2, axis: 'z', dir: 1, c: -13, guard: { x: -13, z: 46.0, yaw: Math.PI } },
    { id: 3, axis: 'z', dir: 1, c: 0, guard: { x: 0, z: 46.0, yaw: Math.PI } },
    { id: 4, axis: 'z', dir: 1, c: 13, guard: { x: 13, z: 46.0, yaw: Math.PI } },
    { id: 5, axis: 'x', dir: 1, c: 34, guard: { x: 32.6, z: 34, yaw: -Math.PI / 2 } },
  ];
  for (const d of exitDefs) world.exits.push(buildExit(scene, M, world, d, addMesh, addCollider, quad, boxGeo, tex));

  /* ---------------- VENDING MACHINES ---------------- */
  const vendDefs = [
    { x: -11.2, y: 0, z: 7.58, ry: Math.PI, variant: 'red' },
    { x: 9.6, y: 0, z: 7.58, ry: Math.PI, variant: 'blue' },
    { x: -15, y: 5, z: 16.4, ry: 0, variant: 'blue' },
    { x: 14, y: 5, z: 16.4, ry: 0, variant: 'red' },
    { x: 45.5, y: 5, z: 25.4, ry: -Math.PI / 2, variant: 'red' },
  ];
  for (const v of vendDefs) world.vending.push(buildVending(scene, M, bank, v, addMesh, addCollider, boxGeo, glowTex, canLabelTex));

  /* ---------------- LIGHTS ---------------- */
  buildLights(scene, M, world, addMesh);

  /* ---------------- PROPS / SIGNAGE ---------------- */
  buildProps(scene, M, bank, world, addMesh, addCollider, quad, boxGeo, tex, {
    stationSignTex, dirSignTex, clockTex, hazardTex, routeMapTex, ticketFrontTex, shutterSignTex, wetFloorSignTex, timetableTex,
  });

  /* ---------------- PLAYER PROXY (visible only in the restroom mirror) ---------------- */
  buildPlayerProxy(scene, world);

  /* ---------------- WAYPOINT GRAPH ---------------- */
  buildWaypoints(world);

  return world;
}

/* ================================================================== */
/* wet floor Reflector                                                 */
/* ================================================================== */
function buildWetFloor(scene, bank, world) {
  const geo = new THREE.PlaneGeometry(60, 28);
  const shader = {
    name: WET_FLOOR_SHADER.name,
    uniforms: THREE.UniformsUtils.clone(WET_FLOOR_SHADER.uniforms),
    vertexShader: WET_FLOOR_SHADER.vertexShader,
    fragmentShader: WET_FLOOR_SHADER.fragmentShader,
  };
  const floor = new Reflector(geo, {
    clipBias: 0.004, textureWidth: IS_MOBILE_GPU ? 256 : 384, textureHeight: IS_MOBILE_GPU ? 144 : 216, color: 0xffffff, shader, multisample: 0,
  });
  floor.visible = false;
  floor.material.uniforms.color.value.set(0xdfe6ee);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 5.0, 30);
  floor.renderOrder = 0;
  scene.add(floor);
  world.wetFloor = floor;
  world.wetFloorTime = 0;
}

/* ================================================================== */
/* TRAIN — real CC0 metro car GLB (tevy.dev Metro Train Car LOD1)      */
/* ================================================================== */
function buildTrainGLB(scene, M, bank, world, gltf, addMesh, addCollider, quad, boxGeo, tex) {
  const root = gltf.scene;
  // Model axes: local Z = car length (19.6 m), local X = width (2.84 m), interior floor y=1.74, ceiling y=3.88.
  // World: car length along +X (rotate 90°), platform-side wall (local -X) faces +Z, door R2 centred on x=0.
  const PX = -1.55, PY = -1.74, PZ = -1.45;
  root.position.set(PX, PY, PZ);
  root.rotation.y = Math.PI / 2;
  root.updateMatrixWorld(true);
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x9fb4bd, transparent: true, opacity: 0.22, roughness: 0.08, metalness: 0.4, side: THREE.DoubleSide, depthWrite: false });
  let lampMat = null, ceilMat = null, screenMat = null;
  const trainEnv = M.trainBody.envMap || null;
  root.traverse((o) => {
    if (!o.isMesh) return;
    const mat = o.material; if (!mat) return;
    const n = mat.name || '';
    if (n === 'glass' || (mat.transmission !== undefined && mat.transmission > 0)) {
      o.material = glassMat; o.renderOrder = 3; return;
    }
    mat.side = THREE.FrontSide; // interior + exterior share the shell meshes; single-sided is fine & cheaper
    if (n === 'lamp') { mat.emissiveIntensity = 1.8; lampMat = mat; }
    else if (n === 'ceiling') { mat.emissiveIntensity = 0.95; ceilMat = mat; }
    else if (n === 'screen') { mat.emissiveIntensity = 1.5; screenMat = mat; }
    else if (n === 'beacon' || n === 'red') { mat.emissiveIntensity = 1.3; mat.emissive.setHex(0xff5a20); }
    else if (n === 'body') {
      // real brushed-steel shell: metallic PBR + PMREM environment reflections
      mat.color.setHex(0xaeb7c0);
      mat.metalness = 0.92;
      mat.roughness = 0.40;
      if (trainEnv) { mat.envMap = trainEnv; mat.envMapIntensity = 0.9; }
      mat.needsUpdate = true;
    }
  });
  scene.add(root);
  root.updateMatrixWorld(true);

  // ---- moquette / velvet seat cushions laid over the model's benches (soft fabric PBR + normal map) ----
  {
    addMesh(boxGeo(17.7, 0.06, 0.42, 0.42), M.moquette, -1.35, 0.515, -2.605);
    addMesh(boxGeo(17.7, 0.44, 0.06, 0.42), M.moquette, -1.35, 0.77, -2.775, -0.14, 0, 0);
    addMesh(boxGeo(8.95, 0.06, 0.42, 0.42), M.moquetteRed, -5.65, 0.515, -0.345);
    addMesh(boxGeo(8.95, 0.44, 0.06, 0.42), M.moquetteRed, -5.65, 0.77, -0.175, 0.14, 0, 0);
    addMesh(boxGeo(6.3, 0.06, 0.42, 0.42), M.moquetteRed, 4.3, 0.515, -0.345);
    addMesh(boxGeo(6.3, 0.44, 0.06, 0.42), M.moquetteRed, 4.3, 0.77, -0.175, 0.14, 0, 0);
  }

  // ---- sliding platform-side door pair (door_R2a / door_R2b) → wrapper groups driven by main.js ----
  const leafL = root.getObjectByName('door_R2b'); // closed at world x ≈ -0.34
  const leafR = root.getObjectByName('door_R2a'); // closed at world x ≈ +0.34
  const left = new THREE.Group(); left.position.set(-0.475, 0, 0);
  const right = new THREE.Group(); right.position.set(0.475, 0, 0);
  scene.add(left, right);
  scene.updateMatrixWorld(true);
  if (leafL) left.attach(leafL);
  if (leafR) right.attach(leafR);
  world.trainDoor = { left, right, open: 0, target: 0, openAmount: 0, setOpen(v) { this.target = v; } };
  world.doorCollider = addCollider(-0.66, 0.66, 0, 2.2, -0.30, 0.10, 'trainDoor');

  // ---- tunnel scrims (scroll past the windows while the train rides in; hidden once the doors open) ----
  const tTex = tunnelTex();
  const tunnelMat = new THREE.MeshBasicMaterial({ map: tTex, toneMapped: false, color: 0x20242a, side: THREE.DoubleSide });
  world.tunnel = { mat: tunnelMat, speed: 0, tex: tTex, baseColor: new THREE.Color(0x20242a), doorMats: [] };
  world.trainScrims = [
    new THREE.Mesh(new THREE.PlaneGeometry(26, 3.3), tunnelMat),
    new THREE.Mesh(new THREE.PlaneGeometry(26, 3.3), tunnelMat),
  ];
  world.trainScrims[0].position.set(-1.5, 1.75, -0.015); world.trainScrims[0].rotation.y = Math.PI;
  world.trainScrims[1].position.set(-1.5, 1.75, -2.92);
  for (const s of world.trainScrims) { s.renderOrder = 1; s.visible = false; scene.add(s); }

  // ---- interior extras: overhead bars + swinging hanging straps, LED destination strip, door stickers ----
  world.trainStraps = [];
  const strapMat = new THREE.MeshStandardMaterial({ color: 0xe4e0d2, roughness: 0.65, metalness: 0.05 });
  const strapGeo = mergeGeometries([
    new THREE.CylinderGeometry(0.008, 0.008, 0.15, 5).translate(0, -0.075, 0),
    new THREE.TorusGeometry(0.058, 0.012, 5, 12).translate(0, -0.19, 0),
  ], false);
  for (const zr of [-1.05, -1.95]) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 11.6, 8), M.metal);
    bar.rotation.z = Math.PI / 2; bar.position.set(-0.8, 2.06, zr); scene.add(bar);
    for (let i = 0; i < 7; i++) {
      const px = -4.6 + i * 1.45;
      if (Math.abs(px) < 0.6) continue; // keep the doorway view clear
      const pivot = new THREE.Group(); pivot.position.set(px, 2.05, zr);
      pivot.add(new THREE.Mesh(strapGeo, strapMat)); scene.add(pivot);
      world.trainStraps.push({ pivot, phase: i * 0.9 + zr });
    }
  }
  // LED destination strip inside, above the platform-side doors (facing into the car)
  // Sized & aligned to the exact screen quads of the GLB (x centers -8/-4/0/+4, x ±0.28, y 1.936..2.026, z -0.2309)
  const ledTex = makeCanvasTexture(512, 82, (ctx, w, h) => {
    ctx.fillStyle = '#05070a'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ff9a2e'; ctx.font = `900 36px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('各駅停車  青葉  終点', w / 2, 30);
    ctx.fillStyle = '#59ff9c'; ctx.font = '700 17px monospace'; ctx.fillText('AOBA  ←  LOCAL  00:17', w / 2, 65);
    for (let y = 0; y < h; y += 4) { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(0, y, w, 1); }
  });
  const ledMat = new THREE.MeshBasicMaterial({ map: ledTex, toneMapped: false });
  const ledGeo = new THREE.PlaneGeometry(0.5607, 0.09);
  for (const lx of [-8, -4, 0, 4]) {
    const led = new THREE.Mesh(ledGeo, ledMat);
    led.position.set(lx, 1.9813, -0.2334); led.rotation.y = Math.PI; scene.add(led);
  }
  // door warning stickers — stuck flat on the sliding leaves (move with the door wrapper groups)
  const stickerTex = makeCanvasTexture(128, 160, (ctx, w, h) => {
    ctx.fillStyle = '#e8c81e'; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = '#151515'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#151515'; ctx.font = `900 28px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('ドア', w / 2, 44); ctx.fillText('注意', w / 2, 80);
    ctx.font = `800 18px ${FONT}`; ctx.fillText('출입문 주의', w / 2, 120); ctx.font = '700 14px monospace'; ctx.fillText('CAUTION', w / 2, 144);
  });
  const stickerMat = new THREE.MeshBasicMaterial({ map: stickerTex, toneMapped: false });
  for (const [grp, lx] of [[left, 0.2], [right, -0.2]]) {
    const st = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.22), stickerMat);
    st.position.set(lx, 1.42, -0.101); st.rotation.y = Math.PI; grp.add(st);
  }
  // train lamp records → flicker with the ride
  if (lampMat) world.lamps.push({ mat: lampMat, light: null, baseIntensity: 0, baseEmissive: 1.8, group: 'train', name: 'trainLamp' });
  if (ceilMat) world.lamps.push({ mat: ceilMat, light: null, baseIntensity: 0, baseEmissive: 0.95, group: 'train', name: 'trainCeil' });

  // ---- colliders for the new car (car spans x -11.4 .. 8.3, aisle leads straight out the x=0 door) ----
  // End walls are pulled inward generously so the camera can never clip through the cab / rear wall.
  addCollider(-11.6, -0.66, 0, 3.4, -0.30, 0.06, 'train');
  addCollider(0.66, 8.5, 0, 3.4, -0.30, 0.06, 'train');
  addCollider(-11.6, 8.5, 0, 3.4, -2.95, -2.62, 'train');
  addCollider(-11.7, -10.35, 0, 3.4, -2.95, 0.06, 'trainEnd');
  addCollider(7.15, 8.6, 0, 3.4, -2.95, 0.06, 'trainEnd');
  addCollider(-11.4, -0.95, 0, 0.75, -0.78, -0.32, 'bench');
  addCollider(0.95, 8.2, 0, 0.75, -0.78, -0.32, 'bench');
  addCollider(-11.4, 8.2, 0, 0.75, -2.62, -2.16, 'bench');
  // platform edge gap next to the shorter car
  addCollider(-14.5, -11.3, 0, 5, -0.6, -0.05, 'edge');
  addCollider(8.25, 14.5, 0, 5, -0.6, -0.05, 'edge');
}

/* ================================================================== */
/* TRAIN (procedural fallback if the GLB is unavailable)               */
/* ================================================================== */
function buildTrain(scene, M, bank, world, addMesh, addCollider, quad, boxGeo, tex) {
  const L = 29, H = 3.4;
  // exterior shell
  addMesh(quad(L, H, 2.2, 2.2), M.trainBody, 0, 1.7, 0.03);
  addMesh(new THREE.BoxGeometry(L, 0.22, 0.03), M.metalGreen, 0, 1.05, 0.06);
  addMesh(new THREE.BoxGeometry(L, 0.1, 0.03), new THREE.MeshStandardMaterial({ color: 0xd8a520, roughness: 0.5 }), 0, 1.25, 0.06);
  addMesh(new THREE.BoxGeometry(L, 0.16, 0.035), M.dark, 0, 0.45, 0.06);
  for (let car = -2; car <= 2; car++) {
    for (const wx of [-2.4, 2.4]) {
      if (car === 0) continue;
      const x = car * 7 + wx;
      const mat = M.trainGlass.clone(); mat.side = THREE.DoubleSide;
      addMesh(new THREE.PlaneGeometry(2.6, 0.95), mat, x, 1.95, 0.045);
    }
  }
  for (const dx of [-14, -7, 7, 14]) {
    addMesh(new THREE.PlaneGeometry(1.9, 2.05), new THREE.MeshStandardMaterial({ color: 0xc7ccd0, roughness: 0.4, metalness: 0.5 }), dx, 1.08, 0.046);
    addMesh(new THREE.PlaneGeometry(0.7, 0.9), M.trainGlass.clone(), dx - 0.45, 1.55, 0.052);
    addMesh(new THREE.PlaneGeometry(0.7, 0.9), M.trainGlass.clone(), dx + 0.45, 1.55, 0.052);
    addMesh(new THREE.BoxGeometry(0.04, 2.05, 0.02), M.metalDark, dx, 1.08, 0.056);
  }
  addMesh(new THREE.BoxGeometry(2.05, 0.16, 0.1), M.metalDark, 0, 2.12, 0.04);
  addMesh(new THREE.BoxGeometry(0.12, 2.1, 0.1), M.metalDark, -1.0, 1.05, 0.04);
  addMesh(new THREE.BoxGeometry(0.12, 2.1, 0.1), M.metalDark, 1.0, 1.05, 0.04);
  // roof & undercarriage & end caps
  addMesh(new THREE.BoxGeometry(L, 0.3, 2.5), M.trainBody, 0, 3.55, -1.5);
  addMesh(new THREE.BoxGeometry(L, 0.7, 2.2), M.metalDark, 0, -0.35, -1.6);
  addMesh(new THREE.BoxGeometry(0.2, 3.4, 3.0), M.trainBody, -L / 2, 1.7, -1.5);
  addMesh(new THREE.BoxGeometry(0.2, 3.4, 3.0), M.trainBody, L / 2, 1.7, -1.5);

  // ---- tunnel view texture (scrolled during the ride intro) ----
  const tTex = tunnelTex();
  const tunnelMat = new THREE.MeshBasicMaterial({ map: tTex, toneMapped: false, color: 0x20242a });
  world.tunnel = { mat: tunnelMat, speed: 0, tex: tTex, baseColor: new THREE.Color(0x20242a) };

  // ---- door panels ----
  const doorMat = new THREE.MeshStandardMaterial({ color: 0xc9ced2, roughness: 0.3, metalness: 0.85, envMap: M.trainBody.envMap || null, envMapIntensity: 0.9 });
  const makeDoorPanel = (sign) => {
    const g = new THREE.Group();
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.05, 0.07), doorMat);
    panel.position.set(0, 1.025, 0); g.add(panel);
    // door window: shows tunnel outside
    const winMat = new THREE.MeshBasicMaterial({ map: tTex, toneMapped: false, color: 0x20242a });
    world.tunnel.doorMats = world.tunnel.doorMats || [];
    world.tunnel.doorMats.push(winMat);
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.95), winMat);
    glass.position.set(0, 1.5, 0.04); g.add(glass);
    const glass2 = glass.clone(); glass2.position.z = -0.04; glass2.rotation.y = Math.PI; g.add(glass2);
    // window rubber trim
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.01, 0.02), M.metalDark);
    trim.position.set(0, 1.5, 0.035); g.add(trim);
    // yellow caution strip at door edge
    const yel = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.0, 0.012), M.yellowLine);
    yel.position.set(-sign * 0.43, 1.04, 0.042); g.add(yel);
    g.position.set(sign * 0.475, 0, 0.0);
    scene.add(g);
    return g;
  };
  const doorL = makeDoorPanel(-1), doorR = makeDoorPanel(1);
  world.trainDoor = {
    left: doorL, right: doorR, open: 0, target: 0, openAmount: 0,
    setOpen(v) { this.target = v; },
  };
  world.doorCollider = addCollider(-1.0, 1.0, 0, 2.2, -0.25, 0.08, 'trainDoor');

  /* ---- interior of center car (X -3.8..3.8, Z -3.0..-0.02) ---- */
  const IX = 3.8;
  addMesh(quad(IX * 2, 2.95, 1.5, 1.5), M.trainFloor, 0, 0.02, -1.5, -Math.PI / 2);
  addMesh(quad(IX * 2, 2.95, 2.0, 2.0), M.trainCeil, 0, 2.42, -1.5, Math.PI / 2);
  // ceiling AC unit & vent
  addMesh(new THREE.BoxGeometry(2.2, 0.1, 0.7), M.metalDark, 0, 2.36, -1.15);
  for (let i = 0; i < 6; i++) addMesh(new THREE.BoxGeometry(0.26, 0.02, 0.04), M.metal, -1.0 + i * 0.4, 2.305, -1.15);
  // back wall (Z=-2.94) with side windows showing the tunnel
  addMesh(quad(IX * 2 - 0.1, 2.42, 2.0, 2.0), M.trainPanel, 0, 1.21, -2.94);
  addMesh(quad(2.95, 2.42, 2.0, 2.0), M.trainPanel, -3.75, 1.21, -1.5, 0, Math.PI / 2);
  addMesh(quad(2.95, 2.42, 2.0, 2.0), M.trainPanel, 3.75, 1.21, -1.5, 0, -Math.PI / 2);
  // back wall windows (tunnel view) with frames
  for (const wx of [-2.25, 2.25]) {
    addMesh(new THREE.PlaneGeometry(2.3, 1.0), tunnelMat, wx, 1.72, -2.90);
    addMesh(new THREE.BoxGeometry(2.42, 0.07, 0.05), M.metalDark, wx, 1.19, -2.88);
    addMesh(new THREE.BoxGeometry(2.42, 0.07, 0.05), M.metalDark, wx, 2.25, -2.88);
    addMesh(new THREE.BoxGeometry(0.07, 1.06, 0.05), M.metalDark, wx - 1.19, 1.72, -2.88);
    addMesh(new THREE.BoxGeometry(0.07, 1.06, 0.05), M.metalDark, wx + 1.19, 1.72, -2.88);
  }
  // front interior wall (Z=-0.06 facing -Z) with door hole
  addMesh(quad(IX - 0.95, 2.42, 2.0, 2.0), M.trainPanel, -(0.95 + IX) / 2, 1.21, -0.06, 0, Math.PI);
  addMesh(quad(IX - 0.95, 2.42, 2.0, 2.0), M.trainPanel, (0.95 + IX) / 2, 1.21, -0.06, 0, Math.PI);
  addMesh(quad(1.9, 0.37, 1.0, 1.0), M.trainPanel, 0, 2.235, -0.06, 0, Math.PI);
  // front wall windows (tunnel view) — big windows either side of the door
  for (const wx of [-2.42, 2.42]) {
    addMesh(new THREE.PlaneGeometry(1.85, 1.05), tunnelMat, wx, 1.66, -0.075, 0, Math.PI);
    addMesh(new THREE.BoxGeometry(1.97, 0.075, 0.05), M.metalDark, wx, 1.10, -0.082);
    addMesh(new THREE.BoxGeometry(1.97, 0.075, 0.05), M.metalDark, wx, 2.22, -0.082);
    addMesh(new THREE.BoxGeometry(0.075, 1.12, 0.05), M.metalDark, wx - 0.95, 1.66, -0.082);
    addMesh(new THREE.BoxGeometry(0.075, 1.12, 0.05), M.metalDark, wx + 0.95, 1.66, -0.082);
    // handrail bar under window
    addMesh(new THREE.CylinderGeometry(0.022, 0.022, 1.8, 8), M.metal, wx, 1.02, -0.12, 0, 0, Math.PI / 2);
  }
  // interior door frame trim
  addMesh(new THREE.BoxGeometry(0.1, 2.1, 0.12), M.metalDark, -0.98, 1.05, -0.05);
  addMesh(new THREE.BoxGeometry(0.1, 2.1, 0.12), M.metalDark, 0.98, 1.05, -0.05);
  addMesh(new THREE.BoxGeometry(2.06, 0.1, 0.12), M.metalDark, 0, 2.1, -0.05);

  // ads & posters inside
  const adMat = new THREE.MeshStandardMaterial({ map: bank.single.poster_train, roughness: 0.5, emissive: 0x151515 });
  addMesh(new THREE.PlaneGeometry(1.9, 0.44), adMat, -2.25, 0.86, -2.91);
  addMesh(new THREE.PlaneGeometry(1.9, 0.44), adMat, 2.25, 0.86, -2.91);
  // route strip above the door
  addMesh(new THREE.PlaneGeometry(1.6, 0.22), tex(makeCanvasTexture(512, 72, (ctx, w, h) => {
    ctx.fillStyle = '#e9e7df'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#1f9a5c'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(16, h / 2); ctx.lineTo(w - 16, h / 2); ctx.stroke();
    for (let i = 0; i < 9; i++) {
      const x = 24 + i * (w - 48) / 8;
      ctx.fillStyle = i === 7 ? '#c83030' : '#f4f4f0'; ctx.beginPath(); ctx.arc(x, h / 2, i === 7 ? 10 : 7, 0, 6.3); ctx.fill();
      ctx.strokeStyle = '#1a1a1a'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#222'; ctx.font = `600 12px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(['미도리', '사쿠라', '니시', '히가시', '키타', '추오', '미나미', '아오바', '종점'][i], x, i % 2 ? 14 : h - 5);
    }
  })), 0, 2.34, -0.068, 0, Math.PI);

  // benches: back wall long seat + front wall side seats
  const mkSeat = (w, d, x, z, backZ) => {
    addMesh(boxGeo(w, 0.12, d, 1.0), M.seat, x, 0.46, z);
    addMesh(boxGeo(w, 0.55, 0.08, 1.0), M.seat, x, 0.78, backZ);
    addMesh(boxGeo(w, 0.4, d * 0.85, 1.0), M.metalDark, x, 0.2, z);
  };
  mkSeat(6.6, 0.55, 0, -2.55, -2.8);
  mkSeat(2.5, 0.55, -2.45, -0.48, -0.2);
  mkSeat(2.5, 0.55, 2.45, -0.48, -0.2);
  // priority-seat sticker
  addMesh(new THREE.PlaneGeometry(0.34, 0.2), tex(makeCanvasTexture(128, 76, (ctx, w, h) => {
    ctx.fillStyle = '#e7e5dd'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1f6fc8'; ctx.font = `900 22px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('優先席', w / 2, 26); ctx.fillStyle = '#333'; ctx.font = '600 14px sans-serif'; ctx.fillText('PRIORITY SEAT', w / 2, 56);
  })), 1.2, 1.22, -2.80);

  // poles & straps
  for (const px of [-1.25, 1.25, -3.2, 3.2]) addMesh(new THREE.CylinderGeometry(0.028, 0.028, 2.4, 8), M.metal, px, 1.21, -0.72);
  addMesh(new THREE.CylinderGeometry(0.025, 0.025, 7.2, 8), M.metal, 0, 2.22, -1.55, 0, 0, Math.PI / 2);
  const strapMat = new THREE.MeshStandardMaterial({ color: 0xdcd8c8, roughness: 0.7 });
  for (let i = 0; i < 10; i++) {
    const sx = -3.3 + i * 0.73;
    addMesh(new THREE.TorusGeometry(0.07, 0.013, 6, 12), strapMat, sx, 2.04, -1.55);
    addMesh(new THREE.CylinderGeometry(0.008, 0.008, 0.12, 5), strapMat, sx, 2.13, -1.55);
  }
  // interior ceiling light strips (flicker during ride)
  const stripMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xf6ecd8, emissiveIntensity: 1.9, roughness: 0.4 });
  addMesh(new THREE.BoxGeometry(1.7, 0.04, 0.2), stripMat, -1.7, 2.39, -1.5);
  addMesh(new THREE.BoxGeometry(1.7, 0.04, 0.2), stripMat, 1.7, 2.39, -1.5);
  world.lamps.push({ mat: stripMat, light: null, baseIntensity: 0, baseEmissive: 1.9, group: 'train', name: 'trainStrip' });

  // colliders
  addCollider(-L / 2, -1.0, 0, 3.4, -0.25, 0.1, 'train');
  addCollider(1.0, L / 2, 0, 3.4, -0.25, 0.1, 'train');
  addCollider(-L / 2 - 0.2, -L / 2 + 0.1, 0, 3.4, -3.2, 0.1, 'train');
  addCollider(L / 2 - 0.1, L / 2 + 0.2, 0, 3.4, -3.2, 0.1, 'train');
  addCollider(-4.15, -3.7, 0, 2.6, -3.0, 0.0, 'trainInner');
  addCollider(3.7, 4.15, 0, 2.6, -3.0, 0.0, 'trainInner');
  addCollider(-3.4, 3.4, 0, 0.6, -2.9, -2.25, 'bench');
  addCollider(-3.7, -1.2, 0, 0.6, -0.8, -0.2, 'bench');
  addCollider(1.2, 3.7, 0, 0.6, -0.8, -0.2, 'bench');
}

/* ================================================================== */
/* STAIRS                                                              */
/* ================================================================== */
function buildStairs(scene, M, world, addMesh, addCollider, quad, boxGeo, cx) {
  const W = 7.5, z0 = 8, z1 = 16, steps = 30;
  const rise = 5 / steps, run = 8 / steps;
  // merged into 2 draw calls per stairwell (was 60 meshes)
  const stepParts = [], stripParts = [];
  for (let i = 0; i < steps; i++) {
    const h = (i + 1) * rise;
    const zc = z0 + (i + 0.5) * run;
    stepParts.push({ geo: boxGeo(W, h, run + 0.01, 1.4), x: cx, y: h / 2, z: zc });
    stripParts.push({ geo: new THREE.BoxGeometry(W - 0.1, 0.03, 0.07), x: cx, y: h + 0.016, z: zc - run / 2 + 0.035 });
  }
  mergedMesh(scene, stepParts, M.concrete);
  mergedMesh(scene, stripParts, M.yellowLine);
  const H = 10.2;
  addMesh(quad(8, H, 2.4, 2.4), M.wallWhite, cx - W / 2, H / 2, 12, 0, Math.PI / 2);
  addMesh(quad(8, H, 2.4, 2.4), M.wallWhite, cx + W / 2, H / 2, 12, 0, -Math.PI / 2);
  addMesh(quad(8, 1.3, 1.5, 1.3), M.wallWainscot, cx - W / 2 + 0.02, 0.65, 12, 0, Math.PI / 2);
  addMesh(quad(8, 1.3, 1.5, 1.3), M.wallWainscot, cx + W / 2 - 0.02, 0.65, 12, 0, -Math.PI / 2);
  addCollider(cx - W / 2 - 0.35, cx - W / 2, 0, H, z0, z1);
  addCollider(cx + W / 2, cx + W / 2 + 0.35, 0, H, z0, z1);
  // sloped handrails (pipes + brackets)
  for (const s of [-1, 1]) {
    const rail = addMesh(new THREE.CylinderGeometry(0.032, 0.032, 9.6, 8), M.metal, cx + s * (W / 2 - 0.14), 3.45 + 0.95, 12);
    rail.rotation.x = Math.atan2(5, 8) * -1;
    for (let k = 0; k < 5; k++) {
      const t = k / 4;
      const z = z0 + t * 8, y = t * 5 + 0.95;
      addMesh(new THREE.BoxGeometry(0.05, 0.9, 0.05), M.metalDark, cx + s * (W / 2 - 0.1), y - 0.4, z);
    }
  }
  // wall light strips along steps
  const stripMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffedc8, emissiveIntensity: 1.15, roughness: 0.5 });
  for (const zz of [10, 14]) {
    for (const s of [-1, 1]) {
      addMesh(new THREE.BoxGeometry(0.1, 0.06, 0.9), stripMat, cx + s * (W / 2 - 0.06), ((zz - z0) / 8 * 5) + 1.5, zz);
    }
  }
  world.lamps.push({ mat: stripMat, light: null, baseIntensity: 0, baseEmissive: 1.15, group: 'stair', name: 'stairStrip' });
}

/* ================================================================== */
/* RESTROOM + DIRTY MIRROR                                             */
/* ================================================================== */
function buildRestroom(scene, M, bank, world, addMesh, addCollider, quad, boxGeo, tex, graffitiTex) {
  const x0 = -29.9, x1 = -21.1, z0 = 30.1, z1 = 43.0, fy = 5, H = 3.0, top = fy + H;
  addMesh(quad(8.8, 12.9, 1.4, 1.4), M.restroomTile, -25.5, fy + 0.02, 36.55, -Math.PI / 2);
  // puddles on floor
  for (const [px, pz, pw, pd] of [[-24.5, 36.8, 2.4, 1.5], [-27.0, 33.2, 1.6, 1.0], [-24.0, 39.6, 1.8, 1.2]]) {
    addMesh(new THREE.CircleGeometry(1, 18), M.puddle, px, fy + 0.028, pz, -Math.PI / 2).scale.set(pw / 2, pd / 2, 1);
  }
  const pMat = M.wallWhite;
  addMesh(boxGeo(0.22, H, 4.0, 1.9), pMat, -21.1, fy + H / 2, 32.0);
  addMesh(boxGeo(0.22, H, 6.0, 1.9), pMat, -21.1, fy + H / 2, 40.0);
  addMesh(boxGeo(0.22, 0.7, 3.0, 1.9), pMat, -21.1, top - 0.35, 35.5);
  addMesh(boxGeo(8.9, H, 0.22, 1.9), pMat, -25.55, fy + H / 2, 30.1);
  // tile wainscot inside restroom on partition walls
  addMesh(quad(4.0, 1.1, 1.4, 1.1), M.wallWainscot, -20.97, fy + 0.55, 32.0, 0, Math.PI / 2);
  addMesh(quad(6.0, 1.1, 1.4, 1.1), M.wallWainscot, -20.97, fy + 0.55, 40.0, 0, Math.PI / 2);
  addMesh(quad(8.9, 1.1, 1.4, 1.1), M.wallWainscot, -25.55, fy + 0.55, 30.24);
  addMesh(quad(8.9, 3.0, 2, 2), M.restroomTile, -25.55, fy + 1.5, 42.9, 0, Math.PI);
  addMesh(quad(8.9, 3.0, 2, 2), M.restroomTile, x0, fy + 1.5, 36.55, 0, Math.PI / 2);
  addMesh(quad(13.0, 3.0, 2, 2), M.restroomTile, -25.5, fy + 1.5, 30.24, 0, 0);
  addMesh(quad(8.9, 13.0, 2.0, 2.0), M.ceiling, -25.5, top, 36.55, Math.PI / 2);
  // colliders
  addCollider(-21.3, -20.9, fy, top, 30.0, 34.0, 'restroom');
  addCollider(-21.3, -20.9, fy, top, 37.0, 43.0, 'restroom');
  addCollider(-21.3, -20.9, top - 0.7, top, 34.0, 37.0, 'restroom');
  addCollider(-30.0, -21.0, fy, top, 29.99, 30.22, 'restroom');
  // door frame
  addMesh(new THREE.BoxGeometry(0.14, 2.3, 0.12), M.frame, -21.1, fy + 1.15, 34.0);
  addMesh(new THREE.BoxGeometry(0.14, 2.3, 0.12), M.frame, -21.1, fy + 1.15, 37.0);
  addMesh(new THREE.BoxGeometry(0.14, 0.12, 3.1), M.frame, -21.1, fy + 2.3, 35.5);
  // restroom sign above door (east face)
  addMesh(new THREE.PlaneGeometry(2.4, 0.66), tex(makeCanvasTexture(512, 140, (ctx, w, h) => {
    ctx.fillStyle = '#0e1a2c'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#4aa3ff'; ctx.fillRect(0, 0, 150, h); ctx.fillStyle = '#ff7c8a'; ctx.fillRect(w - 150, 0, 150, h);
    ctx.fillStyle = '#fff'; ctx.font = `900 54px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('WC', 75, 74); ctx.fillText('WC', w - 75, 74);
    ctx.font = `900 46px ${FONT}`; ctx.fillText('화장실 お手洗い', w / 2, 48);
    ctx.font = `600 28px ${FONT}`; ctx.fillText('RESTROOM', w / 2, 98);
  })), -20.96, fy + 2.75, 35.5, 0, Math.PI / 2);

  // sinks along west wall
  addMesh(boxGeo(0.75, 0.82, 6.2, 1.2), M.metal, -29.5, fy + 0.41, 36.5);
  addMesh(boxGeo(0.85, 0.07, 6.4, 1.2), M.ceramic, -29.5, fy + 0.85, 36.5);
  addCollider(-29.95, -29.05, fy, fy + 0.95, 33.3, 39.7, 'sink');
  for (const sz of [34.4, 36.5, 38.6]) {
    addMesh(new THREE.BoxGeometry(0.46, 0.14, 0.52), M.ceramic, -29.45, fy + 0.94, sz);
    addMesh(new THREE.BoxGeometry(0.36, 0.05, 0.4), M.dark, -29.45, fy + 1.01, sz);
    addMesh(new THREE.CylinderGeometry(0.025, 0.025, 0.26, 8), M.metal, -29.78, fy + 1.1, sz);
    addMesh(new THREE.BoxGeometry(0.2, 0.035, 0.035), M.metal, -29.68, fy + 1.22, sz);
  }
  // soap dispenser + paper towel + hand dryer
  addMesh(new THREE.BoxGeometry(0.1, 0.22, 0.14), M.white, -29.78, fy + 1.42, 35.45);
  addMesh(new THREE.BoxGeometry(0.18, 0.32, 0.26), new THREE.MeshStandardMaterial({ color: 0xbfc2c4, roughness: 0.4, metalness: 0.5 }), -29.7, fy + 1.55, 37.55);
  addMesh(new THREE.BoxGeometry(0.16, 0.2, 0.36), new THREE.MeshStandardMaterial({ color: 0xc8cacc, roughness: 0.4, metalness: 0.5 }), -29.72, fy + 1.45, 33.1);

  // ---- DIRTY REAL-TIME MIRROR (Reflector) on west wall ----
  const mirrorW = 5.0, mirrorH = 1.32;
  const shader = {
    name: MIRROR_SHADER.name,
    uniforms: THREE.UniformsUtils.clone(MIRROR_SHADER.uniforms),
    vertexShader: MIRROR_SHADER.vertexShader,
    fragmentShader: MIRROR_SHADER.fragmentShader,
  };
  const mirror = new Reflector(new THREE.PlaneGeometry(mirrorW, mirrorH), {
    clipBias: 0.003, textureWidth: IS_MOBILE_GPU ? 256 : 384, textureHeight: IS_MOBILE_GPU ? 160 : 240, color: 0xffffff, shader, multisample: 0,
  });
  mirror.visible = false;
  mirror.material.uniforms.color.value.set(0xd4d9d4);
  mirror.position.set(-29.83, fy + 1.64, 36.5);
  mirror.rotation.y = Math.PI / 2;
  scene.add(mirror);
  world.mirror = mirror;
  // frame
  addMesh(new THREE.BoxGeometry(0.08, mirrorH + 0.18, mirrorW + 0.18), M.frame, -29.88, fy + 1.64, 36.5);
  addMesh(new THREE.BoxGeometry(0.06, 0.12, mirrorW + 0.3), M.metal, -29.82, fy + 1.64 + mirrorH / 2 + 0.09, 36.5);
  // light bar over mirror
  const barMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xdaf2ff, emissiveIntensity: 1.0, roughness: 0.5 });
  addMesh(new THREE.BoxGeometry(0.07, 0.055, mirrorW), barMat, -29.75, fy + 2.54, 36.5);
  world.lamps.push({ mat: barMat, light: null, baseIntensity: 0, baseEmissive: 1.0, group: 'restroom', name: 'mirrorBar', flickerProne: true });

  // graffiti scrawl on north wall
  addMesh(new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshBasicMaterial({ map: graffitiTex(), transparent: true, depthWrite: false, toneMapped: false }), -25.2, fy + 1.75, 30.26);

  // toilet stalls along south side — the MIDDLE stall (x -26.6..-24.6) is enterable and doubles as a hiding spot
  for (const sx of [-28.6, -26.6, -24.6, -22.6]) {
    addMesh(boxGeo(0.08, 2.0, 1.55, 1.2), M.shutter, sx, fy + 1.0, 42.28);
  }
  addCollider(-26.68, -26.52, fy, fy + 2.0, 41.45, 43.0, 'stallWall');
  addCollider(-24.68, -24.52, fy, fy + 2.0, 41.45, 43.0, 'stallWall');
  addCollider(-28.9, -26.68, fy, fy + 2.0, 41.42, 41.58, 'stallFront');
  addCollider(-24.52, -22.3, fy, fy + 2.0, 41.42, 41.58, 'stallFront');
  addCollider(-30.0, -21.0, fy, top, 42.72, 43.0, 'restroom');
  // closed stall doors on the two neighbouring stalls
  for (const dx of [-27.6, -23.6]) {
    addMesh(boxGeo(1.0, 1.9, 0.05, 1.0), M.shutterRust, dx, fy + 0.98, 41.44, 0, 0.04, 0);
  }
  // header rail above the stall doors
  addMesh(boxGeo(6.4, 0.36, 0.09, 1.2), M.shutter, -25.6, fy + 2.12, 41.45);
  // middle stall: hinged door (animated: closes when hiding) + toilet
  const stallDoorPivot = new THREE.Group();
  stallDoorPivot.position.set(-26.05, fy, 41.45);
  scene.add(stallDoorPivot);
  {
    const panel = new THREE.Mesh(boxGeo(0.88, 1.86, 0.05, 1.0), M.shutterRust);
    panel.position.set(0.44, 0.98, 0); stallDoorPivot.add(panel);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.16, 0.04), M.metal);
    handle.position.set(0.78, 1.02, 0.045); stallDoorPivot.add(handle);
    // small "WC" / vacancy latch plate
    const latch = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.03, 0.05), M.metalDark);
    latch.position.set(0.78, 1.02, -0.04); stallDoorPivot.add(latch);
  }
  // toilet bowl + cistern inside the middle stall (west half) so it reads as a real stall
  {
    const tx = -25.25, tz = 42.55;
    addMesh(new THREE.CylinderGeometry(0.19, 0.14, 0.38, 12), M.ceramic, tx, fy + 0.19, tz);
    addMesh(new THREE.CylinderGeometry(0.21, 0.2, 0.06, 12), M.ceramic, tx, fy + 0.41, tz);
    addMesh(new THREE.CylinderGeometry(0.15, 0.15, 0.03, 12), M.dark, tx, fy + 0.445, tz);
    addMesh(new THREE.BoxGeometry(0.42, 0.42, 0.18), M.ceramic, tx, fy + 0.72, 42.78);
    addMesh(new THREE.CylinderGeometry(0.025, 0.025, 0.04, 8), M.metal, tx + 0.17, fy + 0.8, 42.68);
    addCollider(tx - 0.22, tx + 0.22, fy, fy + 0.45, tz - 0.22, tz + 0.22, 'toilet');
  }
  world.hideSpots.push({
    id: 3, type: 'stall', x: -25.85, z: 42.3, yaw: Math.PI,
    frontX: -25.85, frontZ: 41.3, standX: -25.85, standZ: 41.0,
    insideX: -25.85, insideZ: 42.35, insideYaw: 0,
    collider: null,
    door: { pivot: stallDoorPivot, open: -1.18, closed: 0.0, cur: -1.18 },
  });
  // mop & bucket near entrance corner
  addMesh(new THREE.CylinderGeometry(0.16, 0.13, 0.34, 12), M.yellowLine, -22.2, fy + 0.17, 30.8);
  addMesh(new THREE.CylinderGeometry(0.02, 0.02, 1.3, 6), M.rust, -22.1, fy + 1.0, 30.85, 0, 0, 0.14);
}

/* ================================================================== */
/* EXIT CORRIDORS                                                      */
/* ================================================================== */
function buildExit(scene, M, world, d, addMesh, addCollider, quad, boxGeo, tex) {
  const fy = 5, H = 3.4, CH = H + fy;
  const cx = d.axis === 'z' ? d.c : (d.dir < 0 ? -30 : 30);
  const cz = d.axis === 'z' ? 44 : d.c;
  const out = d.dir;
  const len = 10.5;
  const P = (u, w, y) => {
    if (d.axis === 'z') return [d.c + u, y, 44 + out * w];
    return [(d.dir < 0 ? -30 : 30) + out * w, y, d.c + u];
  };
  if (d.axis === 'z') {
    addMesh(quad(4.4, len, 1.6, 1.6), M.tunnelWet, d.c, fy + 0.01, 44 + out * len / 2, -Math.PI / 2);
    addMesh(quad(4.4, len, 1.6, 1.6), M.concreteDark, d.c, CH, 44 + out * len / 2, Math.PI / 2);
    for (const s of [-2.2, 2.2]) {
      addMesh(quad(len, H, 1.8, 1.8), M.tunnelWet, d.c + s, fy + H / 2, 44 + out * len / 2, 0, s < 0 ? Math.PI / 2 : -Math.PI / 2);
      addMesh(quad(len, 1.0, 1.4, 1.0), M.wallWainscot, d.c + s * 0.985, fy + 0.5, 44 + out * len / 2, 0, s < 0 ? Math.PI / 2 : -Math.PI / 2);
      addCollider(d.c + s - 0.25, d.c + s + 0.25, fy, CH + 2, Math.min(44, 44 + out * len), Math.max(44, 44 + out * len), 'exitWall');
    }
  } else {
    addMesh(quad(len, 4.4, 1.6, 1.6), M.tunnelWet, (d.dir < 0 ? -30 : 30) + out * len / 2, fy + 0.01, d.c, -Math.PI / 2);
    addMesh(quad(len, 4.4, 1.6, 1.6), M.concreteDark, (d.dir < 0 ? -30 : 30) + out * len / 2, CH, d.c, Math.PI / 2);
    const xBase = d.dir < 0 ? -30 : 30;
    for (const s of [-2.2, 2.2]) {
      addMesh(quad(len, H, 1.8, 1.8), M.tunnelWet, xBase + out * len / 2, fy + H / 2, d.c + s, 0, s < 0 ? 0 : Math.PI);
      addMesh(quad(len, 1.0, 1.4, 1.0), M.wallWainscot, xBase + out * len / 2, fy + 0.5, d.c + s * 0.985, 0, s < 0 ? 0 : Math.PI);
      addCollider(Math.min(xBase, xBase + out * len), Math.max(xBase, xBase + out * len), fy, CH + 2, d.c + s - 0.25, d.c + s + 0.25, 'exitWall');
    }
  }
  // header above opening on concourse side (CH..10.2)
  if (d.axis === 'z') {
    addMesh(quad(4.0, 10.2 - CH, 2, 2), M.wallWhite, d.c, (CH + 10.2) / 2, 43.9, 0, Math.PI);
  } else {
    const wx = d.dir < 0 ? -29.9 : 29.9;
    addMesh(quad(4.0, 10.2 - CH, 2, 2), M.concrete, wx, (CH + 10.2) / 2, d.c, 0, d.dir < 0 ? Math.PI / 2 : -Math.PI / 2);
  }
  // stairs rising away from concourse
  const steps = 28, rise = 5.0 / steps, run = 9.0 / steps;
  for (let i = 0; i < steps; i++) {
    const w = 1.0 + (i + 0.5) * run;
    const h = fy + (i + 1) * rise;
    const [px, , pz] = P(0, w, 0);
    addMesh(boxGeo(4.1, 0.2, run + 0.02, 1.4), M.concrete, px, h - 0.1, pz, 0, d.axis === 'x' ? Math.PI / 2 : 0);
    // yellow stair nosing
    const [nx, , nz] = P(0, w, 0);
    addMesh(new THREE.BoxGeometry(d.axis === 'z' ? 4.0 : 0.07, 0.03, d.axis === 'z' ? 0.07 : 4.0), M.yellowLine, nx, h + 0.002, nz, 0, 0, 0);
  }
  // handrails along corridor walls
  for (const s of [-2.0, 2.0]) {
    if (d.axis === 'z') {
      const rail = addMesh(new THREE.CylinderGeometry(0.03, 0.03, 10.4, 8), M.metal, P(s, 5.5, fy + 2.85)[0], fy + 2.85, P(s, 5.5, 0)[2]);
      rail.rotation.x = Math.PI / 2 - Math.atan2(5.0, 9.0) * out;
      addMesh(new THREE.CylinderGeometry(0.02, 0.02, 10.4, 6), M.rustDark, P(-s, 5.5, fy + 3.15)[0], fy + 3.15, P(-s, 5.5, 0)[2]).rotation.x = Math.PI / 2 - Math.atan2(5.0, 9.0) * out;
    } else {
      const rail = addMesh(new THREE.CylinderGeometry(0.03, 0.03, 10.4, 8), M.metal, P(s, 5.5, fy + 2.85)[0], fy + 2.85, P(s, 5.5, 0)[2]);
      rail.rotation.z = Math.PI / 2 + Math.atan2(5.0, 9.0) * out;
      addMesh(new THREE.CylinderGeometry(0.02, 0.02, 10.4, 6), M.rustDark, P(-s, 5.5, fy + 3.15)[0], fy + 3.15, P(-s, 5.5, 0)[2]).rotation.z = Math.PI / 2 + Math.atan2(5.0, 9.0) * out;
    }
  }
  // (corridor ceiling is kept clear of pipes so the stair view stays readable)
  // bright "outside night air" glow at the top of the visible stairs (just under the ceiling)
  const portalMat = new THREE.MeshBasicMaterial({ color: 0xcfe0f2, toneMapped: false, side: THREE.DoubleSide });
  world.exitPortalMats.push(portalMat);
  {
    const [px, , pz] = P(0, 5.4, 0);
    addMesh(new THREE.PlaneGeometry(3.95, 1.78), portalMat, px, fy + 2.54, pz, 0, d.axis === 'z' ? Math.PI : (d.dir < 0 ? Math.PI / 2 : -Math.PI / 2));
  }
  // stopper collider near stairs base
  if (d.axis === 'z') addCollider(d.c - 2.2, d.c + 2.2, fy, CH + 2, 44 + out * 7.2, 44 + out * 7.6, 'exitStop');
  else addCollider((d.dir < 0 ? -30 : 30) + out * 7.2, (d.dir < 0 ? -30 : 30) + out * 7.6, fy, CH + 2, d.c - 2.2, d.c + 2.2, 'exitStop');
  // gate portal frame
  const frameMat = M.metalDark;
  if (d.axis === 'z') {
    for (const s of [-1.85, 1.85]) addMesh(new THREE.BoxGeometry(0.35, H, 0.4), frameMat, d.c + s, fy + H / 2, 44.0);
    addMesh(new THREE.BoxGeometry(4.05, 0.3, 0.4), frameMat, d.c, CH - 0.15, 44.0);
  } else {
    const wx = d.dir < 0 ? -30 : 30;
    for (const s of [-1.85, 1.85]) addMesh(new THREE.BoxGeometry(0.4, H, 0.35), frameMat, wx, fy + H / 2, d.c + s);
    addMesh(new THREE.BoxGeometry(0.4, 0.3, 4.05), frameMat, wx, CH - 0.15, d.c);
  }
  // hazard stripe strip on corridor floor at threshold
  {
    const [px, , pz] = P(0, 0.55, 0);
    addMesh(new THREE.PlaneGeometry(3.6, 0.34), new THREE.MeshStandardMaterial({ map: hazardTex(), roughness: 0.8 }), px, fy + 0.03, pz, -Math.PI / 2, d.axis === 'z' ? 0 : Math.PI / 2, 0);
  }
  // big exit sign above opening
  const texGreen = exitSignTex(d.id, 'green');
  const texRed = exitSignTex(d.id, 'red');
  const signMat = new THREE.MeshBasicMaterial({ map: texGreen, toneMapped: false });
  const signW = 3.4, signH = 1.06;
  const signY = CH + 0.66;
  if (d.axis === 'z') {
    addMesh(new THREE.BoxGeometry(signW + 0.12, signH + 0.12, 0.12), M.frame, d.c, signY, 43.86);
    addMesh(new THREE.PlaneGeometry(signW, signH), signMat, d.c, signY, 43.78, 0, Math.PI);
    // small hanging sign under the big one
    addMesh(new THREE.BoxGeometry(1.9, 0.34, 0.06), M.frame, d.c, CH + 0.02, 43.74);
  } else {
    const wx = d.dir < 0 ? -29.86 : 29.86;
    addMesh(new THREE.BoxGeometry(0.12, signH + 0.12, signW + 0.12), M.frame, wx, signY, d.c);
    addMesh(new THREE.PlaneGeometry(signW, signH), signMat, d.dir < 0 ? wx + 0.08 : wx - 0.08, signY, d.c, 0, d.dir < 0 ? Math.PI / 2 : -Math.PI / 2);
  }
  // corridor lamps (turn red when blocked)
  const lampMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xc8ffd8, emissiveIntensity: 1.7, roughness: 0.5 });
  {
    const [px, , pz] = P(0, 2.2, 0);
    addMesh(new THREE.BoxGeometry(d.axis === 'z' ? 1.6 : 0.22, 0.08, d.axis === 'z' ? 0.22 : 1.6), lampMat, px, CH - 0.06, pz);
    const [px2, , pz2] = P(0, 4.6, 0);
    addMesh(new THREE.BoxGeometry(d.axis === 'z' ? 1.6 : 0.22, 0.08, d.axis === 'z' ? 0.22 : 1.6), lampMat, px2, CH - 0.06, pz2);
  }
  let trigger;
  if (d.axis === 'z') trigger = { minX: d.c - 1.75, maxX: d.c + 1.75, minZ: Math.min(44.55, 44 + out * 1.3), maxZ: Math.max(44.55, 44 + out * 1.3) };
  else trigger = { minX: Math.min((d.dir < 0 ? -30 : 30) + out * 0.55, (d.dir < 0 ? -30 : 30) + out * 1.4), maxX: Math.max((d.dir < 0 ? -30 : 30) + out * 0.55, (d.dir < 0 ? -30 : 30) + out * 1.3), minZ: d.c - 1.75, maxZ: d.c + 1.75 };
  return {
    id: d.id, axis: d.axis, dir: d.dir, c: d.c,
    cx: d.axis === 'z' ? d.c : (d.dir < 0 ? -30 : 30),
    cz: d.axis === 'z' ? 44 : d.c,
    guard: d.guard, trigger,
    signMat, texGreen, texRed, lampMat, portalMat, lampBaseEmissive: 1.7,
    hasMonster: false, blocked: false, discovered: false,
  };
}

/* ================================================================== */
/* VENDING MACHINE — 3D showcase cans + photo lower panel              */
/* ================================================================== */
let _canTexCache = null;
function getCanMats() {
  if (_canTexCache) return _canTexCache;
  _canTexCache = CAN_DEFS.map((d, i) => {
    const tx = canLabelTex(i);
    return new THREE.MeshStandardMaterial({
      map: tx, emissiveMap: tx, emissive: 0xffffff, emissiveIntensity: 0.5,
      roughness: 0.32, metalness: 0.35, color: 0xffffff,
    });
  });
  return _canTexCache;
}
function cropLowerPanel(bank, red) {
  const src = bank.single[red ? 'vending_red' : 'vending_blue'] && bank.single[red ? 'vending_red' : 'vending_blue'].image;
  const c = document.createElement('canvas'); c.width = 600; c.height = 420;
  const ctx = c.getContext('2d');
  try {
    if (src && src.width) ctx.drawImage(src, 0, src.height * 0.762, src.width, src.height * 0.238, 0, 0, 600, 420);
    else throw new Error('no image');
  } catch (e) {
    ctx.fillStyle = red ? '#a91f1a' : '#1c3f9e'; ctx.fillRect(0, 0, 600, 420);
  }
  // paint redraw details: bottom brand strip + sticker
  ctx.fillStyle = red ? '#8f1a16' : '#17337f'; ctx.fillRect(0, 358, 600, 62);
  ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fillRect(0, 358, 600, 4);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  t.generateMipmaps = false; t.minFilter = THREE.LinearFilter;
  return t;
}

function buildVending(scene, M, bank, v, addMesh, addCollider, boxGeo, glowTex, canLabelTex) {
  const g = new THREE.Group();
  g.position.set(v.x, v.y, v.z); g.rotation.y = v.ry;
  scene.add(g);
  const red = v.variant === 'red';
  const accent = red ? 0xb0201a : 0x1c3f9e;
  const bodyMat = new THREE.MeshStandardMaterial({
    map: bank.tex.metal_plate.diff, normalMap: bank.tex.metal_plate.nor, roughnessMap: bank.tex.metal_plate.rough,
    color: accent, metalness: 0.5, roughness: 0.42,
  });
  const body = new THREE.Mesh(boxGeo(1.02, 1.86, 0.66, 1.0), bodyMat);
  body.position.set(0, 0.93, 0); g.add(body);
  // plinth
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.06, 0.7), M.metalDark);
  plinth.position.set(0, 0.03, 0); g.add(plinth);
  // side trim strips
  for (const sx of [-0.5, 0.5]) {
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.8, 0.05), new THREE.MeshStandardMaterial({ color: 0xe4e4de, roughness: 0.4, metalness: 0.4 }));
    trim.position.set(sx, 0.95, 0.325); g.add(trim);
  }
  // ---- showcase recess ----
  const showY0 = 0.86, showY1 = 1.79, showCX = 0, showW = 0.9;
  // dark inner box shell
  const innerMat = new THREE.MeshStandardMaterial({ color: 0x14161a, roughness: 0.6, metalness: 0.3 });
  const backW = showW, backH = showY1 - showY0;
  // bright backlit panel (the showcase glow)
  const lightPanelMat = new THREE.MeshBasicMaterial({ color: 0x93a4b4, toneMapped: false });
  const backPanel = new THREE.Mesh(new THREE.PlaneGeometry(backW - 0.03, backH - 0.04), lightPanelMat);
  backPanel.position.set(0, (showY0 + showY1) / 2, 0.337); g.add(backPanel);
  // inner side walls & top/bottom of showcase
  for (const sx of [-1, 1]) {
    const sw = new THREE.Mesh(new THREE.BoxGeometry(0.02, backH, 0.08), innerMat);
    sw.position.set(sx * (backW / 2), (showY0 + showY1) / 2, 0.374); g.add(sw);
  }
  const st = new THREE.Mesh(new THREE.BoxGeometry(backW, 0.02, 0.08), innerMat); st.position.set(0, showY1, 0.374); g.add(st);
  const sb = new THREE.Mesh(new THREE.BoxGeometry(backW, 0.02, 0.08), innerMat); sb.position.set(0, showY0, 0.374); g.add(sb);
  // shelves + 3D cans (6 per row × 3 rows) — merged per material (36 meshes → a few draw calls)
  const canMats = getCanMats();
  const rowH = backH / 3;
  const canGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.125, 12);
  const showcaseCans = [];
  const shelfParts = [], railParts = [];
  const canBuckets = new Map();
  for (let r = 0; r < 3; r++) {
    const shelfY = showY0 + 0.045 + r * rowH;
    shelfParts.push({ geo: new THREE.BoxGeometry(backW - 0.02, 0.016, 0.075), x: 0, y: shelfY, z: 0.373 });
    for (let i = 0; i < 6; i++) {
      const cx2 = -0.375 + i * 0.15;
      const mi = (r * 3 + i * 5 + (red ? 0 : 3)) % canMats.length;
      if (!canBuckets.has(mi)) canBuckets.set(mi, []);
      canBuckets.get(mi).push({ geo: canGeo.clone(), x: cx2 + (r % 2 ? 0.02 : 0), y: shelfY + 0.07, z: 0.377, ry: i * 0.7 + r * 1.3 });
    }
    railParts.push({ geo: new THREE.BoxGeometry(backW - 0.02, 0.02, 0.012), x: 0, y: shelfY - 0.005, z: 0.414 });
  }
  mergedMesh(g, shelfParts, new THREE.MeshStandardMaterial({ color: 0x7e858c, roughness: 0.4, metalness: 0.55 }));
  mergedMesh(g, railParts, new THREE.MeshBasicMaterial({ color: 0xdbe6ee, toneMapped: false }));
  for (const [mi, parts] of canBuckets) showcaseCans.push(mergedMesh(g, parts, canMats[mi]));
  canGeo.dispose();
  // glass front
  const glassMat = new THREE.MeshStandardMaterial({ color: 0xcfe6f2, transparent: true, opacity: 0.10, roughness: 0.04, metalness: 0.4, depthWrite: false });
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(backW, backH), glassMat);
  glass.position.set(0, (showY0 + showY1) / 2, 0.424); g.add(glass);
  // glass reflection streak
  const streak = new THREE.Mesh(new THREE.PlaneGeometry(0.18, backH * 1.1), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.07, depthWrite: false }));
  streak.position.set(-0.2, (showY0 + showY1) / 2, 0.426); streak.rotation.z = -0.38; g.add(streak);
  // showcase frame (dark bezel)
  const fr = M.frame;
  const frameParts = [
    [backW + 0.06, 0.035, 0.09, 0, showY1 + 0.015, 0.395],
    [backW + 0.06, 0.035, 0.09, 0, showY0 - 0.015, 0.395],
    [0.035, backH + 0.06, 0.09, -(backW / 2 + 0.015), (showY0 + showY1) / 2, 0.395],
    [0.035, backH + 0.06, 0.09, (backW / 2 + 0.015), (showY0 + showY1) / 2, 0.395],
  ];
  mergedMesh(g, frameParts.map(([w, h, dd, x, y, z]) => ({ geo: new THREE.BoxGeometry(w, h, dd), x, y, z })), fr);
  // top light bar
  const topMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: red ? 0xffdcd0 : 0xcfe4ff, emissiveIntensity: 2.0, roughness: 0.4 });
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.045, 0.07), topMat);
  top.position.set(0, 1.845, 0.36); g.add(top);
  // glow sprite
  const glowMat = new THREE.SpriteMaterial({
    map: glowTex(red ? 'rgba(255,190,150,0.5)' : 'rgba(150,200,255,0.5)'),
    blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.42,
  });
  const glow = new THREE.Sprite(glowMat);
  glow.scale.set(2.4, 2.7, 1); glow.position.set(0, 1.1, 0.62); g.add(glow);

  // ---- control panel strip (y 0.46..0.82) ----
  const ctrl = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.34, 0.02), new THREE.MeshStandardMaterial({ color: 0x1c1f24, roughness: 0.45, metalness: 0.5 }));
  ctrl.position.set(0, 0.64, 0.339); g.add(ctrl);
  // illuminated buttons (2 rows x 8) — merged into 2 meshes (on / off)
  {
    const onParts = [], offParts = [];
    for (let r = 0; r < 2; r++) for (let i = 0; i < 8; i++) {
      const on = (i + r) % 3 !== 0;
      (on ? onParts : offParts).push({ geo: new THREE.BoxGeometry(0.052, 0.036, 0.012), x: -0.36 + i * 0.072, y: 0.72 - r * 0.07, z: 0.352 });
    }
    mergedMesh(g, onParts, new THREE.MeshBasicMaterial({ color: 0xdfe8ee, toneMapped: false }));
    mergedMesh(g, offParts, new THREE.MeshBasicMaterial({ color: 0x50565c, toneMapped: false }));
  }
  // coin slot, bill acceptor, change return, LCD
  const coinSlot = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.02), new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: 0.3, metalness: 0.8 }));
  coinSlot.position.set(0.31, 0.62, 0.352); g.add(coinSlot);
  const coinHole = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.06, 0.012), M.dark); coinHole.position.set(0.31, 0.63, 0.363); g.add(coinHole);
  const bill = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.05, 0.015), new THREE.MeshStandardMaterial({ color: 0x3a3f44, roughness: 0.4, metalness: 0.5 }));
  bill.position.set(0.31, 0.51, 0.352); g.add(bill);
  const lcd = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.05), new THREE.MeshBasicMaterial({ map: makeCanvasTexture(128, 48, (ctx, w, h) => {
    ctx.fillStyle = '#120c04'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#ffb648'; ctx.font = '700 26px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('¥130', w / 2, h / 2 + 1);
  }), toneMapped: false }));
  lcd.position.set(-0.31, 0.55, 0.353); g.add(lcd);
  // lower photo panel (cropped bottom part of real vending machine photo)
  const lowerTex = cropLowerPanel(bank, red);
  const lowerMat = new THREE.MeshStandardMaterial({ map: lowerTex, emissiveMap: lowerTex, emissive: 0xffffff, emissiveIntensity: 0.16, roughness: 0.5, metalness: 0.15 });
  const lower = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.44), lowerMat);
  lower.position.set(0, 0.25, 0.336); g.add(lower);

  // ---- dispenser tray + flap + falling can ----
  const trayBack = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.2, 0.06), M.dark);
  trayBack.position.set(0, 0.3, 0.36); g.add(trayBack);
  mergedMesh(g, [
    { geo: new THREE.BoxGeometry(0.76, 0.025, 0.16), x: 0, y: 0.2, z: 0.415 },
    { geo: new THREE.BoxGeometry(0.03, 0.2, 0.16), x: -0.375, y: 0.3, z: 0.415 },
    { geo: new THREE.BoxGeometry(0.03, 0.2, 0.16), x: 0.375, y: 0.3, z: 0.415 },
    { geo: new THREE.BoxGeometry(0.78, 0.025, 0.17), x: 0, y: 0.41, z: 0.41 },
  ], M.metalDark);
  const flap = new THREE.Group(); flap.position.set(0, 0.405, 0.485); g.add(flap);
  const flapMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.17), new THREE.MeshStandardMaterial({ color: 0x121418, roughness: 0.5, metalness: 0.3, side: THREE.DoubleSide, transparent: true, opacity: 0.92 }));
  flapMesh.rotation.x = -Math.PI / 2; flapMesh.position.z = -0.08; flap.add(flapMesh);

  // dispensed can (hidden until used)
  const dispMat = canMats[(red ? 0 : 4)];
  const can = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.12, 12), dispMat);
  can.position.set(0, 0.78, 0.40); can.visible = false; g.add(can);

  // collider (world AABB)
  const isRot = Math.abs(Math.sin(v.ry)) > 0.5;
  const hw = isRot ? 0.40 : 0.56, hd = isRot ? 0.56 : 0.40;
  addCollider(v.x - hw, v.x + hw, v.y, v.y + 1.9, v.z - hd, v.z + hd, 'vending');

  const fx = Math.sin(v.ry), fz = Math.cos(v.ry);
  return {
    x: v.x, z: v.z, y: v.y, ry: v.ry,
    frontX: v.x + fx * 0.74, frontZ: v.z + fz * 0.74,
    frontDirX: fx, frontDirZ: fz,
    group: g, frontMat: lowerMat, glowMat, glow, can, topMat, lightPanelMat, flap, showcaseCans,
    cooldownUntil: 0, canTimer: 0, dispenseAnim: 0, variant: v.variant,
  };
}

/* ================================================================== */
/* LIGHTS                                                              */
/* ================================================================== */
function buildLights(scene, M, world, addMesh) {
  world.hemi = new THREE.HemisphereLight(0x7f93ad, 0x0c0e12, 0.3);
  scene.add(world.hemi);
  world.ambient = new THREE.AmbientLight(0x3a4450, 0.3);
  scene.add(world.ambient);

  const fixtureMatBase = (emissiveColor, intensity = 2.0) => new THREE.MeshStandardMaterial({
    color: 0xffffff, emissive: emissiveColor, emissiveIntensity: intensity, roughness: 0.4, metalness: 0.1,
  });
  const housingMat = M.metalDark;

  const addFixture = (x, y, z, len = 1.9, group = 'concourse', lightCfg = null, rotY = 0, emissiveColor = 0xfff1d6, dead = false) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rotY; scene.add(g);
    const housing = new THREE.Mesh(new THREE.BoxGeometry(len + 0.15, 0.09, 0.36), housingMat);
    housing.position.y = 0.03; g.add(housing);
    const mat = fixtureMatBase(emissiveColor, dead ? 0.08 : 2.0);
    const tube = new THREE.Mesh(new THREE.BoxGeometry(len, 0.05, 0.28), mat);
    tube.position.y = -0.035; g.add(tube);
    // hanging rods
    for (const sx of [-len / 2 + 0.15, len / 2 - 0.15]) {
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.28, 5), housingMat);
      rod.position.set(sx, 0.16, 0); g.add(rod);
    }
    let light = null;
    if (lightCfg && !dead) {
      light = new THREE.PointLight(lightCfg.color || 0xffe8c4, lightCfg.intensity, lightCfg.distance || 22, 2);
      light.position.set(x, y - 0.35, z);
      scene.add(light);
      // only the lights of the zone the player is actually in stay active (huge mobile GPU saving)
      world.gatedLights.push({ light, zone: group });
    }
    world.lamps.push({
      mat, light, baseIntensity: lightCfg ? lightCfg.intensity : 0, baseEmissive: dead ? 0.08 : 2.0,
      group, name: `${group}@${x},${z}`, flicker: 0, flickerProne: lightCfg ? !!lightCfg.prone : false,
    });
    return { mat, light };
  };

  // Platform: 9 fixtures across the lengthened platform, 2 live lights (the rest glow emissively only — mobile-friendly)
  for (const lx of [-39, -28, -15.5, -5.2, 5.2, 15.5, 28, 39]) {
    const cfg = lx === -15.5 ? { intensity: 17, distance: 18, color: 0xffe9c8, prone: true }
      : lx === 5.2 ? { intensity: 19, distance: 19, color: 0xffe6c2 } : null;
    addFixture(lx, 4.82, 4, 2.2, 'platform', cfg);
  }
  // East wing (ticket gates + coin lockers): 2 fixtures, 1 live light
  addFixture(34.2, 10.02, 23, 2.2, 'wing', { intensity: 26, distance: 24, color: 0xffe8c6, prone: true });
  addFixture(42.6, 10.02, 23, 2.2, 'wing', { intensity: 24, distance: 24, color: 0xffe8c6 }, 0, 0xfff1d6, false);
  // Concourse: 15 fixtures, only 5 live point lights now (was 9)
  const liveSet = new Set(['-24,21', '24,21', '0,21', '-12,39', '12,39']);
  const proneSet = new Set(['-24,21', '0,21', '12,30', '24,39']);
  for (const cz of [21, 30, 39]) {
    for (const cx of [-24, -12, 0, 12, 24]) {
      const key = `${cx},${cz}`;
      const live = liveSet.has(key);
      const dead = (cx === -12 && cz === 21) || (cx === 12 && cz === 21) || (cx === -12 && cz === 39) || (cx === 12 && cz === 39);
      const cfg = live ? { intensity: 34, distance: 28, color: 0xffe8c6, prone: proneSet.has(key) } : null;
      addFixture(cx, 10.02, cz, 2.4, 'concourse', cfg, 0, 0xfff1d6, dead);
    }
  }
  // Restroom — cold flickering light
  addFixture(-25.5, 7.84, 36.5, 1.6, 'restroom', { intensity: 12.5, distance: 11, color: 0xd2e8ff, prone: true }, Math.PI / 2, 0xdff2ff);
  // Stairs — one live light on the west stairwell only (east is emissive-only); hung flush from the stairwell ceiling (y=10.2)
  for (const sx of [-23.75, 23.75]) {
    addFixture(sx, 10.02, 10.6, 1.8, 'stair', sx < 0 ? { intensity: 11, distance: 13, color: 0xffedcf, prone: true } : null, 0);
  }

  // Emergency battery lights (stay softly lit during blackouts) — all flush on real wall faces and off the stair openings / exit signs
  const emMat = new THREE.MeshStandardMaterial({ color: 0xdfe6ee, emissive: 0xcfe0f2, emissiveIntensity: 1.25, roughness: 0.5 });
  const emDefs = [
    [-19.2, 9.2, 16.13, 0], [19.2, 9.2, 16.13, 0], [-24, 9.3, 43.87, Math.PI], [7.0, 9.4, 43.87, Math.PI], [24, 9.3, 43.87, Math.PI],
    [-29.87, 9.2, 20.5, Math.PI / 2], [29.87, 9.2, 28.0, -Math.PI / 2],
    [-19.2, 4.4, 7.87, Math.PI], [19.2, 4.4, 7.87, Math.PI], [-14.5, 4.4, 7.87, Math.PI], [14.5, 4.4, 7.87, Math.PI],
  ];
  for (const [ex, ey, ez, ry] of emDefs) {
    const box = addMesh(new THREE.BoxGeometry(0.5, 0.16, 0.14), M.metalDark, ex, ey, ez, 0, ry);
    addMesh(new THREE.BoxGeometry(0.36, 0.07, 0.05), emMat, ex + Math.sin(ry) * 0.07, ey - 0.02, ez + Math.cos(ry) * 0.07, 0, ry);
    // small lamp record (no point light) so it dims during flicker slightly
  }
  world.lamps.push({ mat: emMat, light: null, baseIntensity: 0, baseEmissive: 1.25, group: 'emergency', name: 'emergencyLamps' });
  // a single dim battery emergency light (gives shape to the darkness during blackouts)
  world.emergencyLights = [];
  for (const [lx, ly, lz, inten, dist] of [[0, 8.4, 27, 5.0, 24]]) {
    const l = new THREE.PointLight(0xbfd4ea, inten, dist, 2);
    l.position.set(lx, ly, lz); scene.add(l);
    world.emergencyLights.push({ light: l, base: inten });
    world.gatedLights.push({ light: l, zone: 'emergency' });
  }

  // Train interior light (only active during the title / train intro)
  const trainLight = new THREE.PointLight(0xfff1d8, 5.5, 6.5, 2);
  trainLight.position.set(0, 2.1, -1.45);
  scene.add(trainLight);
  world.trainLight = trainLight;
  world.gatedLights.push({ light: trainLight, zone: 'train' });
}

/* ================================================================== */
/* PROPS & SIGNAGE                                                     */
/* ================================================================== */
function buildProps(scene, M, bank, world, addMesh, addCollider, quad, boxGeo, tex, K) {
  /* ---- station name signs ---- */
  const stMat = tex(K.stationSignTex());
  world.stationSignMat = stMat;
  // true double-faced hanging sign helper: box frame + two front-facing text planes (never mirrored) + ceiling rods
  const hangSign = (t, w, h, x, y, z, rodH, rodAt = 0.39) => {
    addMesh(new THREE.BoxGeometry(w + 0.08, h + 0.08, 0.06), M.frame, x, y, z);
    addMesh(new THREE.PlaneGeometry(w, h), t, x, y, z + 0.033);
    addMesh(new THREE.PlaneGeometry(w, h), t, x, y, z - 0.033, 0, Math.PI);
    if (rodH > 0) {
      const top = y + h / 2 + 0.02;
      for (const s of [-1, 1]) {
        addMesh(new THREE.CylinderGeometry(0.018, 0.018, rodH, 6), M.metalDark, x + s * w * rodAt, top + rodH / 2, z);
      }
    }
  };
  // hanging platform station signs (readable from both the platform side and the train side)
  for (const sx of [-7.5, 7.5]) {
    hangSign(stMat, 4.4, 0.95, sx, 3.95, 4.2, 0.57); // frame top 4.465 → ceiling y=5.0
  }
  // wall-mounted station signs
  addMesh(new THREE.PlaneGeometry(4.2, 0.9), stMat, 0, 4.15, 7.915, 0, Math.PI);
  addMesh(new THREE.PlaneGeometry(4.2, 0.9), stMat, 12, 8.5, 16.085);
  addMesh(new THREE.PlaneGeometry(4.2, 0.9), stMat, -7.0, 8.5, 16.085);

  /* ---- direction signs ---- */
  const d1 = tex(K.dirSignTex('← 1번 출구 · 2번 출구 ↓', '出口 1 / 出口 2  |  안전구역은 중앙'));
  hangSign(d1, 4.6, 0.68, -9, 9.2, 30, 0.66);
  const d2 = tex(K.dirSignTex('3번 출구 ↓ · 4번 출구 · 5번 출구 →', '出口 3 / 出口 4 / 出口 5  |  화장실 →'));
  hangSign(d2, 4.6, 0.68, 9, 9.2, 30, 0.66);
  // hanging "CONCOURSE ↑" signs above the stair openings — supported by two rods to the platform ceiling (y=5.0)
  const d3 = tex(K.dirSignTex('대합실 CONCOURSE ↑  出口 1~5', '全出口は上の階'));
  hangSign(d3, 3.6, 0.55, -23.75, 4.3, 7.82, 0.44);
  hangSign(d3, 3.6, 0.55, 23.75, 4.3, 7.82, 0.44);
  // platform wall right in front of the train doors: where to go once you step out
  const dEntry = tex(K.dirSignTex('← 1 · 2번 출구      대합실 CONCOURSE ↑      3 · 4 · 5번 출구 →', '出口 1 / 出口 2                    STAIRS                   出口 3 / 出口 4 / 出口 5'));
  addMesh(new THREE.BoxGeometry(4.86, 0.72, 0.05), M.frame, 0, 3.0, 7.915);
  addMesh(new THREE.PlaneGeometry(4.8, 0.66), dEntry, 0, 3.0, 7.886, 0, Math.PI);
  // yellow floor guide arrows leading to the stairs
  const arrowTex = (dir) => makeCanvasTexture(512, 160, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(216,178,32,0.92)'; ctx.strokeStyle = 'rgba(216,178,32,0.92)'; ctx.lineWidth = 14; ctx.lineCap = 'square';
    ctx.font = `900 64px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (dir < 0) {
      ctx.beginPath(); ctx.moveTo(150, 80); ctx.lineTo(48, 80); ctx.moveTo(86, 40); ctx.lineTo(44, 80); ctx.lineTo(86, 120); ctx.stroke();
      ctx.fillText('1 · 2번 출구', 330, 82);
    } else {
      ctx.beginPath(); ctx.moveTo(w - 150, 80); ctx.lineTo(w - 48, 80); ctx.moveTo(w - 86, 40); ctx.lineTo(w - 44, 80); ctx.lineTo(w - 86, 120); ctx.stroke();
      ctx.fillText('3 · 4 · 5번 출구', w - 330, 82);
    }
  });
  const arrowL = addMesh(new THREE.PlaneGeometry(2.4, 0.75), new THREE.MeshBasicMaterial({ map: arrowTex(-1), transparent: true, depthWrite: false, opacity: 0.85 }), -4.2, 0.03, 2.1, -Math.PI / 2, 0, 0);
  const arrowR = addMesh(new THREE.PlaneGeometry(2.4, 0.75), new THREE.MeshBasicMaterial({ map: arrowTex(1), transparent: true, depthWrite: false, opacity: 0.85 }), 4.2, 0.03, 2.1, -Math.PI / 2, 0, 0);
  arrowL.renderOrder = 2; arrowR.renderOrder = 2;

  /* ---- posters ---- */
  const poster = (key, w, h, x, y, z, ry = 0, glow = 0.26) => {
    const t = bank.single[key];
    const mat = new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: glow, roughness: 0.45 });
    addMesh(new THREE.BoxGeometry(w + 0.14, h + 0.14, 0.07), M.frame, x, y, z, 0, ry);
    const dx = Math.sin(ry) * 0.048, dz = Math.cos(ry) * 0.048;
    addMesh(new THREE.PlaneGeometry(w, h), mat, x + dx, y, z + dz, 0, ry);
  };
  poster('poster_platform', 1.7, 1.0, -15.5, 1.72, 7.90, Math.PI, 0.3);
  poster('poster_lasttrain', 1.5, 1.05, 15.5, 1.72, 7.90, Math.PI, 0.3);
  poster('poster_train', 1.6, 1.15, 3.0, 1.8, 7.90, Math.PI, 0.24);
  poster('poster_platform', 1.5, 0.95, -12.6, 1.7, 7.90, Math.PI, 0.3);
  poster('poster_train', 1.6, 1.15, 12.6, 1.75, 7.90, Math.PI, 0.3);
  poster('poster_train', 1.9, 1.4, 45.86, 7.35, 20.4, -Math.PI / 2, 0.28);
  poster('poster_platform', 1.9, 1.1, 29.9, 7.3, 40.8, -Math.PI / 2, 0.28);

  /* ---- concourse wall kiosks / shutters with signs ---- */
  const shutterBay = (x, z, ry, w, h, mat, titleTex) => {
    // rolling shutter plane + housing + guide rails + sign
    const g = new THREE.Group(); g.position.set(x, 5, z); g.rotation.y = ry; scene.add(g);
    const sh = new THREE.Mesh(boxGeo(w, h, 0.08, 1.6), mat); sh.position.set(0, h / 2, 0); g.add(sh);
    const box = new THREE.Mesh(new THREE.BoxGeometry(w + 0.2, 0.34, 0.24), M.metalDark); box.position.set(0, h + 0.17, 0.08); g.add(box);
    for (const sx of [-w / 2 - 0.05, w / 2 + 0.05]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.12, h + 0.2, 0.14), M.metalDark); rail.position.set(sx, (h + 0.2) / 2, 0.07); g.add(rail);
    }
    if (titleTex) {
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(w, 2.8), Math.min(w, 2.8) * 0.25), tex(titleTex));
      sign.position.set(0, h + 0.62, 0.106); g.add(sign);
      const sb = new THREE.Mesh(new THREE.BoxGeometry(Math.min(w, 2.8) + 0.1, Math.min(w, 2.8) * 0.25 + 0.1, 0.05), M.frame);
      sb.position.set(0, h + 0.62, 0.075); g.add(sb);
    }
    // base rail dark strip
    const base = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, 0.1), M.dark); base.position.set(0, 0.07, 0.02); g.add(base);
  };
  // south wall (facing -Z → ry = Math.PI): wall at z = 43.9
  shutterBay(-23.2, 43.84, Math.PI, 4.6, 2.9, M.shutterRust, K.shutterSignTex('売店 KIOSK', '営業終了 · CLOSED', '#8a6a52'));
  shutterBay(-6.4, 43.84, Math.PI, 3.6, 2.9, M.shutter, K.shutterSignTex('コインロッカー', 'COIN LOCKERS · 利用停止', '#6b8a9a'));
  shutterBay(6.4, 43.84, Math.PI, 3.6, 2.9, M.shutterRust, K.shutterSignTex('ラーメン 青葉', 'CLOSED · 深夜営業中止', '#a07050'));
  shutterBay(21.5, 43.84, Math.PI, 4.6, 2.9, M.shutter, K.shutterSignTex('不動産 駅前案内', 'CLOSED · 00:00 閉店', '#6b7a84'));
  // north wall (facing +Z → ry = 0): wall at z = 16.08
  shutterBay(-18.2, 16.12, 0, 2.6, 2.9, M.shutterRust, K.shutterSignTex('定期券うりば', 'TICKETS · 営業終了', '#8a6a52'));
  shutterBay(17.3, 16.10, 0, 2.4, 2.9, M.shutter, K.shutterSignTex('忘れ物預かり所', 'LOST & FOUND · CLOSED', '#6b8a9a'));
  // staff-only door on north wall (x 10.6)
  {
    const g = new THREE.Group(); g.position.set(10.6, 5, 16.1); scene.add(g);
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.2, 0.08), new THREE.MeshStandardMaterial({ color: 0x4d5458, roughness: 0.5, metalness: 0.45 }));
    door.position.set(0, 1.1, 0); g.add(door);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.26, 2.32, 0.05), M.frame); frame.position.set(0, 1.14, -0.03); g.add(frame);
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.1, 8), M.metal); knob.position.set(0.4, 1.05, 0.07); knob.rotation.x = Math.PI / 2; g.add(knob);
    const sgn = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.24), tex(K.shutterSignTex('관계자 외 출입금지', 'STAFF ONLY', '#9aa6ae'))); sgn.position.set(0, 1.75, 0.05); g.add(sgn);
  }

  /* ---- ticket machines row (north wall, x 5.4..7.6) ---- */
  for (let i = 0; i < 3; i++) {
    const tx = 5.35 + i * 1.12, tz = 16.42;
    const g = new THREE.Group(); g.position.set(tx, 5, tz); scene.add(g);
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.78, 0.6), new THREE.MeshStandardMaterial({ color: 0x3c4349, roughness: 0.45, metalness: 0.5 }));
    body.position.set(0, 0.89, 0); g.add(body);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 1.68), new THREE.MeshStandardMaterial({
      map: K.ticketFrontTex(i), emissiveMap: K.ticketFrontTex(i), emissive: 0xffffff, emissiveIntensity: 0.55, roughness: 0.4,
    }));
    face.position.set(0, 0.9, 0.306); g.add(face);
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.05, 0.06), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xd8ecff, emissiveIntensity: 1.8 }));
    lamp.position.set(0, 1.82, 0.3); g.add(lamp);
    addCollider(tx - 0.52, tx + 0.52, 5, 6.8, 16.1, 16.74, 'ticket');
  }

  /* ---- route map board on concourse north wall (flush, west of centre) & platform wall ---- */
  {
    const g = new THREE.Group(); g.position.set(-11.9, 7.3, 16.10); scene.add(g);
    const board = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.75, 0.08), M.frame); board.position.set(0, 0, 0); g.add(board);
    const map = new THREE.Mesh(new THREE.PlaneGeometry(3.24, 1.6), new THREE.MeshStandardMaterial({
      map: K.routeMapTex(), emissiveMap: K.routeMapTex(), emissive: 0xffffff, emissiveIntensity: 0.45, roughness: 0.5,
    }));
    map.position.set(0, 0, 0.05); g.add(map);
    // little spotlight bar sitting on the top edge of the frame
    const sp = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.05, 0.1), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff2d8, emissiveIntensity: 1.4 }));
    sp.position.set(0, 0.905, 0.06); g.add(sp);
  }
  // route map on platform wall (now on the real wall x -17.9, flush with z 7.94)
  {
    const g = new THREE.Group(); g.position.set(-17.9, 2.25, 7.90); g.rotation.y = Math.PI; scene.add(g);
    const board = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.45, 0.08), M.frame); g.add(board);
    const map = new THREE.Mesh(new THREE.PlaneGeometry(2.66, 1.32), new THREE.MeshStandardMaterial({ map: K.routeMapTex(), emissive: 0xffffff, emissiveIntensity: 0.35, roughness: 0.5 }));
    map.material.emissiveMap = map.material.map; map.position.set(0, 0, 0.05); g.add(map);
  }

  /* ---- PUBLIC PHONE BOOTHS — hiding spots (3 across the concourse) ---- */
  // Hiding logic lives in main.js: walk up to the front (+Z of the booth), press E / 사용.
  const boothDefs = [
    { x: -2.0, z: 17.35, yaw: 0 },        // north wall, centre (where the old office used to be)
    { x: 28.1, z: 18.6, yaw: 0 },         // east stair corner
    { x: 9.4, z: 42.45, yaw: Math.PI },   // south side, near exits 3/4
  ];
  const boothGlassMat = new THREE.MeshStandardMaterial({ color: 0xbfe0d8, transparent: true, opacity: 0.16, roughness: 0.08, metalness: 0.2, side: THREE.DoubleSide, depthWrite: false });
  const boothSignCache = {};
  boothDefs.forEach((bd, bi) => {
    const { x: bx, z: bz, yaw } = bd;
    const g = new THREE.Group(); g.position.set(bx, 5, bz); g.rotation.y = yaw; scene.add(g);
    // stainless frame posts + floor plate
    const postGeo = new THREE.BoxGeometry(0.07, 2.3, 0.07);
    const posts = mergedMesh(g, [[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]].map(([dx, dz]) => ({ geo: postGeo.clone(), x: dx, y: 1.15, z: dz })), M.metalDark);
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.05, 0.96), new THREE.MeshStandardMaterial({ color: 0x3b4046, roughness: 0.7, metalness: 0.4 })); plate.position.y = 0.03; g.add(plate);
    // green curved roof cap + dark trim
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.14, 1.06), M.greenPaint); top.position.set(0, 2.36, 0); g.add(top);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.06, 1.14), M.metalDark); roof.position.set(0, 2.46, 0); g.add(roof);
    // side glass panels + back panel
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 1.9), boothGlassMat); gl.rotation.y = Math.PI / 2; gl.position.set(-0.44, 1.25, 0); g.add(gl);
    const gl2 = gl.clone(); gl2.position.x = 0.44; g.add(gl2);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.86, 2.0, 0.05), M.greenPaint); back.position.set(0, 1.2, -0.45); g.add(back);
    // half-glass front door panels (left/right of the opening) so it reads as a booth
    const frontGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 1.5), boothGlassMat); frontGlass.position.set(0, 1.62, 0.45); g.add(frontGlass);
    const frontRail = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.07, 0.06), M.metalDark); frontRail.position.set(0, 0.86, 0.45); g.add(frontRail);
    const doorEdgeL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.86, 0.05), M.metal); doorEdgeL.position.set(-0.44, 0.44, 0.45); g.add(doorEdgeL);
    const doorEdgeR = doorEdgeL.clone(); doorEdgeR.position.x = 0.44; g.add(doorEdgeR);
    // phone unit with handset, keypad, coin slot + shelf
    const unitMat = new THREE.MeshStandardMaterial({ color: 0x9aa0a4, roughness: 0.4, metalness: 0.6 });
    const unit = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.5, 0.16), unitMat); unit.position.set(0, 1.35, -0.34); g.add(unit);
    const handset = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.26, 0.08), M.frame); handset.position.set(-0.24, 1.4, -0.28); g.add(handset);
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.32, 5), M.frame); cord.position.set(-0.24, 1.2, -0.3); cord.rotation.z = 0.15; g.add(cord);
    const keypad = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.14), new THREE.MeshStandardMaterial({ color: 0x6f7478, roughness: 0.55, metalness: 0.3 })); keypad.position.set(0.02, 1.28, -0.255); g.add(keypad);
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.04, 0.2), M.metalDark); shelf.position.set(0, 0.98, -0.32); g.add(shelf);
    // ceiling lamp strip (emissive, no point light) + sign above the door
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.035, 0.1), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xdfe9e4, emissiveIntensity: 1.5, roughness: 0.5 })); strip.position.set(0, 2.24, 0.05); g.add(strip);
    const signTex = boothSignCache.t || (boothSignCache.t = tex(K.shutterSignTex('公衆電話', 'PUBLIC TELEPHONE · 2004', '#7aa89a')));
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.2), signTex); sign.position.set(0, 2.05, 0.47); g.add(sign);
    // solid collider (also blocks monster line of sight → you are invisible while hidden inside)
    const collider = addCollider(bx - 0.52, bx + 0.52, 5, 7.5, bz - 0.52, bz + 0.52, 'payphone');
    const fx = Math.sin(yaw), fz = Math.cos(yaw);
    const spot = {
      id: bi, type: 'phone', x: bx, z: bz, yaw,
      frontX: bx + fx * 0.95, frontZ: bz + fz * 0.95,   // interaction spot
      standX: bx + fx * 0.86, standZ: bz + fz * 0.86,   // where a searching monster stops (nose to the glass)
      insideX: bx - fx * 0.1, insideZ: bz - fz * 0.1, insideYaw: yaw + Math.PI,  // player looks out through the door
      collider,
    };
    world.phoneBooths.push(spot);
    world.hideSpots.push(spot);
  });

  /* ---- benches ---- */
  const bench = (x, z, ry = 0, mat = M.seat) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
    const seat = new THREE.Mesh(boxGeo(2.6, 0.1, 0.46, 1.0), mat); seat.position.y = 0.46; g.add(seat);
    const back = new THREE.Mesh(boxGeo(2.6, 0.5, 0.08, 1.0), mat); back.position.set(0, 0.8, -0.22); g.add(back);
    for (const lx of [-1.05, 1.05]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.44, 0.4), M.metalDark); leg.position.set(lx, 0.22, 0); g.add(leg);
    }
  };
  // platform benches (y 0) — lifted copies for concourse need y=5; do manually
  bench(-4.2, 7.5); bench(4.2, 7.5);
  addCollider(-5.6, -2.8, 0, 0.9, 7.15, 7.85, 'bench');
  addCollider(2.8, 5.6, 0, 0.9, 7.15, 7.85, 'bench');
  // concourse benches (north wall, y=5)
  const benchAt = (x, y, z, ry, mat) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; scene.add(g);
    const seat = new THREE.Mesh(boxGeo(2.6, 0.1, 0.46, 1.0), mat); seat.position.y = 0.46; g.add(seat);
    const back = new THREE.Mesh(boxGeo(2.6, 0.5, 0.08, 1.0), mat); back.position.set(0, 0.8, 0.22); g.add(back);
    for (const lx of [-1.05, 1.05]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.44, 0.4), M.metalDark); leg.position.set(lx, 0.22, 0); g.add(leg);
    }
  };
  benchAt(-8.4, 5, 16.55, 0, M.seat); addCollider(-9.75, -7.05, 5, 5.9, 16.3, 16.85, 'bench');
  benchAt(8.4, 5, 16.55, 0, M.seatRed); addCollider(7.05, 9.75, 5, 5.9, 16.3, 16.85, 'bench');
  // benches near south wall between exits
  benchAt(-6.4, 5, 43.1, Math.PI, M.seat); addCollider(-7.75, -5.05, 5, 5.9, 42.8, 43.4, 'bench');
  benchAt(6.4, 5, 43.1, Math.PI, M.seatRed); addCollider(5.05, 7.75, 5, 5.9, 42.8, 43.4, 'bench');

  /* ---- trash bins ---- */
  for (const [bx, by, bz] of [[-9.3, 0, 7.5], [7.8, 0, 7.5], [-17.6, 5, 16.5], [12.6, 5, 16.5], [-20.3, 5, 43.2], [20.3, 5, 43.2]]) {
    addMesh(new THREE.CylinderGeometry(0.24, 0.2, 0.78, 12), M.metal, bx, by + 0.39, bz);
    addMesh(new THREE.CylinderGeometry(0.26, 0.26, 0.06, 12), M.metalDark, bx, by + 0.8, bz);
    addMesh(new THREE.CylinderGeometry(0.19, 0.19, 0.02, 12), M.dark, bx, by + 0.84, bz);
    addCollider(bx - 0.28, bx + 0.28, by, by + 0.85, bz - 0.28, bz + 0.28, 'bin');
  }

  /* ---- wet floor caution signs ---- */
  const wfMat = new THREE.MeshStandardMaterial({ map: K.wetFloorSignTex(), roughness: 0.6, emissive: 0xffffff, emissiveIntensity: 0.12 });
  const wf = (x, y, z, ry) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; scene.add(g);
    const a = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.66), wfMat); a.position.set(0, 0.34, 0.1); a.rotation.x = -0.20; g.add(a);
    const b = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.66), wfMat); b.position.set(0, 0.34, -0.1); b.rotation.x = 0.20; b.rotation.y = Math.PI; g.add(b);
    for (const s of [-1, 1]) {
      const side = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.66), new THREE.MeshStandardMaterial({ color: 0xc9a61a, roughness: 0.6, side: THREE.DoubleSide })); side.rotation.y = Math.PI / 2; side.position.set(s * 0.21, 0.34, 0); g.add(side);
    }
  };
  wf(-20.2, 5, 35.5, Math.PI / 2);
  wf(-19.6, 5, 36.9, Math.PI / 2);
  wf(1.4, 0, 4.6, 0.4);

  /* ---- cardboard boxes / clutter in corners ---- */
  const card = new THREE.MeshStandardMaterial({ color: 0x8a6c48, roughness: 0.95 });
  const cardDark = new THREE.MeshStandardMaterial({ color: 0x6c5438, roughness: 0.95 });
  const boxAt = (x, y, z, w, h, d, ry, mat) => {
    addMesh(new THREE.BoxGeometry(w, h, d), mat, x, y + h / 2, z, 0, ry, 0);
    addCollider(x - Math.max(w, d) / 2, x + Math.max(w, d) / 2, y, y + h, z - Math.max(w, d) / 2, z + Math.max(w, d) / 2, 'boxes');
  };
  boxAt(-29.0, 5, 27.2, 0.8, 0.7, 0.7, 0.2, card);
  boxAt(-28.6, 5.7, 27.3, 0.6, 0.5, 0.55, -0.15, cardDark);
  boxAt(28.9, 0, 2.0, 0.9, 0.8, 0.7, 0.1, card);
  boxAt(29.0, 5, 30.3, 0.7, 0.6, 0.7, 0.3, cardDark);
  boxAt(-20.4, 5, 31.0, 0.6, 0.55, 0.6, 0.5, card);

  /* ---- cleaning cart + mop bucket near restroom ---- */
  {
    const bx = -20.2, bz = 38.2;
    addMesh(new THREE.BoxGeometry(0.7, 0.5, 0.9), M.yellowLine, bx, 5.55, bz, 0, 0.1, 0);
    addMesh(new THREE.BoxGeometry(0.72, 0.06, 0.92), new THREE.MeshStandardMaterial({ color: 0x2a2c2f, roughness: 0.6 }), bx, 5.82, bz, 0, 0.1, 0);
    for (const [dx, dz] of [[-0.28, -0.36], [0.28, -0.36], [-0.28, 0.36], [0.28, 0.36]]) {
      addMesh(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 8), M.dark, bx + dx, 5.05, bz + dz);
      addMesh(new THREE.CylinderGeometry(0.015, 0.015, 0.9, 6), M.metal, bx + dx, 5.5, bz + dz);
    }
    addMesh(new THREE.CylinderGeometry(0.02, 0.02, 1.4, 6), M.rust, bx + 0.1, 6.45, bz - 0.2, 0, 0, 0.2);
    addCollider(bx - 0.45, bx + 0.45, 5, 6.2, bz - 0.55, bz + 0.55, 'cart');
  }

  /* ---- station clock (hanging, truly double faced so the dial never reads mirrored) ---- */
  const ckMat = new THREE.MeshBasicMaterial({ map: K.clockTex(), transparent: true, toneMapped: false });
  for (const [cy, cz, rodLen, rodCy] of [[9.35, 33.5, 0.82, 9.86], [4.05, 6.0, 0.74, 4.85]]) {
    const ckF = addMesh(new THREE.CircleGeometry(0.42, 32), ckMat, 0, cy, cz + 0.012);
    const ckB = addMesh(new THREE.CircleGeometry(0.42, 32), ckMat, 0, cy, cz - 0.012, 0, Math.PI);
    addMesh(new THREE.CylinderGeometry(0.012, 0.012, rodLen, 6), M.metalDark, 0, rodCy, cz);
    void ckF; void ckB;
  }

  /* ---- fire extinguisher boxes (floor-standing, flush on real walls) ---- */
  for (const [fx, fy, fz, ry] of [[-19.4, 0.45, 7.83, Math.PI], [19.3, 5.45, 16.17, 0], [-20.92, 5.45, 40.5, Math.PI / 2], [45.72, 5.45, 27.6, -Math.PI / 2]]) {
    addMesh(new THREE.BoxGeometry(0.7, 0.9, 0.22), M.redPaint, fx, fy, fz, 0, ry);
    addMesh(new THREE.PlaneGeometry(0.5, 0.66), tex(makeCanvasTexture(128, 160, (ctx, w, h) => {
      ctx.fillStyle = '#b32420'; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = '#f2f2ec'; ctx.lineWidth = 4; ctx.strokeRect(6, 6, w - 12, h - 12);
      ctx.fillStyle = '#f2f2ec'; ctx.font = `900 26px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('消火器', w / 2, 62);
      ctx.font = `700 20px ${FONT}`; ctx.fillText('FIRE', w / 2, 100);
    })), fx + Math.sin(ry) * 0.115, fy, fz + Math.cos(ry) * 0.115, 0, ry);
  }

  /* ---- security camera domes ---- */
  for (const [cx, cy, cz] of [[-12, 4.6, 2.2], [12, 4.6, 6.5], [-10, 9.9, 26], [10, 9.9, 38], [0, 9.9, 20], [-27, 9.9, 34]]) {
    addMesh(new THREE.SphereGeometry(0.14, 10, 8), M.dark, cx, cy, cz);
    addMesh(new THREE.CylinderGeometry(0.06, 0.06, 0.1, 8), M.metalDark, cx, cy + 0.12, cz);
  }

  /* ---- umbrella stand & vending recycling bins ---- */
  addMesh(new THREE.CylinderGeometry(0.2, 0.18, 0.55, 12), M.metal, -9.9, 0.3, 7.55);
  addCollider(-10.15, -9.65, 0, 0.9, 7.3, 7.8, 'bin');
}

/* ================================================================== */
/* TUNNEL SCENERY — wet concrete, sodium lamps, cables (ref photo mood) */
/* ================================================================== */
function buildTunnelScenery(scene, M, world, addMesh) {
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xfff0c8, emissive: 0xff9a1e, emissiveIntensity: 2.3, roughness: 0.42 });
  const amberDim = new THREE.MeshStandardMaterial({ color: 0xffe8b0, emissive: 0xff8a14, emissiveIntensity: 1.5, roughness: 0.5 });
  const gTex = glowTex('rgba(255,170,60,0.9)');
  const mkGlow = (x, y, z, sx, sy, op) => {
    const m = new THREE.SpriteMaterial({ map: gTex, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: op });
    const sp = new THREE.Sprite(m); sp.position.set(x, y, z); sp.scale.set(sx, sy, 1); sp.renderOrder = 2; scene.add(sp);
    return sp;
  };
  const housings = [], lamps = [], ribs = [], jboxes = [], leds = [], wallHousing = [], wallLamps = [], wallBoxes = [];
  // sodium wall lamps along the far track tunnel wall (z = -4.42)
  for (let lx = -40; lx <= 40; lx += 10) {
    housings.push({ geo: new THREE.BoxGeometry(0.55, 0.24, 0.14), x: lx, y: 2.85, z: -4.4 });
    lamps.push({ geo: new THREE.BoxGeometry(0.42, 0.14, 0.06), x: lx, y: 2.85, z: -4.31 });
    mkGlow(lx, 2.85, -4.18, 3.4, 3.4, 0.5);
  }
  for (let rx = -42; rx <= 42; rx += 11.5) ribs.push({ geo: new THREE.BoxGeometry(0.42, 6.2, 0.34), x: rx, y: 1.9, z: -4.32 });
  // damp streak band right above the pit floor (wet concrete PBR)
  addMesh(quad(88, 1.1, 3.2, 1.1), M.tunnelWet, 0, -0.55, -4.46, 0, 0);
  mergedMesh(scene, ribs, M.concreteDark);
  mergedMesh(scene, housings, M.metalDark);
  mergedMesh(scene, lamps, amberMat);
  // cable bundles running the length of the tunnel wall
  for (const [cy, cr, cm] of [[3.55, 0.045, M.dark], [3.72, 0.03, M.rustDark], [3.42, 0.025, M.metalDark], [4.05, 0.05, M.dark]]) {
    addMesh(new THREE.CylinderGeometry(cr, cr, 87, 6), cm, 0, cy, -4.4, 0, 0, Math.PI / 2);
  }
  for (const bx of [-33, -11, 11, 33]) {
    jboxes.push({ geo: new THREE.BoxGeometry(0.36, 0.5, 0.16), x: bx, y: 3.85, z: -4.34 });
    leds.push({ geo: new THREE.BoxGeometry(0.05, 0.05, 0.03), x: bx + 0.1, y: 4.0, z: -4.25 });
  }
  mergedMesh(scene, jboxes, M.metalDark);
  mergedMesh(scene, leds, new THREE.MeshBasicMaterial({ color: 0xff3020, toneMapped: false }));
  // amber wall lamps + cable runs along the platform south wall (outside stair openings)
  const segs = [[-42.5, -28.2], [-19.2, 19.2], [28.2, 42.5]];
  for (const [x0, x1] of segs) {
    const cx = (x0 + x1) / 2, len = x1 - x0;
    addMesh(new THREE.CylinderGeometry(0.035, 0.035, len, 6), M.dark, cx, 3.55, 7.87, 0, 0, Math.PI / 2);
    addMesh(new THREE.CylinderGeometry(0.022, 0.022, len, 6), M.rustDark, cx, 3.45, 7.87, 0, 0, Math.PI / 2);
    addMesh(new THREE.CylinderGeometry(0.04, 0.04, len, 6), M.metalDark, cx, 3.85, 7.9, 0, 0, Math.PI / 2);
  }
  for (const lx of [-40, -31, 31, 40]) {
    wallHousing.push({ geo: new THREE.BoxGeometry(0.46, 0.2, 0.12), x: lx, y: 4.05, z: 7.9 });
    wallLamps.push({ geo: new THREE.BoxGeometry(0.36, 0.11, 0.05), x: lx, y: 4.05, z: 7.84 });
    mkGlow(lx, 4.05, 7.72, 1.9, 1.9, 0.4);
  }
  for (const bx of [-38, -30, 30, 38]) wallBoxes.push({ geo: new THREE.BoxGeometry(0.3, 0.42, 0.14), x: bx, y: 3.1, z: 7.88 });
  mergedMesh(scene, wallHousing, M.metalDark);
  mergedMesh(scene, wallLamps, amberDim);
  mergedMesh(scene, wallBoxes, M.metalDark);
  world.lamps.push({ mat: amberMat, light: null, baseIntensity: 0, baseEmissive: 2.3, group: 'platform', name: 'tunnelLamps', flickerProne: true });
  world.lamps.push({ mat: amberDim, light: null, baseIntensity: 0, baseEmissive: 1.5, group: 'platform', name: 'tunnelWallLamps', flickerProne: true });
}

/* ================================================================== */
/* EAST WING — ticket gates & coin-locker corridor beyond the gates    */
/* ================================================================== */
function buildCoinLockers(scene, M, world, addMesh, addCollider, boxGeo, spec) {
  const g = new THREE.Group(); g.position.set(spec.x, 5, spec.z); g.rotation.y = spec.yaw; scene.add(g);
  const cols = 3, rows = 4, cw = 0.92, ch = 0.44, depth = 0.56;
  const W = cols * cw + 0.12, H = rows * ch + 0.14;
  const frameMat = M.metalDark;
  const body = new THREE.Mesh(boxGeo(W, H, depth, 1.1), frameMat); body.position.set(0, H / 2 + 0.04, 0); g.add(body);
  // warm light bar over the locker bank so the hiding spot reads in the dark
  const lampBar = new THREE.Mesh(new THREE.BoxGeometry(W * 0.86, 0.05, 0.08), new THREE.MeshBasicMaterial({ color: 0xfff2d8, toneMapped: false }));
  lampBar.position.set(0, H + 1.02, depth / 2 + 0.12); g.add(lampBar);
  const lampBarB = new THREE.Mesh(new THREE.BoxGeometry(W * 0.9, 0.09, 0.14), M.metalDark);
  lampBarB.position.set(0, H + 1.06, depth / 2 + 0.07); g.add(lampBarB);
  const doorMat = M.metal.clone(); doorMat.color.setHex(0xb8c0c6); doorMat.roughness = 0.34; doorMat.metalness = 0.85;
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x050607, roughness: 1 });
  const numberTex = makeCanvasTexture(256, 64, (ctx, w, h) => {
    ctx.fillStyle = '#20262c'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#e8e4d2'; ctx.font = `900 34px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('コインロッカー', w / 2, 22);
    ctx.fillStyle = '#9fc4e0'; ctx.font = '700 17px monospace'; ctx.fillText('COIN LOCKERS  ·  ¥300', w / 2, 50);
  });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 0.62), new THREE.MeshBasicMaterial({ map: numberTex, toneMapped: false }));
  sign.position.set(0, H + 0.52, depth / 2 + 0.03); g.add(sign);
  const signBack = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.72, 0.05), M.frame); signBack.position.set(0, H + 0.52, depth / 2); g.add(signBack);

  let hidePivot = null;
  const doorParts = [], knobParts = [], labelParts = [];
  const labelMat = new THREE.MeshStandardMaterial({ color: 0xc8c0a0, roughness: 0.6 });
  for (let r = 0; r < rows; r++) for (let c2 = 0; c2 < cols; c2++) {
    const dx = (c2 - (cols - 1) / 2) * cw, dy = 0.08 + r * ch + ch / 2;
    const isHide = (c2 === spec.hideCol && r === spec.hideRow);
    if (isHide) {
      // dark hollow recess + hinged steel door (closes when someone hides inside)
      const hollow = new THREE.Mesh(new THREE.BoxGeometry(cw - 0.06, ch - 0.06, 0.5), darkMat);
      hollow.position.set(dx, dy, -0.02); g.add(hollow);
      hidePivot = new THREE.Group();
      hidePivot.position.set(dx - (cw - 0.08) / 2, dy, depth / 2 + 0.02);
      g.add(hidePivot);
      const door = new THREE.Mesh(boxGeo(cw - 0.08, ch - 0.07, 0.035, 0.6), doorMat);
      door.position.set((cw - 0.08) / 2, 0, 0); hidePivot.add(door);
      const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.05, 8), M.dark);
      knob.rotation.x = Math.PI / 2; knob.position.set(cw - 0.2, 0, 0.04); hidePivot.add(knob);
      const slitParts = [];
      for (let k = -1; k <= 1; k++) slitParts.push({ geo: new THREE.BoxGeometry(cw - 0.32, 0.016, 0.012), x: (cw - 0.08) / 2, y: 0.06 + k * 0.05, z: 0.024 });
      mergedMesh(hidePivot, slitParts, M.dark);
      hidePivot.rotation.y = spec.doorOpen !== undefined ? spec.doorOpen : -1.35;
    } else {
      doorParts.push({ geo: boxGeo(cw - 0.08, ch - 0.07, 0.03, 0.6), x: dx, y: dy, z: depth / 2 + 0.01 });
      knobParts.push({ geo: new THREE.CylinderGeometry(0.018, 0.018, 0.04, 6), x: dx + cw * 0.32, y: dy, z: depth / 2 + 0.04, rx: Math.PI / 2 });
      labelParts.push({ geo: new THREE.BoxGeometry(0.16, 0.05, 0.01), x: dx, y: dy + 0.1, z: depth / 2 + 0.03 });
    }
  }
  // static locker fronts merged → 3 draw calls per bank (was ~33)
  if (doorParts.length) mergedMesh(g, doorParts, doorMat);
  if (knobParts.length) mergedMesh(g, knobParts, M.dark);
  if (labelParts.length) mergedMesh(g, labelParts, labelMat);
  // world-space collider for the locker bank
  const rot = Math.abs(Math.sin(spec.yaw)) > 0.5;
  const hw = rot ? depth / 2 + 0.02 : W / 2;
  const hd = rot ? W / 2 : depth / 2 + 0.02;
  const collider = addCollider(spec.x - hw, spec.x + hw, 5, 5 + H + 0.1, spec.z - hd, spec.z + hd, 'locker');
  const fx = Math.sin(spec.yaw), fz = Math.cos(spec.yaw);
  const spot = {
    id: spec.id, type: 'locker', x: spec.x, z: spec.z, yaw: spec.yaw,
    frontX: spec.x + fx * 0.95, frontZ: spec.z + fz * 0.95,
    standX: spec.x + fx * 0.86, standZ: spec.z + fz * 0.86,
    insideX: spec.x - fx * 0.2, insideZ: spec.z - fz * 0.2, insideYaw: spec.yaw + Math.PI,
    collider,
    door: hidePivot ? { pivot: hidePivot, open: spec.doorOpen !== undefined ? spec.doorOpen : -1.35, closed: 0.0, cur: spec.doorOpen !== undefined ? spec.doorOpen : -1.35 } : null,
  };
  world.hideSpots.push(spot);
  return spot;
}

function buildEastWing(scene, M, bank, world, addMesh, addCollider, quad, boxGeo, tex) {
  const X0 = 30, X1 = 46, Z0 = 16, Z1 = 30, fy = 5, H = 5.2, top = fy + H;
  const cx = (X0 + X1) / 2, cz = (Z0 + Z1) / 2, W = X1 - X0, D = Z1 - Z0;
  // floor (dark wet tile) + a few puddles
  const wingFloor = new THREE.MeshStandardMaterial({
    map: bank.tex.concourse_floor.diff, normalMap: bank.tex.concourse_floor.nor, roughnessMap: bank.tex.concourse_floor.rough,
    color: 0x969ca4, roughness: 0.30, metalness: 0.42, envMap: M.metal.envMap || null, envMapIntensity: 0.4,
  });
  addMesh(quad(W, D, 2.4, 2.4), wingFloor, cx, 5.0, cz, -Math.PI / 2);
  for (const [px, pz, pw, pd, rot] of [[36.5, 21.5, 3.4, 1.8, 0.2], [41.5, 26.2, 2.6, 1.4, -0.3], [44.2, 19.5, 1.9, 1.1, 0.1]]) {
    addMesh(new THREE.CircleGeometry(1, 20), M.puddle, px, 5.018, pz, -Math.PI / 2, 0, rot).scale.set(pw / 2, pd / 2, 1);
  }
  // ceiling + ribs + pipes
  addMesh(quad(W, D, 2.4, 2.4), M.ceilingDark, cx, top, cz, Math.PI / 2);
  mergedMesh(scene, [
    ...[34, 38, 42, 45].map((x) => ({ geo: new THREE.BoxGeometry(0.32, 0.36, D), x, y: 10.02, z: cz })),
    { geo: new THREE.BoxGeometry(W, 0.3, 0.32), x: cx, y: 10.04, z: 23 },
  ], M.concreteDark);
  addMesh(new THREE.CylinderGeometry(0.075, 0.075, W - 0.4, 8), M.rust, cx, 9.82, 16.6, 0, 0, Math.PI / 2);
  addMesh(new THREE.CylinderGeometry(0.055, 0.055, W - 0.4, 8), M.metalDark, cx, 9.86, 17.0, 0, 0, Math.PI / 2);
  addMesh(new THREE.CylinderGeometry(0.05, 0.05, W - 0.4, 8), M.metalDark, cx, 9.84, 29.2, 0, 0, Math.PI / 2);
  addMesh(new THREE.BoxGeometry(W - 0.4, 0.06, 0.34), M.metalDark, cx, 9.72, 23.2);

  // walls: north (Z0), east (X1), south (Z1) — white tile + dark wainscot, consistent with the concourse
  addMesh(quad(W, H, 2.2, 2.2), M.wallWhite, cx, fy + H / 2, Z0 + 0.06);
  addMesh(quad(W, 1.25, 1.6, 1.25), M.wallWainscot, cx, fy + 0.62, Z0 + 0.04);
  addMesh(new THREE.BoxGeometry(W, 0.07, 0.06), M.metalDark, cx, fy + 1.26, Z0 + 0.02);
  addCollider(X0, X1, fy, top, Z0 - 0.2, Z0 + 0.25);
  addMesh(quad(D, H, 2.2, 2.2), M.wallWhite, X1 - 0.06, fy + H / 2, cz, 0, -Math.PI / 2);
  addMesh(quad(D, 1.25, 1.6, 1.25), M.wallWainscot, X1 - 0.04, fy + 0.62, cz, 0, -Math.PI / 2);
  addMesh(new THREE.BoxGeometry(0.06, 0.07, D), M.metalDark, X1 - 0.02, fy + 1.26, cz);
  addCollider(X1 - 0.25, X1 + 0.2, fy, top, Z0, Z1);
  addMesh(quad(W, H, 2.2, 2.2), M.wallWhite, cx, fy + H / 2, Z1 - 0.06, 0, Math.PI);
  addMesh(quad(W, 1.25, 1.6, 1.25), M.wallWainscot, cx, fy + 0.62, Z1 - 0.04, 0, Math.PI);
  addMesh(new THREE.BoxGeometry(W, 0.07, 0.06), M.metalDark, cx, fy + 1.26, Z1 - 0.02);
  addCollider(X0, X1, fy, top, Z1 - 0.25, Z1 + 0.2);
  // concrete door header where the wing meets the main concourse (x = 30, z 16..30)
  addMesh(new THREE.BoxGeometry(0.5, 0.5, D), M.concreteDark, 30.0, top - 0.25, 23);

  // yellow tactile guidance strip from the concourse into the ticket gates
  addMesh(quad(6.2, 0.55, 0.55, 0.55), M.tactile, 29.2, 5.013, 23.1, -Math.PI / 2);

  // ---- TICKET GATES (改札口) at x = 32.45 ----
  const GX = 32.45;
  const gateBody = M.metal;
  const gateTop = M.frame;
  const greenLamp = new THREE.MeshBasicMaterial({ color: 0x4dff9c, toneMapped: false });
  const redLamp = new THREE.MeshBasicMaterial({ color: 0xff4030, toneMapped: false });
  const flapMat = new THREE.MeshStandardMaterial({ color: 0x86d8ff, transparent: true, opacity: 0.34, roughness: 0.1, metalness: 0.2, side: THREE.DoubleSide, depthWrite: false });
  const icMat = new THREE.MeshBasicMaterial({ color: 0x3f8cff, toneMapped: false });
  const gateZ = [17.35, 20.2, 23.25, 26.2, 28.65];
  const gateBodyParts = [], gateCapParts = [], greenParts = [], redParts = [], flapParts = [], darkParts = [], yelParts = [], icParts = [];
  gateZ.forEach((gz, gi) => {
    gateBodyParts.push({ geo: new THREE.BoxGeometry(0.82, 1.02, 0.52), x: GX, y: fy + 0.51, z: gz });
    gateCapParts.push({ geo: new THREE.BoxGeometry(0.86, 0.07, 0.56), x: GX, y: fy + 1.055, z: gz });
    const lp = gi % 2 === 0 ? redParts : greenParts;
    lp.push({ geo: new THREE.BoxGeometry(0.54, 0.045, 0.11), x: GX, y: fy + 1.1, z: gz + 0.17 });
    lp.push({ geo: new THREE.BoxGeometry(0.54, 0.045, 0.11), x: GX, y: fy + 1.1, z: gz - 0.17 });
    icParts.push({ geo: new THREE.BoxGeometry(0.2, 0.025, 0.24), x: GX + 0.12, y: fy + 1.1, z: gz });
    for (const sx of [-0.44, 0.44]) flapParts.push({ geo: new THREE.BoxGeometry(0.03, 0.42, 0.42), x: GX + sx, y: fy + 0.78, z: gz + 0.04, ry: sx < 0 ? 0.35 : -0.35 });
    darkParts.push({ geo: new THREE.BoxGeometry(0.02, 0.72, 0.36), x: GX - 0.42, y: fy + 0.5, z: gz });
    darkParts.push({ geo: new THREE.BoxGeometry(0.02, 0.72, 0.36), x: GX + 0.42, y: fy + 0.5, z: gz });
    yelParts.push({ geo: new THREE.BoxGeometry(0.84, 0.06, 0.05), x: GX, y: fy + 1.01, z: gz + 0.27 });
    addCollider(GX - 0.47, GX + 0.47, fy, fy + 1.16, gz - 0.4, gz + 0.4, 'gate');
  });
  mergedMesh(scene, gateBodyParts, gateBody);
  mergedMesh(scene, gateCapParts, gateTop);
  if (greenParts.length) mergedMesh(scene, greenParts, greenLamp);
  if (redParts.length) mergedMesh(scene, redParts, redLamp);
  mergedMesh(scene, flapParts, flapMat);
  mergedMesh(scene, darkParts, M.dark);
  mergedMesh(scene, yelParts, M.yellowLine);
  mergedMesh(scene, icParts, icMat);
  // hanging "改札口 TICKET GATES" sign over the gates
  const gateSignTex = makeCanvasTexture(768, 160, (ctx, w, h) => {
    ctx.fillStyle = '#0d1b2e'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#2f9cff'; ctx.fillRect(0, h - 16, w, 8);
    ctx.fillStyle = '#ffffff'; ctx.font = `900 62px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('改札口  北口', w / 2, 60);
    ctx.fillStyle = '#9fc4e8'; ctx.font = '700 30px monospace'; ctx.fillText('TICKET GATES  ·  NORTH EXIT', w / 2, 116);
  });
  addMesh(new THREE.BoxGeometry(3.6, 0.86, 0.07), M.frame, GX, 8.35, 23.1);
  addMesh(new THREE.PlaneGeometry(3.48, 0.76), new THREE.MeshBasicMaterial({ map: gateSignTex, toneMapped: false }), GX, 8.35, 23.14);
  addMesh(new THREE.PlaneGeometry(3.48, 0.76), new THREE.MeshBasicMaterial({ map: gateSignTex, toneMapped: false }), GX, 8.35, 23.06, 0, Math.PI);
  for (const sz of [21.5, 24.7]) addMesh(new THREE.CylinderGeometry(0.018, 0.018, 1.4, 6), M.metalDark, GX, 9.5, sz);

  // ---- coin locker banks (hiding spots) ----
  buildCoinLockers(scene, M, world, addMesh, addCollider, boxGeo, { id: 4, x: 39.6, z: 16.42, yaw: 0, hideCol: 1, hideRow: 1 });
  buildCoinLockers(scene, M, world, addMesh, addCollider, boxGeo, { id: 5, x: -17.8, z: 43.56, yaw: Math.PI, hideCol: 1, hideRow: 1 });

  // bench + poster inside the wing
  {
    const g = new THREE.Group(); g.position.set(43.2, 5, 28.4); g.rotation.y = Math.PI; scene.add(g);
    const seat = new THREE.Mesh(boxGeo(2.6, 0.1, 0.46, 0.45), M.moquette); seat.position.y = 0.46; g.add(seat);
    const back = new THREE.Mesh(boxGeo(2.6, 0.5, 0.08, 0.45), M.moquette); back.position.set(0, 0.8, 0.22); g.add(back);
    for (const lx of [-1.05, 1.05]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.44, 0.4), M.metalDark); leg.position.set(lx, 0.22, 0); g.add(leg); }
    addCollider(41.85, 44.55, 5, 5.9, 28.05, 28.72, 'bench');
  }
  const posterMat = new THREE.MeshStandardMaterial({ map: bank.single.poster_lasttrain, emissiveMap: bank.single.poster_lasttrain, emissive: 0xffffff, emissiveIntensity: 0.3, roughness: 0.45 });
  addMesh(new THREE.BoxGeometry(1.9, 1.34, 0.07), M.frame, 38.6, 7.35, 29.9, 0, Math.PI);
  addMesh(new THREE.PlaneGeometry(1.76, 1.2), posterMat, 38.6, 7.35, 29.85, 0, Math.PI);

  // props in the wing: ticket-purchase corner (vending-like fare machine) + trash bin
  {
    const bx = 36.6, bz = 29.35;
    addMesh(new THREE.BoxGeometry(0.95, 1.7, 0.55), new THREE.MeshStandardMaterial({ color: 0x3c4349, roughness: 0.42, metalness: 0.55, envMap: M.metal.envMap || null, envMapIntensity: 0.5 }), bx, 5.85, bz);
    addMesh(new THREE.PlaneGeometry(0.8, 0.5), new THREE.MeshBasicMaterial({ color: 0x9fd4ff, toneMapped: false }), bx, 6.35, bz - 0.285, 0, Math.PI);
    addMesh(new THREE.PlaneGeometry(0.8, 0.5), new THREE.MeshStandardMaterial({ color: 0x0c1a2a, roughness: 0.3 }), bx, 6.35, bz - 0.29, 0, Math.PI);
    addMesh(new THREE.BoxGeometry(0.8, 0.05, 0.06), new THREE.MeshBasicMaterial({ color: 0xffe0a0, toneMapped: false }), bx, 6.83, bz - 0.28);
    addCollider(bx - 0.5, bx + 0.5, 5, 6.75, bz - 0.3, bz + 0.32, 'ticket');
  }
  addMesh(new THREE.CylinderGeometry(0.24, 0.2, 0.78, 12), M.metal, 31.1, 5.39, 29.1);
  addMesh(new THREE.CylinderGeometry(0.26, 0.26, 0.06, 12), M.metalDark, 31.1, 5.8, 29.1);
  addCollider(30.8, 31.4, 5, 5.85, 28.8, 29.4, 'bin');
}

/* ================================================================== */
/* PLAYER PROXY (1st-person body seen only in the mirror)              */
/* ================================================================== */
function buildPlayerProxy(scene, world) {
  const g = new THREE.Group();
  const jacket = new THREE.MeshStandardMaterial({ color: 0x3a434d, roughness: 0.8, emissive: 0x1e252e, emissiveIntensity: 1.0 });
  const pants = new THREE.MeshStandardMaterial({ color: 0x252b33, roughness: 0.86, emissive: 0x12161b, emissiveIntensity: 0.85 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xd6c2ac, roughness: 0.6, emissive: 0x4a3f34, emissiveIntensity: 0.75 });
  const hair = new THREE.MeshStandardMaterial({ color: 0x1a1714, roughness: 0.75, emissive: 0x0c0a08, emissiveIntensity: 0.6 });
  const lens = new THREE.MeshBasicMaterial({ color: 0xfff3d2, toneMapped: false });
  const rim = new THREE.MeshBasicMaterial({ color: 0x5a7a94, transparent: true, opacity: 0.35, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false });
  // legs
  for (const sx of [-0.11, 0.11]) {
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.62, 4, 8), pants);
    leg.position.set(sx, 0.42, 0); g.add(leg);
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.09, 0.28), hair); shoe.position.set(sx, 0.05, 0.04); g.add(shoe);
  }
  // torso
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.21, 0.42, 4, 10), jacket);
  torso.scale.set(1.08, 1.0, 0.72); torso.position.y = 1.1; g.add(torso);
  // faint cool rim outline so the silhouette reads in the dark mirror
  const torsoRim = new THREE.Mesh(new THREE.CapsuleGeometry(0.225, 0.44, 4, 10), rim);
  torsoRim.scale.set(1.1, 1.0, 0.75); torsoRim.position.y = 1.1; g.add(torsoRim);
  // collar
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 0.1, 10), new THREE.MeshStandardMaterial({ color: 0x2c3238, roughness: 0.8 })); collar.position.y = 1.44; g.add(collar);
  // arms group (right arm holds flashlight forward)
  const armL = new THREE.Group(); armL.position.set(-0.27, 1.36, 0);
  const armLm = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.46, 4, 8), jacket); armLm.position.y = -0.28; armL.add(armLm);
  const handL = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), skin); handL.position.y = -0.56; armL.add(handL);
  g.add(armL);
  const armR = new THREE.Group(); armR.position.set(0.27, 1.36, 0);
  const armRm = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.46, 4, 8), jacket); armRm.position.set(0, -0.24, 0.06); armRm.rotation.x = 0.9; armR.add(armRm);
  const foreR = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.34, 4, 8), jacket); foreR.position.set(-0.02, -0.26, 0.34); foreR.rotation.x = 1.5; armR.add(foreR);
  const handR = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), skin); handR.position.set(-0.03, -0.26, 0.54); armR.add(handR);
  // flashlight
  const torch = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.034, 0.22, 10), hair); torch.rotation.x = Math.PI / 2; torch.position.set(-0.03, -0.24, 0.68); armR.add(torch);
  const torchLens = new THREE.Mesh(new THREE.CircleGeometry(0.036, 12), lens); torchLens.position.set(-0.03, -0.24, 0.795); armR.add(torchLens);
  const glowMat = new THREE.SpriteMaterial({ map: glowTex('rgba(255,238,200,0.95)'), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.85 });
  const torchGlow = new THREE.Sprite(glowMat); torchGlow.scale.set(0.55, 0.55, 1); torchGlow.position.set(-0.03, -0.24, 0.82); armR.add(torchGlow);
  g.add(armR);
  // head
  const head = new THREE.Group(); head.position.y = 1.6;
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.115, 14, 12), skin); skull.scale.set(0.92, 1.08, 0.96); head.add(skull);
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.122, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58), hair); hairCap.position.y = 0.012; hairCap.rotation.x = -0.16; head.add(hairCap);
  const headRim = new THREE.Mesh(new THREE.SphereGeometry(0.127, 14, 10), rim); headRim.scale.set(0.94, 1.1, 0.98); head.add(headRim);
  g.add(head);

  g.traverse((o) => { o.layers.set(1); });
  g.position.set(0, 0, -1.5);
  scene.add(g);
  world.proxy = { group: g, armL, armR, head, torso, torchGlow };
}

/* ================================================================== */
/* WAYPOINT GRAPH                                                      */
/* ================================================================== */
function buildWaypoints(world) {
  const N = [
    [-25, 4], [-15, 4], [-5, 4], [5, 4], [15, 4], [25, 4],
    [-23.7, 6.5], [-23.7, 10.5], [-23.7, 14.5], [-23.7, 18.2],
    [23.7, 6.5], [23.7, 10.5], [23.7, 14.5], [23.7, 18.2],
    [-15, 19.5], [-8, 19.5], [8, 19.5], [15, 19.5],
    [-15, 26], [-8, 26], [0, 26.6], [8, 26], [15, 26], [25, 26],
    [-17, 31], [-8, 31], [0, 31], [8, 31], [15, 31], [25, 31],
    [-17, 37], [-8, 37], [0, 37.5], [8, 37], [15, 37], [25, 37],
    [-15, 41.3], [-8, 41.3], [0, 42.2], [8, 41.3], [15, 41.3],
    [-23, 24.5], [27.2, 34], [-13, 41.9], [0, 43.0], [13, 41.9],
    // 46..52: platform extensions (west/east ends) + east wing beyond the ticket gates
    [-37, 4], [37, 4], [33.0, 22.5], [38.5, 18.9], [43.2, 22.5], [38.5, 27.2], [33.0, 27.2],
  ];
  const E = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [0, 6], [6, 7], [7, 8], [8, 9], [5, 10], [10, 11], [11, 12], [12, 13],
    [9, 14], [13, 17],
    [14, 15], [15, 16], [16, 17],
    [18, 19], [19, 20], [20, 21], [21, 22], [22, 23],
    [24, 25], [25, 26], [26, 27], [27, 28], [28, 29],
    [30, 31], [31, 32], [32, 33], [33, 34], [34, 35],
    [36, 37], [37, 38], [38, 39], [39, 40],
    [14, 18], [15, 19], [16, 21], [17, 22],
    [18, 24], [19, 25], [20, 26], [21, 27], [22, 28], [23, 29],
    [24, 30], [25, 31], [26, 32], [27, 33], [28, 34], [29, 35],
    [30, 36], [31, 37], [32, 38], [33, 39], [34, 40],
    [41, 18], [42, 29], [42, 35], [43, 36], [43, 37], [44, 38], [45, 40], [45, 39],
    [46, 0], [47, 5], [48, 23], [48, 49], [49, 50], [50, 51], [51, 52], [52, 48], [52, 23],
  ];
  world.waypoints = N.map(([x, z]) => ({ x, z }));
  world.graph = N.map(() => []);
  for (const [a, b] of E) { world.graph[a].push(b); world.graph[b].push(a); }
}

/* ------------------------------------------------------------------ */
/* physics helpers                                                     */
/* ------------------------------------------------------------------ */
export function floorY(world, x, z) {
  if (z < 8) {
    if (z < -0.1 && (x < -14.6 || x > 14.6)) return -1.15;
    return 0;
  }
  if (z < 16) {
    if ((x >= -27.6 && x <= -19.9) || (x >= 19.9 && x <= 27.6)) {
      return Math.max(0, Math.min(5, ((z - 8) / 8) * 5));
    }
    return 0;
  }
  return 5;
}


export function collideMove(world, pos, dx, dz, radius, height, feetY) {
  let nx = pos.x + dx;
  for (const c of world.colliders) {
    if (!c.enabled) continue;
    if (feetY + height <= c.minY + 0.05 || feetY + 0.35 >= c.maxY) continue;
    if (nx + radius > c.minX && nx - radius < c.maxX && pos.z + radius > c.minZ && pos.z - radius < c.maxZ) {
      if (dx > 0) nx = c.minX - radius; else if (dx < 0) nx = c.maxX + radius;
    }
  }
  pos.x = nx;
  let nz = pos.z + dz;
  for (const c of world.colliders) {
    if (!c.enabled) continue;
    if (feetY + height <= c.minY + 0.05 || feetY + 0.35 >= c.maxY) continue;
    if (pos.x + radius > c.minX && pos.x - radius < c.maxX && nz + radius > c.minZ && nz - radius < c.maxZ) {
      if (dz > 0) nz = c.minZ - radius; else if (dz < 0) nz = c.maxZ + radius;
    }
  }
  pos.z = nz;
}

export function hasLineOfSight(world, x1, y1, z1, x2, y2, z2) {
  const dx = x2 - x1, dy = y2 - y1, dz = z2 - z1;
  const dist = Math.hypot(dx, dz);
  const steps = Math.max(2, Math.ceil(dist / 0.8));
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const x = x1 + dx * t, y = y1 + dy * t, z = z1 + dz * t;
    for (const c of world.colliders) {
      if (!c.enabled) continue;
      if (c.tag === 'edge' || c.tag === 'vending' || c.tag === 'bench' || c.tag === 'bin' || c.tag === 'counter' || c.tag === 'ticket' || c.tag === 'boxes' || c.tag === 'cart') continue;
      if (x > c.minX && x < c.maxX && y > c.minY && y < c.maxY && z > c.minZ && z < c.maxZ) return false;
    }
  }
  return true;
}
