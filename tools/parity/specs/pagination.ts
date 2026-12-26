import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "pagination",
  parts: {
    root: {
      reference: '[data-slot="pagination"]',
      skinned: '[data-slot="root"]:has(> [data-slot="list"])',
    },
    label: { reference: '[data-slot="field-label"]', skinned: '[data-slot="label"]:is(label)' },
    select: { reference: '[role="combobox"]', skinned: '[role="combobox"]' },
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
  gaps: [
    {
      examples: ["Demo"],
      parts: ["ellipsis", "ellipsisIcon"],
      properties: ["count"],
      reason:
        "Nuxt UI's Pagination works out its page links from a total, and shows an ellipsis only between two of them. The docs write each link by hand, with an ellipsis that no last page follows.",
    },
    {
      examples: ["Demo"],
      parts: ["root", "list", "link", "icon"],
      properties: ["x", "width", "textX", "textWidth"],
      reason: "The links move half the width of that missing ellipsis, because the row is centred.",
    },
    {
      examples: ["Demo"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason: "The missing ellipsis and the links that move for it.",
    },
  ],
});
