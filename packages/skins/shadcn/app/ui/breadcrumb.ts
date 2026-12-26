import type { SkinConfig } from "../../types";

export const breadcrumb = {
  slots: {
    list: "flex-wrap gap-1.5 text-sm wrap-break-word text-muted-foreground sm:gap-2.5",
    // In shadcn/ui a ghost button inside takes the colour of the list.
    item: "inline-flex items-center gap-1.5 [&_button.text-default:not(:hover,[aria-expanded=true])]:text-inherit",
    // Without a style of its own, shadcn/ui's link shows the browser's focus outline.
    link: "rounded-none focus-visible:outline-offset-1 [--tw-outline-style:auto]",
    // An icon on its own stands for shadcn/ui's ellipsis, which is wider than its icon.
    linkLeadingIcon: "size-4 only:mx-0.5",
    separatorIcon: "size-3.5 text-muted-foreground",
  },
  variants: {
    active: {
      true: { link: "font-normal" },
      false: { link: "font-normal text-muted-foreground" },
    },
    color: {
      primary: { link: "outline-ring/50 focus-visible:outline-1" },
      neutral: { link: "outline-ring/50 focus-visible:outline-1" },
    },
  },
  compoundVariants: [
    { disabled: false, active: false, to: true, class: { link: "hover:text-foreground" } },
    { color: ["primary", "neutral"], active: true, class: { link: "text-foreground" } },
  ],
} satisfies SkinConfig["breadcrumb"];
