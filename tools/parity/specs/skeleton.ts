import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "skeleton",
  parts: {
    root: { reference: '[data-slot="skeleton"]', skinned: '[data-example] [aria-busy="true"]' },
  },
});
