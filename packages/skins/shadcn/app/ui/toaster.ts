import type { SkinConfig } from "../../types";

// Nuxt UI reads the default of any prop from `defaultVariants`, but its types only know variants.
// Spread, the extra keys pass the type check.
const propDefaults = {
  defaultVariants: {
    // shadcn/ui piles the toasts up, and spreads them while the pointer or the focus is on them.
    expand: false,
    max: 3,
    progress: false,
    // Already the default. The type check wants one variant next to the props.
    position: "bottom-right",
  },
};

export const toaster = {
  slots: {
    base: "will-change-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
  },
  compoundVariants: [
    {
      position: ["bottom-left", "bottom-center", "bottom-right"],
      class: {
        // Nuxt UI writes these variables as an inline style, which only `!important` overrides.
        // Spread out, its script counts 16px between the toasts, and shadcn/ui leaves 12px.
        base: "origin-bottom data-[collapsed=false]:[--translate:calc((var(--offset)-var(--before)*4)*-1px)]! data-[collapsed=true]:[--scale:calc(1-var(--before)*0.1)]! data-[collapsed=true]:[--translate:calc(var(--before)*(-0.75rem-0.1*var(--front-height)))]! data-[state=open]:animate-[toast-slide-in-from-bottom_500ms_cubic-bezier(0.22,1,0.36,1)]",
      },
    },
  ],
  ...propDefaults,
} satisfies SkinConfig["toaster"];
