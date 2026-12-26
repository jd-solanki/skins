import type { SkinConfig } from "../../types";

export const kbd = {
  // Nuxt UI's `kbds` props list keys in lower case and count on capitals, which would turn a
  // tooltip's "Ctrl" into "CTRL". Any other key shows as written, as in shadcn/ui.
  base: "pointer-events-none w-fit gap-1 rounded-lg select-none in-data-[slot=kbds]:capitalize not-in-[[data-slot$=bds]]:normal-case",
  variants: {
    size: {
      md: "min-w-5 text-xs",
    },
  },
  compoundVariants: [
    {
      color: "neutral",
      variant: "soft",
      class:
        "bg-muted text-muted-foreground in-[:has(>[role=tooltip])]:bg-background/20 in-[:has(>[role=tooltip])]:text-background dark:in-[:has(>[role=tooltip])]:bg-background/10",
    },
  ],
  defaultVariants: {
    variant: "soft",
  },
} satisfies SkinConfig["kbd"];
