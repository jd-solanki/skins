import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "input-group",
  parts: {
    group: { reference: '[data-slot="input-group"]', skinned: '[data-slot="root"]' },
    control: {
      reference: '[data-slot="input-group-control"]',
      skinned: '[data-slot="root"] > [data-slot="base"]',
    },
    addon: {
      reference: '[data-slot="input-group-addon"]',
      skinned: '[data-slot="leading"], [data-slot="trailing"]',
    },
    icon: { reference: '[data-slot="input-group-addon"] svg', skinned: ".iconify" },
    button: { reference: '[data-slot="button"]', skinned: 'button[data-slot="base"]' },
  },
  interactive: ["control", "button"],
});
