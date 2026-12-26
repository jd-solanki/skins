import type { SkinConfig } from "../../types";

// Nuxt UI reads the default of any prop from `defaultVariants`, but its types only know variants.
// Spread, the extra keys pass the type check, as long as one real variant is there too.
const propDefaults = {
  defaultVariants: {
    color: "neutral" as const,
    viewport: { align: "start" },
  },
};

/** Horizontal carries shadcn/ui's Navigation Menu, vertical the menu inside its Sidebar. */
export const navigationMenu = {
  slots: {
    // shadcn/ui paints the link itself, Nuxt UI a layer behind it.
    link: "gap-2 transition-all before:hidden focus-visible:ring-3",
    linkLeadingIcon: "size-4",
    childList: "gap-0 p-0",
    childLink:
      "h-auto items-center gap-2 rounded-xl p-2 transition-all before:hidden hover:bg-muted focus:bg-muted",
    childLinkWrapper: "flex flex-col gap-1",
    childLinkIcon: "size-4",
    // shadcn/ui's examples set a title above a description apart from a plain link.
    childLinkLabel:
      "overflow-visible font-normal whitespace-normal not-last:leading-none not-last:font-medium",
    childLinkDescription: "line-clamp-2 text-muted-foreground",
    viewportWrapper: "z-50",
    // Its flex parent is as wide as the bar, and would squeeze the content of a short one.
    viewport:
      "shrink-0 rounded-3xl bg-popover text-popover-foreground shadow-lg ring-1 ring-foreground/5 dark:ring-foreground/10",
  },
  variants: {
    orientation: {
      horizontal: {
        link: "h-9 justify-center rounded-2xl px-2.5 py-1.5 focus-visible:ring-ring/30",
        linkTrailing: "has-[>[data-slot=linkTrailingIcon]:only-child]:-ms-1",
        linkTrailingIcon: "relative top-px size-3 duration-300",
        childList: "gap-0 p-0",
        childLink: "gap-2 p-2",
        childLinkLabel: "font-normal",
        content: "p-1.5",
      },
      vertical: {
        root: "w-full gap-4",
        list: "flex flex-col gap-0.5",
        // Nuxt UI keeps a label in the same list as its links, shadcn/ui starts a new group.
        // A collapsed menu renders the label's item empty.
        item: "empty:-mb-0.5 not-first:empty:mt-[22px] has-[>[data-slot=label]]:-mb-0.5 not-first:has-[>[data-slot=label]]:mt-[22px]",
        label: "h-8 gap-2 rounded-xl px-3 py-0 text-xs/4 font-medium text-sidebar-foreground/70",
        // shadcn/ui trims the start for a first icon, and counts one that only follows the text.
        link: [
          "h-8 rounded-xl px-3 py-2 font-normal focus-visible:ring-sidebar-ring has-[>.iconify:first-child]:ps-2.5 has-[>[data-slot=linkLabel]:first-child+[data-slot=linkTrailing]:not([aria-expanded])>[data-slot=linkTrailingIcon]:last-child]:ps-2.5 has-[>[data-slot=linkLeadingChip]:first-child]:ps-2.5 has-[>[data-slot=linkTrailing]:not([aria-expanded])>[data-slot=linkTrailingIcon]:last-child]:pe-2.5",
          // shadcn/ui's menu action, as a button in the leading slot.
          "[&>[data-slot=base]]:size-5 [&>[data-slot=base]]:rounded-xl [&>[data-slot=base]]:border-0 [&>[data-slot=base]]:p-0 [&>[data-slot=base]]:hover:bg-sidebar-accent [&>[data-slot=base]]:hover:text-sidebar-accent-foreground [&>[data-slot=base]]:focus-visible:ring-sidebar-ring [&>[data-slot=base]]:active:not-aria-[haspopup]:translate-y-0",
        ],
        // shadcn/ui's menu action: a button in the trailing slot, or the toggle Nuxt UI puts there
        // when an item has both a link and children. Buttons inside that toggle light up on their own.
        linkTrailing:
          "aria-[expanded]:-me-2 aria-[expanded]:size-5 aria-[expanded]:justify-center aria-[expanded]:rounded-xl aria-[expanded]:not-has-[>[data-slot=base]]:hover:bg-sidebar-accent aria-[expanded]:not-has-[>[data-slot=base]]:hover:text-sidebar-accent-foreground has-[>[data-slot=base]]:-me-2 [&>[data-slot=base]]:size-5 [&>[data-slot=base]]:rounded-xl [&>[data-slot=base]]:border-0 [&>[data-slot=base]]:p-0 [&>[data-slot=base]]:text-inherit [&>[data-slot=base]]:hover:bg-sidebar-accent [&>[data-slot=base]]:hover:text-sidebar-accent-foreground [&>[data-slot=base]]:focus-visible:ring-sidebar-ring [&>[data-slot=base]]:active:not-aria-[haspopup]:translate-y-0",
        linkTrailingIcon: "size-4",
        // Only the default badge gives up its box. One with a colour of its own keeps it.
        linkTrailingBadge:
          "h-5 min-w-5 justify-center rounded-xl px-[3px] text-xs tabular-nums last:-me-2 [&.text-foreground]:border-transparent [&.text-foreground]:text-inherit",
        separator: "bg-sidebar-border",
      },
    },
    active: {
      true: {
        childLink: "bg-muted/50 text-popover-foreground hover:bg-muted focus:bg-muted",
        childLinkIcon: "text-current",
      },
      false: {
        childLink: "text-popover-foreground hover:text-popover-foreground",
        childLinkIcon: "text-current group-hover:text-current",
      },
    },
    disabled: {
      true: { link: "pointer-events-none opacity-50" },
    },
  },
  compoundVariants: [
    { orientation: "horizontal", contentOrientation: "horizontal", class: { childList: "gap-2" } },
    { orientation: "horizontal", contentOrientation: "vertical", class: { childList: "gap-0" } },
    // The highlight line and Nuxt UI's room for it stay when an app asks for them.
    {
      orientation: "horizontal",
      highlight: false,
      class: { item: "py-0", viewportWrapper: "mt-2", indicator: "-bottom-2" },
    },
    {
      active: false,
      orientation: "horizontal",
      class: {
        link: "text-foreground",
        linkLeadingIcon:
          "text-current group-hover:text-current group-data-[state=open]:text-current",
      },
    },
    {
      variant: "pill",
      orientation: "horizontal",
      class: {
        link: "hover:bg-muted focus:bg-muted data-[state=open]:bg-muted/50 data-[state=open]:hover:bg-muted",
      },
    },
    {
      variant: "pill",
      active: true,
      highlight: false,
      orientation: "horizontal",
      class: { link: "bg-muted/50" },
    },
    {
      active: false,
      orientation: "vertical",
      class: {
        // The pointer on a menu action is not on the link, which shadcn/ui draws beside it.
        link: "text-sidebar-foreground hover:text-sidebar-accent-foreground active:text-sidebar-accent-foreground has-[[data-slot=linkTrailing]>[data-slot=base]:hover,[data-slot=linkTrailing][aria-expanded]:hover]:bg-transparent has-[[data-slot=linkTrailing]>[data-slot=base]:hover,[data-slot=linkTrailing][aria-expanded]:hover]:text-sidebar-foreground has-[>[data-slot=base]:hover]:bg-transparent has-[>[data-slot=base]:hover]:text-sidebar-foreground",
        linkLeadingIcon: "text-current group-hover:text-current",
      },
    },
    {
      variant: "pill",
      orientation: "vertical",
      class: { link: "hover:bg-sidebar-accent active:bg-sidebar-accent" },
    },
    {
      variant: "pill",
      active: true,
      highlight: false,
      orientation: "vertical",
      class: { link: "bg-sidebar-accent" },
    },
    {
      active: true,
      orientation: "vertical",
      class: { link: "font-medium" },
    },
    {
      color: "neutral",
      active: true,
      orientation: "vertical",
      class: { link: "text-sidebar-accent-foreground", linkLeadingIcon: "text-current" },
    },
    {
      orientation: "vertical",
      collapsed: false,
      class: {
        childList: "mx-3.5 flex translate-x-px flex-col gap-1 border-sidebar-border px-2.5 py-0.5",
        childItem: "ms-0 ps-0",
      },
    },
    {
      orientation: "vertical",
      level: true,
      class: { link: "h-7 -translate-x-px py-0 font-normal" },
    },
    {
      orientation: "vertical",
      highlight: true,
      level: true,
      class: { link: "after:-start-2.5" },
    },
    {
      orientation: "vertical",
      collapsed: true,
      class: {
        link: "size-8 p-2 has-[>.iconify:first-child]:ps-2 has-[>[data-slot=linkLeadingChip]:first-child]:ps-2",
        childList: "p-0",
        content: "rounded-2xl",
      },
    },
  ],
  ...propDefaults,
} satisfies SkinConfig["navigationMenu"];
