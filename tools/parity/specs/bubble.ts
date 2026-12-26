import { defineParity } from "../src/spec.ts";

export default defineParity({
  slug: "bubble",
  parts: {
    content: { reference: '[data-slot="bubble-content"]', skinned: '[data-slot="content"]' },
  },
  gaps: [
    {
      examples: ["Secondary"],
      parts: ["content"],
      properties: ["color"],
      reason:
        "Nuxt UI has one grey message without a frame, neutral soft, and the skin gives it the look of shadcn/ui's muted bubble. The secondary bubble only differs by a slightly lighter text in light mode.",
    },
    {
      examples: ["Secondary"],
      states: ["light"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason: "The lighter text of the secondary bubble, as above.",
    },
    {
      examples: ["Ghost"],
      parts: ["content"],
      properties: ["width"],
      reason:
        "Nuxt UI stretches a message without a frame over the whole row, so the tool calls and code inside can fill it. The box is invisible.",
    },
    {
      examples: ["Muted", "Tinted", "Long Text"],
      parts: ["content"],
      properties: ["textWidth"],
      reason:
        "Nuxt UI keeps the white space of a message, so the space at a line break still counts as text. It does not show, and collapsing it would drop the line breaks a user types.",
    },
  ],
});
