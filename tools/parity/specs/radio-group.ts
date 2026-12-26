import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "radio-group",
  parts: {
    // The dot is a pseudo-element in Nuxt UI, so only the screenshots compare it.
    control: { reference: '[data-slot="radio-group-item"]', skinned: '[data-slot="base"]' },
    label: {
      reference: '[data-slot="field-label"]:not(:has(> [data-slot="field"])), [data-slot="label"]',
      skinned: '[data-slot="wrapper"] > [data-slot="label"]',
    },
    description: {
      reference: '[data-slot="field-description"]',
      skinned: '[data-slot="description"]',
    },
    legend: {
      reference: '[data-slot="field-legend"]',
      skinned: '[data-slot="legend"], [data-slot="labelWrapper"] > [data-slot="label"]',
    },
    card: {
      reference: '[data-slot="field-label"]:has(> [data-slot="field"])',
      skinned: 'label[data-slot="item"]',
    },
  },
  interactive: ["control", "card"],
  states: [
    {
      name: "another picked",
      examples: ["Demo", "Choice Card", "Invalid"],
      enter: ({ example }) => example.getByRole("radio").last().click(),
    },
  ],
  gaps: [
    {
      examples: ["Demo"],
      parts: ["control", "label"],
      properties: ["y", "width", "height", "textY", "lineHeight"],
      reason:
        "This example uses shadcn/ui's Label, with a line height of 1, and every other one its FieldLabel, with 1.375. Nuxt UI's RadioGroup has one label for both, and the skin matches the FieldLabel, so each row is 3.25px taller.",
    },
    {
      examples: ["Disabled", "Disabled Group"],
      states: ["focus"],
      parts: ["example"],
      properties: ["state"],
      reason:
        "Base UI renders a disabled radio as a span with tabindex=-1, which a script can focus. Reka UI renders a disabled button, which nothing can focus. Neither is in the tab order, so keyboard users never see the difference.",
    },
  ],
});
