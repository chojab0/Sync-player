import * as THREE from 'three';
import { collideMove, floorY, hasLineOfSight, insideSafeZone } from './world.js';

function makeGlowTexture(color) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 32);
  g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
let _glowRed = null, _glowWhite = null;

function buildMonsterMesh(kind) {
  const guardian = kind === 'guardian';
  const g = new THREE.Group();
  const s = guardian ? 1.24 : 1.0;
  const skin = new THREE.MeshStandardMaterial({
    color: guardian ? 0x08070a : 0x0b0d10, roughness: 0.3, metalness: 0.22,
    emissive: guardian ? 0x160204 : 0x030506, emissiveIntensity: 0.6,
  });
  const pale = new THREE.MeshStandardMaterial({ color: guardian ? 0xbdb2a2 : 0xc9c4b6, roughness: 0.55, metalness: 0.05, emissive: 0x0c0c0a, emissiveIntensity: 0.4 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x050507, roughness: 0.5 });
  const tooth = new THREE.MeshStandardMaterial({ color: 0xb32020, roughness: 0.4 });

  // torso
  const torso = new THREE.Group();
  torso.position.y = 1.28;
  const torsoMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.27, 0.6, 4, 10), skin);
  torsoMesh.scale.set(1.05, 1.0, 0.78);
  torso.add(torsoMesh);
  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), skin);
  chest.scale.set(1.15, 0.72, 0.8); chest.position.y = 0.3; torso.add(chest);
  // ribs texture lines (thin emissive-ish bands)
  for (let i = 0; i < 3; i++) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(0.255, 0.018, 5, 12), pale);
    rib.rotation.x = Math.PI / 2; rib.position.set(0, 0.22 - i * 0.15, 0.03); rib.scale.set(1.05, 0.78, 1);
    rib.material = new THREE.MeshStandardMaterial({ color: 0x2a2c2e, roughness: 0.7 });
    torso.add(rib);
  }
  g.add(torso);

  // head
  const head = new THREE.Group();
  head.position.set(0, 1.93, 0.06);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10), skin);
  skull.scale.set(0.92, 1.12, 1.0); head.add(skull);
  const mask = new THREE.Mesh(new THREE.SphereGeometry(0.145, 12, 10), pale);
  mask.scale.set(0.88, 1.08, 0.52); mask.position.set(0, -0.01, 0.11); head.add(mask);
  // eye sockets + eyes
  const eyeMat = new THREE.MeshBasicMaterial({ color: guardian ? 0xff2a1a : 0xe8ffe9, toneMapped: false });
  const eyes = [];
  for (const ex of [-0.055, 0.055]) {
    const socket = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 6), dark);
    socket.position.set(ex, 0.025, 0.185); socket.scale.set(1.1, 0.9, 0.5); head.add(socket);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 6), eyeMat);
    eye.position.set(ex, 0.025, 0.2); head.add(eye); eyes.push(eye);
  }
  // mouth
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(guardian ? 0.13 : 0.09, 0.04, 0.03), guardian ? tooth : dark);
  mouth.position.set(0, -0.075, 0.19); head.add(mouth);
  if (guardian) {
    // horns
    for (const hx of [-0.11, 0.11]) {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.24, 6), dark);
      horn.position.set(hx, 0.22, 0.0); horn.rotation.z = hx < 0 ? 0.35 : -0.35; head.add(horn);
    }
  }
  g.add(head);

  // glowing eye sprites
  if (!_glowRed) _glowRed = makeGlowTexture('rgba(255,60,40,0.9)');
  if (!_glowWhite) _glowWhite = makeGlowTexture('rgba(210,255,225,0.85)');
  const glowMat = new THREE.SpriteMaterial({ map: guardian ? _glowRed : _glowWhite, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.55 });
  const eyeGlow = new THREE.Sprite(glowMat);
  eyeGlow.scale.set(0.38, 0.2, 1); eyeGlow.position.set(0, 0.03, 0.21); head.add(eyeGlow);

  // arms (pivot at shoulder)
  const mkArm = (side) => {
    const arm = new THREE.Group();
    arm.position.set(side * 0.33, 1.58, 0.02);
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.58, 7), skin);
    upper.position.y = -0.29; arm.add(upper);
    const lower = new THREE.Group(); lower.position.y = -0.58;
    const lowerMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.03, 0.62, 7), skin);
    lowerMesh.position.y = -0.31; lower.add(lowerMesh);
    // claws
    for (let i = -1; i <= 1; i++) {
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.16, 5), pale);
      claw.position.set(i * 0.035, -0.68, 0.02); claw.rotation.x = Math.PI; claw.rotation.z = i * 0.25;
      lower.add(claw);
    }
    arm.add(lower);
    arm.rotation.z = side * 0.12;
    arm.userData.lower = lower;
    return arm;
  };
  const armL = mkArm(-1), armR = mkArm(1);
  g.add(armL); g.add(armR);

  // legs (pivot at hip)
  const mkLeg = (side) => {
    const leg = new THREE.Group();
    leg.position.set(side * 0.14, 0.92, 0);
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.06, 0.48, 7), skin);
    thigh.position.y = -0.24; leg.add(thigh);
    const shin = new THREE.Group(); shin.position.y = -0.48;
    const shinMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.04, 0.46, 7), skin);
    shinMesh.position.y = -0.23; shin.add(shinMesh);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.05, 0.24), dark);
    foot.position.set(0, -0.455, 0.05); shin.add(foot);
    leg.add(shin);
    leg.userData.lower = shin;
    return leg;
  };
  const legL = mkLeg(-1), legR = mkLeg(1);
  g.add(legL); g.add(legR);

  if (guardian) {
    // back spines & extra shoulder spikes
    for (let i = 0; i < 4; i++) {
      const sp = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.26, 5), dark);
      sp.position.set(0, 1.55 - i * 0.18, -0.24); sp.rotation.x = -0.9; g.add(sp);
    }
    const tongue = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.2, 0.02), tooth);
    tongue.position.set(0, 1.83, 0.24); tongue.rotation.x = 0.5; g.add(tongue);
    g.userData.tongue = tongue;
  }
  g.scale.setScalar(s);
  return { group: g, torso, head, armL, armR, legL, legR, eyeMat, eyeGlow, glowMat, eyes };
}

export class Monster {
  constructor(scene, world, opts = {}) {
    this.world = world;
    this.kind = opts.kind || 'roamer';
    this.guardian = this.kind === 'guardian';
    this.exit = opts.exit || null;
    this.mesh = buildMonsterMesh(this.kind).group;
    // we need refs from userData — re-fetch from group children by order for simplicity
    this.parts = {
      torso: this.mesh.children[0], head: this.mesh.children[1],
      armL: this.mesh.children[2], armR: this.mesh.children[3],
      legL: this.mesh.children[4], legR: this.mesh.children[5],
    };
    this.eyeMat = this.parts.head.children.find((c) => c.material && c.material.isMeshBasicMaterial)?.material;
    this.eyeGlow = this.parts.head.children.find((c) => c.isSprite);
    this.glowMat = this.eyeGlow ? this.eyeGlow.material : null;
    scene.add(this.mesh);

    if (this.guardian) {
      this.x = this.exit.guard.x; this.z = this.exit.guard.z; this.y = 5;
      this.homeX = this.x; this.homeZ = this.z; this.homeYaw = this.exit.guard.yaw;
      this.yaw = this.homeYaw;
      this.state = 'guard'; this.alerted = false; this.lungeCd = 0; this.lungeT = 0;
      this.attackCd = 0; this.exhausted = false;
      this.radius = 0.45;
      this.speed = 0;
      this.phase = Math.random() * 6;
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
      this.radius = 0.4;
      this.speed = 0;
      this.phase = Math.random() * 6;
      this.growlT = 2 + Math.random() * 6;
      this.footT = 0; this.detectT = 0; this.lostT = 0; this.stuckT = 0; this.lastX = this.x; this.lastZ = this.z;
      this.attackCd = 0; this.lungeAnim = 0;
      this.returnNode = null;
    }
    this.eyeBase = this.guardian ? 1 : 0.8;
    this.eyeTarget = this.eyeBase;
    this.mesh.position.set(this.x, this.y, this.z);
    this.mesh.rotation.y = this.yaw;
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
    collideMove(this.world, pos, nx * step, nz * step, this.radius, 1.8, this.y);
    // stair ramp edge safety: if stepped out of stair passage / wall, revert
    const moved = Math.hypot(pos.x - this.x, pos.z - this.z);
    this.x = pos.x; this.z = pos.z;
    this.y = floorY(this.world, this.x, this.z);
    this._face(dx, dz, dt, this.state === 'chase' ? 10 : 5);
    this.speed = dt > 0 ? moved / dt : 0;
    return d;
  }

  _animate(dt) {
    const moving = this.speed > 0.15;
    const chase = this.state === 'chase' || this.state === 'lunge';
    this.phase += dt * (moving ? (chase ? 11 : 6.5) * Math.min(1.4, 0.5 + this.speed * 0.25) : 1.6);
    const sw = moving ? Math.sin(this.phase) : Math.sin(this.phase) * 0.15;
    const parts = this.parts;
    parts.legL.rotation.x = sw * (chase ? 0.85 : 0.5);
    parts.legR.rotation.x = -sw * (chase ? 0.85 : 0.5);
    parts.legL.userData?.lower && (parts.legL.children[1].rotation.x = Math.max(0, -sw) * 0.7);
    parts.legR.children[1].rotation.x = Math.max(0, sw) * 0.7;
    parts.armL.rotation.x = -sw * (chase ? 0.7 : 0.35) - (chase ? 0.5 : 0.05);
    parts.armR.rotation.x = sw * (chase ? 0.7 : 0.35) - (chase ? 0.5 : 0.05);
    parts.armL.children[1].rotation.x = -0.25 - (chase ? 0.5 : 0);
    parts.armR.children[1].rotation.x = -0.25 - (chase ? 0.5 : 0);
    // head twitch
    const tw = Math.sin(this.phase * 0.37) * 0.12 + Math.sin(this.phase * 1.9) * 0.05;
    parts.head.rotation.y = tw;
    parts.head.rotation.z = this.guardian ? Math.sin(this.phase * 0.6) * 0.16 : tw * 0.4;
    parts.torso.rotation.x = chase ? 0.22 : 0.06 + Math.sin(this.phase * 0.5) * 0.03;
    if (this.lungeAnim > 0) {
      parts.torso.rotation.x = 0.55;
      parts.armL.rotation.x = -1.6; parts.armR.rotation.x = -1.6;
    }
    // eye glow lerp
    const cur = this.eyeMat ? (this.eyeMat.color.r > 0.9 ? this.eyeMat.color.r : 1) : 1;
    if (this.eyeMat) {
      if (this.guardian || this.kind === 'guardian') {
        const k = this.alerted ? 1 : 0.35;
        this.eyeMat.color.setRGB(1, 0.18 * k, 0.1 * k);
        if (this.glowMat) this.glowMat.opacity = this.alerted ? 0.95 : 0.35;
      } else {
        this.eyeMat.color.setRGB(0.9, 1, 0.92);
        if (this.glowMat) this.glowMat.opacity = chase ? 0.9 : 0.5;
      }
    }
  }

  update(dt, ctx) {
    const p = ctx.player;
    const cb = ctx.cb;
    const px = p.x, py = p.y, pz = p.z;
    const distP = Math.hypot(px - this.x, pz - this.z);
    const playerSafe = insideSafeZone(this.world, px, pz);
    this.lungeAnim = Math.max(0, this.lungeAnim - dt);
    if (this.attackCd > 0) this.attackCd -= dt;

    if (this.guardian) {
      /* ---------------- EXIT GUARDIAN ---------------- */
      const eyeY = 7.0;
      const los = distP < 25 && hasLineOfSight(this.world, this.x, eyeY, this.z, px, py + 1.5, pz);
      if (this.lungeCd > 0) this.lungeCd -= dt;
      if (this.state === 'guard') {
        if (distP < 9.6 && los) {
          if (!this.alerted) {
            this.alerted = true;
            this.eyeTarget = 3;
            cb.onBlocked(this.exit);
            cb.onGrowl(this, true);
          }
          // keep facing player
          this._face(px - this.x, pz - this.z, dt, 4);
          this.mesh.rotation.y = this.yaw;
          if (distP < 6.4 && this.lungeCd <= 0) {
            this.state = 'lunge'; this.lungeT = 1.25; this.lungeCd = 2.6; this.lungeAnim = 1.0;
            cb.onGrowl(this, false);
          } else if (distP > 14) {
            this.alerted = false;
          }
          this.speed = 0;
        } else {
          // idle sway toward home
          const dx = this.homeX - this.x, dz = this.homeZ - this.z;
          if (Math.hypot(dx, dz) > 0.15) this._moveToward(this.homeX, this.homeZ, 2.6, dt);
          else { this.speed = 0; this._face(Math.sin(this.homeYaw), Math.cos(this.homeYaw), dt, 3); }
          if (this.alerted && distP > 14) { this.alerted = false; }
        }
      } else if (this.state === 'lunge') {
        this.lungeT -= dt;
        const d = this._moveToward(px, pz, 5.4, dt);
        if (d < 1.55 && this.attackCd <= 0 && !playerSafe) {
          const dirx = (px - this.x) / (d || 1), dirz = (pz - this.z) / (d || 1);
          cb.onAttack(38, dirx, dirz, 'guardian', this);
          this.attackCd = 1.5; this.lungeT = 0.2;
        }
        if (this.lungeT <= 0 || d < 1.0) { this.state = 'retreat'; }
      } else if (this.state === 'retreat') {
        const d = this._moveToward(this.homeX, this.homeZ, 3.4, dt);
        if (d < 0.4) { this.state = 'guard'; this.eyeTarget = this.alerted ? 3 : 1; }
      }
      this._animate(dt);
      this.mesh.position.set(this.x, this.y, this.z);
      this.mesh.rotation.y = this.yaw;
      return;
    }

    /* ---------------- ROAMER ---------------- */
    const eyeY = this.y + 1.65;
    this.detectT -= dt; this.growlT -= dt; this.footT -= dt;
    if (this.detectT <= 0) {
      this.detectT = 0.18;
      this._los = distP < 26 ? hasLineOfSight(this.world, this.x, eyeY, this.z, px, py + 1.4, pz) : false;
      this._distP = distP;
    }
    const dNow = this._distP !== undefined ? this._distP : distP;
    const range = 10.5 + (p.sprinting ? 3.2 : 0) + (p.exhausted ? 1.5 : 0);
    const seen = !playerSafe && dNow < range && this._los;
    if (playerSafe) {
      if (this.state === 'chase' || this.state === 'lurk') {
        this.state = 'lurk'; this.lostT += dt;
        if (this.lostT > 5.5) { this.state = 'return'; this.lostT = 0; }
      }
    } else if (this.state === 'wander' || this.state === 'return') {
      if (seen || dNow < 2.4) {
        this.state = 'chase'; this.lostT = 0;
        cb.onGrowl(this, false);
      }
    } else if (this.state === 'chase') {
      if (seen) this.lostT = 0; else this.lostT += dt;
      if (dNow > 24 || this.lostT > 4.5) { this.state = 'return'; this.returnNode = null; this.lostT = 0; }
    }

    if (this.state === 'wander' || this.state === 'return') {
      let target;
      if (this.state === 'return' && this.returnNode === null) {
        // nearest waypoint
        let best = 0, bd = 1e9;
        for (let i = 0; i < this.world.waypoints.length; i++) {
          const w = this.world.waypoints[i];
          if (w.z < 16 && this.y > 2.5) continue;
          const d = (w.x - this.x) ** 2 + (w.z - this.z) ** 2;
          if (d < bd) { bd = d; best = i; }
        }
        this.returnNode = best; this.targetNode = best;
      }
      if (this.state === 'wander') {
        if (this.targetNode === undefined || this.targetNode === null) {
          const adj = this.world.graph[this.node] || [0];
          this.targetNode = adj[Math.floor(Math.random() * adj.length)];
        }
        target = this.world.waypoints[this.targetNode];
        const d = this._moveToward(target.x, target.z, 1.55, dt);
        if (d < 0.65) {
          this.prevNode = this.node; this.node = this.targetNode;
          const adj = this.world.graph[this.node] || [0];
          const choices = adj.filter((n) => n !== this.prevNode);
          const pool = choices.length ? choices : adj;
          // 25% chance to pause and pick another
          this.targetNode = pool[Math.floor(Math.random() * pool.length)];
        }
      } else {
        target = this.world.waypoints[this.returnNode];
        const d = this._moveToward(target.x, target.z, 2.4, dt);
        if (d < 0.8) { this.node = this.returnNode; this.targetNode = null; this.returnNode = null; this.state = 'wander'; }
      }
    } else if (this.state === 'chase') {
      const d = this._moveToward(px, pz, 3.75, dt);
      if (distP < 1.55 && this.attackCd <= 0 && !playerSafe) {
        const dirx = (px - this.x) / (distP || 1), dirz = (pz - this.z) / (distP || 1);
        cb.onAttack(26, dirx, dirz, 'roamer', this);
        this.attackCd = 1.6; this.lungeAnim = 0.6;
        this.speed = 0;
      }
    } else if (this.state === 'lurk') {
      // wait outside safe zone door, bang occasionally
      const sz = this.world.safeZone;
      const tx = sz.doorX + Math.sin(this.phase * 0.7) * 1.6, tz = sz.doorZ + 1.9;
      this._moveToward(tx, tz, 1.4, dt);
      this.growlT -= 0.02;
      if (this.growlT <= 0) { this.growlT = 2.2 + Math.random() * 2; cb.onBang(this); }
    }

    // stuck handling for wander/chase
    this.stuckT += dt;
    if (this.stuckT > 1.2) {
      const moved = Math.hypot(this.x - this.lastX, this.z - this.lastZ);
      if (moved < 0.25 && this.state !== 'lurk') {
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
      this.growlT = 5 + Math.random() * 6;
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
