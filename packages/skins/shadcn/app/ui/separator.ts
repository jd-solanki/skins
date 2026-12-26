import type { SkinConfig } from "../../types";

export const separator = {
  slots: {
    root: "shrink-0",
    label: "font-normal text-muted-foreground",
  },
  variants: {
    orientation: {
      // In a form a label stands closer to the line: there it is shadcn/ui's FieldSeparator, and
      // elsewhere its Marker.
      horizontal: { container: "in-[form]:mx-2" },
      // A flex row stretches the line, as in shadcn/ui. Any other parent gives it its own height.
      vertical: { root: "h-auto min-h-full self-stretch", border: "grow" },
    },
  },
  compoundVariants: [
    // The label of shadcn/ui's FieldSeparator, the one separator there that has one.
    { orientation: "horizontal", position: "center", class: { container: "mx-2" } },
    // shadcn/ui fills the line. Nuxt UI's other colours, sizes and types need its border.
    {
      color: "neutral",
      type: "solid",
      size: "xs",
      orientation: "horizontal",
      class: { border: "h-px border-t-0 bg-border" },
    },
    {
      color: "neutral",
      type: "solid",
      size: "xs",
      orientation: "vertical",
      class: { border: "w-px border-s-0 bg-border" },
    },
  ],
} satisfies SkinConfig["separator"];
