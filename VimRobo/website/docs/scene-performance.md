# Sandbox loading measurements

## 2026-12-02: first view, robot and download order

Measured against the published page of 2026-12-02 (`14c4fe6`) with headless Chrome and an empty cache over HTTP/2 through a local server that shapes bandwidth, round trips and slow start, shares the line evenly between requests like GitHub Pages' CDN, and (for "cold edge") delays every answer by the waits seen on the live site from Singapore (240 ms plus a long tail). Medians of 2–9 runs, in seconds, before → after.

| Line | Title | 3D scene | Preview complete | Photo wall | Robot | Automatic detail |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Desktop, cold edge, 200 Mbps / 10 ms | 0.85 → 0.35 | 1.06 → 0.96 | 1.23 → 0.87 | 1.47 → 1.36 | 3.89 → 1.35 | 2.00 → 1.62 |
| Desktop, cold edge, 30 Mbps / 40 ms | 0.99 → 0.46 | 1.20 → 1.22 | 1.51 → 1.25 | 2.04 → 2.05 | 4.86 → 1.68 | 2.98 → 2.88 |
| Desktop, cold edge, 10 Mbps / 80 ms | 1.36 → 0.60 | 1.71 → 1.84 | 2.43 → 1.72 | 3.66 → 3.43 | 7.84 → 2.22 | 5.81 → 5.72 |
| Desktop, 50 Mbps / 30 ms | 0.30 → 0.13 | 0.54 → 0.43 | 0.53 → 0.42 | 0.57 → 0.64 | 2.73 → 0.85 | 1.18 → 1.18 |
| Desktop, 10 Mbps / 80 ms | 0.78 → 0.28 | 1.20 → 0.86 | 1.52 → 1.13 | 3.30 → 2.49 | 6.57 → 1.54 | 4.95 → 4.91 |
| Phone, cold edge, 200 Mbps / 10 ms | 0.85 → 0.35 | 1.03 → 0.95 | 1.24 → 0.87 | 1.25 → 1.15 | 3.88 → 1.72 | 2.01 → 1.61 |
| Phone, 10 Mbps / 80 ms | 0.78 → 0.28 | 1.20 → 0.90 | 1.52 → 1.15 | 1.52 → 1.48 | 6.10 → 1.96 | 4.46 → 4.30 |
| Phone, 4 Mbps / 150 ms | 1.37 → 0.51 | 2.17 → 1.61 | 3.40 → 2.55 | 3.35 → 3.42 | 19.7 → 3.38 | 10.7 → 10.3 |
| Tablet, 10 Mbps / 80 ms | 0.78 → 0.29 | 1.20 → 0.85 | 7.05 → 1.15 | 8.77 → 2.50 | 18.6 → 1.97 | 10.5 → 4.91 |
| Second visit after ten minutes, cold edge | 0.87 → 0.41 | 1.03 → 0.99 | 1.23 → 1.09 | | 3.86 → 1.51 | 1.90 → 1.72 |

What held the page up: a blank page until the scripts ran; React delaying lazily loaded components by up to 300 ms; the robot waiting for every detail layer and then for its code and files one after the other; all of three.js in the bundle; and on tablets the 6.9 MB film, which counted as "near the viewport" and shared the line with the scene. Every decoded byte of the scene is the same; tighter lossless compression and a smaller bundle reduce the critical scripts and styles from 367 to 303 KB (the page itself grows from 1 to 15 KB), the preview from 516 to 492 KB and the automatic detail from 3,531 to 3,437 KB.

The picture is unchanged: both builds were rendered in lockstep (virtual clock) through the 3D view with the robot, the whole fold, the 2D graph, focusing and unfolding. At 1440 × 900 all 19 frames are identical in every pixel; at other sizes the differences (at most 4 of 255 levels, a few pixels) are those between two runs of the same build. Reduced motion is identical. Every computed style and box of all 1,200–1,380 elements is identical at six viewport sizes, apart from what moves. All environments and scans decode to the same bytes (`pnpm test`).

Also checked: WebKit (desktop and phone sizes, 3D and 2D), every file missing or never arriving, no worker, no `createImageBitmap`, no `DecompressionStream`, reduced motion, save-data, two cores, 2 GB, a device that becomes slow (the robot dissolves), memory and steady CPU (no higher than before). Not checked on real phones or in Firefox.

## 2026-11-02: compressed point clouds

Measured on 2026-11-02 against local production builds, with headless Chrome at 1440 × 1000, a fresh browser context per run, browser cache disabled, 4 Mbps download, 80 ms latency, and 4× CPU slowdown. These are controlled local comparisons, not production CDN timings.

| Milestone (median of 3 runs) | Before | After | Reduction |
| --- | ---: | ---: | ---: |
| 3D framework ready | 1.407 s | 1.309 s | 7.0% |
| All preview layers committed | 2.045 s | 1.985 s | 3.0% |
| Automatic detail layers committed | 12.554 s | 9.226 s | 26.5% |

Framework readiness uses the existing second-frame callback; layer readiness uses the DOM point-count and map-width attributes. Preview means 40,000 environment points, 16,000 scan points, and a 1024 px map. Automatic detail means 400,000 / 80,000 points and a 2048 px map. These commit milestones precede the next browser paint. The 1.2-million-point desktop upgrade still requires orbiting; it is not included in the timed table.

Raw run times, in milliseconds:

| Build | Framework | Preview | Automatic detail |
| --- | ---: | ---: | ---: |
| Before 1 | 1544.6 | 2177.2 | 12696.8 |
| Before 2 | 1407.4 | 2043.1 | 12550.9 |
| Before 3 | 1330.4 | 2045.1 | 12553.8 |
| After 1 | 1306.6 | 2009.5 | 9273.9 |
| After 2 | 1322.9 | 1984.5 | 9226.1 |
| After 3 | 1308.8 | 1982.3 | 9220.8 |

The final implementation preloads the 3D runtime and its stylesheet, mounts the hero without waiting for IntersectionObserver, and begins geometry fetches when the hero mounts. Detail downloads start after a frame in an idle slot, rather than a fixed 2.5-second timer. The two grid planes use 2 batched line objects instead of 48; coordinates, order, style, camera, point density, textures, and animation settings are retained. Stable shaders and memoized plates avoid rebuilding unchanged GPU resources during detail upgrades. Late lower-detail responses cannot replace a sharper layer.

Preview geometry plus texture decreased from 543,021 to 516,452 bytes (4.9%). Full-tier geometry plus texture decreased from 11,815,622 to 10,532,625 bytes (10.9%). The asset generator and tests verify byte-for-byte equality of all decoded Float32 coordinates and RGB bytes across all six tiers (2,056,000 points), along with unchanged map and poster files. Old assets and decoder support remain available for cached clients.

Validation: TypeScript and the production build passed, along with all 46 repository tests. Browser checks covered desktop and 390 px mobile rendering, all three layer toggles, camera reset, the full desktop upgrade, reduced motion, save-data gating, the fallback gzip decoder, and recovery after three failed preview requests. Completed desktop/mobile views were visually compared with the original; no browser exceptions occurred.
