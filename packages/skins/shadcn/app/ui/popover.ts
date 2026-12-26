import type { SkinConfig } from "../../types";

export const popover = {
  slots: {
    // The first shifts turn Nuxt UI's distance to the trigger (8px) into shadcn/ui's (4px). A
    // `sideOffset` default would be lost as soon as an app passes a `content` of its own.
    // The others belong to hover mode alone, which only the missing dialog role gives away:
    // shadcn/ui's Hover Card sits 4px along the trigger, its Popover does not.
    // A collapsed NavigationMenu shows its child list in a popover, and pads that list itself.
    content:
      "flex w-72 flex-col gap-4 rounded-3xl bg-popover p-4 text-sm text-popover-foreground shadow-lg ring-1 ring-foreground/5 outline-hidden data-[side=bottom]:-translate-y-1 data-[side=left]:translate-x-1 data-[side=right]:-translate-x-1 data-[side=top]:translate-y-1 dark:ring-foreground/10 not-[[role=dialog]]:data-[side=bottom]:translate-x-1 not-[[role=dialog]]:data-[side=left]:translate-y-1 not-[[role=dialog]]:data-[side=right]:translate-y-1 not-[[role=dialog]]:data-[side=top]:translate-x-1 not-[[role=dialog]]:data-[side=bottom]:data-[align=end]:-translate-x-1 not-[[role=dialog]]:data-[side=left]:data-[align=end]:-translate-y-1 not-[[role=dialog]]:data-[side=right]:data-[align=end]:-translate-y-1 not-[[role=dialog]]:data-[side=top]:data-[align=end]:-translate-x-1 has-[>[data-slot=childList]]:p-0",
    arrow: "fill-popover stroke-foreground/5 dark:stroke-foreground/10",
  },
} satisfies SkinConfig["popover"];
