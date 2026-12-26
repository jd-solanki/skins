import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "button-group",
  parts: {
    button: {
      reference: '[data-slot="button"]',
      skinned: 'button[data-slot="base"]:not([role="combobox"])',
    },
    icon: { reference: '[data-slot="button"] svg', skinned: '[data-slot="leadingIcon"]' },
    separator: {
      reference: '[data-slot="button-group-separator"]',
      skinned: '[data-slot="border"]',
    },
    input: { reference: '[data-slot="input"]', skinned: 'input[data-slot="base"]' },
    text: { reference: '[data-slot="button-group-text"]', skinned: 'span[data-slot="base"]' },
    select: { reference: '[data-slot="select-trigger"]', skinned: '[role="combobox"]' },
  },
  interactive: ["button", "input", "select"],
  gaps: [
    {
      examples: ["Size", "Vertical"],
      parts: ["screenshot"],
      reason:
        "Two or three pixels in the middle of each plus icon are shaded differently: Iconify joins lucide's two strokes into one path, and Nuxt UI draws that as a mask. The app config cannot change the icon's drawing.",
    },
  ],
});
