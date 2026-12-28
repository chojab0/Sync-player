import * as THREE from '../vendor/three.module.min.js';
import { ARMOR_TIERS, BOT_ROSTER } from './config.js';
import { clamp, damp, rand } from './utils.js';

// Project Zero v0.6 — slim humanoid target bots:
// matte graphite articulated body, light head + bright visor, glowing chest core,
// tier-coloured armour plates. Hitboxes (head/body/shoulder/legs) stay identical to v0.5.
export class BotManager {
  constructor(scene, assets, callbacks = {}) {
    this.scene = scene;
    this.callbacks = callbacks;
    this.objs = assets.objs;
    this.bots = [];
    this.activeHitMeshes = [];
    this.tierMats = {};
    this.hitMat = new THREE.MeshBasicMaterial({ visible: false });
    this.common = {
      joint: new THREE.MeshStandardMaterial({ color: 0x15191d, roughness: 0.66, metalness: 0.35, envMapIntensity: 0.55 }),
      head: new THREE.MeshStandardMaterial({ color: 0xd8dde2, roughness: 0.36, metalness: 0.34, envMapIntensity: 0.9 }),
      neck: new THREE.MeshStandardMaterial({ color: 0x23282d, roughness: 0.6, metalness: 0.4, envMapIntensity: 0.6 })
    };

    for (const key of Object.keys(ARMOR_TIERS)) {
      const t = ARMOR_TIERS[key];
      const bodyCol = new THREE.Color(t.body).multiplyScalar(0.72);
      this.tierMats[key] = {
        body: new THREE.MeshStandardMaterial({ color: bodyCol, roughness: 0.64, metalness: 0.3, envMapIntensity: 0.62 }),
        plate: new THREE.MeshStandardMaterial({ color: t.plate, roughness: 0.5, metalness: 0.42, envMapIntensity: 0.85 }),
        accent: new THREE.MeshStandardMaterial({ color: t.accent, emissive: t.accent, emissiveIntensity: 1.45, roughness: 0.38, metalness: 0.3 }),
        visor: new THREE.MeshStandardMaterial({ color: t.accent, emissive: t.accent, emissiveIntensity: 2.1, roughness: 0.25, metalness: 0.3 }),
        dark: new THREE.MeshStandardMaterial({ color: 0x1b2025, roughness: 0.7, metalness: 0.25, envMapIntensity: 0.45 })
      };
    }

    this.group = new THREE.Group();
    this.group.name = 'TargetBots';
    scene.add(this.group);

    for (const def of BOT_ROSTER) this._createBot(def);
  }

  _mesh(geo, mat, parent, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.rotation.set(rx, ry, rz);
    m.castShadow = true; m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  _capsule(mat, parent, r, len, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    return this._mesh(new THREE.CapsuleGeometry(r, len, 6, 14), mat, parent, x, y, z, sx, sy, sz, rx, ry, rz);
  }

  _box(mat, parent, w, h, d, x, y, z, rx = 0, ry = 0, rz = 0, r = 0.012) {
    // rounded silhouette via capsule/box hybrid: chamfered box using scaled sphere-ish capsule
    return this._mesh(new THREE.BoxGeometry(w, h, d), mat, parent, x, y, z, 1, 1, 1, rx, ry, rz);
  }

  _createBot(def) {
    const tier = ARMOR_TIERS[def.tier];
    const M = this.tierMats[def.tier];
    const C = this.common;
    const g = new THREE.Group();
    g.name = 'bot-' + def.id;
    this.group.add(g);

    // ---- legs ----
    for (const sx of [-1, 1]) {
      // boot
      this._capsule(C.joint, g, 0.055, 0.14, sx * 0.15, 0.07, 0.035, Math.PI / 2, 0, 0, 1.15, 1, 0.85);
      // shin / thigh
      this._capsule(M.body, g, 0.058, 0.30, sx * 0.152, 0.35, 0, 0, 0, sx * 0.015);
      this._mesh(new THREE.SphereGeometry(0.064, 14, 10), C.joint, g, sx * 0.152, 0.56, 0.008, 1, 1, 1.05);
      this._capsule(M.body, g, 0.075, 0.27, sx * 0.148, 0.77, 0, 0, 0, sx * 0.02);
      if (def.tier === 'medium') {
        this._box(M.plate, g, 0.13, 0.26, 0.05, sx * 0.15, 0.78, 0.105, -0.05, 0, 0);
      } else if (def.tier === 'light') {
        this._box(M.plate, g, 0.10, 0.14, 0.04, sx * 0.15, 0.80, 0.105);
      }
    }
    // pelvis
    this._mesh(new THREE.SphereGeometry(0.15, 18, 12), M.body, g, 0, 0.955, 0, 1.12, 0.62, 0.78);
    this._box(M.dark, g, 0.26, 0.055, 0.2, 0, 0.985, 0, 0, 0, 0);      // belt
    this._box(M.accent, g, 0.07, 0.05, 0.03, 0, 0.985, 0.115);         // buckle light

    // ---- torso ----
    this._capsule(M.body, g, 0.165, 0.25, 0, 1.255, 0, 0, 0, 0, 1.05, 1, 0.66);
    // waist joint
    this._mesh(new THREE.SphereGeometry(0.12, 14, 10), C.joint, g, 0, 1.035, 0, 1.05, 0.55, 0.7);

    // chest armour + glowing core
    const core = this._mesh(new THREE.SphereGeometry(0.026, 14, 10), M.accent, g, 0, 1.345, 0.118);
    const coreRing = this._mesh(new THREE.TorusGeometry(0.047, 0.011, 8, 18), C.joint, g, 0, 1.345, 0.112);
    if (def.tier === 'medium') {
      this._capsule(M.plate, g, 0.13, 0.2, 0, 1.32, 0.065, 0, 0, 0, 1.38, 1, 0.42);
      this._box(M.plate, g, 0.36, 0.3, 0.06, 0, 1.32, -0.105);
      this._box(M.dark, g, 0.2, 0.34, 0.06, 0, 1.33, -0.155);
      this._box(M.accent, g, 0.045, 0.2, 0.02, 0, 1.33, -0.19);
      this._box(M.plate, g, 0.34, 0.07, 0.07, 0, 1.085, 0.075);
    } else if (def.tier === 'light') {
      this._capsule(M.plate, g, 0.115, 0.16, 0, 1.325, 0.06, 0, 0, 0, 1.32, 1, 0.4);
      this._box(M.plate, g, 0.28, 0.24, 0.045, 0, 1.32, -0.09);
    } else {
      // unarmoured: slim harness straps
      for (const sx of [-1, 1]) this._box(M.dark, g, 0.03, 0.3, 0.02, sx * 0.09, 1.30, 0.105, 0, 0, sx * 0.18);
    }

    // ---- shoulders + arms ----
    for (const sx of [-1, 1]) {
      this._mesh(new THREE.SphereGeometry(0.068, 14, 10), M.body, g, sx * 0.235, 1.445, 0, 1.05, 0.95, 0.95);
      this._capsule(M.body, g, 0.048, 0.20, sx * 0.258, 1.285, 0.005, 0, 0, sx * 0.06);
      this._mesh(new THREE.SphereGeometry(0.05, 12, 10), C.joint, g, sx * 0.27, 1.13, 0.012);
      this._capsule(M.body, g, 0.042, 0.18, sx * 0.278, 1.0, 0.055, -0.34, 0, sx * 0.04);
      this._mesh(new THREE.SphereGeometry(0.052, 12, 10), C.joint, g, sx * 0.288, 0.865, 0.105, 0.95, 1.1, 1.0);
      if (def.tier === 'medium') {
        this._mesh(new THREE.SphereGeometry(0.105, 14, 10), M.plate, g, sx * 0.245, 1.465, 0.005, 1.12, 0.72, 1.05, 0, 0, -sx * 0.25);
        this._box(M.accent, g, 0.05, 0.028, 0.14, sx * 0.305, 1.51, 0.0, 0, 0, -sx * 0.3);
        this._capsule(M.plate, g, 0.05, 0.12, sx * 0.27, 1.01, 0.055, -0.34, 0, 0, 1.08, 1, 1.05);
      } else if (def.tier === 'light') {
        this._capsule(M.plate, g, 0.072, 0.06, sx * 0.245, 1.46, 0.0, 0, 0, -sx * 0.3, 1, 1, 1.05);
      }
    }

    // ---- neck + light head + bright visor ----
    this._mesh(new THREE.CylinderGeometry(0.048, 0.056, 0.1, 12), C.neck, g, 0, 1.575, 0.005);
    this._capsule(C.head, g, 0.098, 0.055, 0, 1.79, 0.012, 0, 0, 0, 0.9, 1.05, 0.98);
    const visor = this._mesh(new THREE.CapsuleGeometry(0.032, 0.105, 4, 12), M.visor, g, 0, 1.805, 0.088, Math.PI / 2, 0, Math.PI / 2, 1, 1, 0.55);
    if (def.tier !== 'none') {
      // helmet shell + brow
      this._mesh(new THREE.SphereGeometry(0.112, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), M.plate, g, 0, 1.80, 0.005, 0.95, 1.04, 1.02);
      this._box(M.dark, g, 0.15, 0.026, 0.05, 0, 1.872, 0.083);
    }
    if (def.tier === 'medium') {
      this._box(M.accent, g, 0.036, 0.05, 0.11, 0, 1.92, 0.0);         // crest
      this._box(M.plate, g, 0.05, 0.16, 0.035, 0.128, 1.83, 0.02);   // side rail
      this._box(M.plate, g, 0.05, 0.16, 0.035, -0.128, 1.83, 0.02);
    }
    g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });

    // ---- invisible hitboxes (unchanged zones/heights) ----
    const hitMeshes = [];
    const addHit = (w, h, d, x, y, z, zone) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), this.hitMat);
      m.position.set(x, y, z);
      m.visible = false;
      m.userData.hit = true;
      m.userData.zone = zone;
      g.add(m);
      hitMeshes.push({ mesh: m, zone });
      return m;
    };
    addHit(0.4, 0.42, 0.38, 0, 1.79, 0.02, 'head');
    addHit(0.6, 0.64, 0.44, 0, 1.24, 0, 'body');
    addHit(0.3, 0.34, 0.38, -0.5, 1.5, 0.02, 'shoulder');
    addHit(0.3, 0.34, 0.38, 0.5, 1.5, 0.02, 'shoulder');
    addHit(0.34, 0.9, 0.34, -0.17, 0.48, 0, 'legs');
    addHit(0.34, 0.9, 0.34, 0.17, 0.48, 0, 'legs');

    // ---- health bar sprite ----
    const barCanvas = document.createElement('canvas');
    barCanvas.width = 512; barCanvas.height = 128;
    const barCtx = barCanvas.getContext('2d');
    const barTex = new THREE.CanvasTexture(barCanvas);
    barTex.colorSpace = THREE.SRGBColorSpace;
    barTex.anisotropy = 4;
    const barMat = new THREE.SpriteMaterial({ map: barTex, transparent: true, depthWrite: false, depthTest: true });
    const barSprite = new THREE.Sprite(barMat);
    barSprite.scale.set(1.16, 0.29, 1);
    barSprite.position.set(0, 2.34, 0);
    g.add(barSprite);

    const bot = {
      id: def.id, def, tier: def.tier, tierDef: tier, group: g, hitEntries: hitMeshes, hitMeshes: hitMeshes.map(h => h.mesh),
      homeX: def.x, homeZ: def.z, x: def.x, z: def.z, range: def.range, speed: def.speed,
      phase: Math.random() * Math.PI * 2, alive: true, hp: 100, maxHp: 100, armor: tier.armor, maxArmor: tier.armor,
      barCanvas, barCtx, barTex, barSprite, barMat, deathT: 0, hitFlash: 0,
      core, coreRing, visor
    };
    for (const h of bot.hitEntries) h.mesh.userData.bot = bot;
    this.bots.push(bot);
    this._updateBar(bot);
    this._addActive(bot);
    g.position.set(bot.x, 0, bot.z);
  }

  _addActive(bot) {
    for (const m of bot.hitMeshes) {
      if (!this.activeHitMeshes.includes(m)) this.activeHitMeshes.push(m);
    }
  }

  _removeActive(bot) {
    this.activeHitMeshes = this.activeHitMeshes.filter(m => !bot.hitMeshes.includes(m));
  }

  _updateBar(bot) {
    const b = bot, ctx = b.barCtx, w = 512, h = 128;
    ctx.clearRect(0, 0, w, h);
    const accent = '#' + ARMOR_TIERS[b.tier].accent.toString(16).padStart(6, '0');
    ctx.fillStyle = 'rgba(15,25,35,0.82)';
    ctx.fillRect(0, 10, w, h - 20);
    ctx.fillStyle = accent; ctx.fillRect(0, 10, 8, h - 20);
    ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    ctx.fillStyle = '#ECE8E1'; ctx.font = '700 34px "Barlow Condensed", "Pretendard", sans-serif';
    ctx.fillText(b.id, 22, 32);
    ctx.fillStyle = '#9AA6B1'; ctx.font = '600 24px "Pretendard", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(b.tierDef.label, w - 20, 32);
    const barX = 22, barY = 54, barW = w - 42, barH = 18;
    ctx.fillStyle = 'rgba(236,232,225,0.14)'; ctx.fillRect(barX, barY, barW, barH);
    const hpK = clamp(b.hp / b.maxHp, 0, 1);
    ctx.fillStyle = hpK > 0.5 ? '#ECE8E1' : (hpK > 0.25 ? '#FFB347' : '#FF4655');
    ctx.fillRect(barX, barY, barW * hpK, barH);
    const aX = 22, aY = 82, aW = w - 42, aH = 10;
    ctx.fillStyle = 'rgba(236,232,225,0.10)'; ctx.fillRect(aX, aY, aW, aH);
    if (b.maxArmor > 0) {
      const ak = clamp(b.armor / b.maxArmor, 0, 1);
      ctx.fillStyle = accent; ctx.fillRect(aX, aY, aW * ak, aH);
      ctx.fillStyle = '#9AA6B1'; ctx.font = '600 20px "Barlow Condensed", sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(`ARMOR ${Math.ceil(b.armor)}`, 22, 110);
    } else {
      ctx.fillStyle = '#9AA6B1'; ctx.font = '600 20px "Barlow Condensed", sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('NO ARMOR', 22, 110);
    }
    ctx.fillStyle = '#9AA6B1'; ctx.font = '600 20px "Barlow Condensed", sans-serif'; ctx.textAlign = 'right';
    ctx.fillText(`HP ${Math.max(0, Math.ceil(b.hp))}`, w - 20, 110);
    b.barTex.needsUpdate = true;
  }

  aliveCount() { return this.bots.reduce((n, b) => n + (b.alive ? 1 : 0), 0); }

  applyDamage(bot, dmg, zone, meta = {}) {
    if (!bot.alive) return { killed: false, hit: false };
    const head = zone === 'head';
    const armourShare = dmg * 0.66;
    const absorbed = Math.min(bot.armor, armourShare);
    bot.armor -= absorbed;
    const overflow = armourShare - absorbed;
    const healthLoss = dmg * 0.34 + overflow;
    bot.hp -= healthLoss;
    bot.hitFlash = 0.12;
    bot.barSprite.visible = true;

    if (bot.hp <= 0) {
      bot.hp = 0; bot.alive = false; bot.deathT = 0;
      this._removeActive(bot);
      bot.barSprite.visible = false;
      this._updateBar(bot);
      if (this.callbacks.onKill) this.callbacks.onKill(bot, { head, zone, ...meta });
      return { killed: true, hit: true, head };
    }
    this._updateBar(bot);
    if (this.callbacks.onHit) this.callbacks.onHit(bot, { head, zone, ...meta });
    return { killed: false, hit: true, head };
  }

  respawnAll() {
    for (const b of this.bots) {
      b.alive = true; b.hp = b.maxHp; b.armor = b.tierDef.armor;
      b.deathT = 0; b.hitFlash = 0;
      b.phase = Math.random() * Math.PI * 2;
      b.group.visible = true;
      b.group.rotation.set(0, 0, 0);
      b.group.position.set(b.homeX, 0, b.homeZ);
      b.barSprite.visible = true;
      this._updateBar(b);
      this._addActive(b);
    }
  }

  update(dt, time = 0) {
    for (const b of this.bots) {
      const g = b.group;
      if (b.alive) {
        b.phase += dt * b.speed / Math.max(0.1, b.range);
        b.x = b.homeX + Math.sin(b.phase) * b.range;
        b.z = b.homeZ + Math.sin(b.phase * 0.63 + 0.7) * 0.12;
        g.position.set(b.x, 0, b.z);
        g.rotation.y = Math.sin(b.phase * 0.9) * 0.07;
        g.rotation.z = Math.sin(b.phase * 1.8) * 0.012;
        if (b.core) b.core.material.emissiveIntensity = 1.45 + 0.35 * Math.sin(time * 3 + b.homeX);
        if (b.hitFlash > 0) {
          b.hitFlash -= dt;
          if (b.hitFlash <= 0) g.rotation.x = 0;
          else g.rotation.x = Math.sin(b.hitFlash * 70) * 0.035;
        }
      } else {
        if (!g.visible) continue;
        b.deathT += dt;
        const k = clamp(b.deathT / 0.42, 0, 1);
        g.rotation.x = -(Math.PI / 2) * (1 - Math.pow(1 - k, 3));
        g.position.y = -Math.max(0, b.deathT - 1.8) * 0.5;
        if (b.deathT > 3.0) g.visible = false;
      }
    }
  }
}
