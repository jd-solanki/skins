# Skin

confidence: exploratory — how a skin is packaged, and how far `defineAppConfig.ui` alone
can carry it, are what the experiment is finding out.

## Rules

- Close a visual difference through `defineAppConfig.ui` first, then through theme CSS. Record
  every component rule the theme CSS had to take on, and every gap, in
  `docs/how-easy.md`: they are the experiment's answer.
- Keep shadcn/ui's class strings recognisable in the app config, so an upstream change can be
  carried over by comparing the two. Only the selectors that depend on Base UI's markup change.
- Keep keyboard focus visible and Nuxt UI's features working, even where shadcn/ui does not, and
  record the gap. shadcn/ui's slider shows no focus; the skin's does.
- Close a visual difference in the skin, never in the skinned app's demos. A class added to a demo
  hides the gap.

## Reasons

- The shadcn skin copies what shadcn/create generates with Base UI and its default style, Rhea,
  because that is the look the owner wants. The shadcn CLI's own default is a different style, so
  classes or tokens taken from it move the target.
- The skin is a package of its own, apart from the app that shows it, so any Nuxt UI app can
  wear it.
- An app that wears one skin extends it as a Nuxt layer. The skinned app shows several, so it reads
  each skin's app config and swaps it at runtime: Nuxt UI reads its app config while it renders.
- The theme CSS is imported by the app: it changes Tailwind's theme, which only works from the
  stylesheet that imports Tailwind.
- Skins share one stylesheet, so the names their classes use belong to the package and only the
  values belong to a skin. Tailwind builds one theme, and `data-skin` on the page picks the values.

## Fences

- **App config classes merge with Nuxt UI's defaults; they do not replace them.** A default class
  that no skin class conflicts with stays: `ring-inset` turns a copied focus ring inside out, and
  `active:`, `disabled:` and `focus-visible:` colours survive a skin that only sets the resting one.
  `packages/skins/shadcn/app/ui/button.ts`
- **A variant's class beats a slot's, and a compound variant's beats both.** An override written in
  a slot silently loses to a default written in a variant, so put it where the default lives.
- **A string where Nuxt UI has an object renders the class `[object Object]`.** The types accept it.
  `packages/skins/test/shapes.test.ts`
- **The skin does not set the browser's colour scheme.** Nuxt UI does and shadcn/ui leaves it to
  the app, so a difference in native controls there is not the skin's to close.
- **Never set a slot to a function in the skin.** It does replace the defaults, but Nuxt merges
  layers by calling it with the app's own value for that slot, so the app's customisation is lost.
- **Every rule in a skin's theme CSS is scoped to its `data-skin`.** An unscoped one leaks into every
  other look, Nuxt UI as shipped included, and falsifies the comparison.
  `packages/skins/shadcn/theme.css`
- **`secondary` is Nuxt UI's name for a brand colour, not shadcn/ui's grey.** Write
  `bg-(--secondary)`; `bg-secondary` silently paints the wrong colour.
  `packages/skins/shadcn/theme.css`

## Where it lives

`packages/skins`
