import type { SkinConfig } from "../../types";

// Nuxt UI reads the default of any prop from `defaultVariants`, but its types only know variants.
// Spread, the extra key passes the type check.
const propDefaults = {
  defaultVariants: { breakpoint: "md" },
};

// A `block` button in the header or the footer is shadcn/ui's large menu button, which opens its team
// switcher and its user menu. `:where` keeps the button's own classes stronger.
const menuButton =
  "[:where(&>.w-full)[data-slot=base]]:h-12 [:where(&>.w-full)[data-slot=base]]:justify-start [:where(&>.w-full)[data-slot=base]]:text-start [:where(&>.w-full)[data-slot=base]]:gap-2 [:where(&>.w-full)[data-slot=base]]:overflow-hidden [:where(&>.w-full)[data-slot=base]]:rounded-xl [:where(&>.w-full)[data-slot=base]]:border-0 [:where(&>.w-full)[data-slot=base]]:px-3 [:where(&>.w-full)[data-slot=base]]:has-[>[data-slot=leadingIcon]:first-child]:ps-2.5 [:where(&>.w-full)[data-slot=base]]:has-[>[data-slot=trailingIcon]:last-child]:pe-2.5 [:where(&>.w-full)[data-slot=base]]:font-normal [:where(&>.w-full)[data-slot=base]]:text-sidebar-foreground [:where(&>.w-full)[data-slot=base]]:hover:bg-sidebar-accent [:where(&>.w-full)[data-slot=base]]:hover:text-sidebar-accent-foreground [:where(&>.w-full)[data-slot=base]]:focus-visible:ring-sidebar-ring [:where(&>.w-full)[data-slot=base]]:active:not-aria-[haspopup]:translate-y-0 [:where(&>.w-full)[data-slot=base]]:active:bg-sidebar-accent [:where(&>.w-full)[data-slot=base]]:active:text-sidebar-accent-foreground group-data-[collapsible=icon]/sidebar:[:where(&>.w-full)[data-slot=base]]:size-8 group-data-[collapsible=icon]/sidebar:[:where(&>.w-full)[data-slot=base]]:p-0";

// A `block` button that opens a Collapsible in the body is shadcn/ui's group label as its trigger.
const groupTrigger =
  "[:where(&_.w-full[aria-expanded]:not([aria-haspopup]))[data-slot=base]]:rounded-xl [:where(&_.w-full[aria-expanded]:not([aria-haspopup]))[data-slot=base]]:border-0 [:where(&_.w-full[aria-expanded]:not([aria-haspopup]))[data-slot=base]]:px-3 [:where(&_.w-full[aria-expanded]:not([aria-haspopup]))[data-slot=base]]:hover:bg-sidebar-accent [:where(&_.w-full[aria-expanded]:not([aria-haspopup]))[data-slot=base]]:hover:text-sidebar-accent-foreground [:where(&_.w-full[aria-expanded]:not([aria-haspopup]))[data-slot=base]]:focus-visible:ring-sidebar-ring [:where(&_.w-full[aria-expanded]:not([aria-haspopup]))[data-slot=base]]:active:not-aria-[haspopup]:translate-y-0 [:where(&_.w-full[aria-expanded]:not([aria-haspopup]))[data-slot=base]]:aria-expanded:not-hover:bg-transparent [:where(&_.w-full[aria-expanded]:not([aria-haspopup]))[data-slot=base]]:aria-expanded:hover:text-sidebar-accent-foreground";

// Any other button that opens a menu is shadcn/ui's menu button of the default size: in a list, or in
// the header without `block`.
const menuTrigger =
  "[:where(&>[aria-haspopup=menu]:not(.w-full),&_li>[aria-haspopup=menu])[data-slot=base]]:justify-start [:where(&>[aria-haspopup=menu]:not(.w-full),&_li>[aria-haspopup=menu])[data-slot=base]]:gap-2 [:where(&>[aria-haspopup=menu]:not(.w-full),&_li>[aria-haspopup=menu])[data-slot=base]]:overflow-hidden [:where(&>[aria-haspopup=menu]:not(.w-full),&_li>[aria-haspopup=menu])[data-slot=base]]:rounded-xl [:where(&>[aria-haspopup=menu]:not(.w-full),&_li>[aria-haspopup=menu])[data-slot=base]]:border-0 [:where(&>[aria-haspopup=menu]:not(.w-full),&_li>[aria-haspopup=menu])[data-slot=base]]:font-normal [:where(&>[aria-haspopup=menu]:not(.w-full),&_li>[aria-haspopup=menu])[data-slot=base]]:text-sidebar-foreground [:where(&>[aria-haspopup=menu]:not(.w-full),&_li>[aria-haspopup=menu])[data-slot=base]]:has-[>.iconify:first-child]:ps-2.5 [:where(&>[aria-haspopup=menu]:not(.w-full),&_li>[aria-haspopup=menu])[data-slot=base]]:has-[>.iconify:last-child]:pe-2.5 [:where(&>[aria-haspopup=menu]:not(.w-full),&_li>[aria-haspopup=menu])[data-slot=base]]:hover:bg-sidebar-accent [:where(&>[aria-haspopup=menu]:not(.w-full),&_li>[aria-haspopup=menu])[data-slot=base]]:hover:text-sidebar-accent-foreground [:where(&>[aria-haspopup=menu]:not(.w-full),&_li>[aria-haspopup=menu])[data-slot=base]]:focus-visible:ring-sidebar-ring [:where(&>[aria-haspopup=menu]:not(.w-full),&_li>[aria-haspopup=menu])[data-slot=base]]:active:bg-sidebar-accent [:where(&>[aria-haspopup=menu]:not(.w-full),&_li>[aria-haspopup=menu])[data-slot=base]]:active:text-sidebar-accent-foreground";

/** The menu inside is a vertical NavigationMenu, so its look is in `navigation-menu.ts`. */
export const sidebar = {
  slots: {
    root: "text-sidebar-foreground [--sidebar-width-icon:3rem]",
    inner: "divide-y-0 bg-sidebar text-sidebar-foreground",
    header: [
      "min-h-0 flex-col items-stretch gap-2 p-2 [--radius:var(--radius-xl)]",
      menuButton,
      menuTrigger,
    ],
    // The gap is shadcn/ui's between two groups, with the padding of both.
    // shadcn/ui's separator runs to the edge of the sidebar. A Separator between two groups stands
    // closer to them than they do to each other.
    body: [
      "gap-6 p-2 [--radius:var(--radius-xl)] [scrollbar-width:none] [&_[data-slot=separator]]:-me-2",
      "[&>[role=separator]]:-my-2 [&>[role=separator]]:w-auto [&>[role=separator]>*]:bg-sidebar-border",
      groupTrigger,
      menuTrigger,
    ],
    // The radius of the page again, for a sidebar in the body of another one.
    footer: ["flex-col items-stretch gap-2 p-2 [--radius:var(--radius-lg)]", menuButton],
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
