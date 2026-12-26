import type { SkinConfig } from "../../types";

export const alert = {
  slots: {
    // Only a lone action leaves the flow as in shadcn/ui: Nuxt UI allows several, which need room.
    root: "group/alert rounded-2xl border border-transparent px-4 py-3 text-left text-sm has-[>[data-slot=actions]>:only-child]:pr-18",
    // shadcn/ui's icon spans two rows, so the row gap stays when one of the two texts is missing.
    wrapper: "gap-0.5 group-has-[>[data-slot=icon]]/alert:has-[>:only-child]:pb-0.5",
    // Nuxt UI sets `color-scheme: dark`, which recolours the browser's own focus ring. shadcn/ui
    // leaves it light.
    title:
      "[&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_a]:focus-visible:outline-offset-1 dark:[&_a]:scheme-light",
    description:
      "text-balance md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_a]:focus-visible:outline-offset-1 dark:[&_a]:scheme-light [&_p:not(:last-child)]:mb-4",
    icon: "size-4 translate-y-0.5 text-current",
    close: "size-6",
  },
  variants: {
    orientation: {
      horizontal: {
        root: "items-start",
        actions:
          "has-[>:only-child]:absolute has-[>:only-child]:top-2.5 has-[>:only-child]:right-3",
      },
    },
    title: {
      true: { description: "mt-0" },
    },
  },
  compoundVariants: [
    // shadcn/ui draws outlines with a border.
    { variant: ["outline", "subtle"], class: { root: "border-current/25 ring-0" } },
    {
      color: "neutral",
      variant: "outline",
      class: {
        root: "border-border bg-card text-card-foreground",
        description: "text-muted-foreground opacity-100",
      },
    },
    {
      color: "error",
      variant: "outline",
      class: {
        root: "border-border bg-card text-destructive",
        description: "text-destructive/90 opacity-100",
      },
    },
  ],
} satisfies SkinConfig["alert"];
