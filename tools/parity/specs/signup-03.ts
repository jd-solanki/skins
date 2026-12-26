import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "signup-03",
  parts: {
    main: { reference: "[data-example] > div", skinned: "[data-example] > div" },
    logo: { reference: ".rounded-md:has(> svg)", skinned: ".rounded-md:has(> .iconify)" },
    logoIcon: { reference: ".rounded-md > svg", skinned: ".rounded-md > .iconify" },
    card: {
      reference: '[data-slot="card"]',
      skinned: '[data-slot="root"]:has(> [data-slot="body"])',
    },
    title: { reference: '[data-slot="card-title"]', skinned: '[data-slot="title"]' },
    subtitle: { reference: '[data-slot="card-description"]', skinned: '[data-slot="description"]' },
    form: { reference: "form", skinned: "form" },
    label: { reference: '[data-slot="field-label"]', skinned: 'label[data-slot="label"]' },
    input: { reference: '[data-slot="input"]', skinned: 'input[data-slot="base"]' },
    description: {
      reference: '[data-slot="field-description"]',
      skinned: '[data-slot="help"], p.leading-normal',
    },
    link: { reference: "p a", skinned: "p a" },
    button: { reference: '[data-slot="button"]', skinned: 'button[data-slot="base"]' },
  },
  interactive: ["input", "button"],
  states: [
    {
      name: "filled",
      examples: ["signup-03"],
      enter: async ({ example }) => {
        for (const input of await example.locator("input").all()) await input.fill("m@example.com");
      },
    },
  ],
});
