import type { SkinConfig } from "../../types";

// shadcn/ui has no Tree. Its file tree is the menu of its Sidebar, in the block `sidebar-11`, where
// every level has the same buttons.
export const tree = {
  slots: {
    root: "flex w-full min-w-0 flex-col gap-0.5",
    listWithChildren: "flex min-w-0 translate-x-px flex-col gap-1 border-sidebar-border py-0.5",
    itemWithChildren: "ms-0 ps-0",
    // shadcn/ui paints the button itself, Nuxt UI a layer behind it.
    link: "overflow-hidden rounded-xl text-left whitespace-nowrap transition-[width,height,padding] before:hidden hover:bg-sidebar-accent focus-visible:ring-3 focus-visible:ring-sidebar-ring active:bg-sidebar-accent",
  },
  variants: {
    size: {
      md: {
        listWithChildren: "mx-3.5 px-2.5",
        link: "h-8 gap-2 px-3 py-2 has-[>.iconify:first-child]:ps-2.5",
        linkLeadingIcon: "size-4",
        linkTrailingIcon: "size-4",
      },
    },
    selected: {
      true: { link: "bg-sidebar-accent font-medium" },
    },
    disabled: {
      true: { link: "pointer-events-none opacity-50" },
    },
  },
  compoundVariants: [
    {
      selected: false,
      disabled: false,
      class: {
        link: "text-sidebar-foreground transition-[width,height,padding] hover:text-sidebar-accent-foreground active:text-sidebar-accent-foreground",
      },
    },
    {
      color: ["primary", "neutral"],
      selected: true,
      class: { link: "text-sidebar-accent-foreground" },
    },
  ],
} satisfies SkinConfig["tree"];
