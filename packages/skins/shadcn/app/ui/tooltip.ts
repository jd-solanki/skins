import type { SkinConfig } from "../../types";

// Nuxt UI reads the default of any prop from `defaultVariants`, but its types only know variants.
// Spread, the extra keys pass the type check.
const propDefaults = {
  defaultVariants: {
    arrow: true,
    // Base UI's distance to the window's edge.
    content: { side: "top", collisionPadding: 5 },
  },
};

export const tooltip = {
  slots: {
    // shadcn/ui puts the content 4px from the trigger and Nuxt UI 8px. A `sideOffset` in the
    // default `content` below would be lost as soon as an app passes a `content` of its own.
    content:
      "group/tooltip h-auto w-fit max-w-xs gap-1.5 rounded-xl bg-foreground px-3 py-1.5 text-background shadow-none ring-0 data-[side=bottom]:-translate-y-1 data-[side=left]:translate-x-1 data-[side=right]:-translate-x-1 data-[side=top]:translate-y-1 has-data-[slot=kbds]:pr-1.5",
    // Reka UI turns the arrow's wrapper to face the trigger, so up is always into the content.
    // Absolute, the arrow leaves that wrapper empty and Reka UI adds no room for it.
    arrow:
      "absolute size-2.5 -translate-x-1/2 translate-y-[calc(-50%-2px)] rotate-45 rounded-[2px] bg-foreground fill-none stroke-none group-data-[side=left]/tooltip:translate-y-[calc(-50%-2.5px)] group-data-[side=right]/tooltip:translate-y-[calc(-50%-2.5px)]",
    text: "overflow-visible whitespace-normal",
    // shadcn/ui sets no dot between the text and the keys.
    // `h-4` is Nuxt UI's small key. Classes merge but the `kbdsSize` default next to them does not.
    kbds: "inline-flex gap-1 not-first-of-type:before:hidden [&>.h-4]:h-5 [&>.h-4]:min-w-5 [&>.h-4]:rounded-lg [&>.h-4]:text-xs",
  },
  ...propDefaults,
} satisfies SkinConfig["tooltip"];
