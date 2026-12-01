/**
 * A page-wide field of points that scatters and re-forms as you scroll.
 *
 * One fixed 2D canvas sits behind every section. When the shape changes, every
 * point gets a small outward kick and then springs to its place in the new one.
 *
 * Over the hero the points drift loosely, and streams carry each frame the
 * memory wall recalls into the sandbox.
 * Further down the page it loops between scattered and the "VimRobo" wordmark,
 * centred in the viewport and showing faintly through the translucent cards.
 */
import { heroFraming } from "./heroFraming";
import { heroSettled } from "./heroSettled";

type SceneId = "hero" | "pageWord" | "scatter";
type Rect = { left: number; top: number; width: number; height: number };

interface Scene {
  /** Number of points this shape uses; the rest of the field drifts as ambient dust. */
  count: number;
  /** Writes screen positions for points [0, count) into out (x, y pairs). */
  place(t: number, out: Float32Array, W: number, H: number, light: Float32Array): void;
  /** Colour index per point (into PALETTE). */
  colors: Uint8Array;
  /** Fine shapes read better without halos. */
  halos?: boolean;
  /** Point size multiplier. */
  scale?: number;
  /** Alpha multiplier for this shape. */
  bright?: number;
  /** Points from this index on track their targets tightly (flowing streams). */
  tightFrom?: number;
}

const PALETTE = ["#d7e6ef", "#abc6d8", "#7ddbd5", "#9fe6d2", "#e2c48c", "#c9b8f2"];
const TAU = Math.PI * 2;
const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

function anchorRect(selector: string): Rect | null {
  const el = document.querySelector(selector);
  if (!el) return null;
  const b = el.getBoundingClientRect();
  return { left: b.left, top: b.top, width: b.width, height: b.height };
}

function heroScene(n: number): Scene {
  // Streams that carry each frame the memory wall recalls (components/MemoryWall)
  // into the sandbox. Idle stream points rest loosely across the hero.
  const SLOTS = 3, perStream = Math.floor(n / SLOTS), count = SLOTS * perStream;
  const jx = new Float32Array(count), jy = new Float32Array(count), hx = new Float32Array(count), hy = new Float32Array(count);
  const colors = new Uint8Array(count);
  for (let i = 0; i < count; i++) {
    jx[i] = gauss() * 5; jy[i] = gauss() * 5; hx[i] = Math.random(); hy[i] = Math.random();
    colors[i] = i % perStream < 3 ? 4 : 3;
  }
  return {
    count, colors, tightFrom: 0,
    place(t, out, _W, _H, light) {
      const hero = anchorRect(".hero-sandbox");
      if (!hero) return;
      const f = heroFraming(hero.width, hero.height);
      const cx = hero.left + hero.width / 2 + f.offsetX, cy = hero.top + hero.height / 2 + f.offsetY;
      const sources = [...document.querySelectorAll(".memory-tile.is-recalled")].slice(0, SLOTS).map(el => el.getBoundingClientRect());
      for (let i = 0; i < count; i++) {
        const slot = Math.floor(i / perStream), src = sources[slot];
        if (!src) {
          out[i * 2] = hero.left + (hx[i] + Math.sin(t * .05 + i) * .02) * hero.width;
          out[i * 2 + 1] = hero.top + (hy[i] + Math.cos(t * .04 + i) * .02) * hero.height;
          light[i] = .45;
          continue;
        }
        // Quadratic path from the frame into the top of the stack, flowing continuously.
        const k = i % perStream;
        const s = (k / perStream + t * .32) % 1, e = s * s * (3 - 2 * s);
        const x0 = src.left + src.width / 2, y0 = src.top + src.height / 2;
        const x2 = cx + (slot - 1) * f.zoom * 1.6, y2 = cy - f.zoom * 2.4;
        const x1 = (x0 + x2) / 2 + (y2 - y0) * .25, y1 = Math.min(y0, y2) - f.zoom * 2.2;
        const u = 1 - e;
        out[i * 2] = u * u * x0 + 2 * u * e * x1 + e * e * x2 + jx[i] * (1 - e);
        out[i * 2 + 1] = u * u * y0 + 2 * u * e * y1 + e * e * y2 + jy[i] * (1 - e);
        light[i] = 1.1;
      }
    },
  };
}

/** "VimRobo" in points: on the stage above the footer, or centred in the viewport. */
function wordmarkScene(n: number): Scene {
  // Sampled from the display font on an offscreen canvas, in unit coordinates.
  const ux: number[] = [], uy: number[] = [];
  const c = document.createElement("canvas"), w = 900, h = 220;
  c.width = w; c.height = h;
  const g = c.getContext("2d")!;
  g.font = 'italic 900 190px "VimRobo Display", Arial, sans-serif';
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff";
  g.fillText("VimRobo", w / 2, h / 2 + 6);
  const d = g.getImageData(0, 0, w, h).data;
  const cand: [number, number][] = [];
  for (let yy = 0; yy < h; yy += 2) for (let xx = 0; xx < w; xx += 2) if (d[(yy * w + xx) * 4 + 3] > 128) cand.push([xx, yy]);
  for (let i = cand.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [cand[i], cand[j]] = [cand[j], cand[i]]; }
  const count = Math.min(n, cand.length);
  for (let i = 0; i < count; i++) { ux.push(cand[i][0] / w - .5); uy.push(cand[i][1] / h - .5); }
  const colors = new Uint8Array(count);
  for (let i = 0; i < count; i++) colors[i] = Math.random() < .06 ? 4 : Math.random() < .22 ? 3 : 0;
  return {
    count, colors, halos: false, scale: .95, bright: 1.25,
    place(t, out, W, H) {
      // Prefer the empty stage above the footer once it is mostly on screen.
      const stage = anchorRect('[data-field-anchor="wordmark"]');
      const onStage = !!stage && stage.top > -stage.height * .3 && stage.top + stage.height < H + stage.height * .3;
      const width = onStage ? Math.min(stage!.width * .82, 980) : Math.min(W * .78, 1000), height = width * h / w;
      const cx = onStage ? stage!.left + stage!.width / 2 : W / 2, cy = onStage ? stage!.top + stage!.height / 2 : H * .54;
      for (let i = 0; i < count; i++) {
        out[i * 2] = cx + ux[i] * width + Math.sin(t * 1.3 + i) * .5;
        out[i * 2 + 1] = cy + uy[i] * height + Math.cos(t * 1.1 + i) * .5;
      }
    },
  };
}

/** Loops of [shape, seconds]: one over the hero, one for the rest of the page. */
const HERO_CYCLE: [SceneId, number][] = [["hero", 1]];
const PAGE_CYCLE: [SceneId, number][] = [["scatter", 4.5], ["pageWord", 7.5]];
const loopAt = (cycle: [SceneId, number][], elapsed: number): SceneId => {
  let phase = elapsed % cycle.reduce((sum, [, seconds]) => sum + seconds, 0);
  for (const [id, seconds] of cycle) { if (phase < seconds) return id; phase -= seconds; }
  return cycle[0][0];
};
const SCATTER: Scene = { count: 0, colors: new Uint8Array(0), place() {} };

export function startParticleField(canvas: HTMLCanvasElement, reduced: boolean) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const mobile = window.matchMedia("(max-width: 760px), (pointer: coarse)").matches;
  const N = mobile ? 1500 : 3300;
  const px = new Float32Array(N), py = new Float32Array(N), vx = new Float32Array(N), vy = new Float32Array(N);
  const size = new Float32Array(N), alpha = new Float32Array(N), phase = new Float32Array(N), delay = new Float32Array(N);
  const order = new Uint16Array(N);
  const glow = new Uint8Array(N);
  // Soft halo sprites for the brightest points, one per palette colour.
  const halos = PALETTE.map(color => {
    const c = document.createElement("canvas"); c.width = c.height = 32;
    const g = c.getContext("2d")!, gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    gr.addColorStop(0, color); gr.addColorStop(.3, color + "55"); gr.addColorStop(1, color + "00");
    g.fillStyle = gr; g.fillRect(0, 0, 32, 32); return c;
  });
  const target = new Float32Array(N * 2);
  const light = new Float32Array(N); // per-shape-point brightness, set by the scene
  const ambient = new Float32Array(N * 3); // home x, home y (fractions), speed
  let W = 0, H = 0, dpr = 1;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  for (let i = 0; i < N; i++) {
    px[i] = rand(0, W); py[i] = rand(0, H);
    const tier = Math.random();
    size[i] = tier < .62 ? rand(1, 1.6) : tier < .94 ? rand(1.6, 2.3) : rand(2.3, 3.1);
    alpha[i] = tier < .62 ? rand(.45, .7) : rand(.7, 1);
    glow[i] = tier >= .965 ? 1 : 0;
    phase[i] = rand(0, TAU);
    ambient[i * 3] = Math.random(); ambient[i * 3 + 1] = Math.random(); ambient[i * 3 + 2] = rand(.02, .06);
    order[i] = i;
  }
  const scale = mobile ? .45 : 1;
  // The wordmark only appears below the hero; building it here would hold up the hero's start.
  const hero = heroScene(Math.round(450 * scale));
  let wordmark: Scene | null = null;
  const buildWordmark = () => (wordmark = wordmarkScene(Math.round(3100 * scale)));
  const sceneFor = (id: SceneId) => id === "hero" ? hero : id === "scatter" ? SCATTER : wordmark ?? buildWordmark();
  void heroSettled.then(() => {
    const idle = window.requestIdleCallback ?? ((callback: () => void) => window.setTimeout(callback, 600));
    idle(() => { if (!wordmark) buildWordmark(); });
  });
  // Rebuild the wordmark once the display font is ready.
  document.fonts?.load('italic 900 100px "VimRobo Display"').then(() => {
    if (wordmark) buildWordmark();
  }).catch(() => {});

  let active: SceneId | null = null;
  const shuffle = () => { for (let i = N - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; } };
  // Each loop restarts from its first shape whenever you cross into its region.
  let region: "hero" | "page" | null = null, since = 0;
  // Development only: ?field=pageWord holds one shape for inspection; &snap places
  // points straight on their targets (useful in throttled previews).
  const params = import.meta.env.DEV ? new URLSearchParams(location.search) : null;
  const pinned = params?.get("field") as SceneId | null | undefined;
  const snap = !!params?.has("snap");
  const pick = (t: number): SceneId => {
    const explorer = document.querySelector("#explorer")?.getBoundingClientRect();
    const inHero = !explorer || explorer.bottom > H * .5;
    const next = inHero ? "hero" : "page";
    if (next !== region) { region = next; since = t; }
    if (pinned) return pinned;
    if (reduced) return inHero ? "hero" : "scatter";
    return loopAt(inHero ? HERO_CYCLE : PAGE_CYCLE, t - since);
  };
  const mouse = { x: -1e4, y: -1e4 };
  const onMove = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
  const onLeave = () => { mouse.x = mouse.y = -1e4; };

  let raf = 0, last = performance.now(), running = true;
  const start = performance.now();
  const frame = (now: number) => {
    const dt = Math.min(48, now - last) / 16.67; last = now;
    const t = (now - start) / 1000;
    const next = pick(t);
    if (next !== active) {
      const first = active === null;
      active = next; shuffle();
      for (let i = 0; i < N; i++) {
        delay[i] = now + (first ? rand(250, 1400) : rand(0, 520));
        if (!first) { const a = rand(0, TAU), k = rand(2, 7); vx[i] += Math.cos(a) * k; vy[i] += Math.sin(a) * k; }
      }
    }
    const scene = sceneFor(active);
    light.fill(1);
    scene.place(t, target, W, H, light);
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";
    for (let n = 0; n < N; n++) {
      const i = order[n];
      const inShape = n < scene.count;
      let tx: number, ty: number;
      if (inShape) { tx = target[n * 2]; ty = target[n * 2 + 1]; }
      else {
        const s = ambient[i * 3 + 2];
        tx = ((ambient[i * 3] + Math.sin(t * s + phase[i]) * .04) % 1) * W;
        ty = ((ambient[i * 3 + 1] + Math.cos(t * s * .8 + phase[i]) * .05) % 1) * H;
      }
      if (reduced || snap) { px[i] = tx; py[i] = ty; }
      else if (now >= delay[i]) {
        const tight = inShape && scene.tightFrom !== undefined && n >= scene.tightFrom;
        const k = tight ? .16 : inShape ? .018 : .006;
        const damp = Math.pow(tight ? .62 : .86, dt);
        vx[i] = (vx[i] + (tx - px[i]) * k * dt) * damp;
        vy[i] = (vy[i] + (ty - py[i]) * k * dt) * damp;
      } else { vx[i] *= Math.pow(.97, dt); vy[i] *= Math.pow(.97, dt); }
      if (!reduced && !mobile) {
        const dx = px[i] - mouse.x, dy = py[i] - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 9000) { const d = Math.sqrt(d2) || 1, f = (1 - d / 95) * 1.6; vx[i] += dx / d * f; vy[i] += dy / d * f; }
      }
      px[i] += vx[i] * dt; py[i] += vy[i] * dt;
      if (px[i] < -40 || px[i] > W + 40 || py[i] < -40 || py[i] > H + 40) { if (!inShape) continue; }
      const twinkle = reduced ? 1 : .72 + .28 * Math.sin(t * 1.6 + phase[i]);
      const color = inShape ? scene.colors[n] ?? 0 : 1;
      const lit = inShape ? light[n] : 1;
      ctx.globalAlpha = Math.min(1, alpha[i] * twinkle * lit * (inShape ? scene.bright ?? 1 : .42));
      const sz = size[i] * (inShape ? (scene.scale ?? 1) * (.7 + .35 * lit) : .75);
      if (glow[i] && inShape && scene.halos !== false) ctx.drawImage(halos[color], px[i] - sz * 4, py[i] - sz * 4, sz * 8, sz * 8);
      ctx.fillStyle = PALETTE[color];
      ctx.beginPath(); ctx.arc(px[i], py[i], sz / 2, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    if (running && !reduced) raf = requestAnimationFrame(frame);
  };
  const kick = () => { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(frame); };
  const onVisibility = () => { running = !document.hidden; if (running) kick(); else cancelAnimationFrame(raf); };
  const onResize = () => { resize(); if (reduced) kick(); };
  const onScroll = () => { if (reduced) kick(); };
  window.addEventListener("resize", onResize);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerleave", onLeave);
  document.addEventListener("visibilitychange", onVisibility);
  kick();
  return () => {
    running = false; cancelAnimationFrame(raf);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("pointermove", onMove);
    document.removeEventListener("pointerleave", onLeave);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}
