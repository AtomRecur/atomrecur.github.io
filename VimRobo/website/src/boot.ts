/**
 * Runs inline in the pre-rendered page, before any bundle arrives (built into index.html by
 * scripts/prerender.mjs):
 *  - puts the hero poster exactly where the 3D scene will appear, and lets it fade in once loaded;
 *  - requests the scene's preview data: at once from a cold edge, otherwise when the scripts are nearly there.
 */
import { heroFraming } from "./engine/heroFraming";
import { installEarlyData } from "./engine/earlyData";
import { coldEdge } from "./engine/line";

const canvas = document.querySelector<HTMLElement>(".sandbox-canvas");
const poster = canvas?.querySelector<HTMLImageElement>(".scene-poster");
if (canvas && poster) {
  const { box } = heroFraming(canvas.clientWidth, canvas.clientHeight);
  poster.style.left = `${box.left}px`;
  poster.style.top = `${box.top}px`;
  poster.style.width = `${box.width}px`;
  poster.style.height = `${box.height}px`;
  const show = () => { poster.dataset.shown = ""; };
  if (poster.complete && poster.naturalWidth) show();
  else poster.addEventListener("load", show, { once: true });
}

// All bundles run over one connection and advance together: when the first large ones are complete,
// what is left of the rest is about one round trip's worth of data. A cold edge is slow to answer, so
// there the request goes out at once.
const early = installEarlyData();
const page = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
const link = (navigator as Navigator & { connection?: { downlink?: number; rtt?: number; saveData?: boolean } }).connection;
window.vimroboCold = coldEdge(page, link, matchMedia("(pointer: coarse)").matches);
if (window.vimroboCold) early.start();
else document.querySelector("link[data-early]")?.addEventListener("load", () => early.start(), { once: true });
