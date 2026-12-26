import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "textarea",
  parts: {
    root: { reference: '[data-slot="textarea"]', skinned: 'textarea[data-slot="base"]' },
    label: { reference: '[data-slot="field-label"]', skinned: 'label[data-slot="label"]' },
    description: {
      reference: '[data-slot="field-description"]',
      skinned: '[data-slot="description"], [data-slot="help"]',
    },
    button: { reference: '[data-slot="button"]', skinned: 'button[data-slot="base"]' },
  },
  interactive: ["root"],
  states: [
    {
      name: "typed",
      examples: ["Demo", "Invalid", "Width"],
      enter: ({ example }) => example.locator("textarea").first().fill("Hello\nworld"),
    },
  ],
});
