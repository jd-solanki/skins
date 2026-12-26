import type { SkinConfig } from "../../types";

// Nuxt UI reads the default of any prop from `defaultVariants`, but its types only know variants.
// Spread, the extra keys pass the type check, as long as one real variant is there too.
const propDefaults = {
  defaultVariants: {
    orientation: "horizontal" as const,
    prev: { size: "sm" },
    next: { size: "sm" },
    prevIcon: "i-lucide-chevron-left",
    nextIcon: "i-lucide-chevron-right",
  },
};

export const carousel = {
  slots: {
    // Nuxt UI swaps its own two icons in a right-to-left page, but not icons set by name.
    prev: "touch-manipulation rounded-2xl rtl:[&>[data-slot=leadingIcon]]:rotate-180",
    next: "touch-manipulation rounded-2xl rtl:[&>[data-slot=leadingIcon]]:rotate-180",
  },
  variants: {
    orientation: {
      // Centred with margins, because Button moves itself with `translate-y` while pressed.
      horizontal: {
        prev: "inset-y-0 my-auto translate-y-0",
        next: "inset-y-0 my-auto translate-y-0",
      },
      // Only here: a horizontal carousel with `autoHeight` measures slides that must not stretch.
      vertical: { container: "items-stretch" },
    },
  },
  ...propDefaults,
} satisfies SkinConfig["carousel"];
