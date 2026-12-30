# Glossary

Skins measures how closely a Nuxt UI app can match a reference design system when only its
skin changes.

**Skin**:
A package that gives Nuxt UI the look of another design system, applied by an app without
changing its component markup.
_Avoid_: Theme, preset

**Skinned app**:
The app that shows Nuxt UI components in the look the visitor picks.
_Avoid_: Target app, clone

**Look**:
What the skinned app shows at one moment: Nuxt UI as shipped, or Nuxt UI wearing one skin.
_Avoid_: Theme, mode

**Component page**:
The page in the skinned app that shows one Nuxt UI component with its demos.
_Avoid_: Story, docs page

**Demo**:
One live piece of a component page, taken from the Nuxt UI docs as it is.
_Avoid_: Example, sample

**Block**:
A whole page made of Nuxt UI's components, taken from an official Nuxt UI template.
_Avoid_: Layout, screen

**Theme CSS**:
The part of a skin that is not app config: the reference design system's tokens, and the rules
that point Nuxt UI's own tokens at them.
_Avoid_: Global styles

**Gap**:
A visual difference that the skin leaves open, with the reason nothing in it can close it.
_Avoid_: Bug, limitation
