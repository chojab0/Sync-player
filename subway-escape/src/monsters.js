import * as THREE from 'three';
import { collideMove, floorY, hasLineOfSight, insideSafeZone } from './world.js';

/* ------------------------------------------------------------------ */
/* textures                                                           */
/* ------------------------------------------------------------------ */
function makeGlowTexture(color) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 32);
  g.addColorStop(0, color); g.addColorStop(0.35, color.replace(/[\d.]+\)$/, '0.55)')); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
let _glowRed = null, _glowWhite = null, _rimMat = null;

/**
 * Creepy creature rig:
 *  - tall, gaunt, hunched proportions with very long arms & clawed fingers
 *  - articulated groups: hips -> torso -> (neck -> head -> jaw), shoulders -> elbows -> wrists, hips -> knees -> ankles
 *  - guardian (exit blocker): 2.55m, dark skin, horns, spine spikes, red eyes, exposed teeth
 *  - roamer: 2.15m, pale face-plate, hollow white eyes, long neck
 */
function buildMonsterRig(kind) {
  const guardian = kind === 'guardian';
  a: {
    if (!_glowRed) _glowRed = makeGlowTexture('rgba(255,70,45,0.95)');
    if (!_glowWhite) _glowWhite = makeGlowTexture('rgba(215,255,232,0.92)');
    if (!_rimMat) _rimMat = new THREE.MeshBasicMaterial({
      color: 0x182634, transparent: true, opacity: 0.3, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false,
    });
  }

  const skin = new THREE.MeshStandardMaterial({
    color: guardian ? 0x0b0708 : 0x0a0d11, roughness: 0.4, metalness: 0.28,
    emissive: guardian ? 0x150204 : 0x04070a, emissiveIntensity: 0.55,
  });
  const pale = new THREE.MeshStandardMaterial({
    color: guardian ? 0xb9ad9c : 0xc6c0b0, roughness: 0.5, metalness: 0.05,
    emissive: 0x12110e, emissiveIntensity: 0.45,
  });
  const bone = new THREE.MeshStandardMaterial({ color: 0xbfb8a4, roughness: 0.5, emissive: 0x15130f, emissiveIntensity: 0.35 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x030405, roughness: 0.55 });
  const mouthMat = new THREE.MeshStandardMaterial({ color: 0x2a0608, roughness: 0.5, emissive: 0x2a0204, emissiveIntensity: 0.8 });
  const eyeColor = guardian ? 0xff2c1a : 0xdcffe8;
  const eyeMat = new THREE.MeshBasicMaterial({ color: eyeColor, toneMapped: false });

  const hull = (parent, geo, pos, rot, scl) => {
    const m = new THREE.Mesh(geo, _rimMat);
    m.position.copy(pos);
    if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
    if (scl) m.scale.set(scl[0], scl[1], scl[2]);
    m.layers.set(0);
    parent.add(m);
    return m;
  };

  const g = new THREE.Group();           // root at feet
  // ---------------- legs ----------------
  const mkLeg = (side) => {
    const hip = new THREE.Group(); hip.position.set(side * 0.125, 1.02, 0);
    const thighGeo = new THREE.CylinderGeometry(0.072, 0.054, 0.5, 8);
    const thigh = new THREE.Mesh(thighGeo, skin); thigh.position.y = -0.25; hip.add(thigh);
    hull(hip, new THREE.CylinderGeometry(0.086, 0.066, 0.5, 8), new THREE.Vector3(0, -0.25, 0));
    const knee = new THREE.Group(); knee.position.y = -0.5;
    const kneeCap = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), skin); knee.add(kneeCap);
    const shinGeo = new THREE.CylinderGeometry(0.048, 0.034, 0.48, 8);
    const shin = new THREE.Mesh(shinGeo, skin); shin.position.y = -0.24; knee.add(shin);
    hull(knee, new THREE.CylinderGeometry(0.06, 0.044, 0.48, 8), new THREE.Vector3(0, -0.24, 0));
    const ankle = new THREE.Group(); ankle.position.y = -0.48;
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.045, 0.25), dark); foot.position.set(0, -0.02, 0.07); ankle.add(foot);
    // clawed toes
    for (let i = -1; i <= 1; i++) {
      const toe = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.07, 5), bone);
      toe.position.set(i * 0.03, -0.025, 0.21); toe.rotation.x = Math.PI / 2; ankle.add(toe);
    }
    knee.add(ankle); hip.add(knee);
    g.add(hip);
    return { hip, knee, ankle };
  };
  const legL = mkLeg(-1), legR = mkLeg(1);

  // ---------------- hips & torso ----------------
  const hips = new THREE.Group(); hips.position.y = 1.02; g.add(hips);
  const pelvis = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), skin); pelvis.scale.set(1.15, 0.72, 0.78); pelvis.position.y = 0.02; hips.add(pelvis);
  const torso = new THREE.Group(); torso.position.y = 0.08; hips.add(torso);
  // gaunt belly & ribcage
  const belly = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.13, 0.3, 10), skin); belly.position.y = 0.14; belly.scale.z = 0.72; torso.add(belly);
  const chestGeo = new THREE.CapsuleGeometry(0.2, 0.3, 5, 12);
  const chest = new THREE.Mesh(chestGeo, skin); chest.scale.set(1.22, 1.0, 0.72); chest.position.y = 0.44; torso.add(chest);
  hull(torso, new THREE.CapsuleGeometry(0.225, 0.32, 5, 12), new THREE.Vector3(0, 0.44, 0), null, [1.22, 1.0, 0.74]);
  // ribs (pale bands)
  for (let i = 0; i < 3; i++) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(0.212 - i * 0.012, 0.013, 5, 14), new THREE.MeshStandardMaterial({ color: 0x2e3236, roughness: 0.65 }));
    rib.rotation.x = Math.PI / 2; rib.position.set(0, 0.5 - i * 0.11, 0.02); rib.scale.set(1.18, 0.72, 1); torso.add(rib);
  }
  // collar / shoulder yoke
  const yoke = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.46, 4, 8), skin); yoke.rotation.z = Math.PI / 2; yoke.position.set(0, 0.64, 0.01); yoke.scale.z = 0.85; torso.add(yoke);
  // spine spikes (guardian) / dorsal ridge (roamer)
  const spikeCount = guardian ? 5 : 3;
  for (let i = 0; i < spikeCount; i++) {
    const sp = new THREE.Mesh(new THREE.ConeGeometry(guardian ? 0.04 : 0.024, guardian ? 0.26 : 0.13, 5), guardian ? dark : pale);
    sp.position.set(0, 0.62 - i * 0.13, -0.15 - (guardian ? 0.02 * i : 0));
    sp.rotation.x = -1.0 - i * 0.08; torso.add(sp);
  }
  // exposed ribs / torn back (guardian chest scar)
  if (guardian) {
    const scar = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.34, 0.02), mouthMat); scar.position.set(0.02, 0.4, 0.145); scar.rotation.z = 0.12; torso.add(scar);
    for (let i = 0; i < 3; i++) {
      const ribBone = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.018, 0.03), bone);
      ribBone.position.set(0.02, 0.32 + i * 0.085, 0.15); ribBone.rotation.z = 0.12; torso.add(ribBone);
    }
  }

  // ---------------- head ----------------
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.058, 0.24, 8), skin);
  neck.position.set(0, 0.74, 0.03); neck.rotation.x = 0.34; torso.add(neck);
  hull(torso, new THREE.CylinderGeometry(0.058, 0.07, 0.24, 8), new THREE.Vector3(0, 0.74, 0.03), [0.34, 0, 0]);
  const head = new THREE.Group(); head.position.set(0, 0.86, 0.085); head.rotation.x = 0.18; torso.add(head);
  // elongated skull
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.145, 14, 12), skin); skull.scale.set(0.86, 1.22, 0.96); skull.position.set(0, 0.09, 0); head.add(skull);
  hull(head, new THREE.SphereGeometry(0.16, 14, 12), new THREE.Vector3(0, 0.09, 0), null, [0.88, 1.22, 0.96]);
  // brow ridge
  const brow = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.038, 0.06), skin); brow.position.set(0, 0.155, 0.115); brow.rotation.x = 0.2; head.add(brow);
  // pale face plate (roamer) or guardian cheek plates
  if (!guardian) {
    const mask = new THREE.Mesh(new THREE.SphereGeometry(0.128, 14, 12), pale); mask.scale.set(0.72, 1.05, 0.42); mask.position.set(0, 0.075, 0.082); head.add(mask);
    // hollow cheek dents
    for (const sx of [-1, 1]) {
      const dent = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), dark); dent.position.set(sx * 0.062, 0.015, 0.135); dent.scale.set(0.7, 0.8, 0.4); head.add(dent);
    }
  } else {
    for (const sx of [-1, 1]) {
      const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), pale); cheek.position.set(sx * 0.075, 0.03, 0.095); cheek.scale.set(0.7, 0.9, 0.4); head.add(cheek);
    }
  }
  // eye sockets + eyes + glow
  const eyes = [];
  for (const ex of [-0.058, 0.058]) {
    const socket = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 6), dark);
    socket.position.set(ex, 0.1, 0.118); socket.scale.set(1.05, 0.85, 0.5); head.add(socket);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(guardian ? 0.024 : 0.02, 8, 6), eyeMat);
    eye.position.set(ex, 0.1, 0.146); head.add(eye); eyes.push(eye);
  }
  const glowMat = new THREE.SpriteMaterial({
    map: guardian ? _glowRed : _glowWhite, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.55,
  });
  const eyeGlow = new THREE.Sprite(glowMat);
  eyeGlow.scale.set(0.44, 0.22, 1); eyeGlow.position.set(0, 0.1, 0.18); head.add(eyeGlow);
  // mouth cavity (upper)
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.05, 0.07), mouthMat); mouth.position.set(0, -0.005, 0.115); head.add(mouth);
  // upper teeth
  for (let i = 0; i < 5; i++) {
    const tth = new THREE.Mesh(new THREE.ConeGeometry(0.009, 0.04, 4), bone);
    tth.position.set(-0.04 + i * 0.02, -0.02, 0.148); tth.rotation.x = Math.PI; head.add(tth);
  }
  // jaw (pivot at hinge)
  const jaw = new THREE.Group(); jaw.position.set(0, 0.005, 0.02); head.add(jaw);
  const jawMesh = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.05, 0.16), guardian ? pale : skin);
  jawMesh.position.set(0, -0.062, 0.085); jaw.add(jawMesh);
  const chin = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.1, 6), skin); chin.rotation.x = Math.PI / 2; chin.position.set(0, -0.07, 0.19); chin.scale.set(0.9, 1, 0.6); jaw.add(chin);
  // lower teeth
  for (let i = 0; i < 5; i++) {
    const tth = new THREE.Mesh(new THREE.ConeGeometry(0.0085, 0.038, 4), bone);
    tth.position.set(-0.04 + i * 0.02, -0.03, 0.144); jaw.add(tth);
  }
  // tongue
  const tongue = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.016, 0.16), mouthMat); tongue.position.set(0, -0.045, 0.08); tongue.rotation.x = -0.15; jaw.add(tongue);
  // horns (guardian)
  if (guardian) {
    for (const hx of [-1, 1]) {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.3, 6), dark);
      horn.position.set(hx * 0.095, 0.25, -0.01); horn.rotation.z = hx * -0.42; horn.rotation.x = -0.18; head.add(horn);
    }
  } else {
    // sparse hair strands (thin dark cones down the back of head)
    for (let i = 0; i < 5; i++) {
      const hair = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.2 + (i % 2) * 0.08, 4), dark);
      hair.position.set(-0.06 + i * 0.03, 0.02, -0.11); hair.rotation.x = 0.65; head.add(hair);
    }
  }

  // ---------------- arms (long & gaunt) ----------------
  const mkArm = (side) => {
    const shoulder = new THREE.Group(); shoulder.position.set(side * 0.345, 0.615, 0.02); torso.add(shoulder);
    const shoulderCap = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 6), skin); shoulder.add(shoulderCap);
    const upperGeo = new THREE.CylinderGeometry(0.048, 0.038, 0.42, 8);
    const upper = new THREE.Mesh(upperGeo, skin); upper.position.y = -0.21; shoulder.add(upper);
    hull(shoulder, new THREE.CylinderGeometry(0.058, 0.048, 0.42, 8), new THREE.Vector3(0, -0.21, 0));
    const elbow = new THREE.Group(); elbow.position.y = -0.42; shoulder.add(elbow);
    const elbowCap = new THREE.Mesh(new THREE.SphereGeometry(0.046, 8, 6), skin); elbow.add(elbowCap);
    const foreGeo = new THREE.CylinderGeometry(0.04, 0.03, 0.46, 8);
    const fore = new THREE.Mesh(foreGeo, skin); fore.position.y = -0.23; elbow.add(fore);
    hull(elbow, new THREE.CylinderGeometry(0.05, 0.038, 0.46, 8), new THREE.Vector3(0, -0.23, 0));
    const wrist = new THREE.Group(); wrist.position.y = -0.46; elbow.add(wrist);
    // palm
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.085, 0.038), skin); palm.position.y = -0.045; wrist.add(palm);
    // 3 long clawed fingers + thumb
    const fingers = [];
    for (let f = -1; f <= 1; f++) {
      const fg = new THREE.Group(); fg.position.set(f * 0.027, -0.085, 0.005); fg.rotation.z = f * 0.16; wrist.add(fg);
      const seg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.009, 0.11, 5), skin); seg1.position.y = -0.055; fg.add(seg1);
      const knuckle = new THREE.Group(); knuckle.position.y = -0.11; fg.add(knuckle);
      const seg2 = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.006, 0.1, 5), skin); seg2.position.y = -0.05; knuckle.add(seg2);
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.09, 5), pale); claw.position.y = -0.14; claw.rotation.x = Math.PI; knuckle.add(claw);
      fg.userData.knuckle = knuckle;
      fingers.push(fg);
    }
    const thumb = new THREE.Group(); thumb.position.set(-side * 0.04, -0.03, 0.01); thumb.rotation.z = -side * 0.9; wrist.add(thumb);
    const tseg = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.008, 0.1, 5), skin); tseg.position.y = -0.05; thumb.add(tseg);
    const tclaw = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.07, 5), pale); tclaw.position.y = -0.13; tclaw.rotation.x = Math.PI; thumb.add(tclaw);
    return { shoulder, elbow, wrist, fingers, thumb };
  };
  const armL = mkArm(-1), armR = mkArm(1);

  const scale = guardian ? 1.18 : 1.0;
  g.scale.setScalar(scale);
  return { group: g, hips, torso, head, jaw, eyeMat, eyeGlow, glowMat, eyes, legL, legR, armL, armR, scale };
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
    this.eyeMat = this.rig.eyeMat;
    this.eyeGlow = this.rig.eyeGlow;
    this.glowMat = this.rig.glowMat;
    scene.add(this.mesh);

    this.time = Math.random() * 100;
    this.phase = Math.random() * 6;
    this.jawCur = 0.08;
    this.armReach = 0;
    this.scareT = 0;
    this.twitchT = 0;
    this.nextTwitch = 1.5 + Math.random() * 4;
    this.dark = 0;
    this.eyeTarget = 1;
    this.eyeBase = this.guardian ? 1 : 0.8;

    if (this.guardian) {
      this.x = this.exit.guard.x; this.z = this.exit.guard.z; this.y = 5;
      this.homeX = this.x; this.homeZ = this.z; this.homeYaw = this.exit.guard.yaw;
      this.yaw = this.homeYaw;
      this.state = 'guard'; this.alerted = false; this.lungeCd = 0; this.lungeT = 0;
      this.attackCd = 0; this.exhausted = false;
      this.radius = 0.45;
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
      this.radius = 0.4;
      this.speed = 0;
      this.growlT = 2 + Math.random() * 6;
      this.footT = 0; this.detectT = 0; this.lostT = 0; this.stuckT = 0; this.lastX = this.x; this.lastZ = this.z;
      this.attackCd = 0; this.lungeAnim = 0;
      this.returnNode = null;
    }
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

  _applyPose(dt) {
    const r = this.rig;
    const chase = this.state === 'chase' || this.state === 'lunge' || this.state === 'retreat';
    const scared = this.scareT > 0;
    const moving = this.speed > 0.15;
    const p = this.phase;
    const sw = Math.sin(p);
    const walkAmt = Math.min(1.35, this.speed / 1.5);
    this.time += dt;

    // ----- legs -----
    const stride = chase ? 0.78 : 0.5;
    r.legL.hip.rotation.x = sw * stride * walkAmt - (chase ? 0.18 : 0.04);
    r.legR.hip.rotation.x = -sw * stride * walkAmt - (chase ? 0.18 : 0.04);
    r.legL.hip.rotation.z = -0.05;
    r.legR.hip.rotation.z = 0.05;
    r.legL.knee.rotation.x = Math.max(0, -sw) * 0.95 * walkAmt + 0.08 + (chase ? 0.15 : 0);
    r.legR.knee.rotation.x = Math.max(0, sw) * 0.95 * walkAmt + 0.08 + (chase ? 0.15 : 0);
    r.legL.ankle.rotation.x = -Math.max(0, sw) * 0.3 * walkAmt;
    r.legR.ankle.rotation.x = -Math.max(0, -sw) * 0.3 * walkAmt;

    // ----- hips bob & sway -----
    const bob = Math.abs(Math.cos(p)) * 0.04 * walkAmt;
    const breathe = Math.sin(this.time * 1.4) * 0.012;
    r.hips.position.y = 1.02 + bob + breathe - (chase ? 0.05 : 0);
    r.hips.rotation.z = Math.sin(p) * 0.05 * walkAmt;
    r.hips.rotation.y = -sw * 0.08 * walkAmt;

    // ----- torso: hunched, swaying, lunging -----
    const baseLean = this.guardian ? 0.2 : 0.14;
    let lean = baseLean + Math.sin(this.time * 0.9) * 0.03 + (chase ? 0.32 : 0) + walkAmt * 0.12;
    if (scared) lean = 0.5;
    r.torso.rotation.x = lean;
    r.torso.rotation.z = Math.sin(p) * 0.085 * walkAmt + Math.sin(this.time * 0.7) * 0.03;
    r.torso.rotation.y = sw * 0.11 * walkAmt;

    // ----- head twitch & snake-like scan -----
    this.nextTwitch -= dt;
    if (this.nextTwitch <= 0) { this.nextTwitch = 1.2 + Math.random() * 4.5; this.twitchT = 0.16 + Math.random() * 0.22; }
    if (this.twitchT > 0) this.twitchT -= dt;
    let hy = Math.sin(this.time * 0.63) * 0.2 + Math.sin(p * 0.5) * 0.1;
    let hz = Math.sin(this.time * 0.47) * 0.16 + (this.guardian ? 0.06 : 0);
    if (this.twitchT > 0) { hy += Math.sin(this.time * 80) * 0.22; hz += Math.cos(this.time * 65) * 0.2; }
    if (chase) { hy = Math.sin(p) * 0.14 + Math.sin(this.time * 23) * 0.05; hz = Math.sin(this.time * 11) * 0.12; }
    if (scared) { hy = Math.sin(this.time * 90) * 0.26; hz = Math.cos(this.time * 75) * 0.24; }
    r.head.rotation.y = hy;
    r.head.rotation.z = hz;
    r.head.rotation.x = (chase ? -0.3 : -0.12) + Math.sin(this.time * 1.1) * 0.05 + (scared ? -0.1 : 0);

    // ----- arms -----
    // reach: 0 = hanging, 1 = arms stretched toward prey
    const reachTarget = scared ? 1 : (chase ? 0.92 : (this.alerted && this.guardian ? 0.4 : 0));
    this.armReach += (reachTarget - this.armReach) * Math.min(1, dt * 7);
    const reach = this.armReach;
    const hangSwing = sw * 0.42 * walkAmt;
    // shoulder X: negative lifts the arm forward (toward +Z when torso faces +Z)
    const baseX = -0.08 + Math.sin(this.time * 1.3) * 0.05;
    const forwardX = -1.35 - (scared ? 0.65 : 0) - Math.sin(p * 2) * 0.08;
    const armX_L = baseX + hangSwing * (1 - reach) + forwardX * reach;
    const armX_R = baseX - hangSwing * (1 - reach) + forwardX * reach;
    r.armL.shoulder.rotation.x = armX_L;
    r.armR.shoulder.rotation.x = armX_R;
    const outward = 0.14 + (scared ? 0.55 : 0) + reach * 0.16 + Math.sin(this.time * 0.8) * 0.04;
    r.armL.shoulder.rotation.z = outward;
    r.armR.shoulder.rotation.z = -outward;
    // elbows: bent upward when reaching, limp when hanging
    const elbowBend = -0.16 - reach * 0.45 + Math.sin(p * 0.5) * 0.06 - (scared ? 0.3 : 0);
    r.armL.elbow.rotation.x = elbowBend;
    r.armR.elbow.rotation.x = elbowBend + Math.sin(p) * 0.08 * (1 - reach);
    r.armL.elbow.rotation.z = 0.12 + (1 - reach) * 0.08;
    r.armR.elbow.rotation.z = -0.12 - (1 - reach) * 0.08;
    // wrists / clawed fingers
    const fingerCurl = (scared ? -0.65 : (chase ? -0.35 + Math.sin(this.time * 17) * 0.16 : -0.12 + Math.sin(this.time * 2.1) * 0.12));
    for (const arm of [r.armL, r.armR]) {
      arm.wrist.rotation.x = -0.25 - reach * 0.35 + Math.sin(this.time * 1.7) * 0.08;
      arm.wrist.rotation.z = Math.sin(this.time * 1.1 + (arm === r.armL ? 0 : 1.3)) * 0.14;
      for (let i = 0; i < arm.fingers.length; i++) {
        const fg = arm.fingers[i];
        fg.rotation.x = fingerCurl + Math.sin(this.time * 3.1 + i * 1.7) * 0.1;
        fg.userData.knuckle.rotation.x = fingerCurl * 0.9 - 0.1;
      }
      arm.thumb.rotation.x = fingerCurl * 0.6;
    }

    // ----- jaw -----
    let jawTarget = 0.05 + Math.sin(this.time * 1.1) * 0.025;
    if (this.alerted && this.guardian && !chase) jawTarget = 0.24 + Math.sin(this.time * 3.4) * 0.06;
    if (chase) jawTarget = 0.38 + Math.sin(this.time * 9) * 0.14;
    if (this.state === 'lunge') jawTarget = 0.62 + Math.sin(this.time * 22) * 0.16;
    if (scared) jawTarget = 0.82 + Math.sin(this.time * 35) * 0.1;
    this.jawCur += (jawTarget - this.jawCur) * Math.min(1, dt * 12);
    r.jaw.rotation.x = this.jawCur;
    // tongue flick
    const tongue = r.jaw.children[r.jaw.children.length - 1];
    if (tongue) tongue.rotation.x = -0.15 - reach * 0.35 + Math.sin(this.time * 6) * 0.1;

    // ----- eyes: glow stronger in the dark & while hunting -----
    const excited = (this.alerted ? 1 : 0) * (this.guardian ? 1 : 0) + (chase ? 1 : 0) + (scared ? 1 : 0);
    const darkK = this.dark || 0;
    const baseOp = this.guardian ? 0.5 : 0.45;
    if (this.glowMat) {
      this.glowMat.opacity = Math.min(1, baseOp + excited * 0.35 + darkK * 0.35 + Math.sin(this.time * 5) * 0.05);
      const gs = 1 + darkK * 0.7 + excited * 0.35;
      this.eyeGlow.scale.set(0.44 * gs, 0.22 * gs * (1 + (scared ? 0.4 : 0)), 1);
    }
    if (this.eyeMat) {
      if (this.guardian) {
        const k = this.alerted || chase ? 1 : 0.55;
        this.eyeMat.color.setRGB(1, 0.16 * k, 0.09 * k);
      } else {
        this.eyeMat.color.setRGB(0.86 + darkK * 0.14, 1, 0.9);
      }
    }
  }

  _animate(dt) {
    const moving = this.speed > 0.15;
    const chase = this.state === 'chase' || this.state === 'lunge';
    this.phase += dt * (moving ? (chase ? 10.5 : 6.2) * Math.min(1.4, 0.55 + this.speed * 0.24) : 1.35);
    this._applyPose(dt);
  }

  update(dt, ctx) {
    const p = ctx.player;
    const cb = ctx.cb;
    const px = p.x, py = p.y, pz = p.z;
    this.dark = ctx.dark || 0;
    const distP = Math.hypot(px - this.x, pz - this.z);
    const playerSafe = insideSafeZone(this.world, px, pz);
    this.lungeAnim = Math.max(0, this.lungeAnim - dt);
    if (this.attackCd > 0) this.attackCd -= dt;
    if (this.frozen) {
      this._animate(dt);
      this.mesh.position.set(this.x, this.y, this.z);
      this.mesh.rotation.y = this.yaw;
      return;
    }
    if (this.scareT > 0) {
      // frozen jumpscare: stay in front of the player and keep shaking
      this._animate(dt);
      this.mesh.position.set(this.x, this.y, this.z);
      this.mesh.rotation.y = this.yaw;
      return;
    }

    if (this.guardian) {
      /* ---------------- EXIT GUARDIAN ---------------- */
      const eyeY = 7.1;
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
          this.targetNode = pool[Math.floor(Math.random() * pool.length)];
        }
      } else {
        target = this.world.waypoints[this.returnNode];
        const d = this._moveToward(target.x, target.z, 2.4, dt);
        if (d < 0.8) { this.node = this.returnNode; this.targetNode = null; this.returnNode = null; this.state = 'wander'; }
      }
    } else if (this.state === 'chase') {
      const d = this._moveToward(px, pz, 3.85, dt);
      if (distP < 1.55 && this.attackCd <= 0 && !playerSafe) {
        const dirx = (px - this.x) / (distP || 1), dirz = (pz - this.z) / (distP || 1);
        cb.onAttack(26, dirx, dirz, 'roamer', this);
        this.attackCd = 1.6; this.lungeAnim = 0.6;
        this.speed = 0;
      }
    } else if (this.state === 'lurk') {
      const sz = this.world.safeZone;
      const tx = sz.doorX + Math.sin(this.phase * 0.7) * 1.6, tz = sz.doorZ + 1.9;
      this._moveToward(tx, tz, 1.4, dt);
      this.growlT -= 0.02;
      if (this.growlT <= 0) { this.growlT = 2.2 + Math.random() * 2; cb.onBang(this); }
    }

    // stuck handling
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
