import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "button",
  parts: {
    root: { reference: '[data-slot="button"]', skinned: '[data-slot="base"]' },
    icon: { reference: '[data-slot="button"] svg', skinned: '[data-slot="base"] .iconify' },
  },
  interactive: ["root"],
});
