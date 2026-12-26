import type { SkinConfig } from "../../types";

// Nuxt UI reads the default of any prop from `defaultVariants`, but its types only know variants.
// Spread, the extra keys pass the type check.
const propDefaults = {
  defaultVariants: {
    // shadcn/ui always puts the action next to the text.
    orientation: "horizontal",
    progress: false,
  },
};

export const toast = {
  slots: {
    root: "gap-3 rounded-2xl border bg-popover p-4 text-popover-foreground shadow-lg ring-0 outline-none select-none",
    wrapper: "w-auto min-w-0",
    title: "text-popover-foreground",
    description: "text-muted-foreground",
    icon: "size-4",
    actions: "gap-3",
    // shadcn/ui's ghost button. Nuxt UI's close button is a link.
    close:
      "relative size-7 justify-center text-muted-foreground after:absolute after:-inset-2 hover:bg-muted hover:text-foreground active:bg-muted active:text-foreground dark:hover:bg-muted/50 dark:active:bg-muted/50",
  },
  variants: {
    color: {
      // shadcn/ui colours the icon of an error only.
      primary: { icon: "text-popover-foreground" },
      success: { icon: "text-popover-foreground" },
      info: { icon: "text-popover-foreground" },
      warning: { icon: "text-popover-foreground" },
      error: { icon: "text-destructive" },
    },
  },
  compoundVariants: [
    {
      color: ["primary", "secondary", "success", "info", "warning", "error", "neutral"],
      class: {
        root: "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none",
      },
    },
  ],
  ...propDefaults,
} satisfies SkinConfig["toast"];
