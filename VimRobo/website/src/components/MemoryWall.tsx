import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import wall from "../data/memoryWall.json";
import { useReducedMotion } from "../hooks";
import { heroFraming } from "../engine/heroFraming";
import { behindPreview } from "../engine/sceneAssets";
import { RANK, warmImage } from "../engine/downloadQueue";

/**
 * The hero backdrop: rows of recorded frames drifting past, each one a memory.
 * Every so often a frame is recalled: it lights up, shows its timestamp, and the
 * particle field (engine/particleField) streams from it into the sandbox.
 */
const ROWS = 8, PER_ROW = 14;
// The sandbox's outline within its framing box (fractions), traced from the exploded view.
const SILHOUETTE = [[.1, -.06], [1.04, .3], [1.04, .77], [.88, 1], [-.07, .72], [-.1, .25]];
function insideSandbox(x: number, y: number) {
  let inside = false;
  for (let i = 0, j = SILHOUETTE.length - 1; i < SILHOUETTE.length; j = i++) {
    const [xi, yi] = SILHOUETTE[i], [xj, yj] = SILHOUETTE[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

// Absolute URL: a relative url() inside a custom property resolves against the
// stylesheet that uses it (assets/), not the page.
const hd = () => window.matchMedia("(min-width: 761px)").matches; // desktop gets the 4x atlas
const atlasURL = () => new URL(`${import.meta.env.BASE_URL}memory-wall/${hd() ? "atlas-hd" : "atlas"}.webp`, document.baseURI).href;
const atlasStyle = () => ({ "--atlas": `url("${atlasURL()}")` }) as CSSProperties;

export default function MemoryWall() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);       // its turn has come: the tiles ask for the atlas
  const [loaded, setLoaded] = useState(false);     // the atlas is there: frames can be recalled
  // Let the poster and 3D scene go first; the wall is atmosphere.
  useEffect(() => {
    let active = true;
    const start = () => { if (active) setReady(true); };
    const done = () => { if (active) setLoaded(true); };
    let timer = 0;
    const patience = new Promise<void>(resolve => { timer = window.setTimeout(resolve, 8000); });
    void Promise.race([behindPreview(), patience]).then(() => { if (active) void warmImage(atlasURL(), RANK.wall, hd() ? 931_000 : 241_000, start).then(done); });
    return () => { active = false; window.clearTimeout(timer); };
  }, []);

  const rows = useMemo(() => Array.from({ length: ROWS }, (_, r) => {
    const tiles = Array.from({ length: PER_ROW }, (_, k) => (r * 37 + k * 11) % wall.times.length);
    return { tiles, duration: 150 + (r % 3) * 40, reverse: r % 2 === 1, offset: -(r * 23) % 100 };
  }), []);

  useEffect(() => {
    const root = ref.current;
    if (!root || reduced || !loaded) return;
    let timer = 0;
    const recall = () => {
      timer = window.setTimeout(recall, 1100 + Math.random() * 900);
      if (document.hidden) return;
      const hero = root.getBoundingClientRect();
      if (hero.bottom < 0) return;
      if (root.querySelectorAll(".is-recalled").length >= 3) return;
      // Only frames clear of the sandbox, the headline (top left) and the framework cards (bottom left).
      const box = heroFraming(hero.width, hero.height).box;
      const title = root.parentElement?.querySelector(".hero-title")?.getBoundingClientRect();
      const candidates = [...root.querySelectorAll<HTMLElement>(".memory-tile:not(.is-recalled)")].filter(tile => {
        const b = tile.getBoundingClientRect();
        const x = b.left + b.width / 2 - hero.left, y = b.top + b.height / 2 - hero.top;
        if (x < b.width * .6 || x > hero.width - b.width * .6 || y < b.height * .6 || y > hero.height - b.height * .8) return false;
        const corners = [[b.left, b.top], [b.right, b.top], [b.left, b.bottom], [b.right, b.bottom], [b.left + b.width / 2, b.top + b.height / 2]];
        if (corners.some(([px, py]) => insideSandbox((px - hero.left - box.left) / box.width, (py - hero.top - box.top) / box.height))) return false;
        if (title && y < title.bottom - hero.top + b.height * .6 && x < title.right - hero.left + b.width * .4) return false;
        return !(x < Math.min(760, hero.width * .55) && y > hero.height - 200);
      });
      const tile = candidates[Math.floor(Math.random() * candidates.length)];
      if (!tile) return;
      tile.classList.add("is-recalled");
      window.setTimeout(() => tile.classList.remove("is-recalled"), 3400);
    };
    timer = window.setTimeout(recall, 1800);
    return () => window.clearTimeout(timer);
  }, [reduced, loaded]);

  // Positions are in the layout's logical 144 × 108 tile grid; the atlas image itself is
  // smaller and is stretched to fit (see .memory-tile background-size).
  const { columns } = wall, tw = 144, th = 108;
  return <div className={`memory-wall${ready ? " is-ready" : ""}`} ref={ref} style={ready ? atlasStyle() : undefined} aria-hidden="true">
    <div className="memory-rows">
    {rows.map((row, r) => (
      <div className="memory-row" key={r} style={{ "--row-duration": `${row.duration}s`, "--row-offset": `${row.offset}s`, animationDirection: row.reverse ? "reverse" : "normal" } as CSSProperties}>
        {[...row.tiles, ...row.tiles].map((index, k) => (
          <div className="memory-tile" key={k} data-time={wall.times[index]}
            style={{ "--tile-x": `${-(index % columns) * tw}px`, "--tile-y": `${-Math.floor(index / columns) * th}px` } as CSSProperties}/>
        ))}
      </div>
    ))}
    </div>
    <div className="memory-vignette"/>
  </div>;
}
