import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "toggle-group",
  parts: {
    root: { reference: '[data-slot="toggle-group"]', skinned: '[role="group"]' },
    item: { reference: '[data-slot="toggle-group-item"]', skinned: '[data-slot="item"]' },
    icon: {
      reference: '[data-slot="toggle-group-item"] svg',
      skinned: '[data-slot="leadingIcon"]',
    },
    itemText: {
      reference: '[data-slot="toggle-group-item"] > span',
      skinned: '[data-slot="item"] > span:not([data-slot])',
    },
    label: { reference: '[data-slot="field-label"]', skinned: 'label[data-slot="label"]' },
    description: { reference: '[data-slot="field-description"]', skinned: '[data-slot="help"]' },
    code: { reference: "code", skinned: "code" },
  },
  interactive: ["item"],
  states: [
    {
      name: "another weight chosen",
      examples: ["Custom"],
      enter: async ({ page, example }) => {
        await example.getByText("Bold").click();
        await page.mouse.move(0, 0);
        await example.getByText("font-bold").waitFor();
      },
    },
  ],
  gaps: [
    {
      examples: ["Vertical"],
      parts: ["root", "item", "icon", "screenshot"],
      properties: ["height", "y", "pixels"],
      reason:
        "The docs set the space between the items to 4px. Nuxt UI's ToggleGroup has no prop for it, only `attached`, so the items keep shadcn/ui's default of 8px.",
    },
  ],
});
