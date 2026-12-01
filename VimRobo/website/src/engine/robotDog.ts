/**
 * Pose and path of the quadruped that walks the recorded route in the hero sandbox.
 * Plain maths with no allocation per frame: analytic leg inverse kinematics and a trot
 * whose stance feet stay locked to the ground. Units: metres in the robot's own frame
 * (x forward, y left, z up), scaled into the scene by `k`.
 */
export type RobotTier = "high" | "lite" | "off";

export interface RobotPath { x: Float32Array; z: Float32Array; count: number; step: number; length: number; at: (s: number, out: PathPoint) => PathPoint }
export interface PathPoint { x: number; z: number; hx: number; hz: number }

/** Smooth the recorded poses and resample them evenly by distance. */
export function buildPath(route: [number, number, number][], step = .06): RobotPath {
  const n = route.length, sigma = 3, sx = new Float32Array(n), sz = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let a = 0, b = 0, w = 0;
    for (let k = -9; k <= 9; k++) {
      const q = Math.exp(-k * k / (2 * sigma * sigma)), p = route[Math.min(n - 1, Math.max(0, i + k))];
      a += p[0] * q; b += p[2] * q; w += q;
    }
    sx[i] = a / w; sz[i] = b / w;
  }
  const xs: number[] = [sx[0]], zs: number[] = [sz[0]];
  let left = step;
  for (let i = 1; i < n; i++) {
    const dx = sx[i] - sx[i - 1], dz = sz[i] - sz[i - 1], d = Math.hypot(dx, dz);
    let t = left;
    while (d > 0 && t <= d) { xs.push(sx[i - 1] + dx * t / d); zs.push(sz[i - 1] + dz * t / d); t += step; }
    left = t - d;
  }
  const x = Float32Array.from(xs), z = Float32Array.from(zs), count = x.length, length = (count - 1) * step;
  const at = (s: number, out: PathPoint) => {
    const read = (d: number, a: Float32Array) => {
      const f = Math.min(count - 1.001, Math.max(0, d / step)), i = Math.floor(f);
      return a[i] + (a[i + 1] - a[i]) * (f - i);
    };
    out.x = read(s, x); out.z = read(s, z);
    const dx = read(s + .45, x) - read(s - .45, x), dz = read(s + .45, z) - read(s - .45, z), l = Math.hypot(dx, dz) || 1;
    out.hx = dx / l; out.hz = dz / l;
    return out;
  };
  return { x, z, count, step, length, at };
}

const SX = [1, 1, -1, -1], SY = [1, -1, 1, -1], PHASE = [0, .5, .5, 0];
const L = .213, HIP_X = .1934, HIP_Y = .0465, THIGH_Y = .0955;
const BONES = 13;
export const ROBOT_BONES = BONES;

// column-major 3×4 rotation+translation products written straight into the uniform array
function compose(out: Float32Array, o: number, p: Float32Array, q: number, axis: 0 | 1, angle: number, tx: number, ty: number, tz: number) {
  const c = Math.cos(angle), s = Math.sin(angle);
  for (let r = 0; r < 3; r++) {
    const a = p[q + r], b = p[q + 4 + r], d = p[q + 8 + r];
    if (axis === 0) { out[o + r] = a; out[o + 4 + r] = b * c + d * s; out[o + 8 + r] = -b * s + d * c; }
    else { out[o + r] = a * c - d * s; out[o + 4 + r] = b; out[o + 8 + r] = a * s + d * c; }
    out[o + 12 + r] = a * tx + b * ty + d * tz + p[q + 12 + r];
  }
  out[o + 15] = 1;
}

/** Writes the 13 bone matrices for a robot standing at (x, z) with heading (hx, hz). */
export function poseRobot(out: Float32Array, p: PathPoint, groundY: number, k: number, gait: number, speed: number, time: number) {
  const freq = strideRate(speed), duty = .6, stride = speed > .01 ? Math.min(speed / freq * duty, .3) : 0;
  const w1 = 2 * Math.PI * gait, w2 = 2 * w1, act = Math.min(1, speed / .25);
  const h = .302 + act * .006 * Math.cos(w2 + .6) + (1 - act) * .004 * Math.sin(time * 2.4);
  const pitch = act * (-.02 + .016 * Math.sin(w2 + 1.2)), roll = act * .024 * Math.sin(w1 + .4), yaw = act * .022 * Math.sin(w1 + 1.9);
  // heading basis: forward f, left l (= up × f)
  const cy = Math.cos(yaw), sy = Math.sin(yaw), fx = p.hx * cy + p.hz * sy, fz = p.hz * cy - p.hx * sy;
  const cp = Math.cos(pitch), sp = Math.sin(pitch), cr = Math.cos(roll), sr = Math.sin(roll);
  const Fx = fx * cp, Fy = sp, Fz = fz * cp;
  const lx0 = fz, lz0 = -fx;
  const ux0 = Fy * lz0, uy0 = Fz * lx0 - Fx * lz0, uz0 = -Fy * lx0;
  const Lx = lx0 * cr + ux0 * sr, Ly = uy0 * sr, Lz = lz0 * cr + uz0 * sr;
  const Ux = ux0 * cr - lx0 * sr, Uy = uy0 * cr, Uz = uz0 * cr - lz0 * sr;
  out[0] = Fx * k; out[1] = Fy * k; out[2] = Fz * k; out[3] = 0;
  out[4] = Lx * k; out[5] = Ly * k; out[6] = Lz * k; out[7] = 0;
  out[8] = Ux * k; out[9] = Uy * k; out[10] = Uz * k; out[11] = 0;
  out[12] = p.x; out[13] = groundY + h * k; out[14] = p.z; out[15] = 1;
  for (let i = 0; i < 4; i++) {
    const q = ((gait + PHASE[i]) % 1 + 1) % 1;
    let x: number, lift = 0;
    if (q < duty) x = stride * (.5 - q / duty);
    else {
      const r = (q - duty) / (1 - duty);
      x = stride * (-.5 + r - Math.sin(2 * Math.PI * r) / (2 * Math.PI));
      lift = Math.pow(Math.sin(Math.PI * r), 1.4) * .07 * act;
    }
    // foot target in the heading frame, brought into the trunk frame
    const lx = HIP_X * SX[i] - .012 + (x - .02) * act, ly = .142 * SY[i], lz = .022 + lift - h;
    const wx = p.hx * lx + p.hz * ly, wz = p.hz * lx - p.hx * ly;
    const bx = wx * Fx + lz * Fy + wz * Fz, by = wx * Lx + lz * Ly + wz * Lz, bz = wx * Ux + lz * Uy + wz * Uz;
    const X = bx - HIP_X * SX[i], Y = by - HIP_Y * SY[i], d = THIGH_Y * SY[i];
    const reach = Math.sqrt(Math.max(Y * Y + bz * bz - d * d, 1e-4));
    const abduct = Math.atan2(bz, Y) - Math.atan2(-reach, d);
    const D = Math.min(Math.hypot(X, reach), 2 * L * .995);
    const knee = -Math.acos(Math.max(-1, Math.min(1, (D * D - 2 * L * L) / (2 * L * L))));
    const thigh = Math.atan2(-X, reach) - Math.atan2(L * Math.sin(knee), L + L * Math.cos(knee));
    const H = (1 + 3 * i) * 16;
    compose(out, H, out, 0, 0, abduct, HIP_X * SX[i], HIP_Y * SY[i], 0);
    compose(out, H + 16, out, H, 1, thigh, 0, d, 0);
    compose(out, H + 32, out, H + 16, 1, knee, 0, 0, -L);
  }
}
export const strideRate = (speed: number) => 3.3 * (1 - Math.exp(-speed / .95)) + .0001;

export interface RobotMesh { position: Float32Array; normal: Int8Array; info: Uint8Array; index: Uint16Array }
/** Expand the four stored parts into the 13 bones, mirroring the legs. */
export function decodeRobot(buffer: ArrayBuffer): RobotMesh {
  const view = new DataView(buffer), n = view.getUint32(0, true), tris = [0, 1, 2, 3].map(i => view.getUint32(4 + i * 4, true));
  const total = tris.reduce((a, b) => a + b, 0);
  if (!n || n > 65535 || buffer.byteLength !== 20 + n * 10 + total * 6) throw new Error("Invalid robot mesh");
  const pos = new Int16Array(buffer, 20, n * 3), nor = new Int8Array(buffer, 20 + n * 6, n * 3), mat = new Uint8Array(buffer, 20 + n * 9, n);
  const tri = (i: number) => view.getUint16(20 + n * 10 + i * 2, true);
  const drawn = tris[0] + 4 * (total - tris[0]);
  const position: number[] = [], normal: number[] = [], info: number[] = [], index = new Uint16Array(drawn * 3);
  let cursor = 0;
  const emit = (first: number, count: number, bone: number, mx: number, my: number) => {
    const seen = new Map<number, number>();
    for (let t = 0; t < count * 3; t++) {
      const v = tri(first * 3 + t);
      let id = seen.get(v);
      if (id === undefined) {
        id = position.length / 3; seen.set(v, id);
        position.push(pos[v * 3] / 32767 * .4 * mx, pos[v * 3 + 1] / 32767 * .4 * my, pos[v * 3 + 2] / 32767 * .4);
        normal.push(nor[v * 3] * mx, nor[v * 3 + 1] * my, nor[v * 3 + 2], 0);
        info.push(bone, mat[v] >> 5, Math.round((mat[v] & 31) / 31 * 255), 0);
      }
      index[cursor++] = id;
    }
  };
  emit(0, tris[0], 0, 1, 1);
  for (let leg = 0; leg < 4; leg++) {
    let first = tris[0];
    for (let part = 1; part < 4; part++) { emit(first, tris[part], part + 3 * leg, part === 1 ? SX[leg] : 1, SY[leg]); first += tris[part]; }
  }
  return { position: Float32Array.from(position), normal: Int8Array.from(normal), info: Uint8Array.from(info), index };
}

/** Shared with the point-cloud shaders: the lidar wave that sweeps the recorded points. x, z, radius, strength. */
export const robotWave = { value: [0, 0, 0, 0] as [number, number, number, number] };
/** Where the recorded points make room for the robot: x, z, radius, presence. */
export const robotSpot = { value: [0, 0, 1, 0] as [number, number, number, number] };

/** Who gets the robot, judged before anything is downloaded. */
export function robotTier(profile: { compact: boolean; saveData: boolean }, reduced: boolean): RobotTier {
  if (reduced || profile.saveData) return "off";
  const device = navigator as Navigator & { deviceMemory?: number };
  if ((device.deviceMemory ?? 8) <= 2 || (navigator.hardwareConcurrency ?? 8) <= 2) return "off";
  return profile.compact || (navigator.hardwareConcurrency ?? 8) < 6 ? "lite" : "high";
}

/** Steps the quality down, never up, when frames take too long. */
export class FrameGovernor {
  private slow = 0; private seen = 0;
  constructor(private readonly budgetMs: number) {}
  /** Returns true when the current tier is too heavy for this device. */
  push(ms: number): boolean {
    if (ms > 400) return false;                   // tab switch or long task, not a render cost
    if (++this.seen < 20) return false;           // ignore shader compilation and the first frames
    this.slow = Math.max(0, this.slow + (ms > this.budgetMs ? 1 : -.5));
    return this.slow > 24;
  }
}
