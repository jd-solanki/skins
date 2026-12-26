import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "radio-group",
  parts: {
    // The dot is a pseudo-element in Nuxt UI, so only the screenshots compare it.
    control: { reference: '[data-slot="radio-group-item"]', skinned: '[data-slot="base"]' },
    label: {
      reference: '[data-slot="field-label"]:not(:has(> [data-slot="field"]))',
      skinned: '[data-slot="label"]',
    },
    description: {
      reference: '[data-slot="field-description"]',
      skinned: '[data-slot="description"]',
    },
    legend: { reference: '[data-slot="field-legend"]', skinned: '[data-slot="legend"]' },
    card: {
      reference: '[data-slot="field-label"]:has(> [data-slot="field"])',
      skinned: 'label[data-slot="item"]',
    },
  },
  interactive: ["control", "card"],
  states: [
    {
      name: "another picked",
      examples: ["Default", "Choice Card", "Invalid"],
      enter: ({ example }) => example.getByRole("radio").last().click(),
    },
  ],
  gaps: [
    {
      examples: ["Disabled", "Disabled Item"],
      states: ["focus"],
      parts: ["example"],
      properties: ["state"],
      reason:
        "Base UI renders a disabled radio as a span with tabindex=-1, which a script can focus. Reka UI renders a disabled button, which nothing can focus. Neither is in the tab order, so keyboard users never see the difference.",
    },
  ],
});
