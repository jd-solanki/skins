import type { SkinConfig } from "../../types";

export const slideover = {
  slots: {
    overlay: "bg-black/30 supports-backdrop-filter:backdrop-blur-sm",
    content:
      "divide-y-0 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-xl sm:shadow-xl focus-visible:[outline-style:auto] focus-visible:[outline-width:1px]",
    header: "min-h-auto p-6 sm:px-6",
    // Fills the header, unless an `actions` slot follows, which would end up under the close button.
    wrapper: "flex flex-col gap-1.5 last:flex-1 has-[+[data-slot=close]]:flex-1",
    // The body scrolls, so it clips. Its padding leaves room for focus rings, and for the edge of the
    // sheet when no footer follows. Nuxt UI renders the body even without content.
    body: "-my-1 px-6 py-1 last:mb-0 empty:m-0 sm:px-6 sm:py-1 last:pb-6 sm:last:pb-6 empty:p-0 sm:empty:p-0",
    footer: "flex-col items-stretch gap-2 p-6 sm:px-6",
    title: "text-base font-medium text-foreground",
    description: "mt-0 text-sm text-muted-foreground",
    close: "top-4 end-4 size-7 bg-(--secondary)",
  },
  variants: {
    transition: {
      true: {
        overlay:
          "data-[state=open]:animate-[fade-in_150ms_var(--ease-in-out)] data-[state=closed]:animate-[fade-out_150ms_var(--ease-in-out)]",
      },
    },
  },
  compoundVariants: [
    // shadcn/ui has no inset sheet, so that one keeps Nuxt UI's ring around it.
    { inset: false, class: { content: "sm:ring-0" } },
    { side: "top", inset: false, class: { content: "border-b" } },
    { side: "right", inset: false, class: { content: "w-3/4 border-l sm:max-w-sm" } },
    { side: "bottom", inset: false, class: { content: "border-t" } },
    { side: "left", inset: false, class: { content: "w-3/4 border-r sm:max-w-sm" } },
    {
      transition: true,
      side: ["top", "right", "bottom", "left"],
      class: {
        content:
          "motion-safe:data-[side=bottom]:[--sheet-offset:0_2.5rem] motion-safe:data-[side=left]:[--sheet-offset:-2.5rem_0] motion-safe:data-[side=right]:[--sheet-offset:2.5rem_0] motion-safe:data-[side=top]:[--sheet-offset:0_-2.5rem] data-[state=open]:animate-[sheet-in_200ms_var(--ease-in-out)] data-[state=closed]:animate-[sheet-out_200ms_var(--ease-in-out)]",
      },
    },
  ],
} satisfies SkinConfig["slideover"];
