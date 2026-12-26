import type { SkinConfig } from "../../types";

// Nuxt UI reads the default of any prop from `defaultVariants`, but its types only know variants.
// Spread, the extra key passes the type check.
const propDefaults = {
  defaultVariants: { breakpoint: "md" },
};

/** The menu inside is a vertical NavigationMenu, so its look is in `navigation-menu.ts`. */
export const sidebar = {
  slots: {
    root: "text-sidebar-foreground [--sidebar-width-icon:3rem]",
    inner: "divide-y-0 bg-sidebar text-sidebar-foreground",
    header: "min-h-0 gap-2 p-2 [--radius:var(--radius-xl)]",
    // shadcn/ui's separator runs to the edge of the sidebar.
    body: "gap-2 p-2 [--radius:var(--radius-xl)] [scrollbar-width:none] [&_[data-slot=separator]]:-me-2",
    footer: "gap-2 p-2",
    rail: "after:w-[2px] hover:after:bg-sidebar-border",
  },
  variants: {
    side: {
      right: { rail: "start-0" },
    },
    collapsible: {
      offcanvas: {
        rail: "group-data-[collapsible=offcanvas]/sidebar:translate-x-0 group-data-[collapsible=offcanvas]/sidebar:after:left-full hover:group-data-[collapsible=offcanvas]/sidebar:bg-sidebar",
      },
    },
    variant: {
      floating: {
        container: "border-0 p-2",
        inner: "rounded-2xl shadow-sm ring-sidebar-border",
        rail: "inset-y-0",
      },
      inset: { container: "border-0 p-2", rail: "inset-y-0" },
    },
  },
  compoundVariants: [
    { side: "left", collapsible: "none", class: { root: "border-e-0" } },
    { side: "right", collapsible: "none", class: { root: "border-s-0" } },
    {
      side: "left",
      collapsible: "offcanvas",
      class: { rail: "group-data-[collapsible=offcanvas]/sidebar:-end-2" },
    },
    {
      side: "right",
      collapsible: "offcanvas",
      class: { rail: "group-data-[collapsible=offcanvas]/sidebar:-start-2" },
    },
    {
      variant: ["floating", "inset"],
      collapsible: "icon",
      class: {
        gap: "data-[state=collapsed]:w-[calc(var(--sidebar-width-icon)+--spacing(4))]",
        container: "data-[state=collapsed]:w-[calc(var(--sidebar-width-icon)+--spacing(4)+2px)]",
      },
    },
    { variant: ["floating", "inset"], collapsible: "none", class: { root: "p-2" } },
    { variant: "floating", side: "left", class: { rail: "end-0" } },
    { variant: "floating", side: "right", class: { rail: "start-0" } },
  ],
  ...propDefaults,
} satisfies SkinConfig["sidebar"];
