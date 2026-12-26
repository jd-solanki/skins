import type { SkinConfig } from "../../types";

export const switchTheme = {
  slots: {
    root: "items-center has-data-[slot=description]:items-start",
    base: "peer relative rounded-2xl transition-all outline-none after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-0 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-[state=unchecked]:bg-input/90 aria-invalid:data-[state=checked]:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-50",
    thumb:
      "rounded-2xl bg-background shadow-sm not-dark:bg-clip-padding dark:data-[state=checked]:bg-primary-foreground dark:data-[state=unchecked]:bg-foreground",
    wrapper: "flex w-full flex-col gap-1 ms-3",
    label: "w-full leading-snug select-none not-last:w-fit",
    description: "text-left leading-normal font-normal",
  },
  variants: {
    color: {
      primary: {
        base: "data-[state=checked]:border-primary focus-visible:data-[state=checked]:border-ring",
      },
    },
    // shadcn/ui's thumb keeps its width while pressed.
    size: {
      sm: {
        base: "h-4 w-6",
        container: "h-auto",
        thumb:
          "size-3 group-active/switch:w-3 data-[state=checked]:translate-x-2 data-[state=checked]:group-active/switch:translate-x-2 data-[state=checked]:rtl:-translate-x-2 data-[state=checked]:rtl:group-active/switch:-translate-x-2",
        wrapper: "text-sm",
      },
      md: {
        base: "h-5 w-8",
        container: "h-auto",
        thumb:
          "size-4 group-active/switch:w-4 data-[state=checked]:translate-x-3 data-[state=checked]:group-active/switch:translate-x-3 data-[state=checked]:rtl:-translate-x-3 data-[state=checked]:rtl:group-active/switch:-translate-x-3",
      },
    },
    disabled: {
      true: { root: "opacity-100", label: "opacity-50" },
    },
  },
  compoundVariants: [{ color: "error", highlight: true, class: { label: "text-destructive" } }],
} satisfies SkinConfig["switch"];
