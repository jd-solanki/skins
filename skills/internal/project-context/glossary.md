# Glossary

Skins measures how closely a Nuxt UI app can match a reference design system when only its
skin changes.

**Skin**:
A package that gives Nuxt UI the look of another design system, applied by an app without
changing its component markup.
_Avoid_: Theme, preset

**Reference app**:
The app that shows the real shadcn/ui components, and so defines what a skin must match.
_Avoid_: Source app, original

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

**Parity page**:
The page in both apps that shows every example of one shadcn/ui component, so the two can be compared.
_Avoid_: Component page, comparison page

**Example**:
One named state or variation on a parity page, present under the same name in both apps.
_Avoid_: Demo, variant

**Docs example**:
An example the shadcn/ui docs also show, under the same name, with the same content.
_Avoid_: Official example

**Block**:
A whole page made of a library's components: a page of an official Nuxt UI template, or, on the parity
pages, a block of shadcn/ui.
_Avoid_: Layout, screen

**Parity**:
An example that looks the same in the reference app and the skinned app, in every
interaction state and in light and dark mode.
_Avoid_: Pixel perfect, sync

**Theme CSS**:
The part of a skin that is not app config: the reference design system's tokens, and the rules
that point Nuxt UI's own tokens at them.
_Avoid_: Global styles

**Gap**:
A visual difference that the skin leaves open, with the reason nothing in it can close it.
_Avoid_: Bug, limitation
