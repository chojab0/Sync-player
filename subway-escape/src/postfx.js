import * as THREE from 'three';

/**
 * Retro 2000s-phone / VHS bodycam post-processing pipeline.
 *  - renders the scene at low internal resolution (CRT/VHS feel)
 *  - directional + radial motion blur driven by camera rotation/movement velocity
 *  - temporal frame blending (previous-frame trail) for smooth ghosting while turning/running
 *  - chromatic aberration (spikes strongly on sprint exhaustion)
 *  - film grain, scanlines, tape wobble, tracking band, glitch tears, vignette, grading
 */
const VERT = /* glsl */`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const FRAG = /* glsl */`
precision highp float;
varying vec2 vUv;
uniform sampler2D tScene;
uniform sampler2D tHist;
uniform vec2 uRes;
uniform float uTime;
uniform float uChroma;      // strong chromatic aberration (exhaustion)
uniform float uChromaBase;
uniform vec2 uBlur;         // directional motion blur vector (uv units)
uniform float uRadial;      // radial zoom blur while moving forward
uniform float uTrail;       // previous frame blend 0..1
uniform float uDanger;      // monster proximity 0..1
uniform float uExhaust;     // exhaustion 0..1
uniform float uFlash;       // damage flash 0..1
uniform float uBuff;        // vending buff 0..1
uniform float uGlitch;      // glitch intensity 0..1
uniform float uWhite;       // white fade 0..1 (win)
uniform float uBlack;       // black fade 0..1 (intro / death)
uniform float uPower;       // blackout 0..1 (1 = lights out)
uniform float uExposure;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

vec3 sampleScene(vec2 uv) {
  // tape wobble (subtle row jitter)
  uv.x += sin(uv.y * 55.0 + uTime * 2.3) * 0.00055;
  uv.x += sin(uv.y * 9.0 - uTime * 0.7) * 0.0009;
  // glitch tearing bands
  if (uGlitch > 0.001) {
    float band = floor(uv.y * 26.0 + uTime * 14.0);
    float bn = hash(vec2(band, floor(uTime * 17.0)));
    float jump = step(0.86 - uGlitch * 0.18, bn) * (bn - 0.5) * 0.06 * uGlitch;
    uv.x = fract(uv.x + jump);
  }
  return texture2D(tScene, clamp(uv, 0.002, 0.998)).rgb;
}

void main() {
  vec2 uv = vUv;
  vec3 col = vec3(0.0);

  // ---- motion blur (directional + radial), with chroma split per tap ----
  float wt = 0.0;
  float ca = uChromaBase + uChroma * (0.55 + 0.45 * length(uv - 0.5) * 1.4);
  // exhaustion pulse also wobbles chroma slightly
  float pulse = uChroma * 0.28 * sin(uTime * 36.0);
  float exhShift = uExhaust * 0.0009 * sin(uv.y * 9.0 + uTime * 11.0);
  const int TAPS = 6;
  for (int i = 0; i < TAPS; i++) {
    float t = (float(i) / float(TAPS - 1)) - 0.5;
    vec2 duv = uv + uBlur * t + (uv - 0.5) * uRadial * t;
    duv.x += exhShift;
    vec2 coff = vec2(ca + pulse * 0.5, 0.0);
    vec3 s;
    s.r = sampleScene(duv + coff).r;
    s.g = sampleScene(duv).g;
    s.b = sampleScene(duv - coff).b;
    col += s;
    wt += 1.0;
  }
  col /= wt;

  // ---- exposure + soft filmic shoulder ----
  col *= uExposure;
  col = col / (1.0 + col * 0.16);
  // desaturate slightly & VHS colour cast (before gamma)
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(lum), col, 0.86);
  col *= vec3(0.95, 1.0, 0.97);
  col += vec3(-0.006, 0.010, 0.016) * (1.0 - smoothstep(0.0, 0.5, lum));

  // ---- gamma encode to display space ----
  col = pow(max(col, 0.0), vec3(1.0 / 2.2));

  // ---- temporal blend with previous composite frame (afterimage trail, display space) ----
  vec3 hist = texture2D(tHist, uv).rgb;
  col = mix(col, hist, clamp(uTrail, 0.0, 0.86));

  // ---- VHS / 2000s phone camera artifacts (display space) ----
  // scanlines
  float scan = 0.5 + 0.5 * sin(uv.y * uRes.y * 3.14159265);
  col *= 1.0 - 0.11 * scan;
  // slight horizontal chroma smear on luma edges
  // film grain
  vec2 px = uv * uRes;
  float g1 = hash(px + fract(uTime * 13.7) * 311.0);
  float g2 = hash(px * 0.5 + fract(uTime * 7.3) * 97.0);
  float grain = (g1 - 0.5) * 0.085 + (g2 - 0.5) * 0.045;
  col += grain * (1.0 + uPower * 0.9 + uGlitch * 1.2);
  // moving tracking band (VHS head-switch / tape noise)
  float bandY = fract(uv.y * 0.9 - uTime * 0.11);
  float band = smoothstep(0.035, 0.0, abs(bandY - 0.5));
  col += band * (hash(vec2(px.x * 0.5, floor(uTime * 30.0))) - 0.45) * 0.09;
  // static snow when glitching
  if (uGlitch > 0.01) {
    float snow = hash(px * 1.7 + floor(uTime * 40.0) * 59.0);
    col = mix(col, vec3(snow), uGlitch * 0.14 * step(0.55, snow));
  }
  // vignette + danger/exhaust dark red edges
  float r = length((uv - 0.5) * vec2(1.15, 1.0));
  float vig = smoothstep(0.34, 0.86, r);
  col *= 1.0 - vig * 0.52;
  col = mix(col, vec3(0.16, 0.0, 0.01), vig * (uExhaust * 0.55 + uDanger * 0.35 * (0.6 + 0.4 * sin(uTime * 5.0))));
  // buff edge glow (cyan-green)
  col += vec3(0.10, 0.34, 0.20) * uBuff * smoothstep(0.30, 0.78, r) * 0.9;
  // exhaustion chromatic fringe dark-red double vision
  // damage flash
  col = mix(col, vec3(0.62, 0.03, 0.02), clamp(uFlash, 0.0, 1.0));
  // power-loss slight blue-black crush
  col *= 1.0 - uPower * 0.08;
  // fades
  col = mix(col, vec3(0.0), clamp(uBlack, 0.0, 1.0));
  col = mix(col, vec3(1.0, 0.98, 0.94), clamp(uWhite, 0.0, 1.0));

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

const BLIT_FRAG = /* glsl */`
precision highp float;
varying vec2 vUv;
uniform sampler2D tComp;
void main() {
  gl_FragColor = vec4(texture2D(tComp, vUv).rgb, 1.0);
}
`;

export class PostFX {
  constructor(renderer) {
    this.renderer = renderer;
    this.lowH = 432; // internal VHS-ish vertical resolution
    this.sceneRT = new THREE.WebGLRenderTarget(4, 4, {
      minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
      type: THREE.UnsignedByteType, format: THREE.RGBAFormat, depthBuffer: true, stencilBuffer: false,
    });
    // We store the *final* encoded composite in compRT so history blending stays in display space.
    // To keep math consistent the composite shader mixes history AFTER gamma encode instead of before.
    this.compRT = [
      new THREE.WebGLRenderTarget(4, 4, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false }),
      new THREE.WebGLRenderTarget(4, 4, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false }),
    ];
    this.cur = 0;

    this.uniforms = {
      tScene: { value: this.sceneRT.texture },
      tHist: { value: this.compRT[1].texture },
      uRes: { value: new THREE.Vector2(4, 4) },
      uTime: { value: 0 },
      uChroma: { value: 0 },
      uChromaBase: { value: 0.0014 },
      uBlur: { value: new THREE.Vector2(0, 0) },
      uRadial: { value: 0 },
      uTrail: { value: 0 },
      uDanger: { value: 0 },
      uExhaust: { value: 0 },
      uFlash: { value: 0 },
      uBuff: { value: 0 },
      uGlitch: { value: 0 },
      uWhite: { value: 0 },
      uBlack: { value: 0 },
      uPower: { value: 0 },
      uExposure: { value: 1.15 },
    };

    this.quadGeo = new THREE.PlaneGeometry(2, 2);
    this.compMat = new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG, uniforms: this.uniforms,
      depthTest: false, depthWrite: false,
    });
    this.blitMat = new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: BLIT_FRAG,
      uniforms: { tComp: { value: null } }, depthTest: false, depthWrite: false,
    });
    this.quadMesh = new THREE.Mesh(this.quadGeo, this.compMat);
    this.quadMesh.frustumCulled = false;
    this.quadScene = new THREE.Scene();
    this.quadScene.add(this.quadMesh);
    this.quadCam = new THREE.Camera();
  }

  setSize(w, h) {
    const aspect = w / Math.max(1, h);
    const lowH = this.lowH;
    const lowW = Math.max(16, Math.round(lowH * aspect));
    this.sceneRT.setSize(lowW, lowH);
    this.compRT[0].setSize(lowW, lowH);
    this.compRT[1].setSize(lowW, lowH);
    this.uniforms.uRes.value.set(lowW, lowH);
    this.renderer.setSize(w, h, false);
  }

  render(scene, camera, fx) {
    const r = this.renderer;
    // 1) scene -> linear low-res RT
    r.setRenderTarget(this.sceneRT);
    r.clear();
    r.render(scene, camera);

    // 2) composite (scene + history) -> compRT[next]
    const next = 1 - this.cur;
    const u = this.uniforms;
    u.tHist.value = this.compRT[this.cur].texture;
    u.uTime.value = fx.time;
    u.uChroma.value = fx.chroma;
    u.uBlur.value.set(fx.blurX, fx.blurY);
    u.uRadial.value = fx.radial;
    u.uTrail.value = fx.trail;
    u.uDanger.value = fx.danger;
    u.uExhaust.value = fx.exhaust;
    u.uFlash.value = fx.flash;
    u.uBuff.value = fx.buff;
    u.uGlitch.value = fx.glitch;
    u.uWhite.value = fx.white;
    u.uBlack.value = fx.black;
    u.uPower.value = fx.power;
    u.uExposure.value = fx.exposure;

    this.quadMesh.material = this.compMat;
    r.setRenderTarget(this.compRT[next]);
    r.render(this.quadScene, this.quadCam);

    // 3) blit composite to screen
    this.blitMat.uniforms.tComp.value = this.compRT[next].texture;
    this.quadMesh.material = this.blitMat;
    r.setRenderTarget(null);
    r.render(this.quadScene, this.quadCam);

    this.cur = next;
  }

  resetHistory() {
    // clear both composite targets when restarting
    const r = this.renderer;
    const old = r.getRenderTarget();
    for (const rt of this.compRT) {
      r.setRenderTarget(rt);
      r.setClearColor(0x000000, 1);
      r.clear();
    }
    r.setRenderTarget(old);
  }
}
