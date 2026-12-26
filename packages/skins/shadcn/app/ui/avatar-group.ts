import type { SkinConfig } from "../../types";

export const avatarGroup = {
  slots: {
    // Nuxt UI renders the avatars last to first, which stacks the first one on top. shadcn/ui
    // stacks the last one on top. `order` also sets the paint order, and unlike a z-index it
    // lets a badge stay above the next avatar.
    root: "group/avatar-group flex supports-[order:sibling-index()]:flex-row supports-[order:sibling-index()]:justify-start",
    // An icon at the end of the group is shadcn/ui's AvatarGroupCount, which has no border.
    base: "order-[calc(-1*sibling-index())] first:has-data-[slot=icon]:after:hidden",
  },
  variants: {
    size: {
      xs: { base: "-me-2 ring-2" },
      sm: { base: "-me-2 ring-2" },
      md: { base: "-me-2 ring-2" },
      lg: { base: "-me-2 ring-2" },
      xl: { base: "-me-2 ring-2" },
      "2xl": { base: "-me-2 ring-2" },
      "3xl": { base: "-me-2 ring-2" },
    },
  },
} satisfies SkinConfig["avatarGroup"];
