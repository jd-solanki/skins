/**
 * shadcn/ui's Input Group for the outline Input and Textarea. Nuxt UI lays its leading and
 * trailing slots over the control, so their width has to be known. Here the root is the field,
 * and the slots sit beside a bare control, whatever their width.
 */
export const group =
  "group/input-group rounded-2xl border border-transparent bg-input/50 transition-[color,box-shadow] duration-200 has-[>[data-slot=base]:focus-visible]:border-ring has-[>[data-slot=base]:focus-visible]:ring-3 has-[>[data-slot=base]:focus-visible]:ring-ring/30 has-[>[data-slot=base][aria-invalid=true]]:border-destructive has-[>[data-slot=base][aria-invalid=true]]:ring-3 has-[>[data-slot=base][aria-invalid=true]]:ring-destructive/20 dark:has-[>[data-slot=base][aria-invalid=true]]:ring-destructive/40";

export const invalidGroup =
  "border-destructive ring-3 ring-destructive/20 has-[>[data-slot=base]:focus-visible]:border-destructive has-[>[data-slot=base]:focus-visible]:ring-destructive/20 dark:ring-destructive/40 dark:has-[>[data-slot=base]:focus-visible]:ring-destructive/40";

export const control =
  "flex-1 rounded-none border-0 bg-transparent ring-0 focus-visible:ring-0 aria-invalid:ring-0 dark:bg-transparent dark:focus-visible:ring-0 dark:aria-invalid:ring-0";

// h-6 and size-6 are the skin's xs button, which looks different inside a group. A ghost or
// outline button has no text colour of its own in shadcn/ui, so it takes the one of the slot.
// `:where` lets a colour the app sets on the button win.
export const addon =
  "relative inset-auto h-auto shrink-0 cursor-text items-center justify-center gap-2 py-1.5 text-sm font-medium text-muted-foreground select-none group-has-[>[data-slot=base]:disabled]/input-group:opacity-50 **:[kbd]:rounded-2xl **:[kbd]:bg-muted-foreground/10 **:[kbd]:px-1.5 [&>button.h-6]:rounded-xl [&>button.h-6]:px-1.5 [&>button.h-6]:text-sm [&>button.h-6_[data-slot$=Icon]]:size-3.5 [&>button.h-8]:gap-2 [&>button.h-8]:px-3 [&>button.size-6]:rounded-xl [&>button.size-6_.iconify]:size-4 [&>:where(button[class*='hover:bg-muted']:not(:hover,[aria-expanded=true]))]:text-inherit [&>.iconify:not([class*='size-'])]:size-4";

/**
 * A field that may grow in height (`h-auto`) stacks its slots above and below the control. Nuxt UI
 * has no prop for that, and shadcn/ui's docs put the same class on such an Input Group.
 */
export const rows = {
  root: "[&.h-auto]:flex-col",
  control: "group-[.h-auto]/input-group:my-0",
  addon:
    "group-[.h-auto]/input-group:my-0 group-[.h-auto]/input-group:w-full group-[.h-auto]/input-group:justify-start group-[.h-auto]/input-group:px-2.5",
};
