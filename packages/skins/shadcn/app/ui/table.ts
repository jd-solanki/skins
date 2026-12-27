import type { SkinConfig } from "../../types";

export const table = {
  slots: {
    // The browser's own focus outline, as in shadcn/ui.
    root: "w-full overflow-x-auto outline-ring/50 focus-visible:outline-1 focus-visible:[outline-style:auto]",
    // Without shadcn/ui's `w-full`: beside an app's `table-fixed` it would make all columns equal.
    // Nuxt UI's own `min-w-full` fills the same width.
    base: "caption-bottom text-sm",
    caption: "not-sr-only mt-4 text-sm text-muted-foreground",
    // Not positioned or isolated by default: a section that is paints its rows over their borders.
    thead: "static [&_tr]:border-b",
    // The empty row has no slot of its own, so it takes the look of a row from here.
    tbody:
      "isolation-auto divide-y-0 [&_tr:last-child]:border-0 [&>tr:has(>[data-slot=empty])]:transition-colors [&>tr:has(>[data-slot=empty])]:hover:bg-muted/50 [&>tr]:data-[selectable=true]:data-[selected=true]:hover:bg-muted",
    // Nuxt UI builds the footer from header cells, shadcn/ui from body cells.
    tfoot:
      "static border-t bg-muted/50 font-medium [&>tr]:last:border-b-0 [&_th]:h-auto [&_th]:p-2",
    tr: "border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[selected=true]:bg-muted",
    th: "h-10 px-2 py-0 align-middle font-medium whitespace-nowrap text-foreground",
    td: "p-2 align-middle whitespace-nowrap text-inherit",
    separator: "hidden bg-border",
    empty: "h-24 p-2 align-middle whitespace-nowrap text-inherit",
  },
  variants: {
    // A collapsed border stays behind when its row sticks, so a sticky row keeps the separator.
    sticky: {
      true: {
        thead: "[&_tr]:border-b-0",
        tbody: "isolate",
        tfoot: "border-t-0",
        separator: "block",
      },
      header: { thead: "[&_tr]:border-b-0", tbody: "isolate", separator: "block" },
      footer: { tfoot: "border-t-0", separator: "block" },
    },
    // The loading bar is placed against the header.
    loading: {
      true: { thead: "[&:not(.sticky)]:relative" },
    },
  },
} satisfies SkinConfig["table"];
