import type { SkinConfig } from "../../types";

// Nuxt UI reads the default of any prop from `defaultVariants`, but its types only know variants.
// Spread, the extra keys pass the type check.
const propDefaults = {
  defaultVariants: {
    arrow: true,
    content: { side: "top" },
  },
};

export const tooltip = {
  slots: {
    // shadcn/ui puts the content 4px from the trigger and Nuxt UI 8px. A `sideOffset` in the
    // default `content` below would be lost as soon as an app passes a `content` of its own.
    content:
      "group/tooltip h-auto w-fit max-w-xs gap-1.5 rounded-xl bg-foreground px-3 py-1.5 text-background shadow-none ring-0 data-[side=bottom]:-translate-y-1 data-[side=left]:translate-x-1 data-[side=right]:-translate-x-1 data-[side=top]:translate-y-1",
    // Reka UI turns the arrow's wrapper to face the trigger, so up is always into the content.
    // Absolute, the arrow leaves that wrapper empty and Reka UI adds no room for it.
    arrow:
      "absolute size-2.5 -translate-x-1/2 translate-y-[calc(-50%-2px)] rotate-45 rounded-[2px] bg-foreground fill-none stroke-none group-data-[side=left]/tooltip:translate-y-[calc(-50%-2.5px)] group-data-[side=right]/tooltip:translate-y-[calc(-50%-2.5px)]",
    text: "overflow-visible whitespace-normal",
  },
  ...propDefaults,
} satisfies SkinConfig["tooltip"];
