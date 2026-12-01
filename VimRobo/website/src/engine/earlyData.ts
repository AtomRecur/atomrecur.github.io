/**
 * The scene's preview data, requested from the inline boot script (src/boot.ts) while the bundles
 * are still arriving. GitHub Pages' CDN shares a connection evenly between all running requests and
 * ignores priorities, so what matters is when a request is sent: late enough not to slow the
 * scripts down, early enough that the connection never falls idle (src/boot.ts decides).
 */
export const PREVIEW_FILES = ["environment-preview.vpc.gz", "scan-preview.vpc.gz", "map-preview.webp"].map(file => `capture-dense/optimized-v2/${file}`);

interface EarlyData { start: () => void; files: Record<string, Promise<ArrayBuffer>> }
declare global { interface Window { vimroboEarly?: EarlyData } }

/** Inline script only. */
export function installEarlyData(): EarlyData {
  const early: EarlyData = {
    files: {},
    start() {
      early.start = () => {};
      for (const path of PREVIEW_FILES) {
        const request = fetch(new URL(path, document.baseURI)).then(response => {
          if (!response.ok) throw new Error(`Scene asset ${response.status}: ${path}`);
          return response.arrayBuffer();
        });
        request.catch(() => {});               // the loader retries; see takeEarly
        early.files[path] = request;
      }
    },
  };
  return (window.vimroboEarly = early);
}

/** The response the inline script already asked for, once; undefined when it did not. */
export function takeEarly(path: string): Promise<ArrayBuffer> | undefined {
  const early = window.vimroboEarly;
  if (!early || !PREVIEW_FILES.includes(path)) return undefined;
  early.start();
  const request = early.files[path];
  delete early.files[path];
  return request;
}
