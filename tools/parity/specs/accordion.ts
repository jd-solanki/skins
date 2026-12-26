import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "accordion",
  parts: {
    root: { reference: '[data-slot="accordion"]', skinned: '[data-example] [data-slot="root"]' },
    item: { reference: '[data-slot="accordion-item"]', skinned: '[data-slot="item"]' },
    trigger: { reference: '[data-slot="accordion-trigger"]', skinned: '[data-slot="trigger"]' },
    icon: {
      reference: '[data-slot="accordion-trigger-icon"]',
      skinned: '[data-slot="trailingIcon"]',
    },
    content: { reference: '[data-slot="accordion-content"]', skinned: '[data-slot="content"]' },
    body: { reference: '[data-slot="accordion-content"] > div', skinned: '[data-slot="body"]' },
    paragraph: {
      reference: '[data-slot="accordion-content"] p',
      skinned: '[data-slot="body"] p',
    },
    link: { reference: '[data-slot="accordion-content"] a', skinned: '[data-slot="body"] a' },
  },
  interactive: ["trigger", "link"],
  states: [
    {
      name: "second-opened",
      examples: ["Basic", "Multiple", "Borders"],
      enter: ({ example }) => example.getByRole("button").nth(1).click(),
    },
    {
      name: "first-toggled",
      examples: ["Basic", "Multiple", "Borders", "Disabled", "Long Label", "Rich Content"],
      enter: ({ example }) => example.getByRole("button").first().click(),
    },
  ],
});
