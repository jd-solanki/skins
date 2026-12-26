import type { SkinConfig } from "../../types";

export const button = {
  slots: {
    base: "group/button shrink-0 justify-center rounded-2xl border border-transparent bg-clip-padding whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&>.iconify]:shrink-0 [&>.iconify:not([class*='size-'])]:size-4",
  },
  variants: {
    size: {
      // shadcn/ui trims the padding next to a Kbd marked as an icon. Nuxt UI has only the slot.
      xs: {
        base: "h-6 gap-1 px-2.5 py-0 text-xs has-[>kbd:last-child]:pe-2 [&>.iconify:not([class*='size-'])]:size-3",
        leadingIcon: "size-3",
        trailingIcon: "size-3",
      },
      sm: {
        base: "h-7 gap-1 px-3 py-0 text-sm has-[>kbd:last-child]:pe-2",
        leadingIcon: "size-4",
        trailingIcon: "size-4",
      },
      md: {
        base: "h-8 gap-1.5 px-3 py-0 text-sm has-[>kbd:last-child]:pe-2.5",
        leadingIcon: "size-4",
        trailingIcon: "size-4",
      },
      lg: {
        base: "h-9 gap-1.5 px-4 py-0 text-sm has-[>kbd:last-child]:pe-3",
        leadingIcon: "size-4",
        trailingIcon: "size-4",
      },
    },
  },
  compoundVariants: [
    // shadcn/ui draws outlines with a border, which leaves the ring free to show focus.
    {
      variant: ["outline", "subtle"],
      class: "border-current/25 ring-0 focus-visible:[--tw-ring-inset:initial]",
    },
    {
      color: "primary",
      variant: "solid",
      class: "bg-primary text-primary-foreground hover:bg-primary/80 active:bg-primary/80",
    },
    {
      color: "neutral",
      variant: "outline",
      class:
        "border-border bg-background focus-visible:ring-ring/30 hover:bg-muted active:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:bg-transparent dark:hover:bg-input/30 dark:active:bg-input/30 dark:disabled:bg-transparent dark:aria-expanded:not-hover:bg-transparent",
    },
    {
      color: "neutral",
      variant: "soft",
      class:
        "bg-(--secondary) text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] active:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-(--secondary) aria-expanded:text-secondary-foreground",
    },
    {
      color: "neutral",
      variant: "ghost",
      class:
        "hover:bg-muted active:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50 dark:active:bg-muted/50",
    },
    {
      color: "error",
      variant: "soft",
      class:
        "bg-destructive/10 text-destructive hover:bg-destructive/20 active:bg-destructive/20 disabled:bg-destructive/10 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:active:bg-destructive/30 dark:disabled:bg-destructive/20 dark:focus-visible:ring-destructive/40",
    },
    {
      color: "primary",
      variant: "link",
      // `unset` is no colour. It takes Nuxt UI's hover and press colours out and adds none, so
      // a colour the app sets stays, as in shadcn/ui.
      class: "underline-offset-4 hover:text-unset hover:underline active:text-unset",
    },
    { size: "xs", leading: true, class: "ps-2" },
    { size: "xs", trailing: true, class: "pe-2" },
    { size: "sm", leading: true, class: "ps-2" },
    { size: "sm", trailing: true, class: "pe-2" },
    { size: "md", leading: true, class: "ps-2.5" },
    { size: "md", trailing: true, class: "pe-2.5" },
    { size: "lg", leading: true, class: "ps-3" },
    { size: "lg", trailing: true, class: "pe-3" },
    { size: "xs", square: true, class: "size-6 p-0" },
    { size: "sm", square: true, class: "size-7 p-0" },
    { size: "md", square: true, class: "size-8 p-0" },
    { size: "lg", square: true, class: "size-9 p-0" },
  ],
} satisfies SkinConfig["button"];
