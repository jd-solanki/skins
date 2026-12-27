# Skins

An experiment: how much of the shadcn/ui look can Nuxt UI take on through
`defineAppConfig.ui`?

The answer: [`docs/how-easy.md`](./docs/how-easy.md). The numbers behind it:
[`docs/parity-results.md`](./docs/parity-results.md).

## Setup

```bash
vp install
vp run dev
```

- Reference app, the real shadcn/ui: <http://localhost:5174>
- Skinned app, Nuxt UI with the skin: <http://localhost:3100>

One app only: `vp -C apps/shadcn run dev` or `vp -C apps/nuxt-ui run dev`.

## Wear the skin

In a Nuxt app inside this workspace, extend the layer in `nuxt.config.ts`:

```ts
export default defineNuxtConfig({
  extends: ["@jd-solanki/skins/shadcn"],
  modules: ["@nuxt/ui"],
  css: ["~/assets/css/main.css"],
});
```

and import its theme CSS in `app/assets/css/main.css`:

```css
@import "tailwindcss";
@import "@nuxt/ui";
@import "@jd-solanki/skins/shadcn/theme.css";
```

## Check

- `vp run ready` checks, tests and builds everything.
- `vp run parity` compares every page of the two apps in a browser and rewrites the results. For one
  page, run `node src/cli.ts --quick button` in `tools/parity`. The first run needs
  `pnpm exec playwright install chromium-headless-shell` there.

## More

- Contributing and project status: [`CONTRIBUTING.md`](./CONTRIBUTING.md)
- Commands: the `scripts` block in [`package.json`](./package.json)
