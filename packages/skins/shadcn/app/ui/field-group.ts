import type { SkinConfig } from "../../types";

// A nested group is the only child that has an orientation but no slot name.
export const fieldGroup = {
  base: "flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 has-[>[data-orientation]:not([data-slot])]:gap-2 [&>[data-slot=root]:has(>input)]:flex-1 [&>span[data-slot=base]]:h-auto [&>span[data-slot=base]]:gap-2 [&>span[data-slot=base]]:px-2.5 [&>span[data-slot=base]]:text-sm [&>span[data-slot=base].border-border]:bg-muted [&>[data-slot=root]>[data-slot=border]]:bg-input",
  variants: {
    orientation: {
      // shadcn/ui drops the second border where two children meet. Nuxt UI overlaps them, which
      // paints a see-through border twice. An input keeps its border on the field inside it.
      horizontal:
        "space-x-0 *:not-first:border-s-0 [&>[data-slot=root]:has(>[data-slot=border])]:my-px [&>[data-slot=root]:not(:first-child)>input]:border-s-0",
      vertical:
        "space-y-0 *:not-first:border-t-0 [&>[data-slot=root]:has(>[data-slot=border])]:mx-px [&>[data-slot=root]:has(>[data-slot=border])]:w-auto [&>[data-slot=root]:not(:first-child)>input]:border-t-0",
    },
  },
} satisfies SkinConfig["fieldGroup"];
