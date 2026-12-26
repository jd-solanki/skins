import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "card",
  parts: {
    root: { reference: '[data-slot="card"]', skinned: '[data-slot="root"]' },
    // The skinned image has a header around it, which the reference does not draw.
    header: {
      reference: '[data-slot="card-header"]',
      skinned: '[data-slot="header"]:not(:has(> img))',
    },
    title: { reference: '[data-slot="card-title"]', skinned: '[data-slot="title"]' },
    description: {
      reference: '[data-slot="card-description"]',
      skinned: '[data-slot="description"]',
    },
    content: { reference: '[data-slot="card-content"]', skinned: '[data-slot="body"]' },
    footer: { reference: '[data-slot="card-footer"]', skinned: '[data-slot="footer"]' },
    image: { reference: '[data-slot="card"] img', skinned: '[data-slot="root"] img' },
    button: { reference: '[data-slot="button"]', skinned: '[data-slot="base"]' },
  },
});
