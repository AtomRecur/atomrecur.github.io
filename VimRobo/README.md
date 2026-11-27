# VimRobo project website

This directory contains the VimRobo website source, assets, and published files. The research code lives in [AtomRecur/VimRobo](https://github.com/AtomRecur/VimRobo).

- Website: https://atomrecur.github.io/VimRobo/
- Source project: [`website/`](website/)
- GitHub Pages publishes the root of this repository's **main** branch.

## Develop and publish

Requires Node.js 22.13+ and pnpm 11.25.0.

```sh
git switch main
cd VimRobo/website
pnpm install --frozen-lockfile
pnpm dev
```

After editing, run `pnpm test` and `pnpm build:pages`. Commit the source and generated files and push to `main`.

[![VimRobo](website/docs/preview.png)](https://atomrecur.github.io/VimRobo/)

See [website notes](website/README.md) and [deployment details](website/docs/deployment.md).
