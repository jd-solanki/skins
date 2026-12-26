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
  "Default",
  "Small",
  "Custom Close Button",
  "No Close Button",
  "Description With Link",
  "Scrollable Content",
  "Sticky Footer",
];

async function open({ page, example }: StateContext) {
  await example.getByRole("button").click();
  await page.getByRole("dialog").waitFor();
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
  slug: "dialog",
  parts,
  interactive: ["trigger"],
  states: [
    { name: "open", examples, enter: open },
    {
      name: "open by keyboard",
      examples,
      enter: async ({ page, example }) => {
        await example.getByRole("button").focus();
        await page.keyboard.press("Enter");
        await page.getByRole("dialog").waitFor();
      },
    },
    { name: "hover close", examples: ["Default"], enter: openThen("close", (el) => el.hover()) },
    { name: "press close", examples: ["Default"], enter: openThen("close", press) },
    { name: "focus close", examples: ["Default"], enter: openThen("close", focus) },
    {
      name: "hover footer button",
      examples: ["Default"],
      enter: openThen("footerButton", (el) => el.hover()),
    },
    { name: "press footer button", examples: ["Default"], enter: openThen("footerButton", press) },
    { name: "focus footer button", examples: ["Default"], enter: openThen("footerButton", focus) },
    {
      name: "hover link",
      examples: ["Description With Link"],
      enter: openThen("descriptionLink", (el) => el.hover()),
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
  beyondAppConfig: [
    "In dark mode, an outline button that has its dialog open keeps a transparent background. Nuxt UI's `dark:` adds no specificity, so `aria-expanded:bg-muted` beats `dark:bg-transparent`.",
  ],
});
