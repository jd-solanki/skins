import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "toggle-group",
  parts: {
    root: { reference: '[data-slot="toggle-group"]', skinned: '[data-slot="root"]' },
    item: { reference: '[data-slot="toggle-group-item"]', skinned: '[data-slot="item"]' },
    icon: {
      reference: '[data-slot="toggle-group-item"] svg',
      skinned: '[data-slot="leadingIcon"]',
    },
  },
  interactive: ["item"],
});
