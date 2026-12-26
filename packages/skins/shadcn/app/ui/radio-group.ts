import type { SkinConfig } from "../../types";

// shadcn/ui's `disabled:opacity-50` never matches, as Base UI renders a radio as a span: only the
// label of a disabled radio fades. The skin leaves the class out to look the same.
export const radioGroup = {
  slots: {
    legend: "mb-3",
    item: "items-center has-data-[slot=description]:items-start has-data-[slot=description]:*:data-[slot=container]:mt-px",
    base: "group/radio-group-item peer relative flex aspect-square shrink-0 overflow-visible rounded-2xl border border-transparent bg-input/90 ring-0 [&]:[--tw-ring-inset:initial] outline-none after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-0 disabled:cursor-not-allowed",
    indicator: "after:bg-primary-foreground",
    wrapper: "flex flex-col gap-1",
    label: "w-full leading-snug select-none not-last:w-fit",
    description: "text-left leading-normal font-normal",
  },
  variants: {
    // The fill sits on the radio itself, so it reaches under the border.
    color: {
      primary: {
        base: "data-[state=checked]:bg-primary",
        indicator: "bg-transparent",
      },
      secondary: {
        base: "data-[state=checked]:bg-secondary",
        indicator: "bg-transparent",
      },
      success: {
        base: "data-[state=checked]:bg-success",
        indicator: "bg-transparent",
      },
      info: {
        base: "data-[state=checked]:bg-info",
        indicator: "bg-transparent",
      },
      warning: {
        base: "data-[state=checked]:bg-warning",
        indicator: "bg-transparent",
      },
      error: {
        base: "data-[state=checked]:bg-error",
        indicator: "bg-transparent",
      },
      neutral: {
        base: "data-[state=checked]:bg-inverted",
        indicator: "bg-transparent",
      },
    },
    variant: {
      card: {
        item: "rounded-2xl font-medium select-none",
        label: "leading-5",
      },
    },
    indicator: {
      start: { wrapper: "ms-3" },
      end: { wrapper: "me-3" },
      // Out of the layout again, which the `relative` above undoes.
      hidden: { base: "absolute" },
    },
    size: {
      md: {
        fieldset: "gap-y-3",
        container: "h-auto",
        indicator: "after:size-2 dark:after:size-2.5",
      },
    },
    disabled: {
      true: { item: "opacity-100", label: "opacity-50" },
    },
  },
  compoundVariants: [
    {
      variant: "list",
      indicator: ["start", "end"],
      class: { base: "focus-visible:outline-0 focus-visible:ring-ring/30" },
    },
    {
      variant: ["card", "table"],
      class: {
        item: "has-focus-visible:ring-3 has-focus-visible:ring-ring/50 has-focus-visible:outline-0 not-has-disabled:has-focus-visible:border-ring",
      },
    },
    {
      variant: "card",
      color: "primary",
      class: {
        item: "has-data-[state=checked]:border-border has-data-[state=checked]:bg-input/30 hover:not-has-disabled:not-has-aria-disabled:not-has-focus-visible:not-has-data-[state=checked]:border-border hover:not-has-disabled:not-has-aria-disabled:not-has-focus-visible:not-has-data-[state=checked]:bg-input/40 not-has-disabled:has-data-[state=checked]:hover:bg-input/40",
      },
    },
    { variant: "card", size: "md", class: { item: "p-4 leading-snug" } },
    { highlight: true, class: { base: "ring" } },
    // Nuxt UI marks the fieldset invalid, never a radio, so `aria-invalid:` has nothing to match.
    {
      color: "error",
      highlight: true,
      class: {
        base: "border-destructive ring-3 ring-destructive/20 data-[state=checked]:bg-primary focus-visible:border-destructive focus-visible:ring-destructive/20 dark:border-destructive/50 dark:ring-destructive/40 dark:focus-visible:border-destructive/50 dark:focus-visible:ring-destructive/40",
        label: "text-destructive",
      },
    },
  ],
} satisfies SkinConfig["radioGroup"];
