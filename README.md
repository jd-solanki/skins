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

The skinned app runs at <http://localhost:3100>. It shows every Nuxt UI component with the demos of the
Nuxt UI docs, and the pages of its official templates as blocks. The switch in the header changes the look of it all:
Nuxt UI as shipped, or wearing the shadcn skin.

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

## Update Nuxt UI

Change the version of `@nuxt/ui` in `pnpm-workspace.yaml` and run:

```bash
vp install
vp run sync-nuxt-ui
```

This writes the component pages again from the docs of that version, and the blocks from the commits
listed in [`template-list.ts`](./tools/nuxt-ui-sync/src/template-list.ts).

## Check

- `vp run ready` checks, tests and builds everything.

## Deploy

Cloudflare Workers Builds builds and deploys the skinned app on every push to `main`. The Worker's
config is [`wrangler.jsonc`](./apps/nuxt-ui/wrangler.jsonc). By hand, in `apps/nuxt-ui`:
`pnpm run build && pnpm run deploy`.

## More

- Contributing and project status: [`CONTRIBUTING.md`](./CONTRIBUTING.md)
- Commands: the `scripts` block in [`package.json`](./package.json)
