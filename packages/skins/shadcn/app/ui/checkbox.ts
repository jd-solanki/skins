import type { SkinConfig } from "../../types";

export const checkbox = {
  slots: {
    root: "items-center has-data-[slot=description]:items-start has-data-[slot=description]:*:data-[slot=container]:mt-px",
    base: "peer relative flex shrink-0 items-center justify-center overflow-visible rounded-[5px] border border-transparent bg-input/90 ring-0 [&]:[--tw-ring-inset:initial] transition-shadow outline-none after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-0 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 aria-invalid:data-[state=checked]:bg-primary dark:aria-invalid:data-[state=checked]:border-destructive/50",
    indicator: "grid place-content-center text-primary-foreground transition-none",
    wrapper: "flex flex-col gap-1",
    label: "w-full leading-snug select-none not-last:w-fit",
    description: "text-left leading-normal font-normal",
  },
  variants: {
    // The fill sits on the box itself, so it reaches under the border.
    color: {
      primary: {
        base: "data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=indeterminate]:bg-primary focus-visible:data-[state=checked]:border-ring",
        indicator: "bg-transparent",
      },
      secondary: {
        base: "data-[state=checked]:bg-secondary data-[state=indeterminate]:bg-secondary",
        indicator: "bg-transparent",
      },
      success: {
        base: "data-[state=checked]:bg-success data-[state=indeterminate]:bg-success",
        indicator: "bg-transparent",
      },
      info: {
        base: "data-[state=checked]:bg-info data-[state=indeterminate]:bg-info",
        indicator: "bg-transparent",
      },
      warning: {
        base: "data-[state=checked]:bg-warning data-[state=indeterminate]:bg-warning",
        indicator: "bg-transparent",
      },
      error: {
        base: "data-[state=checked]:bg-error data-[state=indeterminate]:bg-error",
        indicator: "bg-transparent",
      },
      neutral: {
        base: "data-[state=checked]:bg-inverted data-[state=indeterminate]:bg-inverted",
        indicator: "bg-transparent",
      },
    },
    variant: {
      card: {
        root: "rounded-2xl font-medium select-none",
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
      md: { container: "h-auto" },
    },
    disabled: {
      true: { root: "opacity-100", label: "opacity-50" },
    },
  },
  compoundVariants: [
    {
      variant: "list",
      indicator: ["start", "end"],
      class: { base: "focus-visible:outline-0 focus-visible:ring-ring/30" },
    },
    {
      variant: "card",
      class: {
        root: "has-focus-visible:ring-3 has-focus-visible:ring-ring/50 has-focus-visible:outline-0 not-has-disabled:has-focus-visible:border-ring",
      },
    },
    {
      variant: "card",
      color: "primary",
      class: {
        base: "focus-visible:data-[state=checked]:border-primary",
        root: "has-data-[state=checked]:border-border has-data-[state=checked]:bg-input/30 hover:not-has-disabled:not-has-aria-disabled:not-has-focus-visible:not-has-data-[state=checked]:border-border hover:not-has-disabled:not-has-aria-disabled:not-has-focus-visible:not-has-data-[state=checked]:bg-input/40 not-has-disabled:has-data-[state=checked]:hover:bg-input/40",
      },
    },
    { variant: "card", size: "md", class: { root: "p-4 text-sm leading-snug" } },
    { color: "error", highlight: true, class: { label: "text-destructive" } },
    { highlight: true, class: { base: "ring" } },
  ],
} satisfies SkinConfig["checkbox"];
