import * as THREE from '../vendor/three.module.min.js';
import {
  makeSiteDecal, makePanelSign, makeArchGeometry, rotatedHalfExtents, canvasTexture, smoothstep
} from './utils.js';
import { SITES } from './config.js';

// ---------------------------------------------------------------------------
// Texture loading
// ---------------------------------------------------------------------------
export async function loadWorldTextures(renderer) {
  const loader = new THREE.TextureLoader();
  const names = {
    floorAlbedo: 'tex_range_floor_albedo.png',
    floorNormal: 'tex_range_floor_normal.png',
    wallAlbedo: 'tex_range_wall_albedo.png',
    wallNormal: 'tex_range_wall_normal.png',
    metalAlbedo: 'tex_metal_dark_albedo.png',
    metalNormal: 'tex_metal_dark_normal.png',
    woodAlbedo: 'tex_crate_wood_albedo.png',
    woodNormal: 'tex_crate_wood_normal.png'
  };
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const out = {};
  await Promise.all(Object.entries(names).map(async ([key, file]) => {
    const tex = await loader.loadAsync(`./textures/${file}`);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = aniso;
    tex.colorSpace = key.includes('Albedo') ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    out[key] = tex;
  }));
  return out;
}

export function makeEnvTexture() {
  const tex = canvasTexture(1024, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#4b3524');
    g.addColorStop(0.42, '#6a4a30');
    g.addColorStop(0.56, '#3a2a1f');
    g.addColorStop(1, '#17120f');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    // soft warm light panels
    const drawGlow = (x, y, rw, rh, a) => {
      const rg = ctx.createRadialGradient(x + rw / 2, y + rh / 2, 2, x + rw / 2, y + rh / 2, rw * 0.75);
      rg.addColorStop(0, `rgba(255,208,150,${a})`);
      rg.addColorStop(1, 'rgba(255,190,120,0)');
      ctx.fillStyle = rg; ctx.fillRect(x - rw, y - rh, rw * 3, rh * 3);
    };
    drawGlow(220, 80, 260, 26, 0.95);
    drawGlow(640, 70, 220, 22, 0.8);
    drawGlow(860, 120, 100, 20, 0.7);
    drawGlow(420, 150, 320, 30, 0.55);
    // dark silhouettes
    ctx.fillStyle = 'rgba(10,8,7,0.55)';
    for (let i = 0; i < 9; i++) ctx.fillRect(40 + i * 115, 240, 26, 220);
  });
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.needsUpdate = true;
  return tex;
}

// ---------------------------------------------------------------------------
// world construction
// ---------------------------------------------------------------------------
export function buildWorld(scene, envTex, assets) {
  const tex = assets.tex;
  const objs = assets.objs;
  const colliders = [];
  const shootables = [];
  const worldGroup = new THREE.Group();
  worldGroup.name = 'RangeWorld';
  scene.add(worldGroup);
  scene.background = new THREE.Color(0x1a1512);
  scene.fog = new THREE.FogExp2(0x47392e, 0.014);
  scene.environment = envTex;

  // ---- base materials -----------------------------------------------------
  const norm = 1.0;
  const baseMats = {
    floor: new THREE.MeshStandardMaterial({ map: tex.floorAlbedo, normalMap: tex.floorNormal, normalScale: new THREE.Vector2(norm, norm), roughness: 0.86, metalness: 0.03, color: 0xd2c8ba, envMapIntensity: 0.35 }),
    wall: new THREE.MeshStandardMaterial({ map: tex.wallAlbedo, normalMap: tex.wallNormal, normalScale: new THREE.Vector2(norm, norm), roughness: 0.93, metalness: 0.0, color: 0xcfc0ab, envMapIntensity: 0.22 }),
    wallWarm: new THREE.MeshStandardMaterial({ map: tex.wallAlbedo, normalMap: tex.wallNormal, roughness: 0.9, metalness: 0.02, color: 0xb9a58c, envMapIntensity: 0.25 }),
    plaster: new THREE.MeshStandardMaterial({ map: tex.wallAlbedo, normalMap: tex.wallNormal, roughness: 0.88, metalness: 0.0, color: 0xddd2c0, envMapIntensity: 0.2 }),
    metal: new THREE.MeshStandardMaterial({ map: tex.metalAlbedo, normalMap: tex.metalNormal, normalScale: new THREE.Vector2(1.1, 1.1), roughness: 0.44, metalness: 0.82, color: 0x9aa2aa, envMapIntensity: 0.85 }),
    metalDark: new THREE.MeshStandardMaterial({ map: tex.metalAlbedo, normalMap: tex.metalNormal, roughness: 0.52, metalness: 0.72, color: 0x565f66, envMapIntensity: 0.65 }),
    wood: new THREE.MeshStandardMaterial({ map: tex.woodAlbedo, normalMap: tex.woodNormal, normalScale: new THREE.Vector2(1.2, 1.2), roughness: 0.78, metalness: 0.02, envMapIntensity: 0.3 }),
    ochre: new THREE.MeshStandardMaterial({ color: 0xa8753f, roughness: 0.82, metalness: 0.08, envMapIntensity: 0.3 }),
    ochreDark: new THREE.MeshStandardMaterial({ color: 0x6e4c2c, roughness: 0.85, metalness: 0.06, envMapIntensity: 0.25 }),
    charcoal: new THREE.MeshStandardMaterial({ color: 0x20262c, roughness: 0.62, metalness: 0.35, envMapIntensity: 0.45 }),
    coral: new THREE.MeshStandardMaterial({ color: 0xff4655, emissive: 0xff4655, emissiveIntensity: 1.5, roughness: 0.4, metalness: 0.1 }),
    mint: new THREE.MeshStandardMaterial({ color: 0x38e1b8, emissive: 0x38e1b8, emissiveIntensity: 1.3, roughness: 0.4, metalness: 0.1 }),
    lightStrip: new THREE.MeshBasicMaterial({ color: 0xffd7a4, toneMapped: false }),
    lightStripCool: new THREE.MeshBasicMaterial({ color: 0xffe8c8, toneMapped: false }),
    glassDark: new THREE.MeshStandardMaterial({ color: 0x1a242d, roughness: 0.2, metalness: 0.25, transparent: true, opacity: 0.72, envMapIntensity: 0.9 })
  };

  // Clone a material and tile its textures to match a surface size.
  function tiled(base, ru, rv) {
    const m = base.clone();
    for (const k of ['map', 'normalMap']) {
      if (m[k]) {
        m[k] = m[k].clone();
        m[k].repeat.set(ru, rv);
        m[k].needsUpdate = true;
      }
    }
    return m;
  }

  // ---- helpers ------------------------------------------------------------
  function addCollider(minX, maxX, minY, maxY, minZ, maxZ, name = '') {
    colliders.push({ minX, maxX, minY, maxY, minZ, maxZ, name });
  }

  function addBox(o) {
    const {
      w, h, d, x = 0, y = 0, z = 0, rotY = 0, mat, name = 'box',
      collide = false, shoot = false, cast = true, receive = true,
      penetrable = false, thickness = 0.2, surface = 'stone', parent = worldGroup
    } = o;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.rotation.y = rotY;
    mesh.castShadow = cast; mesh.receiveShadow = receive;
    mesh.name = name;
    mesh.userData = { name, penetrable, thickness, surface, isWorld: true };
    parent.add(mesh);
    if (collide) {
      if (rotY === 0) {
        addCollider(x - w / 2, x + w / 2, y - h / 2, y + h / 2, z - d / 2, z + d / 2, name);
      } else {
        const [hx, hz] = rotatedHalfExtents(w / 2, d / 2, rotY);
        addCollider(x - hx, x + hx, y - h / 2, y + h / 2, z - hz, z + hz, name);
      }
    }
    if (shoot) shootables.push(mesh);
    return mesh;
  }

  function addPlaneSign(texMap, w, h, x, y, z, rotY = 0, basic = true) {
    const mat = basic
      ? new THREE.MeshBasicMaterial({ map: texMap, transparent: true, toneMapped: true })
      : new THREE.MeshStandardMaterial({ map: texMap, roughness: 0.8, metalness: 0.05, transparent: true });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(x, y, z); mesh.rotation.y = rotY;
    worldGroup.add(mesh);
    return mesh;
  }

  // =========================================================================
  // 1. Shell: floor, ceiling, perimeter walls
  // =========================================================================
  const floorMat = tiled(baseMats.floor, 36 / 2.8, 41 / 2.8);
  addBox({ name: 'floor', w: 37, h: 0.5, d: 42, x: 0, y: -0.25, z: -2, mat: floorMat, collide: true, shoot: true, cast: false, surface: 'stone' });
  // thin dark perimeter skirting on the floor edge
  addBox({ name: 'floor-inlay-1', w: 36, h: 0.025, d: 0.22, x: 0, y: 0.012, z: 10.45, mat: baseMats.charcoal, collide: false, shoot: false, cast: false });
  addBox({ name: 'floor-inlay-2', w: 36, h: 0.025, d: 0.14, x: 0, y: 0.012, z: 10.75, mat: baseMats.charcoal, collide: false, shoot: false, cast: false });

  const ceilMat = tiled(baseMats.metalDark, 10, 3);
  addBox({ name: 'ceiling', w: 37, h: 0.5, d: 42, x: 0, y: 8.25, z: -2, mat: ceilMat, collide: false, shoot: true, cast: false, surface: 'metal' });

  // Perimeter walls
  const backMat = tiled(baseMats.wall, 10.6, 2.5);
  addBox({ name: 'wall-back', w: 37.4, h: 8.5, d: 0.8, x: 0, y: 4.25, z: -22.45, mat: backMat, collide: true, shoot: true, surface: 'stone' });
  addBox({ name: 'wall-front', w: 37.4, h: 8.5, d: 0.8, x: 0, y: 4.25, z: 18.45, mat: tiled(baseMats.wall, 10.6, 2.5), collide: true, shoot: true, surface: 'stone' });
  const sideMat = tiled(baseMats.wall, 12, 2.5);
  addBox({ name: 'wall-left', w: 0.8, h: 8.5, d: 41.6, x: -18.45, y: 4.25, z: -2, mat: sideMat, collide: true, shoot: true, surface: 'stone' });
  addBox({ name: 'wall-right', w: 0.8, h: 8.5, d: 41.6, x: 18.45, y: 4.25, z: -2, mat: tiled(baseMats.wall, 12, 2.5), collide: true, shoot: true, surface: 'stone' });

  // Wall trim bands + inset wall bays (architectural rhythm)
  for (const side of [-1, 1]) {
    // horizontal bands on side walls
    addBox({ name: 'side-band-low', w: 0.16, h: 0.22, d: 41, x: side * 17.98, y: 1.18, z: -2, mat: baseMats.ochreDark, collide: false, shoot: false, cast: false });
    addBox({ name: 'side-band-high', w: 0.18, h: 0.26, d: 41, x: side * 17.96, y: 6.42, z: -2, mat: baseMats.charcoal, collide: false, shoot: false, cast: false });
    const bayZ = [-17.2, -10.4, -3.6, 3.2, 10.0, 15.4];
    bayZ.forEach((bz, i) => {
      const isAccent = i % 2 === 0;
      const bw = isAccent ? 4.8 : 5.4;
      const bh = isAccent ? 3.8 : 4.2;
      const mat = tiled(isAccent ? baseMats.ochre : baseMats.plaster, bw / 2.6, bh / 2.6);
      addBox({ name: 'side-bay', w: 0.16, h: bh, d: bw, x: side * 17.9, y: 3.9, z: bz, mat, collide: false, shoot: false, cast: false });
      // frame top/bottom
      addBox({ name: 'side-bay-frame', w: 0.22, h: 0.1, d: bw + 0.3, x: side * 17.86, y: 3.9 + bh / 2 + 0.04, z: bz, mat: baseMats.charcoal, collide: false, shoot: false, cast: false });
      addBox({ name: 'side-bay-frame', w: 0.22, h: 0.1, d: bw + 0.3, x: side * 17.86, y: 3.9 - bh / 2 - 0.04, z: bz, mat: baseMats.charcoal, collide: false, shoot: false, cast: false });
      // warm vertical sconce on every bay
      addBox({ name: 'side-sconce', w: 0.06, h: 1.25, d: 0.1, x: side * 17.76, y: 4.05, z: bz, mat: (i % 3 === 0 ? baseMats.lightStripCool : baseMats.lightStrip), collide: false, shoot: false, cast: false });
    });
  }
  // Front wall (behind spawn) bays
  for (let i = -2; i <= 2; i++) {
    addBox({ name: 'front-bay', w: 5.1, h: 4.0, d: 0.16, x: i * 6.0, y: 3.9, z: 17.94, mat: tiled(i % 2 === 0 ? baseMats.wallWarm : baseMats.plaster, 2, 1.5), collide: false, shoot: false, cast: false });
  }
  // back wall pilasters and huge sign
  for (const bx of [-14.2, -4.7, 4.7, 14.2]) {
    addBox({ name: 'back-pilaster', w: 0.8, h: 8.0, d: 0.42, x: bx, y: 4.0, z: -21.85, mat: baseMats.wallWarm, collide: false, shoot: false });
    addBox({ name: 'back-pilaster-cap', w: 1.0, h: 0.22, d: 0.52, x: bx, y: 1.1, z: -21.8, mat: baseMats.charcoal, collide: false, shoot: false, cast: false });
  }
  const rangeSign = makePanelSign({ title: 'RANGE 03', sub: 'SITE A · SITE B', code: 'NC // R-03', width: 1024, height: 256 });
  addPlaneSign(rangeSign, 8.4, 2.1, 0, 6.15, -22.02, 0, true).material.fog = true;
  // two site banners on back wall
  for (const s of SITES) {
    const col = s.id === 'A' ? '#FF4655' : '#38E1B8';
    const banner = canvasTexture(512, 1024, (ctx, w, h) => {
      ctx.fillStyle = '#111920'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = col; ctx.fillRect(0, 0, w, 24);
      ctx.strokeStyle = 'rgba(236,232,225,0.14)'; ctx.lineWidth = 3;
      for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(0, 90 + i * 105); ctx.lineTo(w, 90 + i * 105); ctx.stroke(); }
      ctx.fillStyle = '#ECE8E1'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = '800 52px "Barlow Condensed", sans-serif'; ctx.fillText('SITE', w / 2, 130);
      ctx.fillStyle = col; ctx.font = '900 560px "Barlow Condensed", sans-serif'; ctx.fillText(s.id, w / 2, 470);
      ctx.fillStyle = '#9AA6B1'; ctx.font = '600 34px "Barlow Condensed", sans-serif'; ctx.fillText('PROJECT ZERO · RANGE', w / 2, 910);
      ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.strokeRect(18, 34, w - 36, h - 68);
    });
    addPlaneSign(banner, 1.35, 2.7, s.x < 0 ? -14.2 : 14.2, 4.9, -21.8, 0, true);
  }

  // =========================================================================
  // 2. Ceiling trusses + light strips + pendant lamps
  // =========================================================================
  const trussMat = baseMats.charcoal;
  for (let z = -20; z <= 16; z += 4) {
    addBox({ name: 'truss-chord', w: 36, h: 0.16, d: 0.22, x: 0, y: 7.42, z, mat: trussMat, cast: false });
    addBox({ name: 'truss-chord', w: 36, h: 0.16, d: 0.22, x: 0, y: 7.94, z, mat: trussMat, cast: false });
    for (let x = -17; x <= 17; x += 2) {
      addBox({ name: 'truss-vert', w: 0.1, h: 0.46, d: 0.12, x, y: 7.68, z, mat: trussMat, cast: false });
      addBox({ name: 'truss-diag', w: 0.09, h: 0.78, d: 0.1, x: x + 1.0, y: 7.68, z, rotY: 0, mat: trussMat, cast: false }).rotation.z = 0.95;
    }
  }
  // warm hanging strips between trusses
  for (let z = -18; z <= 14; z += 4) {
    for (const x of [-6.4, 6.4]) {
      addBox({ name: 'light-housing', w: 3.7, h: 0.12, d: 0.34, x, y: 7.22, z, mat: baseMats.charcoal, cast: false });
      addBox({ name: 'light-strip', w: 3.4, h: 0.05, d: 0.2, x, y: 7.145, z, mat: baseMats.lightStrip, cast: false, receive: false });
    }
  }
  // pendant lamps over sites + center
  function addPendant(x, z, accent) {
    const g = new THREE.Group();
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.2, 0.36, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0x2a2e31, roughness: 0.5, metalness: 0.7, side: THREE.DoubleSide }));
    shade.position.y = 6.55; shade.castShadow = false; g.add(shade);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.035, 8, 32), baseMats.charcoal);
    rim.rotation.x = Math.PI / 2; rim.position.y = 6.73; g.add(rim);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.3, 12), baseMats.charcoal); cap.position.y = 6.86; g.add(cap);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), new THREE.MeshBasicMaterial({ color: accent || 0xffd9a8, toneMapped: false }));
    bulb.position.y = 6.42; g.add(bulb);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.8, 8), baseMats.charcoal); rod.position.y = 7.5; g.add(rod);
    g.position.set(x, 0, z); worldGroup.add(g);
  }
  addPendant(-10.2, -10.2, 0xffd9b0);
  addPendant(10.2, -10.2, 0xffd9b0);
  addPendant(0, 0.5, 0xffe0b8);
  addPendant(0, -13.5, 0xffd9b0);

  // =========================================================================
  // 3. Arches + pillars
  // =========================================================================
  const archGeo = makeArchGeometry(15.0, 8.0, 17.6, 8.0, 0.72, 0.35);
  const archMat = tiled(baseMats.wallWarm, 3.2, 2.4);
  archMat.side = THREE.DoubleSide;
  for (const az of [-6.3, 5.0]) {
    const arch = new THREE.Mesh(archGeo, archMat);
    arch.position.set(0, 0, az);
    arch.castShadow = true; arch.receiveShadow = true;
    arch.userData = { name: 'arch', isWorld: true, penetrable: false, surface: 'stone' };
    worldGroup.add(arch);
    shootables.push(arch);
    // columns colliders at x ±(8.1), width 1.3
    for (const sx of [-1, 1]) {
      addCollider(sx * 8.1 - 1.3, sx * 8.1 + 1.3, 0, 8, az - 0.42, az + 0.42, 'arch-leg');
      // pilaster base + capital blocks
      addBox({ name: 'arch-base', w: 1.7, h: 0.55, d: 1.06, x: sx * 8.1, y: 0.275, z: az, mat: baseMats.charcoal, collide: false, shoot: false });
      addBox({ name: 'arch-band', w: 1.48, h: 0.2, d: 0.9, x: sx * 8.1, y: 1.28, z: az, mat: baseMats.ochreDark, collide: false, shoot: false, cast: false });
      addBox({ name: 'arch-keystone', w: 0.72, h: 0.78, d: 0.9, x: 0, y: 7.28, z: az, mat: baseMats.ochreDark, collide: false, shoot: false, cast: false });
      // coral accent strip inside the arch legs facing the lane
      addBox({ name: 'arch-light', w: 0.05, h: 1.6, d: 0.06, x: sx * 7.44, y: 3.2, z: az + 0.38, mat: baseMats.lightStrip, collide: false, shoot: false, cast: false });
    }
  }

  // Side pillars
  for (const side of [-1, 1]) {
    for (const pz of [-16.2, -9.4, -2.6, 4.2, 11.0]) {
      const px = side * 13.3;
      addBox({ name: 'pillar-base', w: 1.45, h: 0.75, d: 1.45, x: px, y: 0.375, z: pz, mat: baseMats.charcoal, collide: true, shoot: true });
      addBox({ name: 'pillar-shaft', w: 1.0, h: 6.5, d: 1.0, x: px, y: 4.0, z: pz, mat: tiled(baseMats.wallWarm, 1, 2.8), collide: true, shoot: true });
      addBox({ name: 'pillar-band', w: 1.12, h: 0.24, d: 1.12, x: px, y: 4.35, z: pz, mat: baseMats.ochreDark, collide: false, shoot: false, cast: false });
      addBox({ name: 'pillar-cap', w: 1.35, h: 0.55, d: 1.35, x: px, y: 7.2, z: pz, mat: baseMats.charcoal, collide: true, shoot: true });
      // sconce strip on inner face
      addBox({ name: 'pillar-sconce', w: 0.07, h: 1.4, d: 0.16, x: px - side * 0.535, y: 3.6, z: pz, mat: baseMats.lightStrip, collide: false, shoot: false, cast: false });
    }
  }

  // =========================================================================
  // 4. Shooting booths (player spawn lane is between x=0 and x=4)
  // =========================================================================
  // counter body + timber top (waist-high so it can be jumped from inside a booth)
  addBox({ name: 'booth-counter', w: 16.4, h: 0.8, d: 0.5, x: 0, y: 0.4, z: 11.05, mat: baseMats.charcoal, collide: true, shoot: true });
  addBox({ name: 'booth-counter-front', w: 16.3, h: 0.54, d: 0.06, x: 0, y: 0.46, z: 10.78, mat: tiled(baseMats.ochreDark, 8, 1), collide: false, shoot: false, cast: false });
  // rear face seen from inside the booths (player spawn): timber panelling + kick plate
  addBox({ name: 'booth-counter-back', w: 16.3, h: 0.56, d: 0.05, x: 0, y: 0.46, z: 11.325, mat: tiled(baseMats.wood, 9, 1), collide: false, shoot: false, cast: false, receive: true });
  addBox({ name: 'booth-counter-kick', w: 16.3, h: 0.15, d: 0.07, x: 0, y: 0.075, z: 11.33, mat: baseMats.charcoal, collide: false, shoot: false, cast: false });
  addBox({ name: 'booth-counter-back-rail', w: 16.4, h: 0.05, d: 0.075, x: 0, y: 0.77, z: 11.335, mat: baseMats.metalDark, collide: false, shoot: false, cast: false });
  for (let i = 0; i < 4; i++) {
    addBox({ name: 'booth-pull', w: 0.56, h: 0.035, d: 0.045, x: -6.05 + i * 4.05, y: 0.63, z: 11.36, mat: baseMats.metal, collide: false, shoot: false, cast: false });
  }
  addBox({ name: 'booth-counter-top', w: 16.6, h: 0.075, d: 0.72, x: 0, y: 0.865, z: 11.05, mat: baseMats.wood, collide: true, shoot: true, surface: 'wood' });
  addBox({ name: 'booth-counter-rail', w: 16.5, h: 0.035, d: 0.04, x: 0, y: 0.93, z: 10.7, mat: baseMats.metalDark, collide: false, shoot: false, cast: false });
  // short dividers at -8,-4,0,4,8 — the rear walkway stays open so the player can leave a booth on foot
  const dividerXs = [-8.05, -4.05, 0, 4.05, 8.05];
  const divZ = 12.15, divLen = 2.45;
  for (const dx of dividerXs) {
    addBox({ name: 'booth-divider-base', w: 0.16, h: 0.38, d: divLen, x: dx, y: 0.19, z: divZ, mat: baseMats.charcoal, collide: true, shoot: true });
    addBox({ name: 'booth-divider-panel', w: 0.13, h: 1.25, d: divLen, x: dx, y: 1.0, z: divZ, mat: tiled(baseMats.plaster, 1.1, 0.8), collide: true, shoot: true });
    addBox({ name: 'booth-divider-glass', w: 0.07, h: 0.78, d: divLen - 0.14, x: dx, y: 2.02, z: divZ, mat: baseMats.glassDark, collide: false, shoot: false, cast: false });
    addBox({ name: 'booth-divider-cap', w: 0.24, h: 0.1, d: divLen + 0.06, x: dx, y: 2.45, z: divZ, mat: baseMats.charcoal, collide: false, shoot: false });
    addBox({ name: 'booth-divider-post', w: 0.22, h: 2.5, d: 0.16, x: dx, y: 1.25, z: 10.96, mat: baseMats.charcoal, collide: false, shoot: true });
    addBox({ name: 'booth-divider-edge', w: 0.24, h: 0.06, d: divLen, x: dx, y: 1.42, z: divZ, mat: baseMats.ochre, collide: false, shoot: false, cast: false });
  }
  // overhead booth beam + lane plates
  addBox({ name: 'booth-header', w: 16.55, h: 0.36, d: 0.16, x: 0, y: 2.62, z: 10.96, mat: baseMats.charcoal, collide: false, shoot: true });
  for (let i = 0; i < 4; i++) {
    const lx = -6.05 + i * 4.05;
    const t = canvasTexture(512, 128, (ctx, w, h) => {
      ctx.fillStyle = '#111a22'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#FF4655'; ctx.fillRect(0, 0, 10, h);
      ctx.fillStyle = '#ECE8E1'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
      ctx.font = '800 78px "Barlow Condensed", sans-serif';
      ctx.fillText(`LANE 0${i + 1}`, 36, h / 2 + 3);
      ctx.fillStyle = '#9AA6B1'; ctx.font = '600 30px "Pretendard", sans-serif'; ctx.textAlign = 'right';
      ctx.fillText('READY', w - 28, h / 2 + 2);
      ctx.strokeStyle = 'rgba(236,232,225,0.25)'; ctx.lineWidth = 2; ctx.strokeRect(14, 14, w - 28, h - 28);
    });
    const plate = addPlaneSign(t, 1.55, 0.39, lx, 2.62, 10.865, Math.PI, true);
  }
  // under-counter wood shelf / drawer fronts
  for (let i = 0; i < 4; i++) {
    const dx = -6.05 + i * 4.05;
    addBox({ name: 'booth-drawer', w: 2.7, h: 0.36, d: 0.05, x: dx, y: 0.46, z: 10.77, mat: tiled(baseMats.wood, 2, 0.5), collide: false, shoot: false, cast: false });
    addBox({ name: 'booth-handle', w: 0.62, h: 0.035, d: 0.05, x: dx, y: 0.48, z: 10.73, mat: baseMats.metal, collide: false, shoot: false, cast: false });
  }
  // rear booth wall behind player
  addBox({ name: 'booth-rear', w: 16.5, h: 2.55, d: 0.2, x: 0, y: 1.275, z: 16.25, mat: tiled(baseMats.wallWarm, 5, 1.4), collide: true, shoot: true });
  addBox({ name: 'booth-rear-cap', w: 16.7, h: 0.14, d: 0.34, x: 0, y: 2.58, z: 16.25, mat: baseMats.charcoal, collide: false, shoot: false, cast: false });
  // rack with gear silhouette on rear wall
  addBox({ name: 'booth-rack', w: 6.2, h: 0.12, d: 0.08, x: 2.0, y: 1.55, z: 16.1, mat: baseMats.metalDark, collide: false, shoot: false, cast: false });
  for (let i = 0; i < 4; i++) {
    addBox({ name: 'booth-rack-hook', w: 0.1, h: 0.34, d: 0.14, x: -0.2 + i * 1.45, y: 1.38, z: 16.08, mat: baseMats.charcoal, collide: false, shoot: false, cast: false });
  }

  // =========================================================================
  // 5. Crates + angled covers (reusing v0.4 OBJ meshes)
  // =========================================================================
  const crateGeo = objs['crate_beveled'];
  function addCrate(x, z, level = 0, rotQ = 0) {
    const mesh = new THREE.Mesh(crateGeo, baseMats.wood);
    mesh.castShadow = true; mesh.receiveShadow = true;
    mesh.position.set(x, 0.53 + level * 1.05, z);
    mesh.rotation.y = rotQ * Math.PI / 2;
    mesh.userData = { name: 'crate', isWorld: true, penetrable: false, surface: 'wood', thickness: 1.0 };
    worldGroup.add(mesh);
    shootables.push(mesh);
    addCollider(x - 0.5, x + 0.5, level * 1.05, level * 1.05 + 1.06, z - 0.5, z + 0.5, 'crate');
  }
  const crates = [
    [-7.4, 3.3, 0, 1], [-8.5, 3.55, 0, 2], [-7.95, 3.42, 1, 0],
    [-11.3, 4.5, 0, 3], [-12.35, 4.9, 0, 1],
    [7.5, 3.6, 0, 2], [8.55, 3.85, 0, 0], [8.02, 3.72, 1, 1],
    [11.7, 5.15, 0, 3],
    [-12.7, -1.7, 0, 2], [-12.85, -2.8, 0, 0], [-12.78, -2.25, 1, 1],
    [12.55, -1.3, 0, 1], [12.75, -2.4, 0, 3], [12.65, -1.85, 1, 2],
    [-13.4, -12.1, 0, 0], [-14.4, -13.2, 0, 2],
    [13.3, -12.2, 0, 1], [14.2, -13.3, 0, 3],
    [-2.4, -17.6, 0, 1], [-2.4, -17.6, 1, 2], [2.4, -17.6, 0, 3], [2.4, -17.6, 1, 0],
    [-12.9, 11.8, 0, 1], [12.9, 11.9, 0, 2]
  ];
  for (const c of crates) addCrate(...c);

  // angled cover pieces
  const coverGeo = objs['cover_angled'];
  const coverMat = tiled(baseMats.metalDark, 2, 1);
  const covers = [
    { x: -6.0, z: 1.6, rot: 0.35 }, { x: 6.1, z: 1.4, rot: -0.35 }
  ];
  for (const c of covers) {
    const mesh = new THREE.Mesh(coverGeo, coverMat);
    mesh.position.set(c.x, 0.02, c.z); mesh.rotation.y = c.rot;
    mesh.castShadow = true; mesh.receiveShadow = true;
    mesh.userData = { name: 'cover', isWorld: true, penetrable: false, surface: 'metal' };
    worldGroup.add(mesh); shootables.push(mesh);
    const [hx, hz] = rotatedHalfExtents(1.0, 0.32, c.rot);
    addCollider(c.x - hx, c.x + hx, 0, 1.05, c.z - hz, c.z + hz, 'cover');
  }

  // =========================================================================
  // 6. Penetrable walls (medium wall-bang panels) at z = -5.35
  // =========================================================================
  function addPenWall(name, x, z) {
    const w = 3.3, h = 2.45, thick = 0.18;
    const panelMat = tiled(baseMats.plaster, w / 2.0, h / 1.9);
    panelMat.color.setHex(0xdccbb1);
    addBox({ name, w, h, d: thick, x, y: h / 2, z, mat: panelMat, collide: true, shoot: true, penetrable: true, thickness: thick, surface: 'plaster' });
    // metal frame (visual only; not added to shootables so the panel intercepts rays)
    addBox({ name: name + '-frame-top', w: w + 0.24, h: 0.15, d: 0.26, x, y: h + 0.06, z, mat: baseMats.metalDark, collide: false, shoot: false });
    addBox({ name: name + '-frame-bottom', w: w + 0.24, h: 0.15, d: 0.26, x, y: 0.075, z, mat: baseMats.metalDark, collide: false, shoot: false });
    addBox({ name: name + '-frame-post', w: 0.14, h: h + 0.26, d: 0.26, x: x - w / 2 - 0.05, y: (h + 0.26) / 2, z, mat: baseMats.metalDark, collide: false, shoot: false });
    addBox({ name: name + '-frame-post', w: 0.14, h: h + 0.26, d: 0.26, x: x + w / 2 + 0.05, y: (h + 0.26) / 2, z, mat: baseMats.metalDark, collide: false, shoot: false });
    // ochre/red hazard band facing the player
    addBox({ name: name + '-stripe', w: 1.45, h: 0.16, d: 0.02, x, y: 1.42, z: z + thick / 2 + 0.012, mat: baseMats.coral, collide: false, shoot: false, cast: false });
    addBox({ name: name + '-stripe-dark', w: 1.45, h: 0.07, d: 0.022, x, y: 1.53, z: z + thick / 2 + 0.013, mat: baseMats.charcoal, collide: false, shoot: false, cast: false });
    // small plate
    const plate = canvasTexture(512, 128, (ctx, w2, h2) => {
      ctx.fillStyle = '#1a2229'; ctx.fillRect(0, 0, w2, h2);
      ctx.strokeStyle = 'rgba(236,232,225,0.5)'; ctx.lineWidth = 4; ctx.strokeRect(8, 8, w2 - 16, h2 - 16);
      ctx.fillStyle = '#ECE8E1'; ctx.font = '700 56px "Barlow Condensed", sans-serif'; ctx.textBaseline = 'middle';
      ctx.fillText(name.replace('pen-wall-', 'PEN '), 26, h2 / 2 + 2);
      ctx.fillStyle = '#FF4655'; ctx.textAlign = 'right'; ctx.font = '700 34px "Pretendard", sans-serif';
      ctx.fillText('관통 가능', w2 - 26, h2 / 2 + 4);
    });
    addPlaneSign(plate, 0.98, 0.245, x, 2.13, z + thick / 2 + 0.013, 0, true);
  }
  addPenWall('pen-wall-01', -4.8, -5.35);
  addPenWall('pen-wall-02', 4.8, -5.35);

  // =========================================================================
  // 7. A/B site pads + rings
  // =========================================================================
  const siteRings = [];
  for (const s of SITES) {
    const colCss = s.id === 'A' ? '#FF4655' : '#38E1B8';
    const decalTex = makeSiteDecal(s.id, colCss);
    const mat = new THREE.MeshBasicMaterial({ map: decalTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, toneMapped: true });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 7.4), mat);
    plane.rotation.x = -Math.PI / 2;
    plane.position.set(s.x, 0.022, s.z);
    plane.renderOrder = 2;
    worldGroup.add(plane);
    // glowing low ring
    const ringMat = new THREE.MeshBasicMaterial({ color: s.color, transparent: true, opacity: 0.55, toneMapped: false });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(s.radius, 0.035, 6, 72), ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(s.x, 0.045, s.z);
    worldGroup.add(ring);
    siteRings.push({ ring, mat: ringMat, s });
    // four floor studs
    for (let i = 0; i < 4; i++) {
      const a = i / 4 * Math.PI * 2 + Math.PI / 4;
      const stud = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.05, 10), new THREE.MeshBasicMaterial({ color: s.color, toneMapped: false }));
      stud.position.set(s.x + Math.cos(a) * (s.radius + 0.45), 0.03, s.z + Math.sin(a) * (s.radius + 0.45));
      worldGroup.add(stud);
      // tiny guide light facing lane
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.8), new THREE.MeshBasicMaterial({ color: s.color, toneMapped: false }));
      bar.position.set(s.x + Math.cos(a) * (s.radius + 0.6), 0.03, s.z + Math.sin(a) * (s.radius + 0.6));
      bar.rotation.y = -a + Math.PI / 2;
      worldGroup.add(bar);
    }
  }
  // low painted distance lines across the lane (decor)
  for (const [lz, label] of [[8.5, '5M'], [3.5, '10M'], [-1.5, '15M'], [-9.5, '20M']]) {
    const strip = addBox({ name: 'distance-line', w: 11.5, h: 0.012, d: 0.07, x: 0, y: 0.015, z: lz, mat: new THREE.MeshStandardMaterial({ color: 0xd8c4a0, roughness: 0.9, transparent: true, opacity: 0.5 }), collide: false, shoot: false, cast: false, receive: false });
  }

  // =========================================================================
  // 8. Lights
  // =========================================================================
  const hemi = new THREE.HemisphereLight(0xfff0dc, 0x30251d, 0.95);
  scene.add(hemi);

  const dir = new THREE.DirectionalLight(0xffe2c4, 1.85);
  dir.position.set(10, 19, 11);
  dir.target.position.set(-1, 0, -7);
  dir.castShadow = true;
  dir.shadow.mapSize.set(2048, 2048);
  dir.shadow.camera.left = -26; dir.shadow.camera.right = 26;
  dir.shadow.camera.top = 26; dir.shadow.camera.bottom = -26;
  dir.shadow.camera.near = 1; dir.shadow.camera.far = 55;
  dir.shadow.bias = -0.0005;
  dir.shadow.normalBias = 0.035;
  scene.add(dir); scene.add(dir.target);

  const pLights = [
    [-10.2, 5.7, -10.2, 0xffd0a2, 36, 18],
    [10.2, 5.7, -10.2, 0xffd0a2, 36, 18],
    [0, 5.8, 1.0, 0xffd8b2, 30, 20],
    [0, 5.8, -13.8, 0xffcf9e, 34, 19],
    [-6.8, 6.2, 7.5, 0xffca9a, 21, 16],
    [6.8, 6.2, 7.5, 0xffca9a, 21, 16],
    [2.0, 2.3, 13.2, 0xffd3a8, 9, 9]
  ];
  const pointLights = [];
  for (const [x, y, z, c, intensity, dist] of pLights) {
    const l = new THREE.PointLight(c, intensity, dist, 2);
    l.position.set(x, y, z);
    scene.add(l); pointLights.push(l);
  }

  // Soft cool fill from the front-right so shadow sides keep detail.
  const fill = new THREE.DirectionalLight(0x9db8d6, 0.62);
  fill.position.set(-12, 7, 16);
  scene.add(fill);

  // =========================================================================
  // 9. Update
  // =========================================================================
  let pulseT = 0;
  function update(dt) {
    pulseT += dt;
    for (const sr of siteRings) {
      const p = 0.55 + 0.22 * Math.sin(pulseT * 2.0 + (sr.s.id === 'A' ? 0 : 1.7));
      sr.mat.opacity = p;
    }
  }

  return {
    group: worldGroup,
    colliders,
    shootables,
    sites: SITES,
    update,
    lights: { hemi, dir, pointLights },
    baseMats
  };
}
