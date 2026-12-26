import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "toggle",
  parts: {
    root: { reference: '[data-slot="toggle"]', skinned: '[data-slot="base"]' },
    icon: { reference: '[data-slot="toggle"] svg', skinned: '[data-slot="leadingIcon"]' },
  },
  interactive: ["root"],
});
