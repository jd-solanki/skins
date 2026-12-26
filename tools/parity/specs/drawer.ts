import type { Locator, Page } from "playwright";

import { defineParity, type PartSelectors, type StateContext } from "../src/spec.ts";

/** The bar of the swipe handle has no part: shadcn/ui draws it as a pseudo-element. Its pixels are compared. */
const parts = {
  trigger: { reference: "[data-example] > button", skinned: "[data-example] > button" },
  overlay: { reference: '[data-slot="drawer-overlay"]', skinned: '[data-slot="overlay"]' },
  content: { reference: '[data-slot="drawer-popup"]', skinned: '[data-slot="content"]' },
  header: { reference: '[data-slot="drawer-header"]', skinned: '[data-slot="header"]' },
  title: { reference: '[data-slot="drawer-title"]', skinned: '[data-slot="title"]' },
  description: {
    reference: '[data-slot="drawer-description"]',
    skinned: '[data-slot="description"]',
  },
  body: {
    reference: '[data-slot="drawer-header"] + div:not([data-slot])',
    skinned: '[data-slot="body"]',
  },
  bodyText: {
    reference: '[data-slot="drawer-content"] p:not([data-slot])',
    skinned: '[data-slot="body"] p',
  },
  footer: { reference: '[data-slot="drawer-footer"]', skinned: '[data-slot="footer"]' },
  footerButton: {
    reference: '[data-slot="drawer-footer"] button',
    skinned: '[data-slot="footer"] button',
  },
} satisfies Record<string, PartSelectors>;

const examples = [
  "Default",
  "Swipe Handle",
  "Top",
  "Left",
  "Right",
  "Scrollable Content",
  "Snap Points",
  "Nested",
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
  slug: "drawer",
  parts,
  interactive: ["trigger"],
  states: [
    { name: "open", examples, enter: open },
    { name: "open by keyboard", examples, enter: openByKeyboard },
    { name: "hover footer button", examples: ["Default"], enter: openThen("footerButton", hover) },
    { name: "press footer button", examples: ["Default"], enter: openThen("footerButton", press) },
    { name: "focus footer button", examples: ["Default"], enter: openThen("footerButton", focus) },
    {
      name: "nested open",
      examples: ["Nested"],
      enter: async (context) => {
        await open(context);
        await context.page.getByRole("button", { name: "Open Nested Drawer" }).click();
        await context.page.getByRole("dialog", { name: "Nested Drawer" }).waitFor();
      },
    },
  ],
  gaps: [
    {
      states: ["keyboard"],
      parts: ["trigger"],
      properties: ["shadow", "border-top", "border-right", "border-bottom", "border-left"],
      reason:
        "Vaul, the library under Nuxt UI's Drawer, stops the drawer from taking focus when it opens. The trigger keeps its focus ring behind the overlay. shadcn/ui moves focus into the drawer.",
    },
    {
      examples: ["Snap Points"],
      parts: ["content", "header", "title", "description", "body", "footer", "footerButton"],
      properties: ["y", "textY"],
      reason:
        "Vaul places a snap point by its distance from the height of the window, and Base UI by its distance from the height of the drawer. The drawer is 6rem shorter than the window, so it opens 6rem lower. A drawer as tall as the window would leave the screen at the last snap point.",
    },
    {
      states: ["nested"],
      parts: ["content", "header", "title", "description", "body", "footer", "footerButton"],
      properties: [
        "x",
        "y",
        "width",
        "height",
        "opacity",
        "textX",
        "textY",
        "textWidth",
        "textHeight",
        "radius-top-left",
        "radius-top-right",
        "radius-bottom-right",
        "radius-bottom-left",
      ],
      reason:
        "shadcn/ui shrinks the drawer behind a nested one to the height of the front drawer, scales it to 95% and hides its content. Vaul scales it by 16px in an inline style, and gives CSS no height of the front drawer. Without that height, hidden content would leave a large empty panel.",
    },
  ],
});
