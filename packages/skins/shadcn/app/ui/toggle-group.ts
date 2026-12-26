import type { SkinConfig } from "../../types";
import { pressedKeepsItsLook, toggleBase } from "./toggle";

export const toggleGroup = {
  slots: {
    // A vertical field stretches its control, as in shadcn/ui.
    root: "w-fit [[data-orientation=vertical]>div>&]:w-full",
    item: `${toggleBase} focus:z-10 focus-visible:z-10`,
  },
  variants: {
    orientation: {
      horizontal: { root: "flex gap-2" },
      vertical: { root: "items-stretch gap-2" },
    },
    // Attached items share one border. Nuxt UI overlaps them, which paints a see-through one twice.
    // A pressed item must not rise above the focus ring of the item before it.
    fieldGroup: {
      horizontal: {
        root: "gap-0 space-x-0 has-[>.ring-inset]:rounded-2xl",
        item: "px-2 ps-2 pe-2 not-first:border-s-0 data-[state=on]:z-auto data-[state=on]:focus-visible:z-10",
      },
      vertical: {
        root: "gap-0 space-y-0 has-[>.ring-inset]:rounded-2xl",
        item: "px-2 ps-2 pe-2 not-first:border-t-0 data-[state=on]:z-auto data-[state=on]:focus-visible:z-10",
      },
    },
  },
  ...pressedKeepsItsLook,
} satisfies SkinConfig["toggleGroup"];
