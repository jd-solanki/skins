import type { SkinConfig } from "../../types";

// Nuxt UI reads the default of any prop from `defaultVariants`, but its types only know variants.
// Spread, the extra keys pass the type check, as long as one real variant is there too.
const propDefaults = {
  defaultVariants: {
    type: "line" as const,
    // shadcn/ui's `aspect-video`. A `height` still wins.
    aspectRatio: 16 / 9,
    // Nuxt UI has a sixth colour of its own, which no shadcn/ui token replaces.
    colors: [
      "var(--ui-chart-1)",
      "var(--ui-chart-2)",
      "var(--ui-chart-3)",
      "var(--ui-chart-4)",
      "var(--ui-chart-5)",
    ],
  },
};

export const chart = {
  slots: {
    root: "text-foreground",
    // TanStack Charts draws the SVG with presentation attributes, which any class overrides.
    base: [
      "[&_.ts-chart:focus-visible]:ring-3 [&_.ts-chart:focus-visible]:ring-ring/30 [&_.ts-chart:focus-visible]:outline-0",
      "[&_[data-ts-key=axes]_line]:hidden [&_[data-ts-key*=tick-label]]:fill-muted-foreground [&_[data-ts-key*=tick-label]]:text-xs [&_[data-ts-key*=tick-label]]:[fill-opacity:1]",
      "[&_[data-ts-key=grid]]:stroke-border/50 [&_[data-ts-key=grid]]:[stroke-opacity:1]",
      "[&_[data-ts-key=legend]_text]:fill-foreground [&_[data-ts-key=legend]_text]:translate-x-0.5 [&_[data-ts-key=legend]_text]:text-xs [&_[data-ts-key=legend]_text]:[fill-opacity:1]",
      // Cuts shadcn/ui's rounded square out of a larger dot.
      "[&_[data-ts-key=legend]_circle]:[r:6px] [&_[data-ts-key=legend]_circle]:[clip-path:inset(2px_round_2px)]",
      "[&_line[data-ts-key^=crosshair]]:stroke-border [&_line[data-ts-key^=crosshair]]:[stroke-opacity:1]",
      // A thick stroke fills the ring TanStack Charts draws, whose fill cannot follow the series.
      "[&_[data-ts-key^=default-focus]_circle]:stroke-4 [&_[data-ts-key^=default-focus]_circle]:[r:2px]",
    ],
    tooltip:
      "items-stretch gap-1.5 rounded-xl bg-popover px-2.5 py-1.5 text-popover-foreground shadow-lg ring-1 ring-foreground/5 dark:ring-foreground/10 **:data-[slot=arrow]:hidden",
    tooltipTitle: "font-medium text-popover-foreground",
    tooltipRow: "w-full gap-2 text-popover-foreground data-[active=true]:text-popover-foreground",
    tooltipIndicator: "size-2.5 rounded-[2px]",
    tooltipLabel: "overflow-visible leading-none text-muted-foreground",
    tooltipValue: "ps-0 font-mono leading-none text-foreground",
  },
  // Compound variants, because Nuxt UI's own `type` variants are empty strings, which cannot merge
  // with classes for a slot.
  compoundVariants: [
    {
      type: "bar",
      class: {
        // shadcn/ui draws no baseline and marks no single bar. Keyboard users still need the dot.
        base: "[&_[data-ts-key=marks]_line]:hidden [&_.ts-chart:not(:focus-visible)_[data-ts-key^=default-focus]]:hidden",
      },
    },
    {
      type: "area",
      class: {
        base: "[&_[data-ts-key=marks]_path[fill=none]]:stroke-1 [&_[data-ts-key^='gradient:area']]:[stop-opacity:0.4]",
      },
    },
  ],
  ...propDefaults,
} satisfies SkinConfig["chart"];
