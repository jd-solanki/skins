import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "field",
  parts: {
    root: {
      reference: '[data-slot="field"]',
      skinned: '[data-slot="root"][data-orientation]',
    },
    label: { reference: '[data-slot="field-label"]', skinned: 'label[data-slot="label"]' },
    description: {
      reference: '[data-slot="field-description"]',
      skinned: '[data-slot="description"], [data-slot="help"]',
    },
    error: { reference: '[data-slot="field-error"]', skinned: '[data-slot="error"]' },
    control: {
      reference: '[data-slot="input"], [data-slot="textarea"], [data-slot="switch"]',
      skinned: '[data-slot="base"]',
    },
  },
  interactive: ["label", "control"],
});
