import type { SkinConfig } from "../../types";

// Nuxt UI reads the default of any prop from `defaultVariants`, but its types only know variants.
// Spread, the extra keys pass the type check, as long as one real variant is there too.
const propDefaults = {
  defaultVariants: {
    size: "md" as const,
    // shadcn/ui shows the weeks a month needs, Nuxt UI always six.
    fixedWeeks: false,
  },
};

export const calendar = {
  slots: {
    // `content` is Nuxt UI's popover and `body` its card: the calendar takes on their background.
    root: "group/calendar w-fit bg-background p-3 [--cell-radius:var(--radius-2xl)] in-data-[slot=body]:bg-transparent in-data-[slot=content]:bg-transparent",
    header: "gap-1 *:data-[slot=base]:size-(--cell-size)",
    // An app that puts Selects in the `heading` slot gets shadcn/ui's month and year dropdowns.
    heading:
      "flex items-center justify-center gap-1.5 [&_[role=combobox]]:h-auto [&_[role=combobox]]:gap-1 [&_[role=combobox]]:rounded-(--cell-radius) [&_[role=combobox]]:border-0 [&_[role=combobox]]:p-0 [&_[role=combobox]]:font-medium [&_[role=combobox]_.iconify]:size-3.5",
    headingLabel: "p-0 select-none",
    body: "gap-4 space-y-0 pt-4 sm:space-x-0",
    grid: "space-y-0",
    gridWeekDaysRow: "mb-0",
    headCell: "rounded-(--cell-radius) font-normal select-none",
    cellWeek:
      "mt-0 flex size-(--cell-size) items-center justify-center text-muted-foreground select-none",
    // shadcn/ui shows the ring on any focused day, Nuxt UI an outline on keyboard focus.
    cellTrigger:
      "text-sm outline-none focus:z-10 focus:ring-3 focus:ring-ring/50 focus-visible:outline-none focus-visible:ring-ring/30 active:translate-y-px data-disabled:pointer-events-none data-disabled:opacity-50 data-unavailable:opacity-50",
  },
  variants: {
    color: {
      primary: { headCell: "text-muted-foreground" },
      neutral: { headCell: "text-muted-foreground" },
    },
    size: {
      xs: { root: "[--cell-size:--spacing(6)]", cellTrigger: "text-xs" },
      sm: { root: "[--cell-size:--spacing(7)]", cellTrigger: "text-xs" },
      md: {
        root: "[--cell-size:--spacing(8)]",
        headCell: "text-[0.8rem]",
        cell: "text-[length:inherit]",
        cellWeek: "text-[0.8rem]",
      },
      lg: {
        root: "[--cell-size:--spacing(9)]",
        headingLabel: "text-sm",
        headCell: "text-[0.8rem]",
        cell: "text-[length:inherit]",
        cellWeek: "text-[0.8rem]",
      },
      xl: {
        root: "[--cell-size:--spacing(10)]",
        header: "[&_[data-slot=leadingIcon]]:size-4",
        headingLabel: "text-sm",
        headCell: "text-[0.8rem]",
        cell: "text-[length:inherit]",
        cellWeek: "text-[0.8rem]",
      },
    },
    view: {
      day: {
        // The days keep their size, also where the calendar does not fit.
        grid: "min-w-[calc(var(--cell-size)*7)]",
        gridRow: "mt-2 place-items-stretch",
        // The cell paints today and the band behind a range, the day inside it paints itself.
        // Days at either end of a week stay rounded, also in the middle of a range.
        cell: "aspect-square rounded-(--cell-radius) select-none has-aria-pressed:not-has-data-selection-start:not-has-data-selection-end:rounded-none has-data-disabled:text-muted-foreground has-data-disabled:opacity-50 has-data-outside-view:text-muted-foreground has-data-unavailable:text-muted-foreground last:*:data-selected:rounded-r-(--cell-radius)! [&:nth-child(1_of_[data-slot=cell])]:*:data-selected:rounded-l-(--cell-radius)! has-data-today:bg-muted has-data-today:has-data-selected:rounded-none has-data-selection-end:isolate has-data-selection-end:z-0 has-data-selection-end:rounded-r-(--cell-radius) has-data-selection-end:bg-muted has-data-selection-end:after:absolute has-data-selection-end:after:inset-y-0 has-data-selection-end:after:left-0 has-data-selection-end:after:w-4 has-data-selection-end:after:bg-muted has-data-selection-start:isolate has-data-selection-start:z-0 has-data-selection-start:rounded-l-(--cell-radius) has-data-selection-start:bg-muted has-data-selection-start:after:absolute has-data-selection-start:after:inset-y-0 has-data-selection-start:after:right-0 has-data-selection-start:after:w-4 has-data-selection-start:after:bg-muted",
        cellTrigger:
          "isolate z-10 m-0 flex-col gap-1 rounded-(--cell-radius) leading-none font-normal data-today:font-normal [&>span]:text-xs [&>span]:opacity-70",
      },
      month: { root: "min-w-[calc(var(--cell-size)*7+--spacing(6))]" },
      year: { root: "min-w-[calc(var(--cell-size)*7+--spacing(6))]" },
    },
  },
  compoundVariants: [
    // The days share the width when the header, with year controls, is wider than seven cells.
    { view: "day", class: { cellTrigger: "aspect-square h-auto w-full min-w-(--cell-size)" } },
    {
      color: ["primary", "neutral"],
      variant: "solid",
      class: {
        // Only a range marks its days as pressed. Between its ends they are muted, not primary.
        cellTrigger:
          "data-selected:bg-primary data-selected:text-primary-foreground data-today:not-data-selected:text-foreground data-highlighted:bg-muted hover:not-data-selected:bg-muted hover:not-data-selected:text-foreground aria-pressed:not-data-selection-start:not-data-selection-end:rounded-none aria-pressed:not-data-selection-start:not-data-selection-end:bg-muted aria-pressed:not-data-selection-start:not-data-selection-end:text-foreground dark:hover:bg-muted/50! dark:hover:text-foreground!",
      },
    },
  ],
  ...propDefaults,
} satisfies SkinConfig["calendar"];
