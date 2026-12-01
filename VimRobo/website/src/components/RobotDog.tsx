import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { RefObject } from "react";
import type { LayerScene } from "../data/layerScene";
import { cached, gunzipped, mapImage } from "../engine/sceneAssets";
import frames from "../data/robotFrames.json";
import { buildPath, decodeRobot, FrameGovernor, poseRobot, ROBOT_BONES, robotSpot, robotWave, strideRate } from "../engine/robotDog";
import type { RobotMesh, RobotTier } from "../engine/robotDog";
import { robotPlace } from "../engine/relationGraph";

const SPEED = .95;                 // scene units per second (about 50 s per lap)
const GROUND = .05;
const MEMORY = { from: .06, to: 2.55 };

/** ~29 KB mesh and ~13 KB of small photographs, requested only after the real scene is on screen. */
const loadRobot = () => cached("robot", async () => {
  const [mesh, photos] = await Promise.all([gunzipped("robot/dog.vdg.gz", "low"), mapImage("robot/frames.webp", "low")]);
  return { mesh: decodeRobot(mesh), photos };
});

const bodyVertex = `
  uniform mat4 uBones[${ROBOT_BONES}];
  attribute vec4 aInfo; attribute vec3 aNormal;
  varying vec3 vN; varying vec3 vL; varying float vAO; varying float vY; flat varying int vMat;
  void main(){
    mat4 b = uBones[int(aInfo.x + .5)];
    vec4 p = b * vec4(position, 1.);
    vN = normalize(mat3(b) * aNormal); vL = position; vAO = aInfo.z / 255.; vMat = int(aInfo.y + .5); vY = p.y;
    gl_Position = projectionMatrix * viewMatrix * p;
    gl_Position.z -= .05 * gl_Position.w;          // stay readable among the recorded points
  }`;
const bodyFragment = `
  float sq(float x){ return x * x; }
  vec4 lit(vec3 c, float a){ c = clamp(c, 0., 1.); return vec4(c, clamp(max(a, max(c.r, max(c.g, c.b))), 0., 1.)); }
  uniform vec3 uView; uniform float uTime, uAlpha, uScan, uBase, uK;
  varying vec3 vN; varying vec3 vL; varying float vAO; varying float vY; flat varying int vMat;
  void main(){
    vec3 n = normalize(vN); if (dot(n, uView) < 0.) n = -n;
    vec3 alb = vec3(.40,.43,.47); float gloss = 46., spec = .42;
    if (vMat == 1) { alb = vec3(.035,.04,.05); gloss = 30.; spec = .35; }
    else if (vMat == 2) { alb = vec3(.02); gloss = 10.; spec = .08; }
    else if (vMat == 3) { alb = vec3(.01,.014,.02); gloss = 90.; spec = .9; }
    else if (vMat == 4) { alb = vec3(.03); spec = .6; }
    else if (vMat == 5) { alb = vec3(.26,.28,.31); gloss = 38.; spec = .8; }
    vec3 key = normalize(vec3(-.35,.85,.45)), rim = normalize(vec3(.7,.35,-.6));
    float nv = max(dot(n, uView), 0.), ao = .25 + .75 * vAO;
    vec3 c = alb * (mix(vec3(.10,.13,.18), vec3(.50,.58,.70), .5 + .5 * n.y) * ao + vec3(1.,.96,.9) * 1.05 * max(dot(n, key), 0.) * ao);
    c += vec3(1.,.97,.92) * spec * pow(max(dot(n, normalize(key + uView)), 0.), gloss) * ao;
    c += vec3(.25,.62,1.) * (sq(max(dot(n, rim), 0.)) * .28 + pow(max(1. - nv, 0.), 3.) * .55) * ao;
    if (vMat == 4 && vL.z > .034) c += vec3(.8,.95,1.) * 1.6;
    if (vMat == 3) c += vec3(.1,.6,1.) * pow(.5 + .5 * cos(atan(vL.y, vL.x - .289) - uTime * 11.), 8.) * 1.4;
    float band = fract(uTime * .22) * 1.6 - .3, dx = (vL.x + .3) / .62;
    if (vMat == 0) c += vec3(.15,.6,1.) * exp(-sq((dx - band) * 11.)) * .22;      // a soft scan line runs over the shell
    float h = (vY - uBase) / uK, e = uScan - h; if (e < 0.) discard;                   // materialise / dissolve
    float edge = exp(-e * 34.); c = mix(c, vec3(.35,.82,1.), clamp(exp(-e * 11.) * .8, 0., 1.)) + vec3(.5,.9,1.) * edge;
    gl_FragColor = vec4(c, uAlpha);
    #include <colorspace_fragment>
  }`;

const groundVertex = `uniform vec3 uPos; uniform float uSize; varying vec2 vP;
  void main(){ vP = position.xy; gl_Position = projectionMatrix * viewMatrix * vec4(uPos + vec3(position.x, 0., position.y) * uSize, 1.); }`;
const groundFragment = `
  float sq(float x){ return x * x; }
  vec4 lit(vec3 c, float a){ c = clamp(c, 0., 1.); return vec4(c, clamp(max(a, max(c.r, max(c.g, c.b))), 0., 1.)); }
  uniform float uK, uSize, uWave, uAlpha; uniform vec2 uDir; varying vec2 vP;
  void main(){
    vec2 p = vP * uSize; float d = length(p); if (d > uSize) discard;
    vec2 q = vec2(dot(p, uDir), dot(p, vec2(-uDir.y, uDir.x))) / uK;
    float shade = exp(-(q.x * q.x / .085 + q.y * q.y / .03)) * .72;
    float w = uWave * uSize, f = 1. - uWave, r = exp(-sq((d - w) * 13.)) * f, tail = smoothstep(w - .75, w, d) * step(d, w) * f * .35;
    float glow = exp(-d * d / (uK * uK * .20)) * .30;
    float a = (r * .85 + tail + glow) * uAlpha, s = shade * uAlpha;
    vec3 c = vec3(.16,.62,1.) * a;
    gl_FragColor = lit(c, max(s, a * .2));
  }`;

const trailVertex = `attribute vec3 aT; uniform float uLift; varying float vS; varying float vW; varying float vUp;
  void main(){ vS = aT.x; vW = aT.y; vUp = aT.z; gl_Position = projectionMatrix * viewMatrix * vec4(position + vec3(0., aT.z * uLift, 0.), 1.); gl_Position.z -= .035 * gl_Position.w; }`;
const trailFragment = `
  float sq(float x){ return x * x; }
  vec4 lit(vec3 c, float a){ c = clamp(c, 0., 1.); return vec4(c, clamp(max(a, max(c.r, max(c.g, c.b))), 0., 1.)); }
  uniform float uHead, uTime, uAlpha, uLength, uUpper; varying float vS; varying float vW; varying float vUp;
  void main(){
    float back = uHead - vS; if (back < 0.) discard;
    float w = abs(vW), core = smoothstep(.34, .16, w), halo = exp(-w * w * 5.) * smoothstep(1., .6, w);
    float flow = pow(.5 + .5 * cos((vS * .55 + uTime * .75) * 6.2832), 12.);
    float hot = exp(-back * 1.1), far = mix(exp(-back * .12), 1., .28);
    vec3 col = mix(vec3(.28,.78,1.), vec3(.50,1.,.92), vUp);
    vec3 c = col * (core * (.75 + flow) + halo * (.22 + .5 * flow + .5 * hot)) + vec3(1.) * core * (.5 * hot + .3 * flow);
    float a = uAlpha * far * smoothstep(0., .25, back) * mix(1., .8 * uUpper, vUp);
    gl_FragColor = lit(c * a, a * core * .4);
  }`;

const beamVertex = `uniform vec3 uPos; uniform float uTop, uWidth; varying vec2 vP;
  void main(){ vP = position.xy; vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    gl_Position = projectionMatrix * viewMatrix * vec4(uPos + right * position.x * uWidth + vec3(0., position.y * uTop, 0.), 1.); gl_Position.z -= .05 * gl_Position.w; }`;
const beamFragment = `
  float sq(float x){ return x * x; }
  vec4 lit(vec3 c, float a){ c = clamp(c, 0., 1.); return vec4(c, clamp(max(a, max(c.r, max(c.g, c.b))), 0., 1.)); }
  uniform float uTime, uAlpha, uTop; varying vec2 vP;
  void main(){ float x = abs(vP.x), core = exp(-x * x * 160.), halo = exp(-x * x * 9.) * (1. - x);
    float up = fract(vP.y * uTop * 1.4 - uTime * 1.1), pulse = exp(-sq((up - .5) * 6.));
    float ends = smoothstep(0., .10, vP.y) * smoothstep(1., .9, vP.y);
    vec3 c = vec3(.35,.82,1.) * (core * (.35 + .9 * pulse) + halo * (.06 + .16 * pulse)) + vec3(.8) * core * pulse * .5;
    float a = uAlpha * ends; gl_FragColor = lit(c * a, core * a * .15); }`;

const nodeVertex = `attribute float aS; uniform float uHead, uLift, uPx, uTime; varying float vOn; varying float vHot;
  void main(){ float back = uHead - aS; vOn = smoothstep(0., .15, back); vHot = vOn * exp(-max(back, 0.) * 1.3);
    gl_Position = projectionMatrix * viewMatrix * vec4(position.x, position.y + uLift, position.z, 1.); gl_Position.z -= .04 * gl_Position.w;
    gl_PointSize = uPx * (.20 + .34 * vHot) * vOn + .001; }`;
const nodeFragment = `
  float sq(float x){ return x * x; }
  vec4 lit(vec3 c, float a){ c = clamp(c, 0., 1.); return vec4(c, clamp(max(a, max(c.r, max(c.g, c.b))), 0., 1.)); }
  uniform float uAlpha; varying float vOn; varying float vHot;
  void main(){ float r = length(gl_PointCoord - .5) * 2.; if (r > 1. || vOn < .01) discard;
    float dotc = smoothstep(.36, .22, r), ring = exp(-sq((r - .72) * 9.)), a = uAlpha * vOn;
    vec3 c = mix(vec3(.49,.96,.92), vec3(1.), vHot) * (dotc + ring * (.35 + .65 * vHot)); gl_FragColor = lit(c * a, dotc * a * .6); }`;

// a photograph leaves the robot's camera, rises along the beam and settles in the memory layer
const cardVertex = `attribute vec4 aCard; uniform vec3 uFrom; uniform float uLift, uScale; varying vec2 vUv; varying float vA; varying float vFlash;
  uniform vec4 uCard[3]; uniform vec2 uPlace[3]; uniform vec2 uCell[3];
  void main(){ int i = int(aCard.z + .5); vec4 c = uCard[i]; vec2 q = aCard.xy;
    vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    vec3 to = vec3(uPlace[i].x, uLift + .62 * uScale, uPlace[i].y); vec3 p = mix(c.w > .5 ? uFrom : to, to, c.x);
    p += (right * q.x * 1.2 + up * q.y) * .46 * uScale * mix(.06, 1., c.x);
    vUv = (uCell[i] + vec2(q.x * .5 + .5, .5 - q.y * .5)) / 4.; vUv.y = 1. - vUv.y; vA = c.y; vFlash = c.z;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); gl_Position.z -= .08 * gl_Position.w; }`;
const cardFragment = `
  float sq(float x){ return x * x; }
  vec4 lit(vec3 c, float a){ c = clamp(c, 0., 1.); return vec4(c, clamp(max(a, max(c.r, max(c.g, c.b))), 0., 1.)); }
  uniform sampler2D uMap; varying vec2 vUv; varying float vA; varying float vFlash;
  void main(){ if (vA < .004) discard; vec2 g = fract(vUv * 4.); vec2 e = min(g, 1. - g); float b = min(e.x * 1.2, e.y);
    vec3 c = texture2D(uMap, vUv).rgb; c = mix(vec3(.55,.9,1.), c, smoothstep(.012, .03, b)); c += vec3(.35,.6,.8) * vFlash;
    gl_FragColor = vec4(c, vA); 
    #include <colorspace_fragment>
  }`;

const additive = { transparent: true, depthWrite: false, depthTest: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, side: THREE.DoubleSide, toneMapped: false } as const;

function Robot({ scene, mesh, photos, spread, tier, onTooSlow, onError }: { scene: LayerScene; mesh: RobotMesh; photos: HTMLImageElement; spread: RefObject<number>; tier: RobotTier; onTooSlow: () => void; onError: () => void }) {
  const path = useMemo(() => buildPath(scene.route), [scene.route]);
  const root = useRef<THREE.Group>(null);
  const bones = useMemo(() => new Float32Array(ROBOT_BONES * 16), []);
  const gpu = useMemo(() => {
    const body = new THREE.BufferGeometry();
    body.setAttribute("position", new THREE.BufferAttribute(mesh.position, 3));
    body.setAttribute("aNormal", new THREE.BufferAttribute(mesh.normal, 4, true));
    body.setAttribute("aInfo", new THREE.BufferAttribute(mesh.info, 4));
    body.setIndex(new THREE.BufferAttribute(mesh.index, 1));
    const n = path.count, pos = new Float32Array(n * 4 * 3), t = new Float32Array(n * 4 * 3), idx: number[] = [];
    for (let layer = 0; layer < 2; layer++) for (let i = 0; i < n; i++) {
      const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1), dx = path.x[b] - path.x[a], dz = path.z[b] - path.z[a], l = Math.hypot(dx, dz) || 1, hw = layer ? .075 : .095;
      for (let s = 0; s < 2; s++) {
        const v = (layer * n + i) * 2 + s, q = s ? 1 : -1;
        pos.set([path.x[i] - dz / l * hw * q, layer ? .03 : GROUND - .012, path.z[i] + dx / l * hw * q], v * 3);
        t.set([i * path.step, q, layer], v * 3);
      }
      if (i < n - 1) { const v = (layer * n + i) * 2; idx.push(v, v + 1, v + 2, v + 1, v + 3, v + 2); }
    }
    const trail = new THREE.BufferGeometry();
    trail.setAttribute("position", new THREE.BufferAttribute(pos, 3)); trail.setAttribute("aT", new THREE.BufferAttribute(t, 3)); trail.setIndex(idx);
    const quad = new THREE.BufferGeometry();
    quad.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); quad.setIndex([0, 1, 2, 0, 2, 3]);
    const beam = new THREE.BufferGeometry();
    beam.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0]), 3)); beam.setIndex([0, 1, 2, 0, 2, 3]);
    // each recorded frame, at the distance along the path where the robot reaches it
    const shots = frames.map(([frameIndex, fx, fz], k) => {
      const target = Math.round(frameIndex / 30); let best = 0, d = Infinity;
      for (let i = 0; i < n; i++) { const e = Math.hypot(path.x[i] - fx, path.z[i] - fz) + Math.abs(i / n - target / Math.max(1, scene.route.length)) * 2.5; if (e < d) { d = e; best = i; } }
      return { s: best * path.step, x: fx, z: fz, cell: k };
    });
    const nodes = new THREE.BufferGeometry();
    nodes.setAttribute("position", new THREE.BufferAttribute(Float32Array.from(shots.flatMap(q => [q.x, .04, q.z])), 3));
    nodes.setAttribute("aS", new THREE.BufferAttribute(Float32Array.from(shots.map(q => q.s)), 1));
    const card = new THREE.BufferGeometry(), cv: number[] = [], cp: number[] = [], ci: number[] = [];
    for (let i = 0; i < 3; i++) { [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([x, y]) => { cv.push(x, y, i, 0); cp.push(0, 0, 0); }); ci.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); }
    card.setAttribute("position", new THREE.BufferAttribute(Float32Array.from(cp), 3)); card.setAttribute("aCard", new THREE.BufferAttribute(Float32Array.from(cv), 4)); card.setIndex(ci);
    const map = new THREE.Texture(photos); map.colorSpace = THREE.SRGBColorSpace; map.generateMipmaps = true; map.minFilter = THREE.LinearMipmapLinearFilter; map.needsUpdate = true;
    const U = {
      body: { uBones: { value: bones }, uView: { value: new THREE.Vector3() }, uTime: { value: 0 }, uAlpha: { value: 1 }, uScan: { value: 0 }, uBase: { value: GROUND }, uK: { value: 1.6 } },
      ground: { uPos: { value: new THREE.Vector3() }, uSize: { value: 2 }, uK: { value: 1.6 }, uWave: { value: 0 }, uAlpha: { value: 0 }, uDir: { value: new THREE.Vector2(1, 0) } },
      trail: { uHead: { value: 0 }, uTime: { value: 0 }, uAlpha: { value: 0 }, uLift: { value: 0 }, uLength: { value: path.length }, uUpper: { value: 1 } },
      beam: { uPos: { value: new THREE.Vector3() }, uTop: { value: 1 }, uWidth: { value: .11 }, uTime: { value: 0 }, uAlpha: { value: 0 } },
      nodes: { uHead: { value: 0 }, uLift: { value: 0 }, uPx: { value: 40 }, uTime: { value: 0 }, uAlpha: { value: 0 } },
      card: { uMap: { value: map }, uFrom: { value: new THREE.Vector3() }, uLift: { value: 0 }, uScale: { value: 1 }, uCard: { value: [0, 1, 2].map(() => new THREE.Vector4()) }, uPlace: { value: [0, 1, 2].map(() => new THREE.Vector2()) }, uCell: { value: [0, 1, 2].map(() => new THREE.Vector2()) } },
    };
    const M = {
      body: new THREE.ShaderMaterial({ vertexShader: bodyVertex, fragmentShader: bodyFragment, uniforms: U.body, side: THREE.DoubleSide, transparent: true, toneMapped: false }),
      ground: new THREE.ShaderMaterial({ vertexShader: groundVertex, fragmentShader: groundFragment, uniforms: U.ground, ...additive, depthTest: false }),
      trail: new THREE.ShaderMaterial({ vertexShader: trailVertex, fragmentShader: trailFragment, uniforms: U.trail, ...additive }),
      beam: new THREE.ShaderMaterial({ vertexShader: beamVertex, fragmentShader: beamFragment, uniforms: U.beam, ...additive }),
      nodes: new THREE.ShaderMaterial({ vertexShader: nodeVertex, fragmentShader: nodeFragment, uniforms: U.nodes, ...additive }),
      card: new THREE.ShaderMaterial({ vertexShader: cardVertex, fragmentShader: cardFragment, uniforms: U.card, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }),
    };
    return { G: { body, trail, quad, beam, nodes, card }, U, M, shots: [...shots].sort((a, b) => a.s - b.s), map };
  }, [mesh, photos, path, scene.route.length, bones]);
  useEffect(() => () => { Object.values(gpu.G).forEach(g => g.dispose()); Object.values(gpu.M).forEach(m => m.dispose()); gpu.map.dispose(); robotWave.value[3] = robotSpot.value[3] = robotPlace.presence = 0; }, [gpu]);
  const invalidate = useThree(s => s.invalidate);
  const sim = useRef({ time: 0, s: .8, gait: 0, age: 0, burst: -1 });
  const point = useMemo(() => ({ x: 0, z: 0, hx: 1, hz: 0 }), []);
  const governor = useMemo(() => new FrameGovernor(tier === "high" ? 30 : 60), [tier]);
  const last = useRef(0);
  useFrame(({ camera, gl }, delta) => {
    const S = sim.current, v = spread.current, shown = 1, up = Math.max(0, Math.min(1, (v - .12) / .5)), dt = Math.min(delta, .05);
    if (root.current) root.current.visible = shown > .002;
    if (shown <= .002) { robotWave.value[3] = robotSpot.value[3] = 0; last.current = 0; return; }
    const now = performance.now();
    if (last.current && governor.push(now - last.current)) { onTooSlow(); return; }
    last.current = now;
    const zoom = (camera as THREE.OrthographicCamera).zoom, k = Math.max(2.7, 56 / (zoom * .7));
    S.time += dt; S.age += dt; S.s += SPEED * dt; S.gait += dt * strideRate(SPEED / k);
    if (S.s > path.length - .4) { S.s = .4; S.age = 0; }
    const born = Math.min(1, S.age / 1.1), leaving = Math.min(1, Math.max(0, (path.length - .4 - S.s) / SPEED / .9)), live = Math.min(born, leaving) * shown;
    path.at(S.s, point);
    poseRobot(bones, point, GROUND, k, S.gait, SPEED / k, S.time);
    const U = gpu.U, lift = MEMORY.from + (MEMORY.to - MEMORY.from) * v;
    U.body.uTime.value = S.time; U.body.uK.value = k; U.body.uScan.value = -.04 + .62 * Math.min(born, leaving); U.body.uAlpha.value = shown;
    camera.getWorldDirection(U.body.uView.value).negate();
    const wave = (S.time / 2.1) % 1;
    U.ground.uPos.value.set(point.x, GROUND - .01, point.z); U.ground.uSize.value = 1.05 * k; U.ground.uK.value = k; U.ground.uWave.value = wave; U.ground.uAlpha.value = live; U.ground.uDir.value.set(point.hx, point.hz);
    robotPlace.x = point.x; robotPlace.z = point.z; robotPlace.height = GROUND + .42 * k; robotPlace.presence = live;
    // when the layers close, one wide wave runs from the robot over the whole map
    if (v > .9) S.burst = -1; else if (S.burst < 0 && v < .42) S.burst = 0; else if (S.burst >= 0) S.burst += dt;
    const b = S.burst >= 0 && S.burst < 1.9 ? S.burst / 1.9 : -1;
    robotWave.value[0] = point.x; robotWave.value[1] = point.z;
    robotWave.value[2] = b >= 0 ? 15 * (1 - Math.pow(1 - b, 1.6)) : wave * 1.05 * k;
    robotWave.value[3] = b >= 0 ? 1.5 * Math.pow(1 - b, .8) * live : tier === "high" ? (1 - wave) * live : 0;
    robotSpot.value[0] = point.x; robotSpot.value[1] = point.z; robotSpot.value[2] = .46 * k; robotSpot.value[3] = live;
    U.trail.uHead.value = S.s; U.trail.uTime.value = S.time; U.trail.uAlpha.value = live; U.trail.uLift.value = lift; U.trail.uUpper.value = up;
    const top = GROUND + .40 * k;
    U.beam.uPos.value.set(point.x, top, point.z); U.beam.uTop.value = Math.max(.01, lift - top); U.beam.uTime.value = S.time; U.beam.uAlpha.value = live * up;
    U.nodes.uHead.value = S.s; U.nodes.uLift.value = lift; U.nodes.uPx.value = zoom * gl.getPixelRatio() * Math.max(1, k / 2.7); U.nodes.uAlpha.value = live * (.35 + .65 * up);
    U.card.uFrom.value.set(point.x + point.hx * .3 * k, GROUND + .36 * k, point.z + point.hz * .3 * k); U.card.uLift.value = lift; U.card.uScale.value = Math.min(2, k / 2.7) * 1.3;
    for (let i = 0; i < 3; i++) U.card.uCard.value[i].set(0, 0, 0, 0);
    let slot = 0;
    for (let i = gpu.shots.length - 1; i >= 0 && slot < 3; i--) {
      const q = gpu.shots[i], age = (S.s - q.s) / SPEED;
      if (age < 0 || age > 4.6) continue;
      const p = Math.min(1, age / 1.25), e = 1 - Math.pow(1 - p, 4);
      U.card.uCard.value[slot].set(e, Math.min(1, age / .18) * (1 - Math.max(0, Math.min(1, (age - 3.6) / 1))) * live * up, Math.max(0, 1 - age / .5), 1);
      U.card.uPlace.value[slot].set(q.x, q.z); U.card.uCell.value[slot].set(q.cell % 4, Math.floor(q.cell / 4)); slot++;
    }
  });
  const gl = useThree(s => s.gl);
  useEffect(() => {
    // a driver that rejects one of the robot's shaders gets the scene without it
    const previous = gl.debug.onShaderError;
    gl.debug.onShaderError = (context, program) => { console.warn("VimRobo: robot shader rejected", context.getProgramInfoLog(program)); onError(); };
    invalidate();
    return () => { gl.debug.onShaderError = previous; };
  }, [gl, invalidate, onError]);
  return <group ref={root}>
    <mesh geometry={gpu.G.quad} material={gpu.M.ground} frustumCulled={false} renderOrder={20} />
    <mesh geometry={gpu.G.trail} material={gpu.M.trail} frustumCulled={false} renderOrder={21} />
    <points geometry={gpu.G.nodes} material={gpu.M.nodes} frustumCulled={false} renderOrder={22} />
    <mesh geometry={gpu.G.body} material={gpu.M.body} frustumCulled={false} renderOrder={23} />
    <mesh geometry={gpu.G.beam} material={gpu.M.beam} frustumCulled={false} renderOrder={24} />
    <mesh geometry={gpu.G.card} material={gpu.M.card} frustumCulled={false} renderOrder={25} />
  </group>;
}

/** Downloads the robot in idle time, after the real scene is on screen. A failure only means no robot. */
export default function RobotDog(props: { scene: LayerScene; spread: RefObject<number>; tier: RobotTier; onTooSlow: () => void; onError: () => void }) {
  const { onError } = props;
  const [assets, setAssets] = useState<{ mesh: RobotMesh; photos: HTMLImageElement } | null>(null);
  useEffect(() => {
    let active = true;
    loadRobot().then(value => { if (active) setAssets(value); }).catch(error => { console.warn("VimRobo: continuing without the robot", error); if (active) onError(); });
    return () => { active = false; };
  }, [onError]);
  return assets ? <Robot {...props} {...assets} /> : null;
}
