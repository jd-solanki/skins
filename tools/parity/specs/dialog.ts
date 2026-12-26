import type { Locator, Page } from "playwright";

import { defineParity, type PartSelectors, type StateContext } from "../src/spec.ts";

const parts = {
  trigger: { reference: "[data-example] button", skinned: "[data-example] button" },
  overlay: { reference: '[data-slot="dialog-overlay"]', skinned: '[data-slot="overlay"]' },
  content: { reference: '[data-slot="dialog-content"]', skinned: '[data-slot="content"]' },
  header: { reference: '[data-slot="dialog-header"]', skinned: '[data-slot="wrapper"]' },
  title: { reference: '[data-slot="dialog-title"]', skinned: '[data-slot="title"]' },
  description: {
    reference: '[data-slot="dialog-description"]',
    skinned: '[data-slot="description"]',
  },
  descriptionLink: {
    reference: '[data-slot="dialog-description"] a',
    skinned: '[data-slot="description"] a',
  },
  bodyText: {
    reference: '[data-slot="dialog-content"] p:not([data-slot])',
    skinned: '[data-slot="body"] p',
  },
  label: {
    reference: '[data-slot="dialog-content"] label',
    skinned: '[data-slot="body"] label',
  },
  input: { reference: '[data-slot="dialog-content"] input', skinned: '[data-slot="body"] input' },
  footer: { reference: '[data-slot="dialog-footer"]', skinned: '[data-slot="footer"]' },
  footerButton: {
    reference: '[data-slot="dialog-footer"] button',
    skinned: '[data-slot="footer"] button',
  },
  close: { reference: '[data-slot="dialog-content"] > button', skinned: '[data-slot="close"]' },
  closeIcon: {
    reference: '[data-slot="dialog-content"] > button svg',
    skinned: '[data-slot="close"] .iconify',
  },
} satisfies Record<string, PartSelectors>;

const examples = [
  "Demo",
  "Custom Close Button",
  "No Close Button",
  "Sticky Footer",
  "Scrollable Content",
  "Description With Link",
];

/** Both libraries move the focus to the first field a moment after the dialog shows. */
async function waitForFocusedField(page: Page) {
  await page.waitForFunction(() => {
    const field = document.querySelector('[role="dialog"] input');
    return field === null || field === document.activeElement;
  });
}

async function open({ page, example }: StateContext) {
  await example.getByRole("button").click();
  await page.getByRole("dialog").waitFor();
  await waitForFocusedField(page);
}

/** Opens the dialog, then acts on the first element of one part. */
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

const actOnTrigger =
  (act: (element: Locator, page: Page) => Promise<unknown>) =>
  async ({ page, example }: StateContext) => {
    await act(example.getByRole("button"), page);
  };

export default defineParity({
  slug: "dialog",
  parts,
  states: [
    { name: "hover trigger", examples: ["Demo"], enter: actOnTrigger(hover) },
    { name: "press trigger", examples: ["Demo"], enter: actOnTrigger(press) },
    { name: "focus trigger", examples: ["Demo"], enter: actOnTrigger(focus) },
    { name: "open", examples, enter: open },
    {
      name: "open by keyboard",
      examples,
      enter: async ({ page, example }) => {
        await example.getByRole("button").focus();
        await page.keyboard.press("Enter");
        await page.getByRole("dialog").waitFor();
        await waitForFocusedField(page);
      },
    },
    { name: "hover close", examples: ["Demo"], enter: openThen("close", hover) },
    { name: "press close", examples: ["Demo"], enter: openThen("close", press) },
    { name: "focus close", examples: ["Demo"], enter: openThen("close", focus) },
    {
      name: "hover footer button",
      examples: ["Demo"],
      enter: openThen("footerButton", hover),
    },
    { name: "press footer button", examples: ["Demo"], enter: openThen("footerButton", press) },
    { name: "focus footer button", examples: ["Demo"], enter: openThen("footerButton", focus) },
    {
      name: "hover link",
      examples: ["Description With Link"],
      enter: openThen("descriptionLink", hover),
    },
    {
      name: "focus link",
      examples: ["Description With Link"],
      enter: openThen("descriptionLink", focus),
    },
  ],
  gaps: [
    {
      states: ["keyboard"],
      parts: ["close", "footerButton"],
      properties: ["shadow", "border-top", "border-right", "border-bottom", "border-left"],
      reason:
        "A dialog opened with the keyboard shows the focus ring on its first button. Nuxt UI renders the close button in the header, before the footer, and shadcn/ui renders it last. A skin cannot reorder markup.",
    },
  ],
});
