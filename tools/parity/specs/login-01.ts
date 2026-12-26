import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "login-01",
  parts: {
    page: {
      reference: "[data-example] > div",
      skinned: "[data-example] > div",
    },
    card: {
      reference: '[data-slot="card"]',
      skinned: '[data-slot="root"]:has(> [data-slot="body"])',
    },
    title: {
      reference: '[data-slot="card-title"]',
      skinned: '[data-slot="title"]',
    },
    description: {
      reference: '[data-slot="card-description"]',
      skinned: '[data-slot="header"] > [data-slot="description"]',
    },
    content: {
      reference: '[data-slot="card-content"]',
      skinned: '[data-slot="body"]',
    },
    label: {
      reference: '[data-slot="field-label"]',
      skinned: 'label[data-slot="label"]',
    },
    input: {
      reference: '[data-slot="input"]',
      skinned: 'input[data-slot="base"]',
    },
    link: {
      reference: "a:not(:has(svg))",
      skinned: "a:not(:has(.iconify))",
    },
    button: {
      reference: '[data-slot="button"]',
      skinned: 'button[data-slot="base"]',
    },
    text: {
      reference: '[data-slot="field-description"]',
      skinned: "form p.leading-normal, form + p, [data-slot='root'] + p",
    },
  },
  interactive: ["link", "button"],
  states: [
    {
      name: "filled",
      examples: ["login-01"],
      enter: async ({ example }) => {
        await example.locator('input[type="email"]').fill("m@example.com");
        await example.locator('input[type="password"]').fill("secret");
      },
    },
  ],
  beyondAppConfig: [
    "Nuxt UI resets the browser's outline offset of every link. The theme CSS restores it for plain links, which are not a component.",
  ],
});
