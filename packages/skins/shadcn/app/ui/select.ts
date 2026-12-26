import type { SkinConfig } from "../../types";

export const select = {
  slots: {
    // A field that stacks its label and control stretches the control.
    base: "[:where([data-slot=root][data-orientation=vertical]>div)>&]:w-full flex w-fit justify-between rounded-2xl border border-transparent whitespace-nowrap transition-[color,box-shadow] duration-200 disabled:cursor-not-allowed disabled:opacity-50 has-data-[slot=placeholder]:text-muted-foreground aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
    value: "flex-1 text-left text-clip",
    placeholder: "flex-1 text-left text-clip text-muted-foreground",
    trailingIcon: "text-muted-foreground",
    content:
      "min-w-36 rounded-2xl bg-popover text-popover-foreground shadow-lg ring-1 ring-foreground/5 dark:ring-foreground/10",
    viewport: "scroll-arrows scroll-py-1.5 overflow-x-hidden",
    // The line between two groups gets the space shadcn/ui gives its separator.
    group: "not-first:pt-2 not-last:pb-2",
    // A label after an item starts another group, and shadcn/ui pads each group.
    label: "px-2 py-1 text-xs font-normal text-muted-foreground [[data-slot=item]+&]:mt-2",
    // shadcn/ui separates two padded groups, Nuxt UI's separator sits inside one.
    separator: "pointer-events-none -mx-2 my-2",
    item: "min-h-7 cursor-default items-center gap-2 rounded-xl py-1.5 pr-8 pl-2 text-sm text-popover-foreground before:hidden data-highlighted:not-data-disabled:bg-accent data-highlighted:not-data-disabled:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50",
    itemLeadingIcon:
      "self-start text-current group-data-highlighted:not-group-data-disabled:text-accent-foreground",
    itemWrapper: "shrink-0",
    itemLabel:
      "flex gap-2 overflow-visible text-clip group-data-highlighted:not-group-data-disabled:**:text-accent-foreground",
    itemTrailing: "pointer-events-none absolute right-2 flex size-4 justify-center",
  },
  variants: {
    size: {
      xs: { base: "h-6 px-2 py-0" },
      sm: { base: "h-7 px-3 py-0 text-sm" },
      md: { base: "h-8 px-3 py-0 text-sm" },
      lg: { base: "h-9 px-3 py-0 text-sm" },
      xl: { base: "h-10 px-3 py-0" },
    },
    position: {
      popper: {
        // Nuxt UI opens the menu 8px from the trigger, shadcn/ui 4px.
        content:
          "max-h-(--reka-select-content-available-height) data-[side=bottom]:-mt-1 data-[side=top]:-mb-1",
      },
      "item-aligned": {
        // Reka UI makes the menu 1px narrower than the trigger, the width of the trigger's border,
        // and widens it to fit its longest item. shadcn/ui keeps it as wide as the trigger.
        // It also puts the text of the chosen item on the value, where shadcn/ui puts its icon.
        content:
          "-me-px max-h-full w-auto has-[[data-state=checked]>[data-slot=itemLeadingIcon]]:ms-6 not-has-data-[state=checked]:has-[[data-slot=item]:first-child>[data-slot=itemLeadingIcon]]:ms-6",
        viewport: "contain-inline-size",
      },
    },
  },
  compoundVariants: [
    {
      size: ["sm", "md", "lg"],
      class: {
        base: "gap-1.5 pe-3 md:text-sm",
        leadingIcon: "size-4",
        trailing: "static pe-0",
        trailingIcon: "size-4",
        label: "px-2 py-1 text-xs",
        item: "gap-2 py-1.5 pr-8 pl-2 text-sm",
        itemLeadingIcon: "size-4",
        itemTrailingIcon: "size-4",
      },
    },
    { variant: "outline", class: "bg-input/50 ring-0 hover:bg-input/50 disabled:bg-input/50" },
    // shadcn/ui draws the focus and error rings outside the field, Nuxt UI inside it.
    {
      color: ["primary", "neutral", "error"],
      variant: "outline",
      class: "outline-none focus-visible:ring-3 focus-visible:[--tw-ring-inset:initial]",
    },
    {
      color: ["primary", "neutral"],
      variant: "outline",
      class: "focus-visible:border-ring focus-visible:ring-ring/30",
    },
    {
      color: "error",
      variant: "outline",
      class:
        "focus-visible:border-destructive focus-visible:ring-destructive/20 dark:focus-visible:border-destructive/50 dark:focus-visible:ring-destructive/40",
    },
    {
      color: "error",
      highlight: true,
      class:
        "border-destructive ring-3 ring-destructive/20 [--tw-ring-inset:initial]! dark:border-destructive/50 dark:ring-destructive/40",
    },
  ],
  defaultVariants: {
    // shadcn/ui opens the menu over the trigger, with the chosen item on its value.
    position: "item-aligned",
  },
} satisfies SkinConfig["select"];
