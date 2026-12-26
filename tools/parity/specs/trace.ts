import { defineParity } from "../src/spec.ts";

const inTrigger = '[data-slot="trace-collapsible-trigger"]';

export default defineParity({
  slug: "trace",
  parts: {
    trigger: { reference: inTrigger, skinned: 'button[data-slot="trigger"]:not(:disabled)' },
    icon: { reference: '[data-slot="trace-line"] svg', skinned: '[data-slot="leadingIcon"]' },
    title: { reference: '[data-slot="trace-title"]', skinned: '[data-slot="label"]' },
    description: { reference: '[data-slot="trace-description"]', skinned: '[data-slot="suffix"]' },
    chevron: {
      reference: `${inTrigger} > [data-slot="trace-icon"] svg`,
      skinned: '[data-slot="trailingIcon"]',
    },
    content: {
      reference: '[data-slot="trace-collapsible-content"]',
      skinned: '[data-slot="content"]',
    },
    body: {
      reference: '[data-slot="trace-collapsible-content-inner"]',
      // Reka UI keeps closed content in the page, where it has a size but does not show.
      skinned: '[data-slot="content"][data-state="open"] > [data-slot="body"]',
    },
  },
  interactive: ["trigger"],
  gaps: [
    {
      examples: ["Description", "Open", "Long Title"],
      parts: ["title"],
      properties: ["width", "textWidth"],
      reason:
        "Nuxt UI puts the suffix inside the label, where shadcn/ui's description is a neighbour of the title. The box of the label is wider, which does not show.",
    },
    {
      examples: ["Long Title"],
      parts: ["description"],
      properties: ["x", "textX"],
      reason:
        "Nuxt UI puts the suffix inside the label, where shadcn/ui's description is a neighbour of the title. A label that is too long cuts off the suffix, and text beside another element cannot end in an ellipsis of its own.",
    },
    {
      examples: ["Long Title"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason: "The suffix a long label cuts off, as above.",
    },
    {
      examples: ["Status", "Collapsible"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "Two pixels of the circle-alert icon are shaded differently: Nuxt UI draws an icon as a mask, shadcn/ui as an SVG. The app config cannot change the icon's drawing.",
    },
  ],
  states: [
    {
      name: "all toggled",
      examples: ["Collapsible", "Open", "Reasoning", "Thinking"],
      enter: async ({ example }) => {
        for (const trigger of await example.locator("button:not(:disabled)").all()) {
          await trigger.click();
        }
      },
    },
  ],
});
