import type { Locator, Page } from "playwright";

import { defineParity, type PartSelectors, type StateContext } from "../src/spec.ts";

const parts = {
  trigger: { reference: "[data-example] button", skinned: "[data-example] button" },
  overlay: { reference: '[data-slot="sheet-overlay"]', skinned: '[data-slot="overlay"]' },
  content: { reference: '[data-slot="sheet-content"]', skinned: '[data-slot="content"]' },
  header: { reference: '[data-slot="sheet-header"]', skinned: '[data-slot="header"]' },
  title: { reference: '[data-slot="sheet-title"]', skinned: '[data-slot="title"]' },
  description: {
    reference: '[data-slot="sheet-description"]',
    skinned: '[data-slot="description"]',
  },
  bodyText: {
    reference: '[data-slot="sheet-content"] p:not([data-slot])',
    skinned: '[data-slot="body"] p',
  },
  input: { reference: '[data-slot="sheet-content"] input', skinned: '[data-slot="body"] input' },
  footer: { reference: '[data-slot="sheet-footer"]', skinned: '[data-slot="footer"]' },
  footerButton: {
    reference: '[data-slot="sheet-footer"] button',
    skinned: '[data-slot="footer"] button',
  },
  close: { reference: '[data-slot="sheet-content"] > button', skinned: '[data-slot="close"]' },
  closeIcon: {
    reference: '[data-slot="sheet-content"] > button svg',
    skinned: '[data-slot="close"] .iconify',
  },
} satisfies Record<string, PartSelectors>;

const examples = [
  "Right",
  "Left",
  "Top",
  "Bottom",
  "Form",
  "No Close Button",
  "Scrollable Content",
];

async function open({ page, example }: StateContext) {
  await example.getByRole("button").click();
  await page.getByRole("dialog").waitFor();
}

async function openByKeyboard({ page, example }: StateContext) {
  await example.getByRole("button").focus();
  await page.keyboard.press("Enter");
  await page.getByRole("dialog").waitFor();
}

/** Opens the overlay, then acts on the first element of one part. */
function openThen(
  part: keyof typeof parts,
  act: (element: Locator, page: Page) => Promise<unknown>,
) {
  return async (context: StateContext) => {
    await open(context);
    await act(context.page.locator(parts[part][context.app]).first(), context.page);
  };
}

const hover = (element: Locator) => element.hover();

const press = async (element: Locator, page: Page) => {
  await element.hover();
  await page.mouse.down();
};

const focus = async (element: Locator, page: Page) => {
  // A key press first makes the browser treat the focus as keyboard focus.
  await page.keyboard.press("Shift");
  await element.focus();
};

export default defineParity({
  slug: "sheet",
  parts,
  interactive: ["trigger"],
  states: [
    { name: "open", examples, enter: open },
    { name: "open by keyboard", examples, enter: openByKeyboard },
    { name: "hover close", examples: ["Right"], enter: openThen("close", hover) },
    { name: "press close", examples: ["Right"], enter: openThen("close", press) },
    { name: "focus close", examples: ["Right"], enter: openThen("close", focus) },
    { name: "hover footer button", examples: ["Right"], enter: openThen("footerButton", hover) },
    { name: "press footer button", examples: ["Right"], enter: openThen("footerButton", press) },
    { name: "focus footer button", examples: ["Right"], enter: openThen("footerButton", focus) },
  ],
  gaps: [
    {
      states: ["keyboard"],
      parts: ["close", "footerButton"],
      properties: ["shadow", "border-top", "border-right", "border-bottom", "border-left"],
      reason:
        "A sheet opened with the keyboard shows the focus ring on its first button. Nuxt UI renders the close button in the header, before the footer, and shadcn/ui renders it last. A skin cannot reorder markup.",
    },
    {
      examples: ["Form"],
      parts: ["input"],
      properties: ["shadow", "border-top", "border-right", "border-bottom", "border-left"],
      reason:
        "An opened sheet focuses its first control, and a focused text field always shows its ring. In shadcn/ui that is the field. In Nuxt UI it is the close button, which comes first in the markup. A skin cannot reorder markup.",
    },
  ],
  beyondAppConfig: [
    "The keyframes that fade the sheet in over a short distance. Nuxt UI only has keyframes that slide it in from off the screen.",
  ],
});
