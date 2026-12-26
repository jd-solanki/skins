import { defineParity, type StateContext } from "../src/spec.ts";

const singles = ["Default", "Form", "With Actions"];
/** Examples with one popover per trigger, and how many. */
const groups = { Alignments: 3, Sides: 4 };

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
    title: { reference: '[data-slot="popover-title"]', skinned: '[data-slot="content"] h2' },
    description: {
      reference: '[data-slot="popover-description"]',
      skinned: '[data-slot="content"] h2 + p',
    },
    text: {
      reference: '[data-slot="popover-content"] > p',
      skinned: '[data-slot="content"] > p',
    },
    label: { reference: '[data-slot="label"]', skinned: '[data-slot="content"] label' },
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
      examples: ["Default"],
      states: ["keyboard"],
      parts: ["trigger"],
      properties: ["shadow", "border-top", "border-right", "border-bottom", "border-left"],
      reason:
        "When nothing inside a popover can take focus, Base UI focuses the popover itself. Reka UI leaves the focus on the trigger, which rightly keeps its ring.",
    },
    {
      examples: ["Form"],
      states: ["open"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "Both libraries focus the first field as the popover opens. Reka UI's script also selects its text, and the browser highlights that.",
    },
  ],
});
