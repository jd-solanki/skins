import type { SkinConfig } from "../../types";

// Nuxt UI reads the default of any prop from `defaultVariants`, but its types only know variants.
// Spread, the extra keys pass the type check.
const propDefaults = {
  defaultVariants: {
    variant: "ghost",
    activeColor: "neutral",
    activeVariant: "outline",
  },
};

export const pagination = {
  slots: {
    root: "mx-auto flex w-full justify-center",
    // `text-default` without `ring-inset` is a ghost button: it has no corners to see.
    ellipsis: "[&.text-default:not(.ring-inset)]:rounded-none",
    // Nuxt UI's own controls hold only an icon, which has to stay centred.
    prev: "has-data-[slot=label]:ps-1.5",
    next: "has-data-[slot=label]:pe-1.5",
  },
  ...propDefaults,
} satisfies SkinConfig["pagination"];
