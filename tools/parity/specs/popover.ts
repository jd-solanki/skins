import { defineParity, type StateContext } from "../src/spec.ts";

const singles = ["Demo", "Basic", "With Form", "With Actions"];
/** Examples with one popover per trigger, and how many. */
const groups = { Align: 3, Sides: 4 };

const content = { reference: '[data-slot="popover-content"]', skinned: '[data-slot="content"]' };

function open(index = 0) {
  return async ({ app, page, example }: StateContext) => {
    await example.getByRole("button").nth(index).click();
    await page.locator(content[app]).waitFor();
  };
}

function openByKeyboard(index = 0) {
  return async ({ app, page, example }: StateContext) => {
    await example.getByRole("button").nth(index).focus();
    await page.keyboard.press("Enter");
    await page.locator(content[app]).waitFor();
  };
}

export default defineParity({
  slug: "popover",
  parts: {
    trigger: { reference: "[data-example] button", skinned: "[data-example] button" },
    content,
    title: {
      reference: '[data-slot="popover-content"] :is(h2, h4)',
      skinned: '[data-slot="content"] :is(h2, h4)',
    },
    description: {
      reference: '[data-slot="popover-content"] :is(h2, h4) + p',
      skinned: '[data-slot="content"] :is(h2, h4) + p',
    },
    text: {
      reference: '[data-slot="popover-content"] > p',
      skinned: '[data-slot="content"] > p',
    },
    label: {
      reference: '[data-slot="popover-content"] label',
      skinned: '[data-slot="content"] label',
    },
    input: { reference: '[data-slot="input"]', skinned: '[data-slot="content"] input' },
    action: {
      reference: '[data-slot="popover-content"] button',
      skinned: '[data-slot="content"] button',
    },
  },
  interactive: ["trigger"],
  states: [
    { name: "open by pointer", examples: singles, enter: open() },
    { name: "open by keyboard", examples: singles, enter: openByKeyboard() },
    ...Object.entries(groups).flatMap(([name, count]) =>
      Array.from({ length: count }, (_, index) => ({
        name: `open ${index}`,
        examples: [name],
        enter: open(index),
      })),
    ),
  ],
  gaps: [
    {
      examples: ["With Form"],
      states: ["open"],
      parts: ["label", "input"],
      properties: ["width", "x", "contentX"],
      reason:
        "The label and the input share the row by shrinking, and shadcn/ui's input shrinks less because of its own padding. Nuxt UI's sits in two wrappers without padding, so it ends up 3px narrower.",
    },
    {
      examples: ["Basic"],
      states: ["keyboard"],
      parts: ["trigger"],
      properties: ["shadow", "border-top", "border-right", "border-bottom", "border-left"],
      reason:
        "When nothing inside a popover can take focus, Base UI focuses the popover itself. Reka UI leaves the focus on the trigger, which rightly keeps its ring.",
    },
    {
      examples: ["Demo", "With Form"],
      states: ["open"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "Both libraries focus the first field as the popover opens. Reka UI's script also selects its text, and the browser highlights that.",
    },
  ],
});
