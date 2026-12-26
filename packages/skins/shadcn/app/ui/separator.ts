import type { SkinConfig } from "../../types";

export const separator = {
  slots: {
    root: "shrink-0",
    label: "font-normal text-muted-foreground",
  },
  variants: {
    orientation: {
      // A flex row stretches the line, as in shadcn/ui. Any other parent gives it its own height.
      // A height set by the app replaces `h-auto`, and with it this minimum.
      vertical: { root: "h-auto self-stretch [&.h-auto]:min-h-full", border: "grow" },
    },
  },
  compoundVariants: [
    // A centred label is shadcn/ui's FieldSeparator, closer to the line than its Marker.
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
