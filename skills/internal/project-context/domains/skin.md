# Skin

confidence: exploratory — how a skin is packaged, and how far `defineAppConfig.ui` alone
can carry it, are what the experiment is finding out.

## Rules

- Close a visual difference through `defineAppConfig.ui` first. Anything a skin needs beyond
  it is a gap: record what was needed and why, because that is the experiment's answer.
- Fix parity in the skin, never in the skinned app's examples. A class added to an example
  hides a gap from the result.

## Reasons

- The skin is a package of its own, apart from the app that shows it, so any Nuxt UI app can
  wear it.

## Where it lives

`packages/skins`
