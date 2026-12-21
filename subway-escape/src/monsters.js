import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { collideMove, floorY, hasLineOfSight } from './world.js';

/* Monsters can never enter the subway car or the safe zone in front of its doors. */
const MONSTER_TRAIN_KEEP_OUT_Z = 2.25; // hard movement boundary (platform z < 2.25 is off-limits)
const MONSTER_TRAIN_SAFE_PLAYER_Z = 2.0; // player below this z (inside the car / doorway strip) is not sensed or attacked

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

/** Seeded mottled skin texture: bruising, sinew streaks and dark veins. */
function makeSkinTexture(kind) {
  const guardian = kind === 'guardian';
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = guardian ? '#382327' : '#a6aa9c';
  ctx.fillRect(0, 0, 128, 128);
  let s = guardian ? 1337 : 4242;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < 300; i++) {
    const x = rnd() * 128, y = rnd() * 128, r = 2 + rnd() * 11;
    const a = 0.05 + rnd() * 0.15;
    ctx.fillStyle = guardian
      ? (rnd() < 0.5 ? `rgba(14,8,9,${a})` : (rnd() < 0.55 ? `rgba(96,22,24,${a})` : `rgba(120,104,98,${a * 0.7})`))
      : (rnd() < 0.48 ? `rgba(74,82,72,${a})` : (rnd() < 0.5 ? `rgba(205,200,180,${a})` : `rgba(120,84,84,${a * 0.8})`));
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  }
  for (let i = 0; i < 30; i++) {
    ctx.strokeStyle = guardian ? `rgba(128,20,22,${0.2 + rnd() * 0.25})` : `rgba(66,84,76,${0.16 + rnd() * 0.2})`;
    ctx.lineWidth = 0.6 + rnd() * 1.4;
    ctx.beginPath();
    let x = rnd() * 128, y = rnd() * 128;
    ctx.moveTo(x, y);
    for (let k = 0; k < 5; k++) { x += (rnd() - 0.5) * 30; y += (rnd() - 0.5) * 30; ctx.lineTo(x, y); }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Bloodshot, asymmetrically staring eyeball texture (guardian: red-amber, roamer: milky dead). */
function makeEyeTexture(kind) {
  const guardian = kind === 'guardian';
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const cx = 64, cy = 64;
  let s = guardian ? 777 : 991;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  if (guardian) {
    const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, 64);
    g.addColorStop(0, '#ffe7ac'); g.addColorStop(0.42, '#e2a24c'); g.addColorStop(0.78, '#9c3418'); g.addColorStop(1, '#330807');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = 'rgba(150,8,8,0.8)'; ctx.lineWidth = 1.7;
    for (let i = 0; i < 26; i++) {
      const a = rnd() * 6.283; let x = cx + Math.cos(a) * 60, y = cy + Math.sin(a) * 60;
      ctx.beginPath(); ctx.moveTo(x, y);
      for (let k = 0; k < 4; k++) { const aa = a + Math.PI + (rnd() - 0.5) * 0.8; x += Math.cos(aa) * (9 + rnd() * 8); y += Math.sin(aa) * (9 + rnd() * 8); ctx.lineTo(x, y); }
      ctx.stroke();
    }
    ctx.fillStyle = '#150000'; ctx.beginPath(); ctx.arc(cx, cy, 8, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.arc(cx - 3, cy - 3, 2, 0, 7); ctx.fill();
  } else {
    const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, 64);
    g.addColorStop(0, '#ffffff'); g.addColorStop(0.5, '#e6f3e5'); g.addColorStop(0.82, '#9db1a2'); g.addColorStop(1, '#46554e');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = 'rgba(56,78,70,0.55)'; ctx.lineWidth = 1.2;
    for (let i = 0; i < 20; i++) {
      const a = rnd() * 6.283;
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 60, cy + Math.sin(a) * 60); ctx.lineTo(cx + Math.cos(a) * 25, cy + Math.sin(a) * 25); ctx.stroke();
    }
    ctx.fillStyle = '#040807'; ctx.beginPath(); ctx.arc(cx + 2, cy, 7, 0, 7); ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

let _glowRed = null, _glowWhite = null, _rimMat = null;
const _skinTex = {}, _eyeTex = {};

/* ------------------------------------------------------------------ */
/* geometry helpers                                                   */
/* ------------------------------------------------------------------ */
/** Merge a list of primitive transforms into one BufferGeometry (keeps teeth/spines to 1 draw call). */
function mergeParts(parts) {
  const geos = [];
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  const pos = new THREE.Vector3(), scl = new THREE.Vector3();
  for (const p of parts) {
    const g = p.geo;
    e.set(p.rx || 0, p.ry || 0, p.rz || 0);
    q.setFromEuler(e);
    pos.set(p.x || 0, p.y || 0, p.z || 0);
    scl.set(p.sx || 1, p.sy || 1, p.sz || 1);
    m.compose(pos, q, scl);
    g.applyMatrix4(m);
    geos.push(g);
  }
  const merged = mergeGeometries(geos, false);
  for (const g of geos) g.dispose();
  return merged;
}

/** A row of needle teeth following an arc across the mouth. dir: -1 upper (points down), +1 lower. */
function buildTeethRow({ count, halfSpan, z0, arcDrop, gumY, dir, lenMin, lenMax, radMin, radMax, seed = 1, tiltOut = 0.3 }) {
  const parts = [];
  let s = (seed * 7919 + 104729) % 2147483647;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < count; i++) {
    const k = count === 1 ? 0.5 : i / (count - 1);
    const x = (k * 2 - 1) * halfSpan + (rnd() - 0.5) * (halfSpan / count) * 0.7;
    const xn = x / halfSpan;
    const z = z0 - arcDrop * xn * xn;
    const len = lenMin + rnd() * (lenMax - lenMin);
    const rad = radMin + rnd() * (radMax - radMin);
    parts.push({
      geo: new THREE.ConeGeometry(rad, len, 4),
      x, y: gumY + dir * len * 0.42, z,
      rx: (dir < 0 ? Math.PI : 0) + (rnd() - 0.5) * 0.3,
      rz: (rnd() - 0.5) * 0.3 + xn * tiltOut,
      ry: rnd() * 1.6,
    });
  }
  return mergeParts(parts);
}

/**
 * Grotesque creature rig (redesigned):
 *  - EAR-TO-EAR TORN MAW: dark ripped mouth corners that tear up toward the ears (asymmetric),
 *    dozens of jagged needle teeth in two rows per jaw (~50+ per creature), unhinging jaw,
 *    multi-segment lolling tongue.
 *  - ASYMMETRIC EYES: one huge bloodshot bulbous eye (guardian: amber-red, roamer: milky dead)
 *    plus a black hollow socket with a pin-prick glow / torn slit on the other side.
 *  - BODY: protruding exposed rib arcs & dorsal spine blades, torn flank, bony shoulder growths,
 *    absurdly long arms with four knuckled clawed fingers + thumb, clawed toes.
 *  - TWO SILHOUETTES:
 *      guardian (exit blocker): 2.55m, dark mottled hide, one giant curved ram horn + broken stub,
 *        massive forearms, exposed left ribcage, spine blades.
 *      roamer: 2.15m, pale mottled skin, impossibly long knuckle-dragging arms, drooping
 *        neck/head (bent ~90° sideways), milky bulging eye, lank hair strands.
 */
function buildMonsterRig(kind) {
  const guardian = kind === 'guardian';
  a: {
    if (!_glowRed) _glowRed = makeGlowTexture('rgba(255,70,45,0.95)');
    if (!_glowWhite) _glowWhite = makeGlowTexture('rgba(215,255,232,0.92)');
    if (!_rimMat) _rimMat = new THREE.MeshBasicMaterial({
      color: 0x182634, transparent: true, opacity: 0.3, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false,
    });
    if (!_skinTex.guardian) _skinTex.guardian = makeSkinTexture('guardian');
    if (!_skinTex.roamer) _skinTex.roamer = makeSkinTexture('roamer');
    if (!_eyeTex.guardian) _eyeTex.guardian = makeEyeTexture('guardian');
    if (!_eyeTex.roamer) _eyeTex.roamer = makeEyeTexture('roamer');
  }

  const skin = new THREE.MeshStandardMaterial({
    map: _skinTex[kind],
    // darkened so the flashlight no longer blows the pale roamer out into a white mannequin
    color: guardian ? 0xb0a6a6 : 0x8b9084,
    roughness: guardian ? 0.5 : 0.68,
    metalness: guardian ? 0.2 : 0.04,
    emissive: guardian ? 0x120204 : 0x070a09, emissiveIntensity: 0.5,
  });
  const pale = new THREE.MeshStandardMaterial({
    color: guardian ? 0xb3a895 : 0xb2ad9e, roughness: 0.56, metalness: 0.03,
    emissive: 0x100e0b, emissiveIntensity: 0.35,
  });
  const bone = new THREE.MeshStandardMaterial({ color: 0xb8ae98, roughness: 0.46, metalness: 0.05, emissive: 0x16130f, emissiveIntensity: 0.38 });
  const toothMat = new THREE.MeshStandardMaterial({ color: 0xd8cfb6, roughness: 0.36, metalness: 0.02, emissive: 0x201c16, emissiveIntensity: 0.55 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x030405, roughness: 0.55 });
  const mouthMat = new THREE.MeshStandardMaterial({ color: 0x3a070b, roughness: 0.45, emissive: 0x32050a, emissiveIntensity: 0.9 });
  const gumMat = new THREE.MeshStandardMaterial({ color: 0x5a1218, roughness: 0.5, emissive: 0x2a0407, emissiveIntensity: 0.5 });
  const tongueMat = new THREE.MeshStandardMaterial({ color: 0x7c1a22, roughness: 0.32, metalness: 0.05, emissive: 0x3a060c, emissiveIntensity: 0.55 });
  const eyeMat = new THREE.MeshBasicMaterial({ map: _eyeTex[kind], toneMapped: false });

  const hull = (parent, geo, pos, rot, scl) => {
    const m = new THREE.Mesh(geo, _rimMat);
    m.position.copy(pos);
    if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
    if (scl) m.scale.set(scl[0], scl[1], scl[2]);
    m.layers.set(0);
    parent.add(m);
    return m;
  };

  const g = new THREE.Group();           // root at feet, faces local +Z

  // ---------------- legs ----------------
  const mkLeg = (side) => {
    const hip = new THREE.Group(); hip.position.set(side * 0.125, 1.02, 0);
    const thick = guardian ? 1.14 : 0.86;
    const thighLen = 0.5, shinLen = 0.48;
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.074 * thick, 0.054 * thick, thighLen, 8), skin);
    thigh.position.y = -thighLen / 2; hip.add(thigh);
    const knee = new THREE.Group(); knee.position.y = -thighLen;
    const kneeCap = new THREE.Mesh(new THREE.SphereGeometry(0.062 * thick, 8, 6), skin); knee.add(kneeCap);
    if (guardian) {
      const kspur = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.14, 5), bone);
      kspur.position.set(0, 0.0, 0.075); kspur.rotation.x = Math.PI / 2; knee.add(kspur);
    }
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.048 * thick, 0.034 * thick, shinLen, 8), skin);
    shin.position.y = -shinLen / 2; knee.add(shin);
    const ankle = new THREE.Group(); ankle.position.y = -shinLen;
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.045, 0.25), dark); foot.position.set(0, -0.02, 0.07); ankle.add(foot);
    // clawed toes
    for (let i = -1; i <= 1; i++) {
      const toe = new THREE.Mesh(new THREE.ConeGeometry(i === 0 ? 0.019 : 0.016, i === 0 ? 0.09 : 0.07, 5), bone);
      toe.position.set(i * 0.03, -0.025, 0.2 + (i === 0 ? 0.015 : 0)); toe.rotation.x = Math.PI / 2; ankle.add(toe);
    }
    // heel spur
    const heel = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.08, 5), bone);
    heel.position.set(0, 0.005, -0.075); heel.rotation.x = -Math.PI / 2; ankle.add(heel);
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
  const belly = new THREE.Mesh(new THREE.CylinderGeometry(guardian ? 0.115 : 0.095, guardian ? 0.135 : 0.115, 0.3, 10), skin); belly.position.y = 0.14; belly.scale.z = 0.7; torso.add(belly);
  const chestGeo = new THREE.CapsuleGeometry(guardian ? 0.205 : 0.185, 0.3, 5, 12);
  const chest = new THREE.Mesh(chestGeo, skin); chest.scale.set(guardian ? 1.24 : 1.08, 1.0, 0.72); chest.position.y = 0.44; torso.add(chest);
  hull(torso, new THREE.CapsuleGeometry(guardian ? 0.23 : 0.208, 0.32, 5, 12), new THREE.Vector3(0, 0.44, 0), null, [guardian ? 1.24 : 1.08, 1.0, 0.74]);
  // collar / shoulder yoke
  const yoke = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, guardian ? 0.5 : 0.42, 4, 8), skin); yoke.rotation.z = Math.PI / 2; yoke.position.set(0, 0.64, 0.01); yoke.scale.z = 0.85; torso.add(yoke);

  // ribs — roamer shows thin ribs all around, guardian has its left flank torn open with bare arcs
  {
    const ribParts = [];
    if (guardian) {
      for (let i = 0; i < 4; i++) {
        ribParts.push({
          geo: new THREE.TorusGeometry(0.215 - i * 0.01, 0.014, 5, 14, Math.PI * 0.62),
          x: 0.0, y: 0.55 - i * 0.095, z: 0.005,
          rx: Math.PI / 2, ry: Math.PI * 0.72, rz: 0, sy: 0.72,
        });
      }
      torso.add(new THREE.Mesh(mergeParts(ribParts), bone));
      // torn-open flank cavity
      const cavity = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), mouthMat);
      cavity.scale.set(0.045, 0.16, 0.14); cavity.position.set(-0.165, 0.43, 0.02); torso.add(cavity);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.014, 5, 12), pale);
      rim.scale.set(0.32, 1.0, 0.85); rim.rotation.y = Math.PI / 2; rim.position.set(-0.185, 0.43, 0.02); torso.add(rim);
    } else {
      for (let i = 0; i < 4; i++) {
        ribParts.push({
          geo: new THREE.TorusGeometry(0.19 - i * 0.011, 0.011, 5, 16, Math.PI * 2),
          x: 0, y: 0.56 - i * 0.095, z: 0.02, rx: Math.PI / 2, ry: 0, rz: 0, sx: 1.08, sy: 0.74,
        });
      }
      torso.add(new THREE.Mesh(mergeParts(ribParts), bone));
      // small ragged wound on the right ribs
      const tear = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), mouthMat);
      tear.scale.set(0.055, 0.09, 0.02); tear.position.set(0.105, 0.4, 0.14); tear.rotation.y = 0.5; torso.add(tear);
    }
  }

  // dorsal spine blades
  {
    const parts = [];
    const n = guardian ? 7 : 6;
    for (let i = 0; i < n; i++) {
      const h = guardian ? 0.25 - i * 0.02 : 0.13 - i * 0.007;
      const r = guardian ? 0.038 - i * 0.002 : 0.02;
      parts.push({
        geo: new THREE.ConeGeometry(r, h, 5),
        x: guardian ? (i % 2 ? 0.014 : -0.014) : 0.004 * Math.sin(i * 2.1),
        y: 0.66 - i * 0.095,
        z: -0.15 - (guardian ? 0.02 + 0.008 * Math.sin(i * 1.7) : 0.004 * i),
        rx: -1.32 - i * 0.05, rz: guardian ? (i % 2 ? 0.2 : -0.16) : 0.06,
      });
    }
    torso.add(new THREE.Mesh(mergeParts(parts), guardian ? bone : pale));
  }
  // guardian bony shoulder growth / roamer protruding shoulder blades
  if (guardian) {
    const growth = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 6), pale);
    growth.scale.set(1.0, 0.8, 0.9); growth.position.set(-0.34, 0.72, -0.03); torso.add(growth);
    for (let i = 0; i < 2; i++) {
      const sp = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.17 - i * 0.04, 5), bone);
      sp.position.set(-0.38 - i * 0.035, 0.76 + i * 0.02, -0.03); sp.rotation.z = 0.75 + i * 0.3; torso.add(sp);
    }
  } else {
    for (const sx of [-1, 1]) {
      const blade = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.17, 4), pale);
      blade.position.set(sx * 0.16, 0.66, -0.115); blade.rotation.set(-2.2, 0, sx * -0.35); blade.scale.z = 0.5; torso.add(blade);
    }
  }

  // raised collar bone ridge
  const collar = new THREE.Mesh(new THREE.CapsuleGeometry(0.028, guardian ? 0.4 : 0.34, 4, 8), pale);
  collar.rotation.z = Math.PI / 2; collar.position.set(0, 0.615, 0.117); collar.scale.z = 0.55; torso.add(collar);

  // ---------------- neck ----------------
  const neckG = new THREE.Group(); neckG.position.set(0, 0.665, 0.02); torso.add(neckG);
  const neckBase = new THREE.Mesh(new THREE.SphereGeometry(guardian ? 0.082 : 0.068, 10, 8), skin); neckG.add(neckBase);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(guardian ? 0.05 : 0.04, guardian ? 0.066 : 0.054, 0.22, 10), skin);
  neck.position.y = 0.1; neck.rotation.x = 0.16; neckG.add(neck);
  hull(neckG, new THREE.CylinderGeometry(guardian ? 0.064 : 0.052, guardian ? 0.08 : 0.066, 0.22, 8), new THREE.Vector3(0, 0.1, 0), [0.16, 0, 0]);
  // throat tendons (pale cords)
  for (const sx of [-1, 1]) {
    const tendon = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.01, 0.2, 5), pale);
    tendon.position.set(sx * 0.024, 0.1, 0.042); tendon.rotation.x = 0.22; tendon.rotation.z = sx * 0.14; neckG.add(tendon);
  }

  // ---------------- head ----------------
  const head = new THREE.Group(); head.position.set(0, 0.2, 0.03); neckG.add(head);
  // elongated skull + rim hull
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.145, 16, 14), skin); skull.scale.set(0.84, 1.18, 0.98); skull.position.set(0, 0.095, -0.015); head.add(skull);
  hull(head, new THREE.SphereGeometry(0.16, 14, 12), new THREE.Vector3(0, 0.095, -0.015), null, [0.86, 1.18, 0.98]);
  // brow ridge (asymmetric)
  const brow = new THREE.Mesh(new THREE.BoxGeometry(guardian ? 0.2 : 0.185, 0.036, 0.07), skin);
  brow.position.set(0, 0.16, 0.102); brow.rotation.set(0.22, 0, guardian ? 0.06 : 0.14); head.add(brow);
  // cheekbones
  for (const sx of [-1, 1]) {
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.062, 8, 6), pale);
    cheek.position.set(sx * 0.08, 0.032, 0.085); cheek.scale.set(0.72, 0.86, 0.46); head.add(cheek);
  }

  // ---- ear-to-ear torn maw (asymmetric rips climbing toward the ears) ----
  const maw = new THREE.Group(); head.add(maw);
  const mawAdd = (sx, sy, sz, px, py, pz, rx, ry, rz, mat) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), mat || mouthMat);
    m.scale.set(sx, sy, sz); m.position.set(px, py, pz); m.rotation.set(rx || 0, ry || 0, rz || 0);
    maw.add(m); return m;
  };
  // dark cavity sits recessed (front z ≈ 0.14) so the teeth rows in front of it read as a gaping maw
  mawAdd(guardian ? 0.13 : 0.118, 0.064, 0.046, 0, -0.006, 0.088);                       // main dark cavity
  mawAdd(0.078, 0.038, 0.036, -0.112, 0.008, 0.062, 0, -0.5, 0.42);                     // left corner
  mawAdd(0.072, 0.034, 0.034, 0.11, 0.0, 0.064, 0, 0.5, -0.32);                         // right corner
  mawAdd(0.09, 0.021, 0.026, -0.158, 0.062, 0.004, 0, -0.72, 0.98);                     // long rip up toward left ear
  mawAdd(0.052, 0.016, 0.022, 0.152, 0.028, 0.012, 0, 0.8, -0.22);                      // shorter rip on the right
  // torn pale skin flaps bordering the rips
  {
    const flapL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.011, 0.014), pale);
    flapL.position.set(-0.148, 0.084, 0.0); flapL.rotation.set(0, -0.72, 0.98); head.add(flapL);
    const flapL2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.011, 0.014), pale);
    flapL2.position.set(-0.164, 0.046, 0.016); flapL2.rotation.set(0, -0.72, 0.9); head.add(flapL2);
    const flapR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.01, 0.014), pale);
    flapR.position.set(0.146, 0.046, 0.01); flapR.rotation.set(0, 0.8, -0.34); head.add(flapR);
  }
  // upper gum strip (sits above the upper teeth)
  mawAdd(0.1, 0.022, 0.03, 0, 0.034, 0.11, 0, 0, 0, gumMat);
  // upper teeth — outer & inner rows, protruding in front of the dark cavity (merged: 2 draw calls)
  head.add(new THREE.Mesh(buildTeethRow({
    count: guardian ? 15 : 17, halfSpan: guardian ? 0.122 : 0.112, z0: 0.158, arcDrop: 0.075,
    gumY: 0.012, dir: -1, lenMin: guardian ? 0.046 : 0.034, lenMax: guardian ? 0.078 : 0.058,
    radMin: 0.008, radMax: 0.012, seed: 11, tiltOut: 0.35,
  }), toothMat));
  head.add(new THREE.Mesh(buildTeethRow({
    count: guardian ? 11 : 13, halfSpan: 0.098, z0: 0.14, arcDrop: 0.05,
    gumY: 0.006, dir: -1, lenMin: 0.026, lenMax: 0.044,
    radMin: 0.006, radMax: 0.009, seed: 23, tiltOut: 0.25,
  }), toothMat));

  // ---- asymmetric eyes ----
  const bigEyeX = guardian ? -0.062 : 0.06;
  // eyelid/socket rim around the huge eye
  const eyeRim = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.011, 5, 14), pale);
  eyeRim.position.set(bigEyeX, 0.108, 0.122); eyeRim.rotation.y = 0.0; eyeRim.scale.set(1.0, 1.12, 0.8); head.add(eyeRim);
  const bigEye = new THREE.Mesh(new THREE.SphereGeometry(0.04, 16, 12), eyeMat);
  const bigEyeBase = new THREE.Vector3(1.0, 1.1, 0.82);
  bigEye.scale.copy(bigEyeBase); bigEye.position.set(bigEyeX, 0.108, 0.106); head.add(bigEye);
  // hollow socket / torn slit on the other side
  const socket = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), dark);
  if (guardian) {
    socket.scale.set(0.043, 0.052, 0.024); socket.position.set(0.062, 0.105, 0.108); socket.rotation.z = 0.18; head.add(socket);
    // deep pin-prick glowing eye inside the black hollow
    const pin = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 6), eyeMat);
    pin.position.set(0.06, 0.103, 0.13); head.add(pin);
  } else {
    socket.scale.set(0.026, 0.06, 0.022); socket.position.set(-0.06, 0.104, 0.108); socket.rotation.z = -0.12; head.add(socket);
    const pin = new THREE.Mesh(new THREE.SphereGeometry(0.009, 8, 6), eyeMat);
    pin.position.set(-0.06, 0.104, 0.13); head.add(pin);
    // stitches across the torn socket
    for (let i = 0; i < 3; i++) {
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.006, 0.008), pale);
      st.position.set(-0.06, 0.076 + i * 0.028, 0.122); st.rotation.z = 0.18 - i * 0.2; head.add(st);
    }
  }
  const eyes = [bigEye];
  const glowMat = new THREE.SpriteMaterial({
    map: guardian ? _glowRed : _glowWhite, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.55,
  });
  const eyeGlow = new THREE.Sprite(glowMat);
  eyeGlow.scale.set(guardian ? 0.5 : 0.42, guardian ? 0.25 : 0.2, 1);
  eyeGlow.position.set(bigEyeX, 0.108, 0.17); head.add(eyeGlow);

  // ---- jaw (pivot near the ear line so it can unhinge like a snake) ----
  const jaw = new THREE.Group(); jaw.position.set(0, 0.012, 0.008); head.add(jaw);
  const jawBaseY = jaw.position.y, jawBaseZ = jaw.position.z;
  // hinge knobs on the head
  for (const sx of [-1, 1]) {
    const hinge = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 6), skin);
    hinge.position.set(sx * 0.1, 0.012, 0.012); head.add(hinge);
  }
  // lower jaw bone kept shallow (front z ≈ 0.135) so the lower fang rows sit in front of it
  const jawBone = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), guardian ? pale : skin);
  jawBone.scale.set(guardian ? 0.12 : 0.108, 0.042, 0.086); jawBone.position.set(0, -0.064, 0.05); jaw.add(jawBone);
  const jawFloor = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), mouthMat);
  jawFloor.scale.set(0.094, 0.026, 0.068); jawFloor.position.set(0, -0.046, 0.056); jaw.add(jawFloor);
  const chin = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.095, 6), skin);
  chin.rotation.x = Math.PI / 2; chin.position.set(0, -0.068, 0.132); chin.scale.set(0.9, 1, 0.62); jaw.add(chin);
  // lower teeth — outer & inner rows, clearly protruding above the jaw bone
  jaw.add(new THREE.Mesh(buildTeethRow({
    count: guardian ? 14 : 16, halfSpan: guardian ? 0.112 : 0.104, z0: 0.152, arcDrop: 0.06,
    gumY: -0.032, dir: 1, lenMin: guardian ? 0.04 : 0.028, lenMax: guardian ? 0.066 : 0.048,
    radMin: 0.0075, radMax: 0.0115, seed: 37, tiltOut: 0.3,
  }), toothMat));
  jaw.add(new THREE.Mesh(buildTeethRow({
    count: guardian ? 10 : 12, halfSpan: 0.09, z0: 0.134, arcDrop: 0.045,
    gumY: -0.04, dir: 1, lenMin: 0.022, lenMax: 0.04,
    radMin: 0.0055, radMax: 0.0085, seed: 41, tiltOut: 0.22,
  }), toothMat));
  // multi-segment tongue chain (lolls out over the lower teeth)
  const tongueRoot = new THREE.Group(); tongueRoot.position.set(0, -0.036, 0.05); jaw.add(tongueRoot);
  const tSegs = [];
  {
    let parent = tongueRoot, zoff = 0;
    const defs = [[0.036, 0.014, 0.09], [0.031, 0.012, 0.085], [0.025, 0.01, 0.075], [0.017, 0.008, 0.06]];
    for (const [w, h, l] of defs) {
      const seg = new THREE.Group(); seg.position.z = zoff; parent.add(seg);
      const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), tongueMat);
      m.scale.set(w, h, l * 0.62); m.position.z = l * 0.5; seg.add(m);
      tSegs.push(seg); parent = seg; zoff = l * 0.86;
    }
  }

  // ---- horns (guardian: one huge curved ram horn + a broken stub; roamer: lank hair + tiny antler stubs) ----
  if (guardian) {
    const hornSeg = (r, h, x, y, z, rz, rx, mat) => {
      const hseg = new THREE.Mesh(new THREE.ConeGeometry(r, h, 6), mat);
      hseg.position.set(x, y, z); hseg.rotation.set(rx, 0, rz); head.add(hseg); return hseg;
    };
    hornSeg(0.048, 0.17, -0.105, 0.235, -0.01, 0.5, -0.1, dark);
    hornSeg(0.036, 0.17, -0.175, 0.315, -0.02, 0.95, -0.15, bone);
    hornSeg(0.024, 0.16, -0.2, 0.42, -0.03, 1.5, -0.2, bone);
    // broken right stub with jagged tip
    hornSeg(0.044, 0.09, 0.1, 0.225, -0.01, -0.5, -0.1, dark);
    hornSeg(0.02, 0.05, 0.125, 0.262, -0.016, -0.8, -0.12, pale);
  } else {
    for (let i = 0; i < 6; i++) {
      const hair = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.24 + (i % 2) * 0.1, 4), dark);
      hair.position.set(-0.075 + i * 0.03, 0.02 - (i % 2) * 0.02, -0.115); hair.rotation.x = 0.7 + (i % 2) * 0.12; head.add(hair);
    }
    for (const sx of [-1, 1]) {
      const stub = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.09, 5), pale);
      stub.position.set(sx * 0.085, 0.225, 0.0); stub.rotation.z = sx * -0.35; head.add(stub);
    }
  }

  // ---------------- arms (absurdly long, bent, 4 knuckled fingers + thumb) ----------------
  const mkArm = (side, rate) => {
    const shoulder = new THREE.Group(); shoulder.position.set(side * (guardian ? 0.36 : 0.325), 0.615, 0.02); torso.add(shoulder);
    const shoulderCap = new THREE.Mesh(new THREE.SphereGeometry(guardian ? 0.1 : 0.075, 10, 8), skin); shoulder.add(shoulderCap);
    const upperL = (guardian ? 0.46 : 0.5) * rate;
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(guardian ? 0.06 : 0.04, guardian ? 0.046 : 0.031, upperL, 8), skin);
    upper.position.y = -upperL / 2; shoulder.add(upper);
    const elbow = new THREE.Group(); elbow.position.y = -upperL; shoulder.add(elbow);
    const elbowCap = new THREE.Mesh(new THREE.SphereGeometry(guardian ? 0.058 : 0.04, 8, 6), skin); elbow.add(elbowCap);
    if (guardian) {
      const spur = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.17, 5), bone);
      spur.position.set(0, 0.0, -0.095); spur.rotation.x = -2.3; elbow.add(spur);
    }
    const foreL = (guardian ? 0.52 : 0.58) * rate;
    const fore = new THREE.Mesh(new THREE.CylinderGeometry(guardian ? 0.05 : 0.032, guardian ? 0.034 : 0.024, foreL, 8), skin);
    fore.position.y = -foreL / 2; elbow.add(fore);
    const wrist = new THREE.Group(); wrist.position.y = -foreL; elbow.add(wrist);
    const wristKnob = new THREE.Mesh(new THREE.SphereGeometry(guardian ? 0.04 : 0.028, 8, 6), skin); wrist.add(wristKnob);
    const palm = new THREE.Mesh(new THREE.BoxGeometry(guardian ? 0.086 : 0.064, 0.095, 0.038), skin); palm.position.y = -0.05; wrist.add(palm);
    const fingers = [];
    const fCount = 4;
    for (let fi = 0; fi < fCount; fi++) {
      const f = fi - (fCount - 1) / 2;
      const fg = new THREE.Group(); fg.position.set(f * 0.026, -0.095, 0.006); fg.rotation.z = f * 0.14; wrist.add(fg);
      const seg1L = guardian ? 0.14 : 0.16;
      const seg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.01, seg1L, 5), skin); seg1.position.y = -seg1L / 2; fg.add(seg1);
      const knuckle = new THREE.Group(); knuckle.position.y = -seg1L; fg.add(knuckle);
      const seg2L = guardian ? 0.13 : 0.15;
      const seg2 = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.007, seg2L, 5), skin); seg2.position.y = -seg2L / 2; knuckle.add(seg2);
      const clawL = guardian ? 0.17 : 0.14;
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.014, clawL, 5), bone);
      claw.position.y = -seg2L - clawL / 2 + 0.012; claw.rotation.x = Math.PI; knuckle.add(claw);
      fg.userData.knuckle = knuckle;
      fingers.push(fg);
    }
    const thumb = new THREE.Group(); thumb.position.set(-side * 0.05, -0.032, 0.015); thumb.rotation.z = -side * 0.95; wrist.add(thumb);
    const tL = guardian ? 0.14 : 0.13;
    const tseg = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.009, tL, 5), skin); tseg.position.y = -tL / 2; thumb.add(tseg);
    const tclaw = new THREE.Mesh(new THREE.ConeGeometry(0.013, tL * 0.85, 5), bone); tclaw.position.y = -tL - tL * 0.35; tclaw.rotation.x = Math.PI; thumb.add(tclaw);
    return { shoulder, elbow, wrist, fingers, thumb, side };
  };
  const armL = mkArm(-1, guardian ? 1.12 : 1.04), armR = mkArm(1, 1.0);

  const scale = guardian ? 1.18 : 1.0;
  g.scale.setScalar(scale);
  // Where the face sits in front of the root during a lunge/jumpscare (world metres, scaled, measured from the scare pose).
  const headAim = guardian ? { fwd: 0.54, y: 2.28 } : { fwd: 0.44, y: 1.95 };
  return { group: g, hips, torso, neckG, head, jaw, jawBaseY, jawBaseZ, eyeMat, eyeGlow, glowMat, eyes, bigEye, bigEyeBase, legL, legR, armL, armR, tongueRoot, tSegs, scale, headAim };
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

  /** Walk to a phone booth and peer through the glass hunting for the hidden player. */
  beginSearch(booth) {
    this.search = { booth, phase: 'approach', t: 0, soundT: 0.6 };
    this.state = 'search';
    this.speed = 2.4;
    this.attackCd = 0;
    this.lostT = 0;
  }

  /** success=true → it gives up and walks away; false → it lunges at the booth. */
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
      const d = this._moveToward(b.standX, b.standZ, 2.6, dt);
      if (d < 0.24) {
        s.phase = 'inspect'; s.t = 0; this.speed = 0;
        this._face(b.x - this.x, b.z - this.z, dt, 14);
        if (ctx.cb && ctx.cb.onGrowl) ctx.cb.onGrowl(this, false);
      }
    } else if (s.phase === 'inspect') {
      this.speed = 0;
      this._face(b.x - this.x, b.z - this.z, dt, 7);
      if (s.soundT <= 0) { s.soundT = 1.8 + Math.random() * 1.6; if (ctx.cb && ctx.cb.onGrowl) ctx.cb.onGrowl(this, false); }
    } else if (s.phase === 'leave') {
      this.speed = 0;
      if (s.success) {
        // turns its head away, then strolls off and resumes wandering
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

  _applyPose(dt) {
    const r = this.rig;
    const guardian = this.guardian;
    const chase = this.state === 'chase' || this.state === 'lunge' || this.state === 'retreat';
    const scared = this.scareT > 0;
    const p = this.phase;
    this.time += dt;
    const t = this.time;
    const seed = this.seed || 0;
    const sw = Math.sin(p), cw = Math.cos(p);
    const walkAmt = Math.min(1.4, this.speed / 1.5);
    // phone-booth search poses
    const sr = this.search;
    const inspecting = !!(sr && sr.phase === 'inspect');
    const leaving = !!(sr && sr.phase === 'leave');

    // ----- legs: lopsided limping gait (the right leg drags), beast stride on chase -----
    const stride = chase ? (guardian ? 0.8 : 0.88) : (guardian ? 0.42 : 0.52);
    const limp = guardian ? 0.3 : 0.62;
    r.legL.hip.rotation.x = sw * stride * walkAmt - (chase ? 0.22 : 0.02);
    r.legR.hip.rotation.x = -sw * stride * (1 - limp * 0.55) * walkAmt - (chase ? 0.16 : 0.07);
    r.legL.hip.rotation.z = -0.05;
    r.legR.hip.rotation.z = 0.08;
    r.legL.knee.rotation.x = Math.max(0, -sw) * 0.95 * walkAmt + 0.08 + (chase ? 0.22 : 0);
    r.legR.knee.rotation.x = Math.max(0, sw) * (chase ? 0.85 : 0.45) * walkAmt + 0.2 + (chase ? 0.22 : 0);
    r.legL.ankle.rotation.x = -Math.max(0, sw) * 0.32 * walkAmt - (chase ? 0.05 : 0);
    r.legR.ankle.rotation.x = 0.26 - Math.max(0, -sw) * 0.08 * walkAmt; // drooping dragged foot

    // ----- hips: bob, lurch and sway -----
    const bob = Math.abs(cw) * (chase ? 0.085 : 0.045) * walkAmt;
    const breathe = Math.sin(t * 1.4 + seed) * (guardian ? 0.014 : 0.01);
    r.hips.position.y = 1.02 + bob + breathe - (chase ? (guardian ? 0.04 : 0.07) : (guardian ? 0 : 0.02));
    r.hips.rotation.z = sw * (guardian ? 0.05 : 0.12) * walkAmt + (guardian ? 0 : 0.055) + Math.sin(t * 0.7 + seed) * 0.025;
    r.hips.rotation.y = -sw * 0.1 * walkAmt;
    r.hips.rotation.x = chase ? 0.1 : 0.02;

    // ----- torso: hunched, swaying, deep beast-hunch while chasing -----
    let lean = (guardian ? 0.22 : 0.2) + Math.sin(t * 0.9 + seed) * 0.04 + walkAmt * 0.1 * (guardian ? 1 : 0.8);
    if (chase) lean += guardian ? 0.34 : 0.44;
    if (scared) lean = 0.34;
    if (inspecting) lean = 0.34 + Math.sin(t * 1.2) * 0.04;
    r.torso.rotation.x = lean;
    r.torso.rotation.z = (guardian ? 0 : 0.12) + sw * (guardian ? 0.08 : 0.14) * walkAmt + Math.sin(t * 0.6 + seed) * 0.04;
    r.torso.rotation.y = sw * (chase ? 0.2 : 0.12) * walkAmt;
    if (inspecting) { r.torso.rotation.z = Math.sin(t * 0.7 + seed) * 0.07; r.torso.rotation.y = Math.sin(t * 0.9) * 0.1; }

    // ----- neck & head: roamer's neck hangs bent sideways; twitches; chase thrusts it forward -----
    this.nextTwitch -= dt;
    if (this.nextTwitch <= 0) { this.nextTwitch = 1.0 + Math.random() * 4.0; this.twitchT = 0.14 + Math.random() * 0.24; }
    if (this.twitchT > 0) this.twitchT -= dt;
    const tw = this.twitchT > 0;
    let nX, nY, nZ, hX, hY, hZ;
    if (inspecting) {
      // nose against the booth glass: head cocked, scanning side to side, twitching
      nX = 0.42 + Math.sin(t * 1.1) * 0.06;
      nZ = Math.sin(t * 0.9 + seed) * 0.34 + (tw ? Math.cos(t * 55) * 0.16 : 0);
      nY = Math.sin(t * 1.4 + seed) * 0.22;
      hX = -0.28 + Math.sin(t * 0.8) * 0.08;
      hZ = -0.3 + Math.sin(t * 1.6 + seed) * 0.3 + (tw ? Math.sin(t * 70) * 0.22 : 0);
      hY = Math.sin(t * 2.1 + seed) * 0.3;
    } else if (leaving) {
      // gave up: looks around, then turns away
      nX = 0.14; nZ = sr && sr.success ? 0.4 : 0.1; nY = Math.sin(t * 2.4) * 0.5;
      hX = 0; hZ = sr && sr.success ? 0.35 : 0.2; hY = Math.sin(t * 3.1) * 0.5;
    } else if (scared) {
      // head thrust at the camera, face lifted so the gaping mouth fills the lens
      nX = -0.12 + Math.sin(t * 62) * 0.03; nZ = (guardian ? 0.05 : -0.16) + Math.sin(t * 62) * 0.04; nY = Math.sin(t * 51) * 0.08;
      hX = -0.26 + Math.sin(t * 73) * 0.04; hZ = (guardian ? 0.05 : -0.12) + Math.cos(t * 67) * 0.07; hY = Math.sin(t * 88) * 0.1;
    } else if (chase) {
      nX = 0.6 + Math.sin(t * 9) * 0.06;
      nZ = (guardian ? 0.12 : -0.22) + Math.sin(p) * 0.12;
      nY = Math.sin(p * 0.5) * 0.14;
      hX = -0.58 + Math.sin(t * 21) * 0.07;
      hZ = (guardian ? 0.1 : -0.24) + Math.sin(t * 13) * 0.16 + (tw ? Math.sin(t * 80) * 0.2 : 0);
      hY = Math.sin(t * 17) * 0.12;
    } else {
      // loitering: neck bent sideways & drooping (roamer nearly 90°), slow scanning, sudden twitches
      const droop = guardian ? 0.14 : 0.46;
      nX = (guardian ? 0.12 : 0.3) + Math.sin(t * 0.8 + seed) * 0.12 + (tw ? Math.sin(t * 70) * 0.1 : 0);
      nZ = -(droop + Math.sin(t * 0.47 + seed) * (guardian ? 0.08 : 0.16)) + (tw ? Math.cos(t * 60) * 0.18 : 0);
      nY = Math.sin(t * 0.6 + seed) * (guardian ? 0.25 : 0.35);
      hX = (guardian ? -0.06 : 0.2) + Math.sin(t * 1.1) * 0.06;
      hZ = (guardian ? 0.05 : -0.5) + Math.sin(t * 0.43 + seed) * 0.14 + (tw ? Math.cos(t * 75) * 0.3 : 0);
      hY = Math.sin(t * 0.63 + seed) * (guardian ? 0.22 : 0.3) + (this.alerted && guardian ? 0.22 : 0);
    }
    r.neckG.rotation.set(nX, nY, nZ);
    r.head.rotation.set(hX, hY, hZ);

    // ----- arms -----
    const reachTarget = scared ? 1 : (chase ? 0.95 : (this.alerted && guardian ? 0.45 : 0));
    this.armReach += (reachTarget - this.armReach) * Math.min(1, dt * 7);
    const reach = this.armReach;
    if (inspecting) {
      // hands raised, clawing slowly at the glass, feeling around for the door
      const pat = Math.sin(t * 2.6 + seed) * 0.07;
      r.armL.shoulder.rotation.x = -1.08 + pat; r.armR.shoulder.rotation.x = -1.02 - pat;
      r.armL.shoulder.rotation.z = -(0.36 + Math.sin(t * 1.7) * 0.08); r.armR.shoulder.rotation.z = 0.36 - Math.sin(t * 1.7) * 0.08;
      r.armL.elbow.rotation.x = -0.82 + Math.sin(t * 1.9) * 0.12; r.armR.elbow.rotation.x = -0.78 + Math.cos(t * 2.1) * 0.12;
      r.armL.elbow.rotation.z = -0.16; r.armR.elbow.rotation.z = 0.16;
      r.armL.wrist.rotation.x = -0.3 + Math.sin(t * 5.2) * 0.2; r.armR.wrist.rotation.x = -0.3 + Math.cos(t * 4.7) * 0.2;
      r.armL.wrist.rotation.z = Math.sin(t * 2.3) * 0.18; r.armR.wrist.rotation.z = Math.cos(t * 2.1) * 0.18;
    } else if (scared) {
      const trem = Math.sin(t * 55) * 0.07;
      r.armL.shoulder.rotation.x = -1.55 + trem; r.armR.shoulder.rotation.x = -1.45 - trem;
      r.armL.shoulder.rotation.z = -0.72; r.armR.shoulder.rotation.z = 0.78;
      r.armL.elbow.rotation.x = -0.5; r.armR.elbow.rotation.x = -0.42;
      r.armL.elbow.rotation.z = -0.2; r.armR.elbow.rotation.z = 0.22;
      r.armL.wrist.rotation.x = -0.5; r.armR.wrist.rotation.x = -0.55;
      r.armL.wrist.rotation.z = 0; r.armR.wrist.rotation.z = 0;
    } else if (chase) {
      const swA = Math.sin(p);
      r.armL.shoulder.rotation.x = -1.25 + swA * 0.62;
      r.armR.shoulder.rotation.x = -1.25 - swA * 0.62;
      r.armL.shoulder.rotation.z = -(0.34 + Math.abs(swA) * 0.2);
      r.armR.shoulder.rotation.z = 0.34 + Math.abs(swA) * 0.2;
      r.armL.elbow.rotation.x = -0.55 - (1 - swA) * 0.2;
      r.armR.elbow.rotation.x = -0.55 - (1 + swA) * 0.2;
      r.armL.elbow.rotation.z = -0.18; r.armR.elbow.rotation.z = 0.18;
      r.armL.wrist.rotation.x = -0.45 + Math.sin(t * 17) * 0.12;
      r.armR.wrist.rotation.x = -0.45 + Math.cos(t * 15) * 0.12;
      r.armL.wrist.rotation.z = 0; r.armR.wrist.rotation.z = 0;
    } else {
      const hang = Math.sin(p - 0.7) * 0.42 * walkAmt;
      const idle = Math.sin(t * 1.25 + seed) * 0.05;
      const baseX = (guardian ? -0.16 : -0.08) + idle + hang * (reach > 0.3 ? 0.25 : 1);
      const fX = -1.2 - Math.sin(p * 2) * 0.1;
      r.armL.shoulder.rotation.x = baseX * (1 - reach) + fX * reach;
      r.armR.shoulder.rotation.x = (baseX + Math.sin(t * 0.9) * 0.04) * (1 - reach) + (fX - 0.08) * reach;
      const out = (guardian ? 0.2 : 0.1) + reach * 0.3 + Math.sin(t * 0.8 + seed) * 0.04;
      r.armL.shoulder.rotation.z = -(out + 0.04);
      r.armR.shoulder.rotation.z = out;
      r.armL.elbow.rotation.x = -0.12 - reach * 0.55 + Math.sin(p * 0.5) * 0.05;
      r.armR.elbow.rotation.x = -0.18 - reach * 0.5 + Math.sin(p * 0.5 + 1.2) * 0.05;
      r.armL.elbow.rotation.z = -0.06; r.armR.elbow.rotation.z = 0.06;
      r.armL.wrist.rotation.x = -0.15 - reach * 0.3 + Math.sin(t * 1.7) * 0.1;
      r.armR.wrist.rotation.x = -0.19 - reach * 0.3 + Math.cos(t * 1.5) * 0.1;
      r.armL.wrist.rotation.z = Math.sin(t * 1.1) * 0.1;
      r.armR.wrist.rotation.z = Math.cos(t * 1.3) * 0.1;
    }
    // clawed fingers: flexing in the dark, splayed & trembling on the scare
    const fingerCurl = inspecting ? -0.34 + Math.sin(t * 4.2) * 0.26
      : (scared ? -0.72 + Math.sin(t * 47) * 0.08
        : (chase ? -0.42 + Math.sin(t * 19) * 0.22
          : (guardian && this.alerted ? -0.5 + Math.sin(t * 3.4) * 0.18 : -0.14 + Math.sin(t * 2.1) * 0.15)));
    const fingerSpread = inspecting ? 0.16 : (scared ? 0.22 : (chase ? 0.12 : 0.02));
    for (const [arm, sgn] of [[r.armL, -1], [r.armR, 1]]) {
      for (let i = 0; i < arm.fingers.length; i++) {
        const fg = arm.fingers[i];
        fg.rotation.x = fingerCurl + Math.sin(t * 3.1 + i * 1.7) * 0.09;
        fg.rotation.z = (i - (arm.fingers.length - 1) / 2) * fingerSpread + sgn * 0.04;
        fg.userData.knuckle.rotation.x = fingerCurl * 0.95 - 0.08;
      }
      arm.thumb.rotation.x = fingerCurl * 0.7;
    }

    // ----- jaw: unhinges wider when hunting / jumpscare (and visibly sags out of its socket) -----
    let jawTarget = 0.1 + Math.sin(t * 1.1) * 0.03;
    if (inspecting) jawTarget = 0.32 + Math.sin(t * 2.6) * 0.1;
    if (leaving) jawTarget = 0.16;
    if (this.alerted && guardian && !chase) jawTarget = 0.3 + Math.sin(t * 3.4) * 0.08;
    if (chase) jawTarget = 0.62 + Math.sin(t * 11) * 0.16;
    if (this.state === 'lunge') jawTarget = 0.85 + Math.sin(t * 24) * 0.1;
    if (scared) jawTarget = 1.14 + Math.sin(t * 38) * 0.07;
    this.jawCur += (jawTarget - this.jawCur) * Math.min(1, dt * 12);
    r.jaw.rotation.x = this.jawCur;
    r.jaw.position.y = r.jawBaseY - this.jawCur * 0.035;
    r.jaw.position.z = r.jawBaseZ + this.jawCur * 0.02;
    // tongue: lolls out over the lower teeth and whips around when the mouth opens
    const tongueOut = Math.max(0, Math.min(0.75, (this.jawCur - 0.2) * 0.9));
    r.tongueRoot.rotation.x = 0.75 - tongueOut * 0.95 + Math.sin(t * 5.3) * 0.12;
    r.tongueRoot.rotation.y = Math.sin(t * 3.1) * 0.25;
    for (let i = 0; i < r.tSegs.length; i++) {
      r.tSegs[i].rotation.x = (i === 0 ? 0.1 : -0.16) + Math.sin(t * (4.2 + i * 0.9) + i) * 0.14 + tongueOut * 0.08;
    }

    // ----- eyes: glow stronger in the dark & while hunting; the big eye bulges on the scare -----
    const excited = (this.alerted ? 1 : 0) * (guardian ? 1 : 0) + (chase ? 1 : 0) + (scared ? 1 : 0) + (inspecting ? 1 : 0);
    const darkK = this.dark || 0;
    const baseOp = guardian ? 0.5 : 0.42;
    if (this.glowMat) {
      this.glowMat.opacity = Math.min(1, baseOp + excited * 0.32 + darkK * 0.32 + Math.sin(t * 5) * 0.05);
      const gs = 1 + darkK * 0.7 + excited * 0.35 + (scared ? 0.3 : 0);
      this.eyeGlow.scale.set((guardian ? 0.5 : 0.42) * gs, (guardian ? 0.25 : 0.2) * gs * (1 + (scared ? 0.35 : 0)), 1);
    }
    if (this.eyeMat) {
      if (guardian) {
        const k = (this.alerted || chase || scared) ? 1 : 0.55;
        this.eyeMat.color.setRGB(1, 0.72 + 0.28 * k, 0.66 + 0.34 * k);
      } else {
        this.eyeMat.color.setRGB(0.86 + darkK * 0.1 + excited * 0.04, 1, 0.9);
      }
    }
    if (r.bigEye) {
      const bulge = 1 + (scared ? 0.18 : 0) + (chase ? 0.06 : 0) + Math.sin(t * 7) * 0.02;
      r.bigEye.scale.set(r.bigEyeBase.x * bulge, r.bigEyeBase.y * bulge, r.bigEyeBase.z * bulge);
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
      // frozen jumpscare: stay in front of the player and keep shaking
      this._animate(dt);
      this.mesh.position.set(this.x, this.y, this.z);
      this.mesh.rotation.y = this.yaw;
      return;
    }
    // phone-booth search overrides the normal roamer state machine
    if (this.search) {
      this._updateSearch(dt, ctx);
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
        if (d < 1.55 && this.attackCd <= 0 && !playerInTrainSafe) {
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
    // the player inside the train (or the safe strip right in front of its doors) cannot be sensed — the monster lingers at the door line and gives up
    if (this.detectT <= 0) {
      this.detectT = 0.18;
      this._los = (!playerInTrainSafe && distP < 26) ? hasLineOfSight(this.world, this.x, eyeY, this.z, px, py + 1.4, pz) : false;
      this._distP = distP;
    }
    const dNow = this._distP !== undefined ? this._distP : distP;
    const range = 10.5 + (p.sprinting ? 3.2 : 0) + (p.exhausted ? 1.5 : 0);
    const seen = !playerInTrainSafe && dNow < range && this._los;
    if (this.state === 'wander' || this.state === 'return') {
      if (seen || (!playerInTrainSafe && dNow < 2.4)) {
        this.state = 'chase'; this.lostT = 0;
        cb.onGrowl(this, false);
      }
    } else if (this.state === 'chase') {
      if (seen) this.lostT = 0; else this.lostT += dt;
      if (dNow > 24 || this.lostT > 4.5) { this.state = 'return'; this.returnNode = null; this.lostT = 0; }
    }

    if (this.state === 'wander' || this.state === 'return') {
      let target;
      const isDoorFrontNode = (n) => {
        const w = this.world.waypoints[n];
        return !!w && w.z < 8 && Math.abs(w.x) < 12; // platform waypoints right in front of the train doors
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
        const d = this._moveToward(target.x, target.z, 1.55, dt);
        if (d < 0.65) {
          this.prevNode = this.node; this.node = this.targetNode;
          this.targetNode = pickWanderNode(this.node);
        }
      } else {
        target = this.world.waypoints[this.returnNode];
        const d = this._moveToward(target.x, target.z, 2.4, dt);
        if (d < 0.8) { this.node = this.returnNode; this.targetNode = pickWanderNode(this.node); this.returnNode = null; this.state = 'wander'; }
      }
    } else if (this.state === 'chase') {
      const d = this._moveToward(px, pz < MONSTER_TRAIN_KEEP_OUT_Z ? MONSTER_TRAIN_KEEP_OUT_Z : pz, 3.85, dt);
      if (distP < 1.55 && this.attackCd <= 0 && !playerInTrainSafe && pz >= MONSTER_TRAIN_SAFE_PLAYER_Z) {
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
