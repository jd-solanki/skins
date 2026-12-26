import type { SkinConfig } from "../../types";

export const scrollArea = {
  slots: {
    // Nuxt UI scrolls with the browser's own scrollbar, so the thumb is styled there. Its
    // transparent border is the space shadcn/ui leaves around the thumb.
    // shadcn/ui's focus ring covers the border of the root, hence the outline's offset.
    root: "outline-ring/50 focus-visible:-outline-offset-1 [&::-webkit-scrollbar]:size-2.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:border [&::-webkit-scrollbar-thumb]:border-transparent [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-thumb]:bg-clip-padding",
  },
  variants: {
    orientation: {
      vertical: { root: "[&::-webkit-scrollbar-thumb]:border-l-2" },
      horizontal: { root: "[&::-webkit-scrollbar-thumb]:border-t-2" },
    },
  },
} satisfies SkinConfig["scrollArea"];
