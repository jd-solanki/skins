import { defineParity, type StateContext } from "../src/spec.ts";

/** How many triggers each example has. */
const triggerCounts = { Default: 1, Sides: 4, Alignments: 3, "With Avatar": 1 };

const content = { reference: '[data-slot="hover-card-content"]', skinned: '[data-slot="content"]' };

const states = Object.entries(triggerCounts).flatMap(([name, count]) =>
  Array.from({ length: count }, (_, index) => [
    {
      name: `hover trigger ${index}`,
      examples: [name],
      enter: async ({ app, page, example }: StateContext) => {
        await example.locator("a, button").nth(index).hover();
        await page.locator(content[app]).waitFor();
      },
    },
    {
      name: `focus trigger ${index}`,
      examples: [name],
      enter: async ({ app, page, example }: StateContext) => {
        // A key press first makes the browser treat the focus as keyboard focus.
        await page.keyboard.press("Shift");
        await example.locator("a, button").nth(index).focus();
        await page.locator(content[app]).waitFor();
      },
    },
  ]).flat(),
);

export default defineParity({
  slug: "hover-card",
  parts: {
    trigger: {
      reference: "[data-example] :is(a, button)",
      skinned: "[data-example] :is(a, button)",
    },
    content,
    title: {
      reference: '[data-slot="hover-card-content"] :is(h4, .font-semibold)',
      skinned: '[data-slot="content"] :is(h4, .font-semibold)',
    },
    text: {
      reference: '[data-slot="hover-card-content"] :is(p, .font-semibold + div)',
      skinned: '[data-slot="content"] :is(p, .font-semibold + div)',
    },
    note: {
      reference: '[data-slot="hover-card-content"] .text-xs.mt-1',
      skinned: '[data-slot="content"] .text-xs.mt-1',
    },
    avatar: {
      reference: '[data-slot="avatar-fallback"]',
      skinned: '[data-slot="content"] [data-slot="fallback"]',
    },
  },
  states,
});
