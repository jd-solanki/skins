import type { SkinConfig } from "../../types";

// shadcn/ui's drawer floats off the edges of the screen. Spread, because the types of a component
// without default variants of its own have no such key.
const propDefaults = { defaultVariants: { inset: true } };

/*
 * Vaul, the library under Nuxt UI's Drawer, injects CSS outside any layer. It wins over every
 * utility without `!`. It marks a drawer behind a nested one only by the scale in its inline style.
 */
export const drawer = {
  slots: {
    overlay:
      "bg-black/30 supports-backdrop-filter:backdrop-blur-sm data-[state=open]:data-[vaul-snap-points=true]:data-[vaul-snap-points-overlay=false]:opacity-50! [[data-vaul-overlay]~&]:hidden",
    content:
      "border border-popover bg-popover text-sm text-popover-foreground shadow-xl ring-0 outline-none dark:border-border [&[style*='scale(0']]:brightness-95",
    handle: "cursor-grab bg-muted! opacity-100! active:cursor-grabbing",
    container: "min-h-0 flex-1 gap-0 rounded-[inherit] p-0",
    header: "min-h-0 shrink-0 items-start p-4 pb-0",
    wrapper: "flex flex-col gap-0.5 md:gap-1.5",
    title: "text-base font-medium text-foreground",
    description: "mt-0 text-sm text-balance text-muted-foreground",
    body: "min-h-0 overflow-y-auto p-4",
    footer: "mt-auto shrink-0 gap-2 p-4 pt-0",
  },
  variants: {
    direction: {
      top: { content: "mb-0", handle: "mb-1.5", wrapper: "text-center" },
      right: { handle: "ml-1.5!" },
      bottom: {
        content:
          "mt-0 [&[style*='scale(0']]:shadow-[0_-20px_25px_-5px_rgb(0_0_0/0.1),0_-8px_10px_-6px_rgb(0_0_0/0.1)]",
        handle: "mt-1.5",
        wrapper: "text-center",
      },
      left: { handle: "mr-1.5!" },
    },
    inset: {
      true: {
        content:
          "rounded-[min(var(--radius-4xl),24px)] [--initial-transform:calc(100%+var(--spacing)*2+2px)]",
      },
    },
  },
  compoundVariants: [
    {
      direction: ["top", "bottom"],
      class: { content: "max-h-[calc(100dvh-6rem)]", handle: "h-1.5! w-[100px]!" },
    },
    {
      direction: ["left", "right"],
      class: { content: "w-3/4 max-w-none sm:w-96", handle: "h-[100px]! w-1.5!" },
    },
    { direction: "top", inset: true, class: { content: "inset-x-2 top-2" } },
    { direction: "bottom", inset: true, class: { content: "inset-x-2 bottom-2" } },
    { direction: "left", inset: true, class: { content: "inset-y-2 left-2" } },
    { direction: "right", inset: true, class: { content: "inset-y-2 right-2" } },
  ],
  ...propDefaults,
} satisfies SkinConfig["drawer"];
