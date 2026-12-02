# GitHub Pages deployment

The VimRobo site lives in `VimRobo/` on the **main** branch of `AtomRecur/atomrecur.github.io`. The repository's root page is blank.

## One-time setup

In [Settings → Pages](https://github.com/AtomRecur/atomrecur.github.io/settings/pages), choose **Deploy from a branch → main → / (root)** and save.

Site: https://atomrecur.github.io/VimRobo/

## Update the website

```sh
git switch main
cd VimRobo/website
pnpm install --frozen-lockfile
pnpm test
pnpm build:pages
cd ..
git add -A
git commit -m "Update project website"
git push origin main
```

`VimRobo/website/` holds the Vite source project and precomputed assets. The built `index.html`, `assets/`, and visualization folders are under `VimRobo/`. The repository's root `.nojekyll` lets Pages serve the files directly at `/VimRobo/`.

The site requires no backend or runtime credentials. Configure resource links in `website/src/data/research.ts`; paper and Hugging Face links remain pending. Local PDFs, original reports, QA files, environment files, and dependencies are excluded from Git.

## Scene loading

`pnpm build` pre-renders the page (`scripts/prerender.mjs`): `index.html` carries the first view's markup and all critical styles, so the title paints with the first response and React attaches to it (`hydrateRoot`). A small inline script (`src/boot.ts`) places the hero poster with the same `heroFraming` the camera uses, lets it fade in once it has loaded, and requests the scene's preview data.

GitHub Pages' CDN shares a connection evenly between all running requests and ignores priorities, so the order of arrival is decided by *when* a request is sent. Its edges keep a file for ten minutes; after that the first visitor waits 0.3–0.6 s for every file while the edge asks the origin, however quick the line is. On a rarely visited page that is the usual case, so rounds of requests cost more than bytes there. The page therefore measures what it can (`src/engine/line.ts`) and adapts:

1. HTML, then scripts and the hero poster (preloaded).
2. The preview (40,000 environment points, 16,000 scan points, a 1K map; about 490 KB): together with the scripts when the page itself shows that the edge had to ask the origin and the line is not likely to be slow (`coldEdge`), otherwise when the first large script arrives, so that it does not slow the scripts down.
3. Everything else through `src/engine/downloadQueue.ts`, in the order of `RANK`: the robot (about 107 KB), the photo wall, the film's poster, the 2K map, the 80,000-point scan, the 400,000-point environment, and last the cases' code. The next file is asked for just early enough to arrive when the line becomes free, judged from the speed and the waits seen so far; returning visitors, who have the files, ask for everything at once.

React attaches as soon as the entry and React itself are there (95 KB compressed); `prerender.mjs` fails the build if the entry starts to depend on the 3D code. Large clouds are decoded in a worker (`src/engine/decodeWorker.ts`), which falls back to the page after any failure or five seconds. Shaders are handed to the driver before the first draw. On desktop, orbiting requests the original 1.2-million-point environment and a 4K texture after interaction settles. Mobile rendering caps point count and pixel ratio. Save-data connections retain the lightweight view. The film waits for the hero, or for the first scroll. Individual asset failures preserve the layer framework and any loaded geometry, with retry available for preview failures. Previous hashed JavaScript chunks remain published for cached pages and open tabs.

Two things to keep in mind when editing: every Three.js class used as a JSX element must be registered in `FloatingSandbox.tsx` (`extend({...})`; the `three-catalogue` plugin in `vite.config.ts` removes react-three-fiber's catch-all so the unused part of the library can be left out), and anything that changes a uniform outside `useFrame` must call `invalidate()`, because views that stand still (reduced motion, devices without the robot) draw only on request.

The overview evidence markers are illustrative and do not open image dialogs.

`website/scripts/optimize_scene.py` regenerates `optimized-v2` assets from the retained measurements. Reversible byte shuffling and RGB decorrelation improve gzip compression without changing any decoded position or color, and each plane is deflated with the settings that happen to suit it best. The previous `optimized-v1` assets remain available for cached pages and as the exact regression baseline; map and poster bytes are reused unchanged. RGB bytes are preserved exactly; quantized coordinates retain the same maximum display-space error of 0.000138. `pnpm test` checks original recorded points and full decoded equality across every old/new detail tier. See [loading measurements](scene-performance.md).

## The robot in the sandbox

A quadruped walks the recorded route in the hero's sandbox (`src/components/RobotDog.tsx`, `src/engine/robotDog.ts`). It is decoration and an illustration: CODa was recorded with a wheeled robot. Its mesh, 16 small photographs and code (about 107 KB, `src/engine/robotAssets.ts`) are requested right behind the scene preview. It starts once 24 frames of the preview have drawn comfortably and its shaders have compiled in the background; a device that hesitates at that point gets a second, longer test on the finished scene. Desktops draw it at up to 60 fps, phones at 30 fps; reduced motion, save-data, 2 GB or dual-core devices never load it (`src/engine/robotTier.ts`), and a frame governor steps 60 → 30 fps → the robot dissolves when frames stay slow. Any failure (download, chunk, shader) only removes the robot. `scripts/build-robot.mjs` regenerates `public/robot/dog.vdg.gz`; the mesh derives from mujoco_menagerie's BSD-3-Clause quadruped, whose licence is kept in `public/licenses/`.

## Folding into the 2D context view

`src/components/RelationGraph.tsx` draws the six evidence nodes and their relations in both views, so folding is one continuous motion: the nodes fly from the reasoning layer to a front-facing graph (laid out in `src/engine/relationGraph.ts` in the same left-to-right order as their places on the map), the robot stays on the map and recalls each place, the place's photograph rises to its node, and the relations are drawn one by one before a final verification pass. The graph's content is the same authored example as before; it is not a recorded model run. Devices without the robot draw the sequence once and then stop rendering.
