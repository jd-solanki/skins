import type { SkinConfig } from "../../types";

export const modal = {
  slots: {
    content: "gap-6 divide-y-0 bg-popover p-6 text-sm text-popover-foreground outline-none",
    // Without a title the header only holds the absolute close button, and must not take a gap.
    header: "min-h-0 p-0 sm:px-0 has-[>[data-slot=close]:only-child]:contents",
    // Fills the header, unless an `actions` slot follows, which would end up under the close button.
    wrapper: "flex flex-col gap-1.5 last:flex-1 has-[+[data-slot=close]]:flex-1",
    // The body scrolls, so it clips. Its padding leaves room for focus rings and negative margins.
    body: "-mx-6 -my-1 px-6 py-1 sm:px-6 sm:py-1",
    footer: "flex-col-reverse items-stretch gap-2 p-0 sm:flex-row sm:justify-end sm:px-0",
    title: "text-base leading-none font-medium",
    // The browser draws the focus outline of a link. Nuxt UI resets its offset.
    description:
      "mt-0 text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground *:[a]:focus-visible:outline-offset-1",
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
