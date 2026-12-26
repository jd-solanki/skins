import type { SkinConfig } from "../../types";
import { addon, control, group, invalidGroup, rows } from "./input-group";

export const input = {
  slots: {
    root: "flex w-full",
    base: "min-w-0 rounded-2xl border border-transparent transition-[color,box-shadow] duration-200 file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
  },
  variants: {
    type: {
      file: "file:me-1 file:text-foreground",
    },
    size: {
      xs: { base: "h-6 px-2 py-0" },
      sm: { base: "h-7 px-2.5 py-0", leadingIcon: "size-4", trailingIcon: "size-4" },
      md: {
        base: "h-8 px-2.5 py-1 text-base md:text-sm",
        leadingIcon: "size-4",
        trailingIcon: "size-4",
      },
      lg: { base: "h-9 px-3 py-1", leadingIcon: "size-4", trailingIcon: "size-4" },
      xl: { base: "h-10 px-3 py-1", leadingIcon: "size-5", trailingIcon: "size-5" },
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
    {
      color: ["primary", "neutral", "error"],
      variant: "outline",
      leading: true,
      class: {
        root: [group, rows.root],
        base: [
          control,
          "-my-px ps-1.5",
          rows.control,
          "group-[.h-auto]/input-group:ps-2.5 group-[.h-auto]/input-group:pb-3",
        ],
        leading: [
          addon,
          "order-first -my-2 ps-2 has-[>button]:ms-[-0.3rem] has-[>kbd]:ms-[-0.15rem]",
          rows.addon,
          "group-[.h-auto]/input-group:pt-2",
        ],
      },
    },
    {
      color: ["primary", "neutral", "error"],
      variant: "outline",
      trailing: true,
      class: {
        root: [group, rows.root],
        base: [
          control,
          "-my-px pe-1.5",
          rows.control,
          "group-[.h-auto]/input-group:pe-2.5 group-[.h-auto]/input-group:pt-3",
        ],
        trailing: [
          addon,
          "order-last -my-2 pe-2 has-[>button]:me-[-0.3rem] has-[>kbd]:me-[-0.15rem]",
          rows.addon,
          "group-[.h-auto]/input-group:pb-2",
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
    {
      color: ["primary", "neutral", "error"],
      variant: "outline",
      fieldGroup: "horizontal",
      class: {
        root: "not-only:first:rounded-e-none not-only:last:rounded-s-none not-last:not-first:rounded-none",
      },
    },
    {
      color: ["primary", "neutral", "error"],
      variant: "outline",
      fieldGroup: "vertical",
      class: {
        root: "not-only:first:rounded-b-none not-only:last:rounded-t-none not-last:not-first:rounded-none",
      },
    },
  ],
} satisfies SkinConfig["input"];
