# Parity results

A record of one measurement against the real shadcn/ui. This repository does not hold the tool that made it. What the numbers mean for the experiment is in [`how-easy.md`](./how-easy.md).

- **Check**: one look of one element in one state, such as its background while hovered in dark mode.
- **State**: one example in one interaction state and colour mode. It matches when every check and every pixel does.
- **Nuxt UI as shipped**, **App config only** and **Whole skin** are the same pages, built three times.

## Components

| Component | Checks: Nuxt UI as shipped | Checks: app config only | Checks: whole skin | Matching states | Examples at parity | Needs more than tokens | Gaps |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Accordion](#accordion) | 58% | 86% | 100% | 82 of 82 | 8 of 8 | No | 0 |
| [Alert](#alert) | 60% | 84% | 100% | 48 of 48 | 9 of 9 | No | 0 |
| [Alert Dialog](#alert-dialog) | 61% | 86% | 100% | 88 of 88 | 6 of 6 | No | 0 |
| [Attachment](#attachment) | 68% | 85% | 99% | 40 of 50 | 6 of 9 | No | 4 |
| [Avatar](#avatar) | 73% | 94% | 99% | 28 of 36 | 10 of 14 | No | 4 |
| [Badge](#badge) | 57% | 87% | 100% | 132 of 132 | 8 of 8 | No | 0 |
| [Breadcrumb](#breadcrumb) | 67% | 86% | 100% | 98 of 102 | 5 of 7 | No | 1 |
| [Bubble](#bubble) | 52% | 80% | 98% | 18 of 44 | 4 of 10 | No | 5 |
| [Button](#button) | 50% | 80% | 99% | 238 of 250 | 14 of 16 | No | 2 |
| [Button Group](#button-group) | 60% | 84% | 99% | 264 of 276 | 8 of 13 | No | 4 |
| [Calendar](#calendar) | 52% | 90% | 99% | 74 of 108 | 8 of 13 | Yes | 6 |
| [Card](#card) | 58% | 84% | 99% | 22 of 24 | 8 of 9 | No | 1 |
| [Carousel](#carousel) | 70% | 85% | 99% | 34 of 38 | 6 of 7 | No | 1 |
| [Chart](#chart) | 66% | 79% | 87% | 0 of 42 | 0 of 11 | No | 14 |
| [Checkbox](#checkbox) | 62% | 85% | 97% | 120 of 156 | 7 of 10 | No | 3 |
| [Collapsible](#collapsible) | 49% | 88% | 100% | 52 of 58 | 4 of 5 | No | 1 |
| [Combobox](#combobox) | 60% | 83% | 99% | 126 of 174 | 3 of 12 | No | 6 |
| [Command](#command) | 55% | 86% | 99% | 108 of 118 | 3 of 6 | No | 2 |
| [Context Menu](#context-menu) | 59% | 72% | 99% | 168 of 174 | 10 of 11 | No | 1 |
| [Data Table](#data-table) | 66% | 85% | 99% | 86 of 104 | 0 of 1 | No | 4 |
| [Date Picker](#date-picker) | 56% | 92% | 99% | 108 of 116 | 7 of 8 | Yes | 2 |
| [Dialog](#dialog) | 62% | 85% | 99% | 86 of 88 | 5 of 6 | No | 1 |
| [Drawer](#drawer) | 61% | 83% | 97% | 120 of 132 | 7 of 11 | No | 4 |
| [Dropdown Menu](#dropdown-menu) | 57% | 81% | 99% | 68 of 116 | 0 of 13 | No | 3 |
| [Empty](#empty) | 62% | 83% | 100% | 70 of 70 | 8 of 8 | No | 0 |
| [Field](#field) | 69% | 86% | 99% | 204 of 234 | 10 of 14 | Yes | 6 |
| [Hover Card](#hover-card) | 52% | 82% | 100% | 44 of 44 | 4 of 4 | No | 0 |
| [Input](#input) | 64% | 87% | 99% | 158 of 166 | 15 of 16 | No | 1 |
| [Input Group](#input-group) | 63% | 90% | 99% | 222 of 290 | 13 of 16 | Yes | 7 |
| [Input OTP](#input-otp) | 56% | 81% | 99% | 35 of 58 | 3 of 9 | No | 5 |
| [Kbd](#kbd) | 52% | 78% | 100% | 18 of 18 | 5 of 5 | No | 0 |
| [Message](#message) | 56% | 90% | 99% | 20 of 24 | 6 of 8 | No | 3 |
| [Message Scroller](#message-scroller) | 55% | 82% | 98% | 26 of 60 | 5 of 12 | Yes | 6 |
| [Navigation Menu](#navigation-menu) | 57% | 77% | 99% | 124 of 148 | 3 of 5 | No | 2 |
| [Pagination](#pagination) | 66% | 87% | 97% | 110 of 142 | 4 of 5 | No | 3 |
| [Popover](#popover) | 51% | 82% | 99% | 98 of 108 | 3 of 6 | No | 3 |
| [Progress](#progress) | 83% | 92% | 99% | 8 of 10 | 4 of 5 | No | 1 |
| [Radio Group](#radio-group) | 69% | 86% | 98% | 148 of 178 | 5 of 8 | No | 2 |
| [Resizable](#resizable) | 71% | 79% | 99% | 48 of 54 | 2 of 5 | No | 1 |
| [Scroll Area](#scroll-area) | 89% | 92% | 99% | 4 of 14 | 1 of 3 | No | 2 |
| [Select](#select) | 63% | 82% | 99% | 98 of 118 | 6 of 10 | Yes | 4 |
| [Separator](#separator) | 86% | 94% | 100% | 8 of 8 | 4 of 4 | No | 0 |
| [Sheet](#sheet) | 60% | 85% | 99% | 80 of 82 | 3 of 4 | Yes | 1 |
| [Sidebar](#sidebar) | 60% | 88% | 99% | 76 of 122 | 3 of 7 | No | 7 |
| [Skeleton](#skeleton) | 72% | 96% | 100% | 12 of 12 | 6 of 6 | No | 0 |
| [Slider](#slider) | 74% | 94% | 99% | 66 of 104 | 1 of 8 | No | 2 |
| [Switch](#switch) | 74% | 90% | 99% | 72 of 86 | 6 of 9 | No | 2 |
| [Table](#table) | 70% | 88% | 99% | 42 of 66 | 3 of 6 | No | 2 |
| [Tabs](#tabs) | 61% | 85% | 99% | 87 of 114 | 0 of 7 | No | 3 |
| [Textarea](#textarea) | 61% | 78% | 100% | 60 of 60 | 7 of 7 | No | 0 |
| [Toast](#toast) | 53% | 80% | 100% | 54 of 54 | 6 of 6 | No | 0 |
| [Toggle](#toggle) | 48% | 75% | 100% | 120 of 120 | 8 of 8 | No | 0 |
| [Toggle Group](#toggle-group) | 58% | 81% | 99% | 264 of 284 | 11 of 12 | No | 1 |
| [Tooltip](#tooltip) | 55% | 83% | 100% | 40 of 40 | 5 of 5 | No | 0 |
| [Trace](#trace) | 71% | 84% | 97% | 18 of 76 | 4 of 17 | No | 9 |

## Blocks

| Block | Checks: Nuxt UI as shipped | Checks: app config only | Checks: whole skin | Matching states | Examples at parity | Needs more than tokens | Gaps |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [dashboard-01](#dashboard-01) | 61% | 87% | 99% | 0 of 124 | 0 of 1 | No | 7 |
| [sidebar-01](#sidebar-01) | 63% | 88% | 99% | 18 of 36 | 0 of 1 | No | 2 |
| [sidebar-02](#sidebar-02) | 64% | 85% | 99% | 20 of 40 | 0 of 1 | No | 2 |
| [sidebar-03](#sidebar-03) | 63% | 88% | 100% | 34 of 34 | 1 of 1 | No | 0 |
| [sidebar-04](#sidebar-04) | 61% | 88% | 100% | 34 of 34 | 1 of 1 | No | 0 |
| [sidebar-05](#sidebar-05) | 63% | 87% | 100% | 44 of 44 | 1 of 1 | No | 0 |
| [sidebar-06](#sidebar-06) | 67% | 86% | 99% | 21 of 22 | 0 of 1 | No | 1 |
| [sidebar-07](#sidebar-07) | 62% | 86% | 99% | 35 of 42 | 0 of 1 | No | 3 |
| [sidebar-08](#sidebar-08) | 63% | 88% | 99% | 33 of 34 | 0 of 1 | No | 1 |
| [sidebar-09](#sidebar-09) | 71% | 85% | 99% | 22 of 24 | 0 of 1 | No | 1 |
| [sidebar-10](#sidebar-10) | 59% | 91% | 99% | 29 of 34 | 0 of 1 | No | 3 |
| [sidebar-11](#sidebar-11) | 61% | 89% | 99% | 0 of 26 | 0 of 1 | No | 2 |
| [sidebar-12](#sidebar-12) | 65% | 83% | 100% | 2 of 20 | 0 of 1 | No | 1 |
| [sidebar-13](#sidebar-13) | 57% | 85% | 99% | 20 of 22 | 0 of 1 | No | 1 |
| [sidebar-14](#sidebar-14) | 61% | 88% | 100% | 30 of 30 | 1 of 1 | No | 0 |
| [sidebar-15](#sidebar-15) | 58% | 87% | 100% | 0 of 48 | 0 of 1 | No | 2 |
| [sidebar-16](#sidebar-16) | 62% | 86% | 97% | 0 of 46 | 0 of 1 | No | 3 |
| [login-01](#login-01) | 64% | 86% | 100% | 28 of 28 | 1 of 1 | Yes | 0 |
| [login-02](#login-02) | 72% | 84% | 100% | 28 of 28 | 1 of 1 | Yes | 0 |
| [login-03](#login-03) | 64% | 84% | 100% | 46 of 46 | 1 of 1 | Yes | 0 |
| [login-04](#login-04) | 66% | 85% | 100% | 52 of 52 | 1 of 1 | Yes | 0 |
| [login-05](#login-05) | 68% | 85% | 100% | 40 of 40 | 1 of 1 | Yes | 0 |
| [signup-01](#signup-01) | 61% | 81% | 100% | 40 of 40 | 1 of 1 | No | 0 |
| [signup-02](#signup-02) | 70% | 86% | 100% | 40 of 40 | 1 of 1 | No | 0 |
| [signup-03](#signup-03) | 65% | 86% | 100% | 34 of 34 | 1 of 1 | No | 0 |
| [signup-04](#signup-04) | 68% | 86% | 100% | 46 of 46 | 1 of 1 | No | 0 |
| [signup-05](#signup-05) | 69% | 84% | 100% | 28 of 28 | 1 of 1 | No | 0 |

## What is not measured

- Animations, phone sizes, and browsers other than Chromium.
- Photos: a flat colour stands in for every remote image.
- In a state with a gap, further pixel differences count as part of that gap.
- Inside an icon, up to 8 pixels may differ: Nuxt UI draws icons as masks, shadcn/ui as SVG.

## Per component

### Accordion

Nuxt UI: Accordion. Examples: Demo, Basic, Multiple, Disabled, Borders, Card, Long Label, Rich Content.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, outline, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, textWidth, textX, width, x.

### Alert

Nuxt UI: Alert. Examples: Demo, Basic, Destructive, Action, Custom Colors, Title Only, Description Only, With Link, Action With Icon.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, outline, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

### Alert Dialog

Nuxt UI: Modal. Examples: Demo, Basic, Small, Media, Small with Media, Destructive.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, outline, pixels, shadow, textWidth, textX, width, x.

### Attachment

Nuxt UI: ChatAttachment. Examples: Demo, Image, States, Sizes, Group, Trigger, Small With Action, Long Title, Vertical Icon.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, count, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textY, width.

Gaps:

- Nuxt UI's ChatAttachment has one status, idle, for a file that waits and for one that is done. The skin gives it the look of the done one, so a waiting file has no dashed border.
- Nuxt UI's ChatAttachment has one button, which removes the file, and no slot for more. A card that opens a dialog is a button itself, so it cannot hold even that one.
- The missing buttons and the dashed border, as above. Nuxt UI also has no processing status, so that file shows the spinner of an upload.
- Nuxt UI has no row of attachments. Its scroll area fades the end of the row the same way, but its mask blends the first icon and the left edge of the first card slightly differently.

No counterpart:

- Thumbnail: shadcn/ui's Attachment has no variant that shows the preview alone.

### Avatar

Nuxt UI: Avatar, AvatarGroup. Examples: Demo, Basic, Badge, Badge with Icon, Avatar Group, Avatar Group Count, Avatar Group with Icon, Sizes, Dropdown, Fallback, Badge Sizes, Group with Badge, Group Count Sizes, Group Count with Icon Sizes.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, count, fontFamily, fontSize, lineHeight, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textX, textY.

Gaps:

- Not visible by itself: Nuxt UI's count is an avatar with a fallback inside, so the ring is on the avatar around the measured text.
- For the same reason the count gets the avatar's faint border, which shadcn/ui's count does not have. A selector for the count would also take the border off a real avatar in the last place.
- shadcn/ui's menu is already open while its trigger is held down. Reka UI opens a menu only once the button is released, and a skin cannot change when.
- AvatarGroup renders its count as an avatar with fallback text and nothing to tell the two apart. The smallest avatar has smaller text, so its count has too; shadcn/ui keeps the count at one text size.

### Badge

Nuxt UI: Badge. Examples: Demo, Variants, With Icon, With Spinner, Link, Custom Colors, Variants As Links, Invalid.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, outline, pixels, shadow, textWidth, textX, width, x.

### Breadcrumb

Nuxt UI: Breadcrumb. Examples: Demo, Basic, Custom separator, Dropdown, Collapsed, Link component, With Icon.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, outline, pixels, shadow, textWidth, textX, width, x.

Gaps:

- shadcn/ui's menu is already open while its trigger is held down. Reka UI opens a menu only once the button is released, and a skin cannot change when.

### Bubble

Nuxt UI: ChatMessage. Examples: Demo, Variants, Alignment, Group Demo, Links and Buttons, Reactions, Show More / Collapsible, Tooltip, Popover, Long Text.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, height, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textX, textY, width, x, y.

Gaps:

- Nuxt UI keeps the white space of a message, so the space at a line break still counts as text. It does not show, and collapsing it would drop the line breaks a user types.
- Nuxt UI's ChatMessage has no reactions. The page puts them inside the box, where they count as its text. They are compared by themselves.
- Nuxt UI has one grey message without a frame, neutral soft, and the skin gives it the look of shadcn/ui's muted bubble. The secondary bubble only differs by a slightly lighter text in light mode.
- The lighter text of the secondary bubble, as above.
- The example gives a link button no padding and a grey text. In shadcn/ui a `has` variant keeps the space after the icon, and no hover colour replaces the grey. In Nuxt UI the class removes the space, and its link has a hover colour of its own.

### Button

Nuxt UI: Button. Examples: Demo, Size, Default, Outline, Secondary, Ghost, Destructive, Link, Icon, With Icon, Rounded, Spinner, Group Demo, As Link, With Icon Sizes, Disabled.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

Gaps:

- The docs mark the spinner after "Downloading" as an icon at the start, which trims the padding on the side without the icon. Nuxt UI knows where its icon is, so the skin trims the side of the icon, as shadcn/ui does for a correctly marked one.
- shadcn/ui opens a menu as soon as the mouse button goes down, Nuxt UI once it is released. The scripts of Base UI and Reka UI decide this.

### Button Group

Nuxt UI: FieldGroup. Examples: Demo, Orientation, Size, Nested, Separator, Split, Input, Input Group, Dropdown Menu, Select, Popover, Vertical Separator, With Text.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, contentX, count, fontFamily, height, opacity, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textX, textY, width, x, y.

Gaps:

- shadcn/ui opens a menu as soon as the mouse button goes down, Nuxt UI once it is released. The scripts of Base UI and Reka UI decide this.
- The docs open the tooltip from the whole addon. Nuxt UI's Input renders that box itself, so the app can only put a Tooltip on the icon inside it, and the tooltip sits closer to that icon.
- shadcn/ui dims an addon when the app also sets `data-disabled` on the group, which the docs do not do here. Nuxt UI has only the input's `disabled`, so the skin dims the slots of every disabled input.
- Without room to align with the end of its trigger, Base UI's script aligns a popup with the start instead. Reka UI's script keeps the end and moves the popup into the window. In the middle of a page both sit in the same place.

### Calendar

Nuxt UI: Calendar. Examples: Demo, Persian Calendar, Basic, Range Calendar, Month and Year Selector, Presets, Date and Time Picker, Booked dates, Custom Cell Size, Week Numbers, Multiple, Disabled Dates, Large Cells.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, count, fontFamily, pixels, placeholderColor, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

Needs more than the app config and the shared tokens:

- The two-letter names of the weekdays, which the examples write in the `week-day` slot. Nuxt UI's `weekdayFormat` offers one letter, three letters or the whole name.
- The month and year dropdowns, which the examples write as two Selects in the `heading` slot. Nuxt UI's Calendar has none of its own. The skin gives those Selects the look of shadcn/ui's, but their menu is Nuxt UI's, where shadcn/ui opens the browser's.
- The small Card around "Presets" and "Date and Time Picker". Nuxt UI's Card has no `size`, so the examples set the skin's `--card-spacing` themselves.

Gaps:

- A day of the next or previous month takes focus in shadcn/ui when it is clicked, and shows the ring. Reka UI gives such a day no tab index, so it can be clicked but not focused.
- The docs give this example a copy of the Calendar with its own corners. The skin follows the Calendar that shadcn/ui installs. The boxes have no background here, so nothing shows.
- date-fns shortens the Persian weekdays to a number and a letter, such as 1ش. Nuxt UI takes their names from the browser, which knows one letter or the whole name.
- shadcn/ui writes a caption above each month. Nuxt UI writes one heading for all of them, such as "June - July 2025", and a skin cannot split it.
- shadcn/ui draws a booked day as a disabled button, which cannot take focus. Reka UI lets the keyboard reach an unavailable day, so a screen reader can announce it, and the skin keeps the ring that shows where the keyboard is.
- shadcn/ui writes the number of a week with two digits, such as 01. Nuxt UI writes 1, and has no slot to change it.

No counterpart:

- Month and Year Views: shadcn/ui's Calendar cannot switch to a grid of months or years, and has no buttons that move by a year.

### Card

Nuxt UI: Card. Examples: Demo, Size, Spacing, Edge to Edge, Image, Title Only, Content Only, With Borders, Image Without Overlay.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, count, fontFamily, height, pixels, placeholderColor, textHeight, textWidth, textX, textY, width, x, y.

Gaps:

- Not visible by itself: Card has no place for an image above its header, so the image takes the header slot. That slot replaces the title and description, which move to the body.

### Carousel

Nuxt UI: Carousel. Examples: Demo, Sizes, Spacing, Orientation, API, Plugins, Uneven Slides.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, height, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textX, textY.

Gaps:

- shadcn/ui stretches slides to the tallest one. Nuxt UI aligns them to the top, because its `autoHeight` prop measures each slide's own height. The theme gets no variant for that prop, so stretching slides in the skin would break it.

No counterpart:

- Dots: shadcn/ui's Carousel has no dots.

### Chart

Nuxt UI: Chart. Examples: Demo, Your First Chart, Add a Grid, Add an Axis, Add Tooltip, Add Legend, Y Axis, Legend On Top, Line, Stacked Area, Donut.

With the app config only, these still differ: background, border-bottom, border-left, color, count, fontFamily, height, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, textHeight, textWidth, textX, textY, width, x, y.

Gaps:

- The boxes match. The text inside them is the axis and tooltip text of the gaps below.
- The box itself matches. The text inside it is the axis, legend and tooltip text of the gaps below.
- A script leaves out the days that do not fit. The docs ask recharts for 32px between two labels, TanStack Charts packs them closer, and Nuxt UI's Chart has no prop for it.
- A script draws the bars. shadcn/ui's have four round corners, a 4px gap in a group and a grey band behind the hovered group. Nuxt UI's have two round corners, other widths and heights, and no band.
- recharts puts the tooltip beside the pointer or the category. Nuxt UI centres it above the nearest data point, whose place on the screen its plot decides.
- The docs format a label twice: short on the axis (Jan) and long in the tooltip (January). Nuxt UI's Chart shows the text of the data in both places, and formats only values.
- A script places the plot. recharts keeps a 5px margin and 30px for the axis, TanStack Charts measures the labels and leaves 4px. Only a hand-written `definition` can set other margins. The colour differs too, which the tool cannot read from SVG text: shadcn/ui asks for muted-foreground, but its selector misses the class names of recharts 3.8, so recharts' own #666 shows. The skin uses the colour shadcn/ui asks for.
- shadcn/ui turns off the outline of a focused chart and shows only the tooltip. The skin keeps Nuxt UI's focus ring, in shadcn/ui's ring colour, so keyboard users can see where they are.
- A script places the legend, by default above the plot where shadcn/ui's is below. It also spaces the entries for its own 11px text before the skin sets 12px. Only a hand-written `definition` can move it.
- The boxes are not the same thing. shadcn/ui's legend is HTML: a row as wide as the plot with padding, and labels that contain their swatch. Nuxt UI's is SVG text next to a circle.
- Not visible. The skin cuts the same 8px rounded square out of a 12px SVG circle, which has a fill and a clip path where shadcn/ui's div has a background and a radius.
- recharts picks the steps 0, 80, 160 to 320 for this data and TanStack Charts 0, 100, 200 to 400. The labels are different numbers in different places, and Nuxt UI's Chart has no prop for the steps.
- A script draws the curves on a scale with other steps and another height. On hover, shadcn/ui puts a dot on every line and Nuxt UI only on the nearest one.
- A script draws the ring. recharts fills 80% of the box and starts at the right, counterclockwise. Nuxt UI fills the whole box and starts at the top, clockwise, and its `thickness` prop only moves the inner edge.

No counterpart:

- Tooltip: The docs draw this picture by hand, with no chart component behind it. It shows a series marked with a dot, a line or a dashed line, and Nuxt UI's tooltip has only the dot.
- Radar: Nuxt UI's Chart has four types: line, area, bar and donut. Radar, radial and horizontal bar charts need a TanStack Charts definition written by hand.

### Checkbox

Nuxt UI: Checkbox. Examples: Demo, Invalid State, Basic, Description, Disabled, Group, Table, Checked Choice Card, Invalid Checked, Disabled Checked.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, height, lineHeight, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, state, textWidth, textY, width, y.

Gaps:

- The taller label makes the first row 3.25px taller, which moves everything under it.
- The first row uses shadcn/ui's Label, with a line height of 1, and every other row its FieldLabel, with 1.375. Nuxt UI's Checkbox has one label for both, and the skin matches the FieldLabel.
- Base UI renders a disabled checkbox as a span with tabindex=-1, which a script can focus. Reka UI renders a disabled button, which nothing can focus. Neither is in the tab order, so keyboard users never see the difference.

### Collapsible

Nuxt UI: Collapsible. Examples: Demo, Basic, Settings Panel, File Tree, Disabled.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textY.

Gaps:

- The chevron of an open folder points down in Nuxt UI and stays put in shadcn/ui. The docs example turns it on data-state, which Base UI never sets and Reka UI does.

### Combobox

Nuxt UI: InputMenu, SelectMenu. Examples: Demo, Basic, Multiple, Clear Button, Groups, Custom Items, Invalid, Disabled, Auto Highlight, Popup, Input Group, Popup With Placeholder.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, count, fontFamily, pixels, placeholderColor, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width.

Gaps:

- Base UI opens the popup when the pointer goes down, Reka UI when it comes up again. That is script, which a skin cannot reach.
- The same early opening: while the button is held down, Base UI has already moved the focus to the input and shows the button of an open popup.
- Reka UI highlights the first item when the popup opens, so Enter picks it. Base UI highlights nothing until an arrow key or the pointer does. Hiding the highlight would hide what Enter picks.
- Reka UI also highlights the first match after every typed letter. Base UI does that only with `autoHighlight`, and those examples match. Nuxt UI has no prop that turns it off.
- Base UI keeps the focus in the input after an item is clicked, so its focus ring stays. In Reka UI the click moves the focus to the item, and it is lost when the popup closes.
- Two pixels in the "(br)" of a description. React writes it as four pieces of text and Nuxt UI as one, and the browser rounds where each piece starts.

### Command

Nuxt UI: CommandPalette. Examples: Demo, Basic, Shortcuts, Groups, Scrollable, Checked.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, placeholderColor, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

Gaps:

- Reka UI drops the highlight when the pointer leaves the palette, until a key is pressed. shadcn/ui's cmdk keeps the last highlighted item. A skin cannot tell which item that was.
- Six pixels on the edge of the "H" of "⌘H". Nuxt UI puts each key in an element of its own, and the browser rounds where each one starts. shadcn/ui draws one string.

### Context Menu

Nuxt UI: ContextMenu. Examples: Demo, Basic, Submenu, Shortcuts, Groups, Icons, Checkboxes, Radio, Destructive, Sides, Disabled Checkbox.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, textWidth, textX, textY, width, x, y.

Gaps:

- Nuxt UI's context menu has no side to choose: Reka UI fixes it to the right of the pointer, and to the left only when there is no room. A class cannot know which side an example asks for.

### Data Table

Nuxt UI: Table. Examples: Demo.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, count, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

Gaps:

- shadcn/ui's menu is already open while its trigger is held down. Reka UI opens a menu only once the button is released, and a skin cannot change when.
- When only some rows are selected, shadcn/ui's header checkbox shows a check mark on the unchecked grey box, which reads as checked. The skin's Checkbox keeps Nuxt UI's dash on a filled box, which reads as partly selected. This is Checkbox's look, not Table's.
- Two pixels of one letter in the row count. React writes the sentence as several texts and Vue as one, and the browser shades the letters of each text by itself. Split the same way, the letter changes in Nuxt UI too.
- In dark mode, shadcn/ui's trigger keeps its hover background while the menu it opened is under the pointer's reach. Nuxt UI turns off pointer events on the page while a menu is open, so its trigger is not hovered. Only the menu's `modal` prop changes that, and it also changes how the menu behaves.

No counterpart:

- Pinned Column: shadcn/ui's Table has no look for a pinned column.

### Date Picker

Nuxt UI: Popover, Calendar. Examples: Demo, Basic, Range Picker, Date of Birth, Input, Time Picker, Natural Language Picker, Disabled.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, contentX, count, fontFamily, pixels, placeholderColor, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

Needs more than the app config and the shared tokens:

- The distance of the popover in "Input" and "Natural Language Picker". The skin moves every popover 4px towards its trigger, because Nuxt UI's default is 8px and shadcn/ui's 4px. An example with its own `sideOffset` therefore writes 4px more than shadcn/ui's.

Gaps:

- React writes the two dates as several pieces of text, Nuxt UI's label as one. The browser rounds the letters of each piece apart, which shades one pixel differently.
- shadcn/ui writes a caption above each month. Nuxt UI writes one heading for all of them, such as "January - February 2025", and a skin cannot split it.

### Dialog

Nuxt UI: Modal. Examples: Demo, Custom Close Button, No Close Button, Sticky Footer, Scrollable Content, Description With Link.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, outline, pixels, placeholderColor, shadow, textHeight, textWidth, textX, textY, width, x.

Gaps:

- A dialog opened with the keyboard shows the focus ring on its first button. Nuxt UI renders the close button in the header, before the footer, and shadcn/ui renders it last. A skin cannot reorder markup.

### Drawer

Nuxt UI: Drawer. Examples: Demo, Position, Swipe Handle, Nested, Non Modal, Snap Points, Responsive, Top, Left, Right, Scrollable Content.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, height, opacity, pixels, placeholderColor, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textX, textY, width, x, y.

Gaps:

- Vaul, the library under Nuxt UI's Drawer, stops the drawer from taking focus when it opens. The trigger keeps its focus ring behind the overlay. shadcn/ui moves focus into the drawer.
- The docs confirm with Sonner, a toast library of its own look. The skin gives Nuxt UI's toast the look of shadcn/ui's Toast component.
- shadcn/ui shrinks the drawer behind a nested one to the height of the front drawer, scales it to 95% and hides its content. Vaul scales it by 16px in an inline style, and gives CSS no height of the front drawer. Without that height, hidden content would leave a large empty panel.
- Vaul places a snap point by its distance from the height of the window, and Base UI by its distance from the height of the drawer. The drawer is 6rem shorter than the window, so it opens 6rem lower. A drawer as tall as the window would leave the screen at the last snap point.

### Dropdown Menu

Nuxt UI: DropdownMenu. Examples: Demo, Basic, Submenu, Shortcuts, Icons, Checkboxes, Checkboxes Icons, Radio Group, Radio Icons, Destructive, Avatar, Complex, Long Text.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, count, fontFamily, height, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textX, textY, width, x, y.

Gaps:

- shadcn/ui's menu opens as soon as the mouse button goes down, Nuxt UI's once it is released.
- A few pixels on the edge of the last letter of "⇧⌘P". Nuxt UI puts each key in an element of its own, and the browser rounds where each one starts. shadcn/ui draws one string.
- In dark mode, shadcn/ui's trigger keeps its hover background while the menu it opened is under the pointer's reach. Nuxt UI turns off pointer events on the page while a menu is open, so its trigger is not hovered. Only the `modal` prop changes that, and it also changes how the menu behaves.

### Empty

Nuxt UI: Empty. Examples: Demo, Outline, Background, Avatar, Avatar Group, InputGroup, Loading, With Link.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, outline, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

### Field

Nuxt UI: FormField. Examples: Demo, Input, Textarea, Select, Slider, Fieldset, Checkbox, Radio, Switch, Choice Card, Field Group, Responsive Layout, Invalid, Disabled.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, contentX, fontFamily, height, lineHeight, opacity, pixels, placeholderColor, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, state, textHeight, textWidth, textX, textY, width, x, y.

Needs more than the app config and the shared tokens:

- Nuxt UI has no component for shadcn/ui's FieldSet, FieldLegend, FieldGroup and FieldSeparator. The skinned app writes them as plain elements with layout and text classes, around Nuxt UI's fields.

Gaps:

- Base UI caps a menu over the trigger at the space below the trigger, which its script measures. Reka UI lets the menu run to the window's edge and gives CSS no such measurement in this position.
- shadcn/ui has two parts for the name of a field, and the title is 0.75px taller than the label. Nuxt UI's FormField has one label, which matches the other. The difference rounds away in the screenshots.
- On purpose: shadcn/ui's thumb has a focus ring in its classes, but Base UI focuses an input inside the thumb, so the ring never shows. The skin shows it, because without it keyboard users cannot see where they are.
- shadcn/ui fades the label of a disabled checkbox only when the app also marks the field as disabled, which the docs leave out here. Nuxt UI knows it from the checkbox, so its label always fades.
- Base UI renders a disabled checkbox as a span with tabindex=-1, which a script can focus. Reka UI renders a disabled button, which nothing can focus. Neither is in the tab order, so keyboard users never see the difference.
- Nuxt UI's FormField is vertical or horizontal. It has no orientation that switches with the width of its container, as shadcn/ui's Field has.

No counterpart:

- Hint: shadcn/ui's Field has no hint beside the label.
- Size: shadcn/ui's Field has one size, Nuxt UI's md.

### Hover Card

Nuxt UI: Popover. Examples: Demo, Sides, Alignments, With Avatar.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

### Input

Nuxt UI: Input. Examples: Demo, Basic, Field, Field Group, Disabled, Invalid, File, Inline, Grid, Required, Badge, Input Group, Button Group, Form, With Value, Width.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, contentX, fontFamily, pixels, placeholderColor, shadow, textWidth, textX, width, x.

Gaps:

- Nuxt UI draws the star of a required field as a pseudo-element, whose text the tool cannot measure. The screenshots match.

No counterpart:

- Size: shadcn/ui's Input has one size, Nuxt UI's md.

### Input Group

Nuxt UI: Input, Textarea. Examples: Demo, inline-start, inline-end, block-start, block-end, Icon, Text, Button, Kbd, Dropdown, Spinner, Textarea, Custom Input, Disabled, Invalid, Textarea With Icon.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, contentX, count, fontFamily, pixels, placeholderColor, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, textY, width, x, y.

Needs more than the app config and the shared tokens:

- Nuxt UI has no prop that puts a slot of an Input above or below the text. The skin does it when the app gives the Input the class `h-auto`, which shadcn/ui's docs also put on such an Input Group.

Gaps:

- shadcn/ui's docs put two addons side by side before the input. Nuxt UI's Input has one leading slot, which holds both the button and the text. The screenshots match.
- A pressed button moves down 1px, unless it opens a popup. In Nuxt UI the button itself opens the popover. In shadcn/ui's docs the addon around it does.
- In shadcn/ui's docs the whole addon around the button opens the popover, so the popover lines up with the addon and the button does not know that it is open. A slot of Nuxt UI's Input is no component and cannot be a trigger, so the button is: the popover starts 8px further right and 6px higher, and the button takes its open colour.
- shadcn/ui's docs colour the fill and stroke of the star. Nuxt UI draws an icon as a mask, which only has a text colour. The screenshots match.
- Base UI opens a menu when the pointer goes down, Reka UI when it comes up again. A skin cannot change a script.
- In dark mode, shadcn/ui's trigger keeps its hover background under the pointer. Nuxt UI turns off pointer events on the page while a menu is open, so its trigger is not hovered.
- The docs put a bare textarea from another package in the group, which has the browser's placeholder colour. Nuxt UI's Input Group is its Textarea, so the placeholder has the colour of every other field.

No counterpart:

- Size: shadcn/ui's Input Group has one size, Nuxt UI's md.

### Input OTP

Nuxt UI: PinInput. Examples: Demo, Pattern, Separator, Disabled, Controlled, Invalid, Four Digits, Alphanumeric, Form.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textX, textY, width.

Gaps:

- shadcn/ui draws its own caret in the empty slot, 16px high. Nuxt UI shows the browser's caret there, which screenshots leave out. No other pixel differs.
- One pixel at the edge of a digit: the browser places text in an input differently.
- shadcn/ui draws the error ring around a group of slots. Nuxt UI has no element for that group, so the skin draws the ring on the slots and clips it to the outside of the group.
- Three edge pixels on the round corner of a group, shaded differently because the skin clips the ring there.
- shadcn/ui stacks two translucent rings on the focused slot of an invalid group: its own, over the one of the group. Nuxt UI has one element for both, so the ring there is lighter.

Compared by screenshot only:

- shadcn/ui draws the characters as text over one hidden input. Nuxt UI renders a real input per slot, whose text the tool cannot measure. The characters are the same in the screenshots.
- An empty slot has no text in shadcn/ui, and an empty input in Nuxt UI, so there is no font to compare. Both match once the slot has a character.

No counterpart:

- Size: shadcn/ui's Input OTP has one size, Nuxt UI's md.
- Masked: shadcn/ui's Input OTP always shows what the user typed.

### Kbd

Nuxt UI: Kbd. Examples: Demo, Group, Button, Tooltip, Input Group.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

No counterpart:

- Size: shadcn/ui's Kbd has one size, Nuxt UI's md.
- Variant: shadcn/ui's Kbd has one look, Nuxt UI's soft neutral.

### Message

Nuxt UI: ChatMessage. Examples: Demo, Avatar, Group, Header and Footer, Actions, Attachment, Header and Footer with Avatar, Unframed.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, textHeight, textWidth, textX, width, x.

Gaps:

- Nuxt UI's ChatMessage has no reactions. The page puts them inside the box, where they count as its text. They are compared by themselves.
- Nuxt UI's ChatShimmer takes one plain text, so the name of who is typing cannot be bolder than the rest.
- Nuxt UI's ChatAttachment has one button, which removes the file. It has no slot for a download button.

### Message Scroller

Nuxt UI: ChatMessages. Examples: Demo, Anchoring Turns, Group Chat, Keeping Context Visible, Following the Live Edge, Opening Saved Threads, Loading Earlier Messages, Animating New Messages, Jumping to Messages, Tracking the Reader's Position, Reading Scroll State, With Avatars.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, count, fontFamily, fontSize, fontWeight, height, letterSpacing, lineHeight, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textDecoration, textHeight, textWidth, textX, textY, width, x, y.

Needs more than the app config and the shared tokens:

- The thin scrollbar and its reserved room, set on the element around ChatMessages, because the scroll area is the app's own element.

Gaps:

- The next message in the read-only textarea, as above.
- The page shows the next message in a read-only textarea, because Nuxt UI has no field around free content. A textarea's value is no text that can be measured. The screenshots compare it.
- shadcn/ui fades the messages at the bottom of the scroll area until its end is reached. In Nuxt UI that area is the app's own element and holds the scroll button too, so a fade on it would also fade the button.
- shadcn/ui scrolls any item marked as an anchor to the top, and makes room below it. Nuxt UI does this for a sent user message only, not for a marker.
- shadcn/ui scrolls to the end once. When its font arrives later, the text grows and the transcript stands before the end, with the button to scroll there. Nuxt UI scrolls again after 100ms and reaches the end.
- The docs announce the loaded history with a Sonner toast. The skin gives Nuxt UI's toast the look of shadcn/ui's own Toast instead.

No counterpart:

- Scroll to Start: Nuxt UI's ChatMessages only has a button that scrolls to the end.
- Indicator: shadcn/ui's Message Scroller has no indicator for a reply that is on its way.

### Navigation Menu

Nuxt UI: NavigationMenu. Examples: Demo, Active, Link Icon, Disabled, Align End.

With the app config only, these still differ: background, color, fontFamily, height, opacity, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textX, width, x.

Gaps:

- shadcn/ui's disabled trigger looks enabled: Base UI marks it with `aria-disabled` and the component only styles `:disabled`. The skin keeps the faded look shadcn/ui's classes ask for, because a disabled item has to look disabled.
- Letters half a pixel to the side. Reka UI rounds the popup's distance to the bar, so a bar that starts between two pixels takes the popup with it. shadcn/ui's popup always starts on a whole pixel.

### Pagination

Nuxt UI: Pagination. Examples: Demo, Simple, Icons Only, Ellipsis, Large Numbers.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, count, fontFamily, pixels, shadow, textWidth, textX, width, x.

Gaps:

- The links move half the width of that missing ellipsis, because the row is centred.
- Nuxt UI's Pagination works out its page links from a total, and shows an ellipsis only between two of them. The docs write each link by hand, with an ellipsis that no last page follows.
- The missing ellipsis and the links that move for it.

No counterpart:

- Icon Controls: shadcn/ui's previous and next links always carry a label, and it has no first or last page link.

### Popover

Nuxt UI: Popover. Examples: Demo, Basic, Align, With Form, Sides, With Actions.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, contentX, fontFamily, pixels, placeholderColor, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textX, textY, width, x.

Gaps:

- Both libraries focus the first field as the popover opens. Reka UI's script also selects its text, and the browser highlights that.
- When nothing inside a popover can take focus, Base UI focuses the popover itself. Reka UI leaves the focus on the trigger, which rightly keeps its ring.
- The label and the input share the row by shrinking, and shadcn/ui's input shrinks less because of its own padding. Nuxt UI's sits in two wrappers without padding, so it ends up 3px narrower.

No counterpart:

- Arrow: shadcn/ui's Popover has no arrow.

### Progress

Nuxt UI: Progress. Examples: Demo, Label, Controlled, Empty and Full, With Value.

With the app config only, these still differ: background, color, count, fontFamily, pixels, textWidth, textX, width, x.

Gaps:

- The docs give the slider one number, for which shadcn/ui's Slider draws two thumbs in the same place. Only the doubled shadow shows. Nuxt UI's Slider draws one.

Compared by screenshot only:

- Not visible. Nuxt UI's Progress has no label, so the example puts it in a FormField, whose label fills the row and has a tighter line height. The text is in the same place.
- shadcn/ui sets the width of the bar, Nuxt UI slides a full-width bar out of its track with an inline transform, so the part outside the track is hidden but still measured.

No counterpart:

- Indeterminate: shadcn/ui's bar stays empty while the value is unknown. Nuxt UI animates it.
- Steps: shadcn/ui's Progress has no named steps.
- Size: shadcn/ui's Progress has one size, Nuxt UI's md.
- Vertical: shadcn/ui's Progress is horizontal only.

### Radio Group

Nuxt UI: RadioGroup. Examples: Demo, Description, Choice Card, Fieldset, Disabled, Invalid, Legend Only, Disabled Group.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, height, lineHeight, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, state, textHeight, textWidth, textY, width, y.

Gaps:

- This example uses shadcn/ui's Label, with a line height of 1, and every other one its FieldLabel, with 1.375. Nuxt UI's RadioGroup has one label for both, and the skin matches the FieldLabel, so each row is 3.25px taller.
- Base UI renders a disabled radio as a span with tabindex=-1, which a script can focus. Reka UI renders a disabled button, which nothing can focus. Neither is in the tab order, so keyboard users never see the difference.

### Resizable

Nuxt UI: Splitter. Examples: Demo, Vertical, Handle, Without Handle, Disabled.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, height, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textX, textY, width, x, y.

Gaps:

- Under a pixel. Reka UI's script counts a drag as a share of the group with its border and handle, but moves the panels by that share of the space without them. So the handle falls behind the pointer by 1px in 100.

### Scroll Area

Nuxt UI: ScrollArea. Examples: Demo, Horizontal Demo, Nothing To Scroll.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, outline, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, textWidth.

Gaps:

- Nuxt UI's ScrollArea has no scrollbar of its own: it scrolls with the browser's. The app config gives that one shadcn/ui's thumb in Chrome and Safari, but the tool cannot see it, because its headless browser hides native scrollbars. It also takes 10px of room next to the content, where shadcn/ui's lies on top.
- The same ring in the same place on another element: shadcn/ui draws it around the element that scrolls inside the root. In Nuxt UI the root itself scrolls.

No counterpart:

- Both Directions: Nuxt UI's ScrollArea scrolls along its `orientation` only.

### Select

Nuxt UI: Select. Examples: Demo, Align Item With Trigger, Groups, Scrollable, Disabled, Invalid, Small, With Icon, Long Text, Disabled Item.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, count, fontFamily, height, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, textY, width, x, y.

Needs more than the app config and the shared tokens:

- The scroll arrows of a long menu, drawn as pseudo-elements by the scroll-arrows utility, because Nuxt UI renders none. They show only in browsers with scroll-state container queries, and hovering them does not scroll.

Gaps:

- With no value, shadcn/ui checks the item whose value is null and still shows its label in the placeholder colour. Nuxt UI shows a chosen null item as a value, in the full text colour, so the example leaves it unchosen and uses a placeholder.
- Base UI caps a menu over the trigger at the space below the trigger, which its script measures. Reka UI lets the menu run to the window's edge and gives CSS no such measurement in this position.
- Reka UI's script grows the menu to the full window height as it scrolls. Base UI's menu is already at its height cap, so it stays in place.
- When less than 100px of a menu fits over a trigger near the window's edge, Base UI's script moves the menu below the trigger. Reka UI's script always keeps it over the trigger, and a skin cannot tell when to switch.

### Separator

Nuxt UI: Separator. Examples: Demo, Vertical, Menu, List.

With the app config only, these still differ: background, pixels, x.

No counterpart:

- With Label: shadcn/ui's Separator takes no content.
- Dashed: shadcn/ui's Separator has no line styles.

### Sheet

Nuxt UI: Slideover. Examples: Demo, Side, No Close Button, Short Content.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, outline, pixels, placeholderColor, shadow, textHeight, textWidth, textX, textY, width, x.

Needs more than the app config and the shared tokens:

- The keyframes that fade the sheet in over a short distance. Nuxt UI only has keyframes that slide it in from off the screen.

Gaps:

- A sheet opened with the keyboard shows the focus ring on its first button. Nuxt UI renders the close button in the header, before the footer, and shadcn/ui renders it last. A skin cannot reorder markup.

### Sidebar

Nuxt UI: Sidebar, NavigationMenu. Examples: Demo, Separator, Submenu, Badge, Floating, Inset, Right.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, fontSize, fontWeight, letterSpacing, lineHeight, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textDecoration, textHeight, textWidth, textX, textY, width.

Gaps:

- The chevron of the open submenu. The docs example asks for a turned one with `data-[state=open]`, which Base UI never sets, so shadcn/ui's keeps pointing right. Nuxt UI's turns.
- The icon of the hovered "More" item. Nuxt UI sets the colour of an icon again on hover, so the faded colour the example gives it does not hold there.
- The button of the open team menu. The docs example highlights it with `data-[state=open]`, which Base UI never sets, so shadcn/ui's is plain. Nuxt UI's is highlighted.
- The button of the open project menu. The skin keeps the background of an open ghost button. shadcn/ui's sidebar blocks ask for it with a class, but this example does not, and an app config cannot tell the two apart.
- Nothing to see: shadcn/ui cuts the text off a sidebar collapsed to icons, Nuxt UI does not render it.
- Nothing to see: shadcn/ui's separator is as wide as the sidebar and starts 8px in, so its end is cut off and its content scrolls sideways. The skin ends the line at the edge.
- Nothing to see: Nuxt UI puts the badge inside the link, shadcn/ui beside it, so the link's text includes the badge.

No counterpart:

- Size: Nuxt UI's NavigationMenu has one size and no outline variant.

### Skeleton

Nuxt UI: Skeleton. Examples: Demo, Avatar, Card, Text, Form, Table.

With the app config only, these still differ: background, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right.

### Slider

Nuxt UI: Slider. Examples: Demo, Range, Multiple Thumbs, Vertical, Controlled, Disabled, Minimum and Maximum, Vertical Range.

With the app config only, these still differ: background, color, fontFamily, height, lineHeight, pixels, shadow, textWidth, textX, width, x, y.

Gaps:

- On purpose: shadcn/ui's thumb has a focus ring in its classes, but Base UI focuses an input inside the thumb, so the ring never shows. The skin shows it, because without it keyboard users cannot see where they are.
- This example uses shadcn/ui's Label, with a line height of 1. Nuxt UI's FormField has one label, which the skin matches to shadcn/ui's FieldLabel, with 1.375. The text is in the same place.

### Switch

Nuxt UI: Switch. Examples: Demo, Description, Disabled, Invalid, Size, Checked, Switch First, Invalid Checked, Disabled Checked.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, height, lineHeight, pixels, shadow, state, textWidth, textX, width, x, y.

Gaps:

- This example uses shadcn/ui's Label, with a line height of 1, and sets it 8px from the switch by hand. Every other one uses its FieldLabel, with a line height of 1.375, 12px away. Nuxt UI's Switch has one label for both, and the skin matches the FieldLabel.
- Base UI renders a disabled switch as a span with tabindex=-1, which a script can focus. Reka UI renders a disabled button, which nothing can focus. Neither is in the tab order, so keyboard users never see the difference.

No counterpart:

- Choice Card: Nuxt UI's Switch has no card variant. A FormField puts the label before the switch, but has no card either.

### Table

Nuxt UI: Table. Examples: Demo, Footer, Actions, Selected, Empty, Scrollable.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, outline, pixels, shadow, textWidth, textX, width, x.

Gaps:

- Not visible. The docs stretch the footer's first cell over three columns. Nuxt UI's Table sets a column span on body cells only, so its footer has an empty cell for each column.
- shadcn/ui's menu is already open while its trigger is held down. Reka UI opens a menu only once the button is released, and a skin cannot change when.

No counterpart:

- Sticky Header: shadcn/ui's Table has no sticky header.
- Loading: shadcn/ui's Table has no loading state.

### Tabs

Nuxt UI: Tabs. Examples: Demo, Line, Vertical, Disabled, Icons, Vertical With Content, Vertical Line.

With the app config only, these still differ: background, color, fontFamily, outline, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textX, textY, width, x, y.

Gaps:

- Reka UI selects a tab when the mouse goes down or focus arrives. Base UI waits for the click or the Enter key. This is behaviour, which a skin cannot set; the activationMode prop turns off only the selection on focus.
- Base UI keeps a disabled tab focusable, so it can show a focus ring. Reka UI sets the native disabled attribute, and the browser never focuses it.
- An inactive tab's icon is translucent in light mode. shadcn/ui draws an SVG whose strokes darken where they overlap; Nuxt UI paints the icon as one mask, which stays even.

### Textarea

Nuxt UI: Textarea. Examples: Demo, Field, Disabled, Invalid, Button, Long Value, Width.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, placeholderColor, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX.

### Toast

Nuxt UI: Toast. Examples: Demo, Types, Promise, Title Only, Long Text, Several.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

### Toggle

Nuxt UI: Toggle. Examples: Demo, Outline, With Text, Size, Disabled, Pressed, Icon, One Letter.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

No counterpart:

- Color: shadcn/ui's Toggle has no colours and no filled variants.

### Toggle Group

Nuxt UI: ToggleGroup. Examples: Demo, Outline, Size, Spacing, Vertical, Disabled, Custom, Large, Attached, Vertical Default Spacing, Vertical Attached, Disabled Pressed.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, height, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textX, textY, width, x, y.

Gaps:

- The docs set the space between the items to 4px. Nuxt UI's ToggleGroup has no prop for it, only `attached`, so the items keep shadcn/ui's default of 8px.

### Tooltip

Nuxt UI: Tooltip. Examples: Demo, Side, With Keyboard Shortcut, Disabled Button, Long Text.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

### Trace

Nuxt UI: ChatTool, ChatReasoning. Examples: Demo, Trace Line, Status, Description, Collapsible, Open State, Link, Dialog, Sheet, Group, Sources, Chain of Thought, Commit, Whole Turn, Reasoning, Tool, Thinking.

With the app config only, these still differ: background, border-left, color, count, fontFamily, fontSize, lineHeight, opacity, outline, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textX, textY, width, x.

Gaps:

- Nuxt UI has no trace row that is a link or opens a dialog: a ChatTool only opens its own content. The page builds one from its Link, which has corners and a focus outline of its own.
- Nuxt UI's ChatTool has no look for a step that has not started.
- Nuxt UI puts the suffix inside the label, where shadcn/ui's description is a neighbour of the title. The box of the label is wider, which does not show.
- Nuxt UI puts the suffix inside the label, where shadcn/ui's description is a neighbour of the title. A label that is too long cuts off the suffix, and text beside another element cannot end in an ellipsis of its own.
- shadcn/ui sets the text size and the colour on the line inside the trigger, Nuxt UI on the trigger. The title inside, which shows them, is compared by itself.
- The focus outline of the Link, as above.
- Reka UI keeps the content of a closed row in the page, where its text still counts. It does not show.
- Nuxt UI only has a code block for Markdown content, so the diff is the page's own. It has no fade where a long line runs out of the box.
- A failed ChatTool always shows an icon. shadcn/ui's summary of the turn has none, so its title starts further left.

No counterpart:

- Card: shadcn/ui's Trace has no variant with a frame.

## Per block

### dashboard-01

With the app config only, these still differ: background, backgroundImage, border-bottom, border-left, border-right, border-top, color, contentX, count, fontFamily, pixels, placeholderColor, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textX, textY, width, x.

Gaps:

- The boxes match. The text inside them is the dates under the chart. A script places them and leaves out those that do not fit: recharts keeps the 32px the block asks for between two dates, and Nuxt UI's Chart has no prop for it.
- The area chart, which shows in every state. The block asks recharts for a `natural` curve, and Nuxt UI's Chart has only `linear`, `monotone` and `step`. Its scale, margins, dates and grid lines come from another script too. Outside the chart, only the shading of a few letters differs, where React writes a sentence as several texts and Vue as one.
- shadcn/ui's user menu is already open while its button is held down. Reka UI opens a menu only once the button is released, and a skin cannot change when. The chart below differs too.
- The icon of the hovered "More" item. Nuxt UI sets the colour of an icon again on hover, so the faded colour the block gives it does not hold there.
- shadcn/ui's button keeps its hover look while the menu it opened shows. Nuxt UI turns off pointer events on the page while a menu is open, so its button is not hovered. Only the menu's `modal` prop changes that, and it also changes how the menu behaves.
- When only some rows are selected, shadcn/ui's header checkbox shows a check mark on the unchecked grey box, which reads as checked. The skin's Checkbox keeps Nuxt UI's dash on a filled box, which reads as partly selected.
- Dragging the first row down moves it in shadcn/ui, with the library dnd-kit. Nuxt UI brings no library to reorder rows, so its handles are shown but move nothing.

### sidebar-01

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

Gaps:

- A few pixels on the edge of the first "1" in "v1.0.1". React renders the "v" and the number as two texts, Vue as one, and the browser rounds where each one starts.
- The button of the open version menu. The block highlights it with `data-open`, which Base UI never sets on the trigger of a menu, so shadcn/ui's is plain once the pointer leaves it. Nuxt UI's stays highlighted.

Compared by screenshot only:

- The block shows the first item of its breadcrumb with `md:block`, which leaves shadcn/ui's link inline and its box 17px high. Nuxt UI's link is a flex box of 20px around the same text.

### sidebar-02

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

Gaps:

- A few pixels on the edge of the first "1" in "v1.0.1". React renders the "v" and the number as two texts, Vue as one, and the browser rounds where each one starts.
- The button of the open version menu. The block highlights it with `data-open`, which Base UI never sets on the trigger of a menu, so shadcn/ui's is plain once the pointer leaves it. Nuxt UI's stays highlighted.

Compared by screenshot only:

- The block shows the first item of its breadcrumb with `md:block`, which leaves shadcn/ui's link inline and its box 17px high. Nuxt UI's link is a flex box of 20px around the same text.

### sidebar-03

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

Compared by screenshot only:

- The block shows the first item of its breadcrumb with `md:block`, which leaves shadcn/ui's link inline and its box 17px high. Nuxt UI's link is a flex box of 20px around the same text.

### sidebar-04

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

Compared by screenshot only:

- The block shows the first item of its breadcrumb with `md:block`, which leaves shadcn/ui's link inline and its box 17px high. Nuxt UI's link is a flex box of 20px around the same text.

### sidebar-05

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

Compared by screenshot only:

- The block shows the first item of its breadcrumb with `md:block`, which leaves shadcn/ui's link inline and its box 17px high. Nuxt UI's link is a flex box of 20px around the same text.

### sidebar-06

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

Gaps:

- The button under the pointer that opened its menu. Nuxt UI turns off pointer events on the page while a menu is open, so its button is not hovered, and shadcn/ui's is. Only the `modal` prop changes that, and it also changes how the menu behaves.

Compared by screenshot only:

- The block shows the first item of its breadcrumb with `md:block`, which leaves shadcn/ui's link inline and its box 17px high. Nuxt UI's link is a flex box of 20px around the same text.

### sidebar-07

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, fontSize, fontWeight, letterSpacing, lineHeight, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textDecoration, textHeight, textWidth, textX, textY, width, x.

Gaps:

- The button of the open team menu. The block highlights it with `data-open`, which Base UI never sets on the button of a menu, so shadcn/ui's is plain. Nuxt UI's is highlighted.
- The button under the pointer that opened its menu. Nuxt UI turns off pointer events on the page while a menu is open, so its button is not hovered, and shadcn/ui's is. Only the `modal` prop changes that, and it also changes how the menu behaves.
- Nothing to see: shadcn/ui cuts the text off a sidebar collapsed to icons, Nuxt UI does not render it.

Compared by screenshot only:

- The block shows the first item of its breadcrumb with `md:block`, which leaves shadcn/ui's link inline and its box 17px high. Nuxt UI's link is a flex box of 20px around the same text.

### sidebar-08

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

Gaps:

- The button under the pointer that opened its menu. Nuxt UI turns off pointer events on the page while a menu is open, so its button is not hovered, and shadcn/ui's is. Only the `modal` prop changes that, and it also changes how the menu behaves.

Compared by screenshot only:

- The block shows the first item of its breadcrumb with `md:block`, which leaves shadcn/ui's link inline and its box 17px high. Nuxt UI's link is a flex box of 20px around the same text.

### sidebar-09

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textX, textY, width, x.

Gaps:

- Nothing to see: the collapsed sidebar cuts off the one with the mails. Nuxt UI's Sidebar sets its default width again inside another sidebar, so it is squeezed a little further.

Compared by screenshot only:

- The block shows the first item of its breadcrumb with `md:block`, which leaves shadcn/ui's link inline and its box 17px high. Nuxt UI's link is a flex box of 20px around the same text.
- Nothing to see: shadcn/ui cuts the text off a sidebar collapsed to icons, Nuxt UI does not render it.
- The border between the two inner sidebars. Nuxt UI draws it on the element around the panel, shadcn/ui on the panel itself.

### sidebar-10

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, width.

Gaps:

- The button under the pointer that opened its menu. Nuxt UI turns off pointer events on the page while a menu is open, so its button is not hovered, and shadcn/ui's is. Only the `modal` prop changes that, and it also changes how the menu behaves.
- The button of the open team menu. The skin keeps the background of an open ghost button. Most sidebar blocks of shadcn/ui ask for it with a class, but this one does not, and an app config cannot tell the two apart.
- The chevron of the open workspace. The block turns it with `data-open`, which Base UI never sets on the button of a Collapsible, so shadcn/ui's keeps pointing right. Nuxt UI's turns.

Compared by screenshot only:

- shadcn/ui sets the text size of a group around its menu, Nuxt UI on each link. The text itself is the same.

### sidebar-11

With the app config only, these still differ: background, border-bottom, border-left, border-right, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

Gaps:

- Nothing to see: Nuxt UI puts the badge inside the link, shadcn/ui beside it, so the link's text includes the badge.
- The chevron of an open folder. The block asks for a turned one with `data-[state=open]`, which Base UI never sets, so shadcn/ui's keeps pointing right. Nuxt UI's turns.

Compared by screenshot only:

- shadcn/ui's link is inline, so its box is as tall as the letters. Nuxt UI's is as tall as the line. The text is in the same place.

### sidebar-12

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width.

Gaps:

- Nothing to see: the days are 33.6px wide in these blocks, and the browser shades a few pixels of one number another way.

### sidebar-13

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

Gaps:

- The focus of the dialog as it opens. It goes to the first button, which is the close button in Nuxt UI and the first link of the menu in shadcn/ui, where the close button comes last.

Compared by screenshot only:

- shadcn/ui's link is inline, so its box is as tall as the letters. Nuxt UI's is as tall as the line. The text is in the same place.

### sidebar-14

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

Compared by screenshot only:

- shadcn/ui's link is inline, so its box is as tall as the letters. Nuxt UI's is as tall as the line. The text is in the same place.
- Nothing to see: every link of a submenu sets its own text size.

### sidebar-15

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width.

Gaps:

- Nothing to see: the days are 33.6px wide in these blocks, and the browser shades a few pixels of one number another way.
- The chevron of the open workspace. The block asks for a turned one with `data-open`, which Base UI never sets on a trigger, so shadcn/ui's keeps pointing right. Nuxt UI's turns.

Compared by screenshot only:

- Nothing to see: every link of a submenu sets its own text size.

### sidebar-16

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, fontSize, height, lineHeight, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textX, textY, width, x, y.

Gaps:

- Support and Feedback are small menu buttons in shadcn/ui. Nuxt UI's NavigationMenu has one size.
- This block lays its own icon over the field, 1px further left than shadcn/ui's Input Group, which the skin gives a field with an icon.
- The small menu buttons and the search icon, as above.

Compared by screenshot only:

- Nothing to see: every link of a submenu sets its own text size.
- The field with an icon is one input in shadcn/ui, with the icon laid over it. In Nuxt UI it is a box around the icon and the input.

### login-01

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, outline, pixels, placeholderColor, shadow, textHeight, textWidth, textX, textY, width, x.

Needs more than the app config and the shared tokens:

- Nuxt UI resets the browser's outline offset of every link. The theme CSS restores it for plain links, which are not a component.

### login-02

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, outline, pixels, placeholderColor, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textX, textY, width, x.

Needs more than the app config and the shared tokens:

- Nuxt UI resets the browser's outline offset of every link. The theme CSS restores it for plain links, which are not a component.

Compared by screenshot only:

- shadcn/ui draws one line behind the text and hides its middle with a padded background. Nuxt UI draws a line on each side of the text, with a margin between them.

### login-03

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, outline, pixels, placeholderColor, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textX, textY, width, x.

Needs more than the app config and the shared tokens:

- Nuxt UI resets the browser's outline offset of every link. The theme CSS restores it for plain links, which are not a component.

Compared by screenshot only:

- shadcn/ui draws one line behind the text and hides its middle with a padded background. Nuxt UI draws a line on each side of the text, with a margin between them.

### login-04

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, outline, pixels, placeholderColor, shadow, textHeight, textWidth, textX, textY, width, x.

Needs more than the app config and the shared tokens:

- Nuxt UI resets the browser's outline offset of every link. The theme CSS restores it for plain links, which are not a component.

Compared by screenshot only:

- shadcn/ui draws one line behind the text and hides its middle with a padded background. Nuxt UI draws a line on each side of the text, with a margin between them.

### login-05

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, outline, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textX, width, x.

Needs more than the app config and the shared tokens:

- Nuxt UI resets the browser's outline offset of every link. The theme CSS restores it for plain links, which are not a component.

Compared by screenshot only:

- shadcn/ui draws one line behind the text and hides its middle with a padded background. Nuxt UI draws a line on each side of the text, with a margin between them.

### signup-01

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, height, pixels, placeholderColor, shadow, textHeight, textWidth, textX, textY, width, x, y.

### signup-02

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, placeholderColor, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textX, textY, width, x.

Compared by screenshot only:

- shadcn/ui draws one line and covers it with the padded, filled label of the separator. Nuxt UI draws a line on each side of the label, so it needs no fill and its space is a margin.

### signup-03

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, placeholderColor, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textX, textY, width, x.

### signup-04

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, placeholderColor, shadow, textHeight, textWidth, textX, textY, width, x.

Compared by screenshot only:

- shadcn/ui draws one line and covers it with the padded, filled label of the separator. Nuxt UI draws a line on each side of the label, so it needs no fill and its space is a margin.

### signup-05

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textHeight, textWidth, textX, width, x.

Compared by screenshot only:

- shadcn/ui draws one line and covers it with the padded, filled label of the separator. Nuxt UI draws a line on each side of the label, so it needs no fill and its space is a margin.

## Only in shadcn/ui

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
