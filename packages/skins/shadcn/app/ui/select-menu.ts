import type { SkinConfig } from "../../types";
import { comboboxPopup, comboboxPopupSize } from "./input-menu";

// Nuxt UI reads the default of any prop from `defaultVariants`, but its types only know variants.
// Spread, the extra keys pass the type check, as long as one real variant is there too.
const propDefaults = {
  defaultVariants: {
    size: "md" as const,
    content: { align: "start" },
  },
};

export const selectMenu = {
  slots: {
    ...comboboxPopup,
    // The trigger is shadcn/ui's outline button.
    base: "justify-between rounded-2xl border border-transparent bg-clip-padding whitespace-nowrap transition-all select-none disabled:pointer-events-none disabled:opacity-50",
    value: "flex-1 text-left",
    placeholder: "flex-1 text-left text-current",
    trailingIcon: "text-muted-foreground",
    input:
      "m-1 mb-0 w-auto rounded-2xl border border-input/30 bg-input/50 pe-2 has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/30 *:[input]:rounded-none *:[input]:border-0",
  },
  variants: {
    size: {
      xs: { base: "h-6 py-0" },
      sm: { base: "h-7 px-3 py-0", trailingIcon: "size-4" },
      md: {
        ...comboboxPopupSize,
        base: "h-8 gap-1.5 px-3 py-0",
        leadingIcon: "size-4",
        trailingIcon: "size-4",
        input: "h-8",
      },
      lg: { base: "h-9 px-4 py-0", trailingIcon: "size-4" },
      xl: { base: "h-10 py-0" },
    },
  },
  compoundVariants: [
    { size: ["xs", "sm", "lg", "xl"], class: { item: "pr-8" } },
    { size: ["sm", "md", "lg"], class: { base: "gap-1.5 pe-3", trailing: "static pe-0" } },
    {
      variant: "outline",
      class:
        "border-border bg-background ring-0 hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:bg-transparent dark:hover:bg-input/30 dark:disabled:bg-transparent dark:aria-expanded:not-hover:bg-transparent",
    },
    // shadcn/ui draws the focus and error rings outside the button, Nuxt UI inside it.
    {
      color: ["primary", "neutral", "error"],
      variant: "outline",
      class:
        "outline-none focus-visible:ring-3 focus-visible:outline-none focus-visible:[--tw-ring-inset:initial]",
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
        "focus-visible:border-destructive focus-visible:ring-destructive/20 dark:focus-visible:border-destructive/50 dark:focus-visible:ring-destructive/40",
    },
    { variant: "outline", highlight: true, class: "ring" },
    {
      color: "error",
      variant: "outline",
      highlight: true,
      class:
        "border-destructive ring-3 ring-destructive/20 [--tw-ring-inset:initial]! dark:border-destructive/50 dark:ring-destructive/40",
    },
  ],
  ...propDefaults,
} satisfies SkinConfig["selectMenu"];
