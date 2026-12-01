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

The original three-dimensional layer framework renders as soon as its preloaded runtime and styles are ready; no opening photograph is shown. About 516 KB of compressed geometry and texture loads in parallel, filling each layer independently. After the preview paints, background downloads start in the next idle slot (at most 200 ms), replacing the former 2.5-second delay. A 400,000-point environment, an 80,000-point scan, and a 2K texture then arrive. On desktop, orbiting requests the original 1.2-million-point environment and a 4K texture after interaction settles. Mobile rendering caps point count and pixel ratio. Save-data connections retain the lightweight view.

The overview evidence markers are illustrative and do not open image dialogs. Case code and images load only when the visitor scrolls toward the cases. Individual asset failures preserve the layer framework and any loaded geometry, with retry available for initial detail failures. Previous hashed JavaScript chunks remain published for cached pages and open tabs.

`website/scripts/optimize_scene.py` regenerates `optimized-v2` assets from the retained measurements. Reversible byte shuffling and RGB decorrelation improve gzip compression without changing any decoded position or color. The previous `optimized-v1` assets remain available for cached pages and as the exact regression baseline; map and poster bytes are reused unchanged. RGB bytes are preserved exactly; quantized coordinates retain the same maximum display-space error of 0.000138. `pnpm test` checks original recorded points and full decoded equality across every old/new detail tier. See [loading measurements](scene-performance.md).

## The robot in the sandbox

A quadruped walks the recorded route in the hero's 3D view (`src/components/RobotDog.tsx`, `src/engine/robotDog.ts`). It is decoration and an illustration: CODa was recorded with a wheeled robot. About 107 KB (mesh, 16 small photographs, code) is requested only after the 400,000-point detail layers are on screen. Desktops draw it at up to 60 fps, phones at 30 fps; reduced motion, save-data, 2 GB or dual-core devices never load it, and a frame governor steps 60 → 30 fps → no robot when frames stay slow. Any failure (download, chunk, shader) only removes the robot. `scripts/build-robot.mjs` regenerates `public/robot/dog.vdg.gz`; the mesh derives from mujoco_menagerie's BSD-3-Clause quadruped, whose licence is kept in `public/licenses/`.

## Folding into the 2D context view

`src/components/RelationGraph.tsx` draws the six evidence nodes and their relations in both views, so folding is one continuous motion: the nodes fly from the reasoning layer to a front-facing graph (laid out in `src/engine/relationGraph.ts` in the same left-to-right order as their places on the map), the robot stays on the map and recalls each place, the place's photograph rises to its node, and the relations are drawn one by one before a final verification pass. The graph's content is the same authored example as before; it is not a recorded model run. Devices without the robot draw the sequence once and then stop rendering.
