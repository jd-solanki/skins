import type { SkinConfig } from "../../types";

// Nuxt UI reads the default of any prop from `defaultVariants`, but its types only know variants.
// Spread, the extra key passes the type check.
const propDefaults = {
  defaultVariants: { breakpoint: "md" },
};

// A `block` button in the header or the footer is shadcn/ui's large menu button, which opens its team
// switcher and its user menu. `:where` keeps the button's own classes stronger.
const menuButton =
  "[:where(&>.w-full)[data-slot=base]]:h-12 [:where(&>.w-full)[data-slot=base]]:justify-start [:where(&>.w-full)[data-slot=base]]:gap-2 [:where(&>.w-full)[data-slot=base]]:overflow-hidden [:where(&>.w-full)[data-slot=base]]:rounded-xl [:where(&>.w-full)[data-slot=base]]:border-0 [:where(&>.w-full)[data-slot=base]]:px-3 [:where(&>.w-full)[data-slot=base]]:has-[>[data-slot=leadingIcon]:first-child]:ps-2.5 [:where(&>.w-full)[data-slot=base]]:has-[>[data-slot=trailingIcon]:last-child]:pe-2.5 [:where(&>.w-full)[data-slot=base]]:font-normal [:where(&>.w-full)[data-slot=base]]:text-sidebar-foreground [:where(&>.w-full)[data-slot=base]]:hover:bg-sidebar-accent [:where(&>.w-full)[data-slot=base]]:hover:text-sidebar-accent-foreground [:where(&>.w-full)[data-slot=base]]:focus-visible:ring-sidebar-ring [:where(&>.w-full)[data-slot=base]]:active:not-aria-[haspopup]:translate-y-0 [:where(&>.w-full)[data-slot=base]]:active:bg-sidebar-accent [:where(&>.w-full)[data-slot=base]]:active:text-sidebar-accent-foreground group-data-[collapsible=icon]/sidebar:[:where(&>.w-full)[data-slot=base]]:size-8 group-data-[collapsible=icon]/sidebar:[:where(&>.w-full)[data-slot=base]]:p-0";

// A button that is only as wide as its content is shadcn/ui's default menu button.
const fitMenuButton =
  "[:where(&>.w-fit)[data-slot=base]]:gap-2 [:where(&>.w-fit)[data-slot=base]]:overflow-hidden [:where(&>.w-fit)[data-slot=base]]:rounded-xl [:where(&>.w-fit)[data-slot=base]]:border-0 [:where(&>.w-fit)[data-slot=base]]:has-[>[data-slot=trailingIcon]:last-child]:pe-2.5 [:where(&>.w-fit)[data-slot=base]]:font-normal [:where(&>.w-fit)[data-slot=base]]:text-sidebar-foreground [:where(&>.w-fit)[data-slot=base]]:hover:bg-sidebar-accent [:where(&>.w-fit)[data-slot=base]]:hover:text-sidebar-accent-foreground [:where(&>.w-fit)[data-slot=base]]:focus-visible:ring-sidebar-ring [:where(&>.w-fit)[data-slot=base]]:active:not-aria-[haspopup]:translate-y-0 [:where(&>.w-fit)[data-slot=base]]:active:bg-sidebar-accent [:where(&>.w-fit)[data-slot=base]]:active:text-sidebar-accent-foreground";

// A `block` button that opens a Collapsible in the body is shadcn/ui's group label as a toggle.
const groupToggle =
  "[:where(&_[data-slot=root]>.w-full)[data-slot=base][aria-expanded]]:rounded-xl [:where(&_[data-slot=root]>.w-full)[data-slot=base][aria-expanded]]:border-0 [:where(&_[data-slot=root]>.w-full)[data-slot=base][aria-expanded]]:px-3 [:where(&_[data-slot=root]>.w-full)[data-slot=base][aria-expanded]]:text-sidebar-foreground [:where(&_[data-slot=root]>.w-full)[data-slot=base][aria-expanded]]:hover:bg-sidebar-accent [:where(&_[data-slot=root]>.w-full)[data-slot=base][aria-expanded]]:hover:text-sidebar-accent-foreground [:where(&_[data-slot=root]>.w-full)[data-slot=base][aria-expanded]]:focus-visible:ring-sidebar-ring [:where(&_[data-slot=root]>.w-full)[data-slot=base][aria-expanded]]:active:not-aria-[haspopup]:translate-y-0 [:where(&_[data-slot=root]>.w-full)[data-slot=base][aria-expanded]]:aria-expanded:not-hover:bg-transparent";

/** The menu inside is a vertical NavigationMenu, so its look is in `navigation-menu.ts`. */
export const sidebar = {
  slots: {
    root: "text-sidebar-foreground [--sidebar-width-icon:3rem]",
    inner: "divide-y-0 bg-sidebar text-sidebar-foreground",
    header: [
      "min-h-0 flex-col items-stretch gap-2 p-2 [--radius:var(--radius-xl)]",
      menuButton,
      fitMenuButton,
    ],
    // The gap is shadcn/ui's between two groups, with the padding of both.
    // shadcn/ui's separator runs to the edge of the sidebar. A Separator between two groups stands
    // closer to them than they do to each other.
    body: [
      "gap-6 p-2 [--radius:var(--radius-xl)] [scrollbar-width:none] [&_[data-slot=separator]]:-me-2",
      "[&>[role=separator]]:-my-2 [&>[role=separator]]:w-auto [&>[role=separator]>*]:bg-sidebar-border",
      groupToggle,
    ],
    footer: ["flex-col items-stretch gap-2 p-2", menuButton],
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
    // The border of a sidebar that cannot collapse is see-through in dark mode.
    { variant: "sidebar", collapsible: "none", class: { root: "bg-sidebar" } },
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
