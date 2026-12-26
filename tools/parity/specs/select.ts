import { defineParity, type StateContext } from "../src/spec.ts";

const enabledExamples = [
  "Default",
  "With Value",
  "Size",
  "Groups",
  "With Icon",
  "Below Trigger",
  "Scrollable",
  "Long Text",
  "Invalid",
] as const;

async function openWithKeyboard({ page, example }: StateContext) {
  await example.getByRole("combobox").first().focus();
  await page.keyboard.press("Enter");
  // Keys pressed before an option holds the focus are lost.
  await page.locator('[role="option"]:focus').waitFor();
}

export default defineParity({
  slug: "select",
  // The scroll arrows have no part: the skin draws them as pseudo-elements, which no selector
  // reaches. The screenshots compare them.
  parts: {
    trigger: { reference: '[data-slot="select-trigger"]', skinned: '[data-slot="base"]' },
    value: {
      reference: '[data-slot="select-value"]',
      skinned: '[data-slot="value"], [data-slot="placeholder"]',
    },
    chevron: {
      reference: '[data-slot="select-trigger"] > svg',
      skinned: '[data-slot="trailingIcon"]',
    },
    content: { reference: '[data-slot="select-content"]', skinned: '[data-slot="content"]' },
    label: { reference: '[data-slot="select-label"]', skinned: '[data-slot="label"]' },
    separator: { reference: '[data-slot="select-separator"]', skinned: '[data-slot="separator"]' },
    item: { reference: '[data-slot="select-item"]', skinned: '[data-slot="item"]' },
    itemIcon: {
      reference: '[data-slot="select-item"] > div > svg',
      skinned: '[data-slot="itemLeadingIcon"]',
    },
    check: {
      reference: '[data-slot="select-item"] > span > svg',
      skinned: '[data-slot="itemTrailingIcon"]',
    },
  },
  interactive: ["trigger"],
  states: [
    { name: "open", examples: enabledExamples, enter: openWithKeyboard },
    {
      name: "open, last item hovered",
      examples: enabledExamples.filter((example) => example !== "Scrollable"),
      enter: async (context) => {
        await openWithKeyboard(context);
        await context.page.getByRole("option").last().hover();
      },
    },
    {
      name: "open, scrolled to the end",
      examples: ["Scrollable"],
      enter: async (context) => {
        await openWithKeyboard(context);
        await context.page.keyboard.press("End");
        await context.page.locator('[role="option"]:focus:last-child').waitFor();
      },
    },
    {
      name: "reopened on the second item",
      examples: ["With Icon"],
      enter: async (context) => {
        await openWithKeyboard(context);
        await context.page.getByRole("option").nth(1).click();
        await context.page.getByRole("option").first().waitFor({ state: "hidden" });
        await openWithKeyboard(context);
      },
    },
  ],
  gaps: [
    {
      examples: ["With Icon"],
      states: ["reopened"],
      parts: ["content", "item", "itemIcon", "check"],
      properties: ["x", "y", "textX", "textY"],
      reason:
        "When less than 100px of a menu fits over a trigger near the window's edge, Base UI's script moves the menu below the trigger. Reka UI's script always keeps it over the trigger, and a skin cannot tell when to switch.",
    },
    {
      examples: ["Scrollable"],
      parts: ["content"],
      properties: ["height"],
      reason:
        "Base UI caps a menu over the trigger at the space below the trigger, which its script measures. Reka UI lets the menu run to the window's edge and gives CSS no such measurement in this position.",
    },
    {
      examples: ["Scrollable"],
      states: ["scrolled"],
      parts: ["content", "item"],
      properties: ["y", "textY"],
      reason:
        "Reka UI's script grows the menu to the full window height as it scrolls. Base UI's menu is already at its height cap, so it stays in place.",
    },
  ],
  beyondAppConfig: [
    "The scroll arrows of a long menu, drawn as pseudo-elements by the scroll-arrows utility, because Nuxt UI renders none. They show only in browsers with scroll-state container queries, and hovering them does not scroll.",
  ],
});
