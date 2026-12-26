import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "badge",
  parts: {
    root: { reference: '[data-slot="badge"]', skinned: '[data-slot="base"]' },
    icon: { reference: '[data-slot="badge"] svg', skinned: '[data-slot="base"] .iconify' },
  },
  interactive: ["root"],
});
