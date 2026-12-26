# Skin

confidence: exploratory — how a skin is packaged, and how far `defineAppConfig.ui` alone
can carry it, are what the experiment is finding out.

## Rules

- Close a visual difference through `defineAppConfig.ui` first, then through theme CSS. Record
  every component rule the theme CSS had to take on, and every gap, in the component's parity
  spec: they are the experiment's answer.
- Keep shadcn/ui's class strings recognisable in the app config, so an upstream change can be
  carried over by comparing the two. Only the selectors that depend on Base UI's markup change.
- Fix parity in the skin, never in the skinned app's examples. A class added to an example
  hides a gap from the result.

## Reasons

- The skin is a package of its own, apart from the app that shows it, so any Nuxt UI app can
  wear it.
- It is a Nuxt layer, because Nuxt UI makes Tailwind scan every layer for class names. The theme
  CSS is imported by the app instead: it changes Tailwind's theme, which only works from the
  stylesheet that imports Tailwind.

## Fences

- **App config classes merge with Nuxt UI's defaults; they do not replace them.** A default class
  that no skin class conflicts with stays: `ring-inset` turns a copied focus ring inside out, and
  `active:`, `disabled:` and `focus-visible:` colours survive a skin that only sets the resting one.
  `packages/skins/shadcn/app/ui/button.ts`
- **Never set a slot to a function in the skin.** It does replace the defaults, but Nuxt merges
  layers by calling it with the app's own value for that slot, so the app's customisation is lost.
- **`secondary` is Nuxt UI's name for a brand colour, not shadcn/ui's grey.** Write
  `bg-(--secondary)`; `bg-secondary` silently paints the wrong colour.
  `packages/skins/shadcn/theme.css`

## Where it lives

`packages/skins`, `tools/parity`
