import { heroFraming } from "./heroFraming";
import type { GraphEdge } from "../data/scenarios";

/**
 * Layout and timing of the in-context relation graph.
 *
 * Folding the layers does not swap one picture for another: the six evidence nodes fly from
 * their places on the reasoning layer to a front-facing graph, then the relations are rebuilt
 * one retrieval at a time (robot → place → photograph → node → relation).
 */
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const smooth = (x: number) => { const q = clamp01(x); return q * q * q * (q * (6 * q - 15) + 10); };
export const easeOut = (x: number) => 1 - Math.pow(1 - clamp01(x), 4);

/** Where each node sits inside the graph area (0..1 across, 0..1 down): the order of their real
 *  places on the map from left to right, so every node stays above the place it came from. */
const SLOTS: [number, number][] = [[.185, .13], [0, .66], [.60, .84], [1, .55], [.775, .10], [.425, .02]];

export interface GraphFrame { zoom: number; x: number[]; y: number[]; cardWidth: number; cardHeight: number }

/** Front-facing node positions, in camera-plane units around the camera target. */
export function graphFrame(width: number, height: number): GraphFrame {
  const f = heroFraming(width, height), phone = width <= 520, { left, top, width: bw, height: bh } = f.box;
  const card = phone ? Math.max(43, width * .13) : Math.min(112, Math.max(76, bw * .092));
  const x0 = Math.max(left, 4) + card * .62, x1 = Math.min(left + bw, width - 10) - card * .62;
  // On phones the graph starts just under the view switch (see reserve() in heroFraming).
  const y0 = phone ? 202 + card * .46 : top + 4 + card * .52, y1 = phone ? Math.max(y0 + 64, Math.min(y0 + 150, top + bh * .36)) : Math.max(y0 + card * 1.15, top + bh * .455);
  const cx = width / 2 + f.offsetX, cy = height / 2 + f.offsetY;
  const px = SLOTS.map(([u]) => x0 + (x1 - x0) * u), py = SLOTS.map(([, v]) => y0 + (y1 - y0) * v);
  return { zoom: f.zoom, x: px.map(p => (p - cx) / f.zoom), y: py.map(p => (cy - p) / f.zoom), cardWidth: card / f.zoom, cardHeight: card / 1.2 / f.zoom };
}

export const TIMES = { first: .8, every: .55, photo: .85, relation: .6, draw: .6, verify: 5.5, end: 7.2 };
export const nodeTime = (index: number) => TIMES.first + index * TIMES.every;
export function edgeTime(edge: GraphEdge, index: (id: string) => number) {
  return nodeTime(Math.max(index(edge.from), index(edge.to))) + TIMES.relation + (edge.kind === "crosscheck" ? .28 : 0);
}
/** Node progress of the fold: each one leaves a little after the previous. */
export const foldAt = (fold: number, index: number) => smooth(fold * 1.3 - index * .05);

/** Written by the robot every frame so the graph can start its recalls from it. */
export const robotPlace = { x: 0, z: 0, height: 1, presence: 0 };
