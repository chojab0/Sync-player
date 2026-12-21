import * as THREE from 'three';
import { clone as skeletonClone } from 'three/addons/utils/SkeletonUtils.js';
import { collideMove, floorY, hasLineOfSight } from './world.js';

/* Monsters can never enter the subway car or the safe zone in front of its doors. */
const MONSTER_TRAIN_KEEP_OUT_Z = 2.25; // hard movement boundary (platform z < 2.25 is off-limits)
const MONSTER_TRAIN_SAFE_PLAYER_Z = 2.0; // player below this z (inside the car / doorway strip) is not sensed or attacked

/* ------------------------------------------------------------------ */
/* 3D clown monster model (CC0 "Scary Clown Character", source: mint.gg) */
/* rigged + skinned at build time (assets/models/clown_monster.glb)     */
/* ------------------------------------------------------------------ */
const MODEL_FOOT_Y = 0.9435; // model-space y of the soles (rest pose); feet are placed on the ground at y=0
let _clownGltf = null;
export function setMonsterModel(gltf) { _clownGltf = gltf; }
export function hasMonsterModel() { return !!_clownGltf; }

function makeGlowTexture(color) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 32);
  g.addColorStop(0, color); g.addColorStop(0.35, color.replace(/[\d.]+\)$/, '0.55)')); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
let _glowRed = null, _glowWhite = null;

/**
 * Clown monster rig.
 *  - guardian (exit blocker): 2.95m tall, darkened crimson-stained suit, burning red eye glow
 *  - roamer: 2.65m tall, pale ghostly clown, cold pale-green eye glow
 * Both share the skinned clown GLB (19k tris, 512px textures) — bones are driven procedurally here.
 */
function buildMonsterRig(kind) {
  const guardian = kind === 'guardian';
  if (!_glowRed) _glowRed = makeGlowTexture('rgba(255,60,40,0.95)');
  if (!_glowWhite) _glowWhite = makeGlowTexture('rgba(196,255,224,0.92)');

  const g = new THREE.Group(); // root at feet, faces local +Z
  const scale = guardian ? 1.57 : 1.41; // model is 1.88m tall → guardian 2.95m / roamer 2.65m
  g.scale.setScalar(scale);

  let body = null, skinned = null, bones = {}, headBone = null, glowMat = null, glowL = null, glowR = null;

  if (_clownGltf && _clownGltf.scene) {
    const clone = skeletonClone(_clownGltf.scene);
    clone.traverse((o) => {
      if (o.isBone) bones[o.name] = o;
      if (o.isSkinnedMesh) {
        skinned = o;
        o.frustumCulled = false; // bones move it far outside the original bounding box
        const mat = o.material.clone();
        mat.name = 'clown_' + kind;
        mat.metalness = 0.08;
        mat.roughness = 0.86;
        mat.normalScale = new THREE.Vector2(1.1, 1.1);
        if (guardian) {
          mat.color.setHex(0x9a8488);      // blood-stained, darker
          mat.emissive = new THREE.Color(0x2a0507); mat.emissiveIntensity = 0.6;
        } else {
          mat.color.setHex(0xe8e4dc);      // pale, ghostly
          mat.emissive = new THREE.Color(0x0a1014); mat.emissiveIntensity = 0.5;
        }
        o.material = mat;
      }
    });
    body = new THREE.Group();
    body.add(clone);
    body.position.y = MODEL_FOOT_Y;
    g.add(body);
    headBone = bones.Head || null;
  } else {
    // last-resort stand-in if the GLB failed to load (never expected)
    body = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: guardian ? 0x7a2a2a : 0xd8d2c8, roughness: 0.8 });
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.35, 0.9, 4, 10), mat); torso.position.y = 1.25; body.add(torso);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 12), mat); head.position.y = 2.0; body.add(head);
    headBone = new THREE.Object3D(); headBone.position.set(0, 2.0, 0.2); body.add(headBone);
    bones = { Head: headBone };
    g.add(body);
  }

  // eye glow sprites ride on the Head bone (model-space face ≈ (±0.055, 0.15, 0.145) relative to the head joint)
  const eyeOffsets = [[0.058, 0.148, 0.152], [-0.058, 0.148, 0.152]];
  glowMat = new THREE.SpriteMaterial({
    map: guardian ? _glowRed : _glowWhite, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.5,
  });
  const holder = headBone || g;
  const mkGlow = (pos) => {
    const s = new THREE.Sprite(glowMat);
    s.position.set(pos[0], pos[1], pos[2]);
    s.scale.set(guardian ? 0.28 : 0.22, guardian ? 0.15 : 0.125, 1);
    s.renderOrder = 4;
    holder.add(s);
    return s;
  };
  glowL = mkGlow(eyeOffsets[0]); glowR = mkGlow(eyeOffsets[1]);

  // a bigger soft halo only visible during chase / jumpscare (added around the head)
  const haloMat = new THREE.SpriteMaterial({
    map: guardian ? _glowRed : _glowWhite, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.0,
  });
  const halo = new THREE.Sprite(haloMat);
  halo.position.set(0, 0.145, 0.16); halo.scale.set(0.64, 0.46, 1); halo.renderOrder = 3;
  holder.add(halo);

  const hipsRestY = bones.Hips ? bones.Hips.position.y : -0.30;
  return { group: g, body, skinned, bones, headBone, glowMat, haloMat, halo, glowL, glowR, scale, hipsRestY, kind };
}

/** Thin dark silhouette outline so the body reads in total darkness. */
export class Monster {
  constructor(scene, world, opts = {}) {
    this.world = world;
    this.kind = opts.kind || 'roamer';
    this.guardian = this.kind === 'guardian';
    this.exit = opts.exit || null;
    this.rig = buildMonsterRig(this.kind);
    this.mesh = this.rig.group;
    this.eyeGlow = this.rig.glowL;
    this.glowMat = this.rig.glowMat;
    scene.add(this.mesh);

    this.time = Math.random() * 100;
    this.search = null;
    this.seed = Math.random() * 6.283;
    this.phase = Math.random() * 6;
    this.jawCur = 0.08;
    this.armReach = 0;
    this.scareT = 0;
    this.twitchT = 0;
    this.nextTwitch = 1.2 + Math.random() * 3.5;
    this.dark = 0;
    this.eyeTarget = 1;
    this.laughT = 0;
    this.voiceCd = 0;

    if (this.guardian) {
      this.x = this.exit.guard.x; this.z = this.exit.guard.z; this.y = 5;
      this.homeX = this.x; this.homeZ = this.z; this.homeYaw = this.exit.guard.yaw;
      this.yaw = this.homeYaw;
      this.state = 'guard'; this.alerted = false; this.lungeCd = 0; this.lungeT = 0;
      this.attackCd = 0; this.exhausted = false;
      this.radius = 0.55;
      this.speed = 0;
      this.aggro = 0;
    } else {
      const sp = opts.start || world.waypoints[opts.startNode || 0];
      this.node = opts.startNode || 0;
      this.x = sp.x + (Math.random() - 0.5) * 0.6; this.z = sp.z + (Math.random() - 0.5) * 0.6;
      this.y = floorY(world, this.x, this.z);
      this.yaw = Math.random() * Math.PI * 2;
      this.targetNode = world.graph[this.node][Math.floor(Math.random() * world.graph[this.node].length)] || this.node;
      this.prevNode = this.node;
      this.state = 'wander';
      this.radius = 0.5;
      this.speed = 0;
      this.growlT = 2 + Math.random() * 6;
      this.footT = 0; this.detectT = 0; this.lostT = 0; this.stuckT = 0; this.lastX = this.x; this.lastZ = this.z;
      this.attackCd = 0; this.lungeAnim = 0;
      this.returnNode = null;
    }
    this.mesh.position.set(this.x, this.y, this.z);
    this.mesh.rotation.y = this.yaw;
  }

  /** World-space point at the clown's face (used by the jumpscare close-up camera). */
  headWorld(target) {
    const r = this.rig;
    this.mesh.updateMatrixWorld(true);
    const v = target || new THREE.Vector3();
    if (r.headBone) {
      v.set(0, 0.145, 0.14);
      r.headBone.localToWorld(v);
      return v;
    }
    v.set(this.x, this.y + 2.7, this.z);
    return v;
  }

  _face(dx, dz, dt, rate = 8) {
    if (Math.abs(dx) + Math.abs(dz) < 0.0001) return;
    const target = Math.atan2(dx, dz);
    let diff = target - this.yaw;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    this.yaw += diff * Math.min(1, dt * rate);
  }

  _moveToward(tx, tz, speed, dt) {
    const dx = tx - this.x, dz = tz - this.z;
    const d = Math.hypot(dx, dz);
    if (d < 0.001) { this.speed = 0; return d; }
    const nx = dx / d, nz = dz / d;
    const step = Math.min(d, speed * dt);
    const pos = { x: this.x, z: this.z };
    collideMove(this.world, pos, nx * step, nz * step, this.radius, 2.5, this.y);
    // monsters NEVER step onto the train / the safe zone in front of the train doors
    if (pos.z < MONSTER_TRAIN_KEEP_OUT_Z) {
      if (this.y < 0.35 && this.z >= MONSTER_TRAIN_KEEP_OUT_Z) pos.z = MONSTER_TRAIN_KEEP_OUT_Z;
      else pos.z = Math.max(pos.z, MONSTER_TRAIN_KEEP_OUT_Z);
    }
    const moved = Math.hypot(pos.x - this.x, pos.z - this.z);
    this.x = pos.x; this.z = pos.z;
    this.y = floorY(this.world, this.x, this.z);
    this._face(dx, dz, dt, this.state === 'chase' ? 10 : 5);
    this.speed = dt > 0 ? moved / dt : 0;
    return d;
  }

  /** Freeze the creature in a full jumpscare pose (used for the death cut). */
  scare() {
    this.scareT = 1;
    this.jawCur = 0.85;
    this._applyPose(0.016);
  }

  /** Walk to a hiding spot (phone booth / toilet stall / coin locker) and peer in hunting for the hidden player. */
  beginSearch(spot) {
    this.search = { booth: spot, phase: 'approach', t: 0, soundT: 0.6 };
    this.state = 'search';
    this.speed = 2.9;
    this.attackCd = 0;
    this.lostT = 0;
  }

  /** success=true → it gives up and walks away; false → it lunges at the hiding spot. */
  endSearch(success) {
    if (!this.search) return;
    this.search.phase = 'leave';
    this.search.t = 0;
    this.search.success = !!success;
    this.speed = 0;
    if (success) {
      this.state = 'return'; this.returnNode = null; this.lostT = 0; this.growlT = 1.5;
    }
  }

  _updateSearch(dt, ctx) {
    const s = this.search; if (!s) return;
    const b = s.booth; s.t += dt; s.soundT -= dt;
    if (s.phase === 'approach') {
      const d = this._moveToward(b.standX, b.standZ, 3.0, dt);
      if (d < 0.32) {
        s.phase = 'inspect'; s.t = 0; this.speed = 0;
        this._face(b.x - this.x, b.z - this.z, dt, 14);
        if (ctx.cb && ctx.cb.onGrowl) ctx.cb.onGrowl(this, false);
      }
    } else if (s.phase === 'inspect') {
      this.speed = 0;
      this._face(b.x - this.x, b.z - this.z, dt, 7);
      if (s.soundT <= 0) { s.soundT = 2.2 + Math.random() * 1.8; if (ctx.cb && ctx.cb.onGrowl) ctx.cb.onGrowl(this, false); }
    } else if (s.phase === 'leave') {
      this.speed = 0;
      if (s.success) {
        const awayYaw = Math.atan2(b.x - this.x, b.z - this.z) + Math.PI + Math.sin(s.t * 1.4) * 0.5;
        let diff = awayYaw - this.yaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.yaw += diff * Math.min(1, dt * 2.2);
        if (s.t > 1.3) { this.search = null; this.state = 'return'; this.returnNode = null; this.lostT = 0; }
      } else if (s.t > 0.45) {
        this.search = null;
      }
    }
  }

  /* ---------------- procedural bone animation of the clown rig ---------------- */
  _applyPose(dt) {
    const r = this.rig, B = r.bones;
    const guardian = this.guardian;
    const chase = this.state === 'chase' || this.state === 'lunge' || this.state === 'retreat';
    const scared = this.scareT > 0;
    const p = this.phase;
    this.time += dt;
    const t = this.time;
    const seed = this.seed || 0;
    const sw = Math.sin(p), cw = Math.cos(p);
    const walkAmt = Math.min(1.4, this.speed / 1.5);
    const sr = this.search;
    const inspecting = !!(sr && sr.phase === 'inspect');
    const leaving = !!(sr && sr.phase === 'leave');

    // twitch timer (sudden head/neck jerks)
    this.nextTwitch -= dt;
    if (this.nextTwitch <= 0) { this.nextTwitch = 1.0 + Math.random() * 4.0; this.twitchT = 0.14 + Math.random() * 0.24; }
    if (this.twitchT > 0) this.twitchT -= dt;
    const tw = this.twitchT > 0;

    const set = (name, x, y, z) => { const o = B[name]; if (o) o.rotation.set(x, y, z); };

    /* ---- legs: lopsided waddling limp (right leg drags); faster beast stride on chase ---- */
    const stride = chase ? 0.44 : 0.30;
    const limp = guardian ? 0.86 : 0.68;
    set('ThighL', sw * stride * walkAmt - (chase ? 0.08 : 0.02), 0, -0.02);
    set('ThighR', -sw * stride * limp * walkAmt - (chase ? 0.05 : 0.0), 0, 0.03);
    set('ShinL', Math.max(0, -sw) * (chase ? 0.62 : 0.46) * walkAmt + 0.05 + (chase ? 0.14 : 0));
    set('ShinR', Math.max(0, sw) * (chase ? 0.52 : 0.32) * walkAmt + 0.16 + (chase ? 0.12 : 0));
    set('FootL', -Math.max(0, sw) * 0.22 * walkAmt - (chase ? 0.04 : 0), 0, 0);
    set('FootR', 0.20 - Math.max(0, -sw) * 0.06 * walkAmt, 0, 0); // drooping dragged foot

    /* ---- hips / spine / chest: bob, lurch and sway ---- */
    const bob = Math.abs(cw) * (chase ? 0.05 : 0.032) * walkAmt;
    const breathe = Math.sin(t * 1.4 + seed) * 0.012;
    if (B.Hips) {
      B.Hips.position.y = r.hipsRestY + bob + breathe - (chase ? (guardian ? 0.02 : 0.04) : 0);
      B.Hips.rotation.set(chase ? 0.06 : 0.01, -sw * 0.14 * walkAmt, sw * (guardian ? 0.06 : 0.10) * walkAmt + (guardian ? 0 : 0.05) + Math.sin(t * 0.7 + seed) * 0.03);
    }
    set('Spine', (chase ? 0.10 : 0.02) + sw * 0.02 * walkAmt, sw * 0.05 * walkAmt, sw * 0.05 * walkAmt);

    let lean = (guardian ? 0.06 : 0.05) + Math.sin(t * 0.9 + seed) * 0.03 + walkAmt * 0.05 * (guardian ? 1.0 : 0.8);
    let chestY = sw * (chase ? 0.18 : 0.10) * walkAmt;
    let chestZ = (guardian ? 0.02 : 0.08) + sw * (guardian ? 0.07 : 0.10) * walkAmt + Math.sin(t * 0.6 + seed) * 0.04;
    if (chase) lean += guardian ? 0.19 : 0.22;
    if (inspecting) { lean = 0.20 + Math.sin(t * 1.2) * 0.03; chestY = Math.sin(t * 0.9) * 0.10; chestZ = Math.sin(t * 0.7 + seed) * 0.07; }
    if (leaving) { lean = 0.04; }
    if (scared) { lean = -0.05; chestY = Math.sin(t * 51) * 0.04; chestZ = Math.sin(t * 47) * 0.04; }
    set('Chest', lean, chestY, chestZ);

    /* ---- neck & head: roamer's head hangs crooked sideways; sudden twitches; chase thrusts it forward ---- */
    let nX, nY, nZ, hX, hY, hZ;
    if (inspecting) {
      nX = 0.20 + Math.sin(t * 1.1) * 0.05;
      nZ = Math.sin(t * 0.9 + seed) * 0.24 + (tw ? Math.cos(t * 55) * 0.12 : 0);
      nY = Math.sin(t * 1.4 + seed) * 0.20;
      hX = -0.10 + Math.sin(t * 0.8) * 0.06;
      hZ = -0.18 + Math.sin(t * 1.6 + seed) * 0.26 + (tw ? Math.sin(t * 70) * 0.20 : 0);
      hY = Math.sin(t * 2.1 + seed) * 0.30;
    } else if (leaving) {
      nX = 0.08; nZ = sr && sr.success ? 0.26 : 0.08; nY = Math.sin(t * 2.4) * 0.34;
      hX = 0.02; hZ = sr && sr.success ? 0.24 : 0.12; hY = Math.sin(t * 3.1) * 0.4;
    } else if (scared) {
      nX = -0.10 + Math.sin(t * 62) * 0.03; nZ = (guardian ? 0.04 : -0.10) + Math.sin(t * 62) * 0.04; nY = Math.sin(t * 51) * 0.07;
      hX = -0.14 + Math.sin(t * 73) * 0.04; hZ = (guardian ? 0.04 : -0.08) + Math.cos(t * 67) * 0.07; hY = Math.sin(t * 88) * 0.10;
    } else if (chase) {
      nX = 0.16 + Math.sin(t * 9) * 0.05;
      nZ = (guardian ? 0.08 : -0.14) + Math.sin(p) * 0.08;
      nY = Math.sin(p * 0.5) * 0.10;
      hX = -0.22 + Math.sin(t * 13) * 0.06;
      hZ = (guardian ? 0.08 : -0.16) + Math.sin(t * 9) * 0.10 + (tw ? Math.sin(t * 80) * 0.18 : 0);
      hY = Math.sin(t * 15) * 0.12;
    } else {
      // loitering: crooked drooping head (roamer far more), slow scanning, sudden twitches
      const droop = guardian ? 0.10 : 0.30;
      nX = (guardian ? 0.06 : 0.14) + Math.sin(t * 0.8 + seed) * 0.08 + (tw ? Math.sin(t * 70) * 0.08 : 0);
      nZ = (droop + Math.sin(t * 0.47 + seed) * (guardian ? 0.06 : 0.12)) + (tw ? Math.cos(t * 60) * 0.14 : 0);
      nY = Math.sin(t * 0.6 + seed) * 0.22;
      hX = 0.05 + Math.sin(t * 1.1) * 0.05;
      hZ = (guardian ? 0.04 : 0.26) + Math.sin(t * 0.43 + seed) * 0.10 + (tw ? Math.cos(t * 75) * 0.24 : 0);
      hY = Math.sin(t * 0.63 + seed) * (guardian ? 0.18 : 0.26) + (this.alerted && guardian ? 0.18 : 0);
    }
    set('Neck', nX, nY, nZ);
    set('Head', hX, hY, hZ);

    /* ---- arms: hanging, swinging; reach forward on chase; pat the glass while inspecting ---- */
    const reachTarget = scared ? 1 : (chase ? 0.95 : (this.alerted && guardian ? 0.5 : 0));
    this.armReach += (reachTarget - this.armReach) * Math.min(1, dt * 7);
    const reach = this.armReach;
    if (inspecting) {
      const pat = Math.sin(t * 2.6 + seed) * 0.06;
      set('UpperArmL', -0.42 + pat, 0, 0.20 + Math.sin(t * 1.7) * 0.05);
      set('UpperArmR', -0.42 - pat, 0, -0.20 + Math.sin(t * 1.7) * 0.05);
      set('ForearmL', -0.18 + Math.sin(t * 1.9) * 0.08, 0, 0.05);
      set('ForearmR', -0.18 + Math.cos(t * 2.1) * 0.08, 0, -0.05);
      set('HandL', -0.18 + Math.sin(t * 5.2) * 0.14, 0, Math.sin(t * 2.3) * 0.12);
      set('HandR', -0.18 + Math.cos(t * 4.7) * 0.14, 0, Math.cos(t * 2.1) * 0.12);
    } else if (scared) {
      const trem = Math.sin(t * 55) * 0.05;
      set('UpperArmL', -0.42 + trem, 0, 0.26); set('UpperArmR', -0.42 - trem, 0, -0.26);
      set('ForearmL', -0.20, 0, 0.06); set('ForearmR', -0.20, 0, -0.06);
      set('HandL', -0.25 + Math.sin(t * 47) * 0.1, 0, 0); set('HandR', -0.25 + Math.cos(t * 45) * 0.1, 0, 0);
    } else if (chase) {
      const swA = Math.sin(p);
      set('UpperArmL', -0.34 + swA * 0.16, 0, 0.13 + Math.abs(swA) * 0.05);
      set('UpperArmR', -0.34 - swA * 0.16, 0, -0.13 - Math.abs(swA) * 0.05);
      set('ForearmL', -0.20 - (1 - swA) * 0.05, 0, 0.04);
      set('ForearmR', -0.20 - (1 + swA) * 0.05, 0, -0.04);
      set('HandL', -0.10 + Math.sin(t * 15) * 0.10, 0, 0);
      set('HandR', -0.10 + Math.cos(t * 13) * 0.10, 0, 0);
    } else {
      const hang = Math.sin(p - 0.7) * 0.20 * walkAmt;
      const idle = Math.sin(t * 1.25 + seed) * 0.04;
      const out = (guardian ? 0.07 : 0.045) + reach * 0.10 + Math.sin(t * 0.8 + seed) * 0.03;
      set('UpperArmL', hang * (1 - reach) + idle + (-0.28) * reach, 0, out);
      set('UpperArmR', -hang * (1 - reach) + (idle + Math.sin(t * 0.9) * 0.03) + (-0.28) * reach, 0, -out);
      set('ForearmL', -0.05 - reach * 0.20 + Math.sin(p * 0.5) * 0.03, 0, 0.02);
      set('ForearmR', -0.08 - reach * 0.18 + Math.sin(p * 0.5 + 1.2) * 0.03, 0, -0.02);
      set('HandL', -0.06 - reach * 0.15 + Math.sin(t * 1.7) * 0.06, 0, Math.sin(t * 1.1) * 0.05);
      set('HandR', -0.08 - reach * 0.15 + Math.cos(t * 1.5) * 0.06, 0, Math.cos(t * 1.3) * 0.05);
    }

    /* ---- eye glow: burns brighter in the dark and while hunting; halo flares on chase / scare ---- */
    const excited = (this.alerted ? 1 : 0) + (chase ? 1 : 0) + (scared ? 1 : 0) + (inspecting ? 1 : 0);
    const darkK = this.dark || 0;
    const baseOp = guardian ? 0.50 : 0.42;
    if (this.glowMat) {
      this.glowMat.opacity = Math.min(1, baseOp + excited * 0.30 + darkK * 0.30 + Math.sin(t * 5) * 0.05);
      const gs = 1 + darkK * 0.6 + excited * 0.35 + (scared ? 0.4 : 0);
      if (r.glowL) r.glowL.scale.set((guardian ? 0.28 : 0.22) * gs, (guardian ? 0.15 : 0.125) * gs, 1);
      if (r.glowR) r.glowR.scale.copy(r.glowL.scale);
    }
    if (r.haloMat) {
      r.haloMat.opacity = Math.min(0.75, (chase ? 0.28 : 0) + (scared ? 0.5 : 0) + (inspecting ? 0.16 : 0) + darkK * 0.12 + Math.sin(t * 7) * 0.04);
      const hs = (guardian ? 0.72 : 0.60) * (1 + (scared ? 0.35 : 0) + Math.sin(t * 9) * 0.04);
      if (r.halo) r.halo.scale.set(hs, hs * 0.72, 1);
    }
  }

  _animate(dt) {
    const moving = this.speed > 0.15;
    const chase = this.state === 'chase' || this.state === 'lunge';
    this.phase += dt * (moving ? (chase ? 11.6 : 6.4) * Math.min(1.4, 0.55 + this.speed * 0.24) : 1.35);
    this._applyPose(dt);
  }

  update(dt, ctx) {
    const p = ctx.player;
    const cb = ctx.cb;
    const hidden = !!p.hidden; // player is hidden inside a booth / stall / locker
    const px = p.x, py = p.y, pz = p.z;
    const playerInTrainSafe = pz < MONSTER_TRAIN_SAFE_PLAYER_Z && py < 1.0;
    this.dark = ctx.dark || 0;
    const distP = Math.hypot(px - this.x, pz - this.z);
    this.lungeAnim = Math.max(0, this.lungeAnim - dt);
    if (this.attackCd > 0) this.attackCd -= dt;
    if (this.frozen) {
      this._animate(dt);
      this.mesh.position.set(this.x, this.y, this.z);
      this.mesh.rotation.y = this.yaw;
      return;
    }
    if (this.scareT > 0) {
      this._animate(dt);
      this.mesh.position.set(this.x, this.y, this.z);
      this.mesh.rotation.y = this.yaw;
      return;
    }
    if (this.search) {
      this._updateSearch(dt, ctx);
      this._animate(dt);
      this.mesh.position.set(this.x, this.y, this.z);
      this.mesh.rotation.y = this.yaw;
      return;
    }

    if (this.guardian) {
      /* ---------------- EXIT GUARDIAN ---------------- */
      const eyeY = 7.55;
      const los = distP < 25 && hasLineOfSight(this.world, this.x, eyeY, this.z, px, py + 1.5, pz);
      if (this.lungeCd > 0) this.lungeCd -= dt;
      if (this.state === 'guard') {
        if (!hidden && distP < 9.6 && los) {
          if (!this.alerted) {
            this.alerted = true;
            this.eyeTarget = 3;
            cb.onBlocked(this.exit);
            cb.onGrowl(this, true);
          }
          this._face(px - this.x, pz - this.z, dt, 4);
          if (distP < 6.4 && this.lungeCd <= 0) {
            this.state = 'lunge'; this.lungeT = 1.25; this.lungeCd = 2.6; this.lungeAnim = 1.0;
            cb.onGrowl(this, false);
          } else if (distP > 14) {
            this.alerted = false;
          }
          this.speed = 0;
        } else {
          const dx = this.homeX - this.x, dz = this.homeZ - this.z;
          if (Math.hypot(dx, dz) > 0.15) this._moveToward(this.homeX, this.homeZ, 2.9, dt);
          else { this.speed = 0; this._face(Math.sin(this.homeYaw), Math.cos(this.homeYaw), dt, 3); }
          if (this.alerted && distP > 14) { this.alerted = false; }
        }
      } else if (this.state === 'lunge') {
        if (hidden) this.state = 'retreat';
        this.lungeT -= dt;
        const ddx = px - this.x, ddz = pz - this.z, dl = Math.hypot(ddx, ddz) || 1;
        const keep = 1.6; // long arm reach — stops short of the lens (bigger 2.95m body)
        let d;
        if (dl > keep + 0.04) d = this._moveToward(this.x + ddx / dl * (dl - keep), this.z + ddz / dl * (dl - keep), 6.15, dt);
        else { this.speed = 0; this._face(ddx, ddz, dt, 10); d = dl; }
        if (d < 2.02 && this.attackCd <= 0 && !playerInTrainSafe && !hidden) {
          const dirx = (px - this.x) / (d || 1), dirz = (pz - this.z) / (d || 1);
          cb.onAttack(38, dirx, dirz, 'guardian', this);
          this.attackCd = 1.5; this.lungeT = 0.2;
        }
        if (this.lungeT <= 0 || d < 1.25) { this.state = 'retreat'; }
      } else if (this.state === 'retreat') {
        const d = this._moveToward(this.homeX, this.homeZ, 3.9, dt);
        if (d < 0.4) { this.state = 'guard'; this.eyeTarget = this.alerted ? 3 : 1; }
      }
      this._animate(dt);
      this.mesh.position.set(this.x, this.y, this.z);
      this.mesh.rotation.y = this.yaw;
      return;
    }

    /* ---------------- ROAMER ---------------- */
    const eyeY = this.y + 2.05;
    this.detectT -= dt; this.growlT -= dt; this.footT -= dt;
    if (this.voiceCd > 0) this.voiceCd -= dt;
    // the player inside the train (or the safe strip right in front of its doors) cannot be sensed — the monster lingers at the door line and gives up
    if (this.detectT <= 0) {
      this.detectT = 0.18;
      this._los = (!playerInTrainSafe && distP < 26) ? hasLineOfSight(this.world, this.x, eyeY, this.z, px, py + 1.4, pz) : false;
      this._distP = distP;
    }
    const dNow = this._distP !== undefined ? this._distP : distP;
    const range = 10.5 + (p.sprinting ? 3.2 : 0) + (p.exhausted ? 1.5 : 0);
    const seen = !playerInTrainSafe && !hidden && dNow < range && this._los;
    if (this.state === 'wander' || this.state === 'return') {
      if (seen || (!playerInTrainSafe && !hidden && dNow < 2.4)) {
        this.state = 'chase'; this.lostT = 0;
        if (cb.onChaseStart) cb.onChaseStart(this);
        cb.onGrowl(this, false);
      }
    } else if (this.state === 'chase') {
      // hidden player: this clown can neither sense nor hit them — it gives up right away
      if (hidden) { this.state = 'return'; this.returnNode = null; this.lostT = 0; }
      else if (seen) this.lostT = 0; else this.lostT += dt;
      if (!hidden && (dNow > 24 || this.lostT > 4.5)) { this.state = 'return'; this.returnNode = null; this.lostT = 0; }
    }

    if (this.state === 'wander' || this.state === 'return') {
      let target;
      const isDoorFrontNode = (n) => {
        const w = this.world.waypoints[n];
        return !!w && w.z < 8 && Math.abs(w.x) < 12;
      };
      const pickWanderNode = (node) => {
        let adj = (this.world.graph[node] || [0]).filter((n) => !isDoorFrontNode(n));
        if (!adj.length) adj = [node];
        const choices = adj.filter((n) => n !== this.prevNode);
        const pool = choices.length ? choices : adj;
        return pool[Math.floor(Math.random() * pool.length)];
      };
      if (this.state === 'return' && this.returnNode === null) {
        let best = 0, bd = 1e9;
        for (let i = 0; i < this.world.waypoints.length; i++) {
          const w = this.world.waypoints[i];
          if (w.z < 16 && this.y > 2.5) continue;
          const d = (w.x - this.x) ** 2 + (w.z - this.z) ** 2;
          if (d < bd && !isDoorFrontNode(i)) { bd = d; best = i; }
        }
        this.returnNode = best; this.targetNode = best;
      }
      if (this.state === 'wander') {
        if (this.targetNode === undefined || this.targetNode === null || isDoorFrontNode(this.targetNode)) {
          this.targetNode = pickWanderNode(this.node);
        }
        target = this.world.waypoints[this.targetNode];
        const d = this._moveToward(target.x, target.z, 1.7, dt);
        if (d < 0.65) {
          this.prevNode = this.node; this.node = this.targetNode;
          this.targetNode = pickWanderNode(this.node);
        }
      } else {
        target = this.world.waypoints[this.returnNode];
        const d = this._moveToward(target.x, target.z, 2.8, dt);
        if (d < 0.8) { this.node = this.returnNode; this.targetNode = pickWanderNode(this.node); this.returnNode = null; this.state = 'wander'; }
      }
    } else if (this.state === 'chase') {
      // stop at arm's length (the clown's leaned-in head & arms reach ~0.6m) so the camera never ends up inside the body
      const keep = 1.52; // bigger 2.65m body + leaned-in head/arms reach
      const tx = px, tz = pz < MONSTER_TRAIN_KEEP_OUT_Z ? MONSTER_TRAIN_KEEP_OUT_Z : pz;
      const ddx = tx - this.x, ddz = tz - this.z, dl = Math.hypot(ddx, ddz);
      if (dl > keep + 0.04) {
        const k = (dl - keep) / dl;
        this._moveToward(this.x + ddx * k, this.z + ddz * k, 4.95, dt);
      } else { this.speed = 0; this._face(ddx, ddz, dt, 10); }
      if (!hidden && distP < 1.98 && this.attackCd <= 0 && !playerInTrainSafe && pz >= MONSTER_TRAIN_SAFE_PLAYER_Z) {
        const dirx = (px - this.x) / (distP || 1), dirz = (pz - this.z) / (distP || 1);
        cb.onAttack(26, dirx, dirz, 'roamer', this);
        this.attackCd = 1.6; this.lungeAnim = 0.6;
        this.speed = 0;
      }
    }

    // stuck handling
    this.stuckT += dt;
    if (this.stuckT > 1.2) {
      const moved = Math.hypot(this.x - this.lastX, this.z - this.lastZ);
      if (moved < 0.25) {
        if (this.state === 'wander') {
          const adj = this.world.graph[this.node] || [0];
          this.targetNode = adj[Math.floor(Math.random() * adj.length)];
        } else if (this.state === 'return' && this.returnNode !== null) {
          this.returnNode = null;
        }
      }
      this.lastX = this.x; this.lastZ = this.z; this.stuckT = 0;
    }

    // sounds
    if (this.growlT <= 0 && distP < 20) {
      this.growlT = 4.5 + Math.random() * 5.5;
      cb.onGrowl(this, false);
    }
    if (this.footT <= 0 && this.speed > 0.4) {
      this.footT = this.state === 'chase' ? 0.32 : 0.52;
      if (distP < 16) cb.onFootstep(this);
    }

    this._animate(dt);
    this.mesh.position.set(this.x, this.y, this.z);
    this.mesh.rotation.y = this.yaw;
  }
}
