import type { SkinConfig } from "../../types";

export const card = {
  slots: {
    // An image sits in the header slot: Nuxt UI's Card has no place for a direct child.
    root: "group/card flex flex-col gap-(--card-spacing) rounded-[min(var(--radius-4xl),24px)] py-(--card-spacing) text-sm [--card-spacing:--spacing(5)] has-[>[data-slot=header]>img:first-child]:pt-0",
    header:
      "group/card-header @container/card-header grid auto-rows-min items-start gap-1.5 rounded-t-[min(var(--radius-4xl),24px)] p-0 px-(--card-spacing) sm:px-(--card-spacing) has-data-[slot=description]:grid-rows-[auto_auto] has-[>img:first-child]:px-0 [.border-b]:pb-(--card-spacing) *:[img:first-child]:rounded-t-[min(var(--radius-4xl),24px)]",
    title: "text-base font-medium",
    description: "mt-0 text-sm text-muted-foreground",
    body: "p-0 px-(--card-spacing) sm:p-0 sm:px-(--card-spacing)",
    footer:
      "flex items-center rounded-b-[min(var(--radius-4xl),24px)] p-0 px-(--card-spacing) sm:px-(--card-spacing) [.border-t]:pt-(--card-spacing)",
  },
  variants: {
    variant: {
      outline: {
        root: "divide-y-0 bg-card text-card-foreground shadow-sm ring-1 ring-foreground/5 dark:ring-foreground/10",
      },
      // The spacing between the sections leaves no edge for Nuxt UI's dividers to sit on.
      soft: { root: "divide-y-0" },
      subtle: { root: "divide-y-0" },
    },
  },
} satisfies SkinConfig["card"];
