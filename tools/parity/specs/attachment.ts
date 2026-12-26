import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "attachment",
  parts: {
    root: { reference: '[data-slot="attachment"]', skinned: '[data-example] [data-slot="root"]' },
    media: { reference: '[data-slot="attachment-media"]', skinned: '[data-slot="leading"]' },
    mediaIcon: {
      reference: '[data-slot="attachment-media"] svg',
      skinned: '[data-slot="leading"] > [data-slot="leadingIcon"]',
    },
    image: { reference: '[data-slot="attachment-media"] img', skinned: '[data-slot="image"]' },
    title: { reference: '[data-slot="attachment-title"]', skinned: '[data-slot="name"]' },
    description: {
      reference: '[data-slot="attachment-description"]',
      skinned: '[data-slot="description"]',
    },
    action: { reference: '[data-slot="attachment-action"]', skinned: '[data-slot="remove"]' },
    actionIcon: {
      reference: '[data-slot="attachment-action"] svg',
      skinned: '[data-slot="remove"] .iconify',
    },
  },
  interactive: ["action"],
  // shadcn/ui lays an invisible link over the card, and Nuxt UI makes the card the link, so the
  // link itself is no part to compare. What it does to the card is.
  states: [
    {
      name: "link hovered",
      examples: ["Link"],
      enter: ({ example }) => example.getByRole("link").hover(),
    },
    {
      name: "link focused",
      examples: ["Link"],
      enter: async ({ page, example }) => {
        await page.keyboard.press("Shift");
        await example.getByRole("link").focus();
      },
    },
  ],
});
