import type { SkinConfig } from "../../types";

export const tabs = {
  slots: {
    root: "group/tabs items-stretch gap-2",
    list: "inline-flex w-fit justify-center p-[3px] text-muted-foreground",
    trigger:
      "h-[calc(100%-1px)] min-w-auto flex-1 rounded-2xl border border-transparent! whitespace-nowrap transition-all disabled:pointer-events-none disabled:opacity-50 data-[state=inactive]:text-foreground/60 hover:data-[state=inactive]:not-disabled:text-foreground dark:data-[state=inactive]:text-muted-foreground dark:hover:data-[state=inactive]:not-disabled:text-foreground",
    leadingIcon: "pointer-events-none",
    content: "flex-1 rounded-none text-sm outline-none focus-visible:outline-none",
  },
  variants: {
    variant: {
      pill: { list: "rounded-2xl bg-muted", indicator: "rounded-2xl" },
      link: { list: "gap-1 rounded-none bg-transparent" },
    },
    orientation: {
      horizontal: { list: "w-fit items-center" },
      vertical: { list: "h-fit p-1", trigger: "w-full justify-start" },
    },
    size: {
      md: { trigger: "gap-1.5 px-1.5 py-0.5 text-sm", leadingIcon: "size-4" },
    },
  },
  compoundVariants: [
    {
      variant: ["pill", "link"],
      class: {
        trigger:
          "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring",
      },
    },
    { orientation: "horizontal", size: "md", class: { list: "h-8" } },
    { orientation: "horizontal", variant: "pill", class: { indicator: "inset-y-[3px]" } },
    { orientation: "horizontal", variant: "link", class: { list: "mb-0 border-b-0" } },
    { orientation: "vertical", size: "md", class: { trigger: "px-3 py-0.5" } },
    { orientation: "vertical", variant: "pill", class: { trigger: "justify-start" } },
    { orientation: "vertical", variant: "link", class: { list: "ms-0 border-s-0" } },
    // shadcn/ui paints the active tab itself, where Nuxt UI slides an indicator behind it.
    // Nuxt UI's own pseudo-element stands in for the indicator until the page is hydrated, so
    // it has to go as well: `before` on a pill, `after` on a link.
    {
      color: ["primary", "neutral"],
      variant: "pill",
      class: {
        indicator: "hidden",
        trigger:
          "before:hidden data-[state=active]:bg-background data-[state=active]:text-foreground dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 dark:data-[state=active]:text-foreground",
      },
    },
    {
      color: ["primary", "neutral"],
      variant: "link",
      class: {
        indicator: "hidden",
        trigger:
          "after:hidden data-[state=active]:text-foreground before:absolute before:bg-foreground before:opacity-0 before:transition-opacity data-[state=active]:before:opacity-100",
      },
    },
    {
      color: ["primary", "neutral"],
      variant: "link",
      orientation: "horizontal",
      class: { trigger: "before:inset-x-0 before:bottom-[-5px] before:h-0.5" },
    },
    {
      color: ["primary", "neutral"],
      variant: "link",
      orientation: "vertical",
      class: { trigger: "before:inset-y-0 before:-right-1 before:w-0.5" },
    },
  ],
} satisfies SkinConfig["tabs"];
