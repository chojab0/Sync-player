import * as THREE from '../vendor/three.module.min.js';
import {
  BOMB_TIME, DEFUSE_TIME, DEFUSE_CHECKPOINT
} from './config.js';
import { clamp, lerp, smoothstep } from './utils.js';

export class SpikeManager {
  constructor(scene, audio, callbacks = {}) {
    this.scene = scene;
    this.audio = audio;
    this.callbacks = callbacks;

    this.planted = false;
    this.exploded = false;
    this.defused = false;
    this.timeLeft = 0;
    this.site = null;
    this.pos = new THREE.Vector3();
    this.defuseProgress = 0;
    this.checkpoint = false;
    this.defusing = false;
    this.wasDefusing = false;
    this.pendingBeeps = 0;
    this.beepTimer = 0;
    this.beepGap = 0.12;
    this.milestones = { m1: false, m2: false, m4: false, m8: false };
    this.beepTotal = 0;
    this._defuseSfxPlayed = false;

    // ---------------- visual ----------------
    const g = new THREE.Group();
    g.name = 'Spike';
    g.visible = false;
    scene.add(g);
    this.visual = g;

    const matDark = new THREE.MeshStandardMaterial({ color: 0x1c2228, roughness: 0.48, metalness: 0.72, envMapIntensity: 0.75 });
    const matBody = new THREE.MeshStandardMaterial({ color: 0x303940, roughness: 0.42, metalness: 0.78, envMapIntensity: 0.85 });
    const matPlate = new THREE.MeshStandardMaterial({ color: 0x8a6a43, roughness: 0.55, metalness: 0.45, envMapIntensity: 0.5 });
    this.glowMat = new THREE.MeshStandardMaterial({ color: 0xff4655, emissive: 0xff4655, emissiveIntensity: 2.4, roughness: 0.3, metalness: 0.2 });
    this.glowMat2 = this.glowMat.clone();
    this.lightMat = new THREE.MeshBasicMaterial({ color: 0xff5a66, toneMapped: false });
    this.light = new THREE.PointLight(0xff4655, 0, 7, 2);
    this.light.position.set(0, 0.85, 0);

    const add = (geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
      m.castShadow = true; m.receiveShadow = true;
      g.add(m); return m;
    };

    // base plate (hex) + rim
    add(new THREE.CylinderGeometry(0.31, 0.38, 0.1, 6), matDark, 0, 0.06, 0, 0, Math.PI / 6, 0);
    add(new THREE.CylinderGeometry(0.405, 0.405, 0.035, 24), matPlate, 0, 0.02, 0);
    // three stabiliser legs
    for (let i = 0; i < 3; i++) {
      const a = i / 3 * Math.PI * 2 + Math.PI / 6;
      const leg = add(new THREE.BoxGeometry(0.085, 0.07, 0.52), matBody, Math.sin(a) * 0.38, 0.06, Math.cos(a) * 0.38, 0, a, 0);
      add(new THREE.BoxGeometry(0.13, 0.09, 0.14), matPlate, Math.sin(a) * 0.63, 0.045, Math.cos(a) * 0.63, 0, a, 0);
      const bolt = add(new THREE.CylinderGeometry(0.04, 0.04, 0.1, 8), matPlate, Math.sin(a) * 0.24, 0.12, Math.cos(a) * 0.24);
    }
    // central casing: hexagonal core + wider shoulders
    add(new THREE.CylinderGeometry(0.19, 0.24, 0.42, 6), matBody, 0, 0.33, 0, 0, Math.PI / 6, 0);
    add(new THREE.CylinderGeometry(0.235, 0.235, 0.08, 6), matPlate, 0, 0.58, 0, 0, Math.PI / 6, 0);
    add(new THREE.CylinderGeometry(0.145, 0.195, 0.16, 6), matDark, 0, 0.7, 0, 0, Math.PI / 6, 0);
    // dark vertical ribs
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2;
      add(new THREE.BoxGeometry(0.035, 0.36, 0.055), matDark, Math.sin(a) * 0.2, 0.33, Math.cos(a) * 0.2, 0, a, 0);
    }
    // glowing rings
    const ringGeo = new THREE.TorusGeometry(0.225, 0.024, 8, 36);
    add(ringGeo, this.glowMat, 0, 0.2, 0, Math.PI / 2, 0, 0);
    add(ringGeo, this.glowMat2, 0, 0.5, 0, Math.PI / 2, 0, 0);
    // glowing core cage
    this.core = add(new THREE.SphereGeometry(0.105, 20, 14), this.glowMat2, 0, 0.83, 0);
    this.core.castShadow = false;
    add(new THREE.TorusGeometry(0.13, 0.018, 8, 24), matPlate, 0, 0.83, 0, Math.PI / 2, 0, 0);
    // antenna
    add(new THREE.CylinderGeometry(0.012, 0.018, 0.32, 8), matDark, 0.14, 0.88, -0.1, 0.1, 0, -0.12);
    this.tip = add(new THREE.SphereGeometry(0.03, 10, 8), this.lightMat, 0.158, 1.045, -0.1);
    // cables
    const cableMat = new THREE.MeshStandardMaterial({ color: 0x12161a, roughness: 0.8, metalness: 0.2 });
    const curves = [
      [[0, 0.76, 0.02], [0.17, 0.66, 0.12], [0.31, 0.32, 0.17], [0.34, 0.11, 0.02]],
      [[0, 0.76, -0.02], [-0.16, 0.58, -0.18], [-0.33, 0.28, -0.19], [-0.33, 0.1, -0.05]]
    ];
    for (const pts of curves) {
      const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)));
      add(new THREE.TubeGeometry(curve, 20, 0.022, 6, false), cableMat);
    }
    // top handle arc
    add(new THREE.TorusGeometry(0.11, 0.018, 6, 20, Math.PI), matDark, 0, 0.78, 0, 0, 0, 0);
    g.add(this.light);

    // ---------------- white sphere (last 7 seconds) ----------------
    this.sphereMat = new THREE.MeshBasicMaterial({
      color: 0xffffff, transparent: true, opacity: 0, side: THREE.DoubleSide,
      depthWrite: false, blending: THREE.NormalBlending, toneMapped: false, fog: false
    });
    this.sphere = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), this.sphereMat);
    this.sphere.visible = false;
    this.sphere.renderOrder = 9;
    scene.add(this.sphere);
    this._sphereShown = false;
  }

  reset() {
    this.planted = false; this.exploded = false; this.defused = false;
    this.timeLeft = 0; this.site = null;
    this.defuseProgress = 0; this.checkpoint = false;
    this.defusing = false; this.wasDefusing = false;
    this.pendingBeeps = 0; this.beepTimer = 0;
    this.milestones = { m1: false, m2: false, m4: false, m8: false };
    this._defuseSfxPlayed = false;
    this.visual.visible = false;
    this.sphere.visible = false;
    this._sphereShown = false;
    this.sphereMat.opacity = 0;
    this.light.intensity = 0;
    this.setGlow(0xff4655, false);
  }

  setGlow(hex, defused = false) {
    this.glowMat.color.setHex(hex); this.glowMat.emissive.setHex(hex);
    this.glowMat2.color.setHex(hex); this.glowMat2.emissive.setHex(hex);
    this.lightMat.color.setHex(hex); this.light.color.setHex(hex);
  }

  plant(position, site) {
    this.planted = true; this.exploded = false; this.defused = false;
    this.timeLeft = BOMB_TIME;
    this.site = site;
    this.pos.copy(position); this.pos.y = 0;
    this.defuseProgress = 0; this.checkpoint = false;
    this.defusing = false; this.wasDefusing = false;
    this.pendingBeeps = 0; this.beepTimer = 0.9; this.beepGap = 0.14; this.beepTotal = 0;
    this.milestones = { m1: false, m2: false, m4: false, m8: false };
    this._defuseSfxPlayed = false;
    this.sphere.visible = false; this._sphereShown = false; this.sphereMat.opacity = 0;
    this.setGlow(0xff4655, false);
    this.visual.position.copy(this.pos);
    this.visual.visible = true;
    this.light.intensity = 8;
    if (this.callbacks.onPlanted) this.callbacks.onPlanted(site);
  }

  _beep(rate = 1) {
    this.audio.playSfx('spike_beep', { volume: 0.55, rate });
  }

  _burst(n) {
    this.pendingBeeps = n;
    this.beepGap = 0.12;
    this.beepTimer = 0;
  }

  // Defuse eligibility: horizontal distance from player position to spike
  distanceToPlayer(playerPos) {
    const dx = playerPos.x - this.pos.x, dz = playerPos.z - this.pos.z;
    return Math.hypot(dx, dz);
  }

  completeDefuse() {
    this.defused = true;
    this.defusing = false;
    this.sphere.visible = false;
    this.pendingBeeps = 0;
    this.setGlow(0x38e1b8, true);
    this.light.intensity = 6;
    this.audio.playSfx('spike_defuse', { volume: 0.85 });
    if (this.callbacks.onDefused) this.callbacks.onDefused(this.site);
  }

  explode() {
    this.exploded = true;
    this.defusing = false;
    this.sphere.visible = false;
    this.timeLeft = 0;
    this.visual.visible = false;
    this.light.intensity = 0;
    this.audio.playSfx('spike_explode', { volume: 1.0 });
    if (this.callbacks.onExploded) this.callbacks.onExploded(this.site);
  }

  update(dt, time, playerPos, holdingE) {
    if (!this.planted) return;

    const active = !this.exploded && !this.defused;

    if (active) {
      this.timeLeft = Math.max(0, this.timeLeft - dt);

      // milestone bursts 1 / 2 / 4 / 8
      if (this.timeLeft <= 38 && !this.milestones.m1) { this.milestones.m1 = true; this._burst(1); }
      if (this.timeLeft <= 32 && !this.milestones.m2) { this.milestones.m2 = true; this._burst(2); }
      if (this.timeLeft <= 26 && !this.milestones.m4) { this.milestones.m4 = true; this._burst(4); }
      if (this.timeLeft <= 20 && !this.milestones.m8) { this.milestones.m8 = true; this._burst(8); }

      // white sphere from 7 seconds
      if (this.timeLeft <= 7) {
        if (!this._sphereShown) {
          this._sphereShown = true;
          this.sphere.visible = true;
          this.sphere.position.copy(this.pos); this.sphere.position.y = 0.85;
        }
        const k = clamp((7 - this.timeLeft) / 7, 0, 1);
        const r = lerp(1.15, 7.4, Math.pow(k, 1.25));
        this.sphere.scale.setScalar(r);
        this.sphereMat.opacity = lerp(0.10, 0.60, k);
      }

      // beep scheduling
      this.beepTimer -= dt;
      if (this.beepTimer <= 0) {
        if (this.pendingBeeps > 0) {
          this._beep(1.08);
          this.pendingBeeps--;
          this.beepTimer = this.pendingBeeps > 0 ? this.beepGap : 0.28;
        } else {
          const interval = this.timeLeft > 20
            ? 1.25
            : lerp(0.13, 1.0, smoothstep(7, 20, this.timeLeft));
          this._beep(this.timeLeft <= 7 ? 1.15 : 1.0);
          this.beepTimer = interval;
        }
        this.beepTotal++;
      }

      // defusing
      const canReach = this.distanceToPlayer(playerPos) < 2.35 && playerPos.y < 1.6;
      const isDefusing = holdingE && canReach;
      if (isDefusing) {
        this.defuseProgress = Math.min(DEFUSE_TIME, this.defuseProgress + dt);
        if (!this.checkpoint && this.defuseProgress >= DEFUSE_CHECKPOINT) {
          this.checkpoint = true;
          if (this.callbacks.onCheckpoint) this.callbacks.onCheckpoint();
        }
        if (this.defuseProgress >= DEFUSE_TIME) {
          this.completeDefuse();
          this.wasDefusing = false;
          return;
        }
      } else if (this.wasDefusing) {
        // Releasing before the 3.5 s checkpoint loses progress; after it, progress holds.
        if (!this.checkpoint) this.defuseProgress = 0;
      }
      this.defusing = isDefusing;
      this.wasDefusing = isDefusing;

      if (this.timeLeft <= 0) { this.explode(); return; }

      // pulse
      const speed = this.timeLeft <= 7 ? 11 : (this.timeLeft <= 20 ? 6.2 : 3.4);
      const pulse = 0.5 + 0.5 * Math.sin(time * speed);
      this.glowMat.emissiveIntensity = 1.4 + pulse * 2.4;
      this.glowMat2.emissiveIntensity = 1.8 + pulse * 3.2;
      this.light.intensity = 4 + pulse * 10;
      this.lightMat.color.setHex(pulse > 0.5 ? 0xffa2a8 : 0xff3d4d);
    } else {
      // defused / exploded: gentle green pulse or nothing
      if (this.defused) {
        const pulse = 0.5 + 0.5 * Math.sin(time * 1.8);
        this.glowMat.emissiveIntensity = 1.0 + pulse * 1.2;
        this.glowMat2.emissiveIntensity = 1.2 + pulse * 1.4;
        this.light.intensity = 2 + pulse * 4;
      }
    }
  }
}
