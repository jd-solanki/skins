import type { SkinConfig } from "../../types";

export const checkboxGroup = {
  slots: {
    // shadcn/ui puts a group of checkboxes further below its description than a radio group.
    root: "[[data-slot=wrapper]:has(>[data-slot=description])+div>&]:pt-3",
    legend: "mb-3",
  },
  variants: {
    size: {
      md: { fieldset: "gap-y-3" },
    },
  },
} satisfies SkinConfig["checkboxGroup"];
