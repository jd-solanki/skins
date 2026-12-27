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
- Skinned app, Nuxt UI: <http://localhost:3100>. The switch in its header changes the look of the whole
  app: Nuxt UI as shipped, or wearing the shadcn skin.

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

## Add a skin

Say it is called `linear`:

1. Add `packages/skins/linear/theme.css`. Import `../theme.css`, which lists every name a skin can give a
   value, add `@source "./app"`, and set the values under
   `:root:is(:not([data-skin]), [data-skin="linear"])`.
2. Add `packages/skins/linear/app/ui.ts` with the app config, like the one in `shadcn`.
3. Export both files in `packages/skins/package.json`.
4. List the skin in `apps/nuxt-ui/app/utils/looks.ts`, and import its theme CSS in
   `apps/nuxt-ui/app/assets/css/main.css`.

The switch in the header then offers it. To let an app wear it as a layer, add the `nuxt.config.ts` and
`app/app.config.ts` that `shadcn` has.

## Check

- `vp run ready` checks, tests and builds everything.
- `vp run parity` compares every page of the two apps in a browser and rewrites the results. For one
  page, run `node src/cli.ts --quick button` in `tools/parity`. The first run needs
  `pnpm exec playwright install chromium-headless-shell` there.

## More

- Contributing and project status: [`CONTRIBUTING.md`](./CONTRIBUTING.md)
- Commands: the `scripts` block in [`package.json`](./package.json)
