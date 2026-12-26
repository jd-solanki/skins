# Parity results

Written by the parity tool from `tools/parity/results`. Run `vp run parity` to measure again. What the numbers mean for the experiment is in [`how-easy.md`](./how-easy.md).

- **Check**: one look of one element in one state, such as its background while hovered in dark mode.
- **State**: one example in one interaction state and colour mode. It matches when every check and every pixel does.
- **Nuxt UI as shipped**, **App config only** and **Whole skin** are the same pages, built three times.

| Component | Checks: Nuxt UI as shipped | Checks: app config only | Checks: whole skin | Matching states | Examples at parity | Own CSS rules | Gaps |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Accordion](#accordion) | 59% | 87% | 100% | 118 of 118 | 6 of 6 | No | 0 |
| [Alert](#alert) | 60% | 84% | 100% | 22 of 44 | 5 of 7 | No | 1 |
| [Avatar](#avatar) | 66% | 93% | 99% | 14 of 18 | 7 of 9 | No | 4 |
| [Badge](#badge) | 55% | 86% | 100% | 104 of 104 | 10 of 10 | No | 0 |
| [Breadcrumb](#breadcrumb) | 67% | 86% | 100% | 58 of 60 | 4 of 5 | No | 1 |
| [Button](#button) | 52% | 80% | 100% | 192 of 192 | 14 of 14 | No | 0 |
| [Button Group](#button-group) | 59% | 83% | 100% | 102 of 154 | 6 of 8 | No | 1 |
| [Card](#card) | 60% | 86% | 100% | 14 of 14 | 7 of 7 | No | 0 |
| [Checkbox](#checkbox) | 58% | 84% | 100% | 86 of 90 | 6 of 7 | No | 1 |
| [Dialog](#dialog) | 58% | 85% | 99% | 50 of 58 | 3 of 7 | No | 1 |
| [Dropdown Menu](#dropdown-menu) | 57% | 79% | 99% | 88 of 112 | 0 of 8 | No | 3 |
| [Input](#input) | 52% | 79% | 100% | 72 of 72 | 7 of 7 | No | 0 |
| [Kbd](#kbd) | 50% | 75% | 100% | 14 of 14 | 5 of 5 | No | 0 |
| [Pagination](#pagination) | 65% | 88% | 100% | 128 of 128 | 4 of 4 | No | 0 |
| [Radio Group](#radio-group) | 68% | 88% | 100% | 150 of 158 | 5 of 7 | No | 1 |
| [Select](#select) | 62% | 80% | 99% | 118 of 126 | 8 of 10 | Yes | 3 |
| [Separator](#separator) | 86% | 95% | 100% | 10 of 10 | 5 of 5 | No | 0 |
| [Skeleton](#skeleton) | 75% | 95% | 100% | 10 of 10 | 5 of 5 | No | 0 |
| [Slider](#slider) | 73% | 96% | 99% | 60 of 82 | 1 of 6 | No | 1 |
| [Switch](#switch) | 71% | 90% | 100% | 84 of 88 | 6 of 7 | No | 1 |
| [Table](#table) | 71% | 88% | 100% | 154 of 154 | 7 of 7 | No | 0 |
| [Tabs](#tabs) | 61% | 85% | 99% | 75 of 98 | 0 of 6 | No | 3 |
| [Textarea](#textarea) | 47% | 65% | 100% | 62 of 62 | 6 of 6 | No | 0 |
| [Toggle](#toggle) | 47% | 77% | 100% | 116 of 116 | 7 of 7 | No | 0 |
| [Toggle Group](#toggle-group) | 58% | 84% | 100% | 188 of 188 | 7 of 7 | No | 0 |
| [Tooltip](#tooltip) | 55% | 83% | 100% | 40 of 40 | 5 of 5 | No | 0 |

Animations, screen sizes other than 1024 × 768 and browsers other than Chromium are not measured.

## Per component

### Accordion

Nuxt UI: Accordion. Examples: Basic, Multiple, Borders, Disabled, Long Label, Rich Content.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, outline, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, textWidth, textX, width, x.

### Alert

Nuxt UI: Alert. Examples: Default, Destructive, Without Icon, Title Only, Description Only, With Link, Action.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, outline, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

Gaps:

- Two pixels of the circle-alert icon are shaded differently: Nuxt UI draws an icon as a mask, shadcn/ui as an SVG. The app config cannot change the icon's drawing.

### Avatar

Nuxt UI: Avatar, AvatarGroup. Examples: Image, Fallback, Size, Badge, Badge with Icon, Group, Group with Badge, Group Count, Group Count with Icon.

With the app config only, these still differ: background, color, fontFamily, fontSize, lineHeight, pixels, shadow, textHeight, textWidth, textX, textY.

Gaps:

- AvatarGroup renders its count as an avatar with fallback text and nothing to tell the two apart. The smallest avatar has smaller text, so its count has too; shadcn/ui keeps the count at one text size.
- Not visible by itself: Nuxt UI's count is an avatar with a fallback inside, so the ring is on the avatar around the measured text.
- For the same reason the count gets the avatar's faint border, which shadcn/ui's count does not have. A selector for the count would also take the border off a real avatar in the last place.
- Two pixels of the plus icon are shaded differently: Iconify joins lucide's two strokes into one path, and Nuxt UI draws that as a mask. The app config cannot change the icon's drawing.

### Badge

Nuxt UI: Badge. Examples: Default, Secondary, Destructive, Outline, Ghost, Link, With Icon, Spinner, Invalid, As Link.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, outline, pixels, shadow, textWidth, textX, width, x.

### Breadcrumb

Nuxt UI: Breadcrumb. Examples: Default, Custom Separator, With Icon, Ellipsis, Dropdown.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, outline, pixels, shadow, textWidth, textX, width, x.

Gaps:

- shadcn/ui's menu is already open while its trigger is held down. Reka UI opens a menu only once the button is released, and a skin cannot change when.

### Button

Nuxt UI: Button. Examples: Default, Outline, Secondary, Ghost, Destructive, Link, Size, Icon, With Icon, With Icon Sizes, Rounded, Spinner, Disabled, As Link.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

### Button Group

Nuxt UI: FieldGroup. Examples: Default, Size, Vertical, Separator, Nested, With Input, With Text, With Select.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, contentX, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

Gaps:

- Two or three pixels in the middle of each plus icon are shaded differently: Iconify joins lucide's two strokes into one path, and Nuxt UI draws that as a mask. The app config cannot change the icon's drawing.

### Card

Nuxt UI: Card. Examples: Default, Title Only, Content Only, With Borders, Edge To Edge, Image, Custom Spacing.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, textHeight, textWidth, textX, textY, width, x.

No counterpart:

- Small: Nuxt UI's Card has no size prop.
- With Action: Nuxt UI's Card has no action slot, and its header slot replaces the title and the description.

### Checkbox

Nuxt UI: Checkbox. Examples: Default, Checked, With Label, Description, Choice Card, Invalid, Disabled.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, state, textWidth, width.

Gaps:

- Base UI renders a disabled checkbox as a span with tabindex=-1, which a script can focus. Reka UI renders a disabled button, which nothing can focus. Neither is in the tab order, so keyboard users never see the difference.

### Dialog

Nuxt UI: Modal. Examples: Default, Small, Custom Close Button, No Close Button, Description With Link, Scrollable Content, Sticky Footer.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, outline, pixels, shadow, textHeight, textWidth, textX, textY, width, x.

Gaps:

- A dialog opened with the keyboard shows the focus ring on its first button. Nuxt UI renders the close button in the header, before the footer, and shadcn/ui renders it last. A skin cannot reorder markup.

### Dropdown Menu

Nuxt UI: DropdownMenu. Examples: Default, Icons, Shortcuts, Destructive, Checkboxes, Checkboxes With Icons, Submenu, Long Text.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, height, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, textHeight, textWidth, textX, textY, width, x, y.

Gaps:

- A few pixels on the edge of the last letter of "⇧⌘P". Nuxt UI puts each key in an element of its own, and the browser rounds where each one starts. shadcn/ui draws one string.
- One pixel on the edge of the bell icon. Nuxt UI draws an icon as a CSS mask and shadcn/ui as an SVG, which the browser smooths differently.
- In dark mode, shadcn/ui's trigger keeps its hover background while the menu it opened is under the pointer's reach. Nuxt UI turns off pointer events on the page while a menu is open, so its trigger is not hovered. Only the `modal` prop changes that, and it also changes how the menu behaves.

No counterpart:

- Radio Group: Nuxt UI's menu has no radio item. Checkbox items with one checked stand in for it.

### Input

Nuxt UI: Input. Examples: Default, With Value, Password, File, Width, Disabled, Invalid.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, placeholderColor, shadow.

No counterpart:

- With Icon: shadcn/ui's Input takes no icon. Its Input Group, a separate component, adds one.
- Size: shadcn/ui's Input has one size, Nuxt UI's md.

### Kbd

Nuxt UI: Kbd. Examples: Default, Symbols, Group, In Button, In Tooltip.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, textWidth, textX, width, x.

No counterpart:

- Size: shadcn/ui's Kbd has one size, Nuxt UI's md.
- Variant: shadcn/ui's Kbd has one look, Nuxt UI's soft neutral.

### Pagination

Nuxt UI: Pagination. Examples: Default, Simple, Ellipsis, Large Numbers.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, shadow, textWidth, textX, width, x.

No counterpart:

- Icon Controls: shadcn/ui's previous and next links always carry a label, and it has no first or last page link.

### Radio Group

Nuxt UI: RadioGroup. Examples: Default, Description, Fieldset, Choice Card, Invalid, Disabled, Disabled Item.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, state, textWidth, width.

Gaps:

- Base UI renders a disabled radio as a span with tabindex=-1, which a script can focus. Reka UI renders a disabled button, which nothing can focus. Neither is in the tab order, so keyboard users never see the difference.

### Select

Nuxt UI: Select. Examples: Default, With Value, Size, Groups, With Icon, Below Trigger, Scrollable, Long Text, Disabled, Invalid.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, height, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, textY, width, x, y.

Needs its own CSS rules, besides the shared tokens:

- The scroll arrows of a long menu, drawn as pseudo-elements by the scroll-arrows utility, because Nuxt UI renders none. They show only in browsers with scroll-state container queries, and hovering them does not scroll.

Gaps:

- Base UI caps a menu over the trigger at the space below the trigger, which its script measures. Reka UI lets the menu run to the window's edge and gives CSS no such measurement in this position.
- Reka UI's script grows the menu to the full window height as it scrolls. Base UI's menu is already at its height cap, so it stays in place.
- When less than 100px of a menu fits over a trigger near the window's edge, Base UI's script moves the menu below the trigger. Reka UI's script always keeps it over the trigger, and a skin cannot tell when to switch.

### Separator

Nuxt UI: Separator. Examples: Default, Between Text, Vertical, Menu, List.

With the app config only, these still differ: background, pixels, x.

No counterpart:

- With Label: shadcn/ui's Separator takes no content.
- Dashed: shadcn/ui's Separator has no line styles.

### Skeleton

Nuxt UI: Skeleton. Examples: Default, Avatar, Text, Image, Form.

With the app config only, these still differ: background, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right.

### Slider

Nuxt UI: Slider. Examples: Default, Range, Multiple, Minimum and Maximum, Vertical, Disabled.

With the app config only, these still differ: background, pixels, shadow.

Gaps:

- On purpose: shadcn/ui's thumb has a focus ring in its classes, but Base UI focuses an input inside the thumb, so the ring never shows. The skin shows it, because without it keyboard users cannot see where they are.

### Switch

Nuxt UI: Switch. Examples: Default, Checked, With Label, Description, Size, Invalid, Disabled.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, shadow, state, textWidth, width.

Gaps:

- Base UI renders a disabled switch as a span with tabindex=-1, which a script can focus. Reka UI renders a disabled button, which nothing can focus. Neither is in the tab order, so keyboard users never see the difference.

No counterpart:

- Choice Card: Nuxt UI's Switch has no card variant, and always puts the switch before its label.

### Table

Nuxt UI: Table. Examples: Default, Caption, Footer, Selected, Actions, Empty, Scrollable.

With the app config only, these still differ: background, border-bottom, border-top, color, fontFamily, outline, pixels, textWidth, textX, width, x.

No counterpart:

- Footer Spanning Columns: Nuxt UI's Table sets a column span on body cells only.
- Sticky Header: shadcn/ui's Table has no sticky header.
- Loading: shadcn/ui's Table has no loading state.

### Tabs

Nuxt UI: Tabs. Examples: Default, Line, Vertical, Vertical Line, Disabled, Icons.

With the app config only, these still differ: background, color, fontFamily, outline, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, textY, width, x, y.

Gaps:

- Reka UI selects a tab when the mouse goes down or focus arrives. Base UI waits for the click or the Enter key. This is behaviour, which a skin cannot set; the activationMode prop turns off only the selection on focus.
- Base UI keeps a disabled tab focusable, so it can show a focus ring. Reka UI sets the native disabled attribute, and the browser never focuses it.
- An inactive tab's icon is translucent in light mode. shadcn/ui draws an SVG whose strokes darken where they overlap; Nuxt UI paints the icon as one mask, which stays even.

### Textarea

Nuxt UI: Textarea. Examples: Default, With Value, Long Value, Width, Disabled, Invalid.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, placeholderColor, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow.

### Toggle

Nuxt UI: Toggle. Examples: Default, Outline, Pressed, With Icon, Icon, Size, Disabled.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

No counterpart:

- Color: shadcn/ui's Toggle has no colours and no filled variants.

### Toggle Group

Nuxt UI: ToggleGroup. Examples: Default, Outline, Size, Attached, Vertical, Vertical Attached, Disabled.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

### Tooltip

Nuxt UI: Tooltip. Examples: Default, Sides, Icon Button, Long Text, Disabled Button.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

## Not compared

Only shadcn/ui has these:

- Aspect Ratio: Nuxt UI leaves this to Tailwind's aspect utilities.
- Code Block: Nuxt UI styles code only as typography, not as a component.
- Direction: A provider with no look of its own.
- Item: Nuxt UI has no general-purpose row; User covers one use of it.
- Label: Part of FormField in Nuxt UI.
- Marker: No Nuxt UI component plays this role.
- Menubar: No Nuxt UI component plays this role.
- Native Select: Nuxt UI's Select always draws its own menu.
- Questionnaire: No Nuxt UI component plays this role.
- Spinner: An icon in Nuxt UI. Compared inside Button.
- Typography: Page prose, not a component.
