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
The app that shows Nuxt UI components wearing a skin.
_Avoid_: Target app, clone

**Component page**:
The page in either app that shows every example of one component.
_Avoid_: Story, demo page

**Example**:
One named state or variation of a component, present under the same name in both apps.
_Avoid_: Demo, variant

**Parity**:
An example that looks the same in the reference app and the skinned app, in every
interaction state and in light and dark mode.
_Avoid_: Pixel perfect, sync

**Gap**:
A visual difference that `defineAppConfig.ui` cannot close.
_Avoid_: Bug, limitation
