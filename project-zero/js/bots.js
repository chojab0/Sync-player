import * as THREE from '../vendor/three.module.min.js';
import { ARMOR_TIERS, BOT_ROSTER } from './config.js';
import { clamp, damp, rand } from './utils.js';

export class BotManager {
  constructor(scene, assets, callbacks = {}) {
    this.scene = scene;
    this.callbacks = callbacks;
    this.objs = assets.objs;
    this.bots = [];
    this.activeHitMeshes = [];
    this.tierMats = {};
    this.hitMat = new THREE.MeshBasicMaterial({ visible: false });

    for (const key of Object.keys(ARMOR_TIERS)) {
      const t = ARMOR_TIERS[key];
      this.tierMats[key] = {
        body: new THREE.MeshStandardMaterial({ color: t.body, roughness: 0.55, metalness: 0.42, envMapIntensity: 0.9 }),
        plate: new THREE.MeshStandardMaterial({ color: t.plate, roughness: 0.5, metalness: 0.3, envMapIntensity: 0.85 }),
        accent: new THREE.MeshStandardMaterial({ color: t.accent, emissive: t.accent, emissiveIntensity: 1.1, roughness: 0.4, metalness: 0.3 }),
        visor: new THREE.MeshBasicMaterial({ color: t.accent, toneMapped: false }),
        dark: new THREE.MeshStandardMaterial({ color: 0x101418, roughness: 0.7, metalness: 0.25 })
      };
    }

    this.group = new THREE.Group();
    this.group.name = 'TargetBots';
    scene.add(this.group);

    for (const def of BOT_ROSTER) this._createBot(def);
  }

  _mesh(geo, mat, parent, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z); m.scale.set(sx, sy, sz);
    m.castShadow = true; m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  _createBot(def) {
    const tier = ARMOR_TIERS[def.tier];
    const M = this.tierMats[def.tier];
    const g = new THREE.Group();
    g.name = 'bot-' + def.id;
    this.group.add(g);

    // --- visual mannequin from v0.4 dummy parts ---
    const torso = this._mesh(this.objs['dummy_torso'], M.body, g, 0, 1.27, 0, 0.58, 0.58, 0.58);
    // chest / back armour
    if (def.tier !== 'none') {
      this._mesh(new THREE.BoxGeometry(0.5, 0.34, 0.1), M.plate, g, 0, 1.33, 0.3);
      this._mesh(new THREE.BoxGeometry(0.34, 0.12, 0.08), M.plate, g, 0, 1.12, 0.29);
      this._mesh(new THREE.BoxGeometry(0.15, 0.065, 0.035), M.accent, g, 0, 1.43, 0.36);
      this._mesh(new THREE.BoxGeometry(0.44, 0.36, 0.1), M.plate, g, 0, 1.32, -0.3);
      if (def.tier === 'medium') {
        this._mesh(new THREE.BoxGeometry(0.42, 0.5, 0.18), M.dark, g, 0, 1.34, -0.42);
        this._mesh(new THREE.BoxGeometry(0.1, 0.34, 0.05), M.accent, g, 0, 1.36, -0.53);
      }
    } else {
      // unarmoured dummies still get a small chest marking for readability
      this._mesh(new THREE.BoxGeometry(0.3, 0.055, 0.03), M.accent, g, 0, 1.36, 0.3);
    }
    // abdomen / belt
    this._mesh(new THREE.BoxGeometry(0.5, 0.16, 0.34), M.dark, g, 0, 0.95, 0);
    this._mesh(new THREE.BoxGeometry(0.14, 0.1, 0.1), def.tier === 'medium' ? M.accent : M.plate, g, 0, 0.96, 0.2);

    // head + visor
    this._mesh(this.objs['dummy_head'], M.body, g, 0, 1.775, 0, 0.43, 0.43, 0.43);
    this._mesh(this.objs['dummy_visor'], M.visor, g, 0, 1.775, 0, 0.43, 0.43, 0.43);
    if (def.tier !== 'none') {
      // helmet brow plate
      this._mesh(new THREE.BoxGeometry(0.3, 0.08, 0.12), M.plate, g, 0, 1.96, 0.1);
    }
    if (def.tier === 'medium') {
      this._mesh(new THREE.BoxGeometry(0.1, 0.09, 0.34), M.plate, g, 0, 2.0, 0.0);
      this._mesh(new THREE.BoxGeometry(0.05, 0.18, 0.05), M.accent, g, 0.2, 1.93, 0.02);
    }
    // arms + shoulder hitboxes/plates
    const armGeo = this.objs['dummy_arm'];
    for (const sx of [-1, 1]) {
      this._mesh(armGeo, M.body, g, sx * 0.47, 1.255, 0, 0.33, 0.33, 0.33).rotation.z = -sx * 0.06;
      // shoulder cap
      if (def.tier === 'medium') {
        const pad = this._mesh(new THREE.BoxGeometry(0.3, 0.28, 0.36), M.plate, g, sx * 0.5, 1.53, 0.02);
        pad.rotation.z = -sx * 0.18;
        this._mesh(new THREE.BoxGeometry(0.08, 0.06, 0.3), M.accent, g, sx * 0.6, 1.6, 0.04);
      } else if (def.tier === 'light') {
        const pad = this._mesh(new THREE.BoxGeometry(0.22, 0.16, 0.3), M.plate, g, sx * 0.5, 1.52, 0.02);
        pad.rotation.z = -sx * 0.15;
      }
      // hands
      this._mesh(new THREE.SphereGeometry(0.085, 10, 8), M.dark, g, sx * 0.54, 0.9, 0.04);
    }
    // legs + boots
    const legGeo = this.objs['dummy_leg'];
    for (const sx of [-1, 1]) {
      this._mesh(legGeo, M.body, g, sx * 0.21, 0.44, 0, 0.5, 0.5, 0.5);
      this._mesh(new THREE.BoxGeometry(0.24, 0.16, 0.36), M.dark, g, sx * 0.21, 0.08, 0.05);
      if (def.tier === 'medium') {
        this._mesh(new THREE.BoxGeometry(0.2, 0.3, 0.1), M.plate, g, sx * 0.21, 0.56, 0.18);
      }
    }
    g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });

    // --- separate hitboxes (invisible) ---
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

    // --- health bar sprite ---
    const barCanvas = document.createElement('canvas');
    barCanvas.width = 512; barCanvas.height = 128;
    const barCtx = barCanvas.getContext('2d');
    const barTex = new THREE.CanvasTexture(barCanvas);
    barTex.colorSpace = THREE.SRGBColorSpace;
    barTex.anisotropy = 4;
    const barMat = new THREE.SpriteMaterial({ map: barTex, transparent: true, depthWrite: false, depthTest: true });
    const barSprite = new THREE.Sprite(barMat);
    barSprite.scale.set(1.16, 0.29, 1);
    barSprite.position.set(0, 2.3, 0);
    g.add(barSprite);

    const bot = {
      id: def.id, def, tier: def.tier, tierDef: tier, group: g, hitEntries: hitMeshes, hitMeshes: hitMeshes.map(h => h.mesh),
      homeX: def.x, homeZ: def.z, x: def.x, z: def.z, range: def.range, speed: def.speed,
      phase: Math.random() * Math.PI * 2, alive: true, hp: 100, maxHp: 100, armor: tier.armor, maxArmor: tier.armor,
      barCanvas, barCtx, barTex, barSprite, barMat, deathT: 0, hitFlash: 0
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
    // backdrop
    ctx.fillStyle = 'rgba(15,25,35,0.82)';
    ctx.fillRect(0, 10, w, h - 20);
    ctx.fillStyle = accent; ctx.fillRect(0, 10, 8, h - 20);
    // name + tier
    ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    ctx.fillStyle = '#ECE8E1'; ctx.font = '700 34px "Barlow Condensed", "Pretendard", sans-serif';
    ctx.fillText(b.id, 22, 32);
    ctx.fillStyle = '#9AA6B1'; ctx.font = '600 24px "Pretendard", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(b.tierDef.label, w - 20, 32);
    // health bar
    const barX = 22, barY = 54, barW = w - 42, barH = 18;
    ctx.fillStyle = 'rgba(236,232,225,0.14)'; ctx.fillRect(barX, barY, barW, barH);
    const hpK = clamp(b.hp / b.maxHp, 0, 1);
    ctx.fillStyle = hpK > 0.5 ? '#ECE8E1' : (hpK > 0.25 ? '#FFB347' : '#FF4655');
    ctx.fillRect(barX, barY, barW * hpK, barH);
    // armour bar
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
    // 66% of incoming damage is absorbed by armour (until depleted), 34% goes to health;
    // any armour share the armour cannot absorb overflows into health.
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

  update(dt) {
    for (const b of this.bots) {
      const g = b.group;
      if (b.alive) {
        b.phase += dt * b.speed / Math.max(0.1, b.range);
        b.x = b.homeX + Math.sin(b.phase) * b.range;
        b.z = b.homeZ + Math.sin(b.phase * 0.63 + 0.7) * 0.12;
        g.position.set(b.x, 0, b.z);
        // subtle target sway; they stay facing the firing line (+z)
        g.rotation.y = Math.sin(b.phase * 0.9) * 0.07;
        g.rotation.z = Math.sin(b.phase * 1.8) * 0.012;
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
