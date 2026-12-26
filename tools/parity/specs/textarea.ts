import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "textarea",
  parts: {
    root: { reference: '[data-slot="textarea"]', skinned: '[data-slot="base"]' },
  },
  interactive: ["root"],
  states: [
    {
      name: "typed",
      examples: ["Default", "Width", "Invalid"],
      enter: ({ example }) => example.locator("textarea").first().fill("Hello\nworld"),
    },
  ],
});
