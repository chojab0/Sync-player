// Project Zero v0.6 — real-time tactical minimap (canvas 2D, top-left HUD).
// World-accurate: walls / pillars / crates / pen walls from world colliders,
// A/B site pads, rotating player arrow + vision cone, alive target dots,
// planted spike pulse diamond, and a footstep sound ring (hidden while Shift-walking).
import { ARMOR_TIERS } from './config.js';

const FOV_HALF = 0.62;        // ~71° total vision wedge
const CONE_RANGE = 8.2;       // metres

export class Minimap {
  constructor(canvas, world) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.mm = world && world.minimap ? world.minimap : null;
    this.w = 0; this.h = 0; this.dpr = 1;
    this.scale = 4; this.ox = 0; this.oy = 0; this.k = 1;
    this.time = 0;
    if (this.ctx && this.mm) this._resize();
  }

  _resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = this.canvas.clientWidth || 172;
    const h = this.canvas.clientHeight || 172;
    if (this.w !== w || this.h !== h || this.dpr !== dpr) {
      this.w = w; this.h = h; this.dpr = dpr;
      this.canvas.width = Math.max(1, Math.round(w * dpr));
      this.canvas.height = Math.max(1, Math.round(h * dpr));
    }
    const b = this.mm.bounds;
    const dx = b.maxX - b.minX, dz = b.maxZ - b.minZ;
    const pad = 7;
    this.scale = Math.min((w - pad * 2) / dx, (h - pad * 2) / dz);
    this.cx = (b.minX + b.maxX) / 2;
    this.cz = (b.minZ + b.maxZ) / 2;
    this.ox = w / 2; this.oy = h / 2;
    this.k = Math.max(0.5, Math.min(1.15, w / 172));
  }

  _p(x, z) {
    return [this.ox + (x - this.cx) * this.scale, this.oy + (z - this.cz) * this.scale];
  }

  draw(dt, data) {
    const ctx = this.ctx;
    if (!ctx || !this.mm) return;
    this.time += dt || 0.016;
    this._resize();
    const w = this.w, h = this.h, t = this.time;
    const kk = this.k;
    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // ---- panel (cut top-right corner) ----
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(w - 13 * kk, 0); ctx.lineTo(w, 13 * kk); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath();
    ctx.fillStyle = 'rgba(12, 20, 28, 0.80)';
    ctx.fill();
    ctx.save();
    ctx.clip();
    // subtle grid
    ctx.strokeStyle = 'rgba(236,232,225,0.055)'; ctx.lineWidth = 1;
    for (let gx = 0; gx < w; gx += 22) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
    for (let gy = 0; gy < h; gy += 22) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }

    // ---- obstacles ----
    for (const o of this.mm.obstacles) {
      const [x0, y0] = this._p(o.x - o.w / 2, o.z - o.d / 2);
      const rw = o.w * this.scale, rd = o.d * this.scale;
      const nm = o.name || '';
      if (nm.includes('pen-wall') && !nm.includes('frame') && !nm.includes('stripe')) {
        ctx.fillStyle = 'rgba(56, 225, 184, 0.42)';
        ctx.fillRect(x0, y0, rw, rd);
        ctx.strokeStyle = 'rgba(56, 225, 184, 0.9)'; ctx.lineWidth = 1;
        ctx.strokeRect(x0, y0, rw, rd);
      } else if (nm === 'crate' || nm.includes('cover') || nm.includes('booth-counter') || nm.includes('booth-rear') || nm.includes('booth-divider')) {
        ctx.fillStyle = 'rgba(201, 146, 85, 0.46)';
        ctx.fillRect(x0, y0, rw, rd);
        ctx.strokeStyle = 'rgba(236, 200, 140, 0.55)'; ctx.lineWidth = 0.8;
        ctx.strokeRect(x0, y0, rw, rd);
      } else if (nm.includes('wall') || nm.includes('pillar') || nm.includes('arch') || nm.includes('scoreboard')) {
        ctx.fillStyle = 'rgba(236, 232, 225, 0.17)';
        ctx.fillRect(x0, y0, rw, rd);
      } else {
        ctx.fillStyle = 'rgba(236, 232, 225, 0.09)';
        ctx.fillRect(x0, y0, rw, rd);
      }
    }

    // ---- sites ----
    for (const s of this.mm.sites) {
      const [sx, sy] = this._p(s.x, s.z);
      const r = s.radius * this.scale;
      const col = s.id === 'A' ? '255, 70, 85' : '56, 225, 184';
      ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${col}, 0.10)`; ctx.fill();
      ctx.strokeStyle = `rgba(${col}, 0.62)`; ctx.lineWidth = 1.1; ctx.stroke();
      ctx.fillStyle = `rgba(${col}, 0.95)`;
      ctx.font = `700 ${11 * this.k}px "Barlow Condensed", sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(s.id, sx, sy + 0.5);
    }

    // ---- planted spike: pulsing red diamond ----
    const sp = data.spike;
    if (sp && sp.planted && !sp.defused && !sp.exploded && sp.pos) {
      const [kx, ky] = this._p(sp.pos.x, sp.pos.z);
      const pulse = 0.5 + 0.5 * Math.sin(t * 7.5);
      const k = this.k;
      const rad = (4.2 + pulse * 2.2) * k;
      ctx.save();
      ctx.translate(kx, ky);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = `rgba(255, 60, 76, ${0.75 + pulse * 0.25})`;
      ctx.fillRect(-3.4 * k, -3.4 * k, 6.8 * k, 6.8 * k);
      ctx.strokeStyle = `rgba(255, 120, 130, ${0.9 - pulse * 0.5})`; ctx.lineWidth = 1.2;
      ctx.strokeRect(-rad, -rad, rad * 2, rad * 2);
      ctx.restore();
    }

    // ---- player: vision cone + arrow ----
    const p = data.player;
    if (p) {
      const [px, py] = this._p(p.x, p.z);
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(-p.yaw);
      // vision cone (points up in local space)
      const range = CONE_RANGE * this.scale;
      const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, range);
      grad.addColorStop(0, 'rgba(236, 232, 225, 0.34)');
      grad.addColorStop(0.55, 'rgba(236, 232, 225, 0.13)');
      grad.addColorStop(1, 'rgba(236, 232, 225, 0)');
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, range, -Math.PI / 2 - FOV_HALF, -Math.PI / 2 + FOV_HALF);
      ctx.closePath();
      ctx.fillStyle = grad; ctx.fill();
      // arrow
      ctx.beginPath();
      const k = this.k;
      ctx.moveTo(0, -6.2 * k); ctx.lineTo(4.4 * k, 4.6 * k); ctx.lineTo(0, 2.4 * k); ctx.lineTo(-4.4 * k, 4.6 * k); ctx.closePath();
      ctx.fillStyle = '#ECE8E1'; ctx.fill();
      ctx.strokeStyle = 'rgba(15,25,35,0.9)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.restore();

      // footstep sound ring (running only — hidden while Shift/touch silent walk)
      const fs = data.footstep;
      if (fs && fs.running && !fs.silent && fs.age < 0.62) {
        const k = fs.age / 0.62;
        const rr = (0.7 + k * 3.4) * this.scale;
        ctx.beginPath(); ctx.arc(px, py, rr, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 224, 170, ${(1 - k) * 0.42})`;
        ctx.lineWidth = 1.3; ctx.stroke();
      }
    }

    // ---- alive target bots ----
    if (data.bots) {
      for (const b of data.bots) {
        if (!b.alive) continue;
        const [bx, by] = this._p(b.x, b.z);
        const accent = '#' + ARMOR_TIERS[b.tier].accent.toString(16).padStart(6, '0');
        ctx.beginPath(); ctx.arc(bx, by, Math.max(1.8, 3.1 * this.k), 0, Math.PI * 2);
        ctx.fillStyle = accent; ctx.fill();
        ctx.strokeStyle = 'rgba(10,16,22,0.9)'; ctx.lineWidth = 1; ctx.stroke();
      }
    }
    ctx.restore(); // end clip

    // ---- panel border + corner accents ----
    ctx.beginPath();
    ctx.moveTo(0.5, 0.5); ctx.lineTo(w - 13 * kk, 0.5); ctx.lineTo(w - 0.5, 13 * kk); ctx.lineTo(w - 0.5, h - 0.5); ctx.lineTo(0.5, h - 0.5); ctx.closePath();
    ctx.strokeStyle = 'rgba(236, 232, 225, 0.36)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = '#ff8a1f'; ctx.fillRect(0, 0, 3, 22);
    ctx.fillStyle = '#ff4655'; ctx.fillRect(3, 0, 26, 2.5);
    ctx.restore();
  }
}
