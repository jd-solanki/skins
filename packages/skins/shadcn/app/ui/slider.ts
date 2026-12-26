import type { SkinConfig } from "../../types";

// shadcn/ui's `focus-visible:ring-4` never matches, as Base UI focuses an input inside the thumb: its
// slider shows no keyboard focus. The skin leaves the class out to look the same. Add it back to
// the thumb to give keyboard users a focus ring.
export const slider = {
  slots: {
    /* Reka UI measures the range along the whole track, while the thumb travels half its width
     * short of each end. The track's transparent border is that half, so the range ends under
     * the thumb's centre. `clip-path` rounds the track, as `overflow` would clip at the border. */
    track:
      "overflow-visible rounded-2xl border-transparent bg-input/90 select-none [clip-path:inset(0_round_var(--radius-2xl))]",
    // Reka UI writes the start edge first. A range from the very start fills that border too.
    range:
      "rounded-none select-none [&[style^='left:0%'],&[style^='left:_0%']]:-ml-(--thumb-inset) [&[style^='right:0%'],&[style^='right:_0%']]:-mr-(--thumb-inset) [&[style^='bottom:0%'],&[style^='bottom:_0%']]:-mb-(--thumb-inset) [&[style^='top:0%'],&[style^='top:_0%']]:-mt-(--thumb-inset)",
    thumb:
      "block shrink-0 rounded-2xl bg-white shadow-md ring-1 transition-[color,box-shadow] duration-200 select-none not-dark:bg-clip-padding hover:ring-4 hover:ring-ring/30 focus-visible:outline-0",
  },
  variants: {
    color: {
      primary: { thumb: "ring-black/10" },
    },
    size: {
      xs: { root: "[--thumb-inset:--spacing(1.5)]" },
      sm: { root: "[--thumb-inset:--spacing(1.75)]" },
      md: { root: "[--thumb-inset:--spacing(2)]" },
      lg: { root: "[--thumb-inset:--spacing(2.25)]" },
      xl: { root: "[--thumb-inset:--spacing(2.5)]" },
    },
    orientation: {
      horizontal: { track: "border-x-(length:--thumb-inset)" },
      vertical: { root: "min-h-40", track: "border-y-(length:--thumb-inset)" },
    },
    disabled: {
      true: { root: "opacity-50" },
    },
  },
  compoundVariants: [
    { orientation: "horizontal", size: "md", class: { track: "h-1" } },
    { orientation: "vertical", size: "md", class: { track: "w-1" } },
  ],
} satisfies SkinConfig["slider"];
