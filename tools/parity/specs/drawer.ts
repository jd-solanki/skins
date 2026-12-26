import type { Locator, Page } from "playwright";

import { defineParity, type PartSelectors, type StateContext } from "../src/spec.ts";

/** The bar of the swipe handle has no part: shadcn/ui draws it as a pseudo-element. Its pixels are compared. */
const parts = {
  trigger: { reference: "[data-example] > button", skinned: "[data-example] > button" },
  overlay: { reference: '[data-slot="drawer-overlay"]', skinned: "[data-vaul-overlay]" },
  content: { reference: '[data-slot="drawer-popup"]', skinned: "[data-vaul-drawer]" },
  header: {
    reference: '[data-slot="drawer-header"]',
    skinned: '[data-vaul-drawer] [data-slot="header"]',
  },
  title: {
    reference: '[data-slot="drawer-title"]',
    skinned: '[data-vaul-drawer] [data-slot="header"] [data-slot="title"]',
  },
  description: {
    reference: '[data-slot="drawer-description"]',
    skinned: '[data-vaul-drawer] [data-slot="header"] [data-slot="description"]',
  },
  body: {
    reference: '[data-slot="drawer-header"] + :is(div, form):not([data-slot])',
    skinned: '[data-vaul-drawer] [data-slot="body"]',
  },
  bodyText: {
    reference: '[data-slot="drawer-content"] p:not([data-slot])',
    skinned: '[data-vaul-drawer] [data-slot="body"] p:not([data-slot])',
  },
  card: {
    reference: '[data-slot="drawer-content"] label[data-slot="field-label"]',
    skinned: '[data-vaul-drawer] [data-slot="body"] [data-slot="item"]',
  },
  cardTitle: {
    reference: '[data-slot="drawer-content"] div[data-slot="field-label"]',
    skinned: '[data-vaul-drawer] [data-slot="body"] [data-slot="label"] > span',
  },
  cardDescription: {
    reference: '[data-slot="field-description"]',
    skinned: '[data-vaul-drawer] [data-slot="body"] [data-slot="description"]',
  },
  badge: { reference: '[data-slot="badge"]', skinned: '[data-slot="label"] [data-slot="base"]' },
  radio: {
    reference: '[data-slot="radio-group-item"]',
    skinned: '[data-slot="container"] > [data-slot="base"]',
  },
  dialog: {
    reference: '[data-slot="dialog-content"]',
    skinned: '[role="dialog"]:not([data-vaul-drawer])',
  },
  label: { reference: 'label[data-slot="label"]', skinned: '[data-slot="body"] form label' },
  input: {
    reference: '[role="dialog"] input[data-slot="input"]',
    skinned: '[data-slot="body"] form input',
  },
  footer: {
    reference: '[data-slot="drawer-footer"]',
    skinned: '[data-vaul-drawer] [data-slot="footer"]',
  },
  footerButton: {
    reference: '[data-slot="drawer-footer"] button',
    skinned: '[data-vaul-drawer] [data-slot="footer"] button',
  },
} satisfies Record<string, PartSelectors>;

const examples = [
  "Demo",
  "Position",
  "Swipe Handle",
  "Nested",
  "Non Modal",
  "Snap Points",
  "Top",
  "Left",
  "Right",
  "Scrollable Content",
];

const desktop = { width: 1024, height: 768 };
const phone = { width: 390, height: 844 };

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

function onScreen(
  size: { width: number; height: number },
  enter: (context: StateContext) => Promise<void>,
) {
  return async (context: StateContext) => {
    await context.page.setViewportSize(size);
    await enter(context);
  };
}

async function confirmDeliveryTime(context: StateContext) {
  await open(context);
  await context.page.getByRole("button", { name: "Confirm Delivery Time" }).click();
  await context.page.getByRole("dialog").waitFor({ state: "detached" });
  await context.page.getByText("Delivery time confirmed").first().waitFor();
}

async function openNested(context: StateContext, depth: number) {
  await open(context);
  for (const name of ["Nested", "Third", "Fourth"].slice(0, depth)) {
    await context.page.getByRole("button", { name: `Open ${name} Drawer` }).click();
    await context.page.getByRole("dialog", { name: `${name} Drawer` }).waitFor();
    // The next drawer has a button under the pointer, which not every browser frame notices.
    await context.page.mouse.move(0, 0);
  }
}

const actOnTrigger =
  (act: (element: Locator, page: Page) => Promise<unknown>) =>
  async ({ page, example }: StateContext) => {
    await act(example.getByRole("button"), page);
  };

export default defineParity({
  slug: "drawer",
  parts,
  states: [
    { name: "hover trigger", examples: ["Demo"], enter: actOnTrigger(hover) },
    { name: "press trigger", examples: ["Demo"], enter: actOnTrigger(press) },
    { name: "focus trigger", examples: ["Demo"], enter: actOnTrigger(focus) },
    { name: "open", examples, enter: open },
    { name: "open by keyboard", examples: ["Demo", "Swipe Handle"], enter: openByKeyboard },
    // The next example opens in the same window, so each of these ends with a state on a desktop.
    { name: "open on a phone", examples: ["Demo", "Responsive"], enter: onScreen(phone, open) },
    { name: "open on a desktop", examples: ["Demo", "Responsive"], enter: onScreen(desktop, open) },
    { name: "delivery time confirmed", examples: ["Demo"], enter: confirmDeliveryTime },
    { name: "hover footer button", examples: ["Demo"], enter: openThen("footerButton", hover) },
    { name: "press footer button", examples: ["Demo"], enter: openThen("footerButton", press) },
    { name: "focus footer button", examples: ["Demo"], enter: openThen("footerButton", focus) },
    { name: "nested open", examples: ["Nested"], enter: (context) => openNested(context, 1) },
    {
      name: "nested open three deep",
      examples: ["Nested"],
      enter: (context) => openNested(context, 3),
    },
  ],
  gaps: [
    {
      examples: ["Demo"],
      states: ["confirmed"],
      parts: ["screenshot"],
      reason:
        "The docs confirm with Sonner, a toast library of its own look. The skin gives Nuxt UI's toast the look of shadcn/ui's Toast component.",
    },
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
