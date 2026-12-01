// Builds public/robot/dog.vdg.gz: a ~4k-triangle quadruped for the hero sandbox.
// Input: assets/dog of the teaser project (Unitree Go2 from mujoco_menagerie, BSD-3-Clause,
// lettering already removed). Only four parts are stored (trunk, hip, thigh, calf); the page
// mirrors them into four legs.
// Usage: node scripts/build-robot.mjs /path/to/teaser_video/assets/dog
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { createRequire } from "node:module";
const website = dirname(dirname(fileURLToPath(import.meta.url)));
const require = createRequire(import.meta.url);
const { MeshoptSimplifier } = require(process.env.MESHOPT ?? "meshoptimizer");
await MeshoptSimplifier.ready;
const src = process.argv[2];
const meta = JSON.parse(readFileSync(join(src, "dog.js"), "utf8").match(/=\s*(\{.*\});/s)[1]);
const bin = readFileSync(join(src, "dog.bin"));
const view = new DataView(bin.buffer, bin.byteOffset, bin.byteLength), n = meta.vertexCount;
const P = i => [view.getFloat32(i * 24, true), view.getFloat32(i * 24 + 4, true), view.getFloat32(i * 24 + 8, true)];
const ao = i => view.getUint8(i * 24 + 16) / 255, mat = i => view.getUint8(i * 24 + 17), part = i => view.getUint8(i * 24 + 18);
const idx = i => view.getUint32(n * 24 + i * 4, true);
// triangle budget per (part, material): shell, dark, rubber, glass, light, alloy
const budget = { "0:0": 900, "0:1": 170, "0:2": 60, "0:3": 90, "0:4": 46, "1:1": 190, "1:5": 70, "2:0": 190, "2:1": 110, "3:5": 120, "3:2": 70 };
const groups = new Map();
for (let t = 0; t < meta.indexCount; t += 3) {
  const a = idx(t), b = idx(t + 1), c = idx(t + 2), k = `${part(a)}:${mat(a)}`;
  if (!(k in budget)) continue;
  if (Math.max(ao(a), ao(b), ao(c)) < .035) continue;             // hidden inside the robot
  (groups.get(k) ?? groups.set(k, []).get(k)).push(a, b, c);
}
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const verts = [], tris = [], lookup = new Map(), parts = [];
for (let p = 0; p < 4; p++) {
  const startTri = tris.length / 3;
  for (const [k, list] of groups) {
    const [gp, gm] = k.split(":").map(Number);
    if (gp !== p) continue;
    const map = new Map(), pos = [], aos = [], I = [];               // weld by position
    for (const v of list) {
      const q = P(v), key = q.map(x => Math.round(x * 4e4)).join();
      let j = map.get(key);
      if (j === undefined) { j = pos.length / 3; map.set(key, j); pos.push(...q); aos.push([0, 0]); }
      aos[j][0] += ao(v); aos[j][1]++; I.push(j);
    }
    const X = new Float32Array(pos);
    let [R] = MeshoptSimplifier.simplify(new Uint32Array(I), X, 3, budget[k] * 3, 1);
    if (R.length > budget[k] * 3 * 1.25) {                           // topology is exhausted: cluster what is left
      let lo = .0005, hi = .05;
      const cluster = cell => {
        const cells = new Map(), rep = new Map();
        for (const j of R) { const c = [0, 1, 2].map(d => Math.round(X[j * 3 + d] / cell)).join(); let m = cells.get(c); if (!m) cells.set(c, m = { j, s: [0, 0, 0], n: 0 }); rep.set(j, m.j); }
        const out = []; for (let t = 0; t < R.length; t += 3) { const f = [rep.get(R[t]), rep.get(R[t + 1]), rep.get(R[t + 2])]; if (f[0] !== f[1] && f[1] !== f[2] && f[0] !== f[2]) out.push(...f); }
        return out;
      };
      for (let n = 0; n < 18; n++) { const mid = (lo + hi) / 2; if (cluster(mid).length > budget[k] * 3) lo = mid; else hi = mid; }
      R = cluster(hi);
    }
    const at = j => [X[j * 3], X[j * 3 + 1], X[j * 3 + 2]], faces = [];
    for (let t = 0; t < R.length; t += 3) {
      const f = [R[t], R[t + 1], R[t + 2]], nn = cross(sub(at(f[1]), at(f[0])), sub(at(f[2]), at(f[0])));
      if (Math.hypot(...nn) > 1e-9) faces.push({ f, n: nn, u: norm(nn) });
    }
    const around = new Map(); faces.forEach(F => F.f.forEach(j => (around.get(j) ?? around.set(j, []).get(j)).push(F)));
    for (const F of faces) for (const j of F.f) {
      let s = [0, 0, 0]; for (const G of around.get(j)) if (dot(F.u, G.u) > .55) s = [s[0] + G.n[0], s[1] + G.n[1], s[2] + G.n[2]];
      const nn = norm(s).map(x => Math.round(x * 127)), a = Math.round(Math.min(1, aos[j][0] / aos[j][1] * 1.15) * 31);
      const rec = [...at(j).map(x => Math.round(x / .4 * 32767)), ...nn, (gm << 5) | a], key = p + "|" + rec.join();
      let id = lookup.get(key); if (id === undefined) { id = verts.length; lookup.set(key, id); verts.push(rec); }
      tris.push(id);
    }
  }
  parts.push({ startTri, tris: tris.length / 3 - startTri });
}
// layout: u32 vertexCount, 4×u32 triangle counts, int16 xyz[], int8 normal[], u8 material|ao[], u16 index[]
const N = verts.length, out = Buffer.alloc(20 + N * 10 + tris.length * 2);
out.writeUInt32LE(N, 0); parts.forEach((q, i) => out.writeUInt32LE(q.tris, 4 + i * 4));
let o = 20;
for (const v of verts) for (let c = 0; c < 3; c++) { out.writeInt16LE(v[c], o); o += 2; }
for (const v of verts) for (let c = 3; c < 6; c++) out.writeInt8(v[c], o++);
for (const v of verts) out.writeUInt8(v[6], o++);
for (const t of tris) { out.writeUInt16LE(t, o); o += 2; }
const gz = gzipSync(out, { level: 9 });
writeFileSync(join(website, "public/robot/dog.vdg.gz"), gz);
copyFileSync(join(src, "LICENSE"), join(website, "public/licenses/unitree-go2-BSD-3-Clause.txt"));
console.log(`${N} vertices, stored ${parts.map(q => q.tris)} triangles, drawn ${parts[0].tris + 4 * (parts[1].tris + parts[2].tris + parts[3].tris)}; ${out.length} bytes, gzip ${gz.length}`);
