import type { SkinConfig } from "../../types";

export const chatAttachment = {
  slots: {
    // A card without a name shows the preview alone, and is narrower.
    root: "text-start text-card-foreground transition-colors outline-none focus-within:ring-1 focus-within:ring-ring/30 data-[orientation=vertical]:has-[[data-slot=name]:empty]:w-24",
    leading: "bg-muted text-foreground",
    leadingIcon: "only:static",
    wrapper: "leading-tight has-[>[data-slot=name]:empty:last-child]:hidden",
    name: "max-w-full min-w-0 text-foreground",
    description: "mt-0.5 max-w-full min-w-0 text-muted-foreground",
  },
  variants: {
    size: {
      xs: {
        root: "gap-1.5 data-[orientation=vertical]:w-30",
        leadingIcon: "size-3.5",
        description: "text-xs",
      },
      sm: {
        root: "gap-2.5 data-[orientation=vertical]:w-30",
        leadingIcon: "size-4",
      },
      md: { root: "gap-2", leadingIcon: "size-4" },
    },
    orientation: {
      // shadcn/ui centres the action in the card, Nuxt UI on the name. The margin keeps the button
      // from stretching the rows.
      horizontal: { remove: "row-span-2 -my-3 ms-2 self-center" },
      vertical: { remove: "rounded-2xl bg-transparent backdrop-blur-none" },
    },
    variant: {
      card: {
        root: "rounded-2xl border-border bg-card [a]:hover:bg-muted/50 [button]:hover:bg-muted/50",
      },
    },
    status: {
      // Nuxt UI's shimmer sweeps the first token's colour over the second's, and shows only
      // through transparent text. shadcn/ui's keeps the colour of the name.
      uploading: {
        name: "text-transparent [--ui-text-highlighted:color-mix(in_oklab,var(--foreground)_20%,var(--ui-bg))] [--ui-text-muted:var(--foreground)] dark:[--ui-text-highlighted:white]",
        image: "opacity-60",
      },
      error: {
        root: "border-destructive/30",
        leading: "bg-destructive/10 text-destructive",
        image: "opacity-60",
        description: "text-destructive/80",
      },
    },
  },
  compoundVariants: [
    { size: "xs", variant: "card", class: { root: "rounded-xl" } },
    { size: "xs", orientation: "horizontal", class: { root: "pe-1", remove: "ms-1.5" } },
    { size: "sm", orientation: "horizontal", class: { root: "pe-1.5", remove: "ms-2.5" } },
    { size: "md", orientation: "horizontal", class: { root: "pe-2" } },
  ],
} satisfies SkinConfig["chatAttachment"];
