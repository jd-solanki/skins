import type { SkinConfig } from "../../types";
import { addon, control, group, invalidGroup } from "./input-group";

export const textarea = {
  slots: {
    root: "flex w-full",
    base: "flex field-sizing-content min-h-16 resize-none rounded-2xl border border-transparent transition-[color,box-shadow] duration-200 placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
  },
  variants: {
    size: {
      md: { base: "px-2.5 py-2", leadingIcon: "size-4", trailingIcon: "size-4" },
      lg: { leadingIcon: "size-4", trailingIcon: "size-4" },
      xl: { leadingIcon: "size-5", trailingIcon: "size-5" },
    },
  },
  compoundVariants: [
    { variant: "outline", class: "bg-input/50 ring-0" },
    // shadcn/ui draws the focus and error rings outside the field, Nuxt UI inside it.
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
        "focus-visible:border-destructive focus-visible:ring-destructive/20 dark:focus-visible:border-destructive/50 dark:focus-visible:ring-destructive/40",
    },
    {
      color: "error",
      highlight: true,
      class:
        "border-destructive ring-3 ring-destructive/20 [--tw-ring-inset:initial]! dark:border-destructive/50 dark:ring-destructive/40",
    },
    // As in shadcn/ui, content takes a row above or below the text. An icon stays beside it.
    {
      color: ["primary", "neutral", "error"],
      variant: "outline",
      leading: true,
      class: {
        root: [group, "flex-wrap"],
        base: [control, "ps-2.5 py-2"],
        leading: [
          addon,
          "order-first w-full justify-start px-2.5 pt-2 [&.border-b]:pb-2 has-[>[data-slot^=leading]]:w-auto has-[>[data-slot^=leading]]:py-1.5 has-[>[data-slot^=leading]]:ps-2 has-[>[data-slot^=leading]]:pe-0",
        ],
      },
    },
    {
      color: ["primary", "neutral", "error"],
      variant: "outline",
      trailing: true,
      class: {
        root: [group, "flex-wrap"],
        base: [control, "pe-2.5 py-2"],
        trailing: [
          addon,
          "order-last w-full justify-start px-2.5 pb-2 [&.border-t]:pt-2 has-[>[data-slot^=trailing]]:w-auto has-[>[data-slot^=trailing]]:py-1.5 has-[>[data-slot^=trailing]]:ps-0 has-[>[data-slot^=trailing]]:pe-2",
        ],
      },
    },
    {
      color: "error",
      highlight: true,
      variant: "outline",
      leading: true,
      class: { root: invalidGroup },
    },
    {
      color: "error",
      highlight: true,
      variant: "outline",
      trailing: true,
      class: { root: invalidGroup },
    },
  ],
} satisfies SkinConfig["textarea"];
