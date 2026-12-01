import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { gunzipSync } from "node:zlib";
import { buildPath, decodeRobot, FrameGovernor, poseRobot, ROBOT_BONES } from "../src/engine/robotDog";
import shell from "../src/data/sceneShell.json";
import frames from "../src/data/robotFrames.json";

const route = shell.route.map(([x, y, z]): [number, number, number] => [x, y, z]);
const gz = readFileSync(new URL("../public/robot/dog.vdg.gz", import.meta.url));
const raw = gunzipSync(gz);

test("the robot stays a small, bounded download", () => {
  const photos = readFileSync(new URL("../public/robot/frames.webp", import.meta.url));
  assert.ok(gz.length < 32_000 && photos.length < 80_000, `${gz.length} + ${photos.length}`);
  const mesh = decodeRobot(Uint8Array.from(raw).buffer);
  assert.ok(mesh.index.length / 3 < 4500);
  assert.ok(mesh.index.every(i => i < mesh.position.length / 3));
  assert.ok(mesh.info.every((v, i) => i % 4 !== 0 || v < ROBOT_BONES));
  assert.throws(() => decodeRobot(Uint8Array.from(raw.subarray(0, raw.length - 3)).buffer));
});

test("the path follows the recorded route at an even step", () => {
  const path = buildPath(route), p = { x: 0, z: 0, hx: 0, hz: 0 };
  assert.ok(Math.abs(path.length - 48.4) < 2, String(path.length));
  for (let s = 0; s <= path.length; s += .5) {
    path.at(s, p);
    assert.ok(Math.abs(Math.hypot(p.hx, p.hz) - 1) < 1e-6);
    assert.ok(Math.min(...route.map(q => Math.hypot(q[0] - p.x, q[2] - p.z))) < .25);
  }
  assert.equal(frames.length, 16);
});

test("every pose is finite and stance feet do not slide", () => {
  const m = new Float32Array(ROBOT_BONES * 16), k = 2.7, speed = .35, p = { x: 0, z: 0, hx: 1, hz: 0 };
  const foot = (leg: number) => { const o = (3 + 3 * leg) * 16; return [0, 1, 2].map(r => m[o + 8 + r] * -.213 + m[o + 12 + r]); };
  let previous: number[][] | null = null, gait = 0;
  for (let i = 0; i < 240; i++) {
    const dt = 1 / 60; p.x += speed * k * dt; gait += dt * (3.3 * (1 - Math.exp(-speed / .95)) + .0001);
    poseRobot(m, p, .05, k, gait, speed, i * dt);
    assert.ok(m.every(Number.isFinite));
    const now = [0, 1, 2, 3].map(foot);
    const still = previous ? now.filter((f, j) => f[1] < .05 + .03 * k && Math.hypot(f[0] - previous![j][0], f[2] - previous![j][2]) < .012 * k).length : 2;
    assert.ok(still >= 1, `frame ${i}: no foot is planted`);
    previous = now;
  }
});

test("the governor only reacts to sustained slowness", () => {
  const calm = new FrameGovernor(30); for (let i = 0; i < 600; i++) assert.equal(calm.push(i % 20 ? 16.7 : 60), false);
  const slow = new FrameGovernor(30); let fired = false; for (let i = 0; i < 80; i++) fired ||= slow.push(45); assert.equal(fired, true);
  const idle = new FrameGovernor(30); for (let i = 0; i < 200; i++) assert.equal(idle.push(900), false);
  // while the page loads, one second of hesitation is not held against the device; three seconds are
  const loading = new FrameGovernor(30, 72); for (let i = 0; i < 50; i++) assert.equal(loading.push(45), false);
  fired = false; for (let i = 0; i < 80; i++) fired ||= loading.push(45); assert.equal(fired, true);
});
