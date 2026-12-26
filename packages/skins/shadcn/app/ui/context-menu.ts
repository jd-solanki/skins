import type { SkinConfig } from "../../types";
import { dropdownMenu } from "./dropdown-menu";

// Both libraries give a context menu the items of a dropdown menu. Only the popup and an open submenu
// differ.
export const contextMenu = {
  slots: {
    ...dropdownMenu.slots,
    // Menus and submenus share this slot. Only the id Reka UI gives a submenu tells them apart.
    // Nuxt UI opens a menu 2px beside the pointer and level with it, shadcn/ui at the pointer and
    // 4px down. It opens a submenu 4px above its item, shadcn/ui 4px below.
    content:
      "min-w-36 translate-y-1 rounded-2xl bg-popover text-popover-foreground shadow-lg ring-1 ring-foreground/5 data-[side=left]:translate-x-0.5 data-[side=right]:-translate-x-0.5 dark:ring-foreground/10 [&[id^=reka-menu-sub-content]]:translate-x-0 [&[id^=reka-menu-sub-content]]:translate-y-2",
    // shadcn/ui does not mark the item of an open submenu here, as its dropdown menu does. Reka UI
    // keeps that item highlighted, so only the focus tells it apart.
    item: "min-h-7 cursor-default items-center rounded-xl outline-hidden before:hidden focus:bg-accent data-disabled:pointer-events-none data-disabled:opacity-50",
  },
  variants: {
    ...dropdownMenu.variants,
    active: {
      ...dropdownMenu.variants.active,
      false: {
        ...dropdownMenu.variants.active.false,
        item: "text-popover-foreground transition-none data-highlighted:text-accent-foreground data-[state=open]:text-accent-foreground not-focus:data-[state=open]:text-popover-foreground",
      },
    },
  },
  compoundVariants: [
    ...dropdownMenu.compoundVariants,
    {
      color: "primary",
      active: false,
      class: { item: "not-focus:data-[state=open]:text-primary" },
    },
    {
      color: "secondary",
      active: false,
      class: { item: "not-focus:data-[state=open]:text-secondary" },
    },
    {
      color: "success",
      active: false,
      class: { item: "not-focus:data-[state=open]:text-success" },
    },
    { color: "info", active: false, class: { item: "not-focus:data-[state=open]:text-info" } },
    {
      color: "warning",
      active: false,
      class: { item: "not-focus:data-[state=open]:text-warning" },
    },
    {
      color: "error",
      active: false,
      class: { item: "not-focus:data-[state=open]:text-destructive" },
    },
  ],
} satisfies SkinConfig["contextMenu"];
