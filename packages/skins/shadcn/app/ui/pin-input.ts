import type { SkinConfig } from "../../types";

export const pinInput = {
  slots: {
    root: "has-disabled:opacity-50",
    base: "transition-[color,box-shadow] duration-200 outline-none focus-visible:z-10 disabled:opacity-100",
    separator: "text-foreground [&_.iconify:not([class*='size-'])]:size-4",
  },
  compoundVariants: [
    // Nuxt UI has no element around a group of slots, so each slot finds its own place in it.
    {
      variant: "outline",
      class: {
        root: "gap-0",
        base: "rounded-none border-y border-e border-input bg-input/50 ring-0 first:rounded-s-2xl first:border-s has-[+[data-slot=separator]]:rounded-e-2xl not-has-[~[data-slot=base]]:rounded-e-2xl [[data-slot=separator]+&]:rounded-s-2xl [[data-slot=separator]+&]:border-s",
      },
    },
    {
      color: ["primary", "neutral", "error"],
      variant: "outline",
      class: "outline-none focus-visible:ring-3 focus-visible:[--tw-ring-inset:initial]",
    },
    {
      color: ["primary", "neutral"],
      variant: "outline",
      class: "focus-visible:border-ring focus-visible:ring-ring/30",
    },
    {
      color: "error",
      variant: "outline",
      class:
        "focus-visible:border-ring focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40",
    },
    // shadcn/ui draws the error ring around the group. Clipping the ring of each slot to the
    // outer edge of its group adds up to the same ring.
    {
      color: "error",
      highlight: true,
      variant: "outline",
      class:
        "border-destructive ring-3 ring-destructive/20 [--tw-ring-inset:initial]! [clip-path:inset(-3px_var(--clip-end,0px)_-3px_var(--clip-start,0px))] rtl:[clip-path:inset(-3px_var(--clip-start,0px)_-3px_var(--clip-end,0px))] first:[--clip-start:-3px] has-[+[data-slot=separator]]:[--clip-end:-3px] not-has-[~[data-slot=base]]:[--clip-end:-3px] focus-visible:[clip-path:none]! dark:ring-destructive/40 [[data-slot=separator]+&]:[--clip-start:-3px]",
    },
  ],
} satisfies SkinConfig["pinInput"];
