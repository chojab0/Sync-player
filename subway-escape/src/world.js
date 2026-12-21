import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */
function scaleUV(geom, su, sv) {
  const uv = geom.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv);
  return geom;
}
function quad(w, h, tileW = 1, tileH = 1) {
  const g = new THREE.PlaneGeometry(w, h);
  return scaleUV(g, w / tileW, h / tileH);
}
function boxGeo(w, h, d, tile = 1) {
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) {
    const [su, sv] = dims[f];
    for (let k = 0; k < 4; k++) {
      const i = f * 4 + k;
      uv.setXY(i, uv.getX(i) * su / tile, uv.getY(i) * sv / tile);
    }
  }
  return g;
}

export function makeCanvasTexture(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

const FONT = '"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic","Hiragino Sans",sans-serif';

function exitSignTex(num, mode) {
  const green = mode === 'green';
  const main = green ? '#3dff8a' : '#ff3b30';
  const bg = green ? '#04140b' : '#1c0505';
  return makeCanvasTexture(512, 160, (ctx, w, h) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = main; ctx.fillRect(0, 0, w, 10); ctx.fillRect(0, h - 10, w, 10);
    // number badge
    ctx.beginPath(); ctx.arc(84, 80, 52, 0, 6.3);
    ctx.fillStyle = main; ctx.fill();
    ctx.fillStyle = bg; ctx.font = `900 66px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(num), 84, 84);
    ctx.fillStyle = main; ctx.textAlign = 'left';
    ctx.font = `900 50px ${FONT}`;
    ctx.fillText(mode === 'red' ? '出口 封鎖' : '出口  EXIT', 158, 56);
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 42px ${FONT}`;
    ctx.fillText(mode === 'red' ? `${num}번 출구 봉쇄` : `${num}번 출구`, 158, 112);
  });
}

function stationSignTex() {
  return makeCanvasTexture(1024, 220, (ctx, w, h) => {
    ctx.fillStyle = '#0c1630'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1fa85c'; ctx.fillRect(0, h - 44, w, 22);
    ctx.fillStyle = '#ffd54a'; ctx.fillRect(0, h - 22, w, 8);
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = `900 78px ${FONT}`;
    ctx.fillText('아오바역', 48, 86);
    ctx.font = `700 44px ${FONT}`; ctx.fillStyle = '#dfe8ff';
    ctx.fillText('青葉駅  AOBA STATION', 420, 78);
    ctx.font = `600 32px ${FONT}`; ctx.fillStyle = '#9fb4d8';
    ctx.fillText('M-12  ·  SUBWAY LINE', 48, 152);
  });
}

function dirSignTex(kor, jp) {
  return makeCanvasTexture(1024, 150, (ctx, w, h) => {
    ctx.fillStyle = '#101418'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#2c343c'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.fillStyle = '#f5f5f0'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `800 54px ${FONT}`;
    ctx.fillText(kor, w / 2, 56);
    ctx.fillStyle = '#a9c7e8'; ctx.font = `600 34px ${FONT}`;
    ctx.fillText(jp, w / 2, 112);
  });
}

function simpleSignTex(text, sub, bg, fg) {
  return makeCanvasTexture(512, 160, (ctx, w, h) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = fg; ctx.lineWidth = 8; ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `900 58px ${FONT}`; ctx.fillText(text, w / 2, sub ? 60 : 82);
    if (sub) { ctx.font = `600 32px ${FONT}`; ctx.fillText(sub, w / 2, 118); }
  });
}

function clockTex() {
  return makeCanvasTexture(256, 256, (ctx, w) => {
    ctx.clearRect(0, 0, w, w);
    ctx.beginPath(); ctx.arc(128, 128, 120, 0, 6.3); ctx.fillStyle = '#e9e7df'; ctx.fill();
    ctx.lineWidth = 10; ctx.strokeStyle = '#15181c'; ctx.stroke();
    ctx.fillStyle = '#15181c';
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2;
      ctx.beginPath(); ctx.arc(128 + Math.sin(a) * 98, 128 - Math.cos(a) * 98, i % 3 === 0 ? 8 : 4, 0, 6.3); ctx.fill();
    }
    // 00:17 -> hour hand ~ at 0 plus tiny bit, minute hand 17 min
    const drawHand = (angle, len, wid) => {
      ctx.save(); ctx.translate(128, 128); ctx.rotate(angle);
      ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(0, -len); ctx.lineWidth = wid; ctx.lineCap = 'round'; ctx.strokeStyle = '#15181c'; ctx.stroke(); ctx.restore();
    };
    drawHand((0.28 / 12) * Math.PI * 2, 58, 10);
    drawHand((17 / 60) * Math.PI * 2, 88, 6);
    ctx.beginPath(); ctx.arc(128, 128, 9, 0, 6.3); ctx.fillStyle = '#b32020'; ctx.fill();
  });
}

function glowTex(color) {
  return makeCanvasTexture(128, 128, (ctx, w) => {
    const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
    g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, w);
  });
}

/* ------------------------------------------------------------------ */
/* main world builder                                                  */
/* ------------------------------------------------------------------ */
export function buildWorld(scene, bank) {
  const world = {
    colliders: [],
    lamps: [],
    vending: [],
    exits: [],
    waypoints: [],
    graph: [],
    safeZone: { minX: -4.8, maxX: 4.8, minZ: 18.35, maxZ: 23.8, doorX: 0, doorZ: 24.0 },
    restroom: { minX: -29.9, maxX: -21.2, minZ: 30.2, maxZ: 43.0 },
    mirror: null,
    trainDoor: null,
    doorCollider: null,
    stationSignMat: null,
  };

  const addCollider = (minX, maxX, minY, maxY, minZ, maxZ, tag) => {
    const c = { minX, maxX, minY, maxY, minZ, maxZ, enabled: true, tag: tag || '' };
    world.colliders.push(c);
    return c;
  };

  /* ---------------- materials ---------------- */
  const pbr = (name, o = {}) => new THREE.MeshStandardMaterial({
    map: bank.tex[name].diff, normalMap: bank.tex[name].nor, roughnessMap: bank.tex[name].rough,
    color: o.color !== undefined ? o.color : 0xffffff,
    roughness: o.roughness !== undefined ? o.roughness : 1.0,
    metalness: o.metalness !== undefined ? o.metalness : 0.04,
    normalScale: new THREE.Vector2(o.normalScale || 1, o.normalScale || 1),
    side: o.side !== undefined ? o.side : THREE.FrontSide,
  });
  const M = {
    floorConcourse: pbr('concourse_floor', { color: 0xc4c2bc, roughness: 0.95 }),
    floorPlatform: pbr('platform_wall', { color: 0xa8a7a2, roughness: 0.95 }),
    wallWhite: pbr('wall_white_tiles', { color: 0xd9d7d0, roughness: 0.85 }),
    restroomTile: pbr('restroom_tiles', { color: 0xb0a59e, roughness: 0.8 }),
    tactile: pbr('tactile_tiles', { color: 0xffcf3a, roughness: 0.85 }),
    ceiling: pbr('ceiling', { color: 0xb9b7b1, roughness: 1.0 }),
    concrete: pbr('concrete_wall', { color: 0x8f8e89, roughness: 1.0 }),
    concreteDark: pbr('concrete_wall', { color: 0x4a4a48, roughness: 1.0 }),
    metal: pbr('metal_plate', { color: 0xa9aeb2, roughness: 0.62, metalness: 0.72 }),
    metalDark: pbr('metal_plate', { color: 0x3c4046, roughness: 0.55, metalness: 0.7 }),
    metalGreen: pbr('metal_plate', { color: 0x2f9a5c, roughness: 0.5, metalness: 0.55 }),
    rust: pbr('rust_metal', { color: 0x9a8a78, roughness: 0.95, metalness: 0.3 }),
    shutter: pbr('shutter', { color: 0x9aa0a4, roughness: 0.6, metalness: 0.5 }),
    seat: pbr('seat_fabric', { color: 0x3a9a62, roughness: 0.95, metalness: 0.0 }),
    trainBody: pbr('metal_plate', { color: 0xd3d8dc, roughness: 0.42, metalness: 0.65 }),
    trainFloor: new THREE.MeshStandardMaterial({ color: 0x33373b, roughness: 0.8, metalness: 0.1 }),
    trainCeil: new THREE.MeshStandardMaterial({ color: 0xe2e4e6, roughness: 0.7, metalness: 0.05 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x07080a, roughness: 1 }),
    glass: new THREE.MeshStandardMaterial({ color: 0x9fd6e6, transparent: true, opacity: 0.18, roughness: 0.06, metalness: 0.15, side: THREE.DoubleSide, depthWrite: false }),
    trainGlass: new THREE.MeshStandardMaterial({ color: 0x0c1a26, roughness: 0.15, metalness: 0.5, emissive: 0x0a1520, emissiveIntensity: 0.7 }),
    white: new THREE.MeshStandardMaterial({ color: 0xe6e7e4, roughness: 0.45, metalness: 0.05 }),
    yellowLine: new THREE.MeshStandardMaterial({ color: 0xe0b320, roughness: 0.8 }),
    ceramic: new THREE.MeshStandardMaterial({ color: 0xe8e8e6, roughness: 0.25, metalness: 0.02 }),
    redPaint: new THREE.MeshStandardMaterial({ color: 0xb32420, roughness: 0.55, metalness: 0.2 }),
    frame: new THREE.MeshStandardMaterial({ color: 0x1b1e22, roughness: 0.5, metalness: 0.55 }),
  };

  const addMesh = (geom, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = scene) => {
    const m = new THREE.Mesh(geom, mat);
    m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
    parent.add(m);
    return m;
  };

  /* ================================================================ */
  /* PLATFORM (Y = 0)                                                 */
  /* ================================================================ */
  // floor
  addMesh(quad(64, 8, 2.0, 2.0), M.floorPlatform, 0, 0, 4, -Math.PI / 2);
  // yellow tactile strip on platform edge
  addMesh(quad(64, 0.7, 0.7, 0.7), M.tactile, 0, 0.013, 0.85, -Math.PI / 2);
  // platform ceiling
  addMesh(quad(64, 8, 2.4, 2.4), M.ceiling, 0, 5.0, 4, Math.PI / 2);
  // south wall at Z=8, facing -Z, with stair openings [-27.5,-20] and [20,27.5]
  const wallSegsZ = [[-32, -27.5], [-20, 20], [27.5, 32]];
  for (const [x0, x1] of wallSegsZ) {
    const w = x1 - x0, cx = (x0 + x1) / 2;
    addMesh(quad(w, 5, 2.2, 2.2), M.wallWhite, cx, 2.5, 7.94, 0, Math.PI);
    addCollider(x0, x1, 0, 5, 7.76, 8.2);
  }
  // platform end walls
  addMesh(quad(8, 5, 2.4, 2.4), M.concrete, -31.94, 2.5, 4, 0, Math.PI / 2);
  addMesh(quad(8, 5, 2.4, 2.4), M.concrete, 31.94, 2.5, 4, 0, -Math.PI / 2);
  addCollider(-32.4, -31.9, 0, 5, 0, 8);
  addCollider(31.9, 32.4, 0, 5, 0, 8);
  // platform edge safety (invisible) outside train
  addCollider(-32, -14.5, 0, 5, -0.6, -0.05, 'edge');
  addCollider(14.5, 32, 0, 5, -0.6, -0.05, 'edge');

  // track pit
  addMesh(quad(64, 4.6, 2.4, 2.4), M.concreteDark, 0, -1.15, -2.25, -Math.PI / 2);
  addMesh(quad(64, 4.6, 2.4, 2.4), M.dark, 0, 5.0, -2.25, Math.PI / 2); // dark over track
  addMesh(quad(64, 6.2, 2.8, 2.8), M.concreteDark, 0, 1.9, -4.5, 0, 0); // tunnel wall behind train
  // rails
  for (const rz of [-1.05, -2.35]) {
    addMesh(new THREE.BoxGeometry(64, 0.14, 0.1), M.metalDark, 0, -0.86, rz);
  }
  for (let i = 0; i < 32; i++) {
    addMesh(new THREE.BoxGeometry(3.2, 0.1, 0.24), M.concreteDark, -31 + i * 2.0, -1.06, -1.7);
  }

  /* ---------------- TRAIN ---------------- */
  buildTrain(scene, M, bank, world, addMesh, addCollider, quad, boxGeo);

  /* ---------------- STAIRS (platform -> concourse) ---------------- */
  buildStairs(scene, M, world, addMesh, addCollider, quad, boxGeo, -23.75);
  buildStairs(scene, M, world, addMesh, addCollider, quad, boxGeo, 23.75);

  /* ================================================================ */
  /* CONCOURSE (Y = 5)                                                */
  /* ================================================================ */
  addMesh(quad(60, 28, 2.4, 2.4), M.floorConcourse, 0, 5, 30, -Math.PI / 2);
  addMesh(quad(60, 28, 2.4, 2.4), M.ceiling, 0, 10.2, 30, Math.PI / 2);
  // stair shaft ceilings (over Z 8..16)
  addMesh(quad(7.6, 8, 2.4, 2.4), M.ceiling, -23.75, 10.2, 12, Math.PI / 2);
  addMesh(quad(7.6, 8, 2.4, 2.4), M.ceiling, 23.75, 10.2, 12, Math.PI / 2);

  // north wall Z=16 facing +Z (stair openings)
  for (const [x0, x1] of [[-30, -27.5], [-20, 20], [27.5, 30]]) {
    const w = x1 - x0, cx = (x0 + x1) / 2;
    addMesh(quad(w, 5.2, 2.2, 2.2), M.wallWhite, cx, 7.6, 16.06);
    addCollider(x0, x1, 5, 10.2, 15.8, 16.25);
  }
  // south wall Z=44 facing -Z (exit openings -15..-11, -2..2, 11..15)
  for (const [x0, x1] of [[-30, -15], [-11, -2], [2, 11], [15, 30]]) {
    const w = x1 - x0, cx = (x0 + x1) / 2;
    addMesh(quad(w, 5.2, 2.2, 2.2), M.wallWhite, cx, 7.6, 43.94, 0, Math.PI);
    addCollider(x0, x1, 5, 10.2, 43.75, 44.2);
  }
  // west wall X=-30 facing +X (exit1 opening Z 22..26)
  for (const [z0, z1] of [[16, 22], [26, 44]]) {
    const w = z1 - z0, cz = (z0 + z1) / 2;
    addMesh(quad(w, 5.2, 2.2, 2.2), M.wallWhite, -29.94, 7.6, cz, 0, Math.PI / 2);
    addCollider(-30.2, -29.75, 5, 10.2, z0, z1);
  }
  // east wall X=30 facing -X (exit5 opening Z 32..36)
  for (const [z0, z1] of [[16, 32], [36, 44]]) {
    const w = z1 - z0, cz = (z0 + z1) / 2;
    addMesh(quad(w, 5.2, 2.2, 2.2), M.wallWhite, 29.94, 7.6, cz, 0, -Math.PI / 2);
    addCollider(29.75, 30.2, 5, 10.2, z0, z1);
  }
  // ceiling pipes
  addMesh(new THREE.BoxGeometry(60, 0.14, 0.14), M.rust, 0, 9.86, 17.2);
  addMesh(new THREE.BoxGeometry(60, 0.1, 0.1), M.metalDark, 0, 9.95, 17.8);
  addMesh(new THREE.BoxGeometry(60, 0.14, 0.14), M.rust, 0, 4.86, 7.2);

  /* ---------------- PILLARS ---------------- */
  for (const px of [-18, -11.5, 11.5, 18]) {
    for (const pz of [24, 35]) {
      addMesh(boxGeo(0.9, 5.2, 0.9, 1.7), M.wallWhite, px, 7.6, pz);
      addMesh(boxGeo(1.08, 0.3, 1.08, 1.0), M.metalDark, px, 5.15, pz);
      addMesh(boxGeo(1.08, 0.25, 1.08, 1.0), M.metalDark, px, 10.0, pz);
      addCollider(px - 0.5, px + 0.5, 5, 10.2, pz - 0.5, pz + 0.5);
    }
  }

  /* ---------------- SAFE ZONE (역무실 / 고객안내센터) ---------------- */
  buildSafeBooth(scene, M, bank, world, addMesh, addCollider, quad, boxGeo, addCollider);

  /* ---------------- RESTROOM + MIRROR ---------------- */
  buildRestroom(scene, M, bank, world, addMesh, addCollider, quad, boxGeo, makeCanvasTexture);

  /* ---------------- EXITS 1~5 ---------------- */
  const exitDefs = [
    { id: 1, axis: 'x', dir: -1, c: 24, guard: { x: -32.6, z: 24, yaw: Math.PI / 2 } },
    { id: 2, axis: 'z', dir: 1, c: -13, guard: { x: -13, z: 46.0, yaw: Math.PI } },
    { id: 3, axis: 'z', dir: 1, c: 0, guard: { x: 0, z: 46.0, yaw: Math.PI } },
    { id: 4, axis: 'z', dir: 1, c: 13, guard: { x: 13, z: 46.0, yaw: Math.PI } },
    { id: 5, axis: 'x', dir: 1, c: 34, guard: { x: 32.6, z: 34, yaw: -Math.PI / 2 } },
  ];
  for (const d of exitDefs) world.exits.push(buildExit(scene, M, world, d, addMesh, addCollider, quad, boxGeo));

  /* ---------------- VENDING MACHINES ---------------- */
  const vendDefs = [
    { x: -11.2, y: 0, z: 7.58, ry: Math.PI, variant: 'red' },
    { x: 9.6, y: 0, z: 7.58, ry: Math.PI, variant: 'blue' },
    { x: -15, y: 5, z: 16.4, ry: 0, variant: 'blue' },
    { x: 14, y: 5, z: 16.4, ry: 0, variant: 'red' },
    { x: 29.58, y: 5, z: 24, ry: -Math.PI / 2, variant: 'red' },
  ];
  for (const v of vendDefs) world.vending.push(buildVending(scene, M, bank, v, addMesh, addCollider, boxGeo));

  /* ---------------- LAMPS / LIGHTS ---------------- */
  buildLights(scene, M, world, addMesh);

  /* ---------------- SIGNAGE & PROPS ---------------- */
  buildProps(scene, M, bank, world, addMesh, addCollider, quad, boxGeo, makeCanvasTexture, stationSignTex, dirSignTex, simpleSignTex, clockTex);

  /* ---------------- WAYPOINT GRAPH ---------------- */
  buildWaypoints(world);

  return world;
}

/* ================================================================== */
function buildTrain(scene, M, bank, world, addMesh, addCollider, quad, boxGeo) {
  const group = new THREE.Group(); scene.add(group);
  const L = 29, ZF = 0.0, ZB = -3.0, H = 3.4;
  // exterior shell (front face toward platform, Z=+0.02)
  const wallH = 3.4;
  // front wall facing +Z (exterior)
  addMesh(quad(L, wallH, 2.2, 2.2), M.trainBody, 0, 1.7, 0.03, 0, 0, 0, scene);
  // green stripe
  addMesh(new THREE.BoxGeometry(L, 0.22, 0.03), M.metalGreen, 0, 1.05, 0.06);
  addMesh(new THREE.BoxGeometry(L, 0.1, 0.03), new THREE.MeshStandardMaterial({ color: 0xd8a520, roughness: 0.5 }), 0, 1.25, 0.06);
  // exterior windows and doors (flat decals slightly in front)
  for (let car = -2; car <= 2; car++) {
    for (const wx of [-2.4, 2.4]) {
      // skip interior window area? keep as dark decal everywhere for exterior look (interior has own walls at Z=-0.02)
      const x = car * 7 + wx;
      const g = new THREE.PlaneGeometry(2.6, 0.95);
      const mat = M.trainGlass.clone();
      const m = addMesh(g, mat, x, 1.95, 0.045);
      m.material.side = THREE.DoubleSide;
    }
  }
  // decorative closed doors at X = ±7, ±14 (outer surface)
  for (const dx of [-14, -7, 7, 14]) {
    const p = addMesh(new THREE.PlaneGeometry(1.9, 2.05), new THREE.MeshStandardMaterial({ color: 0xc7ccd0, roughness: 0.4, metalness: 0.5 }), dx, 1.08, 0.046);
    addMesh(new THREE.PlaneGeometry(0.7, 0.9), M.trainGlass.clone(), dx - 0.45, 1.55, 0.052);
    addMesh(new THREE.PlaneGeometry(0.7, 0.9), M.trainGlass.clone(), dx + 0.45, 1.55, 0.052);
    addMesh(new THREE.BoxGeometry(0.04, 2.05, 0.02), M.metalDark, dx, 1.08, 0.056);
  }
  // center door frame exterior
  addMesh(new THREE.BoxGeometry(2.05, 0.16, 0.1), M.metalDark, 0, 2.12, 0.04);
  addMesh(new THREE.BoxGeometry(0.12, 2.1, 0.1), M.metalDark, -1.0, 1.05, 0.04);
  addMesh(new THREE.BoxGeometry(0.12, 2.1, 0.1), M.metalDark, 1.0, 1.05, 0.04);
  // roof & undercarriage & end caps
  addMesh(new THREE.BoxGeometry(L, 0.3, 2.5), M.trainBody, 0, 3.55, -1.5);
  addMesh(new THREE.BoxGeometry(L, 0.7, 2.2), M.metalDark, 0, -0.35, -1.6);
  addMesh(new THREE.BoxGeometry(0.2, 3.4, 3.0), M.trainBody, -L / 2, 1.7, -1.5);
  addMesh(new THREE.BoxGeometry(0.2, 3.4, 3.0), M.trainBody, L / 2, 1.7, -1.5);
  // doors moving panels (interior+exterior visible)
  const doorMat = new THREE.MeshStandardMaterial({ color: 0xd0d5d9, roughness: 0.38, metalness: 0.55 });
  const makeDoorPanel = (sign) => {
    const g = new THREE.Group();
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.05, 0.07), doorMat);
    panel.position.set(0, 1.025, 0);
    g.add(panel);
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x0e1c28, roughness: 0.12, metalness: 0.5, emissive: 0x0a1520, emissiveIntensity: 0.5, side: THREE.DoubleSide });
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.95), glassMat);
    glass.position.set(0, 1.5, 0.04); g.add(glass);
    const glass2 = glass.clone(); glass2.position.z = -0.04; glass2.rotation.y = Math.PI; g.add(glass2);
    g.position.set(sign * 0.475, 0, 0.0);
    scene.add(g);
    return g;
  };
  const doorL = makeDoorPanel(-1), doorR = makeDoorPanel(1);
  world.trainDoor = {
    left: doorL, right: doorR, open: 0, target: 0, openAmount: 0,
    setOpen(v) { this.target = v; },
  };
  // door collider (blocks exit while closed)
  world.doorCollider = addCollider(-1.0, 1.0, 0, 2.2, -0.25, 0.08, 'trainDoor');

  /* ---- interior of center car (X -3.8..3.8, Z -3.0..-0.02) ---- */
  const IX = 3.8;
  // floor / ceiling
  addMesh(quad(IX * 2, 2.95, 1.5, 1.5), M.trainFloor, 0, 0.02, -1.5, -Math.PI / 2);
  addMesh(quad(IX * 2, 2.95, 2.0, 2.0), M.trainCeil, 0, 2.42, -1.5, Math.PI / 2);
  // interior back wall (Z=-2.95 facing +Z) & partition end walls at X=±3.75
  addMesh(quad(IX * 2 - 0.1, 2.42, 2.0, 2.0), M.trainCeil, 0, 1.21, -2.94);
  addMesh(quad(2.95, 2.42, 2.0, 2.0), M.trainCeil, -3.75, 1.21, -1.5, 0, Math.PI / 2);
  addMesh(quad(2.95, 2.42, 2.0, 2.0), M.trainCeil, 3.75, 1.21, -1.5, 0, -Math.PI / 2);
  // interior front wall (Z=-0.06 facing -Z) with door hole [-0.95,0.95] up to 2.05
  addMesh(quad(IX - 0.95, 2.42, 2.0, 2.0), M.trainCeil, -(0.95 + IX) / 2, 1.21, -0.06, 0, Math.PI);
  addMesh(quad(IX - 0.95, 2.42, 2.0, 2.0), M.trainCeil, (0.95 + IX) / 2, 1.21, -0.06, 0, Math.PI);
  addMesh(quad(1.9, 0.37, 1.0, 1.0), M.trainCeil, 0, 2.235, -0.06, 0, Math.PI);
  // interior door frame trim
  addMesh(new THREE.BoxGeometry(0.1, 2.1, 0.12), M.metalDark, -0.98, 1.05, -0.05);
  addMesh(new THREE.BoxGeometry(0.1, 2.1, 0.12), M.metalDark, 0.98, 1.05, -0.05);
  // side windows (interior, back wall)
  addMesh(new THREE.PlaneGeometry(2.2, 0.95), M.trainGlass, -2.1, 1.72, -2.92);
  addMesh(new THREE.PlaneGeometry(2.2, 0.95), M.trainGlass, 2.1, 1.72, -2.92);
  // interior ads above windows / front wall
  const adMat = new THREE.MeshStandardMaterial({ map: bank.single.poster_train, roughness: 0.5, emissive: 0x222222 });
  addMesh(new THREE.PlaneGeometry(2.0, 0.52), adMat, -2.1, 0.92, -2.92);
  addMesh(new THREE.PlaneGeometry(2.0, 0.52), adMat, 2.1, 0.92, -2.92);
  addMesh(new THREE.PlaneGeometry(1.5, 0.3), new THREE.MeshStandardMaterial({ map: bank.single.poster_lasttrain, roughness: 0.5 }), 0, 2.26, -0.07, 0, Math.PI);
  // benches: back wall long seat + front wall side seats
  const seatMat = M.seat;
  const mkSeat = (w, d, x, z, ry = 0) => {
    addMesh(boxGeo(w, 0.12, d, 1.0), seatMat, x, 0.46, z);
    addMesh(boxGeo(w, 0.55, 0.08, 1.0), seatMat, x, 0.78, z + (ry === 0 ? -d / 2 : d / 2) * 0 + (ry === 0 ? -0.2 : 0.2));
    addMesh(boxGeo(w, 0.4, d * 0.85, 1.0), M.metalDark, x, 0.2, z);
  };
  mkSeat(6.6, 0.55, 0, -2.55); // back wall seat
  mkSeat(2.5, 0.55, -2.45, -0.48);
  mkSeat(2.5, 0.55, 2.45, -0.48);
  // poles & straps
  const poleMat = M.metal;
  for (const px of [-1.25, 1.25, -3.2, 3.2]) {
    addMesh(new THREE.CylinderGeometry(0.028, 0.028, 2.4, 8), poleMat, px, 1.21, -0.72);
  }
  addMesh(new THREE.CylinderGeometry(0.025, 0.025, 7.2, 8), poleMat, 0, 2.22, -1.55, 0, 0, Math.PI / 2);
  const strapMat = new THREE.MeshStandardMaterial({ color: 0xe6e2d2, roughness: 0.7 });
  for (let i = 0; i < 8; i++) {
    const sx = -3.15 + i * 0.9;
    addMesh(new THREE.TorusGeometry(0.075, 0.014, 6, 12), strapMat, sx, 2.02, -1.55, 0, 0, 0);
  }
  // interior ceiling light strips (emissive)
  const stripMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff2d8, emissiveIntensity: 2.2, roughness: 0.4 });
  addMesh(new THREE.BoxGeometry(1.6, 0.04, 0.22), stripMat, -1.6, 2.39, -1.5);
  addMesh(new THREE.BoxGeometry(1.6, 0.04, 0.22), stripMat, 1.6, 2.39, -1.5);
  world.lamps.push({ mat: stripMat, light: null, baseEmissive: 2.2, group: 'train', name: 'trainStrip' });

  // colliders: solid train shell parts + interior limits
  addCollider(-L / 2, -1.0, 0, 3.4, -0.25, 0.1, 'train'); // front wall left of door
  addCollider(1.0, L / 2, 0, 3.4, -0.25, 0.1, 'train');   // front wall right of door
  addCollider(-L / 2 - 0.2, -L / 2 + 0.1, 0, 3.4, -3.2, 0.1, 'train');
  addCollider(L / 2 - 0.1, L / 2 + 0.2, 0, 3.4, -3.2, 0.1, 'train');
  // interior partition walls (block going beyond center car)
  addCollider(-4.15, -3.7, 0, 2.6, -3.0, 0.0, 'trainInner');
  addCollider(3.7, 4.15, 0, 2.6, -3.0, 0.0, 'trainInner');
  // interior benches
  addCollider(-3.4, 3.4, 0, 0.6, -2.9, -2.25, 'bench');
  addCollider(-3.7, -1.2, 0, 0.6, -0.8, -0.2, 'bench');
  addCollider(1.2, 3.7, 0, 0.6, -0.8, -0.2, 'bench');
}

function buildStairs(scene, M, world, addMesh, addCollider, quad, boxGeo, cx) {
  const W = 7.5, z0 = 8, z1 = 16, steps = 30;
  const rise = 5 / steps, run = 8 / steps;
  const stepMat = M.concrete;
  const noseMat = M.yellowLine;
  for (let i = 0; i < steps; i++) {
    const h = (i + 1) * rise;
    const zc = z0 + (i + 0.5) * run;
    addMesh(boxGeo(W, h, run + 0.01, 1.4), stepMat, cx, h / 2, zc);
    addMesh(new THREE.BoxGeometry(W - 0.1, 0.03, 0.06), noseMat, cx, h + 0.016, zc - run / 2 + 0.03);
  }
  // side walls of stair shaft
  const H = 10.2;
  addMesh(quad(8, H, 2.4, 2.4), M.wallWhite, cx - W / 2, H / 2, 12, 0, Math.PI / 2);
  addMesh(quad(8, H, 2.4, 2.4), M.wallWhite, cx + W / 2, H / 2, 12, 0, -Math.PI / 2);
  addCollider(cx - W / 2 - 0.35, cx - W / 2, 0, H, z0, z1);
  addCollider(cx + W / 2, cx + W / 2 + 0.35, 0, H, z0, z1);
  // handrail pipes
  addMesh(new THREE.CylinderGeometry(0.035, 0.035, 9.6, 8), M.metal, cx - W / 2 + 0.15, 3.45, 12, 0, 0, 0).rotation.x = Math.atan2(5, 8);
  addMesh(new THREE.CylinderGeometry(0.035, 0.035, 9.6, 8), M.metal, cx + W / 2 - 0.15, 3.45, 12, 0, 0, 0).rotation.x = Math.atan2(5, 8);
  // low step-edge wall lights (emissive small bars)
  const stripMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff0c8, emissiveIntensity: 1.1, roughness: 0.5 });
  for (const zz of [10, 14]) {
    addMesh(new THREE.BoxGeometry(0.12, 0.06, 0.9), stripMat, cx - W / 2 + 0.08, ((zz - z0) / 8 * 5) + 1.6, zz);
  }
}

function buildSafeBooth(scene, M, bank, world, addMesh, addCollider, quad, boxGeo) {
  const x0 = -5, x1 = 5, z0 = 18, z1 = 24, fy = 5, H = 3.2, top = fy + H;
  // interior floor mat
  addMesh(quad(9.6, 5.6, 1.2, 1.2), new THREE.MeshStandardMaterial({ color: 0x2b3c44, roughness: 0.9 }), 0, fy + 0.015, 21, -Math.PI / 2);
  addMesh(quad(1.9, 0.3, 0.3, 0.3), new THREE.MeshStandardMaterial({ color: 0x35c97a, emissive: 0x1f8a4c, emissiveIntensity: 0.8, roughness: 0.6 }), 0, fy + 0.02, 23.82, -Math.PI / 2);
  // glass walls: front Z=24 with door opening X -1..1
  addMesh(quad(4, 3.0, 2, 2), M.glass, -3, fy + 1.55, z1 - 0.04, 0, 0);
  addMesh(quad(4, 3.0, 2, 2), M.glass, 3, fy + 1.55, z1 - 0.04, 0, 0);
  addMesh(quad(2, 0.8, 1, 1), M.glass, 0, top - 0.35, z1 - 0.04);
  // sides glass
  addMesh(quad(5.9, 3.0, 2, 2), M.glass, x0 + 0.04, fy + 1.55, 21, 0, Math.PI / 2);
  addMesh(quad(5.9, 3.0, 2, 2), M.glass, x1 - 0.04, fy + 1.55, 21, 0, -Math.PI / 2);
  // roof & back wall
  addMesh(boxGeo(10.5, 0.28, 6.5, 1.0), M.metalDark, 0, top + 0.14, 21);
  addMesh(quad(10.2, 0.25, 1, 1), new THREE.MeshStandardMaterial({ color: 0x25282c, roughness: 0.8 }), 0, top - 0.01, 21, Math.PI / 2);
  addMesh(quad(10, 3.2, 2, 2), M.white, 0, fy + 1.6, z0 + 0.06, 0, 0);
  // metal frames
  const fr = M.frame;
  const bar = (w, h, d, x, y, z) => addMesh(new THREE.BoxGeometry(w, h, d), fr, x, y, z);
  bar(0.1, 3.2, 0.12, x0, fy + 1.6, z1); bar(0.1, 3.2, 0.12, x1, fy + 1.6, z1);
  bar(0.1, 3.2, 0.12, -1, fy + 1.6, z1); bar(0.1, 3.2, 0.12, 1, fy + 1.6, z1);
  bar(10.2, 0.12, 0.14, 0, top, z1); bar(10.2, 0.1, 0.12, 0, fy + 3.05, z1);
  bar(2.1, 0.1, 0.14, 0, fy + 2.45, z1);
  bar(0.12, 3.2, 0.1, x0, fy + 1.6, 21); bar(0.12, 3.2, 0.1, x1, fy + 1.6, 21);
  bar(0.12, 3.2, 6.1, x0, fy + 1.6, 21); bar(0.12, 3.2, 6.1, x1, fy + 1.6, 21);
  // colliders (glass + back + roof)
  addCollider(x0 - 0.15, -1, fy, top + 0.3, z1 - 0.22, z1 + 0.12, 'boothGlass');
  addCollider(1, x1 + 0.15, fy, top + 0.3, z1 - 0.22, z1 + 0.12, 'boothGlass');
  addCollider(x0 - 0.15, x0 + 0.12, fy, top + 0.3, z0, z1, 'boothGlass');
  addCollider(x1 - 0.12, x1 + 0.15, fy, top + 0.3, z0, z1, 'boothGlass');
  addCollider(x0, x1, fy, top + 0.3, z0 - 0.1, z0 + 0.18, 'boothGlass');

  // interior: counter + monitors + chair + shelf
  addMesh(boxGeo(6.4, 0.95, 0.68, 1.2), M.metal, 0, fy + 0.475, z0 + 0.75);
  addMesh(boxGeo(6.6, 0.06, 0.8, 1.2), M.white, 0, fy + 0.98, z0 + 0.75);
  addCollider(-3.2, 3.2, fy, fy + 1.0, z0 + 0.4, z0 + 1.1, 'counter');
  // monitors on back wall
  const cctv = makeCanvasTexture(512, 256, (ctx, w, h) => {
    ctx.fillStyle = '#04121c'; ctx.fillRect(0, 0, w, h);
    for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) {
      const x = 14 + c * 123, y = 18 + r * 112;
      ctx.fillStyle = ['#123', '#231', '#122', '#212'][r * 4 + c]; ctx.fillRect(x, y, 110, 90);
      ctx.strokeStyle = '#3fe0ff'; ctx.lineWidth = 2; ctx.strokeRect(x, y, 110, 90);
      ctx.fillStyle = 'rgba(80,220,255,0.5)';
      for (let i = 0; i < 6; i++) ctx.fillRect(x + 8, y + 12 + i * 13, 30 + ((i * 37 + c * 11) % 60), 3);
      ctx.fillStyle = '#ff5050'; ctx.beginPath(); ctx.arc(x + 98, y + 12, 4, 0, 6.3); ctx.fill();
    }
  });
  const monMat = new THREE.MeshBasicMaterial({ map: cctv, toneMapped: false });
  for (let i = 0; i < 3; i++) {
    addMesh(new THREE.BoxGeometry(1.16, 0.66, 0.06), M.frame, -2.0 + i * 2.0, fy + 2.05, z0 + 0.14);
    addMesh(new THREE.PlaneGeometry(1.08, 0.58), monMat, -2.0 + i * 2.0, fy + 2.05, z0 + 0.18);
  }
  // safe sign above back wall inside & outside
  const safeTex = makeCanvasTexture(512, 128, (ctx, w, h) => {
    ctx.fillStyle = '#052a14'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#3dff8a'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#3dff8a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `900 52px ${FONT}`; ctx.fillText('안전구역  SAFE ZONE', w / 2, 48);
    ctx.font = `600 26px ${FONT}`; ctx.fillStyle = '#c8ffd8'; ctx.fillText('괴물이 들어올 수 없습니다', w / 2, 96);
  });
  const safeMat = new THREE.MeshBasicMaterial({ map: safeTex, toneMapped: false });
  addMesh(new THREE.PlaneGeometry(3.4, 0.85), safeMat, 0, fy + 1.55, z1 - 0.08);
  addMesh(new THREE.PlaneGeometry(3.4, 0.85), safeMat, 0, fy + 3.55, z1 + 0.14);
  // green emergency box on roof front
  addMesh(new THREE.BoxGeometry(0.5, 0.22, 0.2), new THREE.MeshStandardMaterial({ color: 0x2ecc71, emissive: 0x25b862, emissiveIntensity: 1.4 }), 0, top + 0.34, z1 - 0.12);
  // chair
  addMesh(new THREE.BoxGeometry(0.55, 0.1, 0.55), M.frame, 0.8, fy + 0.5, 22.2);
  addMesh(new THREE.BoxGeometry(0.55, 0.6, 0.08), M.frame, 0.8, fy + 0.8, 22.48);
  addMesh(new THREE.CylinderGeometry(0.05, 0.05, 0.45, 8), M.metal, 0.8, fy + 0.25, 22.2);
}

function buildRestroom(scene, M, bank, world, addMesh, addCollider, quad, boxGeo, makeCanvasTexture) {
  const x0 = -29.9, x1 = -21.1, z0 = 30.1, z1 = 43.0, fy = 5, H = 3.0, top = fy + H;
  // floor overlay
  addMesh(quad(8.8, 12.9, 1.4, 1.4), M.restroomTile, -25.5, fy + 0.02, 36.55, -Math.PI / 2);
  // partition boxes: east wall X=-21.1 with door opening Z 34..37
  const pMat = M.wallWhite;
  addMesh(boxGeo(0.22, H, 4.0, 1.9), pMat, -21.1, fy + H / 2, 32.0);   // Z 30..34
  addMesh(boxGeo(0.22, H, 6.0, 1.9), pMat, -21.1, fy + H / 2, 40.0);   // Z 37..43
  addMesh(boxGeo(0.22, 0.7, 3.0, 1.9), pMat, -21.1, top - 0.35, 35.5);  // header over door
  addMesh(boxGeo(8.9, H, 0.22, 1.9), pMat, -25.55, fy + H / 2, 30.1);  // north partition
  // ceiling
  addMesh(quad(8.9, 13.0, 2.0, 2.0), M.ceiling, -25.5, top, 36.55, Math.PI / 2);
  // colliders
  addCollider(-21.3, -20.9, fy, top, 30.0, 34.0, 'restroom');
  addCollider(-21.3, -20.9, fy, top, 37.0, 43.0, 'restroom');
  addCollider(-21.3, -20.9, top - 0.7, top, 34.0, 37.0, 'restroom');
  addCollider(-30.0, -21.0, fy, top, 29.99, 30.22, 'restroom');
  // door frame
  addMesh(new THREE.BoxGeometry(0.14, 2.3, 0.12), M.frame, -21.1, fy + 1.15, 34.0);
  addMesh(new THREE.BoxGeometry(0.14, 2.3, 0.12), M.frame, -21.1, fy + 1.15, 37.0);
  addMesh(new THREE.BoxGeometry(0.14, 0.12, 3.1), M.frame, -21.1, fy + 2.3, 35.5);
  // sign above restroom door (east face X=-20.98)
  const rTex = makeCanvasTexture(512, 140, (ctx, w, h) => {
    ctx.fillStyle = '#0e1a2c'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#4aa3ff'; ctx.fillRect(0, 0, 170, h); ctx.fillStyle = '#ff5c7a'; ctx.fillRect(w - 170, 0, 170, h);
    ctx.fillStyle = '#fff'; ctx.font = `900 66px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('🚹', 85, 74); ctx.fillText('🚺', w - 85, 74);
    ctx.font = `900 46px ${FONT}`; ctx.fillText('화장실 お手洗い', w / 2, 48);
    ctx.font = `600 28px ${FONT}`; ctx.fillText('RESTROOM / WC', w / 2, 98);
  });
  addMesh(new THREE.PlaneGeometry(2.4, 0.66), new THREE.MeshBasicMaterial({ map: rTex, toneMapped: false }), -20.96, fy + 2.75, 35.5, 0, Math.PI / 2);

  // sink counter along west wall (X=-29.9)
  addMesh(boxGeo(0.75, 0.82, 6.2, 1.2), M.metal, -29.5, fy + 0.41, 36.5);
  addMesh(boxGeo(0.85, 0.07, 6.4, 1.2), M.metal, -29.5, fy + 0.85, 36.5);
  addCollider(-29.95, -29.05, fy, fy + 0.95, 33.3, 39.7, 'sink');
  for (const sz of [34.4, 36.5, 38.6]) {
    addMesh(new THREE.BoxGeometry(0.46, 0.14, 0.52), M.ceramic, -29.45, fy + 0.94, sz);
    addMesh(new THREE.BoxGeometry(0.36, 0.05, 0.4), M.dark, -29.45, fy + 1.01, sz);
    // faucet
    addMesh(new THREE.CylinderGeometry(0.025, 0.025, 0.26, 8), M.metal, -29.78, fy + 1.1, sz);
    addMesh(new THREE.BoxGeometry(0.2, 0.035, 0.035), M.metal, -29.68, fy + 1.22, sz);
  }
  // ---- REAL-TIME MIRROR (Reflector) on west wall ----
  const mirrorW = 5.4, mirrorH = 1.35;
  const mirror = new Reflector(new THREE.PlaneGeometry(mirrorW, mirrorH), {
    clipBias: 0.003, textureWidth: 512, textureHeight: 384, color: 0x8f9891,
  });
  mirror.position.set(-29.83, fy + 1.62, 36.5);
  mirror.rotation.y = Math.PI / 2;
  scene.add(mirror);
  world.mirror = mirror;
  // mirror frame
  addMesh(new THREE.BoxGeometry(0.08, mirrorH + 0.16, mirrorW + 0.16), M.frame, -29.88, fy + 1.62, 36.5);
  addMesh(new THREE.BoxGeometry(0.06, 0.12, mirrorW + 0.3), M.metal, -29.82, fy + 1.62 + mirrorH / 2 + 0.08, 36.5);
  // light bar over mirror (emissive, flickers)
  const barMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xdff6ff, emissiveIntensity: 1.6, roughness: 0.5 });
  addMesh(new THREE.BoxGeometry(0.1, 0.08, mirrorW), barMat, -29.75, fy + 2.52, 36.5);
  world.lamps.push({ mat: barMat, light: null, baseEmissive: 1.6, group: 'restroom', name: 'mirrorBar', flickerProne: true });

  // toilet stalls along south side (Z 41.5..43) — decorative partitions
  for (const sx of [-28.6, -26.6, -24.6, -22.6]) {
    addMesh(boxGeo(0.08, 2.0, 1.5, 1.2), M.shutter, sx, fy + 1.0, 42.2);
  }
  addMesh(boxGeo(6.4, 2.0, 0.08, 1.2), M.shutter, -25.6, fy + 1.0, 41.45);
  addCollider(-28.9, -22.3, fy, fy + 2.0, 41.4, 43.0, 'stall');
  // floor stains / puddle
  addMesh(new THREE.PlaneGeometry(2.2, 1.5), new THREE.MeshStandardMaterial({ color: 0x1a1f1c, roughness: 0.15, metalness: 0.3, transparent: true, opacity: 0.55 }), -24.2, fy + 0.035, 37.6, -Math.PI / 2);
  // world lamp for restroom (fixture added in buildLights)
}

function buildExit(scene, M, world, d, addMesh, addCollider, quad, boxGeo) {
  const fy = 5, H = 3.4, CH = H + fy; // corridor ceiling at 8.4
  const cx = d.axis === 'z' ? d.c : (d.dir < 0 ? -30 : 30);
  const cz = d.axis === 'z' ? 44 : d.c;
  const out = d.dir; // direction outward from concourse
  const len = 8;
  // helper to convert (u = across, w = distance outward) to world
  const P = (u, w, y) => {
    if (d.axis === 'z') return [d.c + u, y, 44 + out * w];
    return [(d.dir < 0 ? -30 : 30) + out * w, y, d.c + u];
  };
  // corridor floor, ceiling, side walls
  if (d.axis === 'z') {
    addMesh(quad(4.4, len, 1.6, 1.6), M.concrete, d.c, fy + 0.01, 44 + out * len / 2, -Math.PI / 2);
    addMesh(quad(4.4, len, 1.6, 1.6), M.concreteDark, d.c, CH, 44 + out * len / 2, Math.PI / 2);
    for (const s of [-2.2, 2.2]) {
      addMesh(quad(len, H, 1.8, 1.8), M.concrete, d.c + s, fy + H / 2, 44 + out * len / 2, 0, s < 0 ? Math.PI / 2 : -Math.PI / 2);
      addCollider(d.c + s - 0.25, d.c + s + 0.25, fy, CH + 2, Math.min(44, 44 + out * len), Math.max(44, 44 + out * len), 'exitWall');
    }
  } else {
    addMesh(quad(len, 4.4, 1.6, 1.6), M.concrete, (d.dir < 0 ? -30 : 30) + out * len / 2, fy + 0.01, d.c, -Math.PI / 2);
    addMesh(quad(len, 4.4, 1.6, 1.6), M.concreteDark, (d.dir < 0 ? -30 : 30) + out * len / 2, CH, d.c, Math.PI / 2);
    const xBase = d.dir < 0 ? -30 : 30;
    for (const s of [-2.2, 2.2]) {
      addMesh(quad(len, H, 1.8, 1.8), M.concrete, xBase + out * len / 2, fy + H / 2, d.c + s, 0, s < 0 ? 0 : Math.PI);
      addCollider(Math.min(xBase, xBase + out * len), Math.max(xBase, xBase + out * len), fy, CH + 2, d.c + s - 0.25, d.c + s + 0.25, 'exitWall');
    }
  }
  // header above opening on concourse side (from CH to ceiling 10.2)
  if (d.axis === 'z') {
    addMesh(quad(4.0, 10.2 - CH, 2, 2), M.wallWhite, d.c, (CH + 10.2) / 2, 43.9, 0, Math.PI);
  } else {
    const wx = d.dir < 0 ? -29.9 : 29.9;
    addMesh(quad(4.0, 10.2 - CH, 2, 2), M.concrete, wx, (CH + 10.2) / 2, d.c, 0, d.dir < 0 ? Math.PI / 2 : -Math.PI / 2);
  }
  // stairs inside corridor rising upward away from concourse (visual)
  const steps = 22, rise = 5.0 / steps, run = 7.0 / steps;
  for (let i = 0; i < steps; i++) {
    const w = 1.0 + (i + 0.5) * run;
    const h = fy + (i + 1) * rise;
    const [px, , pz] = P(0, w, 0);
    addMesh(boxGeo(4.1, 0.2, run + 0.02, 1.4), M.concrete, px, h - 0.1, pz, 0, d.axis === 'x' ? Math.PI / 2 : 0);
  }
  // bright "outside" glow at top of stairs
  {
    const [px, , pz] = P(0, 7.6, CH - 0.2);
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xfff3d6, toneMapped: false, side: THREE.DoubleSide });
    const pl = addMesh(new THREE.PlaneGeometry(4.0, 2.6), glowMat, px, fy + 4.2, pz, 0, d.axis === 'z' ? Math.PI : (d.dir < 0 ? Math.PI / 2 : -Math.PI / 2));
    pl.material.color.setHex(0xfff3d6);
  }
  // stopper collider near stairs base (after trigger)
  {
    if (d.axis === 'z') addCollider(d.c - 2.2, d.c + 2.2, fy, CH + 2, 44 + out * 5.2, 44 + out * 5.6, 'exitStop');
    else addCollider((d.dir < 0 ? -30 : 30) + out * 5.2, (d.dir < 0 ? -30 : 30) + out * 5.6, fy, CH + 2, d.c - 2.2, d.c + 2.2, 'exitStop');
  }
  // gate portal frame at opening
  const frameMat = M.metalDark;
  const topY = CH - 0.25;
  if (d.axis === 'z') {
    for (const s of [-1.85, 1.85]) addMesh(new THREE.BoxGeometry(0.35, H, 0.4), frameMat, d.c + s, fy + H / 2, 44.0);
    addMesh(new THREE.BoxGeometry(4.05, 0.3, 0.4), frameMat, d.c, CH - 0.15, 44.0);
  } else {
    const wx = d.dir < 0 ? -30 : 30;
    for (const s of [-1.85, 1.85]) addMesh(new THREE.BoxGeometry(0.4, H, 0.35), frameMat, wx, fy + H / 2, d.c + s);
    addMesh(new THREE.BoxGeometry(0.4, 0.3, 4.05), frameMat, wx, CH - 0.15, d.c);
  }
  // big exit sign above opening on concourse side
  const texGreen = exitSignTex(d.id, 'green');
  const texRed = exitSignTex(d.id, 'red');
  const signMat = new THREE.MeshBasicMaterial({ map: texGreen, toneMapped: false });
  const signW = 3.4, signH = 1.06;
  const signY = CH + 0.62;
  if (d.axis === 'z') {
    addMesh(new THREE.BoxGeometry(signW + 0.12, signH + 0.12, 0.12), M.frame, d.c, signY, 43.86);
    addMesh(new THREE.PlaneGeometry(signW, signH), signMat, d.c, signY, 43.78, 0, Math.PI);
  } else {
    const wx = d.dir < 0 ? -29.86 : 29.86;
    addMesh(new THREE.BoxGeometry(0.12, signH + 0.12, signW + 0.12), M.frame, wx, signY, d.c);
    addMesh(new THREE.PlaneGeometry(signW, signH), signMat, d.dir < 0 ? wx + 0.08 : wx - 0.08, signY, d.c, 0, d.dir < 0 ? Math.PI / 2 : -Math.PI / 2);
  }
  // corridor lamp (emissive, turns red when blocked)
  const lampMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xc8ffd8, emissiveIntensity: 1.7, roughness: 0.5 });
  {
    const [px, , pz] = P(0, 2.2, 0);
    addMesh(new THREE.BoxGeometry(d.axis === 'z' ? 1.6 : 0.22, 0.08, d.axis === 'z' ? 0.22 : 1.6), lampMat, px, CH - 0.08, pz);
  }
  // trigger zone
  let trigger;
  if (d.axis === 'z') trigger = { minX: d.c - 1.75, maxX: d.c + 1.75, minZ: Math.min(44.55, 44 + out * 1.3), maxZ: Math.max(44.55, 44 + out * 1.3) };
  else trigger = { minX: Math.min((d.dir < 0 ? -30 : 30) + out * 0.55, (d.dir < 0 ? -30 : 30) + out * 1.4), maxX: Math.max((d.dir < 0 ? -30 : 30) + out * 0.55, (d.dir < 0 ? -30 : 30) + out * 1.3), minZ: d.c - 1.75, maxZ: d.c + 1.75 };
  return {
    id: d.id, axis: d.axis, dir: d.dir, c: d.c,
    cx: d.axis === 'z' ? d.c : (d.dir < 0 ? -30 : 30),
    cz: d.axis === 'z' ? 44 : d.c,
    guard: d.guard, trigger,
    signMat, texGreen, texRed, lampMat, lampBaseEmissive: 1.7,
    hasMonster: false, blocked: false, discovered: false,
  };
}

function buildVending(scene, M, bank, v, addMesh, addCollider, boxGeo) {
  const g = new THREE.Group();
  g.position.set(v.x, v.y, v.z); g.rotation.y = v.ry;
  scene.add(g);
  const red = v.variant === 'red';
  const bodyMat = new THREE.MeshStandardMaterial({
    map: bank.tex.metal_plate.diff, normalMap: bank.tex.metal_plate.nor, roughnessMap: bank.tex.metal_plate.rough,
    color: red ? 0x9e2a22 : 0x1f4a9e, metalness: 0.55, roughness: 0.45,
  });
  const body = new THREE.Mesh(boxGeo(1.05, 1.85, 0.72, 1.0), bodyMat);
  body.position.set(0, 0.925, 0); g.add(body);
  // front photo panel (emissive showcase)
  const frontTex = bank.single[red ? 'vending_red' : 'vending_blue'];
  const frontMat = new THREE.MeshStandardMaterial({
    map: frontTex, emissiveMap: frontTex, emissive: 0xffffff, emissiveIntensity: 0.42, roughness: 0.35, metalness: 0.08,
  });
  const front = new THREE.Mesh(new THREE.PlaneGeometry(1.01, 1.77), frontMat);
  front.position.set(0, 0.93, 0.362); g.add(front);
  // bezel
  const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.09, 1.9, 0.05), new THREE.MeshStandardMaterial({ color: 0x1a1c20, roughness: 0.4, metalness: 0.6 }));
  bezel.position.set(0, 0.93, 0.335); g.add(bezel);
  // top light
  const topMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: red ? 0xffd9c8 : 0xc8e0ff, emissiveIntensity: 2.2 });
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.06, 0.08), topMat);
  top.position.set(0, 1.86, 0.36); g.add(top);
  // glow sprite
  const glowMat = new THREE.SpriteMaterial({
    map: glowTex(red ? 'rgba(255,190,150,0.55)' : 'rgba(150,200,255,0.55)'),
    blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.55,
  });
  const glow = new THREE.Sprite(glowMat);
  glow.scale.set(2.6, 2.9, 1); glow.position.set(0, 1.05, 0.55); g.add(glow);
  // dispenser tray + flap
  const tray = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.05, 0.16), M.metalDark);
  tray.position.set(0, 0.2, 0.42); g.add(tray);
  const flap = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.2, 0.05), new THREE.MeshStandardMaterial({ color: 0x0d0f12, roughness: 0.6 }));
  flap.position.set(0, 0.33, 0.39); g.add(flap);
  // can (hidden until dispensed)
  const canMat = new THREE.MeshStandardMaterial({ color: red ? 0xe84030 : 0x30a0e8, emissive: red ? 0x5a1008 : 0x0a3258, emissiveIntensity: 0.6, metalness: 0.6, roughness: 0.3 });
  const can = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.12, 10), canMat);
  can.position.set(0, 0.26, 0.43); can.visible = false; g.add(can);

  // collider (world AABB)
  const isRot = Math.abs(Math.sin(v.ry)) > 0.5;
  const hw = isRot ? 0.40 : 0.56, hd = isRot ? 0.56 : 0.40;
  addCollider(v.x - hw, v.x + hw, v.y, v.y + 1.9, v.z - hd, v.z + hd, 'vending');

  // front interaction world position
  const fx = Math.sin(v.ry), fz = Math.cos(v.ry);
  return {
    x: v.x, z: v.z, y: v.y, ry: v.ry,
    frontX: v.x + fx * 0.62, frontZ: v.z + fz * 0.62,
    frontDirX: fx, frontDirZ: fz,
    group: g, frontMat, glowMat, glow, can, topMat,
    cooldownUntil: 0, canTimer: 0, dispenseAnim: 0, variant: v.variant,
  };
}

function buildLights(scene, M, world, addMesh) {
  // ambient
  world.hemi = new THREE.HemisphereLight(0x93a6ba, 0x16181c, 0.36);
  scene.add(world.hemi);
  world.ambient = new THREE.AmbientLight(0x404a56, 0.32);
  scene.add(world.ambient);

  const fixtureMatBase = (emissiveColor) => new THREE.MeshStandardMaterial({
    color: 0xffffff, emissive: emissiveColor, emissiveIntensity: 2.4, roughness: 0.4, metalness: 0.1,
  });
  const housingMat = M.metalDark;

  const addFixture = (x, y, z, len = 1.9, group = 'concourse', lightCfg = null, rotY = 0, emissiveColor = 0xfff1d6) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rotY; scene.add(g);
    const housing = new THREE.Mesh(new THREE.BoxGeometry(len + 0.15, 0.08, 0.36), housingMat);
    housing.position.y = 0.03; g.add(housing);
    const mat = fixtureMatBase(emissiveColor);
    const tube = new THREE.Mesh(new THREE.BoxGeometry(len, 0.05, 0.28), mat);
    tube.position.y = -0.03; g.add(tube);
    let light = null;
    if (lightCfg) {
      light = new THREE.PointLight(lightCfg.color || 0xfff0d8, lightCfg.intensity, lightCfg.distance || 22, 2);
      light.position.set(x, y - 0.25, z);
      scene.add(light);
    }
    world.lamps.push({
      mat, light, baseIntensity: lightCfg ? lightCfg.intensity : 0, baseEmissive: 2.4,
      group, name: `${group}@${x},${z}`, flicker: 0, flickerProne: lightCfg ? !!lightCfg.prone : false,
    });
    return { mat, light };
  };

  // Platform fixtures
  for (const lx of [-26, -15.5, -5.2, 5.2, 15.5, 26]) {
    const hasLight = lx === -15.5 || lx === 5.2 || lx === 26;
    addFixture(lx, 4.82, 4, 2.2, 'platform', hasLight ? { intensity: 26, distance: 20, color: 0xfff0d8 } : null);
  }
  // Concourse fixtures: 3 rows x 5 cols
  for (const cz of [21, 30, 39]) {
    for (const cx of [-24, -12, 0, 12, 24]) {
      const lit = (cx === -24 && cz !== 30) || (cx === 0 && cz !== 30) || (cx === 24 && cz !== 30) || (cx === -12 && cz === 30) || (cx === 12 && cz === 30);
      addFixture(cx, 10.02, cz, 2.4, 'concourse', lit ? { intensity: 34, distance: 25, color: 0xfff0d8 } : null);
    }
  }
  // Restroom fixture
  addFixture(-25.5, 7.84, 36.5, 1.6, 'restroom', { intensity: 16, distance: 11, color: 0xdcf2ff, prone: true }, Math.PI / 2, 0xe2f5ff);
  // Stair fixtures
  for (const sx of [-23.75, 23.75]) {
    addFixture(sx, 8.9, 11.5, 1.8, 'stair', { intensity: 12, distance: 15, color: 0xffedcf }, 0);
  }
  // Safe booth interior fixture
  addFixture(0, 8.08, 21, 1.4, 'booth', { intensity: 13, distance: 8.5, color: 0xffe6b8 }, 0, 0xfff0d0);
  // dark box lamp above booth outside
  const bMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x35c97a, emissiveIntensity: 1.6, roughness: 0.5 });
  addMesh(new THREE.BoxGeometry(0.3, 0.8, 0.3), bMat, 0, 8.75, 24.35);
  world.lamps.push({ mat: bMat, light: null, baseIntensity: 0, baseEmissive: 1.6, group: 'booth', name: 'boothLamp' });

  // Train interior light
  const trainLight = new THREE.PointLight(0xfff1d8, 6.5, 7, 2);
  trainLight.position.set(0, 2.15, -1.5);
  scene.add(trainLight);
  world.trainLight = trainLight;

  // Camera flashlight + fill (added to camera in main)
  world.lightGroupCounts = { platform: 3, concourse: 6, restroom: 1, stair: 2, booth: 1, train: 1 };
}

function buildProps(scene, M, bank, world, addMesh, addCollider, quad, boxGeo, makeCanvasTexture, stationSignTex, dirSignTex, simpleSignTex, clockTex) {
  const basic = (tex) => new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, side: THREE.DoubleSide });

  // station name signs
  const stTex = stationSignTex();
  const stMat = basic(stTex);
  world.stationSignMat = stMat;
  // platform hanging sign
  addMesh(new THREE.PlaneGeometry(4.4, 0.95), stMat, -7.5, 3.95, 4.2);
  addMesh(new THREE.PlaneGeometry(4.4, 0.95), stMat, 7.5, 3.95, 4.2);
  for (const sx of [-7.5, 7.5]) {
    addMesh(new THREE.CylinderGeometry(0.02, 0.02, 1.0, 6), M.metalDark, sx - 1.6, 4.45, 4.2);
    addMesh(new THREE.CylinderGeometry(0.02, 0.02, 1.0, 6), M.metalDark, sx + 1.6, 4.45, 4.2);
  }
  // platform wall station sign
  addMesh(new THREE.PlaneGeometry(4.2, 0.9), stMat, 0, 4.15, 7.9, 0, Math.PI);
  // concourse station sign on north wall (east of booth) & wall near west
  addMesh(new THREE.PlaneGeometry(4.2, 0.9), stMat, 12, 8.55, 16.12);
  addMesh(new THREE.PlaneGeometry(4.2, 0.9), stMat, -16, 8.55, 16.12);

  // direction signs
  const d1 = basic(dirSignTex('← 1번 출구 · 2번 출구 ↓', '出口 1 / 出口 2  |  안전구역은 중앙'));
  addMesh(new THREE.PlaneGeometry(4.6, 0.68), d1, -9, 9.2, 30);
  const d2 = basic(dirSignTex('3번 출구 ↓ · 4번 출구 · 5번 출구 →', '出口 3 / 出口 4 / 出口 5  |  화장실 →'));
  addMesh(new THREE.PlaneGeometry(4.6, 0.68), d2, 9, 9.2, 30);
  for (const sx of [-9, 9]) {
    addMesh(new THREE.CylinderGeometry(0.018, 0.018, 1.0, 6), M.metalDark, sx - 1.8, 9.75, 30);
    addMesh(new THREE.CylinderGeometry(0.018, 0.018, 1.0, 6), M.metalDark, sx + 1.8, 9.75, 30);
  }
  // platform direction sign at stairs
  const d3 = basic(dirSignTex('대합실 CONCOURSE ↑  出口 1~5', '全出口は上の階'));
  addMesh(new THREE.PlaneGeometry(3.6, 0.55), d3, -23.75, 4.3, 7.9, 0, Math.PI);
  addMesh(new THREE.PlaneGeometry(3.6, 0.55), d3, 23.75, 4.3, 7.9, 0, Math.PI);

  // posters (framed lightboxes)
  const poster = (key, w, h, x, y, z, ry = 0, glow = 0.28) => {
    const tex = bank.single[key];
    const mat = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: glow, roughness: 0.45 });
    addMesh(new THREE.BoxGeometry(w + 0.12, h + 0.12, 0.07), M.frame, x, y, z, 0, ry);
    const dx = Math.sin(ry) * 0.045, dz = Math.cos(ry) * 0.045;
    addMesh(new THREE.PlaneGeometry(w, h), mat, x + dx, y, z + dz, 0, ry);
  };
  // platform wall posters (wall facing -Z => ry=π)
  poster('poster_platform', 1.7, 1.0, -15.5, 1.72, 7.92, Math.PI, 0.32);
  poster('poster_lasttrain', 1.5, 1.05, 15.5, 1.72, 7.92, Math.PI, 0.32);
  poster('poster_train', 1.6, 1.15, 3.0, 1.8, 7.93, Math.PI, 0.25);
  // concourse posters
  poster('poster_train', 1.9, 1.4, -22.5, 7.0, 43.9, Math.PI, 0.3);
  poster('poster_lasttrain', 1.8, 1.2, 22.5, 7.0, 43.9, Math.PI, 0.3);
  poster('poster_platform', 1.9, 1.1, -29.9, 7.0, 19.5, Math.PI / 2, 0.3);
  poster('poster_platform', 1.9, 1.1, 29.9, 7.0, 40.5, -Math.PI / 2, 0.3);
  poster('poster_train', 1.9, 1.4, 29.9, 7.0, 19.0, -Math.PI / 2, 0.3);

  // platform benches
  const bench = (x, z, ry = 0) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
    const seat = new THREE.Mesh(boxGeo(2.6, 0.1, 0.46, 1.0), M.seat); seat.position.y = 0.46; g.add(seat);
    const back = new THREE.Mesh(boxGeo(2.6, 0.5, 0.08, 1.0), M.seat); back.position.set(0, 0.8, -0.22); g.add(back);
    for (const lx of [-1.05, 1.05]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.44, 0.4), M.metalDark); leg.position.set(lx, 0.22, 0); g.add(leg);
    }
  };
  bench(-4.2, 7.5); bench(4.2, 7.5);
  addCollider(-5.6, -2.8, 0, 0.9, 7.15, 7.85, 'bench');
  addCollider(2.8, 5.6, 0, 0.9, 7.15, 7.85, 'bench');
  bench(-24, 42.6, Math.PI); bench(24, 42.6, Math.PI);
  addCollider(-25.4, -22.6, 5, 5.9, 42.3, 43.0, 'bench');
  addCollider(22.6, 25.4, 5, 5.9, 42.3, 43.0, 'bench');

  // trash bins
  for (const [bx, by, bz] of [[-9.3, 0, 7.55], [7.8, 0, 7.55], [-17.6, 5, 16.45], [12.6, 5, 16.45]]) {
    addMesh(new THREE.CylinderGeometry(0.24, 0.2, 0.78, 12), M.metal, bx, by + 0.39, bz);
    addMesh(new THREE.CylinderGeometry(0.26, 0.26, 0.06, 12), M.metalDark, bx, by + 0.8, bz);
    addCollider(bx - 0.28, bx + 0.28, by, by + 0.85, bz - 0.28, bz + 0.28, 'bin');
  }

  // station clock (hanging, double sided)
  const ck = clockTex();
  const ckMat = new THREE.MeshBasicMaterial({ map: ck, transparent: true, toneMapped: false, side: THREE.DoubleSide });
  addMesh(new THREE.CircleGeometry(0.42, 32), ckMat, 0, 9.35, 33.5);
  addMesh(new THREE.CylinderGeometry(0.012, 0.012, 0.8, 6), M.metalDark, 0, 9.85, 33.5);
  const ck2 = addMesh(new THREE.CircleGeometry(0.42, 32), ckMat, 0, 4.05, 6.0);
  addMesh(new THREE.CylinderGeometry(0.012, 0.012, 0.6, 6), M.metalDark, 0, 4.55, 6.0);

  // fire extinguisher boxes on walls
  for (const [fx, fy, fz, ry] of [[-19.4, 0.75, 7.88, Math.PI], [25.0, 5.75, 16.75, 0], [-29.85, 5.75, 40.5, Math.PI / 2]]) {
    addMesh(new THREE.BoxGeometry(0.7, 0.9, 0.2), M.redPaint, fx, fy, fz, 0, ry);
  }
  // security camera domes
  for (const [cx, cy, cz] of [[-12, 4.6, 2.2], [12, 4.6, 6.5], [-10, 9.9, 26], [10, 9.9, 38]]) {
    addMesh(new THREE.SphereGeometry(0.14, 10, 8), M.dark, cx, cy, cz);
    addMesh(new THREE.CylinderGeometry(0.06, 0.06, 0.1, 8), M.metalDark, cx, cy + 0.12, cz);
  }
}

function buildWaypoints(world) {
  const N = [
    // 0-5 platform
    [-25, 4], [-15, 4], [-5, 4], [5, 4], [15, 4], [25, 4],
    // 6-9 west stair, 10-13 east stair
    [-23.7, 6.5], [-23.7, 10.5], [-23.7, 14.5], [-23.7, 18.2],
    [23.7, 6.5], [23.7, 10.5], [23.7, 14.5], [23.7, 18.2],
    // 14-17 row z=19.5
    [-15, 19.5], [-8, 19.5], [8, 19.5], [15, 19.5],
    // 18-23 row z=26
    [-15, 26], [-8, 26], [0, 26.6], [8, 26], [15, 26], [25, 26],
    // 24-29 row z=31
    [-17, 31], [-8, 31], [0, 31], [8, 31], [15, 31], [25, 31],
    // 30-35 row z=37
    [-17, 37], [-8, 37], [0, 37.5], [8, 37], [15, 37], [25, 37],
    // 36-40 row z=41.3
    [-15, 41.3], [-8, 41.3], [0, 42.2], [8, 41.3], [15, 41.3],
    // 41 exit1 front, 42 exit5 front, 43 exit2, 44 exit3, 45 exit4
    [-23, 24.5], [27.2, 34], [-13, 41.9], [0, 43.0], [13, 41.9],
  ];
  const E = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [0, 6], [6, 7], [7, 8], [8, 9], [5, 10], [10, 11], [11, 12], [12, 13],
    [9, 14], [13, 17],
    [14, 15], [15, 16], [16, 17],
    [18, 19], [19, 20], [20, 21], [21, 22], [22, 23],
    [24, 25], [25, 26], [26, 27], [27, 28], [28, 29],
    [30, 31], [31, 32], [32, 33], [33, 34], [34, 35],
    [36, 37], [37, 38], [38, 39], [39, 40],
    [14, 18], [15, 19], [16, 21], [17, 22],
    [18, 24], [19, 25], [20, 26], [21, 27], [22, 28], [23, 29],
    [24, 30], [25, 31], [26, 32], [27, 33], [28, 34], [29, 35],
    [30, 36], [31, 37], [32, 38], [33, 39], [34, 40],
    [41, 18], [42, 29], [42, 35], [43, 36], [43, 37], [44, 38], [45, 40], [45, 39],
  ];
  world.waypoints = N.map(([x, z]) => ({ x, z }));
  world.graph = N.map(() => []);
  for (const [a, b] of E) { world.graph[a].push(b); world.graph[b].push(a); }
}

/* ------------------------------------------------------------------ */
/* physics helpers                                                     */
/* ------------------------------------------------------------------ */
export function floorY(world, x, z) {
  if (z < 8) {
    if (z < -0.1 && (x < -14.6 || x > 14.6)) return -1.15; // track pit (should be blocked)
    return 0;
  }
  if (z < 16) {
    if ((x >= -27.6 && x <= -19.9) || (x >= 19.9 && x <= 27.6)) {
      return Math.max(0, Math.min(5, ((z - 8) / 8) * 5));
    }
    return 0;
  }
  return 5;
}

export function insideSafeZone(world, x, z) {
  const s = world.safeZone;
  return x >= s.minX && x <= s.maxX && z >= s.minZ && z <= s.maxZ;
}

export function collideMove(world, pos, dx, dz, radius, height, feetY) {
  // axis-separated AABB resolution
  let nx = pos.x + dx;
  for (const c of world.colliders) {
    if (!c.enabled) continue;
    if (feetY + height <= c.minY + 0.05 || feetY + 0.35 >= c.maxY) continue;
    // only solid enough vertically (ignore curb-height if stepping)
    if (nx + radius > c.minX && nx - radius < c.maxX && pos.z + radius > c.minZ && pos.z - radius < c.maxZ) {
      if (dx > 0) nx = c.minX - radius; else if (dx < 0) nx = c.maxX + radius;
    }
  }
  pos.x = nx;
  let nz = pos.z + dz;
  for (const c of world.colliders) {
    if (!c.enabled) continue;
    if (feetY + height <= c.minY + 0.05 || feetY + 0.35 >= c.maxY) continue;
    if (pos.x + radius > c.minX && pos.x - radius < c.maxX && nz + radius > c.minZ && nz - radius < c.maxZ) {
      if (dz > 0) nz = c.minZ - radius; else if (dz < 0) nz = c.maxZ + radius;
    }
  }
  pos.z = nz;
}

export function hasLineOfSight(world, x1, y1, z1, x2, y2, z2) {
  const dx = x2 - x1, dy = y2 - y1, dz = z2 - z1;
  const dist = Math.hypot(dx, dz);
  const steps = Math.max(2, Math.ceil(dist / 0.8));
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const x = x1 + dx * t, y = y1 + dy * t, z = z1 + dz * t;
    for (const c of world.colliders) {
      if (!c.enabled) continue;
      if (c.tag === 'edge' || c.tag === 'vending' || c.tag === 'bench' || c.tag === 'bin' || c.tag === 'counter') continue;
      if (x > c.minX && x < c.maxX && y > c.minY && y < c.maxY && z > c.minZ && z < c.maxZ) return false;
    }
  }
  return true;
}
