# Parity results

Written by the parity tool from `tools/parity/results`. Run `vp run parity` to measure again. What the numbers mean for the experiment is in [`how-easy.md`](./how-easy.md).

- **Check**: one look of one element in one state, such as its background while hovered in dark mode.
- **State**: one example in one interaction state and colour mode. It matches when every check and every pixel does.
- **Nuxt UI as shipped**, **App config only** and **Whole skin** are the same pages, built three times.

| Component | Checks: Nuxt UI as shipped | Checks: app config only | Checks: whole skin | Matching states | Examples at parity | Own CSS rules | Gaps |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Button](#button) | 53% | 80% | 100% | 192 of 192 | 14 of 14 | No | 0 |

Animations, screen sizes other than 1024 × 768 and browsers other than Chromium are not measured.

## Per component

### Button

Nuxt UI: Button. Examples: Default, Outline, Secondary, Ghost, Destructive, Link, Size, Icon, With Icon, With Icon Sizes, Rounded, Spinner, Disabled, As Link.

With the app config only, these still differ: background, border-bottom, border-left, border-right, border-top, color, fontFamily, pixels, radius-bottom-left, radius-bottom-right, radius-top-left, radius-top-right, shadow, textWidth, textX, width, x.

## Not compared

Both libraries have these, but there is no component page for them yet:

- Alert Dialog (Modal)
- Attachment (ChatAttachment)
- Breadcrumb (Breadcrumb)
- Bubble (ChatMessage)
- Button Group (FieldGroup)
- Calendar (Calendar)
- Carousel (Carousel)
- Chart (Chart)
- Collapsible (Collapsible)
- Combobox (InputMenu, SelectMenu)
- Command (CommandPalette)
- Context Menu (ContextMenu)
- Data Table (Table)
- Date Picker (Popover, Calendar)
- Drawer (Drawer)
- Empty (Empty)
- Field (FormField)
- Hover Card (Popover)
- Input Group (Input, Textarea)
- Input OTP (PinInput)
- Kbd (Kbd)
- Message (ChatMessage)
- Message Scroller (ChatMessages)
- Navigation Menu (NavigationMenu)
- Pagination (Pagination)
- Popover (Popover)
- Progress (Progress)
- Resizable (Splitter)
- Scroll Area (ScrollArea)
- Sheet (Slideover)
- Sidebar (Sidebar, NavigationMenu)
- Toast (Toast)
- Toggle (Toggle)
- Toggle Group (ToggleGroup)
- Trace (ChatTool, ChatReasoning)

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
