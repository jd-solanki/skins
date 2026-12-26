import type { SkinConfig } from "../../types";

/*
 * shadcn/ui's Message (the row) and Bubble (the coloured box) are one component in Nuxt UI.
 * Bubble's default, muted, tinted, outline, ghost and destructive are primary solid, neutral soft,
 * primary soft, neutral outline, neutral naked and error soft.
 * A message with `as="button"` or `as="a"` is shadcn/ui's Bubble with a button or a link inside.
 */
export const chatMessage = {
  slots: {
    root: "text-sm [button,a]:w-fit [button,a]:max-w-[80%] [button,a]:text-start [button,a]:outline-none",
    header:
      "mb-2.5 max-w-full min-w-0 items-center px-3 text-xs font-medium text-muted-foreground has-data-[slot=files]:px-0",
    body: "flex w-full flex-col gap-2.5",
    leading:
      "min-h-0 w-fit shrink-0 self-end rounded-full has-data-[slot=leadingAvatar]:bg-muted has-data-[slot=image]:not-has-data-[slot=base]:overflow-hidden",
    leadingAvatar: "text-sm",
    content:
      "max-w-[80%] border border-transparent text-sm leading-relaxed text-wrap group-focus-visible/message:border-ring group-focus-visible/message:ring-3 group-focus-visible/message:ring-ring/30 group-[:is(a,button)]/message:max-w-full group-[:is(a,button)]/message:transition-colors",
    // The token turns the default buttons grey and leaves a coloured one alone.
    actions:
      "static max-w-full min-w-0 px-3 text-xs font-medium text-muted-foreground [--ui-text:var(--ui-text-muted)] [@media(hover:hover)]:opacity-100",
  },
  variants: {
    side: {
      right: {
        root: "[button,a]:ms-auto",
        header: "ms-auto w-fit",
        container: "ms-0 max-w-full flex-row-reverse justify-start",
        body: "items-end",
        actions: "justify-end",
      },
    },
    compact: {
      false: { container: "gap-2 pb-0", leading: "min-w-8" },
    },
  },
  compoundVariants: [
    { actions: true, class: { leading: "-translate-y-8" } },
    { compact: true, actions: true, class: { container: "pb-3" } },
    {
      variant: ["solid", "outline", "soft", "subtle"],
      class: { content: "w-fit", leading: "mt-0" },
    },
    {
      variant: ["solid", "outline", "soft", "subtle"],
      compact: false,
      class: { content: "min-h-0 rounded-3xl px-3 py-2.5" },
    },
    {
      variant: "naked",
      class: {
        root: "[button,a]:max-w-full",
        header: "px-0",
        content:
          "max-w-full group-[:is(a,button):hover]/message:bg-muted dark:group-[:is(a,button):hover]/message:bg-muted/50",
        actions: "px-0",
      },
    },
    // shadcn/ui's header is in the column beside the avatar, Nuxt UI's is above both.
    {
      side: "left",
      compact: false,
      class: { header: "[&:has(+[data-slot=container]>[data-slot=leading])]:ms-10" },
    },
    {
      side: "right",
      compact: false,
      class: { header: "[&:has(+[data-slot=container]>[data-slot=leading])]:me-10" },
    },
    {
      color: "primary",
      variant: "solid",
      class: { content: "group-[:is(a,button):hover]/message:bg-primary/80" },
    },
    {
      color: "primary",
      variant: "soft",
      class: {
        content:
          "bg-[oklch(from_var(--ui-primary)_0.93_calc(c*0.4)_h)] text-foreground dark:bg-[oklch(from_var(--ui-primary)_0.3_calc(c*0.4)_h)] group-[:is(a,button):hover]/message:bg-[oklch(from_var(--ui-primary)_0.88_calc(c*0.5)_h)] dark:group-[:is(a,button):hover]/message:bg-[oklch(from_var(--ui-primary)_0.35_calc(c*0.5)_h)]",
      },
    },
    {
      color: "error",
      variant: "soft",
      class: {
        content:
          "bg-destructive/10 text-destructive dark:bg-destructive/20 group-[:is(a,button):hover]/message:bg-destructive/20 dark:group-[:is(a,button):hover]/message:bg-destructive/30",
      },
    },
    {
      color: "neutral",
      variant: "outline",
      class: {
        content:
          "border-border bg-background ring-0 group-[:is(a,button):hover]/message:bg-muted dark:group-[:is(a,button):hover]/message:bg-input/30",
      },
    },
    {
      color: "neutral",
      variant: "soft",
      class: {
        content:
          "bg-muted group-[:is(a,button):hover]/message:bg-[color-mix(in_oklch,var(--muted),var(--foreground)_5%)]",
      },
    },
  ],
} satisfies SkinConfig["chatMessage"];
