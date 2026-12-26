import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "login-03",
  parts: {
    page: {
      reference: "[data-example] > div",
      skinned: "[data-example] > div",
    },
    brand: {
      reference: "a:has(svg)",
      skinned: "a:has(.iconify)",
    },
    logo: {
      reference: "a > div:has(svg)",
      skinned: "a > div:has(.iconify)",
    },
    logoIcon: {
      reference: "a svg",
      skinned: "a .iconify",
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
    buttonIcon: {
      reference: '[data-slot="button"] svg',
      skinned: 'button[data-slot="base"] svg',
    },
    separator: {
      reference: '[data-slot="field-separator-content"]',
      skinned: '[role="separator"] [data-slot="label"], [role="none"] [data-slot="label"]',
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
      examples: ["login-03"],
      enter: async ({ example }) => {
        await example.locator('input[type="email"]').fill("m@example.com");
        await example.locator('input[type="password"]').fill("secret");
      },
    },
  ],
  pixelsOnly: [
    {
      parts: ["separator"],
      properties: ["x", "width", "background"],
      reason:
        "shadcn/ui draws one line behind the text and hides its middle with a padded background. Nuxt UI draws a line on each side of the text, with a margin between them.",
    },
  ],
  beyondAppConfig: [
    "Nuxt UI resets the browser's outline offset of every link. The theme CSS restores it for plain links, which are not a component.",
  ],
});
