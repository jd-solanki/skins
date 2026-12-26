import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "signup-02",
  parts: {
    main: { reference: "[data-example] > div", skinned: "[data-example] > div" },
    logo: { reference: ".rounded-md:has(> svg)", skinned: ".rounded-md:has(> .iconify)" },
    logoIcon: { reference: ".rounded-md > svg", skinned: ".rounded-md > .iconify" },
    heading: { reference: "h1", skinned: "h1" },
    subheading: { reference: "h1 + p", skinned: "h1 + p" },
    form: { reference: "form", skinned: "form" },
    label: { reference: '[data-slot="field-label"]', skinned: 'label[data-slot="label"]' },
    input: { reference: '[data-slot="input"]', skinned: 'input[data-slot="base"]' },
    description: {
      reference: '[data-slot="field-description"]',
      skinned: '[data-slot="help"], p.leading-normal',
    },
    link: { reference: "p a", skinned: "p a" },
    button: { reference: '[data-slot="button"]', skinned: 'button[data-slot="base"]' },
    brandIcon: { reference: '[data-slot="button"] svg', skinned: 'button[data-slot="base"] svg' },
    separatorLabel: {
      reference: '[data-slot="field-separator-content"]',
      skinned: '[data-slot="container"] > [data-slot="label"]',
    },
    image: { reference: "img", skinned: "img" },
  },
  interactive: ["input", "button"],
  states: [
    {
      name: "filled",
      examples: ["signup-02"],
      enter: async ({ example }) => {
        for (const input of await example.locator("input").all()) await input.fill("m@example.com");
      },
    },
  ],
  pixelsOnly: [
    {
      parts: ["separatorLabel"],
      properties: ["x", "width", "background"],
      reason:
        "shadcn/ui draws one line and covers it with the padded, filled label of the separator. Nuxt UI draws a line on each side of the label, so it needs no fill and its space is a margin.",
    },
  ],
});
