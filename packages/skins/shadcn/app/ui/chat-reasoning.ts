import type { SkinConfig } from "../../types";

/* A row of shadcn/ui's Trace, as in chat-tool.ts. */
export const chatReasoning = {
  slots: {
    trigger:
      "w-fit max-w-full gap-2 rounded-lg leading-[inherit] outline-none focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-0",
    trailingIcon: "-ms-1 -rotate-90 group-data-[state=open]:rotate-0",
    // The colours of the shimmer, as in chat-tool.ts.
    label:
      "leading-5 group-hover:not-group-disabled:[--ui-text-muted:var(--foreground)] [--ui-text-highlighted:color-mix(in_oklab,var(--ui-text-muted)_20%,var(--ui-bg))] dark:[--ui-text-highlighted:white]",
    content: "overflow-hidden rounded-none",
    body: "ms-[calc(--spacing(2)-1px)] mt-2 mb-1 min-w-0 border-s ps-4 pe-1 pt-0 text-[length:inherit] leading-relaxed wrap-break-word text-muted-foreground",
  },
} satisfies SkinConfig["chatReasoning"];
