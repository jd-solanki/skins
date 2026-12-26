import type { SkinConfig } from "../../types";

/*
 * shadcn/ui's Alert Dialog is a modal with `role: "alertdialog"` in its `content` prop. Only that
 * modal is the `alert-dialog` container, so every class with that name leaves other modals alone.
 * Nuxt UI has no `size`: the width of the modal picks between shadcn/ui's two layouts. Under
 * `sm` both are equally wide, so a small footer stacks there instead of splitting. An avatar
 * in the `actions` slot is shadcn/ui's AlertDialogMedia.
 */
export const modal = {
  slots: {
    content:
      "gap-6 divide-y-0 bg-popover p-6 text-sm text-popover-foreground outline-none [&[role=alertdialog]]:@container/alert-dialog [&[role=alertdialog]]:text-base [&[role=alertdialog]]:max-sm:max-w-xs",
    // Without a title, or with one for screen readers only, the header holds nothing but the absolute
    // close button, and must not take a gap.
    header: [
      "min-h-auto p-0 sm:px-0 has-[>[data-slot=close]:only-child]:contents has-[>.sr-only]:contents",
      "@max-xs/alert-dialog:flex-col @xs/alert-dialog:items-start @xs/alert-dialog:gap-6",
      "@min-[0px]/alert-dialog:*:data-[slot=root]:order-first @min-[0px]/alert-dialog:*:data-[slot=root]:mb-2 @min-[0px]/alert-dialog:*:data-[slot=root]:size-16 @min-[0px]/alert-dialog:*:data-[slot=root]:after:hidden @min-[0px]/alert-dialog:*:data-[slot=root]:[--muted-foreground:var(--popover-foreground)] @min-[0px]/alert-dialog:*:data-[slot=root]:*:data-[slot=icon]:size-8",
    ],
    // Fills the header, unless an `actions` slot follows, which would end up under the close button.
    wrapper:
      "flex flex-col gap-1.5 last:flex-1 has-[+[data-slot=close]]:flex-1 @max-xs/alert-dialog:w-full @max-xs/alert-dialog:items-center @max-xs/alert-dialog:text-center @xs/alert-dialog:flex-1 @xs/alert-dialog:items-start",
    // The body scrolls, so it clips. Its padding leaves room for focus rings and negative margins.
    body: "-mx-6 -my-1 px-6 py-1 sm:px-6 sm:py-1",
    footer:
      "flex-col-reverse items-stretch gap-2 p-0 sm:flex-row sm:justify-end sm:px-0 @max-xs/alert-dialog:sm:grid @max-xs/alert-dialog:sm:grid-cols-2",
    title:
      "text-base leading-none font-medium @min-[0px]/alert-dialog:text-lg @min-[0px]/alert-dialog:leading-(--text-lg--line-height)",
    // The browser draws the focus outline of a link. Nuxt UI resets its offset.
    description:
      "mt-0 text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground *:[a]:focus-visible:outline-offset-1 @min-[0px]/alert-dialog:text-balance @min-[0px]/alert-dialog:md:text-pretty",
    close: "top-4 end-4 size-7 bg-(--secondary)",
  },
  variants: {
    transition: {
      true: {
        overlay:
          "data-[state=open]:animate-[fade-in_100ms_var(--ease-out)] data-[state=closed]:animate-[fade-out_100ms_var(--ease-out)]",
        content:
          "data-[state=open]:animate-[scale-in_100ms_var(--ease-out)] data-[state=closed]:animate-[scale-out_100ms_var(--ease-out)]",
      },
    },
    overlay: {
      true: { overlay: "bg-black/30 supports-backdrop-filter:backdrop-blur-sm" },
    },
    fullscreen: {
      false: {
        content:
          "w-full max-w-[calc(100%-2rem)] rounded-[min(var(--radius-4xl),24px)] shadow-xl ring-1 ring-foreground/5 sm:max-w-md dark:ring-foreground/10",
      },
    },
  },
  compoundVariants: [
    // shadcn/ui's CommandDialog: a modal whose `content` slot holds only a command palette.
    {
      fullscreen: false,
      class: {
        content:
          "has-[>[data-slot=root]>[role=listbox]]:top-1/3 has-[>[data-slot=root]>[role=listbox]]:translate-y-0 has-[>[data-slot=root]>[role=listbox]]:gap-0 has-[>[data-slot=root]>[role=listbox]]:rounded-3xl has-[>[data-slot=root]>[role=listbox]]:p-0",
      },
    },
    // The scrollable overlay already pads the modal away from the screen edges.
    { scrollable: true, fullscreen: false, class: { content: "max-w-full sm:max-w-md" } },
  ],
} satisfies SkinConfig["modal"];
