import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "kbd",
  parts: {
    root: { reference: '[data-slot="kbd"]', skinned: "kbd:not(:has(kbd))" },
    button: {
      reference: 'button[data-slot="button"], button[data-slot="tooltip-trigger"]',
      skinned: 'button[data-slot="base"]',
    },
    tooltip: { reference: '[data-slot="tooltip-content"]', skinned: '[data-slot="content"]' },
  },
  states: [
    {
      name: "hover button",
      examples: ["In Button", "In Tooltip"],
      enter: async ({ app, page, example }) => {
        await example.getByRole("button").hover();
        if (!(await example.getByText("Save").count())) return;
        const content = {
          reference: '[data-slot="tooltip-content"]',
          skinned: '[data-slot="content"]',
        };
        await page.locator(content[app]).waitFor();
      },
    },
  ],
});
