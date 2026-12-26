import type { SkinConfig } from "../../types";

/** The popup of a combobox, which Nuxt UI builds the same way for an input and for a button. */
export const comboboxPopup = {
  // Nuxt UI opens the popup 8px from the field, shadcn/ui 6px.
  content:
    "max-h-(--reka-combobox-content-available-height) max-w-(--reka-combobox-content-available-width) min-w-[calc(var(--reka-combobox-trigger-width)+--spacing(7))] rounded-2xl bg-popover text-popover-foreground shadow-lg ring-1 ring-foreground/5 data-[side=bottom]:-translate-y-0.5 data-[side=top]:translate-y-0.5 dark:ring-foreground/10",
  viewport:
    "max-h-[min(calc(--spacing(72)---spacing(9)),calc(var(--reka-combobox-content-available-height)---spacing(9)))] overscroll-contain [scrollbar-width:none]",
  item: "min-h-7 cursor-default items-center rounded-xl text-popover-foreground transition-none before:hidden data-highlighted:not-data-disabled:bg-accent data-highlighted:not-data-disabled:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50",
  itemLeadingIcon:
    "text-current transition-none group-data-highlighted:not-group-data-disabled:text-accent-foreground",
  // With a description, an item is what shadcn/ui builds from its Item component.
  itemWrapper: "has-data-[slot=itemDescription]:gap-0.5 has-data-[slot=itemDescription]:p-px",
  itemLabel:
    "overflow-visible whitespace-normal not-only:w-fit not-only:leading-snug not-only:font-medium",
  itemDescription:
    "line-clamp-2 whitespace-normal text-muted-foreground group-data-highlighted:not-group-data-disabled:text-accent-foreground",
  itemTrailing: "pointer-events-none absolute right-2 flex size-4 justify-center",
  label: "font-normal text-muted-foreground",
};

export const comboboxPopupSize = {
  empty: "px-0 py-2 text-sm",
  label: "px-2 py-1.5 text-xs",
  item: "gap-2 py-1.5 pr-8 pl-2 text-sm",
  itemLeadingIcon: "size-4",
  itemTrailingIcon: "size-4",
};

// Nuxt UI reads the default of any prop from `defaultVariants`, but its types only know variants.
// Spread, the extra keys pass the type check, as long as one real variant is there too.
const propDefaults = {
  defaultVariants: {
    size: "md" as const,
    content: { align: "start" },
    // shadcn/ui opens the popup from anywhere in the field, not only from the chevron.
    openOnClick: true,
  },
};

export const inputMenu = {
  slots: {
    ...comboboxPopup,
    root: "flex w-auto",
    base: "min-w-0 rounded-2xl transition-[color,box-shadow] duration-200 placeholder:text-muted-foreground",
    leadingIcon: "text-muted-foreground",
    trailingIcon: "text-muted-foreground",
    tagsItem:
      "h-[calc(--spacing(5.25))] w-fit justify-center gap-1 rounded-2xl bg-input py-0 pr-0.5 pl-1.5 whitespace-nowrap text-foreground ring-0 data-disabled:opacity-50 dark:bg-input/60",
    tagsItemDelete:
      "-ml-0.5 size-4.5 justify-center rounded-2xl border border-transparent text-current opacity-50 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 active:translate-y-px hover:bg-muted hover:text-foreground hover:opacity-100 dark:hover:bg-muted/50",
    tagsInput: "min-w-16 placeholder:text-muted-foreground",
  },
  variants: {
    size: {
      xs: { base: "py-0" },
      sm: { base: "py-0" },
      md: {
        ...comboboxPopupSize,
        base: "px-2.5 py-1",
        leadingIcon: "size-4",
        trailingIcon: "size-4",
        tagsItemDeleteIcon: "size-3",
      },
      lg: { base: "py-1" },
      xl: { base: "py-1" },
    },
  },
  compoundVariants: [
    { size: ["xs", "sm", "lg", "xl"], class: { item: "pr-8" } },
    { multiple: true, class: { content: "min-w-(--reka-combobox-trigger-width)" } },
    { multiple: false, size: "xs", class: { base: "h-6" } },
    { multiple: false, size: "sm", class: { base: "h-7" } },
    { multiple: false, size: "md", class: { base: "h-8" } },
    { multiple: false, size: "lg", class: { base: "h-9" } },
    { multiple: false, size: "xl", class: { base: "h-10" } },
    { variant: "outline", multiple: false, size: "xs", class: { root: "h-6" } },
    { variant: "outline", multiple: false, size: "sm", class: { root: "h-7" } },
    { variant: "outline", multiple: false, size: "md", class: { root: "h-8" } },
    { variant: "outline", multiple: false, size: "lg", class: { root: "h-9" } },
    { variant: "outline", multiple: false, size: "xl", class: { root: "h-10" } },
    // shadcn/ui paints the group around the input, its icon and its button. Nuxt UI paints the
    // input and lays the other two over it. With `multiple`, root and base are one element.
    {
      variant: "outline",
      class: {
        root: "min-w-0 rounded-2xl border border-transparent bg-input/50 transition-[color,box-shadow] duration-200 has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/30",
      },
    },
    {
      variant: "outline",
      multiple: false,
      class: {
        base: "flex-1 rounded-none border-0 bg-transparent ring-0 outline-none focus-visible:ring-0 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
        leading: "static order-first ps-2",
        trailing:
          "static me-[calc(--spacing(2)-0.3rem)] size-6 shrink-0 justify-center rounded-xl border border-transparent p-0 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:opacity-50 aria-expanded:bg-transparent has-data-[slot=trailingClear]:active:translate-y-px dark:hover:bg-muted/50",
        trailingClear:
          "size-6 justify-center text-current hover:text-current active:text-current active:not-aria-[haspopup]:translate-y-0",
      },
    },
    { variant: "outline", multiple: false, size: "xs", class: { trailing: "size-5" } },
    { variant: "outline", multiple: false, leading: true, class: { base: "ps-1.5" } },
    { variant: "outline", multiple: false, trailing: true, class: { base: "pe-1.5" } },
    {
      variant: "outline",
      multiple: true,
      class: {
        base: "flex min-h-8 gap-1 bg-input/50 bg-clip-padding ring-0 [--tw-ring-inset:initial]! has-focus-visible:border-ring has-focus-visible:ring-3 has-focus-visible:ring-ring/30 has-focus-visible:outline-none not-has-data-[slot=leading]:has-data-[slot=tagsItem]:ps-1 not-has-data-[slot=trailing]:has-data-[slot=tagsItem]:pe-1",
      },
    },
    {
      variant: "outline",
      fieldGroup: "horizontal",
      class: {
        root: "not-only:first:rounded-e-none not-only:last:rounded-s-none not-last:not-first:rounded-none",
      },
    },
    {
      variant: "outline",
      fieldGroup: "vertical",
      class: {
        root: "not-only:first:rounded-b-none not-only:last:rounded-t-none not-last:not-first:rounded-none",
      },
    },
    {
      variant: "outline",
      color: "secondary",
      class: {
        root: "has-[input:focus-visible]:border-secondary has-[input:focus-visible]:ring-secondary/30",
      },
    },
    {
      variant: "outline",
      color: "success",
      class: {
        root: "has-[input:focus-visible]:border-success has-[input:focus-visible]:ring-success/30",
      },
    },
    {
      variant: "outline",
      color: "info",
      class: {
        root: "has-[input:focus-visible]:border-info has-[input:focus-visible]:ring-info/30",
      },
    },
    {
      variant: "outline",
      color: "warning",
      class: {
        root: "has-[input:focus-visible]:border-warning has-[input:focus-visible]:ring-warning/30",
      },
    },
    {
      variant: "outline",
      color: "error",
      class: {
        root: "has-[input:focus-visible]:border-destructive has-[input:focus-visible]:ring-destructive/20 dark:has-[input:focus-visible]:ring-destructive/40",
      },
    },
    { variant: "outline", highlight: true, color: "primary", class: { root: "border-primary" } },
    {
      variant: "outline",
      highlight: true,
      color: "secondary",
      class: { root: "border-secondary" },
    },
    { variant: "outline", highlight: true, color: "success", class: { root: "border-success" } },
    { variant: "outline", highlight: true, color: "info", class: { root: "border-info" } },
    { variant: "outline", highlight: true, color: "warning", class: { root: "border-warning" } },
    { variant: "outline", highlight: true, color: "neutral", class: { root: "border-inverted" } },
    {
      variant: "outline",
      highlight: true,
      color: "error",
      class: {
        root: "border-destructive ring-3 ring-destructive/20 dark:ring-destructive/40",
      },
    },
    // On the shared element, Nuxt UI's own ring colour would win.
    {
      variant: "outline",
      multiple: true,
      highlight: true,
      color: "error",
      class: { base: "ring-3 ring-destructive/20 dark:ring-destructive/40" },
    },
  ],
  ...propDefaults,
} satisfies SkinConfig["inputMenu"];
