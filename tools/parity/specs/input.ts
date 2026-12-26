import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "input",
  parts: {
    root: {
      reference: '[data-slot="input"], [data-slot="input-group-control"]',
      skinned: 'input[data-slot="base"]',
    },
    label: { reference: '[data-slot="field-label"]', skinned: 'label[data-slot="label"]' },
    description: { reference: '[data-slot="field-description"]', skinned: '[data-slot="help"]' },
    button: {
      reference: '[data-slot="button"]',
      skinned: 'button[data-slot="base"]:not([role="combobox"])',
    },
    badge: { reference: '[data-slot="badge"]', skinned: 'span[data-slot="base"]' },
    select: { reference: '[data-slot="select-trigger"]', skinned: '[role="combobox"]' },
  },
  interactive: ["root"],
  states: [
    {
      name: "typed",
      examples: ["Demo", "Basic", "Invalid", "Input Group", "Width"],
      enter: ({ example }) => example.locator("input").first().fill("Hello world"),
    },
  ],
  gaps: [
    {
      examples: ["Required"],
      parts: ["label"],
      properties: ["textWidth"],
      reason:
        "Nuxt UI draws the star of a required field as a pseudo-element, whose text the tool cannot measure. The screenshots match.",
    },
  ],
});
