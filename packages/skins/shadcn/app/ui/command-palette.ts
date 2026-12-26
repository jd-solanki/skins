import type { SkinConfig } from "../../types";

export const commandPalette = {
  slots: {
    root: "size-full divide-y-0 overflow-hidden rounded-3xl bg-popover p-1 text-popover-foreground",
    // Nuxt UI lays the icon and the close button over the input, shadcn/ui puts them beside it.
    input:
      "m-1 mb-0 w-auto rounded-2xl border border-transparent bg-input/50 *:data-[slot=leading]:static *:data-[slot=leading]:order-first *:data-[slot=leading]:ps-2 *:data-[slot=leading]:text-muted-foreground *:data-[slot=trailing]:static *:data-[slot=trailing]:pe-1 *:[input]:rounded-none *:[input]:border-0 *:[input]:px-1.5 *:[input]:py-0 *:[input]:placeholder:text-current/50 [&>[data-slot=leading]>[data-slot=leadingIcon]]:text-current [&>[data-slot=leading]>[data-slot=leadingIcon]]:opacity-50",
    viewport: "max-h-72 [scrollbar-width:none]",
    // The line between two groups gets the space shadcn/ui gives its separator. As in shadcn/ui,
    // the line and its space go away while the field holds a search.
    group:
      "not-first:pt-2 not-last:pb-2 in-[:has(>[data-slot=input]>input:not(:placeholder-shown))]:not-first:pt-1 in-[:has(>[data-slot=input]>input:not(:placeholder-shown))]:not-last:pb-1",
    empty: "text-current",
    label: "font-medium text-muted-foreground",
    item: "min-h-7 cursor-default items-center rounded-xl outline-hidden before:hidden in-[[role=dialog]]:rounded-2xl data-disabled:pointer-events-none data-disabled:opacity-50",
    itemLabel: "overflow-visible whitespace-normal text-current",
    // Nuxt UI marks the letters that match the search, shadcn/ui does not.
    itemLabelBase: "text-current [&>mark]:bg-transparent [&>mark]:text-current",
    // shadcn/ui writes a shortcut as one string. `contents` drops the box around each key.
    itemTrailingKbds:
      "inline lg:inline text-xs tracking-widest text-muted-foreground group-data-highlighted:text-foreground *:contents *:text-[length:inherit] *:font-normal *:text-inherit",
  },
  variants: {
    virtualize: {
      false: {
        viewport:
          "divide-border/50 in-[:has(>[data-slot=input]>input:not(:placeholder-shown))]:divide-y-0",
      },
    },
    size: {
      md: {
        input: "h-8 [&>input]:h-5",
        label: "px-2 py-1.5 text-xs",
        item: "gap-2 px-2 py-1.5 text-sm",
        itemLeadingIcon: "size-4",
        itemTrailingIcon: "size-4",
        itemTrailingHighlightedIcon: "size-4",
      },
    },
    active: {
      true: { item: "bg-muted text-foreground", itemLeadingIcon: "text-current" },
      false: {
        item: "text-foreground transition-none data-highlighted:not-data-disabled:bg-muted data-highlighted:not-data-disabled:text-foreground",
        itemLeadingIcon:
          "text-current transition-none group-data-highlighted:not-group-data-disabled:text-foreground",
      },
    },
  },
} satisfies SkinConfig["commandPalette"];
