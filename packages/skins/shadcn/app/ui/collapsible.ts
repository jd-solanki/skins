import type { SkinConfig } from "../../types";

export const collapsible = {
  slots: {
    // shadcn/ui shows and hides the content without an animation.
    content: "data-[state=open]:animate-none data-[state=closed]:animate-none",
  },
} satisfies SkinConfig["collapsible"];
