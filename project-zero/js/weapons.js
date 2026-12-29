import * as THREE from '../vendor/three.module.min.js';
import { WEAPONS } from './config.js';
import {
  clamp, lerp, damp, rand, easeOutCubic, smoothstep
} from './utils.js';

const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);

function lerp3(a, b, t) {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

export class WeaponSystem {
  constructor({ camera, viewCamera, scene, viewScene, assets, audio, bots, world, fx, callbacks = {} }) {
    this.camera = camera;
    this.viewCamera = viewCamera;
    this.scene = scene;
    this.viewScene = viewScene;
    this.objs = assets.objs;
    this.audio = audio;
    this.bots = bots;
    this.world = world;
    this.fx = fx;
    this.callbacks = callbacks;
    this.assetsEnv = assets.envTex || null;
    this.muzzleTex = assets.muzzleTex;
    // v0.7.0: real 3D GLB firearms (Quaternius CC0) — loaded in main.js boot()
    this.glbs = assets.glbs || {};
    this.gunMeta = [];

    this.slots = WEAPONS.map(w => ({ ammo: w.mag, reserve: w.reserve }));
    this.currentIndex = 0;
    this.current = WEAPONS[0];

    this.groups = [];
    this.flashes = [];
    this.spikeGlow = null;

    this.triggerHeld = false;
    this.fireQueued = false;
    this.aiming = false;
    this.adsT = 0;
    this.fireCooldown = 0;
    this.reloadT = 0;
    this.reloading = false;
    this.reloadTotal = 0;
    this.equipT = 0;
    this.equipTime = 1;
    this.burstRemaining = 0;
    this.burstTimer = 0;
    this.bloom = 0;
    this.timeSinceFire = 10;
    this.muzzleFlashT = 0;
    this.viewFlashT = 0;
    this.clock = 0;

    // v0.6 spread / recoil / footsteps / casings state
    this.spreadVisual = 0;
    this.spreadTarget = 0;
    this.shotLog = [];
    this.shotsFired = 0;
    this.walking = false;
    this.crouching = false;
    this.bobPhase = 0;
    this.bobWeight = 0;
    this.lastStepIndex = null;
    this.footstepTriggers = 0;
    this.casings = [];
    this.casingCursor = 0;

    // viewmodel animation state
    this.moveSpeed = 0;
    this.grounded = true;
    this.lookSway = new THREE.Vector2();
    this.swayPos = new THREE.Vector2();
    this.swayRot = new THREE.Vector2();
    this.kickPos = new THREE.Vector3();
    this.kickRot = new THREE.Vector3();
    this.landKick = 0;
    this.attacking = false;
    this.attackHeavy = false;
    this.attackTimer = 0;
    this.attackDur = 0.34;
    this.attackHitAt = 0.09;
    this.attackHitDone = false;
    this.heavyCooldown = 0;

    this.raycaster = new THREE.Raycaster();
    this.raycaster.far = 110;

    this._buildView();
    this._buildAllViewmodels();
    this._buildCasings();
  }

  // =========================================================================
  // Viewmodel scene & materials
  // =========================================================================
  _buildView() {
    const vs = this.viewScene;
    vs.environment = this.assetsEnv || null;
    const hemi = new THREE.HemisphereLight(0xfff8f1, 0x4a443c, 2.0);
    vs.add(hemi);
    const key = new THREE.DirectionalLight(0xfff4e8, 3.1);
    key.position.set(1.4, 1.9, 1.5);
    vs.add(key);
    const rim = new THREE.DirectionalLight(0xb7d4f0, 1.35);
    rim.position.set(-1.4, 0.8, 0.5);
    vs.add(rim);
    const fill = new THREE.PointLight(0xffd0a8, 3.8, 3.5, 2);
    fill.position.set(0.5, 0.35, 0.15);
    vs.add(fill);
    this.viewLights = { hemi, key, rim, fill };
  }

  _buildAllViewmodels() {
    const muzzleTex = this.muzzleTex;
    // v0.6: smooth matte dark charcoal weapons + soft gloves + brass accents
    this.gunMetal = new THREE.MeshStandardMaterial({ color: 0x2f343a, roughness: 0.74, metalness: 0.22, envMapIntensity: 0.3 });
    this.gunDark = new THREE.MeshStandardMaterial({ color: 0x22272c, roughness: 0.78, metalness: 0.2, envMapIntensity: 0.25 });
    this.gunTrim = new THREE.MeshStandardMaterial({ color: 0x454c54, roughness: 0.55, metalness: 0.45, envMapIntensity: 0.5 });
    this.gunPolymer = new THREE.MeshStandardMaterial({ color: 0x2a2f34, roughness: 0.74, metalness: 0.14, envMapIntensity: 0.55 });
    this.steel = new THREE.MeshStandardMaterial({ color: 0xcfd5db, roughness: 0.22, metalness: 0.92, envMapIntensity: 1.6 });
    this.gloveMat = new THREE.MeshStandardMaterial({ color: 0x23282e, roughness: 0.82, metalness: 0.06, envMapIntensity: 0.42 });
    this.glovePlate = new THREE.MeshStandardMaterial({ color: 0x4a535c, roughness: 0.55, metalness: 0.35, envMapIntensity: 0.85 });
    this.coralAccent = new THREE.MeshStandardMaterial({ color: 0xff4655, emissive: 0xff4655, emissiveIntensity: 0.7, roughness: 0.4, metalness: 0.3 });
    this.yellowGlow = new THREE.MeshStandardMaterial({ color: 0xffd23f, emissive: 0xffc22e, emissiveIntensity: 1.5, roughness: 0.35, metalness: 0.3 });
    this.orangeGlow = new THREE.MeshStandardMaterial({ color: 0xff8a2a, emissive: 0xff7a1a, emissiveIntensity: 1.6, roughness: 0.35, metalness: 0.2 });
    // v0.7.0: dark, low-glare scope glass (the GLB scope lens sits right in view in hip fire)
    this.lensMat = new THREE.MeshStandardMaterial({ color: 0x263c52, roughness: 0.28, metalness: 0.35, emissive: 0x0d1b28, emissiveIntensity: 0.35, envMapIntensity: 0.55 });
    this.suppressorMat = new THREE.MeshStandardMaterial({ color: 0x1f2429, roughness: 0.64, metalness: 0.45, envMapIntensity: 0.55 });
    this.brassMat = new THREE.MeshStandardMaterial({ color: 0xe2ab3e, roughness: 0.26, metalness: 0.9, emissive: 0x6a4408, emissiveIntensity: 0.95, envMapIntensity: 1.5 });

    for (let i = 0; i < WEAPONS.length; i++) {
      const w = WEAPONS[i];
      const root = new THREE.Group();
      root.rotation.order = 'YXZ';
      root.visible = false;
      this.viewScene.add(root);
      this.groups.push(root);

      let muzzleLocal = [0, 0, -0.5];
      let ejectLocal = null;
      let flashScale = 0.36;
      let flashPower = 18;
      let usedGlb = false;
      let glbInfo = null;

      if (w.type === 'spike') {
        this._buildSpikeViewmodel(root);
      } else if (this._hasGlb(w)) {
        // ---- v0.7.0 real GLB model path ----
        usedGlb = true;
        glbInfo = this._buildGlbWeapon(w, root);
        muzzleLocal = glbInfo.muzzle;
        ejectLocal = glbInfo.eject;
        flashScale = w.id === 'operator' ? 0.8 : (w.type === 'pistol' ? 0.34 : (w.suppressed ? 0.26 : 0.56));
        flashPower = w.id === 'operator' ? 48 : (w.type === 'pistol' ? 19 : (w.suppressed ? 9 : 28));
      } else {
        const cfg = w.model;
        muzzleLocal = cfg.muzzle || muzzleLocal;
        const mount = new THREE.Group();
        mount.rotation.y = Math.PI;
        const ms = cfg.mountScale || [cfg.scale || 1, cfg.scale || 1, cfg.scale || 1];
        mount.scale.set(ms[0], ms[1], ms[2]);
        root.add(mount);
        this._populateWeapon(w, mount, cfg);
        // soft gloves (procedural capsules) — or the legacy knife hand mesh
        if (w.id === 'knife') {
          const geo = this.objs['hand_knife'];
          if (geo) {
            const mesh = new THREE.Mesh(geo, this.gloveMat);
            mesh.scale.set(0.9, 0.9, 0.6); mesh.position.z = 0.01;
            mount.add(mesh);
          }
        } else if (cfg.glove) {
          mount.add(this._buildGlove(cfg.glove));
          if (cfg.gloveLeft) mount.add(this._buildGlove(cfg.gloveLeft));
        }
        if (w.id === 'phantom') {
          // yellow hex holographic sight frame on the optic housing
          const hexRing = new THREE.Mesh(new THREE.RingGeometry(0.0072, 0.0102, 6), this.yellowGlow);
          hexRing.position.set(0, 0.101, 0.133); hexRing.rotation.y = Math.PI; hexRing.rotation.z = Math.PI / 6;
          mount.add(hexRing);
          const hexDot = new THREE.Mesh(new THREE.CircleGeometry(0.0017, 10), this.yellowGlow);
          hexDot.position.set(0, 0.101, 0.132); hexDot.rotation.y = Math.PI;
          mount.add(hexDot);
        } else if (w.id === 'classic') {
          const dot = new THREE.Mesh(new THREE.SphereGeometry(0.0026, 8, 8), this.orangeGlow);
          dot.position.set(0, 0.1045, 0.128); mount.add(dot);
        }
        flashScale = w.id === 'operator' ? 0.8 : (w.type === 'pistol' ? 0.34 : (w.suppressed ? 0.26 : 0.56));
        flashPower = w.id === 'operator' ? 48 : (w.type === 'pistol' ? 19 : (w.suppressed ? 9 : 28));
      }

      const spriteMat = new THREE.SpriteMaterial({
        map: muzzleTex, color: 0xffe2b0, transparent: true, opacity: 0.95,
        blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false
      });
      const flash = new THREE.Sprite(spriteMat);
      flash.position.set(...muzzleLocal);
      flash.scale.set(flashScale, flashScale, 1);
      flash.visible = false;
      root.add(flash);
      const light = new THREE.PointLight(0xffb060, 0, 3.0, 2);
      light.position.set(...muzzleLocal);
      root.add(light);
      this.flashes.push({ flash, light, scale: flashScale, power: flashPower, t: 0 });
      this.gunMeta.push({ usedGlb, muzzle: muzzleLocal, eject: ejectLocal, info: glbInfo });
    }
  }

  // =========================================================================
  // v0.7.0 GLB firearms
  // =========================================================================
  _hasGlb(w) {
    const g = w.model && w.model.glb;
    if (!g) return false;
    const gltf = this.glbs[g.key];
    if (!gltf || !gltf.scene) return false;
    if (g.silencer) {
      const s = this.glbs[g.silencer.key];
      if (!s || !s.scene) return false;
    }
    return true;
  }

  // Value-first matte two-tone tactical PBR palette (no garish gloss)
  _buildGlbPalette() {
    const mk = (color, roughness, metalness, envMapIntensity) => new THREE.MeshStandardMaterial({ color, roughness, metalness, envMapIntensity });
    this.pbr = {
      gunmetal:   mk(0x232C37, 0.60, 0.55, 0.55),  // #1B222B~#2A3440 main receiver / body
      deepmetal:  mk(0x1B222B, 0.64, 0.50, 0.45),  // dark gunmetal (barrel core, rails, dark parts)
      steel:      mk(0x3A4759, 0.44, 0.72, 0.80),  // slightly brighter satin steel (barrel / slide / cylinder)
      brightsteel:mk(0x566682, 0.34, 0.80, 1.00),  // knife blade / small metal accents
      polymer:    mk(0x171C23, 0.86, 0.14, 0.30),  // matte black grip / stock furniture
      accent:     mk(0x2B3642, 0.70, 0.32, 0.45),  // grey detail parts
      lens:       this.lensMat || mk(0x7fb3d9, 0.08, 0.8, 1.4)
    };
  }

  _glbMaterial(w, rawName) {
    const pbr = this.pbr || (this._buildGlbPalette(), this.pbr);
    const n = String(rawName || '').toLowerCase();
    if (n.includes('glass')) return pbr.lens;
    if (n.includes('silencer')) return pbr.deepmetal;

    if (w.id === 'knife') {
      if (n.includes('lightmetal')) return pbr.brightsteel;
      if (n.includes('green')) return pbr.accent;
      return pbr.polymer; // Black handle
    }
    if (w.type === 'pistol') {
      if (n.includes('wood')) return pbr.polymer;          // grip panels
      if (n.includes('lightmetal')) return pbr.steel;      // slide top / cylinder accents
      if (n.includes('grey')) return pbr.deepmetal;        // revolver frame
      if (n.includes('metal')) return pbr.gunmetal;        // slide / barrel body
      return pbr.deepmetal;                                // Black lower frame
    }
    // rifles + sniper
    if (n === 'metal') return pbr.steel;                   // barrel / front sight
    if (n === 'lightmetal' || n === 'mainlight') return pbr.steel;
    if (n === 'darkmetal' || n === 'maindark') return pbr.deepmetal;
    if (n === 'grey') return pbr.accent;
    if (n === 'wood' || n === 'darkwood' || n === 'green') return pbr.polymer;
    if (n === 'main' || n === 'black') return pbr.gunmetal;
    return pbr.gunmetal;
  }

  // Builds a GLB weapon inside `root` (root-local view space: -Z forward, +Y up, +X right).
  // The GLB raw frame is X-forward / Y-up / Z-right; we normalize its bounding box so the
  // barrel axis points exactly at the camera forward (-Z), the grip anchor lands on the
  // authoring point and the model length matches cfg.glb.length (metres).
  _buildGlbWeapon(w, root) {
    const cfg = w.model, g = cfg.glb;
    if (!this.pbr) this._buildGlbPalette();
    const gltf = this.glbs[g.key];
    const anchor = g.anchor || [0, 0, 0];
    const anchorAt = g.anchorAt || [0, -0.085, -0.02];

    // Authoring pivot: same convention as the legacy mount (+Z muzzle, +Y up, +X screen-left),
    // rotated 180° around Y so it faces the camera forward (-Z) in root space.
    const pivot = new THREE.Group();
    pivot.name = `glb-pivot-${w.id}`;
    pivot.rotation.y = Math.PI;
    root.add(pivot);

    // Raw GLB frame → pivot: rotate Y -90° (raw +X → pivot +Z, raw +Z → pivot -X) + scale + anchor offset
    const raw = new THREE.Group();
    raw.name = `glb-raw-${w.id}`;
    raw.rotation.y = -Math.PI / 2;
    pivot.add(raw);

    const body = gltf.scene;
    body.position.set(0, 0, 0); body.rotation.set(0, 0, 0); body.scale.setScalar(1);
    body.traverse(o => {
      if (!o.isMesh) return;
      const mn = (o.material && o.material.name) || o.name || '';
      o.material = this._glbMaterial(w, mn);
      o.frustumCulled = false; o.castShadow = false; o.receiveShadow = false;
    });
    raw.add(body);

    body.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(body);
    const rawLen = Math.max(0.0001, box.max.x - box.min.x);
    const S = g.length / rawLen;

    // Muzzle bore centre (raw): tip x = measured model max, y = bore centre from analysis
    let tip = [g.muzzle[0], g.muzzle[1], g.muzzle[2] || 0];

    // Phantom: mount the long suppressor coaxially on the muzzle (same raw frame, no gap / offset)
    if (g.silencer) {
      const sg = g.silencer;
      const silGltf = this.glbs[sg.key];
      const sil = silGltf.scene;
      sil.position.set(0, 0, 0); sil.rotation.set(0, 0, 0); sil.scale.setScalar(1);
      sil.traverse(o => {
        if (!o.isMesh) return;
        o.material = this._glbMaterial(w, 'silencer');
        o.frustumCulled = false; o.castShadow = false; o.receiveShadow = false;
      });
      sil.updateMatrixWorld(true);
      const sbox = new THREE.Box3().setFromObject(sil);
      const rel = sg.rel;                                   // suppressor scale relative to the rifle raw units
      const backPlane = tip[0] - sg.overlap;                // sleeve wraps slightly over the barrel tip
      const mountX = backPlane - sbox.min.x * rel;
      sil.scale.setScalar(rel);
      sil.position.set(mountX, tip[1], 0);
      raw.add(sil);
      tip = [mountX + sbox.max.x * rel, tip[1], 0];
    }

    // raw → pivot placement: pivot = anchorAt + S * R(raw - anchor), R(x,y,z) = (-z, y, x)
    raw.scale.setScalar(S);
    raw.position.set(
      anchorAt[0] + S * anchor[2],
      anchorAt[1] - S * anchor[1],
      anchorAt[2] - S * anchor[0]
    );

    const toRoot = (p) => {
      const px = anchorAt[0] - S * (p[2] - anchor[2]);
      const py = anchorAt[1] + S * (p[1] - anchor[1]);
      const pz = anchorAt[2] + S * (p[0] - anchor[0]);
      return [-px, py, -pz]; // pivot → root (rotate Y 180°)
    };

    // v0.7.0 GLB guns are shown bare (the legacy capsule hands looked like grey sausages around the
    // detailed models and hid them) — the OBJ fallback path in _buildAllViewmodels keeps them.
    return {
      key: g.key,
      scale: S,
      rawLen,
      length: g.length,
      muzzle: toRoot(tip),
      eject: g.eject ? toRoot(g.eject) : null,
      sightY: anchorAt[1] + S * ((g.sightY || 0) - anchor[1])
    };
  }

  glbInfo() {
    return WEAPONS.map((w, i) => ({
      id: w.id,
      glb: this.gunMeta[i] ? this.gunMeta[i].usedGlb : false,
      loaded: !!(w.model && w.model.glb && this.glbs[w.model.glb.key] && this.glbs[w.model.glb.key].scene),
      info: this.gunMeta[i] ? this.gunMeta[i].info : null
    }));
  }

  // -------------------------------------------------------------------------
  // Soft gloves — rounded capsules (authoring space = mount space)
  // -------------------------------------------------------------------------
  _cap(mat, r, len, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    const geo = new THREE.CapsuleGeometry(r, len, 6, 14);
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.scale.set(sx, sy, sz);
    m.castShadow = false; m.receiveShadow = false;
    return m;
  }

  _sph(mat, r, x, y, z, sx = 1, sy = 1, sz = 1) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat);
    m.position.set(x, y, z); m.scale.set(sx, sy, sz);
    return m;
  }

  _buildGlove(kind) {
    const g = new THREE.Group();
    const glove = this.gloveMat, plate = this.glovePlate;
    if (kind === 'rifle_right' || kind === 'pistol') {
      const lift = kind === 'pistol' ? 0.045 : 0.030;   // pistol grip sits higher in authoring space
      // back of the hand on the shooter's right side of the grip
      g.add(this._cap(glove, 0.026, 0.046, -0.040, -0.104 + lift, -0.050, 0.30, 0.10, -0.16, 1.15, 1, 0.82));
      // fingers wrapping across the front of the grip (index -> pinky)
      const fy = [-0.062, -0.083, -0.103, -0.121];
      const fz = [-0.020, -0.012, -0.011, -0.015];
      for (let i = 0; i < 4; i++) {
        g.add(this._cap(glove, 0.0105, 0.040, -0.006 + i * 0.003, fy[i] + lift, fz[i], 0.05, 0.22, 1.42));
      }
      // thumb wrapping over the left side
      g.add(this._cap(glove, 0.0118, 0.038, -0.026, -0.060 + lift, -0.030, 0.40, 0.55, 0.95));
      // soft knuckle guard on the back of the glove
      g.add(this._sph(plate, 0.022, -0.049, -0.090 + lift, -0.040, 0.82, 1.18, 0.62));
      // wrist + cuff + forearm (exits the bottom of the screen)
      g.add(this._cap(glove, 0.026, 0.05, -0.062, -0.152 + lift, -0.072, 1.05, 0, -0.22));
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.036, 0.046, 18), plate);
      cuff.position.set(-0.066, -0.178 + lift, -0.096); cuff.rotation.set(1.05, 0, -0.22);
      g.add(cuff);
      g.add(this._cap(glove, 0.028, 0.17, -0.075, -0.25 + lift, -0.16, 1.05, 0, -0.22));
    } else if (kind === 'rifle_left') {
      // support hand cupping the underside of the handguard (z ≈ 0.40, y ≈ -0.02)
      g.add(this._cap(glove, 0.025, 0.05, 0.012, -0.030, 0.405, 0.10, 0, 0.30, 1.2, 1, 0.82));
      for (let i = 0; i < 4; i++) {
        g.add(this._cap(glove, 0.0105, 0.032, -0.023, -0.014, 0.372 + i * 0.024, 0.12, 0, -0.22));
      }
      g.add(this._cap(glove, 0.0118, 0.034, 0.028, -0.022, 0.408, 0.10, 0.25, 0.42));
      g.add(this._cap(glove, 0.025, 0.05, 0.036, -0.085, 0.375, 1.05, 0, 0.32));
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.035, 0.044, 18), plate);
      cuff.position.set(0.044, -0.115, 0.345); cuff.rotation.set(1.05, 0, 0.32);
      g.add(cuff);
      g.add(this._cap(glove, 0.027, 0.16, 0.056, -0.185, 0.285, 1.05, 0, 0.32));
    }
    g.traverse(o => { if (o.isMesh) { o.frustumCulled = false; } });
    return g;
  }

  _populateWeapon(w, mount, cfg) {
    const addGeo = (geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.scale.set(sx, sy, sz);
      m.castShadow = false; m.receiveShadow = false;
      mount.add(m); return m;
    };
    const cyl = (rTop, rBot, len, mat, x, y, z, seg = 14) => {
      const geo = new THREE.CylinderGeometry(rTop, rBot, len, seg);
      return addGeo(geo, mat, x, y, z, Math.PI / 2, 0, 0);
    };
    const box = (w2, h2, d2, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
      return addGeo(new THREE.BoxGeometry(w2, h2, d2), mat, x, y, z, rx, ry, rz);
    };

    if (w.id === 'knife') {
      if (this.objs[cfg.body]) addGeo(this.objs[cfg.body], this.steel);
      if (this.objs[cfg.trim]) addGeo(this.objs[cfg.trim], this.gunTrim);
      box(0.105, 0.016, 0.024, this.gunDark, 0, 0.004, 0.03);
      box(0.062, 0.072, 0.018, this.coralAccent, 0, -0.008, -0.065);
      addGeo(new THREE.CylinderGeometry(0.03, 0.033, 0.03, 10), this.gunMetal, 0, -0.005, -0.148, Math.PI / 2, 0, 0);
      return;
    }

    // v0.6 smooth-shaded OBJ bodies (charcoal = gunMetal, steel accents = gunTrim)
    if (this.objs[cfg.body]) addGeo(this.objs[cfg.body], this.gunMetal);
    if (this.objs[cfg.trim]) addGeo(this.objs[cfg.trim], this.gunTrim);

    if (w.id === 'phantom') {
      // suppressor sleeve highlight + optic lens glint (the yellow hex lives in _buildAllViewmodels)
      const lens = addGeo(new THREE.CircleGeometry(0.010, 16), this.yellowGlow, 0, 0.101, 0.1345, 0, Math.PI, 0);
      lens.material = this.lensMat;
    } else if (w.id === 'operator') {
      // scope glass (objective + ocular)
      addGeo(new THREE.CircleGeometry(0.046, 24), this.lensMat, 0, 0.150, 0.4695, 0, 0, 0);
      addGeo(new THREE.CircleGeometry(0.037, 24), this.lensMat, 0, 0.150, -0.1315, 0, Math.PI, 0);
    }
  }

  _buildSpikeViewmodel(root) {
    const g = new THREE.Group();
    const matDark = new THREE.MeshStandardMaterial({ color: 0x1a2026, roughness: 0.46, metalness: 0.76, envMapIntensity: 0.9 });
    const matBody = new THREE.MeshStandardMaterial({ color: 0x303a42, roughness: 0.42, metalness: 0.78, envMapIntensity: 0.9 });
    const matPlate = new THREE.MeshStandardMaterial({ color: 0x8a6a43, roughness: 0.55, metalness: 0.45, envMapIntensity: 0.6 });
    const glow = new THREE.MeshStandardMaterial({ color: 0xff3a48, emissive: 0xff2434, emissiveIntensity: 1.45, roughness: 0.35, metalness: 0.2 });
    this.spikeGlow = glow;
    const dev = new THREE.Group();
    g.add(dev);
    const D = (geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
      const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); dev.add(m); return m;
    };
    D(new THREE.CylinderGeometry(0.31, 0.38, 0.1, 6), matDark, 0, 0.06, 0, 0, Math.PI / 6, 0);
    D(new THREE.CylinderGeometry(0.19, 0.24, 0.42, 6), matBody, 0, 0.33, 0, 0, Math.PI / 6, 0);
    D(new THREE.CylinderGeometry(0.235, 0.235, 0.08, 6), matPlate, 0, 0.58, 0, 0, Math.PI / 6, 0);
    D(new THREE.TorusGeometry(0.225, 0.026, 8, 32), glow, 0, 0.2, 0, Math.PI / 2, 0, 0);
    D(new THREE.TorusGeometry(0.225, 0.026, 8, 32), glow, 0, 0.5, 0, Math.PI / 2, 0, 0);
    D(new THREE.SphereGeometry(0.115, 18, 12), glow, 0, 0.83, 0);
    D(new THREE.TorusGeometry(0.135, 0.02, 8, 24), matPlate, 0, 0.83, 0, Math.PI / 2, 0, 0);
    D(new THREE.CylinderGeometry(0.012, 0.018, 0.32, 8), matDark, 0.14, 0.88, -0.1, 0.1, 0, -0.12);
    for (let i = 0; i < 3; i++) {
      const a = i / 3 * Math.PI * 2 + Math.PI / 6;
      D(new THREE.BoxGeometry(0.085, 0.07, 0.46), matBody, Math.sin(a) * 0.34, 0.06, Math.cos(a) * 0.34, 0, a, 0);
    }
    dev.scale.setScalar(0.21);
    dev.position.set(0.015, -0.06, -0.035);
    dev.rotation.set(-0.28, 0.5, 0.2);

    const glove = this.gloveMat, plate = this.glovePlate;
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.082, 0.09), glove);
    palm.position.set(0.015, -0.09, -0.015); palm.rotation.set(-0.15, 0.2, 0.25); g.add(palm);
    for (let i = 0; i < 4; i++) {
      const finger = new THREE.Mesh(new THREE.BoxGeometry(0.019, 0.06, 0.025), glove);
      finger.position.set(-0.012 + i * 0.019, -0.055, -0.05 + i * 0.005);
      finger.rotation.set(-0.35, 0.2, 0.08); g.add(finger);
    }
    const knuckle = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.018, 0.05), plate);
    knuckle.position.set(0.016, -0.082, 0.006); knuckle.rotation.set(-0.15, 0.2, 0.25); g.add(knuckle);
    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.046, 0.22, 6, 12), glove);
    forearm.position.set(0.085, -0.22, 0.075); forearm.rotation.set(0.55, -0.25, -0.62); g.add(forearm);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.058, 0.05, 12), plate);
    cuff.position.set(0.06, -0.175, 0.04); cuff.rotation.set(0.55, -0.25, -0.62); g.add(cuff);

    root.add(g);
  }

  // -------------------------------------------------------------------------
  // Brass casings (ejected on every gunshot, fly + tumble in view space)
  // -------------------------------------------------------------------------
  _buildCasings() {
    const geo = new THREE.CylinderGeometry(0.0098, 0.0094, 0.032, 10);
    for (let i = 0; i < 14; i++) {
      const m = new THREE.Mesh(geo, this.brassMat);
      m.visible = false;
      m.frustumCulled = false;
      this.viewScene.add(m);
      this.casings.push({ mesh: m, life: 0, vel: new THREE.Vector3(), spin: new THREE.Vector3() });
    }
  }

  _ejectCasing() {
    const cfg = this.current.model;
    const meta = this.gunMeta[this.currentIndex];
    const eject = (meta && meta.eject) || (cfg && cfg.eject);
    if (!eject) return;
    const root = this.groups[this.currentIndex];
    const c = this.casings[this.casingCursor++ % this.casings.length];
    root.updateMatrixWorld(true);
    const p = _v1.set(eject[0], eject[1], eject[2]).applyMatrix4(root.matrixWorld);
    c.mesh.position.copy(p).x += 0.035;
    c.mesh.position.y += 0.012;
    c.mesh.rotation.set(rand(0, 6.28), rand(0, 6.28), rand(0, 6.28));
    c.mesh.scale.setScalar(1);
    c.mesh.visible = true;
    const sn = this.current.type === 'sniper' ? 1.35 : (this.current.type === 'pistol' ? 1.1 : 1.0);
    c.vel.set(rand(0.85, 1.35) * sn, rand(0.5, 0.88) * sn, rand(-0.02, 0.18));
    c.spin.set(rand(-22, 22), rand(-16, 16), rand(-22, 22));
    c.life = 0.62;
  }

  _updateCasings(dt) {
    for (const c of this.casings) {
      if (c.life <= 0) continue;
      c.life -= dt;
      if (c.life <= 0) { c.mesh.visible = false; continue; }
      c.vel.y -= 3.4 * dt;
      c.mesh.position.addScaledVector(c.vel, dt);
      c.mesh.rotation.x += c.spin.x * dt; c.mesh.rotation.y += c.spin.y * dt; c.mesh.rotation.z += c.spin.z * dt;
      if (c.mesh.position.z > 0.25) { c.life = 0; c.mesh.visible = false; }
    }
  }

  // =========================================================================
  // Weapon switching / ammo
  // =========================================================================
  setAimMode(aiming) { this.aiming = aiming; }

  switchTo(index, instant = false) {
    if (index < 0 || index >= WEAPONS.length) return;
    if (index === this.currentIndex && !instant) return;
    for (const f of this.flashes) { f.flash.visible = false; f.light.intensity = 0; f.t = 0; }
    this.currentIndex = index;
    this.current = WEAPONS[index];
    this.reloading = false; this.reloadT = 0;
    this.burstRemaining = 0; this.burstTimer = 0;
    this.fireQueued = false;
    this.aiming = false;
    this.adsT = 0;
    this.attacking = false; this.attackTimer = 0;
    this.kickPos.set(0, 0, 0); this.kickRot.set(0, 0, 0);
    this.equipTime = instant ? 0.001 : Math.max(0.2, this.current.equip);
    this.equipT = instant ? this.equipTime : 0;
    for (let i = 0; i < this.groups.length; i++) this.groups[i].visible = (i === index);
    this.bloom = 0;
    this.spreadVisual = 0;
    this.lastStepIndex = null;
    if (this.callbacks.onSwitch) this.callbacks.onSwitch(this.current, index);
  }

  refillAll() {
    for (let i = 0; i < WEAPONS.length; i++) {
      this.slots[i].ammo = WEAPONS[i].mag;
      this.slots[i].reserve = WEAPONS[i].reserve;
    }
    this.reloading = false; this.reloadT = 0;
    this.burstRemaining = 0; this.burstTimer = 0;
    this.bloom = 0; this.fireCooldown = 0;
    this.shotLog = [];
  }

  // -------------------------------------------------------------------------
  // Trigger / alt fire (v0.6 strict semi-auto cooldown + Operator RMB toggle)
  // -------------------------------------------------------------------------
  triggerDown() {
    if (this.current.type === 'melee') { this._startMelee(false); return; }
    if (this.current.type === 'spike') return;
    this.triggerHeld = true;
    const st = this.slots[this.currentIndex];
    const semi = this.current.type === 'pistol' || this.current.type === 'sniper';
    if (semi) {
      // v0.6: never buffer clicks during the cooldown — spam-clicking cannot beat the weapon RPS
      if (this.fireCooldown <= 0.0001 && this.equipT >= this.equipTime && !this.reloading) {
        this.fireQueued = true;
      } else if (st.ammo <= 0 && this.fireCooldown <= 0.0001 && !this.reloading) {
        this.audio.playSfx('dryfire', { volume: 0.75, rate: rand(0.96, 1.04) });
        this.fireCooldown = 0.22;
      }
    } else if (st.ammo <= 0 && this.fireCooldown <= 0 && !this.reloading) {
      this.audio.playSfx('dryfire', { volume: 0.75, rate: rand(0.96, 1.04) });
      this.fireCooldown = 0.22;
    }
  }

  triggerUp() { this.triggerHeld = false; }

  altDown() {
    const w = this.current;
    if (w.type === 'melee') { this._startMelee(true); return; }
    if (w.type === 'spike') return;
    if (w.altBurst) {
      if (this.equipT < this.equipTime || this.reloading) return;
      if (this.burstRemaining > 0) return;
      if (this.slots[this.currentIndex].ammo <= 0) {
        this.audio.playSfx('dryfire', { volume: 0.75 });
        return;
      }
      this.burstRemaining = w.altBurst;
      this.burstTimer = 0;
      return;
    }
    if (w.type === 'sniper') {
      // v0.6: Operator scope is a TOGGLE (click = 2.5x held, click again = release)
      if (this.equipT < Math.min(this.equipTime, 0.35)) return;
      this.aiming = !this.aiming;
      return;
    }
    if (w.type === 'rifle' || w.type === 'pistol') {
      this.aiming = true;
    }
  }

  altUp() {
    // Operator ignores the button release — the toggle state persists until the next click.
    if (this.current.type === 'sniper') return;
    this.aiming = false;
  }

  startReload() {
    const w = this.current, st = this.slots[this.currentIndex];
    if (!w.mag || this.reloading) return false;
    if (st.ammo >= w.mag || st.reserve <= 0) return false;
    if (this.equipT < Math.min(this.equipTime, 0.35)) return false;
    this.reloading = true;
    this.reloadTotal = w.reload;
    this.reloadT = w.reload;
    this.aiming = false;
    this.burstRemaining = 0;
    this.audio.playSfx('reload', { volume: 0.85, rate: w.type === 'pistol' ? 1.12 : 1.0 });
    if (this.callbacks.onReloadStart) this.callbacks.onReloadStart(w);
    return true;
  }

  // =========================================================================
  // Update
  // =========================================================================
  update(dt, time) {
    const w = this.current, st = this.slots[this.currentIndex];
    this.clock += dt;

    // timers
    this.fireCooldown = Math.max(0, this.fireCooldown - dt);
    this.heavyCooldown = Math.max(0, this.heavyCooldown - dt);
    this.timeSinceFire += dt;
    // v0.6: bloom recovers fast once the trigger rests
    if (this.timeSinceFire > 0.055) {
      const rec = (w.spread && w.spread.recovery) || 3.2;
      this.bloom = Math.max(0, this.bloom - dt * rec);
    }
    if (this.equipT < this.equipTime) this.equipT = Math.min(this.equipTime, this.equipT + dt);

    // ADS (disabled while reloading / switching)
    let adsTarget = 0;
    if (this.aiming && (w.type === 'rifle' || w.type === 'sniper' || w.type === 'pistol')) {
      if (!this.reloading && !this.attacking) adsTarget = 1;
    }
    if (this.equipT < this.equipTime) adsTarget = 0;
    this.adsT = damp(this.adsT, adsTarget, 11, dt);
    if (this.adsT < 0.001) this.adsT = 0;

    // reload timer
    if (this.reloading) {
      this.reloadT -= dt;
      if (this.reloadT <= 0) {
        const need = w.mag - st.ammo;
        const take = Math.min(need, st.reserve);
        st.ammo += take; st.reserve -= take;
        this.reloading = false; this.reloadT = 0;
        if (this.callbacks.onReloadEnd) this.callbacks.onReloadEnd(w);
      }
    }

    // melee attack timeline
    if (this.attacking) {
      this.attackTimer += dt;
      if (!this.attackHitDone && this.attackTimer >= this.attackHitAt) {
        this.attackHitDone = true;
        this._resolveMeleeHit();
      }
      if (this.attackTimer >= this.attackDur) {
        this.attacking = false; this.attackTimer = 0;
      }
    }

    // firing (strict fireCooldown gate for every weapon)
    if (!this.reloading && this.equipT >= this.equipTime && w.type !== 'melee' && w.type !== 'spike') {
      if (this.burstRemaining > 0) {
        this.burstTimer -= dt;
        if (this.burstTimer <= 0 && this.fireCooldown <= 0) {
          if (st.ammo > 0) {
            this._fireShot(this.adsT > 0.5);
            this.burstRemaining--;
            this.burstTimer = 0.085;
            this.fireCooldown = 0.085;
            if (this.burstRemaining === 0) this.fireCooldown = Math.max(0.28, 3 / w.rps + 0.06);
          } else {
            this.burstRemaining = 0;
          }
        }
      } else {
        if (this.fireQueued) {
          this.fireQueued = false;
          if (this.fireCooldown <= 0) {
            if (st.ammo > 0) {
              this._fireShot(this.adsT > 0.5);
            } else {
              this.audio.playSfx('dryfire', { volume: 0.7 });
              this.fireCooldown = 0.22;
            }
          }
        }
        if (this.triggerHeld && w.mode === '자동' && this.fireCooldown <= 0 && st.ammo > 0) {
          this._fireShot(this.adsT > 0.5);
        }
      }
    }

    // flash timers
    if (this.muzzleFlashT > 0) {
      this.muzzleFlashT -= dt;
      if (this.muzzleFlashT <= 0) {
        const f = this.flashes[this.currentIndex];
        if (f) { f.flash.visible = false; f.light.intensity = 0; }
      }
    }

    // dynamic spread (smooth open / close for the crosshair)
    const isAdsNow = this.adsT > 0.5;
    this.spreadTarget = this._spreadDeg(isAdsNow);
    const lambda = this.spreadTarget > this.spreadVisual ? 30 : 14;
    this.spreadVisual = damp(this.spreadVisual, this.spreadTarget, lambda, dt);

    // viewmodel (+ phase-synced footsteps)
    this._updateViewmodel(dt, time);
    this._updateCasings(dt);

    if (this.current.type === 'spike' && this.spikeGlow) {
      this.spikeGlow.emissiveIntensity = 1.6 + 0.9 * Math.sin(time * 3.2);
    }
  }

  _fireInterval(isAds) {
    const w = this.current;
    const rps = (isAds && w.adsRps) ? w.adsRps : w.rps;
    return 1 / rps;
  }

  // -------------------------------------------------------------------------
  // v0.6 spread model (degrees): still/crouch = tight, Shift walk = slight,
  // run = wide, airborne = widest, plus bloom accumulated per shot.
  // -------------------------------------------------------------------------
  _spreadDeg(isAds) {
    const w = this.current;
    const s = w.spread;
    if (!s) return 0;
    const sp = this.moveSpeed;
    const maxSp = w.move || 5.5;
    let move = 0;
    if (!this.grounded) {
      move = s.air * (isAds ? 0.55 : 1);
    } else if (this.walking) {
      move = s.walk * clamp(sp / Math.max(0.01, maxSp * 0.55), 0, 1);
    } else if (this.crouching) {
      move = s.walk * 0.55 * clamp(sp / Math.max(0.01, maxSp * 0.5), 0, 1);
    } else {
      const k = clamp((sp - maxSp * 0.35) / (maxSp * 0.65), 0, 1);
      move = s.run * Math.pow(k, 1.25);
    }
    let deg;
    if (isAds) {
      deg = s.adsBase + move * s.adsMul + this.bloom * s.bloom * (w.type === 'sniper' ? 1 : 0.5);
    } else {
      deg = s.base + move + this.bloom * s.bloom;
    }
    if (w.type === 'melee' || w.type === 'spike') deg = 0;
    return Math.max(0, deg);
  }

  getSpreadDeg() { return this.spreadVisual; }

  // Dynamic crosshair spread in real pixels for the current camera FOV.
  getSpreadPx() {
    const deg = this.spreadVisual;
    const fov = (this.camera && this.camera.fov) || 75;
    const h = (typeof window !== 'undefined' && window.innerHeight) ? window.innerHeight : 900;
    const halfRad = fov * Math.PI / 360;
    const px = Math.tan(deg * Math.PI / 180) / Math.max(0.05, Math.tan(halfRad)) * (h / 2);
    return px;
  }

  // =========================================================================
  // Firing / raycasting
  // =========================================================================
  _fireShot(isAds) {
    const w = this.current, st = this.slots[this.currentIndex];
    if (st.ammo <= 0) return;
    st.ammo--;
    this.timeSinceFire = 0;
    this.shotsFired++;
    this.shotLog.push(Math.round(this.clock * 10000) / 10000);
    if (this.shotLog.length > 64) this.shotLog.shift();
    this.bloom = clamp(this.bloom + (isAds ? 0.11 : 0.19) * (w.type === 'sniper' ? 1.6 : (w.type === 'pistol' ? 1.15 : 1.0)), 0, 1.0);
    this.fireCooldown = this._fireInterval(isAds);

    // flash
    const f = this.flashes[this.currentIndex];
    if (f) {
      f.flash.visible = true;
      f.flash.material.rotation = rand(0, Math.PI * 2);
      const s = f.scale * rand(0.85, 1.25);
      f.flash.scale.set(s, s, 1);
      f.light.intensity = f.power * rand(0.8, 1.15);
      this.muzzleFlashT = w.suppressed ? 0.035 : 0.055;
    }
    const rate = rand(0.95, 1.05);
    const vol = w.type === 'sniper' ? 1.0 : (w.suppressed ? 0.62 : 0.86);
    if (w.sfx) this.audio.playSfx(w.sfx, { volume: vol, rate });
    this._ejectCasing();

    // bullet direction with the same spread as the dynamic crosshair
    const cam = this.camera;
    cam.updateMatrixWorld();
    const dir = cam.getWorldDirection(_v1.clone()).normalize();
    const right = _v2.crossVectors(dir, _up).normalize();
    const upv = _v3.crossVectors(right, dir).normalize();
    const spreadDeg = this._spreadDeg(isAds);
    const sr = spreadDeg * Math.PI / 180;
    const ox = (Math.random() + Math.random() - 1) * sr;
    const oy = (Math.random() + Math.random() - 1) * sr;
    dir.addScaledVector(right, ox).addScaledVector(upv, oy).normalize();

    const origin = cam.position.clone();
    const startMuzzle = cam.position.clone().addScaledVector(right, 0.17).addScaledVector(upv, -0.13).addScaledVector(dir, 0.6);
    const result = this._traceBullet(origin, dir, w);
    this.fx.spawnTracer(startMuzzle, result.endPoint);

    // recoil
    const rec = this._recoilFor(w, isAds);
    if (this.callbacks.onRecoil) this.callbacks.onRecoil(rec[0], rec[1]);
    this.kickPos.z += 0.035 + (w.type === 'sniper' ? 0.05 : 0);
    this.kickPos.y += 0.004;
    this.kickRot.x += 0.07 + (w.type === 'sniper' ? 0.09 : 0) + (w.type === 'pistol' ? 0.045 : 0);
    this.kickRot.z += rand(-0.025, 0.025);
    this.kickRot.y += rand(-0.018, 0.018);
    if (this.callbacks.onShot) this.callbacks.onShot(w);
  }

  _recoilFor(w, isAds) {
    const k = isAds ? 0.78 : 1;
    let up = 0.008, side = 0.0025;
    if (w.id === 'vandal') { up = 0.0092; side = 0.0028; }
    else if (w.id === 'phantom') { up = 0.0076; side = 0.0021; }
    else if (w.id === 'operator') { up = 0.036; side = 0.004; }
    else if (w.id === 'classic') { up = 0.011; side = 0.0025; }
    else if (w.id === 'sheriff') { up = 0.024; side = 0.005; }
    const sway = Math.sin(this.bloom * 20.0) * 0.6 + rand(-0.6, 0.6);
    return [up * k * rand(0.86, 1.14), side * k * sway];
  }

  _bandFor(w, dist) {
    for (const b of w.bands) if (dist <= b.max) return b;
    return w.bands[w.bands.length - 1];
  }

  _traceBullet(origin, dir, w) {
    const raycaster = this.raycaster;
    let start = origin.clone();
    let travelled = 0;
    let mult = 1.0;
    let depth = 0;
    let endPoint = start.clone().addScaledVector(dir, 90);
    this.bots.group.updateMatrixWorld(true);
    const allObjects = this.world.shootables.concat(this.bots.activeHitMeshes);

    for (let guard = 0; guard < 6; guard++) {
      raycaster.set(start, dir);
      raycaster.far = 110;
      const hits = raycaster.intersectObjects(allObjects, false);
      if (!hits.length) {
        endPoint = start.clone().addScaledVector(dir, 85);
        break;
      }
      const hit = hits[0];
      endPoint = hit.point.clone();
      const obj = hit.object;
      if (obj.userData.hit && obj.userData.bot) {
        const bot = obj.userData.bot;
        const zone = obj.userData.zone;
        if (!bot.alive) { start = hit.point.clone().addScaledVector(dir, 0.05); continue; }
        const totalDist = travelled + hit.distance;
        const band = this._bandFor(w, totalDist);
        let dmg;
        if (zone === 'head') dmg = band.head;
        else if (zone === 'legs') dmg = band.legs;
        else dmg = band.body;
        dmg *= mult;
        const n = dir.clone().negate();
        this.fx.spawnSparks(hit.point, n, { color: 0xffe6b8, count: 12, spread: 0.85, speed: 2.2 });
        const res = this.bots.applyDamage(bot, dmg, zone, { weapon: w.name, weaponId: w.id, penetrated: depth > 0 });
        if (res.killed) this.fx.spawnKillBurst(hit.point, n);
        if (this.callbacks.onBotHit) {
          this.callbacks.onBotHit({ bot, zone, damage: dmg, point: hit.point.clone(), killed: res.killed, head: res.head, penetrated: depth > 0 });
        }
        break;
      }

      const normal = hit.face
        ? hit.face.normal.clone().transformDirection(obj.matrixWorld).normalize()
        : dir.clone().negate();
      const surface = obj.userData.surface || 'stone';
      this.fx.spawnSparks(hit.point, normal, {
        color: surface === 'metal' ? 0xffe2a8 : 0xffc47a,
        count: 14, spread: surface === 'metal' ? 1.2 : 1.0, speed: surface === 'metal' ? 3.4 : 2.4
      });
      this.fx.spawnDecal(hit.point, normal, surface === 'metal' ? 0.09 : 0.15);

      const canPen = obj.userData.penetrable && depth < w.pen;
      if (canPen) {
        const thick = obj.userData.thickness || 0.2;
        travelled += hit.distance + thick + 0.02;
        mult *= w.penRetention;
        start = hit.point.clone().addScaledVector(dir, thick + 0.02);
        depth++;
        this.fx.spawnSparks(start, dir, { color: 0xffd7a0, count: 8, spread: 0.7, speed: 1.6 });
        continue;
      }
      break;
    }
    return { endPoint, penetrated: depth > 0 };
  }

  // =========================================================================
  // Melee
  // =========================================================================
  _startMelee(heavy) {
    const w = this.current;
    if (w.type !== 'melee') return;
    if (this.equipT < this.equipTime || this.attacking) return;
    if (heavy && this.heavyCooldown > 0) return;
    this.attacking = true;
    this.attackHeavy = heavy;
    this.attackTimer = 0;
    this.attackDur = heavy ? 0.56 : 0.34;
    this.attackHitAt = heavy ? 0.2 : 0.1;
    this.attackHitDone = false;
    this.heavyCooldown = heavy ? w.heavyCooldown : 0.38;
    this.audio.playSfx('knife_swing', { volume: heavy ? 0.95 : 0.8, rate: heavy ? 0.78 : 1.16 });
    this.kickRot.z += (heavy ? -0.25 : 0.16);
  }

  _resolveMeleeHit() {
    const w = this.current;
    const cam = this.camera;
    cam.updateMatrixWorld();
    const dir = cam.getWorldDirection(_v1.clone()).normalize();
    this.raycaster.set(cam.position, dir);
    this.raycaster.far = 2.55;
    this.bots.group.updateMatrixWorld(true);
    const hits = this.raycaster.intersectObjects(this.bots.activeHitMeshes, false);
    if (!hits.length) return;
    const hit = hits[0];
    const bot = hit.object.userData.bot;
    if (!bot) return;
    const base = this.attackHeavy ? w.heavy : w.light;
    const toPlayer = _v2.set(cam.position.x - bot.x, 0, cam.position.z - bot.z);
    if (toPlayer.lengthSq() < 1e-5) toPlayer.set(0, 0, 1); else toPlayer.normalize();
    const behind = (toPlayer.z < -0.25);
    const dmg = base * (behind ? w.backstab : 1);
    const n = dir.clone().negate();
    this.fx.spawnSparks(hit.point, n, { color: 0xffe2b0, count: 14, speed: 2.5 });
    const res = this.bots.applyDamage(bot, dmg, 'body', { weapon: w.name, weaponId: w.id, melee: true, heavy: this.attackHeavy, backstab: behind });
    if (res.killed) this.fx.spawnKillBurst(hit.point, n);
    if (this.callbacks.onBotHit) {
      this.callbacks.onBotHit({ bot, zone: 'body', damage: dmg, point: hit.point.clone(), killed: res.killed, head: false, backstab: behind, melee: true });
    }
  }

  // =========================================================================
  // Viewmodel animation
  // =========================================================================
  notifyPlayer({ moveSpeed = 0, grounded = true, landing = 0, walking = false, crouching = false }) {
    this.moveSpeed = moveSpeed;
    this.grounded = grounded;
    this.walking = walking;
    this.crouching = crouching;
    if (landing > 0) this.landKick = Math.min(1, this.landKick + landing);
  }

  addLook(dx, dy) {
    this.lookSway.x += dx;
    this.lookSway.y += dy;
  }

  _updateViewmodel(dt, time) {
    const w = this.current;
    const root = this.groups[this.currentIndex];
    if (!root) return;
    const cfg = w.model;
    if (!cfg) return;

    const ads = smoothstep(0.0, 1.0, this.adsT);
    let px, py, pz, rx, ry, rz;
    [px, py, pz] = lerp3(cfg.hip, cfg.ads, ads);
    [rx, ry, rz] = lerp3(cfg.hipRot, cfg.adsRot, ads);

    // ---------------------------------------------------------------------
    // v0.6 bob is the SINGLE source for footstep timing.
    // bobY = (cos(2*phase) - 1) → foot contact (lowest point) at phase = π/2 + kπ.
    // ---------------------------------------------------------------------
    const sp = clamp(this.moveSpeed / 5.5, 0, 1);
    const silentWalk = this.walking;
    const bobScaleFactor = silentWalk ? 0.45 : (this.crouching ? 0.55 : 1);
    const bobTarget = (this.grounded && !this.reloading) ? sp * bobScaleFactor : 0;
    // v0.6.2: softer weight ramp (6.5/s) so the weapon eases in/out of the bob instead of snapping.
    this.bobWeight = damp(this.bobWeight, bobTarget, 6.5, dt);
    if (this.grounded) {
      // v0.6.2: stride cadence in rad/s of bobPhase (one footstep per π rad).
      // Scales sub-linearly with speed (sp^0.32): full run (≈5.4–6.0 m/s) sits at ~2.7 steps/sec
      // and the knife's 6.75 m/s can never run away (sp is clamped to 1). Shift walk is a touch
      // slower, crouch walk slower still; as sp → 0 the cadence eases to 0 with no start/stop pop.
      // (v0.6 had `(6.8 + 4.2 * moveSpeed) * (0.3 + bobWeight)` ≈ 38 rad/s = 12.4 steps/sec.)
      const strideMul = silentWalk ? 0.9 : (this.crouching ? 0.82 : 1);
      const cadence = 8.6 * Math.pow(sp, 0.32) * strideMul;
      this.bobPhase += dt * cadence;
    }
    // phase-locked footsteps
    const stepIndex = Math.floor((this.bobPhase - Math.PI / 2) / Math.PI);
    const bobActive = this.grounded && !this.reloading && this.bobWeight > 0.22 && this.moveSpeed > 0.75;
    if (bobActive) {
      if (this.lastStepIndex === null) this.lastStepIndex = stepIndex;
      else if (stepIndex !== this.lastStepIndex) {
        this.lastStepIndex = stepIndex;
        this.footstepTriggers++;
        if (this.callbacks.onFootstep) {
          this.callbacks.onFootstep({ speed: this.moveSpeed, walking: this.walking, crouching: this.crouching, phase: this.bobPhase });
        }
      }
    } else {
      this.lastStepIndex = stepIndex;
    }

    // v0.6.2: heavier Valorant-style figure-8 — lateral sway (sin φ) against a double-frequency
    // dip (cos 2φ - 1, lowest at foot contact φ = π/2 + kπ), with a restrained roll and a gentle
    // pitch that peaks mid-stride (sin 2φ) so the weapon reads as shoulder/arm inertia, not a jitter.
    const bobScale = (1 - ads * 0.78);
    const bobW = this.bobWeight * bobScale;
    const bobX = Math.sin(this.bobPhase) * 0.0095 * bobW;
    const bobY = (Math.cos(this.bobPhase * 2) - 1) * 0.5 * 0.0085 * bobW;
    px += bobX; py += bobY;
    rz += Math.sin(this.bobPhase) * 0.0105 * bobW;
    rx += Math.sin(this.bobPhase * 2) * 0.005 * bobW;

    // look sway (spring-damped — heavier follow, lags the mouse a touch instead of snapping)
    this.swayPos.x = damp(this.swayPos.x, clamp(this.lookSway.x, -20, 20), 7.5, dt);
    this.swayPos.y = damp(this.swayPos.y, clamp(this.lookSway.y, -16, 16), 7.5, dt);
    this.swayRot.x = damp(this.swayRot.x, clamp(this.lookSway.x, -26, 26), 7.5, dt);
    this.swayRot.y = damp(this.swayRot.y, clamp(this.lookSway.y, -20, 20), 7.5, dt);
    this.lookSway.x = damp(this.lookSway.x, 0, 10, dt);
    this.lookSway.y = damp(this.lookSway.y, 0, 10, dt);
    px += -this.swayRot.x * 0.00085 * bobScale;
    py += this.swayRot.y * 0.0007 * bobScale;
    ry += -this.swayRot.x * 0.00095 * bobScale;
    rx += -this.swayRot.y * 0.00075 * bobScale;
    py += Math.sin(time * 1.55) * 0.0022 * (1 - ads * 0.6);
    px += Math.sin(time * 0.8 + 0.5) * 0.0012 * (1 - ads * 0.6);

    // recoil kick decay
    this.kickPos.multiplyScalar(Math.exp(-15 * dt));
    this.kickRot.multiplyScalar(Math.exp(-13 * dt));
    px += this.kickPos.x * bobScale; py += this.kickPos.y * bobScale; pz += this.kickPos.z * bobScale;
    rx += this.kickRot.x * bobScale; ry += this.kickRot.y * bobScale; rz += this.kickRot.z * bobScale;

    // equip draw
    const ek = clamp(this.equipT / Math.max(0.001, this.equipTime), 0, 1);
    const eoff = 1 - easeOutCubic(ek);
    px += 0.04 * eoff; py -= 0.24 * eoff; pz += 0.05 * eoff;
    rx += 0.55 * eoff; ry += 0.24 * eoff; rz += -0.34 * eoff;

    // reload tilt + mag seat dip
    if (this.reloading) {
      const prog = 1 - clamp(this.reloadT / this.reloadTotal, 0, 1);
      const s = Math.sin(prog * Math.PI);
      const dip = smoothstep(0.56, 0.8, prog) * (1 - smoothstep(0.8, 0.94, prog));
      py -= 0.07 * s + 0.045 * dip;
      px += 0.025 * s;
      pz += 0.035 * s;
      rx += 0.26 * s + 0.10 * dip;
      ry += 0.24 * s;
      rz += 0.42 * s + 0.12 * dip;
    }

    if (this.landKick > 0.001) {
      py -= 0.03 * this.landKick; rx += 0.05 * this.landKick;
      this.landKick = damp(this.landKick, 0, 9, dt);
    }

    // melee swing
    if (this.attacking && w.type === 'melee') {
      const k = clamp(this.attackTimer / this.attackDur, 0, 1);
      const sw = Math.sin(k * Math.PI);
      if (this.attackHeavy) {
        const wind = smoothstep(0, 0.32, k) * (1 - smoothstep(0.32, 0.55, k));
        const slash = smoothstep(0.3, 0.55, k) * (1 - smoothstep(0.55, 0.95, k));
        px += -0.10 * wind + 0.16 * slash;
        py += 0.08 * wind - 0.10 * slash;
        pz += -0.04 * wind - 0.22 * slash;
        rx += 0.15 * wind + 0.55 * slash;
        ry += -0.55 * wind + 0.9 * slash;
        rz += 0.3 * wind - 0.95 * slash;
      } else {
        px += 0.11 * sw;
        py += 0.03 * sw;
        pz += -0.11 * sw;
        rx += 0.28 * sw;
        ry += 0.62 * sw;
        rz += -0.5 * sw;
      }
    }

    // operator scope: hide viewmodel when scoped
    if (w.type === 'sniper' && this.adsT > 0.55) root.visible = false;
    else root.visible = true;

    root.position.set(px, py, pz);
    root.rotation.set(rx, ry, rz);
  }
}
