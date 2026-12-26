import { defineParity, type StateContext } from "../src/spec.ts";

const examples = ["Demo", "With Keyboard Shortcut", "Disabled Button", "Long Text"];
const sides = ["left", "top", "bottom", "right"];

async function waitForTooltip({ app, page }: StateContext) {
  const content = { reference: '[data-slot="tooltip-content"]', skinned: '[data-slot="content"]' };
  await page.locator(content[app]).waitFor();
}

function hover(index: number) {
  return async (context: StateContext) => {
    // Forced, because the pointer reaches a disabled button's wrapper instead of the button.
    await context.example.getByRole("button").nth(index).hover({ force: true });
    await waitForTooltip(context);
  };
}

function focus(index: number) {
  return async (context: StateContext) => {
    // A key press first makes the browser treat the focus as keyboard focus.
    await context.page.keyboard.press("Shift");
    await context.example.getByRole("button").nth(index).focus();
    await waitForTooltip(context);
  };
}

export default defineParity({
  slug: "tooltip",
  parts: {
    trigger: { reference: "[data-example] button", skinned: "[data-example] button" },
    content: { reference: '[data-slot="tooltip-content"]', skinned: '[data-slot="content"]' },
    // With a key beside it, shadcn/ui's text has no element of its own.
    text: {
      reference: '[data-slot="tooltip-content"] > p',
      skinned: '[data-slot="text"]:not(:has(~ [data-slot="kbds"]))',
    },
    key: {
      reference: '[data-slot="tooltip-content"] > kbd',
      skinned: '[data-slot="kbds"] > kbd',
    },
    arrow: {
      reference: '[data-slot="tooltip-content"] > [data-side]',
      skinned: '[data-slot="arrow"]',
    },
  },
  states: [
    { name: "hover trigger", examples, enter: hover(0) },
    {
      name: "focus trigger",
      examples: examples.filter((name) => name !== "Disabled Button"),
      enter: focus(0),
    },
    ...sides.flatMap((side, index) => [
      { name: `hover ${side}`, examples: ["Side"], enter: hover(index) },
      { name: `focus ${side}`, examples: ["Side"], enter: focus(index) },
    ]),
  ],
});
