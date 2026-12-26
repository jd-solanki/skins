import { defineParity, type StateContext } from "../src/spec.ts";

async function hover({ example }: StateContext) {
  await example.getByRole("button").first().hover();
}

async function press(context: StateContext) {
  await hover(context);
  await context.page.mouse.down();
}

async function focus({ page, example }: StateContext) {
  await page.keyboard.press("Shift");
  await example.getByRole("button").first().focus();
}

const pressable = ["Links and Buttons", "Reactions", "Show More / Collapsible"];

const popup = {
  reference: '[data-slot="tooltip-content"], [data-slot="popover-content"]',
  skinned: '[data-slot="content"][data-side]',
};

export default defineParity({
  slug: "bubble",
  parts: {
    content: {
      reference: '[data-slot="bubble-content"]',
      skinned: '[data-slot="body"] > [data-slot="content"]',
    },
    reactions: { reference: '[data-slot="bubble-reactions"]', skinned: "[data-reactions]" },
    button: {
      reference: '[data-slot="bubble"] button:not([data-slot="bubble-content"])',
      skinned: '[data-slot="base"]',
    },
    popup,
  },
  gaps: [
    {
      parts: ["button", "screenshot"],
      examples: ["Show More / Collapsible"],
      properties: ["width", "color", "pixels"],
      reason:
        "The example gives a link button no padding and a grey text. In shadcn/ui a `has` variant keeps the space after the icon, and no hover colour replaces the grey. In Nuxt UI the class removes the space, and its link has a hover colour of its own.",
    },
    {
      parts: ["content"],
      properties: ["textWidth"],
      reason:
        "Nuxt UI keeps the white space of a message, so the space at a line break still counts as text. It does not show, and collapsing it would drop the line breaks a user types.",
    },
    {
      parts: ["content"],
      examples: ["Demo", "Variants", "Group Demo", "Reactions"],
      properties: ["textY", "textHeight"],
      reason:
        "Nuxt UI's ChatMessage has no reactions. The page puts them inside the box, where they count as its text. They are compared by themselves.",
    },
    {
      parts: ["content"],
      examples: ["Variants", "Tooltip"],
      properties: ["color"],
      reason:
        "Nuxt UI has one grey message without a frame, neutral soft, and the skin gives it the look of shadcn/ui's muted bubble. The secondary bubble only differs by a slightly lighter text in light mode.",
    },
    {
      parts: ["screenshot"],
      examples: ["Variants", "Tooltip"],
      states: ["light"],
      properties: ["pixels"],
      reason: "The lighter text of the secondary bubble, as above.",
    },
  ],
  states: [
    { name: "button hovered", examples: pressable, enter: hover },
    { name: "button pressed", examples: pressable, enter: press },
    { name: "button focused", examples: pressable, enter: focus },
    {
      name: "expanded",
      examples: ["Show More / Collapsible"],
      enter: async ({ page, example }) => {
        await example.getByRole("button").click();
        await page.mouse.move(0, 0);
      },
    },
    {
      name: "tooltip open",
      examples: ["Tooltip"],
      enter: async (context) => {
        await hover(context);
        await context.page.locator(popup[context.app]).waitFor();
      },
    },
    {
      name: "popover open",
      examples: ["Popover"],
      enter: async ({ app, page, example }) => {
        await example.getByRole("button").click();
        await page.locator(popup[app]).waitFor();
      },
    },
  ],
});
