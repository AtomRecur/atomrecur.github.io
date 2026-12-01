import { measureLine } from "./line";
import type { Line } from "./line";

/** What follows the first view, most important first. The last group waits until nothing else is running. */
export const RANK = { robot: 0, wall: 1, poster: 2, map: 3, scan: 4, environment: 5, idle: 9 } as const;

/**
 * Everything the page wants after its first view, in order of importance.
 *
 * GitHub Pages' CDN shares a connection evenly between all running requests and ignores priorities, so
 * starting everything together would make each file late. One after the other would leave the line idle
 * while an answer is awaited, which takes long from a distant server or from an edge that has to ask the
 * origin first. So the next file is asked for just early enough to arrive when the line becomes free;
 * as long as nothing is known about the line, a few run side by side.
 */
export class DownloadQueue {
  private running = 0;
  private flushing = false;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private waiting: { rank: number; bytes: number; start: () => void }[] = [];
  private asked: { at: number; bytes: number }[] = [];
  constructor(private readonly atLeast: number, private readonly line: () => Line = () => ({ speed: 0, wait: 0 }), private readonly now = () => performance.now()) {}
  /** `bytes` is the file's approximate size. */
  add<T>(load: () => Promise<T>, rank: number, bytes = 0): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      const start = () => {
        this.running++;
        this.asked.push({ at: this.now(), bytes });
        const done = () => { if (!--this.running) this.asked = []; this.next(); };
        let task: Promise<T>;
        try { task = load(); } catch (error) { task = Promise.reject(error); }
        task.then(value => { resolve(value); done(); }, error => { reject(error); done(); });
      };
      const place = this.waiting.findIndex(job => job.rank > rank);
      this.waiting.splice(place < 0 ? this.waiting.length : place, 0, { rank, bytes, start });
      // Requests that become due together are put in order before the first of them is sent.
      if (this.flushing) return;
      this.flushing = true;
      setTimeout(() => { this.flushing = false; this.next(); });
    });
  }
  private next() {
    clearTimeout(this.timer);
    while (this.waiting.length) {
      if (this.waiting[0].rank >= RANK.idle) { if (this.running) return; }
      else if (this.running >= this.atLeast) {
        const { speed, wait } = this.line();
        let free = 0;                             // when everything asked for so far will have arrived
        for (const file of this.asked) free = Math.max(free, file.at + wait) + file.bytes / speed;
        const early = free - 1.5 * wait - this.now();
        if (!(early <= 0)) {
          if (early < 60_000) this.timer = setTimeout(() => this.next(), early);
          return;
        }
      }
      this.waiting.shift()!.start();
    }
  }
}
export const downloads = new DownloadQueue(2, measureLine);

/**
 * Waits for an image's turn and until it has arrived; resolves either way, the page shows what it has.
 * `onStart` lets an element request the image itself when its turn comes (the request is shared).
 */
export const warmImage = (src: string, rank: number, bytes: number, onStart?: () => void) =>
  downloads.add(() => new Promise<void>(resolve => {
    onStart?.();
    const load = () => {
      const image = new Image();
      image.onload = image.onerror = () => resolve();
      image.src = src;
    };
    // after the element's own request, so that one keeps its place in the page's rendering
    if (onStart) window.setTimeout(load, 60); else load();
  }), rank, bytes);
