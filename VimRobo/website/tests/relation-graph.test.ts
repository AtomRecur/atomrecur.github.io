import assert from "node:assert/strict";
import test from "node:test";
import { deepSearchScenario } from "../src/data/deepSearch";
import { edgeTime, foldAt, graphFrame, nodeTime, TIMES } from "../src/engine/relationGraph";
import { heroFraming } from "../src/engine/heroFraming";

const SIZES = [[1920, 1000], [1440, 820], [1280, 720], [1024, 700], [820, 1060], [520, 800], [430, 820], [390, 760], [360, 560]];

test("graph cards stay on screen, below the headline, and never overlap each other", () => {
  for (const [w, h] of SIZES) {
    const g = graphFrame(w, h), f = heroFraming(w, h), cx = w / 2 + f.offsetX, cy = h / 2 + f.offsetY;
    const card = { w: g.cardWidth * g.zoom, h: g.cardHeight * g.zoom };
    const at = g.x.map((x, i) => [cx + x * g.zoom, cy - g.y[i] * g.zoom]);
    for (const [x, y] of at) {
      assert.ok(x - card.w / 2 >= 0 && x + card.w / 2 <= w, `${w}x${h}: card leaves the screen sideways (${x})`);
      assert.ok(y - card.h / 2 >= (w <= 520 ? 190 : 60), `${w}x${h}: card under the headline (${y})`);
    }
    for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++)
      assert.ok(Math.abs(at[i][0] - at[j][0]) > card.w * .98 || Math.abs(at[i][1] - at[j][1]) > card.h * .98, `${w}x${h}: E${i + 1} covers E${j + 1}`);
  }
});

test("relations appear only after both of their nodes, and all before the verification", () => {
  const index = (id: string) => deepSearchScenario.nodes.findIndex(n => n.id === id);
  for (const edge of deepSearchScenario.edges) {
    const t = edgeTime(edge, index);
    assert.ok(t > nodeTime(index(edge.from)) && t > nodeTime(index(edge.to)));
    assert.ok(t + TIMES.draw <= TIMES.verify + .01, `${edge.from}-${edge.to}`);
  }
  assert.ok(TIMES.verify < TIMES.end && TIMES.end < 10, "finishes before the view unfolds again");
});

test("folding starts and ends exactly on the two layouts", () => {
  for (let i = 0; i < 6; i++) { assert.equal(foldAt(0, i), 0); assert.equal(foldAt(1, i), 1); }
});
