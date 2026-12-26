import { defineParity, type StateContext } from "../src/spec.ts";

const tooltip = { reference: '[data-slot="tooltip-content"]', skinned: '[data-slot="content"]' };

function hoverTooltip(label: string) {
  return async ({ app, page, example }: StateContext) => {
    await example.getByRole("button", { name: label }).hover();
    await page.locator(tooltip[app]).waitFor();
  };
}

export default defineParity({
  slug: "kbd",
  parts: {
    root: { reference: '[data-slot="kbd"]', skinned: "kbd:not(:has(kbd))" },
    button: { reference: "[data-example] button", skinned: "[data-example] button" },
    tooltip,
    group: { reference: '[data-slot="input-group"]', skinned: '[data-slot="root"]' },
    icon: { reference: '[data-slot="input-group"] svg', skinned: '[data-slot="leadingIcon"]' },
  },
  states: [
    {
      name: "hover button",
      examples: ["Button"],
      enter: ({ example }) => example.getByRole("button").hover(),
    },
    { name: "hover Save", examples: ["Tooltip"], enter: hoverTooltip("Save") },
    { name: "hover Print", examples: ["Tooltip"], enter: hoverTooltip("Print") },
    {
      name: "focus input",
      examples: ["Input Group"],
      enter: ({ example }) => example.getByRole("textbox").focus(),
    },
  ],
});
