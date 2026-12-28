import * as THREE from '../vendor/three.module.min.js';

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (cur, target, lambda, dt) => lerp(cur, target, 1 - Math.exp(-lambda * dt));
export const rand = (a, b) => a + Math.random() * (b - a);
export const randInt = (a, b) => Math.floor(rand(a, b + 1));
export const easeOutCubic = t => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
export const easeInOutQuad = t => {
  t = clamp(t, 0, 1);
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
};
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

export function formatTime(sec) {
  sec = Math.max(0, sec);
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

// ---------------------------------------------------------------------------
// OBJ geometry loader (the v0.4 procedural meshes: v / vt / vn / polygonal f)
// ---------------------------------------------------------------------------
const objCache = new Map();

export async function loadOBJ(url) {
  if (objCache.has(url)) return objCache.get(url);
  const promise = (async () => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`OBJ load failed ${res.status}: ${url}`);
    const text = await res.text();
    const v = [], vt = [], vn = [];
    const pos = [], uv = [], nor = [];
    let hasNormal = false, hasUV = false;
    for (const raw of text.split('\n')) {
      const line = raw.trim();
      if (!line || line[0] === '#') continue;
      const p = line.split(/\s+/);
      if (p[0] === 'v') v.push([+p[1], +p[2], +p[3]]);
      else if (p[0] === 'vt') { vt.push([+p[1], +p[2]]); hasUV = true; }
      else if (p[0] === 'vn') { vn.push([+p[1], +p[2], +p[3]]); hasNormal = true; }
      else if (p[0] === 'f') {
        const idx = [];
        for (let i = 1; i < p.length; i++) {
          const q = p[i].split('/');
          let a = parseInt(q[0], 10); if (a < 0) a = v.length + a; else a -= 1;
          let b = q[1] ? parseInt(q[1], 10) : -1; if (b < 0 && q[1]) b = vt.length + b; else if (b > 0) b -= 1;
          let c = q[2] ? parseInt(q[2], 10) : -1; if (c < 0 && q[2]) c = vn.length + c; else if (c > 0) c -= 1;
          idx.push([a, b, c]);
        }
        for (let i = 1; i < idx.length - 1; i++) {
          for (const j of [0, i, i + 1]) {
            const [a, b, c] = idx[j];
            pos.push(v[a][0], v[a][1], v[a][2]);
            uv.push(b >= 0 ? vt[b][0] : 0, b >= 0 ? vt[b][1] : 0);
            nor.push(c >= 0 ? vn[c][0] : 0, c >= 0 ? vn[c][1] : 0, c >= 0 ? vn[c][2] : 1);
          }
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    if (!hasNormal) g.computeVertexNormals();
    g.computeBoundingBox();
    g.computeBoundingSphere();
    return g;
  })();
  objCache.set(url, promise);
  return promise;
}

export function objMesh(geometry, material) {
  const m = new THREE.Mesh(geometry, material);
  m.castShadow = false;
  m.receiveShadow = false;
  return m;
}

// ---------------------------------------------------------------------------
// Canvas helpers
// ---------------------------------------------------------------------------
export function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

export function drawCornerTicks(ctx, x, y, w, h, len, color, lw = 4) {
  ctx.save();
  ctx.strokeStyle = color; ctx.lineWidth = lw;
  ctx.beginPath();
  ctx.moveTo(x, y + len); ctx.lineTo(x, y); ctx.lineTo(x + len, y);
  ctx.moveTo(x + w - len, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + len);
  ctx.moveTo(x, y + h - len); ctx.lineTo(x, y + h); ctx.lineTo(x + len, y + h);
  ctx.moveTo(x + w - len, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y + h - len);
  ctx.stroke();
  ctx.restore();
}

export function makeSiteDecal(letter, colorCss) {
  return canvasTexture(1024, 1024, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const c = w / 2;
    // outer hazard band
    ctx.save();
    ctx.translate(c, c);
    ctx.strokeStyle = colorCss; ctx.globalAlpha = 0.9;
    ctx.lineWidth = 10;
    ctx.beginPath(); ctx.arc(0, 0, 466, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, 0, 420, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([26, 22]);
    ctx.beginPath(); ctx.arc(0, 0, 376, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    // cardinal ticks
    for (let i = 0; i < 48; i++) {
      const a = i / 48 * Math.PI * 2;
      const r1 = i % 4 === 0 ? 432 : 448;
      ctx.globalAlpha = i % 4 === 0 ? 0.9 : 0.45;
      ctx.lineWidth = i % 4 === 0 ? 6 : 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
      ctx.lineTo(Math.cos(a) * 466, Math.sin(a) * 466);
      ctx.stroke();
    }
    // faint inner sweep
    ctx.globalAlpha = 0.1; ctx.fillStyle = colorCss;
    ctx.beginPath(); ctx.arc(0, 0, 370, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
    // letter
    ctx.fillStyle = colorCss;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '900 430px "Barlow Condensed", "Arial Narrow", sans-serif';
    ctx.fillText(letter, 0, -4);
    // captions
    ctx.font = '700 52px "Barlow Condensed", sans-serif';
    ctx.letterSpacing = '14px';
    ctx.fillText('SITE ' + letter, 0, -298);
    ctx.font = '600 34px "Barlow Condensed", sans-serif';
    ctx.globalAlpha = 0.85;
    ctx.fillText('PROJECT ZERO · RANGE 03', 0, 326);
    ctx.restore();
  });
}

export function makePanelSign({ title, sub, code, accent = '#FF4655', width = 1024, height = 256, dark = false }) {
  return canvasTexture(width, height, (ctx, w, h) => {
    ctx.fillStyle = dark ? '#0F1923' : '#161d24';
    ctx.fillRect(0, 0, w, h);
    // subtle panel grid
    ctx.strokeStyle = 'rgba(236,232,225,0.055)'; ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 48) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    // red top stripe
    ctx.fillStyle = accent; ctx.fillRect(0, 0, w, 12);
    ctx.fillStyle = 'rgba(236,232,225,0.18)'; ctx.fillRect(36, h - 30, w - 72, 1);
    drawCornerTicks(ctx, 18, 18, w - 36, h - 36, 28, 'rgba(236,232,225,0.5)', 3);
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ECE8E1';
    ctx.font = `${Math.min(118, h * 0.46)}px "Barlow Condensed", "Arial Narrow", sans-serif`;
    ctx.fillText(title, 52, h * 0.5 + 4);
    if (sub) {
      ctx.fillStyle = '#9AA6B1';
      ctx.font = '600 36px "Pretendard", "Noto Sans KR", sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(sub, w - 56, h * 0.5 + 8);
    }
    if (code) {
      ctx.textAlign = 'right'; ctx.font = '700 30px "Barlow Condensed", sans-serif';
      ctx.fillStyle = accent; ctx.fillText(code, w - 56, 46);
    }
  });
}

export function makeTierSign(text, accent = '#ECE8E1', width = 512, height = 96) {
  return canvasTexture(width, height, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(15,25,35,0.74)';
    ctx.fillRect(0, 12, w, h - 24);
    ctx.fillStyle = accent; ctx.fillRect(0, 12, 8, h - 24);
    ctx.fillStyle = '#ECE8E1'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    ctx.font = '700 46px "Barlow Condensed", "Noto Sans KR", sans-serif';
    ctx.fillText(text, 28, h / 2 + 2);
  });
}

export function makeMuzzleTexture() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.translate(w / 2, h / 2);
    const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 120);
    g.addColorStop(0, 'rgba(255,255,240,1)');
    g.addColorStop(0.18, 'rgba(255,224,150,0.95)');
    g.addColorStop(0.45, 'rgba(255,140,60,0.55)');
    g.addColorStop(1, 'rgba(255,90,20,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * Math.PI * 2;
      const r = i % 2 === 0 ? 122 : 46;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,250,230,0.95)';
    ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill();
  });
}

export function makeSparkTexture() {
  return canvasTexture(64, 64, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
    g.addColorStop(0, 'rgba(255,250,230,1)');
    g.addColorStop(0.4, 'rgba(255,190,110,0.85)');
    g.addColorStop(1, 'rgba(255,120,40,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  });
}

export function makeKillTexture() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.translate(128, 128);
    // radial orange flash
    const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 124);
    g.addColorStop(0, 'rgba(255,244,214,1)');
    g.addColorStop(0.22, 'rgba(255,178,70,0.95)');
    g.addColorStop(0.55, 'rgba(255,110,30,0.55)');
    g.addColorStop(1, 'rgba(255,80,10,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * Math.PI * 2;
      const r = i % 2 === 0 ? 124 : 58;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath(); ctx.fill();
    // thin outer ring
    ctx.strokeStyle = 'rgba(255,190,90,0.85)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, 0, 96, 0, Math.PI * 2); ctx.stroke();
  });
}

export function makeDecalTexture() {
  return canvasTexture(128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 44);
    g.addColorStop(0, 'rgba(8,8,8,0.95)');
    g.addColorStop(0.35, 'rgba(12,10,9,0.8)');
    g.addColorStop(0.55, 'rgba(180,130,80,0.35)');
    g.addColorStop(1, 'rgba(40,30,20,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(64, 64, 58, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,200,140,0.28)'; ctx.lineWidth = 2;
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * Math.PI * 2 + 0.3;
      ctx.beginPath();
      ctx.moveTo(64 + Math.cos(a) * 10, 64 + Math.sin(a) * 10);
      ctx.lineTo(64 + Math.cos(a) * (28 + (i % 3) * 8), 64 + Math.sin(a) * (28 + (i % 3) * 8));
      ctx.stroke();
    }
  });
}

// Build an extruded masonry arch frame, opening width `innerW`, height `innerH`.
export function makeArchGeometry(innerW, innerH, outerW, outerH, depth, springY) {
  const shape = new THREE.Shape();
  shape.moveTo(-outerW / 2, 0);
  shape.lineTo(outerW / 2, 0);
  shape.lineTo(outerW / 2, outerH);
  shape.lineTo(-outerW / 2, outerH);
  shape.closePath();
  const r = innerW / 2;
  const hole = new THREE.Path();
  hole.moveTo(-r, 0);
  hole.lineTo(-r, springY);
  hole.absarc(0, springY, r, Math.PI, 0, true);
  hole.lineTo(r, 0);
  hole.closePath();
  shape.holes.push(hole);
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 32 });
  geo.translate(0, 0, -depth / 2);
  geo.computeVertexNormals();
  return geo;
}

// Compute an axis-aligned collider box from a rotated placement.
export function rotatedHalfExtents(hx, hz, rotY = 0) {
  const c = Math.abs(Math.cos(rotY)), s = Math.abs(Math.sin(rotY));
  return [hx * c + hz * s, hx * s + hz * c];
}
