import * as THREE from 'three';

/**
 * Retro 2000s-phone / VHS bodycam post-processing pipeline (tuned).
 *  - renders the scene at a low internal resolution (VHS feel, still readable)
 *  - directional + radial motion blur driven by camera rotation/movement velocity
 *  - temporal frame blending (previous-frame trail) for smooth ghosting while turning/running
 *  - chromatic aberration (spikes on sprint exhaustion — kept controlled & readable)
 *  - film grain, scanlines, tape wobble, tracking band, glitch tears, vignette, grading
 *  - damage flash is edge-biased so the center of the view is never blinded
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
uniform float uChroma;      // chromatic aberration (exhaustion)
uniform float uChromaBase;
uniform vec2 uBlur;         // directional motion blur vector (uv units)
uniform float uRadial;      // radial zoom blur while moving forward
uniform float uTrail;       // previous frame blend 0..1
uniform float uDanger;      // monster proximity 0..1
uniform float uChase;       // hunted / chased 0..1 (first-person tension)
uniform float uHeart;       // heartbeat thump 0..1.3 (double-beat pulse)
uniform float uExhaust;     // exhaustion 0..1
uniform float uFlash;       // damage flash 0..1
uniform float uBuff;        // vending buff 0..1
uniform float uGlitch;      // glitch intensity 0..1
uniform float uWhite;       // white fade 0..1 (win)
uniform float uBlack;       // black fade 0..1 (intro / death)
uniform float uPower;       // blackout 0..1 (1 = lights out)
uniform float uExposure;
uniform float uTaps;        // motion-blur sample count (desktop 6, mobile 3)

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

vec3 sampleScene(vec2 uv) {
  // tape wobble (subtle row jitter)
  uv.x += sin(uv.y * 55.0 + uTime * 2.1) * 0.00040;
  uv.x += sin(uv.y * 9.0 - uTime * 0.6) * 0.00070;
  // glitch tearing bands (bounded so the view stays readable)
  if (uGlitch > 0.001) {
    float band = floor(uv.y * 30.0 + uTime * 16.0);
    float bn = hash(vec2(band, floor(uTime * 19.0)));
    float jump = step(0.90 - uGlitch * 0.14, bn) * (bn - 0.5) * 0.022 * uGlitch;
    uv.x = fract(uv.x + jump);
  }
  return texture2D(tScene, clamp(uv, 0.002, 0.998)).rgb;
}

void main() {
  vec2 uv = vUv;
  vec3 col = vec3(0.0);

  // ---- motion blur (directional + radial), with chroma split per tap ----
  float ca = uChromaBase + uChroma * (0.55 + 0.45 * length(uv - 0.5) * 1.3);
  float pulse = uChroma * 0.22 * sin(uTime * 36.0);
  float exhShift = uExhaust * 0.00055 * sin(uv.y * 9.0 + uTime * 10.0);
  const int TAPS = 6;
  // When the view is still (no blur / radial kick) every tap samples the same point,
  // so collapse to a single tap — keeps the sharper 720p+ portrait buffer cheap on phones.
  float tapSpan = abs(uBlur.x) + abs(uBlur.y) + abs(uRadial);
  int maxTaps = int(clamp(uTaps + 0.5, 1.0, float(TAPS)));
  float taps = 0.0;
  for (int i = 0; i < TAPS; i++) {
    if (i >= maxTaps) break;
    if (i > 0 && tapSpan < 0.00015) break;
    float t = maxTaps == 1 ? 0.0 : (float(i) / float(maxTaps - 1)) - 0.5;
    vec2 duv = uv + uBlur * t + (uv - 0.5) * uRadial * t;
    duv.x += exhShift;
    vec2 coff = vec2(ca + pulse * 0.5, 0.0);
    vec3 s;
    s.r = sampleScene(duv + coff).r;
    s.g = sampleScene(duv).g;
    s.b = sampleScene(duv - coff).b;
    col += s;
    taps += 1.0;
  }
  col /= max(taps, 1.0);

  // ---- exposure + soft filmic shoulder (linear) ----
  col *= uExposure;
  col = col / (1.0 + col * 0.17);
  // desaturate slightly & cold VHS cast
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(lum), col, 0.84);
  col *= vec3(0.965, 1.0, 0.985);
  col += vec3(-0.003, 0.004, 0.008) * (1.0 - smoothstep(0.0, 0.5, lum));

  // ---- gamma encode to display space ----
  col = pow(max(col, 0.0), vec3(1.0 / 2.2));

  // ---- temporal blend with previous composite frame (afterimage trail) ----
  vec3 hist = texture2D(tHist, uv).rgb;
  col = mix(col, hist, clamp(uTrail, 0.0, 0.72));

  // ---- VHS / 2000s phone camera artifacts (display space) ----
  // Scanlines: fixed to the classic 480-line cadence (240 dark rows) so they stay the
  // same subtle on-screen size instead of aliasing into moire at 720p+ internal buffers.
  float scan = 0.5 + 0.5 * sin(uv.y * 480.0 * 3.14159265);
  col *= 1.0 - 0.055 * scan;
  // Film grain / tape snow: sampled on a resolution-independent ~720-row grid so the
  // grain keeps its on-screen size on a tall portrait phone buffer and on desktop.
  vec2 gpx = floor(uv * vec2(uRes.x * (720.0 / uRes.y), 720.0));
  float g1 = hash(gpx + fract(uTime * 13.7) * 311.0);
  float g2 = hash(gpx * 0.5 + fract(uTime * 7.3) * 97.0);
  float grain = (g1 - 0.5) * 0.040 + (g2 - 0.5) * 0.022;
  float darkBoost = 1.0 + (1.0 - smoothstep(0.0, 0.35, lum)) * 0.45;
  col += grain * (0.85 + uPower * 0.55 + uGlitch * 0.8) * darkBoost;
  // moving tracking band (VHS head-switch / tape noise)
  float bandY = fract(uv.y * 0.9 - uTime * 0.09);
  float band = smoothstep(0.030, 0.0, abs(bandY - 0.5));
  col += band * (hash(vec2(gpx.x * 0.5, floor(uTime * 30.0))) - 0.46) * 0.040;
  // static snow when glitching
  if (uGlitch > 0.01) {
    float snow = hash(gpx * 1.7 + floor(uTime * 40.0) * 59.0);
    col = mix(col, vec3(snow), uGlitch * 0.075 * step(0.62, snow));
  }
  // vignette + danger / exhaustion edges
  float r = length((uv - 0.5) * vec2(1.15, 1.0));
  float vig = smoothstep(0.34, 0.90, r);
  col *= 1.0 - vig * 0.50;
  col = mix(col, vec3(0.13, 0.005, 0.005), vig * (uExhaust * 0.42 + uDanger * 0.26 * (0.6 + 0.4 * sin(uTime * 5.0))));
  // ---- hunted / chased (first-person, no text): heartbeat-locked peripheral throb ----
  // The centre of the view stays clean; the frame squeezes and pulses crimson on every beat.
  float chaseEdge = smoothstep(0.28, 0.96, r);
  col *= 1.0 - chaseEdge * uChase * (0.10 + 0.22 * uHeart);
  col = mix(col, vec3(0.42, 0.012, 0.010), chaseEdge * uChase * (0.07 + 0.44 * uHeart));
  col *= 1.0 - smoothstep(0.52, 1.0, r) * uChase * (0.04 + 0.09 * uHeart);
  // slight tape jitter / extra grain while prey is being run down
  if (uChase > 0.01) {
    float jit = (hash(vec2(floor(uv.y * 90.0), floor(uTime * 24.0))) - 0.5) * 0.0016 * uChase * (0.35 + uHeart);
    col += vec3(jit);
  }
  // buff edge glow — cool white rim
  col += vec3(0.16, 0.18, 0.19) * uBuff * smoothstep(0.36, 0.82, r) * 0.55;
  // damage flash — edge-biased red, center of view stays readable
  float edge = smoothstep(0.12, 0.72, r);
  col = mix(col, vec3(0.62, 0.035, 0.02), clamp(uFlash, 0.0, 1.0) * (0.16 + 0.56 * edge));
  // power-loss slight crush
  col *= 1.0 - uPower * 0.07;
  // fades
  col = mix(col, vec3(0.0), clamp(uBlack, 0.0, 1.0));
  col = mix(col, vec3(1.0, 0.985, 0.965), clamp(uWhite, 0.0, 1.0));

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
  constructor(renderer, opts = {}) {
    this.renderer = renderer;
    // Internal VHS-ish render target resolution (quality preset from main.js):
    //  - desktop: short side >= 720px (390x844 -> 720x1558, 1280x720 -> 1280x720)
    //  - mobile : short side 540px, long side capped at 1080px (500x1080 on 390x844)
    //  - long side cap bounds GPU fill cost; uTaps cuts motion-blur samples on phones
    this.minShort = opts.minShort || 720;
    this.maxLong = opts.maxLong || 1560;
    this.taps = opts.taps || 6;
    this.lowW = 4; this.lowH = 4;
    this.sceneRT = new THREE.WebGLRenderTarget(4, 4, {
      minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
      type: THREE.UnsignedByteType, format: THREE.RGBAFormat, depthBuffer: true, stencilBuffer: false,
    });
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
      uChromaBase: { value: 0.00065 },
      uBlur: { value: new THREE.Vector2(0, 0) },
      uRadial: { value: 0 },
      uTrail: { value: 0 },
      uDanger: { value: 0 },
      uChase: { value: 0 },
      uHeart: { value: 0 },
      uExhaust: { value: 0 },
      uFlash: { value: 0 },
      uBuff: { value: 0 },
      uGlitch: { value: 0 },
      uWhite: { value: 0 },
      uBlack: { value: 0 },
      uPower: { value: 0 },
      uExposure: { value: 1.0 },
      uTaps: { value: this.taps },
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
    const ww = Math.max(1, w), hh = Math.max(1, h);
    const aspect = ww / hh;
    let lowW, lowH;
    if (aspect >= 1) {
      lowH = this.minShort;
      lowW = Math.round(lowH * aspect);
    } else {
      lowW = this.minShort;
      lowH = Math.round(lowW / aspect);
    }
    // cap the long side (keeps 390x844 -> 720x1558, 1280x720 -> 1280x720)
    const longSide = Math.max(lowW, lowH);
    if (longSide > this.maxLong) {
      const k = this.maxLong / longSide;
      lowW = Math.round(lowW * k);
      lowH = Math.round(lowH * k);
    }
    lowW = Math.max(16, lowW); lowH = Math.max(16, lowH);
    this.lowW = lowW; this.lowH = lowH;
    this.sceneRT.setSize(lowW, lowH);
    this.compRT[0].setSize(lowW, lowH);
    this.compRT[1].setSize(lowW, lowH);
    this.uniforms.uRes.value.set(lowW, lowH);
    this.renderer.setSize(ww, hh, false);
  }

  getSize() { return { w: this.lowW, h: this.lowH }; }

  render(scene, camera, fx) {
    const r = this.renderer;
    r.setRenderTarget(this.sceneRT);
    r.clear();
    r.render(scene, camera);

    const next = 1 - this.cur;
    const u = this.uniforms;
    u.tHist.value = this.compRT[this.cur].texture;
    u.uTime.value = fx.time;
    u.uChroma.value = fx.chroma;
    u.uBlur.value.set(fx.blurX, fx.blurY);
    u.uRadial.value = fx.radial;
    u.uTrail.value = fx.trail;
    u.uDanger.value = fx.danger || 0;
    u.uChase.value = fx.chase || 0;
    u.uHeart.value = fx.heart || 0;
    u.uExhaust.value = fx.exhaust;
    u.uFlash.value = fx.flash;
    u.uBuff.value = fx.buff;
    u.uGlitch.value = fx.glitch;
    u.uWhite.value = fx.white;
    u.uBlack.value = fx.black;
    u.uPower.value = fx.power;
    u.uExposure.value = fx.exposure;
    u.uTaps.value = this.taps;

    this.quadMesh.material = this.compMat;
    r.setRenderTarget(this.compRT[next]);
    r.render(this.quadScene, this.quadCam);

    this.blitMat.uniforms.tComp.value = this.compRT[next].texture;
    this.quadMesh.material = this.blitMat;
    r.setRenderTarget(null);
    r.render(this.quadScene, this.quadCam);

    this.cur = next;
  }

  resetHistory() {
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
