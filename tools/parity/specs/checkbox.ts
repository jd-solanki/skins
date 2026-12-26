import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "checkbox",
  parts: {
    control: { reference: '[data-slot="checkbox"]', skinned: 'button[data-slot="base"]' },
    icon: {
      reference: '[data-slot="checkbox-indicator"] svg',
      skinned: '[data-slot="indicator"] .iconify',
    },
    label: {
      reference: '[data-slot="field-label"]:not(:has(> [data-slot="field"])), [data-slot="label"]',
      skinned: '[data-slot="wrapper"] > [data-slot="label"]',
    },
    legend: {
      reference: '[data-slot="field-legend"]',
      skinned: '[data-slot="labelWrapper"] > [data-slot="label"]',
    },
    row: {
      reference: '[data-slot="table-row"]',
      skinned: 'table[data-slot="base"] tr:not([data-slot="separator"])',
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
      examples: ["Demo", "Invalid State", "Table", "Invalid Checked"],
      enter: ({ example }) => example.getByRole("checkbox").first().click(),
    },
  ],
  gaps: [
    {
      examples: ["Demo"],
      parts: ["label"],
      properties: ["width", "height", "lineHeight"],
      reason:
        "The first row uses shadcn/ui's Label, with a line height of 1, and every other row its FieldLabel, with 1.375. Nuxt UI's Checkbox has one label for both, and the skin matches the FieldLabel.",
    },
    {
      examples: ["Demo"],
      parts: ["control", "icon", "label", "description", "card"],
      properties: ["y", "textY"],
      reason:
        "The taller label makes the first row 3.25px taller, which moves everything under it.",
    },
    {
      examples: ["Demo", "Disabled", "Disabled Checked"],
      states: ["focus"],
      parts: ["example"],
      properties: ["state"],
      reason:
        "Base UI renders a disabled checkbox as a span with tabindex=-1, which a script can focus. Reka UI renders a disabled button, which nothing can focus. Neither is in the tab order, so keyboard users never see the difference.",
    },
  ],
});
