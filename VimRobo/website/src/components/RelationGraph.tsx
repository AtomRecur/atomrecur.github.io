import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { RefObject } from "react";
import type { Scenario, Vec3 } from "../data/scenarios";
import type { ReasoningState } from "../engine/reasoning";
import robotFrames from "../data/robotFrames.json";
import { mapImage } from "../engine/sceneAssets";
import { clamp01, easeOut, edgeTime, foldAt, graphFrame, nodeTime, robotPlace, smooth, TIMES } from "../engine/relationGraph";

const SEGMENTS = 40, NODES = 6;
// how far each cross-check bows out of the straight line (photo heights, up positive)
const CROSS_LIFT = [0, 0, 0, .55, 0, -1.0, .75, 0, -.25, .5];
const ribbonVertex = (n: number) => `
  uniform vec3 uA[${n}]; uniform vec3 uB[${n}]; uniform vec4 uS[${n}]; uniform vec3 uUp; uniform vec2 uRes;
  attribute vec3 aR; varying float vT; varying float vW; varying float vLen; varying vec4 vS; varying float vKind;
  attribute float aKind;
  vec4 at(int i, float t){ vec3 c = (uA[i] + uB[i]) * .5 + uUp * uS[i].z; float u = 1. - t;
    return projectionMatrix * viewMatrix * vec4(uA[i] * u * u + c * 2. * u * t + uB[i] * t * t, 1.); }
  void main(){ int i = int(aR.z + .5); vT = aR.x; vW = aR.y; vS = uS[i]; vKind = aKind;
    vec4 p = at(i, aR.x), q = at(i, min(1., aR.x + .012)), o = at(i, max(0., aR.x - .012));
    vec2 d = normalize((q.xy - o.xy) * uRes + vec2(1e-5)); vLen = length((uB[i] - uA[i]));
    float w = aKind < .5 ? 6. : aKind < 1.5 ? 5. : aKind < 2.5 ? 5.5 : 9.;
    p.xy += vec2(-d.y, d.x) * aR.y * w / uRes * 2.; p.z -= .12 * p.w; gl_Position = p; }`;
const ribbonFragment = `
  float sq(float x){ return x * x; }
  vec4 lit(vec3 c, float a){ c = clamp(c, 0., 1.); return vec4(c, clamp(max(a, max(c.r, max(c.g, c.b))), 0., 1.)); }
  uniform float uTime, uWin; varying float vT; varying float vW; varying float vLen; varying vec4 vS; varying float vKind;
  void main(){
    float head = vS.x, a = vS.y; if (vT > head || a < .004) discard;
    float w = abs(vW) / (head < .999 ? clamp((head - vT) * 22. + .12, .12, 1.) : 1.), core = smoothstep(.30, .12, w), halo = exp(-w * w * 6.) * smoothstep(1., .5, w);
    float tip = head < .999 ? exp(-(head - vT) * 16.) : 0.; vec3 c; float body, glow = halo * .16, hot = 0.;
    if (vKind < .5) { c = vec3(.70,.96,.90); body = core * .78; float s = fract(uTime * .22 - vS.w); hot = exp(-sq((vT - s * 1.2 + .1) * 14.)); }
    else if (vKind < 1.5) { c = vec3(.95,.78,.49); body = core * .62 * smoothstep(.42, .5, abs(fract(vT * max(2., vLen * 3.4)) - .5) * 2. * .9 + .06); float s = fract(-uTime * .15 + vS.w); hot = exp(-sq((vT - s) * 16.)) * .7; }
    else if (vKind < 2.5) { c = vec3(.45,.92,.96); body = core * .16; float s = fract(uTime * .42 + vS.w); hot = exp(-sq((vT - s) * 7.)) * .45 + tip; glow *= .6; }
    else { c = vec3(.38,.78,1.); float tail = exp(-(head - vT) * 4.2); body = core * tail; hot = exp(-(head - vT) * 26.) * 1.6; glow = halo * tail * .55; }
    float win = vKind < 1.5 ? exp(-sq((vT - fract(uWin) * 1.5 + .25) * 5.)) * step(.001, uWin) * step(uWin, .999) : 0.;
    float l = body + glow + halo * (hot * .75 + tip * .9 + win * .8) + core * (hot * .8 + tip + win * .7);
    vec3 col = mix(c, vec3(1.), clamp((hot + tip + win) * core * .75, 0., 1.)) * l * a;
    gl_FragColor = lit(col, body * a * .55);
  }`;
const photoVertex = `
  uniform vec3 uPos[${NODES}]; uniform vec4 uP[${NODES}]; uniform vec2 uCell[${NODES}]; uniform vec3 uTint[${NODES}]; uniform vec2 uSize;
  attribute vec3 aQ; varying vec2 vQ; varying vec2 vCell; varying vec4 vP; varying vec3 vTint;
  void main(){ int i = int(aQ.z + .5); vQ = aQ.xy; vCell = uCell[i]; vP = uP[i]; vTint = uTint[i];
    vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    vec3 p = uPos[i] + (right * aQ.x * uSize.x + up * aQ.y * uSize.y) * .5 * 1.34 * vP.x;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); gl_Position.z -= .16 * gl_Position.w; }`;
const photoFragment = `
  float sq(float x){ return x * x; }
  vec4 lit(vec3 c, float a){ c = clamp(c, 0., 1.); return vec4(c, clamp(max(a, max(c.r, max(c.g, c.b))), 0., 1.)); }
  uniform sampler2D uMap; varying vec2 vQ; varying vec2 vCell; varying vec4 vP; varying vec3 vTint;
  float box(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
  void main(){ if (vP.y < .004) discard; vec2 p = vQ * 1.34 * vec2(1.2, 1.); float d = box(p, vec2(1.2, 1.), .16), aa = fwidth(d);
    float inside = smoothstep(aa, -aa, d), border = smoothstep(.055 + aa, .055 - aa, abs(d + .055));
    vec2 uv = (vCell + clamp(vec2(p.x / 2.4 + .5, .5 - p.y * .5), .01, .99)) / 4.; uv.y = 1. - uv.y;
    vec3 photo = texture2D(uMap, uv).rgb; photo = mix(photo, vec3(.75,.95,1.), vP.z * .42);
    vec3 c = mix(photo, vTint, border * .85); float glow = exp(-max(d, 0.) * 9.) * (1. - inside) * (.30 + vP.w * .9);
    float a = inside * vP.y;
    gl_FragColor = lit(pow(max(c, 0.), vec3(1. / 2.2)) * a + vTint * glow * vP.y, a); }`;
const premultiplied = { transparent: true, depthWrite: false, depthTest: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, side: THREE.DoubleSide, toneMapped: false } as const;

export default function RelationGraph({ scenario, state, layout, spread, expanded, reduced, overlays, focus, photosReady }: {
  scenario: Scenario; state: ReasoningState; layout: Record<string, Vec3>; spread: RefObject<number>; expanded: boolean; reduced: boolean;
  overlays: Map<string, HTMLButtonElement>; focus: string | null; photosReady: boolean;
}) {
  const [photos, setPhotos] = useState<HTMLImageElement | null>(null);
  useEffect(() => {
    if (!photosReady) return;
    let active = true;
    mapImage("robot/frames.webp", "low").then(image => { if (active) setPhotos(image); }).catch(() => {});
    return () => { active = false; };
  }, [photosReady]);
  const nodes = scenario.nodes, index = useMemo(() => new Map(nodes.map((n, i) => [n.id, i])), [nodes]);
  const edges = state.visibleGraphEdges;
  const EVIDENCE = EVIDENCE_FRAMES;
  const gpu = useMemo(() => {
    const total = edges.length + NODES * 2, position: number[] = [], aR: number[] = [], aKind: number[] = [], idx: number[] = [];
    for (let e = 0; e < total; e++) {
      const kind = e < edges.length ? (edges[e].kind === "crosscheck" ? 1 : 0) : e < edges.length + NODES ? 2 : 3;
      for (let s = 0; s <= SEGMENTS; s++) for (const side of [-1, 1]) { position.push(0, 0, 0); aR.push(s / SEGMENTS, side, e); aKind.push(kind); }
      for (let s = 0; s < SEGMENTS; s++) { const v = (e * (SEGMENTS + 1) + s) * 2; idx.push(v, v + 1, v + 2, v + 1, v + 3, v + 2); }
    }
    const ribbon = new THREE.BufferGeometry();
    ribbon.setAttribute("position", new THREE.Float32BufferAttribute(position, 3)); ribbon.setAttribute("aR", new THREE.Float32BufferAttribute(aR, 3)); ribbon.setAttribute("aKind", new THREE.Float32BufferAttribute(aKind, 1)); ribbon.setIndex(idx);
    const quads = new THREE.BufferGeometry(), q: number[] = [], qi: number[] = [];
    for (let i = 0; i < NODES; i++) { for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) q.push(x, y, i); qi.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); }
    quads.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(NODES * 12), 3)); quads.setAttribute("aQ", new THREE.Float32BufferAttribute(q, 3)); quads.setIndex(qi);
    const V3 = (n: number) => Array.from({ length: n }, () => new THREE.Vector3()), V4 = (n: number) => Array.from({ length: n }, () => new THREE.Vector4());
    const U = {
      ribbon: { uA: { value: V3(total) }, uB: { value: V3(total) }, uS: { value: V4(total) }, uUp: { value: new THREE.Vector3(0, 1, 0) }, uRes: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 }, uWin: { value: 0 } },
      photo: { uPos: { value: V3(NODES) }, uP: { value: V4(NODES) }, uTint: { value: V3(NODES) }, uSize: { value: new THREE.Vector2(1, 1) }, uMap: { value: null as THREE.Texture | null },
        uCell: { value: EVIDENCE.map(f => { const c = Math.max(0, robotFrames.findIndex(r => r[0] === f)); return new THREE.Vector2(c % 4, Math.floor(c / 4)); }) } },
    };
    const M = { ribbon: new THREE.ShaderMaterial({ vertexShader: ribbonVertex(total), fragmentShader: ribbonFragment, uniforms: U.ribbon, ...premultiplied }),
      photo: new THREE.ShaderMaterial({ vertexShader: photoVertex, fragmentShader: photoFragment, uniforms: U.photo, ...premultiplied }) };
    return { ribbon, quads, U, M };
  }, [edges, EVIDENCE]);
  useEffect(() => () => { gpu.ribbon.dispose(); gpu.quads.dispose(); gpu.M.ribbon.dispose(); gpu.M.photo.dispose(); }, [gpu]);
  useEffect(() => {
    if (!photos) return;
    const t = new THREE.Texture(photos); t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
    gpu.U.photo.uMap.value = t;
    return () => { gpu.U.photo.uMap.value = null; t.dispose(); };
  }, [photos, gpu]);
  const invalidate = useThree(s => s.invalidate);
  useEffect(() => { invalidate(); }, [focus, photos, expanded, invalidate]);
  const groups = useRef<(THREE.Group | null)[]>([]);
  const sim = useRef({ tau: 99, time: 0, photos: 0 });
  const tmp = useMemo(() => ({ right: new THREE.Vector3(), up: new THREE.Vector3(), back: new THREE.Vector3(), p: Array.from({ length: NODES }, () => new THREE.Vector3()), q: new THREE.Quaternion(), flat: new THREE.Quaternion(), v: new THREE.Vector3() }), []);
  const written = useRef(new Map<string, string>());
  const fold0 = useRef(0);
  useFrame(({ camera, size, gl }, delta) => {
    const S = sim.current, fold = 1 - spread.current, dt = Math.min(delta, .05);
    if (expanded) { if (fold < .02) S.tau = 0; }
    else S.tau = reduced ? 99 : fold0.current <= .001 && fold > 0 && S.tau > 90 ? 0 : S.tau + dt;
    fold0.current = fold;
    S.time += dt;
    S.photos = gpu.U.photo.uMap.value ? reduced ? 1 : Math.min(1, S.photos + dt / .6) : 0;
    const frame = graphFrame(size.width, size.height), tau = S.tau, planar = smooth(fold * 1.15);
    camera.matrixWorld.extractBasis(tmp.right, tmp.up, tmp.back);
    const layerY = THREE.MathUtils.lerp(1.85, 5.25, spread.current), hasPhotos = S.photos;
    const U = gpu.U.ribbon, P = gpu.U.photo;
    U.uTime.value = S.time; gl.getDrawingBufferSize(U.uRes.value); U.uRes.value.divideScalar(Math.max(1, gl.getPixelRatio()));
    U.uUp.value.set(0, 1, 0).lerp(tmp.up, planar).normalize();
    U.uWin.value = fold > .9 ? clamp01((tau - TIMES.verify) / 1.3) : 0;
    P.uSize.value.set(frame.cardWidth, frame.cardHeight);
    const related = focus ? new Set([focus, ...edges.filter(e => e.from === focus || e.to === focus).flatMap(e => [e.from, e.to])]) : null;
    for (let i = 0; i < NODES; i++) {
      const node = nodes[i], base = layout[node.id], k = foldAt(fold, i), p = tmp.p[i];
      tmp.v.set(0, 2.5, 0).addScaledVector(tmp.right, frame.x[i]).addScaledVector(tmp.up, frame.y[i]).addScaledVector(tmp.back, 8);
      p.set(base[0], base[1] + layerY, base[2]).lerp(tmp.v, k).addScaledVector(tmp.up, Math.sin(Math.PI * k) * .55);
      const age = tau - nodeTime(i), arrive = easeOut(age / TIMES.photo), shown = planar * clamp01(age / .16) * hasPhotos;
      const dim = related && !related.has(node.id) ? .28 : 1;
      const g = groups.current[i];
      if (g) {
        g.position.copy(p); tmp.flat.identity(); g.quaternion.copy(tmp.flat.slerp(camera.quaternion, k));
        const hot = 1 + .9 * Math.exp(-Math.max(0, age) * 3) * (age > 0 ? planar : 0); g.scale.setScalar(hot * Math.max(.001, 1 - shown * smooth(arrive * 1.2 - .2)));
        g.children[0].rotation.x = -Math.PI / 2 * (1 - k); g.children[1].position.y = .04 * (1 - k); g.children[2].visible = k < .5;
      }
      // the photograph leaves its real place on the map and lands on the node
      P.uPos.value[i].set(base[0], .12, base[2]).addScaledVector(tmp.back, 8 * arrive).lerp(p, arrive).addScaledVector(tmp.up, Math.sin(Math.PI * arrive) * .7);
      const win = tau > TIMES.verify ? Math.exp(-Math.pow((tau - TIMES.verify - .25 - i * .17) * 3, 2)) : 0;
      P.uP.value[i].set((.10 + .90 * arrive) * (1 + .06 * win), shown * (.35 + .65 * dim), Math.max(0, 1 - Math.max(0, age) / .6) * planar, Math.max(win, related?.has(node.id) ? .5 : 0, i === 5 && tau > TIMES.verify + 1 ? .35 : 0));
      if (state.activeNodeIds.includes(node.id)) P.uTint.value[i].set(.62, .95, .80); else if (state.revisitedNodeIds.includes(node.id)) P.uTint.value[i].set(.92, .76, .48); else P.uTint.value[i].set(.60, .80, .92);
      // thread: place → node, and the robot's recall: robot → place
      const t = edges.length + i, r = t + NODES;
      U.uA.value[t].set(base[0], .06, base[2]); U.uB.value[t].copy(p).addScaledVector(tmp.up, -frame.cardHeight * .5 * shown); U.uS.value[t].set(clamp01(age / .6), planar * clamp01(age / .2) * (.85 - .5 * smooth((age - .9) / .8)) * dim, 0, i * .37);
      const q = clamp01((age + .5) / .55);
      U.uA.value[r].set(robotPlace.x, robotPlace.height, robotPlace.z); U.uB.value[r].set(base[0], .06, base[2]);
      U.uS.value[r].set(q, planar * robotPlace.presence * clamp01((age + .5) / .08) * (1 - smooth((age - .1) / .45)), 1.1 + .06 * U.uA.value[r].distanceTo(U.uB.value[r]), 0);
      const element = overlays.get(node.id);
      if (element) {
        tmp.v.copy(p).addScaledVector(tmp.right, -frame.cardWidth * .5 * shown * arrive).addScaledVector(tmp.up, frame.cardHeight * .5 * shown * arrive + .3 * (1 - k)).project(camera);
        const s = 1 - .18 * shown * arrive, value = `translate3d(${((tmp.v.x + 1) * size.width / 2).toFixed(2)}px,${((1 - tmp.v.y) * size.height / 2).toFixed(2)}px,0) translate(-50%,-50%) scale(${s.toFixed(3)})`;
        if (written.current.get(node.id) !== value) { element.style.transform = value; element.style.visibility = "visible"; written.current.set(node.id, value); }
        const o = dim.toFixed(2); if (element.dataset.o !== o) { element.dataset.o = o; element.style.opacity = o; }
      }
    }
    edges.forEach((edge, e) => {
      const a = index.get(edge.from)!, b = index.get(edge.to)!, cross = edge.kind === "crosscheck", grown = easeOut((tau - edgeTime(edge, id => index.get(id)!)) / TIMES.draw * .8);
      const dim = focus && edge.from !== focus && edge.to !== focus ? .12 : 1;
      U.uA.value[e].copy(tmp.p[a]); U.uB.value[e].copy(tmp.p[b]);
      const lift3 = cross ? 1.7 : .32, lift2 = cross ? CROSS_LIFT[e % CROSS_LIFT.length] * frame.cardHeight : 0;
      U.uS.value[e].set(1 - planar * (1 - grown), dim, THREE.MathUtils.lerp(lift3, lift2, planar), e * .31);
    });
  });
  return <group>
    <mesh geometry={gpu.ribbon} material={gpu.M.ribbon} frustumCulled={false} renderOrder={30} />
    {nodes.slice(0, NODES).map((node, i) => {
      const active = state.activeNodeIds.includes(node.id), revisit = state.revisitedNodeIds.includes(node.id), color = revisit ? "#f0c77d" : active ? "#eaffb8" : "#b0c2b5";
      return <group key={node.id} ref={g => { groups.current[i] = g; }}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} renderOrder={31}><ringGeometry args={[.21, .24, 48]} /><meshBasicMaterial color={color} transparent opacity={active || revisit ? 1 : .6} side={THREE.DoubleSide} depthTest={false} /></mesh>
        <mesh renderOrder={31}><sphereGeometry args={[.08, 16, 16]} /><meshBasicMaterial color={color} transparent toneMapped={false} depthTest={false} /></mesh>
        <mesh position={[0, -.25, 0]}><cylinderGeometry args={[.006, .006, .45, 4]} /><meshBasicMaterial color={color} transparent opacity={.3} /></mesh>
      </group>;
    })}
    <mesh geometry={gpu.quads} material={gpu.M.photo} frustumCulled={false} renderOrder={32} visible={!!photos} />
  </group>;
}

/** Recorded frames behind the six evidence nodes; spread across the map, also on narrow screens. */
export const EVIDENCE_FRAMES = [0, 1566, 4700, 7833, 9400, 12534];
