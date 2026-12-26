import type { SkinConfig } from "../../types";

export const splitter = {
  slots: {
    // An empty element in the `resize-handle` slot becomes the grip that shadcn/ui draws for
    // `withHandle`. An icon is an empty element too, and stays an icon.
    handle:
      "flex items-center justify-center bg-border ring-offset-background after:absolute focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-hidden [&>:empty:not(.iconify)]:z-10 [&>:empty:not(.iconify)]:flex [&>:empty:not(.iconify)]:h-6 [&>:empty:not(.iconify)]:w-1 [&>:empty:not(.iconify)]:shrink-0 [&>:empty:not(.iconify)]:rounded-lg [&>:empty:not(.iconify)]:bg-border",
  },
  variants: {
    orientation: {
      horizontal: {
        handle: "w-px after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2",
      },
      vertical: {
        handle:
          "h-px w-full after:left-0 after:h-1 after:w-full after:-translate-y-1/2 [&>:empty:not(.iconify)]:rotate-90",
      },
    },
  },
} satisfies SkinConfig["splitter"];
