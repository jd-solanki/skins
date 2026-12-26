import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "pagination",
  parts: {
    root: { reference: '[data-slot="pagination"]', skinned: '[data-slot="root"]' },
    list: { reference: '[data-slot="pagination-content"]', skinned: '[data-slot="list"]' },
    link: { reference: '[data-slot="pagination-link"]', skinned: '[data-slot="list"] a' },
    icon: {
      reference: '[data-slot="pagination-link"] svg',
      skinned: '[data-slot="list"] a .iconify',
    },
    ellipsis: { reference: '[data-slot="pagination-ellipsis"]', skinned: '[data-slot="ellipsis"]' },
    ellipsisIcon: {
      reference: '[data-slot="pagination-ellipsis"] svg',
      skinned: '[data-slot="ellipsis"] .iconify',
    },
  },
  interactive: ["link"],
});
