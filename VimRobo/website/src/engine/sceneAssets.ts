import type { LayerScene } from "../data/layerScene";
import { decodePointCloud } from "./pointCloud";
import type { PointCloud } from "./pointCloud";
import shell from "../data/sceneShell.json";
import { takeEarly } from "./earlyData";
import { downloads, RANK } from "./downloadQueue";

export interface SceneAssets {
  scene: LayerScene;
  environment?: PointCloud;
  scan: PointCloud;
  map: HTMLImageElement | ImageBitmap | null;
  pointSize: number;
}

const optimized = "capture-dense/optimized-v2/";
const shellScene: LayerScene = {
  ...shell,
  extentMeters: [shell.extentMeters[0], shell.extentMeters[1]],
  frames: shell.frames.map(frame => ({ ...frame, position: [frame.position[0], frame.position[1], frame.position[2]] })),
  route: shell.route.map(([x, y, z]): [number, number, number] => [x, y, z]),
};
const cache = new Map<string, Promise<unknown>>();
export const sceneAssetURL = (path: string) => new URL(path, document.baseURI).href;

export function cached<T>(key: string, load: () => Promise<T>): Promise<T> {
  let promise = cache.get(key) as Promise<T> | undefined;
  if (!promise) {
    promise = load().catch(error => { cache.delete(key); throw error; });
    cache.set(key, promise);
  }
  return promise;
}

async function bytes(path: string, priority: RequestPriority = "high") {
  const url = sceneAssetURL(path);
  let failure: unknown;
  const early = takeEarly(path);
  if (early) try { return await early; } catch { /* ask again below */ }
  for (let attempt = 0; attempt < 3; attempt++) {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), priority === "low" ? 180_000 : 30_000);
    try {
      const response = await fetch(url, { signal: controller.signal, priority, cache: attempt ? "reload" : "default" });
      if (!response.ok) throw new Error(`Scene asset ${response.status}: ${path}`);
      return await response.arrayBuffer();
    } catch (error) {
      failure = error;
    } finally { window.clearTimeout(timeout); }
    if (attempt < 2) await new Promise(resolve => window.setTimeout(resolve, 300 * (attempt + 1)));
  }
  throw failure;
}

export async function gunzipped(path: string, priority: RequestPriority) {
    let buffer = await bytes(path, priority);
    const signature = new Uint8Array(buffer, 0, Math.min(buffer.byteLength, 2));
    // Some CDNs transparently decompress; accept either representation.
    if (signature[0] === 0x1f && signature[1] === 0x8b) {
      if (typeof DecompressionStream !== "undefined") {
        buffer = await new Response(new Blob([buffer]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
      } else {
        const { gunzipSync } = await import("three/examples/jsm/libs/fflate.module.js");
        buffer = gunzipSync(new Uint8Array(buffer)).slice().buffer as ArrayBuffer;
      }
    }
    return buffer;
}

let decode: (buffer: ArrayBuffer) => PointCloud | Promise<PointCloud> = decodePointCloud;
/** The scene installs a worker-backed decoder for its large layers (engine/decodeWorker). */
export const setPointCloudDecoder = (decoder: typeof decode) => { decode = decoder; };

function cloud(file: string, priority: RequestPriority = "auto") {
  return cached(file, async () => decode(await gunzipped(optimized + file, priority)));
}

export function mapImage(path: string, priority: RequestPriority = "auto") {
  return cached(path, async () => {
    const data = await bytes(path, priority);
    const url = URL.createObjectURL(new Blob([data], { type: "image/webp" }));
    const image = new Image();
    image.src = url;
    try { await image.decode(); return image; }
    finally { URL.revokeObjectURL(url); }
  });
}

export function createSceneShell(): SceneAssets {
  return { scene: shellScene, scan: { positions: new Float32Array(0), pointCount: 0 }, map: null, pointSize: .044 };
}

/** Late previews/retries must never replace a sharper layer already on screen. */
export function mergeSceneAssets(current: SceneAssets, patch: Partial<SceneAssets>): SceneAssets {
  const next = { ...current, ...patch };
  if (patch.environment && (current.environment?.pointCount ?? 0) > patch.environment.pointCount) {
    next.environment = current.environment;
    next.pointSize = current.pointSize;
  }
  if (patch.scan && current.scan.pointCount > patch.scan.pointCount) next.scan = current.scan;
  if (patch.map && (current.map?.width ?? 0) > patch.map.width) next.map = current.map;
  return next;
}

/** Let the preview paint, then start background downloads in the next idle slot. */
export function scheduleSceneDetail(load: () => void): () => void {
  let idle: number | undefined;
  let timer: number | undefined;
  const frame = window.requestAnimationFrame(() => {
    if (typeof window.requestIdleCallback === "function") {
      idle = window.requestIdleCallback(load, { timeout: 200 });
    } else {
      timer = window.setTimeout(load, 0);
    }
  });
  return () => {
    window.cancelAnimationFrame(frame);
    if (idle !== undefined) window.cancelIdleCallback(idle);
    if (timer !== undefined) window.clearTimeout(timer);
  };
}

/** Reveal the real layers independently; one late file never hides the rest. */
export function loadPreviewParts(overview: boolean, apply: (patch: Partial<SceneAssets>) => void) {
  if (!overview) return loadScenePreview(false).then(apply);
  return Promise.all([
    cloud("environment-preview.vpc.gz").then(environment => apply({ environment })),
    cloud("scan-preview.vpc.gz").then(scan => apply({ scan })),
    mapTexture(optimized + "map-preview.webp").then(map => apply({ map })),
  ]);
}

const chromium = () => !!(navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands.some(({ brand }) => brand === "Chromium");
/**
 * A map ready to become a texture. Uploading an <img> makes the browser decode and flip it again on
 * the page's own thread; a flipped bitmap skips that. Chromium's bitmaps hold exactly the same
 * bytes (WebKit's lose precision under transparency), so only Chromium takes this path.
 */
function mapTexture(path: string, priority: RequestPriority = "auto"): Promise<HTMLImageElement | ImageBitmap> {
  if (typeof createImageBitmap !== "function" || !chromium()) return mapImage(path, priority);
  return cached("bitmap:" + path, async () => {
    const blob = new Blob([await bytes(path, priority)], { type: "image/webp" });
    return createImageBitmap(blob, { imageOrientation: "flipY", premultiplyAlpha: "none", colorSpaceConversion: "none" });
  }).catch(() => mapImage(path, priority));
}

let previewArrivals = 0;
let announceNearlyDone: () => void;
/** Resolves when all but the last (largest) preview part have arrived. */
export const previewNearlyDone = new Promise<void>(resolve => { announceNearlyDone = resolve; });
/** When the next files may be asked for: with the preview where every answer is slow to begin, otherwise behind it. */
export const behindPreview = () => window.vimroboCold ? Promise.resolve() : previewNearlyDone;
const arrived = <T,>(part: Promise<T>) => { const count = () => { if (++previewArrivals >= 2) announceNearlyDone(); }; part.then(count, count); return part; };

/** All small first-view assets start together, before the Three.js chunk arrives. */
export function loadScenePreview(overview = true): Promise<SceneAssets> {
  return cached(`preview:${overview}`, async () => {
    if (!overview) {
      const scene = JSON.parse(new TextDecoder().decode(await bytes("capture/scene.json"))) as LayerScene;
      return { scene, scan: { positions: new Float32Array(scene.positions), pointCount: scene.pointCount },
        map: await mapImage("capture/" + scene.baseMap), pointSize: .022 };
    }
    const [environment, scan, map] = await Promise.all([
      arrived(cloud("environment-preview.vpc.gz")),
      arrived(cloud("scan-preview.vpc.gz")),
      arrived(mapTexture(optimized + "map-preview.webp")),
    ]);
    return { ...createSceneShell(), environment, scan, map };
  });
}

const detail = <T,>(file: string, load: () => Promise<T>, rank: number, bytes: number) => cached("detail:" + file, () => downloads.add(load, rank, bytes));
const detailCloud = (file: string, rank: number, bytes: number) => detail(file, () => cloud(file, "low"), rank, bytes);
const detailMap = (file: string, bytes: number) => detail(file, () => mapTexture(optimized + file, "low"), RANK.map, bytes);
export const loadEnvironmentDetail = (mobile: boolean) => mobile ? detailCloud("environment-mobile.vpc.gz", RANK.environment, 2_516_000) : detailCloud("environment-full.vpc.gz", RANK.environment, 7_299_000);
export const loadScanDetail = (full = true) => full ? detailCloud("scan-full.vpc.gz", RANK.scan, 1_248_000) : detailCloud("scan-mid.vpc.gz", RANK.scan, 338_000);
export const loadMapDetail = (mobile: boolean) => mobile ? detailMap("map-mid.webp", 583_000) : detailMap("map-full.webp", 1_796_000);

/** Puts the detail layers in line as soon as the preview is nearly there; the scene picks them up once it draws. */
export function prefetchDetail() {
  if (deviceProfile().saveData) return;
  for (const layer of [loadMapDetail(true), loadScanDetail(false), loadEnvironmentDetail(true)]) (layer as Promise<unknown>).catch(() => {});
}

export function deviceProfile() {
  const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } };
  return {
    compact: window.matchMedia("(max-width: 760px), (pointer: coarse)").matches || (device.deviceMemory ?? 8) <= 4,
    saveData: !!device.connection?.saveData || ["slow-2g", "2g"].includes(device.connection?.effectiveType ?? ""),
  };
}
