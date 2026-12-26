import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "switch",
  parts: {
    track: { reference: '[data-slot="switch"]', skinned: '[data-slot="base"]' },
    thumb: { reference: '[data-slot="switch-thumb"]', skinned: '[data-slot="thumb"]' },
    label: {
      reference: '[data-slot="field-label"], [data-slot="label"]',
      skinned: '[data-slot="label"]',
    },
    description: {
      reference: '[data-slot="field-description"]',
      skinned: '[data-slot="description"]',
    },
  },
  interactive: ["track"],
  states: [
    {
      name: "toggled",
      examples: ["Demo", "Invalid", "Size", "Invalid Checked"],
      enter: ({ example }) => example.getByRole("switch").first().click(),
    },
  ],
  gaps: [
    {
      examples: ["Demo"],
      parts: ["label"],
      properties: ["x", "y", "width", "height", "textX", "lineHeight"],
      reason:
        "This example uses shadcn/ui's Label, with a line height of 1, and sets it 8px from the switch by hand. Every other one uses its FieldLabel, with a line height of 1.375, 12px away. Nuxt UI's Switch has one label for both, and the skin matches the FieldLabel.",
    },
    {
      examples: ["Disabled", "Disabled Checked"],
      states: ["focus"],
      parts: ["example"],
      properties: ["state"],
      reason:
        "Base UI renders a disabled switch as a span with tabindex=-1, which a script can focus. Reka UI renders a disabled button, which nothing can focus. Neither is in the tab order, so keyboard users never see the difference.",
    },
  ],
});
