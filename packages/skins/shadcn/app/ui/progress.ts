import type { SkinConfig } from "../../types";

export const progress = {
  slots: {
    root: "gap-3",
    base: "rounded-2xl bg-muted",
    indicator: "rounded-none",
    status: "text-muted-foreground tabular-nums",
  },
  variants: {
    orientation: {
      // shadcn/ui keeps the value at the end of the track. Nuxt UI moves it along with the bar.
      horizontal: { status: "ms-auto w-fit" },
    },
  },
} satisfies SkinConfig["progress"];
