import type { SkinConfig } from "../../types";

export const card = {
  slots: {
    // Card has no size prop, so `data-size` works as an attribute, as shadcn/ui writes it.
    // An image sits in the header slot: Nuxt UI's Card has no place for a direct child.
    root: "group/card flex flex-col gap-(--card-spacing) rounded-[min(var(--radius-4xl),24px)] py-(--card-spacing) text-sm [--card-spacing:--spacing(5)] data-[size=sm]:[--card-spacing:--spacing(4)] has-[>[data-slot=header]>img:first-child]:pt-0",
    // A button or badge after a span in the title slot is shadcn/ui's CardAction, which has the
    // corner of the header. The title then spans the header's grid to put it there.
    header:
      "group/card-header @container/card-header grid auto-rows-min items-start gap-1.5 rounded-t-[min(var(--radius-4xl),24px)] p-0 px-(--card-spacing) sm:px-(--card-spacing) has-data-[slot=description]:grid-rows-[auto_auto] has-[>[data-slot=title]>span:first-child+[data-slot=base]]:grid-cols-[1fr_auto] has-[>[data-slot=title]>span:first-child+[data-slot=base]]:*:data-[slot=description]:col-start-1 has-[>[data-slot=title]>span:first-child+[data-slot=base]]:*:data-[slot=description]:row-start-2 has-[>img]:px-0 [.border-b]:pb-(--card-spacing) *:[img:first-child]:rounded-t-[min(var(--radius-4xl),24px)]",
    title:
      "text-base font-medium has-[>span:first-child+[data-slot=base]]:col-span-2 has-[>span:first-child+[data-slot=base]]:col-start-1 has-[>span:first-child+[data-slot=base]]:row-span-2 has-[>span:first-child+[data-slot=base]]:row-start-1 has-[>span:first-child+[data-slot=base]]:grid has-[>span:first-child+[data-slot=base]]:grid-cols-subgrid has-[>span:first-child+[data-slot=base]]:grid-rows-subgrid has-[>span:first-child+[data-slot=base]]:items-start [&>span:first-child+[data-slot=base]]:col-start-2 [&>span:first-child+[data-slot=base]]:row-span-2 [&>span:first-child+[data-slot=base]]:row-start-1 [&>span:first-child+[data-slot=base]]:self-start [&>span:first-child+[data-slot=base]]:justify-self-end",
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
