import type { SkinConfig } from "../../types";

export const badge = {
  slots: {
    // Nuxt UI sets `color-scheme: dark`, which recolours the browser's own focus ring and text
    // selection. shadcn/ui leaves it light.
    base: "group/badge w-fit shrink-0 justify-center overflow-hidden border border-transparent whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-offset-1 dark:scheme-light aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
  },
  variants: {
    // Nuxt UI's Badge has neither variant. The app config can add them.
    variant: {
      ghost: "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
      link: {
        base: "text-primary underline-offset-4 hover:underline",
        // Nuxt UI's `truncate` cuts the underline off.
        label: "overflow-visible",
      },
    },
    size: {
      xs: "rounded-2xl",
      sm: "rounded-2xl",
      md: {
        base: "h-5 rounded-2xl py-0.5 has-data-[slot=leadingIcon]:pl-1.5 has-data-[slot=trailingIcon]:pr-1.5",
        leadingIcon: "size-3",
        trailingIcon: "size-3",
      },
      lg: "rounded-2xl",
      xl: "rounded-2xl",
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
      class: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
    },
    {
      color: "neutral",
      variant: "soft",
      class: "bg-(--secondary) text-secondary-foreground [a]:hover:bg-(--secondary)/80",
    },
    {
      color: "error",
      variant: "soft",
      class:
        "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
    },
    {
      color: "neutral",
      variant: "outline",
      class:
        "border-border bg-transparent text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
    },
  ],
} satisfies SkinConfig["badge"];
