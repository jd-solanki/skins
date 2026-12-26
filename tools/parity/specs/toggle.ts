import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "toggle",
  parts: {
    root: { reference: '[data-slot="toggle"]', skinned: '[data-slot="base"]' },
    icon: { reference: '[data-slot="toggle"] svg', skinned: '[data-slot="base"] .iconify' },
  },
  interactive: ["root"],
  states: [
    {
      name: "pressed",
      examples: ["Demo"],
      enter: async ({ page, example }) => {
        await example.getByRole("button", { pressed: false }).click();
        await page.mouse.move(0, 0);
        await example.getByRole("button", { pressed: true }).waitFor();
      },
    },
  ],
});
