import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "separator",
  parts: {
    line: { reference: '[data-slot="separator"]', skinned: '[data-slot="border"]' },
  },
});
