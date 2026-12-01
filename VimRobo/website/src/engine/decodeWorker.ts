import DecodeWorker from "./pointCloud.worker?worker&inline";
import { decodePointCloud } from "./pointCloud";
import type { PointCloud } from "./pointCloud";

// Below this size decoding takes less time than starting a worker.
const SMALL = 1_000_000;
let worker: Worker | null = null;
let nextId = 0;
const waiting = new Map<number, { resolve: (cloud: PointCloud) => void; fail: () => void }>();
// Nothing left to decode: its memory goes back to the device.
const dismiss = () => { worker?.terminate(); worker = null; };
const failAll = () => { dismiss(); for (const job of [...waiting.values()]) job.fail(); };

/** Decodes large clouds without holding up the page's animation; any trouble falls back to the page itself. */
export function decodeOffThread(buffer: ArrayBuffer): Promise<PointCloud> {
  if (buffer.byteLength < SMALL || typeof Worker === "undefined") return Promise.resolve().then(() => decodePointCloud(buffer));
  return new Promise<PointCloud>((resolve, reject) => {
    const id = nextId++;
    const finish = () => { waiting.delete(id); window.clearTimeout(timer); if (!waiting.size) dismiss(); };
    const here = () => { finish(); try { resolve(decodePointCloud(buffer)); } catch (error) { reject(error as Error); } };
    const timer = window.setTimeout(here, 5000);
    waiting.set(id, { resolve: cloud => { finish(); resolve(cloud); }, fail: here });
    try {
      if (!worker) {
        worker = new DecodeWorker();
        worker.onmessage = ({ data }: MessageEvent<{ id: number; cloud?: PointCloud }>) => {
          const job = waiting.get(data.id);
          if (data.cloud) job?.resolve(data.cloud); else job?.fail();
        };
        worker.onerror = failAll;
      }
      worker.postMessage({ id, buffer });      // copied, so the page can still decode it if this fails
    } catch { failAll(); }
  });
}
