import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "checkbox",
  parts: {
    control: { reference: '[data-slot="checkbox"]', skinned: '[data-slot="base"]' },
    icon: {
      reference: '[data-slot="checkbox-indicator"] svg',
      skinned: '[data-slot="indicator"] .iconify',
    },
    label: {
      reference: '[data-slot="field-label"]:not(:has(> [data-slot="field"]))',
      skinned: '[data-slot="label"]',
    },
    description: {
      reference: '[data-slot="field-description"]',
      skinned: '[data-slot="description"]',
    },
    card: {
      reference: '[data-slot="field-label"]:has(> [data-slot="field"])',
      skinned: 'label[data-slot="root"]',
    },
  },
  interactive: ["control", "card"],
  states: [
    {
      name: "toggled",
      examples: ["Default", "Checked", "With Label", "Invalid"],
      enter: ({ example }) => example.getByRole("checkbox").first().click(),
    },
  ],
  gaps: [
    {
      examples: ["Disabled"],
      states: ["focus"],
      parts: ["example"],
      properties: ["state"],
      reason:
        "Base UI renders a disabled checkbox as a span with tabindex=-1, which a script can focus. Reka UI renders a disabled button, which nothing can focus. Neither is in the tab order, so keyboard users never see the difference.",
    },
  ],
});
