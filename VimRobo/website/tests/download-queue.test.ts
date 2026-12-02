import assert from "node:assert/strict";
import test from "node:test";
import { DownloadQueue, RANK } from "../src/engine/downloadQueue";
import { coldEdge, measureLine } from "../src/engine/line";

const turn = () => new Promise(resolve => setTimeout(resolve, 5));
function job(log: string[], name: string) {
  let finish!: (value: string) => void, fail!: (error: Error) => void;
  const run = () => { log.push(name); return new Promise<string>((resolve, reject) => { finish = resolve; fail = reject; }); };
  return { run, done: () => finish(name), fail: () => fail(new Error(name)) };
}

test("downloads start in order of importance, a few at a time, and the least important go last", async () => {
  const queue = new DownloadQueue(2), log: string[] = [];
  const [film, map, wall, robot, poster] = ["film", "map", "wall", "robot", "poster"].map(name => job(log, name));
  const results = [queue.add(film.run, RANK.idle), queue.add(map.run, RANK.map), queue.add(wall.run, RANK.wall), queue.add(robot.run, RANK.robot)];
  await turn(); assert.deepEqual(log, ["robot", "wall"], "what becomes due together is sorted first");
  results.push(queue.add(poster.run, RANK.poster)); await turn(); assert.deepEqual(log, ["robot", "wall"]);
  robot.done(); await turn(); assert.deepEqual(log, ["robot", "wall", "poster"]);
  wall.done(); await turn(); poster.done(); await turn(); assert.deepEqual(log, ["robot", "wall", "poster", "map"], "the film waits for the last of the others");
  map.done(); await turn(); assert.deepEqual(log, ["robot", "wall", "poster", "map", "film"]);
  film.done();
  assert.deepEqual(await Promise.all(results), ["film", "map", "wall", "robot", "poster"]);
});

test("the next file is asked for just early enough to arrive when the line becomes free", async () => {
  let now = 1000;
  const line = { speed: 100, wait: 30 };                 // 100 bytes per ms, 30 ms until an answer begins
  const queue = new DownloadQueue(1, () => line, () => now), log: string[] = [];
  const jobs = ["small", "large", "next"].map(name => job(log, name));
  void queue.add(jobs[0].run, RANK.map, 1000);           // arrives at 1040
  void queue.add(jobs[1].run, RANK.map, 20000);          // 1040 - 1.5 * 30 < now: asked for at once, arrives at 1240
  void queue.add(jobs[2].run, RANK.map, 1000);           // due at 1240 - 45
  await turn(); assert.deepEqual(log, ["small", "large"]);
  now = 1100; jobs[0].done(); await turn(); assert.deepEqual(log, ["small", "large"]);
  now = 1196; await new Promise(resolve => setTimeout(resolve, 120)); assert.deepEqual(log, ["small", "large", "next"]);
});

test("a failed download frees its place and reports its error", async () => {
  const queue = new DownloadQueue(1), log: string[] = [];
  const bad = job(log, "bad"), good = job(log, "good");
  const first = queue.add(bad.run, RANK.map), second = queue.add(good.run, RANK.map);
  await turn(); bad.fail();
  await assert.rejects(first, /bad/);
  await turn(); good.done();
  assert.equal(await second, "good");
  await assert.rejects(queue.add(() => { throw new Error("threw"); }, RANK.map), /threw/);
});

test("the line is judged from what has already been downloaded", () => {
  const file = (asked: number, wait: number, took: number, size: number, transferred = size) => ({ requestStart: asked, responseStart: asked + wait, responseEnd: asked + wait + took, transferSize: transferred, encodedBodySize: size });
  assert.deepEqual(measureLine([file(10, 1, 1, 190_000, 0)]), { speed: Infinity, wait: 0 }, "a returning visitor has the files");
  assert.deepEqual(measureLine([file(10, 350, 1, 190_000, 300), file(10, 350, 2, 25_000)]), { speed: Infinity, wait: 350 }, "or only asks whether they changed");
  // side by side: both files arrive between 90 and 290
  assert.deepEqual(measureLine([file(10, 80, 150, 70_000), file(10, 80, 200, 130_000)]), { speed: 1000, wait: 80 });
  // the last file alone shows the line's speed; the slowest answer does not count
  assert.deepEqual(measureLine([file(10, 350, 10, 70_000), file(10, 340, 5, 30_000), file(10, 700, 10, 125_000), file(10, 360, 0, 0)]), { speed: 12_500, wait: 340 });
  const page = (trip: number, wait: number) => ({ connectStart: 5, secureConnectionStart: 5 + trip, connectEnd: 5 + 2 * trip, requestStart: 6 + 2 * trip, responseStart: 6 + 2 * trip + wait });
  const desk = false, hand = true;
  assert.equal(coldEdge(page(10, 400), { downlink: 10, rtt: 50 }, hand), true, "a quick line, known");
  assert.equal(coldEdge(page(80, 400), { downlink: 10, rtt: 100 }, desk), true);
  assert.equal(coldEdge(page(10, 400), { downlink: 1.65, rtt: 250 }, desk), true, "Chrome's default estimate on a desktop close to the edge");
  assert.equal(coldEdge(page(10, 400), undefined, desk), true, "a browser without an estimate");
  assert.equal(coldEdge(page(10, 400), { downlink: 1.65, rtt: 250 }, hand), false, "a phone might be on a slow network");
  assert.equal(coldEdge(page(10, 400), undefined, hand), false);
  assert.equal(coldEdge(page(80, 400), undefined, desk), false, "far away, nothing known");
  assert.equal(coldEdge(page(10, 15), { downlink: 10, rtt: 50 }, desk), false, "the edge had it");
  assert.equal(coldEdge(page(250, 255), { downlink: 10, rtt: 300 }, desk), false, "far away is not cold");
  assert.equal(coldEdge(page(10, 400), { downlink: 10, rtt: 50, saveData: true }, desk), false);
  assert.equal(coldEdge(undefined, { downlink: 10 }, desk), false);
});
