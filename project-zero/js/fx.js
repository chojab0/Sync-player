import * as THREE from '../vendor/three.module.min.js';
import { makeSparkTexture, makeDecalTexture, rand } from './utils.js';

export class FxManager {
  constructor(scene) {
    this.scene = scene;
    this.sparkTex = makeSparkTexture();
    this.decalTex = makeDecalTexture();

    // --- sparks pool ---
    this.sparkBursts = [];
    for (let i = 0; i < 22; i++) {
      const count = 12;
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
      const mat = new THREE.PointsMaterial({
        map: this.sparkTex, size: 0.085, transparent: true, opacity: 1,
        depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffc47a, sizeAttenuation: true
      });
      const pts = new THREE.Points(geo, mat);
      pts.visible = false; pts.frustumCulled = false;
      scene.add(pts);
      this.sparkBursts.push({ pts, geo, mat, count, vels: new Array(count).fill(null).map(() => new THREE.Vector3()), life: 0, maxLife: 0.3 });
    }
    this.sparkCursor = 0;

    // --- decal pool ---
    this.decalGeo = new THREE.PlaneGeometry(1, 1);
    this.decals = [];
    for (let i = 0; i < 64; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: this.decalTex, transparent: true, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
        toneMapped: true, opacity: 0.95
      });
      const mesh = new THREE.Mesh(this.decalGeo, mat);
      mesh.visible = false; mesh.renderOrder = 3;
      scene.add(mesh);
      this.decals.push({ mesh, mat, life: 0 });
    }
    this.decalCursor = 0;

    // --- tracers pool ---
    this.tracers = [];
    for (let i = 0; i < 16; i++) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
      const mat = new THREE.LineBasicMaterial({ color: 0xffd28a, transparent: true, opacity: 0.78, blending: THREE.AdditiveBlending, depthWrite: false });
      const line = new THREE.Line(geo, mat);
      line.visible = false; line.frustumCulled = false;
      scene.add(line);
      this.tracers.push({ line, geo, mat, life: 0 });
    }
    this.tracerCursor = 0;

    this._tmpNormal = new THREE.Vector3();
    this._q = new THREE.Quaternion();
    this._z = new THREE.Vector3(0, 0, 1);
  }

  spawnSparks(point, normal, { color = 0xffc47a, count = 12, spread = 1, speed = 2.4 } = {}) {
    const b = this.sparkBursts[this.sparkCursor++ % this.sparkBursts.length];
    b.pts.visible = true;
    b.pts.position.set(0, 0, 0);
    b.mat.color.setHex(color);
    b.mat.opacity = 1;
    b.life = 0.28; b.maxLife = 0.28;
    b.mat.size = 0.085 * spread;
    const pos = b.geo.attributes.position.array;
    for (let i = 0; i < b.count; i++) {
      pos[i * 3] = point.x; pos[i * 3 + 1] = point.y; pos[i * 3 + 2] = point.z;
      const v = b.vels[i];
      v.copy(normal).multiplyScalar(rand(0.3, 1.5) * speed);
      v.x += rand(-1, 1) * speed * 0.75;
      v.y += rand(-0.4, 1.2) * speed * 0.7;
      v.z += rand(-1, 1) * speed * 0.75;
    }
    b.geo.attributes.position.needsUpdate = true;
  }

  spawnDecal(point, normal, size = 0.14) {
    const d = this.decals[this.decalCursor++ % this.decals.length];
    d.mesh.visible = true;
    d.mesh.position.copy(point).addScaledVector(normal, 0.012);
    this._q.setFromUnitVectors(this._z, normal);
    d.mesh.quaternion.copy(this._q);
    d.mesh.scale.setScalar(size * rand(0.85, 1.2));
    d.mesh.rotateZ(rand(0, Math.PI * 2));
    d.mat.opacity = 0.95;
    d.life = 22;
  }

  spawnTracer(from, to) {
    const t = this.tracers[this.tracerCursor++ % this.tracers.length];
    const arr = t.geo.attributes.position.array;
    arr[0] = from.x; arr[1] = from.y; arr[2] = from.z;
    arr[3] = to.x; arr[4] = to.y; arr[5] = to.z;
    t.geo.attributes.position.needsUpdate = true;
    t.line.visible = true;
    t.mat.opacity = 0.8;
    t.life = 0.055;
  }

  update(dt) {
    for (const b of this.sparkBursts) {
      if (b.life <= 0) continue;
      b.life -= dt;
      const pos = b.geo.attributes.position.array;
      for (let i = 0; i < b.count; i++) {
        const v = b.vels[i];
        v.y -= 7.5 * dt;
        pos[i * 3] += v.x * dt; pos[i * 3 + 1] += v.y * dt; pos[i * 3 + 2] += v.z * dt;
      }
      b.geo.attributes.position.needsUpdate = true;
      const k = Math.max(0, b.life / b.maxLife);
      b.mat.opacity = k;
      if (b.life <= 0) b.pts.visible = false;
    }
    for (const d of this.decals) {
      if (d.life <= 0) continue;
      d.life -= dt;
      if (d.life <= 0) { d.mesh.visible = false; continue; }
      if (d.life < 2) d.mat.opacity = 0.95 * (d.life / 2);
    }
    for (const t of this.tracers) {
      if (t.life <= 0) continue;
      t.life -= dt;
      t.mat.opacity = Math.max(0, t.life / 0.055) * 0.8;
      if (t.life <= 0) t.line.visible = false;
    }
  }
}
