import type { SkinConfig } from "../../types";

/*
 * shadcn/ui's AvatarBadge is Nuxt UI's Chip: a child with the `chip` prop, the next sibling when a
 * UChip wraps the avatar. An avatar inside a group has another slot name, so its neighbour is no chip.
 */
export const avatar = {
  slots: {
    root: "group/avatar relative flex after:absolute after:inset-0 after:rounded-full after:border after:border-border after:mix-blend-darken dark:after:mix-blend-lighten *:data-[slot=base]:z-10 *:data-[slot=base]:ring-2 [&[data-slot=root]+[data-slot=base]]:z-10 [&[data-slot=root]+[data-slot=base]]:ring-2",
    image: "aspect-square size-full rounded-full",
    fallback: "flex size-full items-center justify-center rounded-full font-normal",
  },
  variants: {
    color: {
      neutral: {
        root: "bg-muted has-data-[slot=fallback]:bg-transparent has-data-[slot=image]:bg-transparent",
        fallback: "bg-muted text-muted-foreground",
        icon: "text-muted-foreground",
      },
      // The tint of shadcn/ui's destructive media and button.
      error: { root: "dark:bg-error/20" },
    },
    size: {
      xs: {
        root: "text-base *:data-[slot=base]:size-2 *:data-[slot=base]:min-w-0 [&[data-slot=root]+[data-slot=base]]:size-2 [&[data-slot=root]+[data-slot=base]]:min-w-0 [&[data-slot=root]+[data-slot=base]>.iconify]:hidden",
        fallback: "text-xs",
        icon: "size-3",
      },
      md: {
        root: "text-base *:data-[slot=base]:size-2.5 [&[data-slot=root]+[data-slot=base]]:size-2.5 [&[data-slot=root]+[data-slot=base]>.iconify]:size-2",
        fallback: "text-sm",
        icon: "size-4",
      },
      lg: {
        root: "*:data-[slot=base]:size-2.5 [&[data-slot=root]+[data-slot=base]]:size-2.5 [&[data-slot=root]+[data-slot=base]>.iconify]:size-2",
        fallback: "text-sm",
      },
      xl: {
        root: "text-base *:data-[slot=base]:size-3 [&[data-slot=root]+[data-slot=base]]:size-3 [&[data-slot=root]+[data-slot=base]>.iconify]:size-2",
        fallback: "text-sm",
        icon: "size-5",
      },
      "2xl": { fallback: "text-base" },
      "3xl": { fallback: "text-base" },
    },
  },
} satisfies SkinConfig["avatar"];
