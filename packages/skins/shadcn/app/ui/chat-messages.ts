import type { SkinConfig } from "../../types";

export const chatMessages = {
  slots: {
    root: "gap-8 px-0 [&>article]:[contain-intrinsic-size:auto_10rem] [&>article]:[content-visibility:auto]",
    viewport: "top-auto bottom-4",
    autoScroll:
      "size-7 rounded-2xl p-0 hover:text-foreground dark:bg-background dark:hover:bg-muted dark:active:bg-muted",
  },
} satisfies SkinConfig["chatMessages"];
