import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react(), {
    name: "three-catalogue",
    enforce: "pre",
    transform(code, id) {
      if (!/@react-three\/fiber\/dist\/react-three-fiber\.esm\.js/.test(id)) return;
      const a = "React.useMemo(() => extend(THREE), []);", b = "import * as THREE from 'three';";
      if (!code.includes(a) || !code.includes(b)) throw new Error("react-three-fiber changed: update the three-catalogue plugin");
      return { code: code.replace(a, "").replace(b, ""), map: null };
    },
  }, {
    name: "preload-scene-runtime",
    transformIndexHtml: {
      order: "post",
      handler(_html, context) {
        // Behind the entry and React in the queue: the page is already visible without them.
        return Object.values(context.bundle ?? {})
          .filter(chunk => chunk.type === "chunk" && ["scene-runtime", "FloatingSandbox"].includes(chunk.name))
          .map(chunk => ({ tag: "link", attrs: { rel: "modulepreload", crossorigin: "", href: `./${chunk.fileName}` }, injectTo: "head" as const }));
      },
    },
  }],
  base: "./",
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
    fs: { strict: true },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          // What the entry needs itself stays out of the scene's chunks, or the page would wait for them
          // before React attaches (checked by scripts/prerender.mjs).
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id) || id.includes("vite/preload-helper") || id.includes("/src/engine/heroFraming"))
            return "react-runtime";
          if (id.includes("/node_modules/three/") && !id.includes("/examples/")
            || /node_modules\/(@react-three|three-stdlib|react-use-measure|its-fine|zustand|use-sync-external-store|suspend-react)\//.test(id)
            || /src\/(engine\/(relationGraph|robotDog)\.ts|data\/robotFrames\.json)/.test(id)) return "scene-runtime";
        },
      },
    },
  },
});
