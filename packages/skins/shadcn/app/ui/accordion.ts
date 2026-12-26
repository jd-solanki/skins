import type { SkinConfig } from "../../types";

export const accordion = {
  slots: {
    root: "flex w-full flex-col overflow-hidden rounded-2xl border",
    item: "data-[state=open]:bg-muted/50",
    trigger:
      "relative items-start justify-between gap-6 rounded-none border border-transparent p-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:outline-none",
    content:
      "overflow-hidden px-4 text-sm data-[state=open]:animate-[accordion-down_200ms_ease-out] data-[state=closed]:animate-[accordion-up_200ms_ease-out]",
    // `scheme-light`: the browser draws a link's focus ring for the page's colour scheme, and
    // only Nuxt UI's page declares itself dark.
    body: "pt-0 pb-4 [&_a]:underline [&_a]:underline-offset-3 [&_a]:scheme-light [&_a]:focus-visible:outline-offset-1 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
    leadingIcon: "size-4",
    // shadcn/ui swaps the chevron for one that points up, without turning it.
    trailingIcon: "pointer-events-none size-4 text-muted-foreground transition-none",
  },
  variants: {
    // shadcn/ui dims `aria-disabled` triggers, but Base UI sets `disabled` here, so they stay
    // undimmed. Reka UI sets both: carrying those classes over would dim them.
    disabled: {
      true: { trigger: "opacity-100" },
    },
  },
} satisfies SkinConfig["accordion"];
