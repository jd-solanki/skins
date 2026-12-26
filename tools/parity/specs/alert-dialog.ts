import type { Locator, Page } from "playwright";

import { defineParity, type PartSelectors, type StateContext } from "../src/spec.ts";

const parts = {
  trigger: { reference: "[data-example] button", skinned: "[data-example] button" },
  overlay: { reference: '[data-slot="alert-dialog-overlay"]', skinned: '[data-slot="overlay"]' },
  content: { reference: '[data-slot="alert-dialog-content"]', skinned: '[data-slot="content"]' },
  header: { reference: '[data-slot="alert-dialog-header"]', skinned: '[data-slot="header"]' },
  media: {
    reference: '[data-slot="alert-dialog-media"]',
    skinned: '[data-slot="header"] > [data-slot="root"]',
  },
  mediaIcon: {
    reference: '[data-slot="alert-dialog-media"] svg',
    skinned: '[data-slot="header"] > [data-slot="root"] .iconify',
  },
  title: { reference: '[data-slot="alert-dialog-title"]', skinned: '[data-slot="title"]' },
  description: {
    reference: '[data-slot="alert-dialog-description"]',
    skinned: '[data-slot="description"]',
  },
  descriptionLink: {
    reference: '[data-slot="alert-dialog-description"] a',
    skinned: '[data-slot="description"] a',
  },
  footer: { reference: '[data-slot="alert-dialog-footer"]', skinned: '[data-slot="footer"]' },
  footerButton: {
    reference: '[data-slot="alert-dialog-footer"] button',
    skinned: '[data-slot="footer"] button',
  },
} satisfies Record<string, PartSelectors>;

const examples = ["Demo", "Basic", "Small", "Media", "Small with Media", "Destructive"];

async function open({ page, example }: StateContext) {
  await example.getByRole("button").click();
  await page.getByRole("alertdialog").waitFor();
}

async function openByKeyboard({ page, example }: StateContext) {
  await example.getByRole("button").focus();
  await page.keyboard.press("Enter");
  await page.getByRole("alertdialog").waitFor();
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

const actOnTrigger =
  (act: (element: Locator, page: Page) => Promise<unknown>) =>
  async ({ page, example }: StateContext) => {
    await act(example.getByRole("button"), page);
  };

export default defineParity({
  slug: "alert-dialog",
  parts,
  states: [
    { name: "hover trigger", examples: ["Demo"], enter: actOnTrigger(hover) },
    { name: "press trigger", examples: ["Demo"], enter: actOnTrigger(press) },
    { name: "focus trigger", examples: ["Demo"], enter: actOnTrigger(focus) },
    { name: "open", examples, enter: open },
    { name: "open by keyboard", examples, enter: openByKeyboard },
    { name: "hover footer button", examples: ["Demo"], enter: openThen("footerButton", hover) },
    { name: "press footer button", examples: ["Demo"], enter: openThen("footerButton", press) },
    { name: "focus footer button", examples: ["Demo"], enter: openThen("footerButton", focus) },
    {
      name: "hover footer button",
      examples: ["Destructive"],
      enter: openThen("footerButton", hover),
    },
    {
      name: "press footer button",
      examples: ["Destructive"],
      enter: openThen("footerButton", press),
    },
    {
      name: "focus footer button",
      examples: ["Destructive"],
      enter: openThen("footerButton", focus),
    },
    { name: "hover link", examples: ["Destructive"], enter: openThen("descriptionLink", hover) },
    { name: "focus link", examples: ["Destructive"], enter: openThen("descriptionLink", focus) },
  ],
});
