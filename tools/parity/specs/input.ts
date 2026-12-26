import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "input",
  parts: {
    root: { reference: '[data-slot="input"]', skinned: '[data-slot="base"]' },
  },
  interactive: ["root"],
  states: [
    {
      name: "typed",
      examples: ["Default", "Password", "Width", "Invalid"],
      enter: ({ example }) => example.locator("input").first().fill("Hello world"),
    },
  ],
});
