# How easy is it to give Nuxt UI the shadcn/ui look?

Easy for the look, slow to finish by hand, and not possible for behaviour. `defineAppConfig.ui` does
most of it. It needs one CSS file with shadcn/ui's tokens next to it. What stays different comes
mostly from the libraries under the two kits.

```mermaid
flowchart LR
  A["Nuxt UI as shipped<br/>62% of checks match"] --> B["+ app config<br/>86%"]
  B --> C["+ theme CSS<br/>99.6%"]
  C --> D["Rest: behaviour<br/>and markup"]
```

## What was measured

Two apps, one with the real shadcn/ui and one with Nuxt UI, showed the same 55 pages, with 355 examples
from the shadcn/ui docs plus our own, and the same 27 blocks. A tool opened every example in both,
hovered, pressed and focused it, in light and dark mode, and compared the resolved styles and the
pixels. The numbers are a record: this repository holds neither the tool nor the shadcn/ui app.

|                                          | Nuxt UI as shipped | App config only | Whole skin   |
| ---------------------------------------- | ------------------ | --------------- | ------------ |
| Checks that match, components            | 62.3%              | 86.4%           | 99.6%        |
| Checks that match, blocks                | 62.7%              | 87.3%           | 99.9%        |
| States that match completely, components | 0 of 5520          | 6 of 5520       | 4642 of 5520 |
| States that match completely, blocks     | 0 of 1042          | 0 of 1042       | 724 of 1042  |

- One wrong pixel fails a state, so the check numbers say more about how close a page looks.
- 13 components and 14 blocks match in every state.
- 47 of 55 components match at least 99% of their checks. Chart is the furthest away, at 87%.

The numbers of each component are in [`parity-results.md`](./parity-results.md).

## What the app config does alone

Sizes, spacing, borders, focus rings, hover and disabled looks, icon sizes, and the choice of
defaults. That is 57 small files, about 2,900 lines, mostly shadcn/ui's own class strings.

It stops at 86% because it cannot define a value, only use one. The colours, the corner sizes and the
font come from CSS. You can write the values into every class instead: for Button that raised the
match from 81% to 90%, and the font was still missing. It also means writing each colour twice, for
light and dark.

## What needs more than the app config

**For everything, once:** shadcn/ui's colour variables, Nuxt UI's variables pointed at them, the
corner sizes, the Inter font, and normal instead of thin text on macOS. This is `tokens.css` and the
top of `theme.css`.

**For single components:**

- Select: the arrows of a long menu. They are drawn, and hovering them does not scroll.
- Sheet: the short fade when it opens.
- Message Scroller: the thin scrollbar.
- Plain links: the offset of the focus outline.
- Calendar, Date Picker, Field and Input Group: markup or a class in the page, because Nuxt UI has no
  prop or component for a part of them.

## What stays different

**Behaviour.** shadcn/ui stands on Base UI and Nuxt UI on Reka UI, and no style changes a script.

- Tabs switch on mouse down in Nuxt UI, on click in shadcn/ui.
- Menus open on mouse up in Nuxt UI, on mouse down in shadcn/ui.
- A dialog or sheet opened by keyboard focuses the close button first.
- A combobox highlights its first item when it opens.
- Drawers place snap points and stack in another way.

**Drawing.** Charts have other curves, axis steps, legends and tooltips. Scroll Area uses the
browser's scrollbar, which takes 10px of room.

**Missing parts.** Nuxt UI has no radio item in menus (a checkbox item stands in), no card for a
Switch, no reactions for messages, and no way to drag rows in the dashboard's table.

**On purpose.** The skin shows keyboard focus on the slider and the chart, where shadcn/ui shows none.

## What made it hard

- **Classes merge, they do not replace.** Every default that no skin class overrides stays, down to the
  direction of a ring. Finding those took most of the work, and reading the code is not enough.
- **The place of a class matters.** A default in a variant beats an override in a slot.
- **The types miss mistakes.** A string where Nuxt UI has an object renders `[object Object]`.
- **Some overrides reach into other components.** The sidebar's menu buttons are plain Buttons in
  Nuxt UI, so the skin finds them by where they stand. Those selectors are long, and a Nuxt UI update
  can break them.

## Should you use it?

For an app that already uses Nuxt UI: yes, the look carries over. Before you do, know that:

- A class your app sets in its own `app.config.ts` for a slot takes the place of the skin's classes for
  that slot. Use the `ui` prop, the `class` prop or `UTheme` to add to them.
- Some defaults change: a Select opens over its trigger, a Textarea grows with its text and ignores
  `rows`, and at most 3 toasts show.
- shadcn/ui and Nuxt UI both change often. After an update of either, look at the
  component pages in every look, in light and dark mode.

## Limits of these numbers

- The comparison only sees what shadcn/ui's own examples do. Nuxt UI's demos, which it does not measure,
  showed three more faults: a separator pushed its row off the page, a table with fixed columns made them
  all equal, and a banner's button was unreadable in dark mode. All three are fixed.
- Chromium only, at one desktop size. Phone sizes and animations are not measured, and shadcn/ui's
  small slide of menus and tooltips is missing.
- The right-to-left examples of the docs are left out. shadcn/ui builds other components for them.
- "App config only" keeps the skin's class names on Nuxt UI's stock colours. It shows this config
  without its CSS, not the best config anyone could write without CSS.
- A component that shows a different number of parts counts as one miss, so the first two columns are
  a little too kind.
