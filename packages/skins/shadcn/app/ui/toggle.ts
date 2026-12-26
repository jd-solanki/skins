import type { SkinConfig } from "../../types";

/**
 * Nuxt UI draws a toggle with its Button and tells the toggle's own config nothing about the
 * variant or size. The skin reads both from classes the Button always carries: `ring-inset` marks
 * an outline, `text-default` a neutral button without a fill, `h-7` or `size-7` a small one.
 *
 * shadcn/ui's outline toggle takes `--input` where its outline button takes `--border`, and has no
 * background. Setting the tokens keeps the button's focus and error borders in charge.
 */
export const toggleBase =
  "w-auto min-w-8 gap-1 bg-clip-border px-2.5 ps-2.5 pe-2.5 [--background:transparent] [--border:var(--input)] active:not-aria-[haspopup]:translate-y-0 not-[.ring-inset]:border-0 [&.text-default]:aria-pressed:bg-muted [&.text-default]:not-aria-pressed:disabled:bg-transparent dark:[&.text-default]:hover:bg-muted [&:is(.h-6,.size-6)]:min-w-6 [&:is(.h-7,.size-7)]:min-w-7 [&:is(.h-9,.size-9)]:min-w-9 [&:is(.h-10,.size-10)]:min-w-10 [&:not(.text-default)]:aria-pressed:bg-[linear-gradient(color-mix(in_oklab,currentColor_15%,transparent)_0_0)]";

/**
 * A pressed toggle keeps its variant and colour, as in shadcn/ui: Nuxt UI's Button falls back to
 * them when the active ones are empty. Spread, because Nuxt UI reads the default of any prop from
 * `defaultVariants` but its types only know variants.
 */
export const pressedKeepsItsLook = {
  defaultVariants: { activeColor: "", activeVariant: "" },
};

export const toggle = {
  base: toggleBase,
  ...pressedKeepsItsLook,
} satisfies SkinConfig["toggle"];
