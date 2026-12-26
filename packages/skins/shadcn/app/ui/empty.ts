import type { SkinConfig } from "../../types";

export const empty = {
  slots: {
    root: "w-full flex-1 rounded-3xl p-12 text-center text-balance sm:p-12 lg:p-12",
    // Avatars in the leading slot keep the distance of shadcn/ui's EmptyMedia.
    header: "[&>[data-slot=root]:first-child]:mb-2",
    // Nuxt UI draws the icon as an avatar, and shadcn/ui as a rounded square.
    avatar:
      "has-data-[slot=icon]:rounded-xl has-data-[slot=icon]:bg-muted has-data-[slot=icon]:after:hidden *:data-[slot=icon]:text-foreground",
    title: "text-balance tracking-tight",
    description:
      "text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary [&>a]:focus-visible:outline-offset-1",
    body: "w-full min-w-0 text-sm text-balance",
    footer:
      "text-sm/relaxed text-muted-foreground [&_a:not([data-slot])]:underline [&_a:not([data-slot])]:underline-offset-4 [&_a:not([data-slot])]:hover:text-primary [&_a:not([data-slot])]:focus-visible:outline-offset-1",
  },
  variants: {
    size: {
      md: {
        avatar: "size-12 has-data-[slot=icon]:size-10 *:data-[slot=icon]:size-5",
        title: "text-lg",
        description: "text-sm/relaxed",
      },
      lg: { title: "text-lg" },
      xl: { title: "text-xl" },
    },
    variant: {
      outline: { root: "border border-dashed bg-transparent ring-0" },
      soft: { root: "bg-muted/30", description: "text-muted-foreground" },
    },
    loading: {
      true: { avatar: "*:data-[slot=icon]:size-4" },
    },
  },
  defaultVariants: {
    // shadcn/ui draws no box unless asked to.
    variant: "naked",
  },
} satisfies SkinConfig["empty"];
