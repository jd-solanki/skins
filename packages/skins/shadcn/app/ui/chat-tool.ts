import type { SkinConfig } from "../../types";

/* shadcn/ui's Trace is the inline variant. The card variant has no counterpart. */
export const chatTool = {
  slots: {
    suffix: "ms-2 inline-block text-muted-foreground/70 tabular-nums",
  },
  variants: {
    variant: {
      inline: {
        trigger:
          "w-fit max-w-full gap-2 rounded-lg leading-[inherit] outline-none focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-0",
        // The chevron points right until the row opens.
        trailingIcon: "-ms-1 -rotate-90 group-data-[state=open]:rotate-0",
        // Nuxt UI's shimmer reads these tokens. The first makes its text follow the row's hover colour.
        label:
          "leading-5 group-hover:not-group-disabled:[--ui-text-muted:var(--foreground)] [--ui-text-highlighted:color-mix(in_oklab,var(--ui-text-muted)_20%,var(--ui-bg))] dark:[--ui-text-highlighted:white]",
        content: "overflow-hidden",
        body: "ms-[calc(--spacing(2)-1px)] mt-2 mb-1 min-w-0 border-s ps-4 pe-1 pt-0 text-[length:inherit] leading-relaxed wrap-break-word text-muted-foreground",
      },
    },
  },
} satisfies SkinConfig["chatTool"];
