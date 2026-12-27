# Component pages

confidence: settled — the owner decided that Nuxt UI is the source of what the skinned app shows.

## Rules

- What a visitor browses in the skinned app comes from Nuxt UI: the demos of its docs, the pages of its
  official templates, and the order and groups of its docs' sidebar. A look only restyles it.
- Demos and blocks are generated. To change one, change the sync tool or the Nuxt UI version, and
  sync again.
- Where the Nuxt UI docs show a component in code only, the page shows this project's own example and
  says so.
- The default look is Nuxt UI as shipped, to the last computed style. Compare it with a build that has
  no skin at all after changing what looks share.

## Reasons

- A demo written after one design system carries that system's look into every other. shadcn/ui's
  examples, rebuilt in Nuxt UI, made the default look wrong and favoured one skin.
- Nuxt UI has no blocks, and its official templates are the whole pages it does offer.
- The generated files are committed, so the app runs without the network and an update shows as a diff.

## Fences

- **A template is an app of its own, and several live here at once.** They share names for components,
  queries and settings, so each part gets the template's name on the way in. Copying a file by hand
  picks up another template's part. `tools/nuxt-ui-sync/src/template-source.ts`
- **A template's own colours and fonts stay behind.** They are a look, and would hide the one the visitor
  picks.
- **The demos that ask a language model get a fixed answer.** The docs' own server needs a paid key.
  `apps/nuxt-ui/server/api`

## Where it lives

`tools/nuxt-ui-sync`, `apps/nuxt-ui`
