import type { SkinConfig } from "../../types";

export const formField = {
  slots: {
    // Nuxt UI has no data-invalid or data-disabled on the field. It sets aria-invalid, true or
    // false, on the control it labels, which also tells that control from the buttons around it.
    root: "group/field w-full has-[[data-slot=error],[aria-invalid=true]]:text-destructive [&_:is(input,textarea)[aria-invalid=true]]:text-inherit",
    wrapper: "flex flex-col gap-3",
    // The label of a radio or checkbox group is shadcn/ui's legend, which an error leaves alone.
    label:
      "flex w-fit items-center gap-2 text-inherit select-none group-has-[fieldset]/field:flex-none group-has-[fieldset]/field:leading-5 group-has-[fieldset]/field:text-foreground group-has-[[aria-invalid]:disabled]/field:opacity-50",
    description:
      "text-left leading-normal font-normal text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
    help: "mt-3 text-left leading-normal font-normal text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
    error: "mt-3 font-normal text-destructive",
    hint: "text-muted-foreground",
  },
  variants: {
    size: {
      // shadcn/ui sizes the texts, not the field, so what the app puts inside keeps its own size.
      md: {
        root: "text-base",
        label: "text-sm leading-snug",
        description: "text-sm leading-normal",
        help: "text-sm leading-normal",
        error: "text-sm",
        hint: "text-sm",
      },
    },
    required: {
      true: { label: "after:ms-0" },
    },
    orientation: {
      vertical: {
        label: "group-not-has-[fieldset]/field:only:flex-auto",
        description: "-mt-1",
        // shadcn/ui stacks a field with gaps, so a margin on the control adds to its distance.
        container: "mt-3 flow-root *:w-full",
      },
      horizontal: {
        root: "place-items-center gap-3 has-[>[data-slot=wrapper]>[data-slot=description]]:place-items-start",
        // With a description the wrapper is shadcn/ui's FieldContent, without one its FieldLabel.
        wrapper: "flex-auto gap-1 has-[>[data-slot=description]]:flex-1",
        container:
          "group-not-has-[[data-slot=description]]/field:has-[>[data-slot=root]>input[data-slot=base]]:w-full",
        label: "group-not-has-[[data-slot=description]]/field:flex-auto",
      },
    },
  },
} satisfies SkinConfig["formField"];
