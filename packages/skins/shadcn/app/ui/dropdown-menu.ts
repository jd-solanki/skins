import type { SkinConfig } from "../../types";

// Nuxt UI reads the default of any prop from `defaultVariants`, but its types only know variants.
// Spread, the extra keys pass the type check, as long as one real variant is there too.
const propDefaults = {
  defaultVariants: {
    size: "md" as const,
    content: { align: "start" },
  },
};

export const dropdownMenu = {
  slots: {
    // Menus and submenus share this slot. Only the id Reka UI gives a submenu tells them apart.
    // The shifts turn Nuxt UI's distance to the trigger (8px, for a submenu 3px) into shadcn/ui's
    // (4px and 0). A `sideOffset` default would be lost as soon as an app passes a `content`.
    content:
      "w-(--reka-dropdown-menu-trigger-width) rounded-2xl bg-popover text-popover-foreground shadow-lg ring-1 ring-foreground/5 data-[side=bottom]:-translate-y-1 data-[side=left]:translate-x-1 data-[side=right]:-translate-x-1 data-[side=top]:translate-y-1 dark:ring-foreground/10 [&[id^=reka-menu-sub-content]]:w-auto [&[id^=reka-menu-sub-content]]:min-w-[96px] [&[id^=reka-menu-sub-content]]:translate-y-px [&[id^=reka-menu-sub-content][data-side=left]]:translate-x-[3px] [&[id^=reka-menu-sub-content][data-side=right]]:-translate-x-[3px]",
    viewport: "divide-border/50",
    label: "font-normal text-muted-foreground",
    separator: "bg-border/50",
    // shadcn/ui paints the item itself, Nuxt UI a layer behind it.
    item: "min-h-7 cursor-default items-center rounded-xl outline-hidden before:hidden data-highlighted:bg-accent data-highlighted:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50",
    itemLabel: "overflow-visible whitespace-normal",
    // Always rendered, so empty it would still take a gap. A checkbox keeps room for its check.
    itemTrailing:
      "justify-end not-in-[[role=menuitemcheckbox]]:empty:hidden in-[[role=menuitemcheckbox]]:min-w-4",
    // shadcn/ui writes a shortcut as one string. `contents` drops the box around each key.
    itemTrailingKbds:
      "inline lg:inline text-xs tracking-widest text-muted-foreground group-data-highlighted:text-accent-foreground! *:contents *:text-[length:inherit] *:font-normal *:text-inherit",
  },
  variants: {
    active: {
      true: {
        item: "bg-accent text-accent-foreground",
        itemLeadingIcon: "text-current",
      },
      false: {
        item: "text-popover-foreground transition-none data-highlighted:text-accent-foreground data-highlighted:**:text-accent-foreground data-[state=open]:text-accent-foreground",
        itemLeadingIcon:
          "text-current transition-none group-data-highlighted:text-current group-data-[state=open]:text-current",
      },
    },
    size: {
      md: {
        label: "gap-2 px-2 py-1 text-xs",
        item: "gap-2 px-2 py-1.5",
        itemLeadingIcon: "size-4",
        itemTrailingIcon: "size-4",
      },
    },
  },
  compoundVariants: [
    {
      color: "primary",
      active: false,
      class: {
        item: "text-primary data-highlighted:bg-primary/10 data-highlighted:text-primary data-highlighted:**:text-inherit data-[state=open]:bg-primary/10 data-[state=open]:text-primary",
      },
    },
    { color: "primary", active: true, class: { item: "bg-primary/10 text-primary" } },
    {
      color: "secondary",
      active: false,
      class: {
        item: "text-secondary data-highlighted:bg-secondary/10 data-highlighted:text-secondary data-highlighted:**:text-inherit data-[state=open]:bg-secondary/10 data-[state=open]:text-secondary",
      },
    },
    { color: "secondary", active: true, class: { item: "bg-secondary/10 text-secondary" } },
    {
      color: "success",
      active: false,
      class: {
        item: "text-success data-highlighted:bg-success/10 data-highlighted:text-success data-highlighted:**:text-inherit data-[state=open]:bg-success/10 data-[state=open]:text-success",
      },
    },
    { color: "success", active: true, class: { item: "bg-success/10 text-success" } },
    {
      color: "info",
      active: false,
      class: {
        item: "text-info data-highlighted:bg-info/10 data-highlighted:text-info data-highlighted:**:text-inherit data-[state=open]:bg-info/10 data-[state=open]:text-info",
      },
    },
    { color: "info", active: true, class: { item: "bg-info/10 text-info" } },
    {
      color: "warning",
      active: false,
      class: {
        item: "text-warning data-highlighted:bg-warning/10 data-highlighted:text-warning data-highlighted:**:text-inherit data-[state=open]:bg-warning/10 data-[state=open]:text-warning",
      },
    },
    { color: "warning", active: true, class: { item: "bg-warning/10 text-warning" } },
    {
      color: "error",
      active: false,
      class: {
        item: "text-destructive data-highlighted:bg-destructive/10 data-highlighted:text-destructive data-highlighted:**:text-inherit data-[state=open]:bg-destructive/10 data-[state=open]:text-destructive dark:data-highlighted:bg-destructive/20 dark:data-[state=open]:bg-destructive/20",
        itemLeadingIcon:
          "text-destructive group-data-highlighted:text-destructive group-data-[state=open]:text-destructive",
      },
    },
    { color: "error", active: true, class: { item: "bg-destructive/10 text-destructive" } },
  ],
  ...propDefaults,
} satisfies SkinConfig["dropdownMenu"];
