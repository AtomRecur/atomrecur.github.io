/** What the page can tell about the connection from its own requests. */

/** Set once by the inline script (src/boot.ts). */
declare global { interface Window { vimroboCold?: boolean } }

type Timing = Pick<PerformanceResourceTiming, "requestStart" | "responseStart" | "responseEnd" | "transferSize" | "encodedBodySize">;

/**
 * Bytes per millisecond, and the usual wait for a first byte in milliseconds. A returning visitor has the
 * files already and only asks whether they changed: for them the line has no limit.
 */
export interface Line { speed: number; wait: number }

export function measureLine(files: Timing[] = performance.getEntriesByType("resource") as PerformanceResourceTiming[]): Line {
  const waits: number[] = [], spans: [from: number, to: number][] = [];
  let bytes = 0, fastest = 0;
  for (const file of files) {
    if (!file.transferSize || !file.requestStart || !file.responseEnd) continue;      // cached, unfinished, or not told
    waits.push(file.responseStart - file.requestStart);
    if (file.transferSize < file.encodedBodySize) continue;                           // unchanged since the last visit
    bytes += file.encodedBodySize;
    spans.push([file.responseStart, file.responseEnd]);
    if (file.encodedBodySize > 50_000) fastest = Math.max(fastest, file.encodedBodySize / Math.max(4, file.responseEnd - file.responseStart));
  }
  // Two cautious estimates of the line's speed: the fastest single file (it shared the line with others), and
  // everything that arrived over the time in which something was arriving (connections start slowly).
  let busy = 0, until = -Infinity;
  for (const [from, to] of spans.sort((a, b) => a[0] - b[0])) {
    if (to > until) busy += to - Math.max(from, until);
    until = Math.max(until, to);
  }
  // Waits grow while the line is busy; the lower quarter shows the line itself.
  waits.sort((a, b) => a - b);
  return { speed: fastest ? Math.max(fastest, bytes / Math.max(4, busy)) : Infinity, wait: waits[waits.length >> 2] ?? 0 };
}

type Navigation = Pick<PerformanceNavigationTiming, "connectStart" | "secureConnectionStart" | "connectEnd" | "requestStart" | "responseStart">;
interface Link { downlink?: number; rtt?: number; saveData?: boolean }

/**
 * Judged when only the page itself has arrived: did the edge have to ask the origin for it? GitHub Pages'
 * edges keep a file for ten minutes; after that every answer takes 0.3–0.6 s to begin, however quick the
 * line is. One round of requests less is then worth more than their order, unless the line is slow: that
 * is known from the browser's own estimate when it is high (a fresh Chrome reports a low default), and
 * otherwise assumed for handheld devices, which are often on a mobile network.
 */
export function coldEdge(page: Navigation | undefined, link: Link | undefined, handheld: boolean): boolean {
  if (!page || link?.saveData) return false;
  const secure = page.secureConnectionStart || page.connectEnd;
  const trip = page.connectEnd > page.connectStart ? Math.max(secure - page.connectStart, page.connectEnd - secure) : link?.rtt ?? Infinity;
  if (page.responseStart - page.requestStart < trip + 120) return false;
  return (link?.downlink ?? 0) >= 5 || (trip <= 60 && !handheld);
}
