import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "card",
  parts: {
    root: {
      reference: '[data-slot="card"]',
      skinned: '[data-slot="root"]:has(> :is([data-slot="header"], [data-slot="body"]))',
    },
    // The skinned image has a header around it, which the reference does not draw.
    header: {
      reference: '[data-slot="card-header"]',
      skinned: '[data-slot="header"]:not(:has(> img))',
    },
    // An action shares the title slot, so there the title is the text beside it.
    title: {
      reference: '[data-slot="card-title"]',
      skinned:
        '[data-slot="title"]:not(:has(> [data-slot="base"])), [data-slot="title"] > span:first-child, [data-slot="body"] p.font-medium',
    },
    description: {
      reference: '[data-slot="card-description"]',
      skinned: '[data-slot="description"], [data-slot="body"] p.text-sm',
    },
    content: { reference: '[data-slot="card-content"]', skinned: '[data-slot="body"]' },
    footer: { reference: '[data-slot="card-footer"]', skinned: '[data-slot="footer"]' },
    image: { reference: '[data-slot="card"] img', skinned: '[data-slot="root"] img' },
    button: { reference: '[data-slot="button"]', skinned: 'button[data-slot="base"]' },
    badge: { reference: '[data-slot="badge"]', skinned: 'span[data-slot="base"]' },
    label: { reference: '[data-slot="label"]', skinned: "form label" },
    input: { reference: '[data-slot="input"]', skinned: 'input[data-slot="base"]' },
    link: { reference: "form a", skinned: "form a" },
    toggle: { reference: '[data-slot="toggle-group-item"]', skinned: '[data-slot="item"]' },
    listIcon: { reference: "li svg", skinned: "li .iconify" },
  },
  states: ["20px", "24px", "32px"].map((spacing) => ({
    name: `spacing ${spacing}`,
    examples: ["Spacing"],
    enter: ({ example }) => example.getByText(spacing).click(),
  })),
  gaps: [
    {
      examples: ["Image"],
      parts: ["header", "content"],
      properties: ["count"],
      reason:
        "Not visible by itself: Card has no place for an image above its header, so the image takes the header slot. That slot replaces the title and description, which move to the body.",
    },
  ],
});
