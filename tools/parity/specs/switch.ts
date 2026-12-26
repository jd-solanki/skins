import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "switch",
  parts: {
    track: { reference: '[data-slot="switch"]', skinned: '[data-slot="base"]' },
    thumb: { reference: '[data-slot="switch-thumb"]', skinned: '[data-slot="thumb"]' },
    label: {
      reference: '[data-slot="field-label"]:not(:has(> [data-slot="field"]))',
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
      examples: ["Default", "Checked", "Size", "Invalid"],
      enter: ({ example }) => example.getByRole("switch").first().click(),
    },
  ],
  gaps: [
    {
      examples: ["Disabled"],
      states: ["focus"],
      parts: ["example"],
      properties: ["state"],
      reason:
        "Base UI renders a disabled switch as a span with tabindex=-1, which a script can focus. Reka UI renders a disabled button, which nothing can focus. Neither is in the tab order, so keyboard users never see the difference.",
    },
  ],
});
